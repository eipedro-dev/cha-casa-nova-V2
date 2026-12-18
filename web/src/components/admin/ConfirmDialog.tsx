import type { ReactNode } from "react";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";

interface ConfirmDialogProps {
  title: string;
  children: ReactNode;
  confirmLabel: string;
  variant?: "primary" | "danger";
  loading?: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export const ConfirmDialog = ({
  title,
  children,
  confirmLabel,
  variant = "primary",
  loading = false,
  onConfirm,
  onClose,
}: ConfirmDialogProps) => (
  <Modal open onClose={onClose} title={title} size="sm">
    <div className="text-sm text-muted">{children}</div>
    <div className="mt-6 flex gap-3">
      <Button variant="ghost" onClick={onClose} className="flex-1" disabled={loading}>
        Cancelar
      </Button>
      <Button variant={variant} onClick={onConfirm} loading={loading} className="flex-1">
        {confirmLabel}
      </Button>
    </div>
  </Modal>
);
