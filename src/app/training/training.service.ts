import { Observable, Subject, Subscription, take } from "rxjs";
import { Exercice } from "./exercice.model";
import { Firestore, collection, collectionData, addDoc, doc } from "@angular/fire/firestore";
import { Injectable } from '@angular/core';
import { UIService } from "../shared/ui.service";
import { Store } from '@ngrx/store';
import * as UI from '../shared/ui.actions';
import * as Training from './training.actions';
import * as fromTraining from './training.reducer';

@Injectable()
export class TrainingService {

    private fbSubscriptions: Subscription[] = [];

    constructor(private db: Firestore, private uiService: UIService, private store: Store<fromTraining.State>) { }

    fetchAvailaibleExercices() {
        const itemCollection = collection(this.db, 'availableExercises');
        const exercices = collectionData(itemCollection, { idField: 'id' }) as Observable<Exercice[]>;

        this.fbSubscriptions.push(
            exercices.subscribe(
                (exercices: Exercice[]) => {
                    if (exercices == null || exercices == undefined || exercices.length <= 0) {
                        this.store.dispatch(new UI.StopLoading);
                        this.uiService.showSnackBar('Fetching exercices failed, try again later', undefined, 6000);
                    } else {
                       
                        this.store.dispatch(new UI.StopLoading);
                        this.store.dispatch(new Training.SetAvailableTrainings(exercices));

                    }
                }
            )
        );


    };
    startExercise(selectedId: string) {
        this.store.dispatch(new Training.StartTraining(selectedId));
    }
    completeExercice() {
        this.store.select(fromTraining.getActiveTraining).pipe(take(1)).subscribe(ex => {
            this.addDataToDataBase({ ...ex, date: new Date(), state: 'completed' });
        })
        this.store.dispatch(new Training.StopTraining(null));
    };
    cancelExercice(progress: number) {
        this.store.select(fromTraining.getActiveTraining).pipe(take(1)).subscribe(ex => {
            this.addDataToDataBase({
                ...ex,
                duration: ex.duration * (progress / 100),
                calories: ex.calories * (progress / 100),
                date: new Date(),
                state: 'cancelled'
            });
            this.store.dispatch(new Training.StopTraining(null));
        });
    };
    fetchCompletedOrCancelledExercises() {
        const itemCollection = collection(this.db, 'finishedExercices');
        const t = collectionData(itemCollection, { idField: 'id' }) as Observable<Exercice[]>;
        this.fbSubscriptions.push(t.subscribe((exercices: Exercice[]) => {
            this.store.dispatch(new Training.SetFinishedTraining(exercices));
        }))
    };
    addDataToDataBase(exercices: Exercice) {
        const itemCollection = collection(this.db, 'finishedExercices');
        addDoc(itemCollection, exercices)
    };
    cancelFbSubscriptions() {
        this.fbSubscriptions.forEach(sub => {
            sub.unsubscribe();
        })
    }
}
