import type { Request, Response } from "express";
import { giftService } from "../services/gift.service.js";
import { giftIdParamSchema, reserveGiftSchema } from "../validators/gift.validator.js";

/** Rotas públicas, usadas pelos convidados. */
export const giftController = {
  async list(_req: Request, res: Response) {
    res.json(await giftService.listPublic());
  },

  async reserve(req: Request, res: Response) {
    const { id } = giftIdParamSchema.parse(req.params);
    const { name } = reserveGiftSchema.parse(req.body);
    res.json(await giftService.reserve(id, name));
  },

  async pix(req: Request, res: Response) {
    const { id } = giftIdParamSchema.parse(req.params);
    res.json(await giftService.getPixInfo(id));
  },
};
