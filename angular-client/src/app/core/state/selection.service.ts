import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class SelectionService {
  private readonly selectedIdsState = signal<string[]>([]);
  readonly selectedIds = this.selectedIdsState.asReadonly();
  readonly selectedCount = computed(() => this.selectedIdsState().length);

  has(id: string): boolean {
    return this.selectedIdsState().includes(id);
  }

  toggle(id: string) {
    this.selectedIdsState.update((ids) =>
      ids.includes(id) ? ids.filter((selectedId) => selectedId !== id) : [...ids, id],
    );
  }
}
