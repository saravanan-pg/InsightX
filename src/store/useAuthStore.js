import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const hashPassword = (password) => {
  // Simulated frontend hashing
  return btoa(password + '_insightx_salt_2026');
};

const useAuthStore = create(
  persist(
    (set, get) => ({
      users: [],
      currentUser: null,
      rememberMe: false,

      register: (userData) => {
        const { users } = get();
        if (users.find(u => u.email === userData.email)) {
          throw new Error('Email already exists');
        }
        
        const newUser = {
          id: Date.now().toString(),
          name: userData.name,
          email: userData.email,
          password: hashPassword(userData.password),
          createdAt: new Date().toISOString(),
          settings: null // Will be populated with default settings
        };
        
        set({ users: [...users, newUser] });
        return newUser;
      },

      login: (email, password, rememberMe) => {
        const { users } = get();
        const user = users.find(u => u.email === email);
        if (!user || user.password !== hashPassword(password)) {
          throw new Error('Invalid email or password');
        }
        
        set({ currentUser: user, rememberMe });
        if (!rememberMe) {
          sessionStorage.setItem('insightx_session', 'active');
        }
        return user;
      },

      logout: () => {
        set({ currentUser: null, rememberMe: false });
        sessionStorage.removeItem('insightx_session');
      },

      updateUserSettings: (settings) => {
        const { currentUser, users } = get();
        if (!currentUser) return;
        
        // Prevent infinite loop if settings are identical
        if (JSON.stringify(currentUser.settings) === JSON.stringify(settings)) return;

        const updatedUser = { ...currentUser, settings };
        set({ 
          currentUser: updatedUser,
          users: users.map(u => u.id === currentUser.id ? updatedUser : u)
        });
      },

      updateUserAccount: (name, email) => {
        const { currentUser, users } = get();
        if (!currentUser) return;

        // Check for duplicate email
        const isDuplicate = users.some(u => u.email === email && u.id !== currentUser.id);
        if (isDuplicate) {
          throw new Error('Email is already in use by another account');
        }

        const updatedUser = { ...currentUser, name, email };
        set({
          currentUser: updatedUser,
          users: users.map(u => u.id === currentUser.id ? updatedUser : u)
        });
      },

      checkSession: () => {
        const { currentUser, rememberMe, logout } = get();
        if (currentUser && !rememberMe) {
          const isActive = sessionStorage.getItem('insightx_session');
          if (!isActive) {
            logout();
          }
        }
      },
      
      resetPasswordSimulate: (email) => {
        const { users } = get();
        const user = users.find(u => u.email === email);
        if (!user) {
          throw new Error('Account does not exist');
        }
        return true;
      }
    }),
    {
      name: 'insightx-auth',
    }
  )
);

export default useAuthStore;
