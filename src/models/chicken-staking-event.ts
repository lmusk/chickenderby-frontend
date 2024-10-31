import { ChickenStakingStatus } from './chicken-staking-status.enum';
import { ITransactionMinedEvent } from './transaction-mined-event';

export interface IChickenStakingEvent extends ITransactionMinedEvent {
  stakingStatus: ChickenStakingStatus;
  chickenIds?: number[];
}
