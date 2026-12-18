import { PrismaPg } from "@prisma/adapter-pg";
import { config } from "dotenv";
import { PrismaClient } from "../src/generated/prisma/client.js";

config({ quiet: true });

const connectionString = process.env.DATABASE_URL;
if (!connectionString) throw new Error("DATABASE_URL não definida");

const prisma = new PrismaClient({ adapter: new PrismaPg({ connectionString }) });

const mercadoLivre = (busca: string) =>
  `https://lista.mercadolivre.com.br/${encodeURIComponent(busca.replace(/ /g, "-"))}`;
const shopee = (busca: string) =>
  `https://shopee.com.br/search?keyword=${encodeURIComponent(busca)}`;

const gifts = [
  {
    name: "Cafeteira Elétrica",
    description: "Para os nossos cafés da manhã sem pressa.",
    price: 130,
    imageUrl: "/images/cafeteira.svg",
    purchaseUrl: mercadoLivre("cafeteira eletrica"),
  },
  {
    name: "Jogo de Panelas",
    description: "Antiaderente, para estrear o fogão novo.",
    price: 250,
    imageUrl: "/images/panelas.svg",
    purchaseUrl: shopee("jogo de panelas antiaderente"),
  },
  {
    name: "Jogo de Toalhas",
    description: "Kit banho com 4 peças macias.",
    price: 120,
    imageUrl: "/images/toalhas.svg",
    purchaseUrl: mercadoLivre("jogo de toalhas banho"),
  },
  {
    name: "Liquidificador",
    description: "Para sucos, vitaminas e receitas.",
    price: 180,
    imageUrl: "/images/liquidificador.svg",
    purchaseUrl: mercadoLivre("liquidificador"),
  },
  {
    name: "Jogo de Copos",
    description: "Conjunto com 6 copos de vidro.",
    price: 60,
    imageUrl: "/images/copos.svg",
    purchaseUrl: shopee("jogo de copos vidro"),
  },
  {
    name: "Air Fryer",
    description: "Praticidade para o dia a dia.",
    price: 350,
    imageUrl: "/images/air-fryer.svg",
    purchaseUrl: mercadoLivre("air fryer"),
  },
  {
    name: "Jogo de Cama Casal",
    description: "Lençóis e fronhas em algodão.",
    price: 200,
    imageUrl: "/images/jogo-de-cama.svg",
    purchaseUrl: mercadoLivre("jogo de cama casal algodao"),
  },
  {
    name: "Vaso de Plantas",
    description: "Um toque verde para a sala.",
    price: 80,
    imageUrl: "/images/vaso-planta.svg",
    purchaseUrl: shopee("vaso de planta decorativo"),
  },
];

async function main() {
  const total = await prisma.gift.count();

  if (total > 0) {
    console.log(`Banco já possui ${total} presente(s). Seed ignorado.`);
    return;
  }

  await prisma.gift.createMany({ data: gifts });
  console.log(`${gifts.length} presentes cadastrados.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
