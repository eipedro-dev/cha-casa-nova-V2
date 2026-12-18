import { useState, type FormEvent } from "react";
import { CircleCheck } from "lucide-react";
import { ApiError } from "../../lib/api";
import { reserveGift } from "../../services/gifts";
import type { Gift } from "../../types/gift";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

interface GiftReservationModalProps {
  gift: Gift;
  onClose: () => void;
  onBack: () => void;
  /** Chamado com o presente atualizado (reservado agora ou já reservado por outra pessoa). */
  onReserved: (gift: Gift) => void;
}

export const GiftReservationModal = ({ gift, onClose, onBack, onReserved }: GiftReservationModalProps) => {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (name.trim().length < 2) {
      setError("Informe seu nome para reservar.");
      return;
    }

    setSubmitting(true);
    setError("");

    try {
      onReserved(await reserveGift(gift.id, name.trim()));
      setDone(true);
    } catch (err) {
      if (err instanceof ApiError && err.status === 409) {
        onReserved({ ...gift, status: "reserved" });
      }
      setError(err instanceof ApiError ? err.message : "Não foi possível reservar. Tente novamente.");
    } finally {
      setSubmitting(false);
    }
  };

  if (done) {
    return (
      <Modal open onClose={onClose} title="Presente reservado!" size="sm">
        <div className="flex flex-col items-center gap-3 text-center">
          <CircleCheck size={56} className="text-emerald-600" strokeWidth={1.5} aria-hidden />
          <p>
            Obrigado, <strong>{name.trim().split(" ")[0]}</strong>! O presente <strong>{gift.name}</strong> está
            reservado para você.
          </p>
          <p className="text-sm text-muted">Ele não aparece mais como disponível para os outros convidados.</p>
          <Button onClick={onClose} className="mt-2 w-full">
            Voltar para a lista
          </Button>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open onClose={onClose} title="Reservar presente" size="sm">
      <p className="text-sm text-muted">
        Você vai reservar <strong className="text-ink">{gift.name}</strong> para comprar e entregar pessoalmente.
      </p>

      <form onSubmit={handleSubmit} className="mt-4 space-y-4" noValidate>
        <div className="space-y-1.5">
          <label htmlFor="guest-name" className="text-sm font-medium">
            Seu nome
          </label>
          <input
            id="guest-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={60}
            autoComplete="name"
            autoFocus
            required
            aria-invalid={Boolean(error)}
            aria-describedby="guest-name-help"
            placeholder="Como os anfitriões te conhecem"
            className="w-full rounded-lg border border-line bg-white px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
          <p id="guest-name-help" className="text-xs text-muted">
            Seu nome fica visível apenas para os anfitriões.
          </p>
        </div>

        {error && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
            {error}
          </p>
        )}

        <div className="flex gap-3">
          <Button variant="ghost" onClick={onBack} className="flex-1">
            Voltar
          </Button>
          <Button type="submit" loading={submitting} className="flex-1">
            Confirmar reserva
          </Button>
        </div>
      </form>
    </Modal>
  );
};
