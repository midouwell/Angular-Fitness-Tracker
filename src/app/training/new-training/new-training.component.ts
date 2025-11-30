import { Component, OnInit } from '@angular/core';
import { Exercice } from '../exercice.model';
import { TrainingService } from '../training.service';
import { NgForm } from '@angular/forms';
import { Firestore } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { UIService } from 'src/app/shared/ui.service';
import * as fromTraining from '../training.reducer';
import { Store } from '@ngrx/store';
import * as fromRoot from '../../app.reducer';

@Component({
  selector: 'app-new-training',
  templateUrl: './new-training.component.html',
  styleUrls: ['./new-training.component.css']
})
export class NewTrainingComponent implements OnInit {

  exercises$!: Observable<Exercice[]>;
  isLoading$!: Observable<boolean>;

  constructor(private trainingService: TrainingService, private db: Firestore, private uiService: UIService, private store: Store<fromTraining.State>) { }

  ngOnInit(): void {
    if( this.store.select(fromRoot.getIsLoading)){
      this.isLoading$ = this.store.select(fromRoot.getIsLoading);
    }
    

    if(this.store.select(fromRoot.getAvailableTrainings)){
      this.exercises$ = this.store.select(fromRoot.getAvailableTrainings);
    }
   
    console.log('isLoading = '+ this.isLoading$ + '===' + 'exercises = ' + this.exercises$)

    this.fetchExercises();
  }
  onStartTraining(form: NgForm) {
    const selectedExerciseId = form.value.exercise;
    if (selectedExerciseId) {
      this.trainingService.startExercise(selectedExerciseId);
    }
  }

  fetchExercises() {
    this.trainingService.fetchAvailaibleExercices();
  }
}