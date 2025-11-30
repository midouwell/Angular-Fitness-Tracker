import { Component, EventEmitter, OnDestroy, OnInit, Output } from '@angular/core';
import { Subscription } from 'rxjs/internal/Subscription';
import { AuthService } from 'src/app/auth/auth.service';
import { Store } from "@ngrx/store";
import * as AUth from '../../auth/auth.reducer'
import * as fromRoot from '../../app.reducer';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css']
})
export class HeaderComponent implements OnInit, OnDestroy {
  @Output() sidenaveToggle = new EventEmitter<void>();
  isAuth$!: Observable<boolean>;
  authSubscription!: Subscription;
  constructor(private authService: AuthService, private store: Store<fromRoot.State>) { }
  ngOnInit(): void {
    // this.authSubscription = this.authService.authChange.subscribe(authStatus => {
    //   this.isAuth = authStatus;
    // })
    this.isAuth$ = this.store.select(fromRoot.getIsAuthenticated);
  };
  onToggleSidenav() {
    this.sidenaveToggle.emit();
  };
  onLogout() {
    this.authService.logout();
  };
  ngOnDestroy(): void {
    if (this.authSubscription) {
      this.authSubscription.unsubscribe();
    }
  };
}
