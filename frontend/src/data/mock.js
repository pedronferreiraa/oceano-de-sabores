// Mock data para Oceano de Sabores

export const products = {
  doces: [
    {
      id: 1,
      name: "Bolo Confeitado Clássico",
      category: "doces",
      subcategory: "bolos_confeitados",
      description: "Bolo de 3 andares decorado com flores de açúcar e acabamento em pasta americana. Sabores: baunilha, chocolate ou red velvet.",
      price: 350.00,
      image: "https://images.unsplash.com/photo-1632681382835-87ad6c0bf9bb",
      featured: true,
      unit: "kg"
    },
    {
      id: 2,
      name: "Brigadeiros Gourmet",
      category: "doces",
      subcategory: "docinhos_gourmet",
      description: "Brigadeiros artesanais com chocolate belga 70% cacau. Sabores: tradicional, pistache, maracujá e café.",
      price: 4.50,
      image: "https://images.unsplash.com/photo-1765946024017-3995b2aa99eb",
      featured: true,
      unit: "unidade"
    },
    {
      id: 3,
      name: "Torta de Limão Siciliano",
      category: "doces",
      subcategory: "tortas",
      description: "Massa amanteigada, creme de limão siciliano e merengue italiano levemente tostado.",
      price: 85.00,
      image: "https://images.unsplash.com/photo-1767335911122-e996a8c3f06c",
      featured: true,
      unit: "unidade"
    },
    {
      id: 4,
      name: "Torta de Maracujá",
      category: "doces",
      subcategory: "tortas",
      description: "Massa podre, creme de maracujá natural e cobertura de merengue suíço.",
      price: 85.00,
      image: "https://images.unsplash.com/photo-1737700088850-d0b53f9d39ec",
      featured: false,
      unit: "unidade"
    },
    {
      id: 5,
      name: "Torta Banoffee",
      category: "doces",
      subcategory: "tortas",
      description: "Base de biscoito, doce de leite cremoso, banana caramelizada e chantilly.",
      price: 90.00,
      image: "https://images.unsplash.com/photo-1737700088028-fae0666feb83",
      featured: false,
      unit: "unidade"
    },
    {
      id: 6,
      name: "Torta de Ninho com Nutella",
      category: "doces",
      subcategory: "tortas",
      description: "Creme de leite ninho, camada generosa de Nutella e cobertura de chocolate branco.",
      price: 95.00,
      image: "https://images.unsplash.com/photo-1632681382835-87ad6c0bf9bb",
      featured: false,
      unit: "unidade"
    },
    {
      id: 7,
      name: "Torta de Ninho com Morango",
      category: "doces",
      subcategory: "tortas",
      description: "Creme de leite ninho, morangos frescos e cobertura de chocolate branco.",
      price: 95.00,
      image: "https://images.unsplash.com/photo-1767335911122-e996a8c3f06c",
      featured: false,
      unit: "unidade"
    },
    {
      id: 8,
      name: "Pavê Tradicional",
      category: "doces",
      subcategory: "pave",
      description: "Camadas de biscoito champagne, creme de baunilha e chocolate ao leite. Receita da vovó!",
      price: 65.00,
      image: "https://images.unsplash.com/photo-1737700088850-d0b53f9d39ec",
      featured: false,
      unit: "unidade"
    },
    {
      id: 9,
      name: "Pote de Biscoitos Amanteigados",
      category: "doces",
      subcategory: "biscoitos",
      description: "200g de biscoitos amanteigados crocantes em pote decorativo. Perfeito para presente!",
      price: 35.00,
      image: "https://images.unsplash.com/photo-1759524322924-2024f209a011",
      featured: false,
      unit: "pote"
    },
    {
      id: 10,
      name: "Brownie Belga",
      category: "doces",
      subcategory: "brownies",
      description: "Brownie denso com chocolate belga 70% cacau e nozes. Servido em porção generosa.",
      price: 18.00,
      image: "https://images.unsplash.com/photo-1737700088028-fae0666feb83",
      featured: true,
      unit: "fatia"
    },
    {
      id: 11,
      name: "Mini Cookies Artesanais",
      category: "doces",
      subcategory: "cookies",
      description: "Caixa com 12 mini cookies. Sabores: chocolate chip, red velvet e limão siciliano.",
      price: 28.00,
      image: "https://images.unsplash.com/photo-1759524322924-2024f209a011",
      featured: false,
      unit: "caixa"
    },
    {
      id: 12,
      name: "Docinhos Tradicionais",
      category: "doces",
      subcategory: "docinhos_tradicionais",
      description: "Mix de docinhos clássicos: brigadeiro, beijinho e cajuzinho. Mínimo 50 unidades.",
      price: 3.50,
      image: "https://images.unsplash.com/photo-1759524322924-2024f209a011",
      featured: false,
      unit: "unidade"
    }
  ],
  salgados: [
    {
      id: 13,
      name: "Empadão de Frango Caipira",
      category: "salgados",
      subcategory: "empadao",
      description: "Empadão recheado com frango desfiado, creme de milho, azeitonas e temperos especiais. Serve 8 pessoas.",
      price: 75.00,
      image: "https://images.unsplash.com/photo-1591985666643-1ecc67616216",
      featured: true,
      unit: "unidade"
    },
    {
      id: 14,
      name: "Quiche Lorraine",
      category: "salgados",
      subcategory: "quiches",
      description: "Quiche francesa clássica com bacon, queijo gruyère e creme de leite. Massa folhada artesanal.",
      price: 55.00,
      image: "https://images.unsplash.com/photo-1608855238293-a8853e7f7c98",
      featured: true,
      unit: "unidade"
    },
    {
      id: 15,
      name: "Quiche de Alho-Poró",
      category: "salgados",
      subcategory: "quiches",
      description: "Quiche vegetariana com alho-poró, queijo brie e nozes. Leve e sofisticada.",
      price: 58.00,
      image: "https://images.unsplash.com/photo-1591985666643-1ecc67616216",
      featured: false,
      unit: "unidade"
    },
    {
      id: 16,
      name: "Salgadinhos Congelados - Mix Festa",
      category: "salgados",
      subcategory: "salgadinhos_congelados",
      description: "Pacote com 100 unidades variadas: coxinha, risole, empada e bolinha de queijo. Pronto para fritar!",
      price: 85.00,
      image: "https://images.unsplash.com/photo-1650844010413-3f24dc1c182b",
      featured: true,
      unit: "pacote"
    },
    {
      id: 17,
      name: "Salgadinhos Congelados - Premium",
      category: "salgados",
      subcategory: "salgadinhos_congelados",
      description: "Pacote com 100 unidades premium: camarão, bacalhau, strogonoff e filé mignon.",
      price: 120.00,
      image: "https://images.unsplash.com/photo-1565181782289-457ee028de39",
      featured: false,
      unit: "pacote"
    },
    {
      id: 18,
      name: "Torta Salgada de Palmito",
      category: "salgados",
      subcategory: "torta_salgada",
      description: "Torta folhada com recheio cremoso de palmito, azeitonas e queijo. Serve 6 pessoas.",
      price: 65.00,
      image: "https://images.unsplash.com/photo-1650844010413-3f24dc1c182b",
      featured: false,
      unit: "unidade"
    },
    {
      id: 19,
      name: "Torta Salgada de Frango com Catupiry",
      category: "salgados",
      subcategory: "torta_salgada",
      description: "Torta de massa podre com frango desfiado e catupiry original. Serve 6 pessoas.",
      price: 68.00,
      image: "https://images.unsplash.com/photo-1565181782289-457ee028de39",
      featured: false,
      unit: "unidade"
    },
    {
      id: 20,
      name: "Bolinho de Feijoada",
      category: "salgados",
      subcategory: "salgadinhos_congelados",
      description: "Bolinhos crocantes recheados com feijoada completa, bacon e couve refogada. Perfeito para petiscar!",
      price: 5.50,
      image: "https://images.unsplash.com/photo-1760304396110-8dc2b644fd05",
      featured: true,
      unit: "unidade"
    }
  ],
  tabuas: [
    {
      id: 21,
      name: "Tábua de Frios Clássica",
      category: "tabuas",
      subcategory: "tabuas_frios",
      description: "Seleção de queijos finos, frios especiais, frutas frescas, nuts e geleias artesanais. Serve 10 pessoas.",
      price: 180.00,
      image: "https://images.unsplash.com/photo-1678572823447-45fc146df43c",
      featured: true,
      unit: "tábua"
    },
    {
      id: 22,
      name: "Tábua de Frios Premium",
      category: "tabuas",
      subcategory: "tabuas_frios",
      description: "Queijos importados, presunto parma, salame italiano, frutas orgânicas, mel e crackers artesanais. Serve 15 pessoas.",
      price: 280.00,
      image: "https://images.unsplash.com/photo-1616631124348-c63521eb484c",
      featured: true,
      unit: "tábua"
    },
    {
      id: 23,
      name: "Tábua de Queijos e Vinhos",
      category: "tabuas",
      subcategory: "tabuas_frios",
      description: "Harmonização especial com 5 tipos de queijos, geleias, frutas secas e pães artesanais.",
      price: 150.00,
      image: "https://images.unsplash.com/photo-1640618491853-95b2c5041eda",
      featured: false,
      unit: "tábua"
    },
    {
      id: 24,
      name: "Tábua Vegetariana Gourmet",
      category: "tabuas",
      subcategory: "tabuas_frios",
      description: "Queijos artesanais, homus, pastas de berinjela, legumes grelhados, azeitonas e pães.",
      price: 140.00,
      image: "https://images.unsplash.com/photo-1616631124348-c63521eb484c",
      featured: false,
      unit: "tábua"
    }
  ]
};

