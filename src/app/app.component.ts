import { Component, OnInit } from '@angular/core';
import { AuthService } from './core/services/auth.service';
import { Observable } from 'rxjs';
import { map } from 'rxjs/operators';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit {
    isLoggedIn$: Observable<boolean>;

    constructor(private authService: AuthService) {
        // Simple observable to check login state (polling or subject based is better, but this is a quick fix)
        // Ideally AuthService should have a BehaviorSubject for currentUser
        this.isLoggedIn$ = new Observable(observer => {
            observer.next(this.authService.isLoggedIn());
            // Simple polling to update UI on login/logout
            setInterval(() => {
                observer.next(this.authService.isLoggedIn());
            }, 1000);
        });
    }

    ngOnInit() { }

    logout() {
        this.authService.logout();
    }
}
