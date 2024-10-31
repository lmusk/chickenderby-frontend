import { SeasonStatus } from './season.type';

export interface IChickenStakingSeason {
  id: number;
  startsAt: string;
  endsAt: string;
  status: SeasonStatus;
  epoch: number;
  createdAt: string;
  updatedAt: string;
}
