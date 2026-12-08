
import "./auth.css";
import { useCallback, useEffect, useState } from "react";
import type { ReactNode } from "react";

import Login from "../pages/Login";
import { supabase } from "../lib/supabase";
import { checkSession } from "../lib/session";

interface AuthGateProps {
  children: ReactNode;
}

export default function AuthGate({ children }: AuthGateProps) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);
  const [error, setError] = useState("");

  const verifySession = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const result = await checkSession();

      const allowed =
        result.authenticated &&
        result.profile?.role === "super_admin" &&
        result.profile?.status === "active";

      setAuthorized(Boolean(allowed));

      if (result.error) {
        setError(result.error);
      }
    } catch {
      setAuthorized(false);
      setError("Unable to verify your account.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void verifySession();

    if (!supabase) return;

    const {
      data: { subscription }
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setAuthorized(false);
        setLoading(false);
        setError("");
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [verifySession]);

  if (loading) {
    return (
      <div className="auth-loading">
        <h2>MONIXA</h2>
        <p>Verifying your account...</p>
      </div>
    );
  }

  if (!authorized) {
    return (
      <>
        {error && (
          <p className="auth-message" role="alert">
            {error}
          </p>
        )}

        <Login onLoginSuccess={verifySession} />
      </>
    );
  }

  return <>{children}</>;
}
