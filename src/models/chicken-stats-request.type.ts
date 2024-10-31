import { ChickenStatsFilter } from './chicken-stats-filter.type';

export interface ChickenStatsRequest {
  chickenId: number;
  filter?: ChickenStatsFilter
}
