import { inject } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { DemoRoleService } from '../state/demo-role.service';

export const demoRoleInterceptor: HttpInterceptorFn = (request, next) => {
  const demoRole = inject(DemoRoleService);
  const isMutation = ['POST', 'PATCH', 'DELETE'].includes(request.method);

  if (isMutation && demoRole.isEditor()) {
    return next(request.clone({ setHeaders: { 'X-Demo-Role': 'editor' } }));
  }

  return next(request);
};
