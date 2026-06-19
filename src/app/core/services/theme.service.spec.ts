import { TestBed } from '@angular/core/testing';
import { ThemeService } from './theme.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('ThemeService', () => {
  let service: ThemeService;

  beforeEach(() => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: jest.fn().mockReturnValue({ matches: false }),
    });
    localStorage.clear();
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(ThemeService);
  });

  it('defaults to dark when no stored preference and OS=light not set', () => {
    expect(service.theme()).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('toggle switches from dark to light and patches preferences', () => {
    const http = TestBed.inject(HttpTestingController);
    service.toggle();
    expect(service.theme()).toBe('light');
    http.expectOne('/api/v1/users/me/preferences').flush({});
    http.verify();
  });

  it('apply does not call API', () => {
    const http = TestBed.inject(HttpTestingController);
    service.apply('light');
    expect(service.theme()).toBe('light');
    http.expectNone('/api/v1/users/me/preferences');
  });
});
