import { createAction } from '@reduxjs/toolkit';

export const setChickenLoadingAction = createAction(
  'user/loadingChickens',
  (data: boolean) => ({
    payload: data,
  }),
);
