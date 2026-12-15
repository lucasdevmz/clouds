
import blusaAmarela from '../assets/blusas/blusa_amarela.jpg';
import blusaBranca from '../assets/blusas/blusa_branca.jpg';
import blusaPontilhos from '../assets/blusas/blusa_pontilhos.jpg';
import blusaRosa from '../assets/blusas/blusa_rosa.jpg';
import blusaVermelha from '../assets/blusas/blusa_vermelha.jpg';
import blusaBrancaComprida from '../assets/blusas/blusa_branca_comprida.jpg';
import blusaComFlores from '../assets/blusas/blusa_com_flores.jpg';
import blusaRosaBonita from '../assets/blusas/blusa_rosa_bonita.jpg';
import blusaVerde from '../assets/blusas/blusa_verde.jpg';
import blusaMangaBufante from '../assets/blusas/bufante.jpg'
import blusaSocialVerde from '../assets/blusas/verde mangas.jpg'

export interface SizeOption {
  label: string;
  price: number;
}

export interface ColorVariant {
  color: string;
  image: string;
  sizes: SizeOption[];
}

export interface Product {
  id: number;
  name: string;
  category: string;
  price: number;
  image: string;
  badge?: string;
  variants?: ColorVariant[];
  sizes?: string[];
}

export const STORE_INFO = {
  name: "Loja Bio Moz",
  handle: "",
  location: "Maputo | Entrega Imediata",
  whatsapp: "258875397902",
  currency: "MZN"
};

export const PRODUCTS: Product[] = [
  {
    id: 1,
    name: "Blusa Social Manga Bufante",
    category: "Blusas",
    price: 1850,
    image: blusaAmarela,
    badge: "Entrega Imediata",
    variants: [
      {
        color: "Amarelo",
        image: blusaMangaBufante,
        sizes: [
          { label: "P", price: 1850 },
          { label: "M", price: 1850 },
          { label: "G", price: 1850 }
        ]
      },
      {
        color: "Verde",
        image: blusaVerde,
        sizes: [
          { label: "M", price: 1480 }
        ]
      }
    ]
  },
  {
    id: 2,
    name: "Camisa Social Riscas Azul",
    category: "Camisas",
    price: 22000,
    image: blusaPontilhos,
    badge: "Novo",
    sizes: ["M", "G", "GG"],
    variants: [
      {
        color: "Branca",
        image: blusaPontilhos,
        sizes: [
          { label: "P", price: 1850 },
          { label: "M", price: 1850 },
          { label: "G", price: 1850 }
        ]
      },
      {
        color: "Verde",
        image: blusaSocialVerde,
        sizes: [
          { label: "P", price: 1850 },
          { label: "M", price: 1850 },
          { label: "G", price: 1850 }
        ]
      }
    ]
  },
  {
    id: 3,
    name: "Camisa Casual Verde Militar",
    category: "Camisas",
    price: 2000,
    image: blusaBranca,
    badge: "",
    sizes: ["P", "M", "G"]
  },
  {
    id: 4,
    name: "Blusa Básica Gola Redonda",
    category: "Blusas",
    price: 1400,
    image: blusaRosa,
    badge: "Mais Vendida",
    sizes: ["M", "G"]
  },
  {
    id: 5,
    name: "Peruca Cacheada Lace Front",
    category: "Acessórios & Beleza",
    price: 5500,
    image: blusaVermelha,
    badge: "Destaque",
    sizes: ["Único"]
  },
  {
    id: 6,
    name: "Blusa Clássica Salmão",
    category: "Camisas",
    price: 1900,
    image: blusaBrancaComprida,
    badge: "",
    sizes: ["P", "M", "G"]
  },
  {
    id: 7,
    name: "Blusa Moderna Salmão",
    category: "Camisas",
    price: 2100,
    image: blusaComFlores,
    badge: "",
    sizes: ["P", "M", "G"]
  },
  {
    id: 8,
    name: "Blusa Rosa Elegante",
    category: "Blusas",
    price: 1850,
    image: blusaRosaBonita,
    badge: "",
    sizes: ["P", "M", "G"]
  }
];
