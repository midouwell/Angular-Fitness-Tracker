import { Action } from "@ngrx/store";
import { Exercice } from "./exercice.model";

export const SET_AVAILABLE_TRAININGS = '[Training] Set Available Trainings';
export const SET_FINISHED_TRAININGS = '[Training] Set Finished Trainings';
export const STOP_TRAINING = '[Training] Start Training';
export const START_TRAINING = '[Training] Stop Training';

export class SetAvailableTrainings implements Action {
    readonly type = SET_AVAILABLE_TRAININGS;
    constructor(public payload: Exercice[]){ };
   
};
export class SetFinishedTraining implements Action {
    readonly type = SET_FINISHED_TRAININGS;
    constructor(public payload: Exercice[]){};
};
export class StartTraining implements Action {
    readonly type = START_TRAINING;
    constructor(public payload: string){};
};
export class StopTraining implements Action {
    readonly type = STOP_TRAINING;
    constructor(public payload: null){};
};

export type TrainingActions = SetAvailableTrainings | SetFinishedTraining | StartTraining | StopTraining;