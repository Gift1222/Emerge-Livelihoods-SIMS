import { createBrowserRouter } from 'react-router';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import Assignments from './pages/Assignments';
import MyAssignments from './pages/MyAssignments';
import Approvals from './pages/Approvals';
import Condition from './pages/Condition';
import Reports from './pages/Reports';
import Users from './pages/Users';
import Login from './pages/Login';

export const router = createBrowserRouter([
  {
    path: '/login',
    Component: Login,
  },
  {
    path: '/',
    Component: ProtectedRoute,
    children: [
      {
        path: '/',
        Component: Layout,
        children: [
          { index: true, Component: Dashboard },
          {
            path: 'inventory',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Inventory }],
          },
          {
            path: 'assignments',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Assignments }],
          },
          {
            path: 'my-assignments',
            Component: ProtectedRoute,
            children: [{ index: true, Component: MyAssignments }],
          },
          {
            path: 'approvals',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Approvals }],
          },
          {
            path: 'condition',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Condition }],
          },
          {
            path: 'reports',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Reports }],
          },
          {
            path: 'users',
            Component: ProtectedRoute,
            children: [{ index: true, Component: Users }],
          },
        ],
      },
    ],
  },
]);
