import { useState, type FormEvent } from "react";
import { Link, Navigate, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole } from "lucide-react";
import { Button } from "../../components/ui/Button";
import { ApiError } from "../../lib/api";
import { hasToken, login } from "../../services/auth";

const passwordHint = import.meta.env.VITE_DEMO_PASSWORD_HINT;

export const Login = () => {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  if (hasToken()) return <Navigate to="/admin" replace />;

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!password) {
      setError("Informe a senha.");
      return;
    }

    setSubmitting(true);
    setError("");
    try {
      await login(password);
      navigate("/admin", { replace: true });
    } catch (err) {
      setError(err instanceof ApiError ? err.message : "Não foi possível entrar. Tente novamente.");
      setSubmitting(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-cream px-4 text-ink">
      <div className="w-full max-w-sm">
        <div className="rounded-2xl border border-line bg-white p-6 shadow-sm">
          <div className="mb-6 flex flex-col items-center text-center">
            <span className="mb-3 rounded-full bg-blush p-3 text-brand">
              <LockKeyhole aria-hidden />
            </span>
            <h1 className="text-xl font-semibold">Painel dos anfitriões</h1>
            <p className="mt-1 text-sm text-muted">Entre para gerenciar a lista de presentes.</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4" noValidate>
            <div className="space-y-1.5">
              <label htmlFor="password" className="text-sm font-medium">
                Senha
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  autoComplete="current-password"
                  autoFocus
                  aria-invalid={Boolean(error)}
                  className="w-full rounded-lg border border-line bg-white px-3 py-2.5 pr-11 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((value) => !value)}
                  aria-label={showPassword ? "Ocultar senha" : "Mostrar senha"}
                  className="absolute inset-y-0 right-0 flex items-center px-3 text-muted hover:text-ink"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
                {error}
              </p>
            )}

            <Button type="submit" loading={submitting} className="w-full py-3">
              Entrar
            </Button>
          </form>

          {passwordHint && (
            <p className="mt-4 rounded-lg border border-dashed border-muted/60 px-3 py-2 text-center text-xs text-muted">
              Demonstração: use a senha <strong className="font-mono text-ink">{passwordHint}</strong>
            </p>
          )}
        </div>

        <Link to="/" className="mt-4 block text-center text-sm text-muted hover:text-brand">
          ← Voltar para o convite
        </Link>
      </div>
    </main>
  );
};
