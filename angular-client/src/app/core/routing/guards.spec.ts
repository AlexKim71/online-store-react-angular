import type { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { vi } from 'vitest';
import { pendingChangesGuard, type HasUnsavedChanges } from './guards';

const route = {} as ActivatedRouteSnapshot;
const state = {} as RouterStateSnapshot;

describe('pendingChangesGuard', () => {
  it('allows leaving a pristine form without prompting', () => {
    const confirm = vi.spyOn(window, 'confirm');
    const component: HasUnsavedChanges = { canLeave: () => true };

    expect(pendingChangesGuard(component, route, state, state)).toBe(true);
    expect(confirm).not.toHaveBeenCalled();
  });

  it('asks before leaving a form with unsaved changes', () => {
    const confirm = vi.spyOn(window, 'confirm').mockReturnValue(false);
    const component: HasUnsavedChanges = { canLeave: () => false };

    expect(pendingChangesGuard(component, route, state, state)).toBe(false);
    expect(confirm).toHaveBeenCalledWith('Є незбережені зміни. Залишити сторінку?');
  });
});
