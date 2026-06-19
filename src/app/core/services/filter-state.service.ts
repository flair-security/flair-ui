import { Injectable, signal, computed } from '@angular/core';

export interface FilterState {
  protocol: string[];
  zone: string[];
  encrypted: 'all' | 'encrypted' | 'unencrypted';
  scoreMin: number;
  scoreMax: number;
  timeRange: '1h' | '6h' | '24h' | '7d' | 'custom';
  search: string;
}

const DEFAULT: FilterState = {
  protocol: [],
  zone: [],
  encrypted: 'all',
  scoreMin: 0,
  scoreMax: 100,
  timeRange: '24h',
  search: '',
};

@Injectable({ providedIn: 'root' })
export class FilterStateService {
  readonly filters = signal<FilterState>({ ...DEFAULT });

  readonly activeCount = computed(() => {
    const f = this.filters();
    let n = 0;
    if (f.protocol.length) n++;
    if (f.zone.length) n++;
    if (f.encrypted !== 'all') n++;
    if (f.scoreMin !== 0 || f.scoreMax !== 100) n++;
    if (f.timeRange !== '24h') n++;
    if (f.search) n++;
    return n;
  });

  update(partial: Partial<FilterState>): void {
    this.filters.update(f => ({ ...f, ...partial }));
  }

  reset(): void {
    this.filters.set({ ...DEFAULT });
  }

  toQueryParams(): Record<string, string> {
    const f = this.filters();
    return {
      protocol: f.protocol.join(','),
      zone: f.zone.join(','),
      encrypted: f.encrypted,
      score_min: String(f.scoreMin),
      score_max: String(f.scoreMax),
      time_range: f.timeRange,
      search: encodeURIComponent(f.search),
    };
  }

  fromQueryParams(params: Record<string, string>): void {
    this.filters.set({
      protocol: params['protocol'] ? params['protocol'].split(',').filter(Boolean) : [],
      zone: params['zone'] ? params['zone'].split(',').filter(Boolean) : [],
      encrypted: (params['encrypted'] as FilterState['encrypted']) ?? 'all',
      scoreMin: Number(params['score_min'] ?? 0),
      scoreMax: Number(params['score_max'] ?? 100),
      timeRange: (params['time_range'] as FilterState['timeRange']) ?? '24h',
      search: decodeURIComponent(params['search'] ?? ''),
    });
  }
}
