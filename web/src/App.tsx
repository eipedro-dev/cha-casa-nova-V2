import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import { Loader2 } from "lucide-react";
import { RequireAdmin } from "./components/admin/RequireAdmin";
import { Home } from "./pages/public/Home";
import { NotFound } from "./pages/public/NotFound";
import { Presentes } from "./pages/public/Presentes";

// O painel só é baixado por quem acessa /admin: convidados carregam menos JS.
const Login = lazy(() => import("./pages/admin/Login").then((m) => ({ default: m.Login })));
const Dashboard = lazy(() => import("./pages/admin/Dashboard").then((m) => ({ default: m.Dashboard })));

const PageLoader = () => (
  <div className="flex min-h-screen items-center justify-center bg-cream">
    <Loader2 className="animate-spin text-brand" size={32} aria-label="Carregando" />
  </div>
);

export const App = () => (
  <Suspense fallback={<PageLoader />}>
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/presentes" element={<Presentes />} />
      <Route path="/admin/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <RequireAdmin>
            <Dashboard />
          </RequireAdmin>
        }
      />
      <Route path="*" element={<NotFound />} />
    </Routes>
  </Suspense>
);
