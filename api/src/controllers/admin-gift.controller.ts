import type { Request, Response } from "express";
import { giftService } from "../services/gift.service.js";
import { giftIdParamSchema, giftInputSchema } from "../validators/gift.validator.js";

/** Rotas do painel administrativo (exigem token). */
export const adminGiftController = {
  async list(_req: Request, res: Response) {
    res.json(await giftService.listAdmin());
  },

  async create(req: Request, res: Response) {
    const data = giftInputSchema.parse(req.body);
    res.status(201).json(await giftService.create(data));
  },

  async update(req: Request, res: Response) {
    const { id } = giftIdParamSchema.parse(req.params);
    const data = giftInputSchema.parse(req.body);
    res.json(await giftService.update(id, data));
  },

  async remove(req: Request, res: Response) {
    const { id } = giftIdParamSchema.parse(req.params);
    await giftService.remove(id);
    res.status(204).send();
  },

  async release(req: Request, res: Response) {
    const { id } = giftIdParamSchema.parse(req.params);
    res.json(await giftService.release(id));
  },
};
