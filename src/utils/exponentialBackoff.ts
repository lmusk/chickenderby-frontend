import * as moment from 'moment-timezone';
import * as retry from 'retry';

import { transformContractError } from './contractErrors';

type ExponentialBackOffOptions = {
  // The maximum amount of times to retry the operation. Default is 10. Seting this to 1 means do it once, then retry it once.
  retries?: number;
  // The exponential factor to use. Default is 2.
  factor?: number;
  // The number of milliseconds before starting the first retry. Default is 1000.
  minTimeout?: number;
  // The maximum number of milliseconds between two retries. Default is Infinity.
  maxTimeout?: number;
  // Randomizes the timeouts by multiplying with a factor between 1 to 2. Default is false.
  randomize?: boolean;

  // Custom options to catch error
  retryErrorKey?: string;
  retryErrorValue?: string[];
  // The maximum number of milliseconds to stop retry. If defined, retries param is ignored. Default is null.
  retryTimeout?: number;
};

type ExponentialBackOffResponse<T> = {
  attempts: number;
  result: T;
};

/* RPC error.message on crun contract methods, note that RPC errors have only message with string like below, not json.
"Internal JSON-RPC error.
{
  "code": -32000,
  "message": "header not found"
}"

"Internal JSON-RPC error.
{
  "details": "Internal RPC Error. Try again after some time..",
  "code": -32005
}"
*/

/*
"Error while gas estimation with message cannot estimate gas; transaction may fail or may require manual gas limit (error={"reason":"processing response error","code":"SERVER_ERROR","body":"{\"jsonrpc\": \"2.0\", \"id\": 137498, \"error\": {\"code\": 3, \"message\": \"execution reverted: Signer and signature do not match\", \"data\": \"0x08c379a0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000000000000000000000000000000000000000000215369676e657220616e64207369676e617475726520646f206e6f74206d6174636800000000000000000000000000000000000000000000000000000000000000\"}}","error":{"code":3,"data":"0x08c379a0000000000000000000000000000000000000000000000000000000000000002000000000000000000000000000000000000000000000000000000000000000215369676e657220616e64207369676e617475726520646f206e6f74206d6174636800000000000000000000000000000000000000000000000000000000000000"},"requestBody":"{\"method\":\"eth_estimateGas\",\"params\":[{\"from\":\"0x410adfe44eb52b817defa3b89204e794d799c7dd\",\"to\":\"0x5a91e8d169608ce84f0d2e0ee5572a4c6cafc321\",\"data\":\"0x0c53c51c000000000000000000000000d3e38d8452d05e33d5b74eba937086f67dcf085800000000000000000000000000000000000000000000000000000000000000a0f1541008476cc6e88fff60edce82a4d376bf480f8564496f75c08ac9d9582fba509cf31a83580c6ebeb20a50889e6ed67bb261151a4bdad97fcc917229ef02e7000000000000000000000000000000000000000000000000000000000000001c0000000000000000000000000000000000000000000000000000000000000064bc208057000000000000000000000000000000000000000000000000000107c0e2fc200000000000000000000000000000000000000000000000000000000000000f4247000000000000000000000000000000000000000000000000000000000000000300000000000000000000000000000000000000000000000000000000\"}],\"id\":137498,\"jsonrpc\":\"2.0\"}","requestMethod":"POST","url":"https://polygon-mainnet.g.alchemy.com/v2/s6bOKN9QDGXpVbsqzJMl_AHeZHNOCTcM"}, method="estimateGas", transaction={"from":"0x410ADfE44Eb52b817dEFa3b89204e794D799C7DD","to":"0x5A91e8D169608ce84f0d2e0Ee5572a4c6CAfc321","data":"0x0c53c51c000000000000000000000000d3e38d8452d05e33d5b74eba937086f67dcf085800000000000000000000000000000000000000000000000000000000000000a0f1541008476cc6e88fff60edce82a4d376bf480f8564496f75c08ac9d9582fba509cf31a83580c6ebeb20a50889e6ed67bb261151a4bdad97fcc917229ef02e7000000000000000000000000000000000000000000000000000000000000001c0000000000000000000000000000000000000000000000000000000000000064bc208057000000000000000000000000000000000000000000000000000107c0e2fc200000000000000000000000000000000000000000000000000000000000000f4247000000000000000000000000000000000000000000000000000000000000000300000000000000000000000000000000000000000000000000000000","accessList":null}, code=UNPREDICTABLE_GAS_LIMIT, version=providers/5.4.0)"
*/

export const exponentialBackOff = async <T> (
  funcPromise: () => Promise<T>,
  options: ExponentialBackOffOptions = {
    factor: 1,
    retries: 10,
    retryErrorKey: 'message',
    retryErrorValue: [
      'nonce too low',
      'request failed or timed out', // from getTransactionReceipt
      'Request failed with status code', // from executeMetaTransaction
      'socket hang up', // from updateTokens
      'connect ETIMEDOUT', // from updateTokens
      'Your app has exceeded', // alchemy rate limit
      '504 Gateway Time-out', // from contract races func
    ],
    retryTimeout: null,
  },
): Promise<ExponentialBackOffResponse<T>> => {
  const {
    retryErrorKey, retryErrorValue, retryTimeout, ...retryOptions
  } = options;

  const retryOperation = retry.operation(retryOptions || {});
  const startTime = moment.utc();

  return new Promise((resolve, reject) => {
    retryOperation.attempt(async (currentAttempt: number) => {
      let result = null;
      let lastError: any = null;

      try {
        result = await funcPromise();
      } catch (err) {
        lastError = err;

        const isRetryErrorMismatch = retryErrorKey
          && retryErrorValue
          && !retryErrorValue.find(
            (value) => lastError[retryErrorKey] === value
              || (lastError[retryErrorKey]?.includes
                && lastError[retryErrorKey].toLowerCase()?.includes(value.toLowerCase())),
          );
        const isRetryTimeout = retryTimeout
          && moment
            .utc()
            .isAfter(startTime.clone().add(retryTimeout, 'milliseconds'));

        const transformedError = transformContractError(lastError);

        console.log(
          {
            func: 'exponentialBackOff',
            retryFunc: funcPromise.name,
            isRetryErrorMismatch,
            isRetryTimeout,
            currentAttempt,
            retryErrorKey,
            retryErrorValue,
            lastError,
            transformedError,
          },
          'exponentialBackOff',
        );

        if (isRetryErrorMismatch || isRetryTimeout) {
          retryOperation.stop();

          return reject(transformedError);
        }

        if (retryOperation.retry(lastError)) {
          return undefined;
        }
      }

      if (lastError) {
        return reject(transformContractError(retryOperation.mainError()));
      }

      return resolve({
        attempts: currentAttempt,
        result,
      });
    });
  });
};
