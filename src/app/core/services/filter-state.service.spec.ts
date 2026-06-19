import { TestBed } from '@angular/core/testing';
import { FilterStateService } from './filter-state.service';

describe('FilterStateService', () => {
  let service: FilterStateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(FilterStateService);
  });

  it('activeCount is 0 at default', () => {
    expect(service.activeCount()).toBe(0);
  });

  it('activeCount increments when protocol set', () => {
    service.update({ protocol: ['gRPC'] });
    expect(service.activeCount()).toBe(1);
  });

  it('activeCount counts multiple filters', () => {
    service.update({ protocol: ['HTTP'], encrypted: 'encrypted', scoreMin: 10 });
    expect(service.activeCount()).toBe(3);
  });

  it('reset clears all filters to default', () => {
    service.update({ protocol: ['HTTP'], encrypted: 'encrypted', scoreMin: 10 });
    service.reset();
    expect(service.activeCount()).toBe(0);
    expect(service.filters().protocol).toEqual([]);
  });

  it('fromQueryParams roundtrips toQueryParams', () => {
    service.update({ protocol: ['gRPC'], scoreMin: 10, scoreMax: 50, search: 'api-gw' });
    const params = service.toQueryParams();
    service.reset();
    service.fromQueryParams(params);
    expect(service.filters().protocol).toEqual(['gRPC']);
    expect(service.filters().scoreMin).toBe(10);
    expect(service.filters().scoreMax).toBe(50);
    expect(service.filters().search).toBe('api-gw');
  });

  it('search is URL-encoded in toQueryParams', () => {
    service.update({ search: '<script>' });
    const params = service.toQueryParams();
    expect(params['search']).toBe(encodeURIComponent('<script>'));
  });
});
