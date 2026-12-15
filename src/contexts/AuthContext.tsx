import { createContext, useContext, useEffect, useState, useCallback, useRef } from 'react';
import { User, Session } from '@supabase/supabase-js';
import { supabase } from '@/integrations/supabase/client';
import type { AppRole } from '@/types/database';

interface AuthContextType {
  user: User | null;
  session: Session | null;
  roles: AppRole[];
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ error: Error | null }>;
  signUp: (
    email: string,
    password: string,
    name?: string,
    metadata?: Record<string, unknown>
  ) => Promise<{ error: Error | null }>;
  signOut: () => Promise<void>;
  hasRole: (role: AppRole) => boolean;
  hasAnyRole: (roles: AppRole[]) => boolean;
  refreshRoles: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

function areRolesEqual(a: AppRole[], b: AppRole[]): boolean {
  if (a.length !== b.length) return false;
  const sortedA = [...a].sort();
  const sortedB = [...b].sort();
  return sortedA.every((val, idx) => val === sortedB[idx]);
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [roles, setRoles] = useState<AppRole[]>([]);
  const [loading, setLoading] = useState(true);

  const rolesRef = useRef<AppRole[]>([]);
  rolesRef.current = roles;

  const setRolesIfChanged = useCallback((nextRoles: AppRole[]) => {
    if (!areRolesEqual(rolesRef.current, nextRoles)) {
      rolesRef.current = nextRoles;
      setRoles(nextRoles);
    }
  }, []);

  const fetchUserRoles = useCallback(async (userId: string): Promise<AppRole[]> => {
    try {
      const { data, error } = await supabase
        .from('user_roles')
        .select('role')
        .eq('user_id', userId);

      if (error) {
        console.error('Error fetching user roles:', error);
        return [];
      }

      return (data || []).map((r) => r.role as AppRole);
    } catch (err) {
      console.error('Error fetching user roles:', err);
      return [];
    }
  }, []);

  const refreshRoles = useCallback(async () => {
    if (user) {
      const userRoles = await fetchUserRoles(user.id);
      setRolesIfChanged(userRoles);
    }
  }, [user, fetchUserRoles, setRolesIfChanged]);

  useEffect(() => {
    let isMounted = true;
    let activeRequestId = 0;

    const syncSessionAndRoles = async (nextSession: Session | null, showLoading: boolean) => {
      const requestId = ++activeRequestId;
      if (showLoading && isMounted) {
        setLoading(true);
      }

      try {
        if (!nextSession?.user) {
          if (!isMounted || requestId !== activeRequestId) return;
          setSession(null);
          setUser(null);
          setRolesIfChanged([]);
          return;
        }

        const userRoles = await fetchUserRoles(nextSession.user.id);
        if (!isMounted || requestId !== activeRequestId) return;

        setSession(nextSession);
        setUser(nextSession.user);
        setRolesIfChanged(userRoles);
      } catch (err) {
        console.error('Error syncing auth state:', err);
      } finally {
        if (isMounted && requestId === activeRequestId) {
          setLoading(false);
        }
      }
    };

    supabase.auth
      .getSession()
      .then(({ data: { session: initialSession } }) => {
        if (!isMounted) return;
        void syncSessionAndRoles(initialSession, true);
      })
      .catch((err) => {
        console.error('Error initializing auth:', err);
        if (isMounted) setLoading(false);
      });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event, nextSession) => {
      if (!isMounted) return;
      if (event === 'INITIAL_SESSION') return;
      const shouldShowLoading = event === 'SIGNED_IN' || event === 'USER_UPDATED';
      void syncSessionAndRoles(nextSession, shouldShowLoading);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, [fetchUserRoles, setRolesIfChanged]);

  const signIn = async (email: string, password: string) => {
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    return { error: error ? new Error(error.message) : null };
  };

  const signUp = async (
    email: string,
    password: string,
    name?: string,
    metadata?: Record<string, unknown>
  ) => {
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: {
        data: {
          ...(metadata || {}),
          ...(name ? { name } : {}),
        },
      },
    });
    return { error: error ? new Error(error.message) : null };
  };

  const signOut = async () => {
    await supabase.auth.signOut();
    setUser(null);
    setSession(null);
    setRolesIfChanged([]);
  };

  const hasRole = (role: AppRole): boolean => roles.includes(role);
  const hasAnyRole = (checkRoles: AppRole[]): boolean =>
    checkRoles.some((r) => roles.includes(r));

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        roles,
        loading,
        signIn,
        signUp,
        signOut,
        hasRole,
        hasAnyRole,
        refreshRoles,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within an AuthProvider');
  return ctx;
}
