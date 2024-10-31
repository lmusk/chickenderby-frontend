export interface SeasonRankingsRequest {
  id: number,
  peckingOrder?: string
  userWalletId?: string
  page: number;
  limit: number;
  sort?: any;
}

export enum SeasonStatus {
  Pending = 'pending',
  Live = 'live',
  Completed = 'completed',
  Disabled = 'disabled',
}
