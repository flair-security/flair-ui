import { TestBed } from '@angular/core/testing';
import { FilterPresetsService } from './filter-presets.service';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

describe('FilterPresetsService', () => {
  let service: FilterPresetsService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(FilterPresetsService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('load() populates presets signal', () => {
    service.load();
    http.expectOne('/api/v1/filter-presets').flush([
      { id: 1, name: 'gRPC only', filters: { protocol: ['gRPC'] }, pinned: true, pin_order: 0 },
    ]);
    expect(service.presets().length).toBe(1);
    expect(service.pinned().length).toBe(1);
  });

  it('canCreate false when 20 presets', () => {
    const twenty = Array.from({ length: 20 }, (_, i) => ({
      id: i, name: `p${i}`, filters: {}, pinned: false,
    }));
    service.presets.set(twenty);
    expect(service.canCreate()).toBe(false);
  });

  it('canPin false when 5 pinned', () => {
    const five = Array.from({ length: 5 }, (_, i) => ({
      id: i, name: `p${i}`, filters: {}, pinned: true, pin_order: i,
    }));
    service.presets.set(five);
    expect(service.canPin()).toBe(false);
  });

  it('save() calls POST and adds to presets', () => {
    service.save('test', { protocol: ['HTTP'] });
    http.expectOne('/api/v1/filter-presets').flush({ id: 42 });
    expect(service.presets().find(p => p.id === 42)?.name).toBe('test');
  });

  it('delete() calls DELETE and removes from presets', () => {
    service.presets.set([{ id: 1, name: 'x', filters: {}, pinned: false }]);
    service.delete(1);
    http.expectOne('/api/v1/filter-presets/1').flush(null);
    expect(service.presets().length).toBe(0);
  });

  it('pin() blocked when 5 already pinned', () => {
    const five = Array.from({ length: 5 }, (_, i) => ({
      id: i, name: `p${i}`, filters: {}, pinned: true, pin_order: i,
    }));
    service.presets.set([...five, { id: 99, name: 'new', filters: {}, pinned: false }]);
    service.pin(99);
    http.expectNone('/api/v1/filter-presets/99');
  });
});
