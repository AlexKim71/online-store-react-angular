import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class DemoRoleService {
  private readonly editorState = signal(true);
  readonly isEditor = computed(() => this.editorState());
  readonly roleName = computed(() => this.editorState() ? 'editor' : 'viewer');

  toggleRole() {
    this.editorState.update((isEditor) => !isEditor);
  }
}
