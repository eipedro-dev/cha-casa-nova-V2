/** Dados do evento exibidos na área pública. */
export const event = {
  hosts: "Eduarda & Pedro Henrique",
  address: "Rua Alegre, 123, Cidade Brasileira",
  mapsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Alegre%2C+123%2C+Cidade+Brasileira",
  /** Exibe avisos de "projeto de demonstração" (ex.: chave Pix fictícia). */
  demo: import.meta.env.VITE_DEMO_MODE !== "false",
};
