export interface ChickenStatsFilter {
  isExpand?: boolean;
  startDate?: string;
  endDate?: string;
  distance?: number[];
  terrain?: string[];
  feeMin?: number;
  feeMax?: number;
  capacityMin?: number;
  capacityMax?: number;
  peckingOrder?: string[];
}
