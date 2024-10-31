import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectLandState = (rootState: RootState) => rootState.land;

export const isMintingSelector = createSelector([selectLandState], (state) => state.isMinting);

export const isMintedSelector = createSelector([selectLandState], (state) => state.isMinted);

export const isCheckedMintSelector = createSelector([selectLandState], (state) => state.isCheckedMint);

export const landLoadingSelector = createSelector([selectLandState], (state) => state.loading || false);
export const landsSelector = createSelector([selectLandState], (state) => state.lands || []);
