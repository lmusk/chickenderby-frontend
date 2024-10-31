import { createAction } from '@reduxjs/toolkit';

export const getCoinPreSaleEnabledAction = createAction('GET_COIN_PRE_SALE_ENABLED', (data?: any) => ({
  payload: data,
}));
