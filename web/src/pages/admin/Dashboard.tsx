import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ExternalLink, LogOut, Pencil, Plus, RefreshCw, Search, Trash2, Undo2 } from "lucide-react";
import { ConfirmDialog } from "../../components/admin/ConfirmDialog";
import { GiftFormModal } from "../../components/admin/GiftFormModal";
import { GiftImage } from "../../components/gifts/GiftImage";
import { Button } from "../../components/ui/Button";
import { StatusBadge } from "../../components/ui/StatusBadge";
import { useGiftList } from "../../hooks/useGifts";
import { ApiError } from "../../lib/api";
import { formatCurrency, formatDateTime } from "../../lib/format";
import { logout } from "../../services/auth";
import { deleteGift, getAdminGifts, releaseGift } from "../../services/gifts";
import type { AdminGift } from "../../types/gift";

type Filter = "all" | "available" | "reserved";

type DialogState =
  | { type: "form"; gift: AdminGift | null }
  | { type: "delete"; gift: AdminGift }
  | { type: "release"; gift: AdminGift }
  | null;

const filters: [Filter, string][] = [
  ["all", "Todos"],
  ["available", "Disponíveis"],
  ["reserved", "Reservados"],
];

const normalize = (value: string) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();

const StatCard = ({ label, value }: { label: string; value: string | number }) => (
  <div className="rounded-2xl border border-line bg-white p-4">
    <p className="text-xs font-medium uppercase tracking-[2px] text-muted">{label}</p>
    <p className="mt-1 text-2xl font-bold">{value}</p>
  </div>
);

