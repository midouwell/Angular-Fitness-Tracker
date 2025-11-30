import { Exercice } from "./exercice.model";
import { SET_AVAILABLE_TRAININGS, SET_FINISHED_TRAININGS, START_TRAINING, STOP_TRAINING, TrainingActions } from "./training.actions";

export interface State {
    availableExercices: Exercice[];
    finishedExercices: Exercice[];
    activeTraining: Exercice;
}

export const initialState: State = {
    availableExercices: [],
    finishedExercices: [],
    activeTraining: {
        id: "",
        name: "",
        duration: 0,
        calories: 0
    }
}

export function trainingReducer(state: State = initialState, action: TrainingActions) {
    switch (action.type) {
        case SET_AVAILABLE_TRAININGS:
            return {
                ...state,
                availableExercices: action.payload
            };
        case SET_FINISHED_TRAININGS:
            return {
                ...state,
                finishedExercices: action.payload
            };
            case START_TRAINING:
            return {
                ...state,
                //activeTraining: state.availableExercices.find(exercice => exercice.id === action.payload)
                activeTraining: { ...state.availableExercices.find(ex => ex.id === action.payload) }
            };
            case STOP_TRAINING:
            return {
                ...state,
                activeTraining: null
            };
        default:
            return state
    }
    
}
export const getAvailableTrainings = (state: State) => state.availableExercices;
export const getFinishedTraining = (state: State) => state.finishedExercices;
export const getActiveTraining = (state: State) => state.activeTraining;
export const getIsTraining = ((state: State) => state.activeTraining != null);
