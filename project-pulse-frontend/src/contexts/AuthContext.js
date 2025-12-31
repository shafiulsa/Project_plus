// 'use client';

// import { createContext, useContext, useState, useEffect } from 'react';
// import { 
//   saveAuthData, 
//   clearAuthData, 
//   getToken, 
//   getUser, 
//   isAuthenticated 
// } from '@/lib/auth';

// const AuthContext = createContext({});

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     const token = getToken();
//     const userData = getUser();
    
//     if (token && userData && isAuthenticated()) {
//       setUser(userData);
//     }
//     setLoading(false);
//   }, []);

//   const login = (token, userData) => {
//     saveAuthData(token, userData);
//     setUser(userData);
//   };

//   const logout = () => {
//     clearAuthData();
//     setUser(null);
//     window.location.href = '/login';
//   };

//   const value = {
//     user,
//     login,
//     logout,
//     isAuthenticated: !!user,
//     loading,
//   };

//   return (
//     <AuthContext.Provider value={value}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// 'use client';

// import { createContext, useContext, useState } from 'react';
// import {
//   saveAuthData,
//   clearAuthData,
//   getToken,
//   getUser,
//   isAuthenticated,
// } from '@/lib/auth';





// import { saveAuthData,clearAuthData,getToken,getUser,isAuthenticated } from '../lib/auth';

// const AuthContext = createContext(null);

// export const useAuth = () => useContext(AuthContext);

// const initialUser =
//   getToken() && getUser() && isAuthenticated() ? getUser() : null;

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(initialUser);
//   const [loading] = useState(false); // no async work

//   const login = (token, userData) => {
//     saveAuthData(token, userData);
//     setUser(userData);
//   };

//   const logout = () => {
//     clearAuthData();
//     setUser(null);
//     window.location.href = '/login';
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         logout,
//         isAuthenticated: !!user,
//         loading,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };


// 'use client';
// import { createContext, useContext, useEffect, useState } from 'react';
// // import {
// //   saveAuthData,
// //   clearAuthData,
// //   getUser,
// //   isAuthenticated,
// // } from '@/lib/auth';
// import { saveAuthData,clearAuthData,getToken,getUser,isAuthenticated } from '../lib/auth';


// const AuthContext = createContext(null);

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);

//   useEffect(() => {
//     if (isAuthenticated()) {
//       setUser(getUser());
//     }
//     setLoading(false);
//   }, []);

//   const login = (token, userData) => {
//     saveAuthData(token, userData);
//     setUser(userData);
//   };

//   const logout = () => {
//     clearAuthData();
//     setUser(null);
//     window.location.href = '/login';
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         logout,
//         isAuthenticated: !!user,
//         loading,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };


// 'use client';

// import { createContext, useContext, useState } from 'react';
// import {
//   saveAuthData,
//   clearAuthData,
//   getUser,
//   isAuthenticated,
// } from '../lib/auth';

// const AuthContext = createContext(null);

// export const useAuth = () => useContext(AuthContext);

// export const AuthProvider = ({ children }) => {
//   //  Lazy initialization (runs only on client)
//   const [user, setUser] = useState(() => {
//     return isAuthenticated() ? getUser() : null;
//   });

//   const [loading] = useState(false); // no async work

//   const login = (token, userData) => {
//     saveAuthData(token, userData);
//     setUser(userData);
//   };

//   const logout = () => {
//     clearAuthData();
//     setUser(null);
//     window.location.href = '/login';
//   };

//   return (
//     <AuthContext.Provider
//       value={{
//         user,
//         login,
//         logout,
//         isAuthenticated: !!user,
//         loading,
//       }}
//     >
//       {children}
//     </AuthContext.Provider>
//   );
// };



// src/contexts/AuthContext.js
'use client';

import { createContext, useContext, useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import {
  saveAuthData,
  clearAuthData,
  getUser,
  isAuthenticated
} from '../lib/auth';

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const router = useRouter();

  // Initialize user on client-side
  useEffect(() => {
    if (isAuthenticated()) {
      setUser(getUser());
    }
  }, []);

  const login = (token, userData) => {
    saveAuthData(token, userData);
    setUser(userData);
    router.push(`/${userData.role}/dashboard`);
  };

  const logout = () => {
    clearAuthData();
    setUser(null);
    router.push('/login');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
