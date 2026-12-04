"use client";

/*
 * Yassine Ouzzi | December 4, 2026
 * This component keeps track of who is logged in for the whole site.
 * It takes the page content as children and listens to Supabase for login and logout events.
 * It stores the current session and works out whether the user has the admin role.
 * It shares session and isAdmin through AuthContext so any component can read them.
 */
import { createContext, useEffect, useState } from "react";
import { Session } from "@supabase/supabase-js";
import { supabase } from "@/lib/supabase";

interface AuthContextValue {
  session: Session | null;
  isAdmin: boolean;
}

export const AuthContext = createContext<AuthContextValue>({
  session: null,
  isAdmin: false,
});

const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [session, setSession] = useState<Session | null>(null);

  // Supabase tells us whenever someone logs in or out
  useEffect(() => {
    const { data } = supabase.auth.onAuthStateChange((event, newSession) => {
      setSession(newSession);
    });

    return () => data.subscription.unsubscribe();
  }, []);

  // The admin role is stored in app_metadata, which users cannot edit themselves
  const isAdmin = session?.user.app_metadata?.role === "admin";

  return <AuthContext value={{ session, isAdmin }}>{children}</AuthContext>;
};

export default AuthProvider;
