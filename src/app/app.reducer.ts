import { ActionReducer, ActionReducerMap, createFeatureSelector, createSelector } from '@ngrx/store';
import * as fromUi from '../app/shared/ui.reducer';
import * as fromAuth from './auth/auth.reducer';
import * as fromTraining from './training/training.reducer'

export interface State {
    ui: fromUi.State;
    auth: fromAuth.State;
    training: fromTraining.State;
};

export const reducers: ActionReducerMap<State> = {
    ui: fromUi.uiReducer,
    auth: fromAuth.authReducer as ActionReducer<fromAuth.State, any>,
    training: fromTraining.trainingReducer as ActionReducer<fromTraining.State, any>
};

export const getUiState = createFeatureSelector<fromUi.State>('ui');
export const getIsLoading = createSelector(getUiState, fromUi.getIsLoading)

export const getAuthState = createFeatureSelector<fromAuth.State>('auth');
export const getIsAuthenticated = createSelector(getAuthState, fromAuth.getAuthenticated)

export const getTrainingState = createFeatureSelector<fromTraining.State>('training');
export const getAvailableTrainings = createSelector(getTrainingState, fromTraining.getAvailableTrainings);
export const getFinishedTraining = createSelector(getTrainingState, fromTraining.getFinishedTraining);
export const getActiveTraining = createSelector(getTrainingState, fromTraining.getActiveTraining);
export const getIsTraining = createSelector(getTrainingState, fromTraining.getIsTraining);


