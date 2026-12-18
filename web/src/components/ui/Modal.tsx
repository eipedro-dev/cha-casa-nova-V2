import { useEffect, useId, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
  size?: "sm" | "md";
}

/**
 * Modal baseado no <dialog> nativo: já entrega foco preso,
 * fechamento com Esc e backdrop acessível.
 */
export const Modal = ({ open, onClose, title, children, size = "md" }: ModalProps) => {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      // Só repassa fechamentos feitos pelo usuário (ex.: Esc). Quando o próprio
      // pai fecha (open=false), o evento "close" não deve disparar onClose de novo.
      onClose={() => {
        if (open) onClose();
      }}
      onClick={(event) => {
        // Clique fora do conteúdo (no backdrop) fecha o modal.
        if (event.target === dialogRef.current) onClose();
      }}
      aria-labelledby={titleId}
      className={`w-[calc(100%-2rem)] ${size === "sm" ? "max-w-sm" : "max-w-md"} rounded-2xl bg-cream p-0 text-ink shadow-2xl backdrop:bg-ink/50 backdrop:backdrop-blur-[2px]`}
    >
      {open && (
        <div className="max-h-[85vh] overflow-y-auto p-5">
          <header className="mb-4 flex items-start justify-between gap-4">
            <h2 id={titleId} className="text-xl font-semibold leading-tight">
              {title}
            </h2>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fechar"
              className="-m-1 rounded-full p-1 text-muted transition-colors hover:bg-blush hover:text-ink"
            >
              <X size={20} />
            </button>
          </header>
          {children}
        </div>
      )}
    </dialog>
  );
};
