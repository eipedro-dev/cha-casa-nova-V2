import { Router } from "express";
import { adminGiftController } from "../controllers/admin-gift.controller.js";
import { authController } from "../controllers/auth.controller.js";
import { giftController } from "../controllers/gift.controller.js";
import { requireAdmin } from "../middlewares/auth.middleware.js";
import { loginLimiter, reserveLimiter } from "../middlewares/rate-limit.middleware.js";

export const routes = Router();

routes.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

// ---------- Convidados ----------
routes.get("/gifts", giftController.list);
routes.post("/gifts/:id/reserve", reserveLimiter, giftController.reserve);
routes.get("/gifts/:id/pix", giftController.pix);

// ---------- Autenticação ----------
routes.post("/auth/login", loginLimiter, authController.login);
routes.get("/auth/me", requireAdmin, authController.me);

// ---------- Painel administrativo ----------
const admin = Router();
admin.use(requireAdmin);
admin.get("/gifts", adminGiftController.list);
admin.post("/gifts", adminGiftController.create);
admin.put("/gifts/:id", adminGiftController.update);
admin.delete("/gifts/:id", adminGiftController.remove);
admin.post("/gifts/:id/release", adminGiftController.release);

routes.use("/admin", admin);
