import { useEffect, useState } from "react";
import { ApiError } from "../lib/api";
import type { Gift } from "../types/gift";

type Status = "loading" | "error" | "ready";

/**
 * Carrega uma lista de presentes a partir de um fetcher (público ou admin)
 * e expõe helpers para recarregar e atualizar itens localmente.
 */
export const useGiftList = <T extends Gift>(fetcher: () => Promise<T[]>) => {
  const [gifts, setGifts] = useState<T[]>([]);
  const [status, setStatus] = useState<Status>("loading");
  const [error, setError] = useState<ApiError | null>(null);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let active = true;

    fetcher()
      .then((data) => {
        if (!active) return;
        setGifts(data);
        setStatus("ready");
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof ApiError ? err : new ApiError("Erro inesperado", 0));
        setStatus("error");
      });

    return () => {
      active = false;
    };
    // O fetcher é estável (função de módulo); recarregamos apenas pelo reloadKey.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reloadKey]);

  const reload = () => {
    setStatus("loading");
    setError(null);
    setReloadKey((key) => key + 1);
  };

  const upsert = (gift: T) =>
    setGifts((current) =>
      current.some((item) => item.id === gift.id)
        ? current.map((item) => (item.id === gift.id ? gift : item))
        : [...current, gift],
    );

  const remove = (id: string) => setGifts((current) => current.filter((item) => item.id !== id));

  return { gifts, status, error, reload, upsert, remove };
};
