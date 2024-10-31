import { createSelector } from 'reselect';
import { RootState } from '../common/reducer';

export const selectTournamentState = (rootState: RootState) => rootState.season;

export const seasonSelector = createSelector([selectTournamentState], (state) => state.season);
export const seasonLoadingSelector = createSelector([selectTournamentState], (state) => state.loading);
export const seasonsSelector = createSelector([selectTournamentState], (state) => state.seasons?.rows || []);
export const seasonsCountSelector = createSelector([selectTournamentState], (state) => state.seasons?.count || 0);
export const seasonsReachedSelector = createSelector([selectTournamentState], (state) => state.seasons?.isReached || false);
export const seasonRankingsLoadingSelector = createSelector([selectTournamentState], (state) => state.seasonRankingsLoading);
export const seasonRankingsSelector = createSelector([selectTournamentState], (state) => state.seasonRankings?.rows || []);
export const seasonRankingsCountSelector = createSelector([selectTournamentState], (state) => state.seasonRankings?.count || 0);
export const seasonRankingsReachedSelector = createSelector([selectTournamentState], (state) => state.seasonRankings?.isReached || false);
