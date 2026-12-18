import { env } from "../config/env.js";
import { GiftStatus } from "../generated/prisma/client.js";
import { giftRepository, type GiftRecord } from "../repositories/gift.repository.js";
import { ConflictError, NotFoundError } from "../utils/app-error.js";
import { buildPixPayload } from "../utils/pix.js";
import type { GiftInput } from "../validators/gift.validator.js";

type PublicStatus = "available" | "reserved";

/** Formato exibido aos convidados: nunca expõe quem reservou. */
export interface PublicGiftDTO {
  id: string;
  name: string;
  description: string;
  price: number;
  imageUrl: string | null;
  purchaseUrl: string | null;
  status: PublicStatus;
}

/** Formato do painel administrativo: inclui os dados da reserva. */
export interface AdminGiftDTO extends PublicGiftDTO {
  reservedBy: string | null;
  reservedAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface PixInfoDTO {
  key: string;
  receiverName: string;
  city: string;
  amount: number;
  payload: string;
}

const toPublicStatus = (status: GiftStatus): PublicStatus =>
  status === GiftStatus.RESERVED ? "reserved" : "available";

const toPublicDTO = (gift: GiftRecord): PublicGiftDTO => ({
  id: gift.id,
  name: gift.name,
  description: gift.description,
  price: gift.price.toNumber(),
  imageUrl: gift.imageUrl,
  purchaseUrl: gift.purchaseUrl,
  status: toPublicStatus(gift.status),
});

const toAdminDTO = (gift: GiftRecord): AdminGiftDTO => ({
  ...toPublicDTO(gift),
  reservedBy: gift.reservedBy,
  reservedAt: gift.reservedAt?.toISOString() ?? null,
  createdAt: gift.createdAt.toISOString(),
  updatedAt: gift.updatedAt.toISOString(),
});

const findOrFail = async (id: string): Promise<GiftRecord> => {
  const gift = await giftRepository.findById(id);
  if (!gift) throw new NotFoundError("Presente não encontrado");
  return gift;
};

export const giftService = {
  // ---------- Área pública ----------

  async listPublic(): Promise<PublicGiftDTO[]> {
    const gifts = await giftRepository.findAll();
    return gifts.map(toPublicDTO);
  },

  async reserve(id: string, guestName: string): Promise<PublicGiftDTO> {
    await findOrFail(id);

    const reserved = await giftRepository.reserveIfAvailable(id, guestName);
    if (!reserved) {
      throw new ConflictError("Este presente já foi reservado por outro convidado");
    }

    return toPublicDTO(await findOrFail(id));
  },

  async getPixInfo(id: string): Promise<PixInfoDTO> {
    const gift = await findOrFail(id);
    const amount = gift.price.toNumber();

    return {
      key: env.PIX_KEY,
      receiverName: env.PIX_RECEIVER_NAME,
      city: env.PIX_CITY,
      amount,
      payload: buildPixPayload({
        key: env.PIX_KEY,
        receiverName: env.PIX_RECEIVER_NAME,
        city: env.PIX_CITY,
        amount,
        description: gift.name,
      }),
    };
  },

  // ---------- Área administrativa ----------

  async listAdmin(): Promise<AdminGiftDTO[]> {
    const gifts = await giftRepository.findAll();
    return gifts.map(toAdminDTO);
  },

  async create(data: GiftInput): Promise<AdminGiftDTO> {
    return toAdminDTO(await giftRepository.create(data));
  },

  async update(id: string, data: GiftInput): Promise<AdminGiftDTO> {
    await findOrFail(id);
    return toAdminDTO(await giftRepository.update(id, data));
  },

  async remove(id: string): Promise<void> {
    await findOrFail(id);
    await giftRepository.delete(id);
  },

  async release(id: string): Promise<AdminGiftDTO> {
    await findOrFail(id);
    return toAdminDTO(await giftRepository.release(id));
  },
};
