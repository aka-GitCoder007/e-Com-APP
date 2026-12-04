import { createContext, useCallback, useContext, useState } from 'react';
import { STORE_CONFIG } from '../data/storeConfig';
import { STORAGE_KEYS, readStorage, writeStorage } from '../services/storageService';

const AdminAuthContext = createContext(null);

export function AdminAuthProvider({ children }) {
  const [session, setSession] = useState(() =>
    readStorage(STORAGE_KEYS.ADMIN_SESSION, { isAuthenticated: false, username: '' })
  );

  const login = useCallback((username, password) => {
    const u = (username || '').trim().toLowerCase();
    const p = password || '';

    if (!u || !p) {
      return { ok: false, error: 'Please enter both username/email and password.' };
    }

    if (
      u === STORE_CONFIG.demoAdmin.username.toLowerCase() &&
      p === STORE_CONFIG.demoAdmin.password
    ) {
      const nextSession = {
        isAuthenticated: true,
        username: STORE_CONFIG.demoAdmin.username,
        ownerName: STORE_CONFIG.demoAdmin.ownerName,
        loggedInAt: new Date().toISOString(),
      };
      writeStorage(STORAGE_KEYS.ADMIN_SESSION, nextSession);
      setSession(nextSession);
      return { ok: true };
    }

    return {
      ok: false,
      error: 'Invalid demo credentials. Use the demo credentials shown below.',
    };
  }, []);

  const logout = useCallback(() => {
    const cleared = { isAuthenticated: false, username: '' };
    writeStorage(STORAGE_KEYS.ADMIN_SESSION, cleared);
    setSession(cleared);
  }, []);

  return (
    <AdminAuthContext.Provider value={{ session, login, logout }}>
      {children}
    </AdminAuthContext.Provider>
  );
}

export function useAdminAuth() {
  const ctx = useContext(AdminAuthContext);
  if (!ctx) throw new Error('useAdminAuth must be used within AdminAuthProvider');
  return ctx;
}

