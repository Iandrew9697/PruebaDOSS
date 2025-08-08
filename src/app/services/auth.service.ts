import { Injectable } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class AuthService {
  login(user: string, pass: string): boolean {
    if (user.trim() && pass.trim()) {
      localStorage.setItem('loggedIn', 'true');
      return true;
    }
    return false;
  }
  logout() { localStorage.removeItem('loggedIn'); }
  isLoggedIn(): boolean { return localStorage.getItem('loggedIn') === 'true'; }
}