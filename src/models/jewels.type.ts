import { ITransactionMinedEvent } from './transaction-mined-event';

export interface IJewelTransactionMined extends ITransactionMinedEvent {
  amount: string;
}
