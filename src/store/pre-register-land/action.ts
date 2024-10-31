import { createAction } from '@reduxjs/toolkit';

export const getPreRegisterLandStatsAction = createAction('GET_PRE_REGISTER_LAND_STATS', (data?: any) => ({
  payload: data,
}));
