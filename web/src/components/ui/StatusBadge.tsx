import type { GiftStatus } from "../../types/gift";

export const StatusBadge = ({ status }: { status: GiftStatus }) =>
  status === "reserved" ? (
    <span className="inline-flex items-center rounded-full bg-ink px-2.5 py-0.5 text-xs font-semibold text-white">
      Reservado
    </span>
  ) : (
    <span className="inline-flex items-center rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
      Disponível
    </span>
  );
