import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectBawkPreSaleState = (rootState: RootState) => rootState.bawkPreSale;

export const isBawkPreSaleLoadingSelector = createSelector([selectBawkPreSaleState], (state) => state.isLoading);
export const bawkPreSaleInfoSelector = createSelector([selectBawkPreSaleState], (state) => state.data);
export const bawkPreSaleRefundDataSelector = createSelector([selectBawkPreSaleState], (state) => state.refundData);
export const bawkPreSaleDatesSelector = createSelector([selectBawkPreSaleState], (state) => state.dates);
