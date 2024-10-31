import { createAction } from '@reduxjs/toolkit';

export const getCoinRequest = createAction('exchange/getCoin', (data: any) => ({
  payload: data,
}));
