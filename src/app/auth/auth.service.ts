import { AuthData } from "./auth-data.model";
import { Injectable, NgZone } from "@angular/core";
import { Router } from "@angular/router";
import {
    Auth,
    authState,
    createUserWithEmailAndPassword,
    GoogleAuthProvider,
    onAuthStateChanged,
    sendPasswordResetEmail,
    signInWithEmailAndPassword,
    signInWithPopup,
    signOut,
    sendEmailVerification
} from '@angular/fire/auth';
import { TrainingService } from "../training/training.service";
import { MatSnackBar } from '@angular/material/snack-bar';
import { UIService } from "../shared/ui.service";
import { Store } from "@ngrx/store";
import * as fromRoot from '../app.reducer';
import * as UI from '../shared/ui.actions';
import * as AUth from '../auth/auth.actions';

@Injectable()
export class AuthService {
    //authChange = new Subject<boolean>();
    //private isAuthenticated = false;
    constructor(private router: Router, private auth: Auth, private ngZone: NgZone,
        private trainingService: TrainingService, private uiService: UIService, private store: Store<{ui: fromRoot.State, auth: fromRoot.State}>) { };
    initAuthListener() {
        authState(this.auth).subscribe(user => {
            if (user) {
                //this.isAuthenticated = true;
                //this.authChange.next(true);
                this.store.dispatch(new AUth.SetAuthenticated());

                this.router.navigate(['/training']);
            } else {
                this.trainingService.cancelFbSubscriptions();
                //this.isAuthenticated = false;
                //this.authChange.next(false);
                this.store.dispatch(new AUth.SetUnAuthenticated());
                this.router.navigate(['/login']);
            }
        });
    }
    registerUser(authDta: AuthData) {
        //this.uiService.loadingStateChanged.next(true);
        this.store.dispatch(new UI.StartLoading());
        createUserWithEmailAndPassword(this.auth, authDta.email, authDta.password)
            .then((result) => {
              //  this.ngZone.run(() => {
                   // this.uiService.loadingStateChanged.next(false);
                   this.store.dispatch(new UI.StopLoading());
              //  });
            })
            .catch((error) => {
                //this.uiService.loadingStateChanged.next(false);
                this.store.dispatch(new UI.StopLoading());
                console.log(error);
                //window.alert(error.message);
                // this.snackbar.open(error.message, 'null', {duration: 3000});
                // this.snackbar.open(error.message, undefined, { duration: 6000 });
                this.uiService.showSnackBar(error.message, undefined, 6000);
            });
    }
    login(authDta: AuthData) {
        this.store.dispatch(new UI.StartLoading());
        //this.uiService.loadingStateChanged.next(true);
        signInWithEmailAndPassword(this.auth, authDta.email, authDta.password)
            .then((result: any) => {
              //  this.ngZone.run(() => {
                    //this.uiService.loadingStateChanged.next(true);
                    this.store.dispatch(new UI.StopLoading);
                    this.store.dispatch(new AUth.SetAuthenticated());

             //   });
            })
            .catch((error) => {
                //this.uiService.loadingStateChanged.next(false);
                console.log(error);
                //window.alert(error.message);
                // this.snackbar.open(error.message, undefined, { duration: 6000 });
                this.store.dispatch(new UI.StopLoading);
                this.uiService.showSnackBar(error.message, undefined, 6000);
            });
    }
    logout() {
        this.auth.signOut();
    }

    // isAuth() {
    //     return this.isAuthenticated;
    // }
}