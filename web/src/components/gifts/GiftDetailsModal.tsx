import { ExternalLink, HandHeart, QrCode } from "lucide-react";
import { formatCurrency } from "../../lib/format";
import type { Gift } from "../../types/gift";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { GiftImage } from "./GiftImage";

interface GiftDetailsModalProps {
  gift: Gift;
  onClose: () => void;
  onReserve: () => void;
  onPix: () => void;
}

export const GiftDetailsModal = ({ gift, onClose, onReserve, onPix }: GiftDetailsModalProps) => (
  <Modal open onClose={onClose} title={gift.name}>
    <GiftImage src={gift.imageUrl} alt={gift.name} className="aspect-[4/3] w-full rounded-xl" />

    <div className="mt-4 flex items-baseline justify-between gap-3">
      <p className="text-2xl font-bold text-brand">{formatCurrency(gift.price)}</p>
      {gift.purchaseUrl && (
        <a
          href={gift.purchaseUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1 text-sm font-medium text-ink underline underline-offset-4 hover:text-brand"
        >
          Sugestão de compra
          <ExternalLink size={14} aria-hidden />
        </a>
      )}
    </div>

    {gift.description && <p className="mt-2 text-muted">{gift.description}</p>}

    <section className="mt-6 space-y-3 border-t border-line pt-4">
      <h3 className="text-sm font-semibold uppercase tracking-[2px] text-muted">Como deseja presentear?</h3>

      <div className="grid gap-3">
        <Button onClick={onReserve} className="w-full py-3">
          <HandHeart size={18} aria-hidden />
          Reservar e entregar pessoalmente
        </Button>
        <Button variant="secondary" onClick={onPix} className="w-full py-3">
          <QrCode size={18} aria-hidden />
          Presentear via Pix
        </Button>
      </div>

      <p className="text-xs text-muted">
        Ao reservar, o presente sai da lista para que ninguém compre o mesmo item.
      </p>
    </section>
  </Modal>
);
