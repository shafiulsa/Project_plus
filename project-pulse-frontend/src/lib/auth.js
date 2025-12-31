// // import jwtDecode from 'jwt-decode';
// import { jwtDecode } from 'jwt-decode';

// export const saveAuthData = (token, user) => {
//   localStorage.setItem('token', token);
//   localStorage.setItem('user', JSON.stringify(user));
// };

// export const clearAuthData = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };

// export const getToken = () => {
//   return localStorage.getItem('token');
// };

// export const getUser = () => {
//   const userStr = localStorage.getItem('user');
//   return userStr ? JSON.parse(userStr) : null;
// };

// export const isAuthenticated = () => {
//   const token = getToken();
//   if (!token) return false;

//   try {
//     const decoded = jwtDecode(token);
//     const currentTime = Date.now() / 1000;
//     return decoded.exp > currentTime;
//   } catch (error) {
//     return false;
//   }
// };

// export const getUserRole = () => {
//   const user = getUser();
//   return user?.role || null;
// };

// export const checkRole = (allowedRoles) => {
//   const role = getUserRole();
//   return allowedRoles.includes(role);
// };


















// import { jwtDecode } from 'jwt-decode';

// const isBrowser = typeof window !== 'undefined';

// export const saveAuthData = (token, user) => {
//   if (!isBrowser) return;
//   localStorage.setItem('token', token);
//   localStorage.setItem('user', JSON.stringify(user));
// };

// export const clearAuthData = () => {
//   if (!isBrowser) return;
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };

// export const getToken = () => {
//   if (!isBrowser) return null;
//   return localStorage.getItem('token');
// };

// export const getUser = () => {
//   if (!isBrowser) return null;
//   const userStr = localStorage.getItem('user');
//   return userStr ? JSON.parse(userStr) : null;
// };

// export const isAuthenticated = () => {
//   if (!isBrowser) return false;

//   const token = getToken();
//   if (!token) return false;

//   try {
//     const decoded = jwtDecode(token);
//     const currentTime = Date.now() / 1000;
//     return decoded.exp > currentTime;
//   } catch {
//     return false;
//   }
// };

// export const getUserRole = () => {
//   const user = getUser();
//   return user?.role || null;
// };

// export const checkRole = (allowedRoles = []) => {
//   const role = getUserRole();
//   return allowedRoles.includes(role);
// };



// import { jwtDecode } from 'jwt-decode';

// export const saveAuthData = (token, user) => {
//   localStorage.setItem('token', token);
//   localStorage.setItem('user', JSON.stringify(user));
// };

// export const clearAuthData = () => {
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };

// export const getToken = () => {
//   return localStorage.getItem('token');
// };

// export const getUser = () => {
//   const userStr = localStorage.getItem('user');
//   return userStr ? JSON.parse(userStr) : null;
// };

// export const isAuthenticated = () => {
//   const token = getToken();
//   if (!token) return false;

//   try {
//     const decoded = jwtDecode(token);
//     const currentTime = Date.now() / 1000;
//     return decoded.exp > currentTime;
//   } catch (error) {
//     return false;
//   }
// };

// export const getUserRole = () => {
//   const user = getUser();
//   return user?.role || null;
// };

// export const checkRole = (allowedRoles) => {
//   const role = getUserRole();
//   return allowedRoles.includes(role);
// };

// // New function to validate registration data
// export const validateRegistrationData = (data) => {
//   const errors = {};
  
//   if (!data.name?.trim()) {
//     errors.name = 'Name is required';
//   }
  
//   if (!data.email?.trim()) {
//     errors.email = 'Email is required';
//   } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
//     errors.email = 'Please enter a valid email address';
//   }
  
//   if (!data.password) {
//     errors.password = 'Password is required';
//   } else if (data.password.length < 6) {
//     errors.password = 'Password must be at least 6 characters';
//   }
  
//   if (data.password !== data.confirmPassword) {
//     errors.confirmPassword = 'Passwords do not match';
//   }
  
//   return {
//     isValid: Object.keys(errors).length === 0,
//     errors
//   };
// };


// import { jwtDecode } from 'jwt-decode';

// const isBrowser = typeof window !== 'undefined';

// export const saveAuthData = (token, user) => {
//   if (!isBrowser) return;
//   localStorage.setItem('token', token);
//   localStorage.setItem('user', JSON.stringify(user));
// };

// export const clearAuthData = () => {
//   if (!isBrowser) return;
//   localStorage.removeItem('token');
//   localStorage.removeItem('user');
// };

// export const getToken = () => {
//   if (!isBrowser) return null;
//   return localStorage.getItem('token');
// };


// export const getUser = () => {
//   if (!isBrowser) return null;

//   const userStr = localStorage.getItem('user');

//   if (!userStr || userStr === 'undefined') {
//     localStorage.removeItem('user'); // cleanup bad data
//     return null;
//   }

//   try {
//     return JSON.parse(userStr);
//   } catch {
//     localStorage.removeItem('user'); // corrupted data
//     return null;
//   }
// };


// export const isAuthenticated = () => {
//   if (!isBrowser) return false;

//   const token = getToken();
//   if (!token) return false;

//   try {
//     const decoded = jwtDecode(token);
//     return decoded.exp * 1000 > Date.now();
//   } catch {
//     return false;
//   }
// };

// export const getUserRole = () => {
//   const user = getUser();
//   return user?.role ?? null;
// };

// export const checkRole = (allowedRoles = []) => {
//   const role = getUserRole();
//   return allowedRoles.includes(role);
// };


// src/lib/auth.js
import { jwtDecode } from 'jwt-decode';

const isBrowser = typeof window !== 'undefined';

export const saveAuthData = (token, user) => {
  if (!isBrowser) return;
  localStorage.setItem('token', token);
  localStorage.setItem('user', JSON.stringify(user));
};

export const clearAuthData = () => {
  if (!isBrowser) return;
  localStorage.removeItem('token');
  localStorage.removeItem('user');
};

export const getToken = () => {
  if (!isBrowser) return null;
  return localStorage.getItem('token');
};

export const getUser = () => {
  if (!isBrowser) return null;
  const userStr = localStorage.getItem('user');
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
};

export const isAuthenticated = () => {
  if (!isBrowser) return false;
  const token = getToken();
  if (!token) return false;
  try {
    const decoded = jwtDecode(token);
    return decoded.exp * 1000 > Date.now();
  } catch {
    return false;
  }
};
export const getUserRole = () => {
  const user = getUser();
  return user?.role ?? null;
};

export const checkRole = (allowedRoles = []) => {
  const role = getUserRole();
  return allowedRoles.includes(role);
};
