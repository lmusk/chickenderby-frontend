import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectFusionState = (rootState: RootState) => rootState.fusion;

export const fusionLoadingSelector = createSelector([selectFusionState], (state) => state.loading);

export const fusionChickensSelector = createSelector([selectFusionState], (state) => state.chickens?.rows || []);

export const fusionChickensCountSelector = createSelector([selectFusionState], (state) => state.chickens?.count || 0);

export const fusionChickensReachedSelector = createSelector([selectFusionState], (state) => state.chickens?.isReached || false);

export const fusionChickensLoadingSelector = createSelector([selectFusionState], (state) => state.isLoadingChickens || false);

export const fusionPricesSelector = createSelector([selectFusionState], (state) => state.fusionPrices);
export const isFusedSelector = createSelector([selectFusionState], (state) => state.isFused);
export const isFusingSelector = createSelector([selectFusionState], (state) => state.isFusing);
export const isCheckingFuseAssignmentSelector = createSelector([selectFusionState], (state) => state.isCheckingFuseAssignment);
export const isCheckedFuseAssignmentSelector = createSelector([selectFusionState], (state) => state.isCheckedFuseAssignment);
export const fusionGasLimitSelector = createSelector([selectFusionState], (state) => state.gasLimit);
export const fusionCouponSelector = createSelector([selectFusionState], (state) => state.coupon);
export const fusedChickenIdSelector = createSelector([selectFusionState], (state) => state.fusedChickenId);
export const fusedChickenSelector = createSelector([selectFusionState], (state) => state.fusedChicken);
export const materialChickenASelector = createSelector([selectFusionState], (state) => state.materialChickenA);
export const materialChickenBSelector = createSelector([selectFusionState], (state) => state.materialChickenB);
