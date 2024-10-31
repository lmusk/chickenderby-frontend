import { ITransactionMinedEvent } from './transaction-mined-event';

export interface ICoinSaleTransactionMined extends ITransactionMinedEvent {
  amount: number;
}
