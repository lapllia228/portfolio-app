import { Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';

@Injectable({ providedIn: 'root' })
export class AuthService {
  isAuthor = signal(false);

  constructor(private s: StorageService) {
    if (this.s.get<boolean>('isAuthor')) this.isAuthor.set(true);
  }

  login(pin: string): boolean {
    if (pin === '2025') {
      this.isAuthor.set(true);
      this.s.set('isAuthor', true);
      return true;
    }
    return false;
  }

  logout(): void {
    this.isAuthor.set(false);
    this.s.remove('isAuthor');
  }
}
