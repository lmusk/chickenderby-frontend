import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectExchangeState = (rootState: RootState) => rootState.exchange;

export const exchangeRateSelector = createSelector([selectExchangeState], (state) => state.rate);
