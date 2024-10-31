import { ChainId } from 'src/constant/chainId';
import { ProviderName } from './provider.enum';

export interface IProvider {
  name: ProviderName;

  getAccounts: () => Promise<string[]>;
  login: () => Promise<string[]>;
  logout: () => Promise<void>
  sign: (chainId: ChainId, account: string, nonce: string) => Promise<string>;
  signTypedDataV4: (
    chainId: ChainId,
    account: string,
    message: string
  ) => Promise<string>;
  sendTransaction: (chainId: ChainId, account: string, tx: any) => Promise<string>;
}
