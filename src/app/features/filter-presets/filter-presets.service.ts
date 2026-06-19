import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { FilterState } from '../../core/services/filter-state.service';

export interface Preset {
  id: number;
  name: string;
  filters: Partial<FilterState>;
  pinned: boolean;
  pin_order?: number;
}

const MAX_PRESETS = 20;
const MAX_PINNED = 5;

@Injectable({ providedIn: 'root' })
export class FilterPresetsService {
  readonly presets = signal<Preset[]>([]);

  readonly pinned = computed(() =>
    this.presets().filter(p => p.pinned).sort((a, b) => (a.pin_order ?? 99) - (b.pin_order ?? 99))
  );

  readonly canCreate = computed(() => this.presets().length < MAX_PRESETS);
  readonly canPin = computed(() => this.pinned().length < MAX_PINNED);

  constructor(private http: HttpClient) {}

  load(): void {
    this.http.get<Preset[]>('/api/v1/filter-presets').subscribe(p => this.presets.set(p));
  }

  save(name: string, filters: Partial<FilterState>): void {
    if (!this.canCreate()) return;
    this.http.post<{ id: number }>('/api/v1/filter-presets', { name, filters })
      .subscribe(({ id }) => {
        this.presets.update(ps => [...ps, { id, name, filters, pinned: false }]);
      });
  }

  pin(id: number): void {
    if (!this.canPin()) return;
    const pinOrder = this.pinned().length;
    this.http.patch(`/api/v1/filter-presets/${id}`, { pinned: true, pin_order: pinOrder }).subscribe(() => {
      this.presets.update(ps =>
        ps.map(p => p.id === id ? { ...p, pinned: true, pin_order: pinOrder } : p)
      );
    });
  }

  unpin(id: number): void {
    this.http.patch(`/api/v1/filter-presets/${id}`, { pinned: false, pin_order: null }).subscribe(() => {
      this.presets.update(ps => ps.map(p => p.id === id ? { ...p, pinned: false, pin_order: undefined } : p));
    });
  }

  delete(id: number): void {
    this.http.delete(`/api/v1/filter-presets/${id}`).subscribe(() => {
      this.presets.update(ps => ps.filter(p => p.id !== id));
    });
  }
}
