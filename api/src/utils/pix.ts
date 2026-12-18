/**
 * Gera o payload "Pix copia e cola" (BR Code estático) seguindo o padrão EMV
 * do Banco Central. Não depende de gateway: o QR Code é montado localmente
 * a partir da chave, do recebedor e do valor.
 */

interface PixPayloadInput {
  key: string;
  receiverName: string;
  city: string;
  amount?: number;
  txid?: string;
  description?: string;
}

const field = (id: string, value: string): string =>
  `${id}${value.length.toString().padStart(2, "0")}${value}`;

/** Remove acentos e caracteres fora do conjunto aceito pelo BR Code. */
const sanitize = (value: string, maxLength: number): string =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^A-Za-z0-9 .,@_\-+]/g, "")
    .trim()
    .slice(0, maxLength);

/** CRC16-CCITT (polinômio 0x1021, valor inicial 0xFFFF). */
const crc16 = (payload: string): string => {
  let crc = 0xffff;

  for (let i = 0; i < payload.length; i++) {
    crc ^= payload.charCodeAt(i) << 8;
    for (let bit = 0; bit < 8; bit++) {
      crc = crc & 0x8000 ? (crc << 1) ^ 0x1021 : crc << 1;
      crc &= 0xffff;
    }
  }

  return crc.toString(16).toUpperCase().padStart(4, "0");
};

export const buildPixPayload = ({
  key,
  receiverName,
  city,
  amount,
  txid = "***",
  description,
}: PixPayloadInput): string => {
  const merchantAccount =
    field("00", "br.gov.bcb.pix") +
    field("01", key) +
    (description ? field("02", sanitize(description, 50)) : "");

  const payload =
    field("00", "01") +
    field("26", merchantAccount) +
    field("52", "0000") +
    field("53", "986") +
    (amount && amount > 0 ? field("54", amount.toFixed(2)) : "") +
    field("58", "BR") +
    field("59", sanitize(receiverName, 25)) +
    field("60", sanitize(city, 15)) +
    field("62", field("05", txid.replace(/[^A-Za-z0-9]/g, "").slice(0, 25) || "***")) +
    "6304";

  return payload + crc16(payload);
};