export const testimonials = [
  {
    id: 1,
    name: "Mariana Silva",
    text: "Os docinhos do meu casamento foram um sucesso! Todos os convidados elogiaram. A apresentação estava impecável e o sabor, então... divino!",
    rating: 5,
    date: "2024-11"
  },
  {
    id: 2,
    name: "Roberto Mendes",
    text: "Compro os salgadinhos congelados toda semana. Qualidade excepcional e praticidade para receber visitas. Recomendo!",
    rating: 5,
    date: "2024-12"
  },
  {
    id: 3,
    name: "Ana Paula Costa",
    text: "A torta de limão é simplesmente perfeita! Equilíbrio ideal entre doce e azedo. Virou tradição na nossa família aos domingos.",
    rating: 5,
    date: "2024-12"
  },
  {
    id: 4,
    name: "Carlos Eduardo",
    text: "Encomendei a tábua de frios premium para um evento corporativo. Impressionou todos! Apresentação linda e produtos de primeira.",
    rating: 5,
    date: "2024-11"
  }
];

export const galleryImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1649675602947-81a41c1ba4af",
    title: "Processo Artesanal",
    category: "processo"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1698093121320-9df031f3e414",
    title: "Preparação das Massas",
    category: "processo"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1627308593341-d886acdc06a2",
    title: "Produtos Artesanais",
    category: "processo"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1632681382835-87ad6c0bf9bb",
    title: "Bolos Decorados",
    category: "produtos"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1678572823447-45fc146df43c",
    title: "Tábuas Gourmet",
    category: "produtos"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1616631124348-c63521eb484c",
    title: "Produtos Premium",
    category: "produtos"
  }
];

