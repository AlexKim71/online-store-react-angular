import { inject } from '@angular/core';
import type { CanActivateFn, CanDeactivateFn } from '@angular/router';
import { Router } from '@angular/router';
import { DemoRoleService } from '../state/demo-role.service';

export interface HasUnsavedChanges {
  canLeave(): boolean;
}

export const demoEditorGuard: CanActivateFn = () => {
  const demoRole = inject(DemoRoleService);
  const router = inject(Router);
  return demoRole.isEditor() ? true : router.createUrlTree(['/access-denied']);
};

export const pendingChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) =>
  component.canLeave() || window.confirm('Є незбережені зміни. Залишити сторінку?');
