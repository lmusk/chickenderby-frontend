export enum ProviderEventsEnum {
  AccountsChanged = 'accountsChanged',
}

export type ProviderEvents = {
  [ProviderEventsEnum.AccountsChanged]: string[];
};
