import { Link } from "react-router-dom";

export const NotFound = () => (
  <main className="flex min-h-screen flex-col items-center justify-center gap-2 bg-cream px-4 text-center text-ink">
    <p className="font-script text-7xl text-brand">ops!</p>
    <h1 className="text-xl font-semibold">Página não encontrada</h1>
    <p className="text-muted">O endereço que você acessou não existe.</p>
    <Link to="/" className="mt-4 rounded-lg bg-brand px-4 py-2.5 text-sm font-semibold text-white hover:bg-brand-dark">
      Ir para o convite
    </Link>
  </main>
);
