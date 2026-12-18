import { prisma } from "../config/prisma.js";
import { GiftStatus, type Gift } from "../generated/prisma/client.js";
import type { GiftInput } from "../validators/gift.validator.js";

export type GiftRecord = Gift;

const listOrder = [{ status: "asc" as const }, { price: "asc" as const }, { createdAt: "asc" as const }];

export const giftRepository = {
  findAll(): Promise<GiftRecord[]> {
    return prisma.gift.findMany({ orderBy: listOrder });
  },

  findById(id: string): Promise<GiftRecord | null> {
    return prisma.gift.findUnique({ where: { id } });
  },

  create(data: GiftInput): Promise<GiftRecord> {
    return prisma.gift.create({ data });
  },

  update(id: string, data: GiftInput): Promise<GiftRecord> {
    return prisma.gift.update({ where: { id }, data });
  },

  delete(id: string): Promise<GiftRecord> {
    return prisma.gift.delete({ where: { id } });
  },

  /**
   * Reserva de forma atômica: só altera se o presente ainda estiver disponível.
   * Retorna `true` quando a reserva foi feita, `false` se alguém reservou antes.
   */
  async reserveIfAvailable(id: string, reservedBy: string): Promise<boolean> {
    const result = await prisma.gift.updateMany({
      where: { id, status: GiftStatus.AVAILABLE },
      data: { status: GiftStatus.RESERVED, reservedBy, reservedAt: new Date() },
    });
    return result.count === 1;
  },

  release(id: string): Promise<GiftRecord> {
    return prisma.gift.update({
      where: { id },
      data: { status: GiftStatus.AVAILABLE, reservedBy: null, reservedAt: null },
    });
  },
};
