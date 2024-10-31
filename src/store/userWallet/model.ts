export interface RegisterRequest {
  userWalletId: string;
  signature: string;
}

export interface LoginRequest {
  userWalletId: string;
  signature: string;
}

export interface BalanceRequest {
  bawkEscrowBalance?: number;
  bawkBalance?: number;
  jewelsBalance?: number;
}

export interface UpdateRequest {
  firstName?: string;
  lastName?: string;
  username?: string;
  firebaseToken?: string;
  isConfirmedTos?: boolean;
}