export const companyInfo = {
  name: "Oceano de Sabores",
  tagline: "Um oceano de sabores",
  description: "Trazendo o melhor da confeitaria artesanal para sua mesa. Nossos produtos são feitos com ingredientes selecionados, receitas tradicionais e muito amor. De doces sofisticados a salgados irresistíveis, cada criação é pensada para proporcionar momentos especiais.",
  phone: "(21) 96727-1489",
  whatsapp: "5521967271489",
  email: "contato@oceanodesabores.com.br",
  instagram: "@umoceanodesabores",
  address: "Niterói, RJ",
  workingHours: "Seg-Dom: 09h-18h",
  values: [
    {
      title: "Qualidade Artesanal",
      description: "Cada produto é feito à mão com ingredientes premium selecionados.",
      icon: "award"
    },
    {
      title: "Receitas Exclusivas",
      description: "Combinamos tradição e inovação em cada receita desenvolvida.",
      icon: "sparkles"
    },
    {
      title: "Atendimento Personalizado",
      description: "Criamos produtos sob medida para tornar seu evento inesquecível.",
      icon: "heart"
    }
  ]
};

export const categoryInfo = {
  doces: {
    title: "Doces & Confeitaria",
    description: "De bolos confeitados a docinhos gourmet, cada criação é uma obra de arte comestível.",
    icon: "cake"
  },
  salgados: {
    title: "Salgados & Congelados",
    description: "Praticidade sem abrir mão do sabor. Perfeitos para qualquer ocasião.",
    icon: "utensils"
  },
  tabuas: {
    title: "Tábuas de Frios",
    description: "Harmonizações especiais para impressionar seus convidados.",
    icon: "wine"
  }
};
