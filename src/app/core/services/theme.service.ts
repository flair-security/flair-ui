import { Injectable, signal, effect } from '@angular/core';
import { HttpClient } from '@angular/common/http';

type Theme = 'dark' | 'light';

@Injectable({ providedIn: 'root' })
export class ThemeService {
  readonly theme = signal<Theme>('dark');

  constructor(private http: HttpClient) {
    const stored = localStorage.getItem('flair-theme') as Theme | null;
    const osPrefers: Theme = window.matchMedia('(prefers-color-scheme: light)').matches
      ? 'light'
      : 'dark';
    this.apply(stored ?? osPrefers);

    effect(() => {
      document.documentElement.setAttribute('data-theme', this.theme());
      localStorage.setItem('flair-theme', this.theme());
    });
  }

  toggle(): void {
    const next: Theme = this.theme() === 'dark' ? 'light' : 'dark';
    this.apply(next);
    // Optimistic — UI switches immediately, backend persists async
    this.http.patch('/api/v1/users/me/preferences', { theme: next }).subscribe();
  }

  apply(theme: Theme): void {
    this.theme.set(theme);
  }
}
