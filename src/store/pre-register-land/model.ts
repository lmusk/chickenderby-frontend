export interface IPreRegisterLandPayload {
  name: string;
  email: string;
  grecaptcha: string;
  referralCode?: string;
}

export interface IPreRegisterLandStats {
  totalCount?: number;
}

export interface IPreRegisterLandValidateNamePayload {
  name: string;
}

export interface IPreRegisterLandValidateEmailPayload {
  email: string;
}
