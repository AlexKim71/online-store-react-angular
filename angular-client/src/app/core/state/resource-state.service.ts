import { Injectable, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class ResourceStateService {
  private readonly versionState = signal(0);
  readonly version = this.versionState.asReadonly();

  invalidate() {
    this.versionState.update((version) => version + 1);
  }
}
