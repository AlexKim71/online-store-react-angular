import type { Routes } from '@angular/router';
import { demoEditorGuard, pendingChangesGuard } from './core/routing/guards';
import { categoriesResolver, resourceResolver } from './core/routing/resolvers';

export const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./features/dashboard/dashboard.component').then((module) => module.DashboardComponent),
  },
  {
    path: 'catalog',
    resolve: { categoriesResult: categoriesResolver },
    loadComponent: () => import('./features/catalog/catalog.component').then((module) => module.CatalogComponent),
  },
  {
    path: 'catalog/:id',
    resolve: { resourceResult: resourceResolver },
    loadComponent: () => import('./features/resources/resource-detail.component').then((module) => module.ResourceDetailComponent),
  },
  {
    path: 'request/new/:id',
    loadComponent: () => import('./features/requests/request-wizard.component').then((module) => module.RequestWizardComponent),
  },
  {
    path: 'requests',
    loadComponent: () => import('./features/requests/requests.component').then((module) => module.RequestsComponent),
  },
  {
    path: 'requests/:id',
    loadComponent: () => import('./features/requests/request-detail.component').then((module) => module.RequestDetailComponent),
  },
  {
    path: 'admin',
    canActivate: [demoEditorGuard],
    children: [
      {
        path: '',
        pathMatch: 'full',
        loadComponent: () => import('./features/admin/admin.component').then((module) => module.AdminComponent),
      },
      {
        path: 'create',
        canActivate: [demoEditorGuard],
        resolve: { editorData: categoriesResolver },
        loadComponent: () => import('./features/admin/resource-editor.component').then((module) => module.ResourceEditorComponent),
      },
      {
        path: 'edit/:id',
        canActivate: [demoEditorGuard],
        canDeactivate: [pendingChangesGuard],
        resolve: {
          editorData: categoriesResolver,
          resourceResult: resourceResolver,
        },
        loadComponent: () => import('./features/admin/resource-editor.component').then((module) => module.ResourceEditorComponent),
      },
    ],
  },
  {
    path: 'access-denied',
    loadComponent: () => import('./features/access-denied.component').then((module) => module.AccessDeniedComponent),
  },
  {
    path: '**',
    loadComponent: () => import('./features/not-found.component').then((module) => module.NotFoundComponent),
  },
];
