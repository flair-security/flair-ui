import { Injectable, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';

type Locale = 'en' | 'fr';

@Injectable({ providedIn: 'root' })
export class LocaleService {
  readonly locale = signal<Locale>('en');

  constructor(private http: HttpClient) {
    const browserLang: Locale = navigator.language.startsWith('fr') ? 'fr' : 'en';
    this.locale.set(browserLang);
  }

  setLocale(locale: Locale): void {
    this.locale.set(locale);
    this.http.patch('/api/v1/users/me/preferences', { language: locale }).subscribe();
  }

  loadFromPreferences(locale: Locale): void {
    this.locale.set(locale);
  }
}
