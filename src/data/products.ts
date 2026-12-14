import blusaAmarela from '../assets/blusas/blusa_amarela.jpg';
import blusaBranca from '../assets/blusas/blusa_branca.jpg';
import blusaPontilhos from '../assets/blusas/blusa_pontilhos.jpg';
import blusaRosa from '../assets/blusas/blusa_rosa.jpg';
import blusaVermelha from '../assets/blusas/blusa_vermelha.jpg';
import blusaBrancaComprida from '../assets/blusas/blusa_branca_comprida.jpg';
import blusaComFlores from '../assets/blusas/blusa_com_flores.jpg';
import blusaRosaBonita from '../assets/blusas/blusa_rosa_bonita.jpg';
import blusaVerde from '../assets/blusas/blusa_verde.jpg';

export const STORE_INFO = {
  name: "Vendas de Roupas",
  handle: "@vendaderoupas823",
  location: "Luanda | Entrega Imediata",
  whatsapp: "244959511961",
  currency: "Kz"
};

export const PRODUCTS = [
  {
    id: 1,
    name: "Blusa Social Manga Bufante",
    category: "Blusas",
    price: 18500,
    sizes: ["P", "M", "G"],
    image: blusaAmarela,
    badge: "Entrega Imediata"
  },
  {
    id: 2,
    name: "Camisa Social Riscas Azul",
    category: "Camisas",
    price: 22000,
    sizes: ["M", "G", "GG"],
    image: blusaPontilhos,
    badge: "Novo"
  },
  {
    id: 3,
    name: "Camisa Casual Verde Militar",
    category: "Camisas",
    price: 20000,
    sizes: ["P", "M", "G"],
    image: blusaBranca,
    badge: ""
  },
  {
    id: 4,
    name: "Blusa Básica Gola Redonda",
    category: "Blusas",
    price: 14000,
    sizes: ["M", "G"],
    image: blusaRosa,
    badge: "Mais Vendida"
  },
  {
    id: 5,
    name: "Peruca Cacheada Lace Front",
    category: "Acessórios & Beleza",
    price: 55000,
    sizes: ["Único"],
    image: blusaVermelha,
    badge: "Destaque"
  },
  {
    id: 6,
    name: "Blusa Clássica Salmão",
    category: "Camisas",
    price: 21000,
    sizes: ["P", "M", "G"],
    image: blusaBrancaComprida,
    badge: ""
  },
  {
    id: 6,
    name: "Blusa Moderna Salmão",
    category: "Camisas",
    price: 21000,
    sizes: ["P", "M", "G"],
    image: blusaComFlores,
    badge: ""
  },
  {
    id: 6,
    name: "Blusa Última moda da geração",
    category: "Camisas",
    price: 21000,
    sizes: ["P", "M", "G"],
    image: blusaRosaBonita,
    badge: ""
  },
  {
    id: 6,
    name: "Blusa Esclusiva Moderna",
    category: "Camisas",
    price: 21000,
    sizes: ["P", "M", "G"],
    image: blusaVerde,
    badge: ""
  }
]
