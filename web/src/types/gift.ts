export type GiftStatus = "available" | "reserved";

/** Presente como os convidados enxergam (sem dados de quem reservou). */
export interface Gift {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  purchaseUrl: string | null;
  status: GiftStatus;
}

/** Presente no painel administrativo. */
export interface AdminGift extends Gift {
  reservedBy: string | null;
  reservedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

/** Dados enviados ao criar ou editar um presente. */
export interface GiftInput {
  name: string;
  description: string;
  price: number;
  imageUrl: string;
  purchaseUrl: string;
}

export interface PixInfo {
  key: string;
  receiverName: string;
  city: string;
  amount: number;
  payload: string;
}
