import { useState } from "react";
import { RefreshCw } from "lucide-react";
import { GiftDetailsModal } from "../../components/gifts/GiftDetailsModal";
import { GiftGrid, GiftGridSkeleton } from "../../components/gifts/GiftGrid";
import { GiftPixModal } from "../../components/gifts/GiftPixModal";
import { GiftReservationModal } from "../../components/gifts/GiftReservationModal";
import { PublicNavigation } from "../../components/layout/Navigation";
import { Button } from "../../components/ui/Button";
import { useGiftList } from "../../hooks/useGifts";
import { getGifts } from "../../services/gifts";
import type { Gift } from "../../types/gift";

type Filter = "all" | "available";
type View = "details" | "reserve" | "pix";

export const Presentes = () => {
  const { gifts, status, error, reload, upsert } = useGiftList(getGifts);
  const [filter, setFilter] = useState<Filter>("available");
  const [selected, setSelected] = useState<Gift | null>(null);
  const [view, setView] = useState<View>("details");

  const availableCount = gifts.filter((gift) => gift.status === "available").length;
  const visibleGifts = filter === "available" ? gifts.filter((gift) => gift.status === "available") : gifts;

  const openGift = (gift: Gift) => {
    setSelected(gift);
    setView("details");
  };
  const close = () => setSelected(null);
  const back = () => setView("details");

  return (
    <main className="min-h-screen bg-cream pb-28 text-ink">
      <div className="mx-auto max-w-5xl px-4">
        <header className="pb-6 pt-8 text-center">
          <p className="text-sm font-medium tracking-[6px]">CHÁ DE CASA NOVA</p>
          <h1 className="font-script text-[clamp(52px,12vw,80px)] font-normal leading-tight text-brand">
            Lista de Presentes
          </h1>
          <p className="mx-auto max-w-md text-muted">
            Escolha um presente para reservar e entregar pessoalmente, ou contribua com o valor via Pix.
          </p>
        </header>

        {status === "ready" && gifts.length > 0 && (
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted" aria-live="polite">
              {availableCount} de {gifts.length} presentes disponíveis
            </p>

            <div role="group" aria-label="Filtrar presentes" className="flex rounded-full border border-line bg-white p-1 text-sm">
              {(
                [
                  ["available", "Disponíveis"],
                  ["all", "Todos"],
                ] as const
              ).map(([value, label]) => (
                <button
                  key={value}
                  type="button"
                  onClick={() => setFilter(value)}
                  aria-pressed={filter === value}
                  className={`rounded-full px-4 py-1.5 font-medium transition-colors ${
                    filter === value ? "bg-brand text-white" : "text-ink hover:bg-blush"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>
        )}

        {status === "loading" && <GiftGridSkeleton />}

        {status === "error" && (
          <div className="mx-auto max-w-sm rounded-2xl border border-line bg-white p-6 text-center">
            <p className="font-medium">Não foi possível carregar a lista.</p>
            <p className="mt-1 text-sm text-muted">{error?.message}</p>
            <Button onClick={reload} className="mt-4">
              <RefreshCw size={16} aria-hidden />
              Tentar novamente
            </Button>
          </div>
        )}

        {status === "ready" && visibleGifts.length > 0 && <GiftGrid gifts={visibleGifts} onSelect={openGift} />}

        {status === "ready" && visibleGifts.length === 0 && (
          <div className="mx-auto max-w-sm rounded-2xl border border-line bg-white p-6 text-center">
            <p className="font-medium">
              {gifts.length === 0 ? "A lista ainda está sendo montada." : "Todos os presentes já foram escolhidos!"}
            </p>
            <p className="mt-1 text-sm text-muted">
              {gifts.length === 0 ? "Volte em breve para ver as sugestões." : "Obrigado pelo carinho de todos. ♥"}
            </p>
          </div>
        )}
      </div>

      {selected && view === "details" && (
        <GiftDetailsModal
          gift={selected}
          onClose={close}
          onReserve={() => setView("reserve")}
          onPix={() => setView("pix")}
        />
      )}
      {selected && view === "reserve" && (
        <GiftReservationModal gift={selected} onClose={close} onBack={back} onReserved={upsert} />
      )}
      {selected && view === "pix" && <GiftPixModal gift={selected} onClose={close} onBack={back} />}

      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-cream/95 backdrop-blur">
        <PublicNavigation className="mx-auto max-w-[420px] py-2" />
      </div>
    </main>
  );
};
