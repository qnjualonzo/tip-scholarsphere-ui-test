// Configuration file for API settings
const rawApiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
const apiBaseUrl = rawApiBaseUrl.replace(/\/+$/, '');

export const config = {
  API_BASE_URL: apiBaseUrl,

  // API endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      signup: '/auth/signup',
      me: '/auth/me',
    },
    lookups: {
      departments: '/lookups/departments',
      colleges: '/lookups/colleges',
      campuses: '/lookups/campuses',
      schoolYears: '/lookups/school-years',
      semesters: '/lookups/semesters',
    },
    users: {
      me: '/auth/me',
      all: '/users/',
    },
  },

  // Other settings
  tokenKey: 'authToken',
  userKey: 'user',
};
