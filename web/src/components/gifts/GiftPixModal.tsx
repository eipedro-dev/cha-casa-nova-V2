import { useEffect, useState } from "react";
import { QRCodeSVG } from "qrcode.react";
import { Loader2 } from "lucide-react";
import { ApiError } from "../../lib/api";
import { event } from "../../lib/event";
import { formatCurrency } from "../../lib/format";
import { getGiftPix } from "../../services/gifts";
import type { Gift, PixInfo } from "../../types/gift";
import { Button } from "../ui/Button";
import { CopyButton } from "../ui/CopyButton";
import { Modal } from "../ui/Modal";

interface GiftPixModalProps {
  gift: Gift;
  onClose: () => void;
  onBack: () => void;
}

export const GiftPixModal = ({ gift, onClose, onBack }: GiftPixModalProps) => {
  const [pix, setPix] = useState<PixInfo | null>(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getGiftPix(gift.id)
      .then((data) => active && setPix(data))
      .catch((err: unknown) => {
        if (active) setError(err instanceof ApiError ? err.message : "Não foi possível carregar o Pix.");
      });
    return () => {
      active = false;
    };
  }, [gift.id]);

  return (
    <Modal open onClose={onClose} title="Presentear via Pix" size="sm">
      {error && (
        <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
          {error}
        </p>
      )}

      {!pix && !error && (
        <div className="flex justify-center py-12" aria-label="Carregando dados do Pix">
          <Loader2 className="animate-spin text-brand" size={32} />
        </div>
      )}

      {pix && (
        <div className="space-y-4">
          <p className="text-center text-sm text-muted">
            Contribua com o valor de <strong className="text-ink">{gift.name}</strong>
          </p>

          <p className="text-center text-3xl font-bold text-brand">{formatCurrency(pix.amount)}</p>

          <div className="mx-auto w-fit rounded-xl border border-line bg-white p-3">
            <QRCodeSVG value={pix.payload} size={184} fgColor="#563b4c" aria-label="QR Code do Pix" />
          </div>

          <dl className="space-y-3 text-sm">
            <div>
              <dt className="text-muted">Recebedor</dt>
              <dd className="font-medium">{pix.receiverName}</dd>
            </div>

            <div>
              <dt className="text-muted">Chave Pix</dt>
              <dd className="mt-1 flex items-center justify-between gap-2 rounded-lg bg-blush px-3 py-2">
                <span className="truncate font-mono text-[13px]">{pix.key}</span>
                <CopyButton value={pix.key} label="Copiar" />
              </dd>
            </div>

            <div>
              <dt className="text-muted">Pix copia e cola (já com o valor)</dt>
              <dd className="mt-1 flex items-center justify-between gap-2 rounded-lg bg-blush px-3 py-2">
                <span className="truncate font-mono text-[13px]">{pix.payload}</span>
                <CopyButton value={pix.payload} label="Copiar" />
              </dd>
            </div>
          </dl>

          {event.demo && (
            <p className="rounded-lg border border-dashed border-muted/60 px-3 py-2 text-center text-xs text-muted">
              Projeto de demonstração: a chave Pix é fictícia.
            </p>
          )}
        </div>
      )}

      <Button variant="ghost" onClick={onBack} className="mt-4 w-full">
        Voltar
      </Button>
    </Modal>
  );
};
