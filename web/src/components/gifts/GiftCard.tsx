import { formatCurrency } from "../../lib/format";
import type { Gift } from "../../types/gift";
import { GiftImage } from "./GiftImage";

interface GiftCardProps {
  gift: Gift;
  onSelect: (gift: Gift) => void;
}

export const GiftCard = ({ gift, onSelect }: GiftCardProps) => {
  const reserved = gift.status === "reserved";

  return (
    <button
      type="button"
      onClick={() => onSelect(gift)}
      disabled={reserved}
      aria-label={reserved ? `${gift.name} (já reservado)` : `Ver detalhes de ${gift.name}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand enabled:hover:-translate-y-0.5 enabled:hover:shadow-md disabled:cursor-not-allowed"
    >
      <figure className="relative aspect-square w-full overflow-hidden">
        <GiftImage
          src={gift.imageUrl}
          alt=""
          className={`h-full w-full transition duration-300 group-enabled:group-hover:scale-105 ${reserved ? "opacity-40 grayscale" : ""}`}
        />
        {reserved && (
          <span className="absolute inset-x-0 top-1/2 -translate-y-1/2 bg-ink/85 py-1.5 text-center text-sm font-semibold uppercase tracking-[3px] text-white">
            Reservado
          </span>
        )}
      </figure>

      <div className={`flex flex-1 flex-col gap-1 p-3 ${reserved ? "opacity-60" : ""}`}>
        <h2 className="text-[clamp(15px,3.6vw,18px)] font-semibold leading-tight">{gift.name}</h2>
        {gift.description && (
          <p className="line-clamp-2 text-[clamp(12px,3vw,14px)] text-muted">{gift.description}</p>
        )}
        <p className="mt-auto pt-2 text-[clamp(15px,3.6vw,18px)] font-bold text-brand">
          {formatCurrency(gift.price)}
        </p>
      </div>
    </button>
  );
};
