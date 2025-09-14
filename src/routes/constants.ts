// Route paths constants
export const ROUTES = {
  // Tourist routes
  HOME: '/',
  TOURIST_DASHBOARD: '/dashboard',
  
  // Admin routes
  ADMIN_LOGIN: '/admin/login',
  ADMIN_DASHBOARD: '/admin/dashboard',
  ADMIN_USERS: '/admin/users',
  ADMIN_ROOT: '/admin',
  
  // API routes (for future backend integration)
  API: {
    AUTH: '/api/auth',
    TOURISTS: '/api/tourists',
    EMERGENCY: '/api/emergency',
    ANALYTICS: '/api/analytics'
  }
} as const;

// Route permissions
export const PERMISSIONS = {
  VIEW_TOURISTS: 'view_tourists',
  MANAGE_TOURISTS: 'manage_tourists',
  VIEW_ANALYTICS: 'view_analytics',
  MANAGE_SYSTEM: 'manage_system',
  EMERGENCY_RESPONSE: 'emergency_response'
} as const;

// User roles
export const ROLES = {
  ADMIN: 'admin',
  OPERATOR: 'operator',
  SUPERVISOR: 'supervisor'
} as const;
