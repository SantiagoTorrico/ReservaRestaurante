import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private adminCredentials = { user: 'admin', pass: 'maison2025' };
  private _isAdmin$ = new BehaviorSubject<boolean>(false);
  isAdmin$ = this._isAdmin$.asObservable();

  get isAdmin(): boolean { return this._isAdmin$.value; }

  login(user: string, pass: string): boolean {
    if (user === this.adminCredentials.user && pass === this.adminCredentials.pass) {
      this._isAdmin$.next(true);
      sessionStorage.setItem('maison_admin', '1');
      return true;
    }
    return false;
  }

  logout(): void {
    this._isAdmin$.next(false);
    sessionStorage.removeItem('maison_admin');
  }

  checkSession(): void {
    if (sessionStorage.getItem('maison_admin') === '1') {
      this._isAdmin$.next(true);
    }
  }
}