export const Dashboard = () => {
  const navigate = useNavigate();
  const { gifts, status, error, reload, upsert, remove } = useGiftList(getAdminGifts);
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const [dialog, setDialog] = useState<DialogState>(null);
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");

  const signOut = () => {
    logout();
    navigate("/admin/login", { replace: true });
  };

  // Token expirado ao carregar a lista: volta para o login.
  const sessionExpired = status === "error" && error?.status === 401;
  useEffect(() => {
    if (!sessionExpired) return;
    logout();
    navigate("/admin/login", { replace: true });
  }, [sessionExpired, navigate]);

  const showToast = (message: string) => {
    setToast(message);
    setTimeout(() => setToast(""), 3000);
  };

  const handleActionError = (err: unknown) => {
    if (err instanceof ApiError && err.status === 401) return signOut();
    showToast(err instanceof ApiError ? err.message : "Algo deu errado. Tente novamente.");
  };

  const reserved = gifts.filter((gift) => gift.status === "reserved");
  const stats = {
    total: gifts.length,
    available: gifts.length - reserved.length,
    reserved: reserved.length,
    reservedValue: reserved.reduce((sum, gift) => sum + gift.price, 0),
  };

  const search = normalize(query.trim());
  const visibleGifts = gifts.filter(
    (gift) =>
      (filter === "all" || gift.status === filter) &&
      (!search || normalize(gift.name).includes(search) || normalize(gift.reservedBy ?? "").includes(search)),
  );

  const confirmDelete = async (gift: AdminGift) => {
    setBusy(true);
    try {
      await deleteGift(gift.id);
      remove(gift.id);
      showToast(`"${gift.name}" foi excluído.`);
      setDialog(null);
    } catch (err) {
      handleActionError(err);
    } finally {
      setBusy(false);
    }
  };

  const confirmRelease = async (gift: AdminGift) => {
    setBusy(true);
    try {
      upsert(await releaseGift(gift.id));
      showToast(`"${gift.name}" está disponível novamente.`);
      setDialog(null);
    } catch (err) {
      handleActionError(err);
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="min-h-screen bg-cream text-ink">
      <header className="border-b border-line bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-3">
          <div>
            <p className="font-script text-3xl leading-none text-brand">casa nova</p>
            <p className="text-xs font-medium uppercase tracking-[2px] text-muted">Painel dos anfitriões</p>
          </div>
          <nav className="flex items-center gap-1">
            <Link
              to="/presentes"
              target="_blank"
              className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium hover:bg-blush"
            >
              <ExternalLink size={16} aria-hidden />
              <span className="hidden sm:inline">Ver lista pública</span>
            </Link>
            <Button variant="ghost" onClick={signOut}>
              <LogOut size={16} aria-hidden />
              <span className="hidden sm:inline">Sair</span>
            </Button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6">
        <section aria-label="Resumo" className="grid grid-cols-2 gap-3 md:grid-cols-4">
          <StatCard label="Presentes" value={stats.total} />
          <StatCard label="Disponíveis" value={stats.available} />
          <StatCard label="Reservados" value={stats.reserved} />
          <StatCard label="Valor reservado" value={formatCurrency(stats.reservedValue)} />
        </section>

        <section className="space-y-4">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div role="group" aria-label="Filtrar por status" className="flex w-fit rounded-full border border-line bg-white p-1 text-sm">
              {filters.map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  aria-pressed={filter === value}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                    filter === value ? "bg-brand text-white" : "hover:bg-blush"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>

            <div className="flex gap-3">
              <label className="relative flex-1 md:w-64 md:flex-none">
                <span className="sr-only">Buscar por presente ou convidado</span>
                <Search size={16} className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-muted" aria-hidden />
                <input
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Buscar presente ou convidado"
                  className="w-full rounded-lg border border-line bg-white py-2.5 pl-9 pr-3 text-sm outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
                />
              </label>
              <Button onClick={() => setDialog({ type: "form", gift: null })}>
                <Plus size={16} aria-hidden />
                <span className="hidden sm:inline">Novo presente</span>
                <span className="sm:hidden">Novo</span>
              </Button>
            </div>
          </div>

          {status === "loading" && (
            <ul className="space-y-2" aria-hidden>
              {Array.from({ length: 5 }, (_, index) => (
                <li key={index} className="h-20 animate-pulse rounded-2xl bg-white" />
              ))}
            </ul>
          )}

          {status === "error" && (
            <div className="rounded-2xl border border-line bg-white p-6 text-center">
              <p className="font-medium">Não foi possível carregar os presentes.</p>
              <p className="mt-1 text-sm text-muted">{error?.message}</p>
              <Button onClick={reload} className="mt-4">
                <RefreshCw size={16} aria-hidden />
                Tentar novamente
              </Button>
            </div>
          )}

          {status === "ready" && visibleGifts.length === 0 && (
            <div className="rounded-2xl border border-dashed border-line bg-white p-8 text-center text-muted">
              {gifts.length === 0
                ? "Nenhum presente cadastrado ainda. Clique em “Novo presente” para começar."
                : "Nenhum presente encontrado com esses filtros."}
            </div>
          )}

          {status === "ready" && visibleGifts.length > 0 && (
            <ul className="space-y-2">
              {visibleGifts.map((gift) => (
                <li
                  key={gift.id}
                  className="flex flex-wrap items-center gap-3 rounded-2xl border border-line bg-white p-3 sm:flex-nowrap"
                >
                  <GiftImage src={gift.imageUrl} alt="" className="h-14 w-14 shrink-0 rounded-xl" />

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="truncate font-semibold">{gift.name}</h3>
                      <StatusBadge status={gift.status} />
                    </div>
                    <p className="text-sm font-medium text-brand">{formatCurrency(gift.price)}</p>
                    {gift.status === "reserved" && gift.reservedBy && (
                      <p className="text-sm text-muted">
                        Reservado por <strong className="text-ink">{gift.reservedBy}</strong>
                        {gift.reservedAt && ` em ${formatDateTime(gift.reservedAt)}`}
                      </p>
                    )}
                  </div>

                  <div className="ml-auto flex shrink-0 gap-1">
                    {gift.status === "reserved" && (
                      <button
                        type="button"
                        onClick={() => setDialog({ type: "release", gift })}
                        title="Liberar reserva"
                        aria-label={`Liberar reserva de ${gift.name}`}
                        className="rounded-lg p-2 text-ink transition-colors hover:bg-blush"
                      >
                        <Undo2 size={18} />
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setDialog({ type: "form", gift })}
                      title="Editar"
                      aria-label={`Editar ${gift.name}`}
                      className="rounded-lg p-2 text-ink transition-colors hover:bg-blush"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => setDialog({ type: "delete", gift })}
                      title="Excluir"
                      aria-label={`Excluir ${gift.name}`}
                      className="rounded-lg p-2 text-red-700 transition-colors hover:bg-red-50"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      {dialog?.type === "form" && (
        <GiftFormModal
          gift={dialog.gift}
          onClose={() => setDialog(null)}
          onUnauthorized={signOut}
          onSaved={(gift, created) => {
            upsert(gift);
            setDialog(null);
            showToast(created ? `"${gift.name}" foi cadastrado.` : "Alterações salvas.");
          }}
        />
      )}

      {dialog?.type === "delete" && (
        <ConfirmDialog
          title="Excluir presente?"
          confirmLabel="Excluir"
          variant="danger"
          loading={busy}
          onClose={() => setDialog(null)}
          onConfirm={() => confirmDelete(dialog.gift)}
        >
          <p>
            <strong className="text-ink">{dialog.gift.name}</strong> será removido da lista. Essa ação não pode ser
            desfeita.
          </p>
          {dialog.gift.reservedBy && (
            <p className="mt-2">Atenção: este presente está reservado por {dialog.gift.reservedBy}.</p>
          )}
        </ConfirmDialog>
      )}

      {dialog?.type === "release" && (
        <ConfirmDialog
          title="Liberar reserva?"
          confirmLabel="Liberar"
          loading={busy}
          onClose={() => setDialog(null)}
          onConfirm={() => confirmRelease(dialog.gift)}
        >
          <p>
            <strong className="text-ink">{dialog.gift.name}</strong> está reservado por{" "}
            <strong className="text-ink">{dialog.gift.reservedBy}</strong>. Ao liberar, ele volta a aparecer como
            disponível para os convidados.
          </p>
        </ConfirmDialog>
      )}

      {toast && (
        <div
          role="status"
          className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2 rounded-full bg-ink px-5 py-2.5 text-sm text-white shadow-lg"
        >
          {toast}
        </div>
      )}
    </div>
  );
};
