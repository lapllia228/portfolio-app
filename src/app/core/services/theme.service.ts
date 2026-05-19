import { Injectable, signal } from '@angular/core';
import { StorageService } from './storage.service';

export type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  theme = signal<Theme>('dark');

  constructor(private s: StorageService) {
    const saved = this.s.get<Theme>('theme') ?? 'dark';
    this.theme.set(saved);
    document.documentElement.setAttribute('data-theme', saved);
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.theme.set(next);
    this.s.set('theme', next);
    document.documentElement.setAttribute('data-theme', next);
  }
}
