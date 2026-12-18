import { request } from "../lib/api";
import type { AdminGift, Gift, GiftInput, PixInfo } from "../types/gift";

// ---------- Convidados ----------

export const getGifts = () => request<Gift[]>("/gifts");

export const reserveGift = (id: string, name: string) =>
  request<Gift>(`/gifts/${id}/reserve`, { method: "POST", body: { name } });

export const getGiftPix = (id: string) => request<PixInfo>(`/gifts/${id}/pix`);

// ---------- Painel administrativo ----------

export const getAdminGifts = () => request<AdminGift[]>("/admin/gifts", { auth: true });

export const createGift = (data: GiftInput) =>
  request<AdminGift>("/admin/gifts", { method: "POST", body: data, auth: true });

export const updateGift = (id: string, data: GiftInput) =>
  request<AdminGift>(`/admin/gifts/${id}`, { method: "PUT", body: data, auth: true });

export const deleteGift = (id: string) =>
  request<void>(`/admin/gifts/${id}`, { method: "DELETE", auth: true });

export const releaseGift = (id: string) =>
  request<AdminGift>(`/admin/gifts/${id}/release`, { method: "POST", auth: true });
