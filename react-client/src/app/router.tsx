import { createBrowserRouter, Outlet } from 'react-router-dom';
import { AdminAccessGuard } from '../features/auth/AdminAccessGuard';
import { Layout } from '../shared/ui/Layout';
import { NotFound } from '../pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    errorElement: <NotFound />,
    children: [
      {
        index: true,
        lazy: async () => ({ Component: (await import('../pages/Dashboard')).Dashboard }),
      },
      {
        path: 'catalog',
        lazy: async () => ({ Component: (await import('../features/catalog/Catalog')).Catalog }),
      },
      {
        path: 'catalog/:id',
        lazy: async () => ({ Component: (await import('../pages/ResourceDetail')).ResourceDetail }),
      },
      {
        path: 'request/new/:id',
        lazy: async () => ({ Component: (await import('../features/requests/RequestWizard')).RequestWizard }),
      },
      {
        path: 'requests',
        lazy: async () => ({ Component: (await import('../pages/Requests')).Requests }),
      },
      {
        path: 'requests/:id',
        lazy: async () => ({ Component: (await import('../pages/RequestDetail')).RequestDetail }),
      },
      {
        path: 'admin',
        element: (
          <AdminAccessGuard>
            <Outlet />
          </AdminAccessGuard>
        ),
        children: [
          {
            index: true,
            lazy: async () => ({ Component: (await import('../pages/Admin')).Admin }),
          },
          {
            path: 'create',
            lazy: async () => ({ Component: (await import('../pages/AdminCreate')).AdminCreate }),
          },
          {
            path: 'edit/:id',
            lazy: async () => ({ Component: (await import('../pages/AdminEdit')).AdminEdit }),
          },
        ],
      },
      { path: '*', element: <NotFound /> },
    ],
  },
]);
