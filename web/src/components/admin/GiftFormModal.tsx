import { useState, type FormEvent, type InputHTMLAttributes } from "react";
import { GiftImage } from "../gifts/GiftImage";
import { Button } from "../ui/Button";
import { Modal } from "../ui/Modal";
import { ApiError } from "../../lib/api";
import { createGift, updateGift } from "../../services/gifts";
import type { AdminGift, GiftInput } from "../../types/gift";

interface GiftFormModalProps {
  /** Presente a editar; `null` para cadastrar um novo. */
  gift: AdminGift | null;
  onClose: () => void;
  onSaved: (gift: AdminGift, created: boolean) => void;
  onUnauthorized: () => void;
}

type FormValues = Record<keyof GiftInput, string>;
type FieldErrors = Partial<Record<keyof GiftInput, string>>;

/** Aceita "129,90", "1.299,90" e "129.90". */
const parsePrice = (value: string): number => {
  const normalized = value.includes(",") ? value.replace(/\./g, "").replace(",", ".") : value;
  return Number(normalized.replace(/[^\d.]/g, ""));
};

const toFormValues = (gift: AdminGift | null): FormValues => ({
  name: gift?.name ?? "",
  description: gift?.description ?? "",
  price: gift ? gift.price.toFixed(2).replace(".", ",") : "",
  imageUrl: gift?.imageUrl ?? "",
  purchaseUrl: gift?.purchaseUrl ?? "",
});

const validate = (values: FormValues): FieldErrors => {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Informe o nome do presente";
  const price = parsePrice(values.price);
  if (!values.price.trim() || !Number.isFinite(price) || price <= 0) errors.price = "Informe um preço maior que zero";
  if (values.purchaseUrl.trim() && !/^https?:\/\//i.test(values.purchaseUrl.trim()))
    errors.purchaseUrl = "O link precisa começar com http:// ou https://";
  return errors;
};

interface FieldProps extends InputHTMLAttributes<HTMLInputElement> {
  id: keyof GiftInput;
  label: string;
  error?: string | undefined;
  hint?: string;
}

const Field = ({ id, label, error, hint, ...props }: FieldProps) => (
  <div className="space-y-1.5">
    <label htmlFor={id} className="text-sm font-medium">
      {label}
    </label>
    <input
      id={id}
      name={id}
      aria-invalid={Boolean(error)}
      aria-describedby={error || hint ? `${id}-help` : undefined}
      className={`w-full rounded-lg border bg-white px-3 py-2.5 outline-none transition focus:ring-2 ${
        error ? "border-red-400 focus:ring-red-200" : "border-line focus:border-brand focus:ring-brand/20"
      }`}
      {...props}
    />
    {(error || hint) && (
      <p id={`${id}-help`} className={`text-xs ${error ? "text-red-700" : "text-muted"}`}>
        {error ?? hint}
      </p>
    )}
  </div>
);

export const GiftFormModal = ({ gift, onClose, onSaved, onUnauthorized }: GiftFormModalProps) => {
  const [values, setValues] = useState<FormValues>(() => toFormValues(gift));
  const [errors, setErrors] = useState<FieldErrors>({});
  const [formError, setFormError] = useState("");
  const [saving, setSaving] = useState(false);

  const isEditing = gift !== null;

  const setField = (field: keyof GiftInput) => (event: { target: { value: string } }) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const clientErrors = validate(values);
    setErrors(clientErrors);
    if (Object.keys(clientErrors).length > 0) return;

    const payload: GiftInput = {
      name: values.name.trim(),
      description: values.description.trim(),
      price: parsePrice(values.price),
      imageUrl: values.imageUrl.trim(),
      purchaseUrl: values.purchaseUrl.trim(),
    };

    setSaving(true);
    setFormError("");
    try {
      const saved = isEditing ? await updateGift(gift.id, payload) : await createGift(payload);
      onSaved(saved, !isEditing);
    } catch (err) {
      if (err instanceof ApiError && err.status === 401) return onUnauthorized();

      if (err instanceof ApiError && err.issues.length > 0) {
        setErrors(Object.fromEntries(err.issues.map((issue) => [issue.field, issue.message])) as FieldErrors);
      } else {
        setFormError(err instanceof ApiError ? err.message : "Não foi possível salvar. Tente novamente.");
      }
      setSaving(false);
    }
  };

  return (
    <Modal open onClose={onClose} title={isEditing ? "Editar presente" : "Novo presente"}>
      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <Field id="name" label="Nome" value={values.name} onChange={setField("name")} error={errors.name} maxLength={80} autoFocus />

        <div className="space-y-1.5">
          <label htmlFor="description" className="text-sm font-medium">
            Descrição <span className="font-normal text-muted">(opcional)</span>
          </label>
          <textarea
            id="description"
            value={values.description}
            onChange={setField("description")}
            maxLength={300}
            rows={2}
            className="w-full resize-none rounded-lg border border-line bg-white px-3 py-2.5 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
          />
        </div>

        <Field
          id="price"
          label="Preço estimado (R$)"
          value={values.price}
          onChange={setField("price")}
          error={errors.price}
          inputMode="decimal"
          placeholder="129,90"
        />

        <div className="flex items-start gap-3">
          <div className="flex-1">
            <Field
              id="imageUrl"
              label="Imagem (opcional)"
              value={values.imageUrl}
              onChange={setField("imageUrl")}
              error={errors.imageUrl}
              type="url"
              placeholder="https://..."
              hint="Cole o link de uma imagem do produto."
            />
          </div>
          <GiftImage src={values.imageUrl.trim() || null} alt="Pré-visualização" className="mt-7 h-16 w-16 shrink-0 rounded-lg" />
        </div>

        <Field
          id="purchaseUrl"
          label="Link de compra (opcional)"
          value={values.purchaseUrl}
          onChange={setField("purchaseUrl")}
          error={errors.purchaseUrl}
          type="url"
          placeholder="https://www.mercadolivre.com.br/..."
          hint="Sugestão de loja: Mercado Livre, Shopee etc."
        />

        {formError && (
          <p role="alert" className="rounded-lg bg-red-50 px-3 py-2 text-sm text-red-800">
            {formError}
          </p>
        )}

        <div className="flex gap-3 pt-2">
          <Button variant="ghost" onClick={onClose} className="flex-1" disabled={saving}>
            Cancelar
          </Button>
          <Button type="submit" loading={saving} className="flex-1">
            {isEditing ? "Salvar alterações" : "Cadastrar presente"}
          </Button>
        </div>
      </form>
    </Modal>
  );
};
