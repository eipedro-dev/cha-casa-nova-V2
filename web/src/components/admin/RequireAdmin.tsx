import { useEffect, useState, type ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { checkSession, hasToken, logout } from "../../services/auth";

type SessionState = "checking" | "valid" | "invalid";

/** Protege rotas do painel: sem token válido, manda para o login. */
export const RequireAdmin = ({ children }: { children: ReactNode }) => {
  const [session, setSession] = useState<SessionState>(() => (hasToken() ? "checking" : "invalid"));

  useEffect(() => {
    if (session !== "checking") return;

    let active = true;
    checkSession()
      .then(() => active && setSession("valid"))
      .catch(() => {
        if (!active) return;
        logout();
        setSession("invalid");
      });

    return () => {
      active = false;
    };
  }, [session]);

  if (session === "invalid") return <Navigate to="/admin/login" replace />;

  if (session === "checking") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-cream" aria-label="Verificando sessão">
        <Loader2 className="animate-spin text-brand" size={32} />
      </div>
    );
  }

  return children;
};
