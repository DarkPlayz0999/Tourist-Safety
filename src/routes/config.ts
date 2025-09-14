import { ReactNode } from 'react';
import { ROUTES, PERMISSIONS } from './constants';

export interface RouteConfig {
  path: string;
  component: ReactNode;
  protected?: boolean;
  requiredPermission?: string;
  exact?: boolean;
}

export const touristRoutes: RouteConfig[] = [
  {
    path: ROUTES.HOME,
    component: 'TouristApp',
    exact: true
  },
  {
    path: ROUTES.TOURIST_DASHBOARD,
    component: 'Dashboard',
    exact: true
  }
];

export const adminRoutes: RouteConfig[] = [
  {
    path: '/login',
    component: 'AdminLogin',
    exact: true
  },
  {
    path: '/dashboard',
    component: 'AdminDashboard',
    protected: true,
    requiredPermission: PERMISSIONS.VIEW_TOURISTS,
    exact: true
  },
  {
    path: '/',
    component: 'AdminDashboard',
    protected: true,
    requiredPermission: PERMISSIONS.VIEW_TOURISTS,
    exact: true
  }
];

// Route metadata for navigation
export const navigationConfig = {
  admin: [
    {
      name: 'Dashboard',
      path: ROUTES.ADMIN_DASHBOARD,
      icon: 'LayoutDashboard',
      requiredPermission: PERMISSIONS.VIEW_TOURISTS
    },
    {
      name: 'Analytics',
      path: '/admin/analytics',
      icon: 'TrendingUp',
      requiredPermission: PERMISSIONS.VIEW_ANALYTICS
    },
    {
      name: 'Settings',
      path: '/admin/settings',
      icon: 'Settings',
      requiredPermission: PERMISSIONS.MANAGE_SYSTEM
    }
  ],
  tourist: [
    {
      name: 'Home',
      path: ROUTES.HOME,
      icon: 'Home'
    },
    {
      name: 'Dashboard',
      path: ROUTES.TOURIST_DASHBOARD,
      icon: 'LayoutDashboard'
    }
  ]
};
