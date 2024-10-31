export interface FusionRequest {
  materialChickenIds: number[];
  serums: number,
  gasLimit?: number,
  transactionHash?: string,
  fusedChickenId?: number,
  coupon?: any;
  lockedTraits?: {
    alpha?: LockedTrait;
    beta?: LockedTrait;
    gamma?: LockedTrait;
  }
}

export interface LockedTrait {
  chickenId: number;
  trait: string
}
