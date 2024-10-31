export interface TournamentRankingsRequest {
  url: string,
  peckingOrder?: string
  userWalletId?: string
  page: number;
  limit: number;
  sort?: any;
}
