import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectCoinPreSaleState = (rootState: RootState) => rootState.coinPreSale;

export const isPreSaleEnabledSelector = createSelector([selectCoinPreSaleState], (state) => state.isEnabled);
