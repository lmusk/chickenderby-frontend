export interface RacesRequest {
  page: number;
  limit: number;
  filter?: any;
  sort?: any;
  userWalletId?: string
}

export interface ChickenRacesRequest extends RacesRequest {
  chickenId
}
