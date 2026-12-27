import { createContext, useContext, useState, useEffect } from 'react';

const STORAGE_KEY = 'atech_user_session';

const DEMO_USERS = [
  {
    name: 'Mr Enoch',
    email: 'enoch@atech.com',
    role: 'Project Manager',
    avatar: '/images/team-enoch.jpg',
    company: 'A-TECH LIMITED',
  },
  {
    name: 'Alex Rivera',
    email: 'alex.rivera@atech.com',
    role: 'Product Lead',
    avatar: '/images/team-kashman.jpg',
    company: 'A-TECH LIMITED',
  },
];

const SessionContext = createContext(null);

export function SessionProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [authModalOpen, setAuthModalOpen] = useState(false);

  useEffect(() => {
    try {
      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore storage errors
    }
  }, [user]);

  const login = (email) => {
    const matched = DEMO_USERS.find((u) => u.email.toLowerCase() === email.toLowerCase());
    const nextUser = matched || {
      name: email.split('@')[0],
      email,
      role: 'Client Member',
      avatar: '/images/team-okasha.jpg',
      company: 'A-TECH Client',
    };
    setUser(nextUser);
    setAuthModalOpen(false);
  };

  const loginDemo = () => {
    setUser(DEMO_USERS[0]);
    setAuthModalOpen(false);
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <SessionContext.Provider
      value={{
        user,
        authModalOpen,
        setAuthModalOpen,
        login,
        loginDemo,
        logout,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const ctx = useContext(SessionContext);
  if (!ctx) throw new Error('useSession must be used inside SessionProvider');
  return ctx;
}
