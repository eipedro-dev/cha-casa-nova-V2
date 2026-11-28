import type { Gift } from "../types/gift";

export const gifts: Gift[] = [
  {
    id: "1",
    name: "Cafeteira Elétrica",
    description: "Para nossos cafés da manhã.",
    price: 130,
    imageUrl: "/images/cafeteira.jpg",
    purchaseUrl: "https://www.mercadolivre.com.br/cafeteira-programavel-oster-ocaf550-para-cafe-coado-com-display-digital-e-sabor-intenso/p/MLB59774653?pdp_filters=item_id:MLB4695920467|item_id:MLB4695920467#is_advertising=true&searchVariation=MLB59774653&backend_model=search-backend&be_origin=searchv2&position=3&search_layout=grid&type=pad&tracking_id=96214817-7f32-4c9a-9044-51b8380fa03c&ad_domain=VQCATCORE_LST&ad_position=3&ad_click_id=YTg3YTI5NjgtOTNhNi00MTRlLWJhMDgtNTQwNTc4NWFkYmEx",
    status: "available",
  },
  {
    id: "2",
    name: "Jogo de Panelas",
    description: "Para nossa cozinha nova.",
    price: 250,
    imageUrl: "/images/panelas.jpg",
    purchaseUrl: "https://shopee.com.br/",
    status: "available",
  },
];