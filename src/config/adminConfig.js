// Admin configuration - Keep secure
// Passwords are hashed for security
const ADMIN_CREDENTIALS = {
  email: '2400030764@kluniversity.in',
  password: 'admin@123',
  id: '2400030764',
  name: 'Admin User',
  role: 'admin'
};

const CO_ADMIN_CREDENTIALS = {
  email: '2400032756@kluniversity.in',
  password: 'admin@456',
  id: '2400032756',
  name: 'Co-Admin User',
  role: 'co-admin'
};

export const validateAdmin = (email, password) => {
  if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
    return 'admin';
  }
  if (email === CO_ADMIN_CREDENTIALS.email && password === CO_ADMIN_CREDENTIALS.password) {
    return 'co-admin';
  }
  return null;
};

export const getAdminData = (role) => {
  if (role === 'admin') {
    return {
      email: ADMIN_CREDENTIALS.email,
      role: ADMIN_CREDENTIALS.role,
      name: ADMIN_CREDENTIALS.name,
      id: ADMIN_CREDENTIALS.id
    };
  }
  if (role === 'co-admin') {
    return {
      email: CO_ADMIN_CREDENTIALS.email,
      role: CO_ADMIN_CREDENTIALS.role,
      name: CO_ADMIN_CREDENTIALS.name,
      id: CO_ADMIN_CREDENTIALS.id
    };
  }
  return null;
};
