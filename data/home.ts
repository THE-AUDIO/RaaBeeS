export type HomeImage = {
  src: string;
  alt: string;
};

export type Product = {
  name: string;
  category: string;
  price: string;
  image: HomeImage;
  hoverImage: HomeImage;
};

export type ProductSectionData = {
  id: string;
  eyebrow: string;
  title: string;
  href: string;
  products: Product[];
};

export type HomeData = {
  hero: {
    eyebrow: string;
    title: string;
    description: string;
    linkLabel: string;
    linkHref: string;
    image: HomeImage;
  };
  brandStory: {
    eyebrow: string;
    title: string;
    paragraphs: [string, string];
  };
  editorialBanners: [
    {
      eyebrow: string;
      title: string;
      buttonLabel: string;
      href: string;
      image: HomeImage;
    },
    {
      eyebrow: string;
      title: string;
      buttonLabel: string;
      href: string;
      image: HomeImage;
    },
  ];
  productSections: [ProductSectionData, ProductSectionData];
  feature: {
    eyebrow: string;
    title: string;
    description: string;
    linkLabel: string;
    href: string;
    image: HomeImage;
  };
  boutiques: {
    eyebrow: string;
    title: string;
    description: string;
    locations: {
      city: string;
      name: string;
      address: string;
      hours: string;
    }[];
  };
  trustItems: {
    title: string;
    description: string;
  }[];
  footer: {
    whatsappPhone: string;
    shopLinks: { label: string; href: string }[];
    informationLinks: { label: string; href: string }[];
    contact: {
      email: string;
      phone: string;
      address: string;
    };
    socialLinks: { label: string; href: string }[];
  };
};

export const homeData: HomeData = {
  hero: {
    eyebrow: "Collection 2026",
    title: "Essentiels",
    description:
      "Des soins naturels, pensés pour accompagner la peau avec douceur.",
    linkLabel: "Voir la collection",
    linkHref: "#collections",
    image: {
      src: "/placeholders/hero.svg",
      alt: "Flacons de soins naturels posés dans une ambiance lumineuse",
    },
  },
  brandStory: {
    eyebrow: "Notre histoire",
    title: "La beauté commence par l’attention.",
    paragraphs: [
      "RaaBeeS imagine des soins simples, précis et agréables à vivre. Nous privilégions des textures intuitives, des gestes quotidiens et une esthétique qui laisse la nature parler.",
      "Chaque formule est conçue comme un rituel durable : peu d’étapes, des ingrédients choisis avec soin et une expérience pensée pour le temps long.",
    ],
  },
  editorialBanners: [
    {
      eyebrow: "L’essentiel du matin",
      title: "Un éclat naturel, dès le premier geste.",
      buttonLabel: "Explorer les soins visage",
      href: "#collections",
      image: {
        src: "/placeholders/banner-1.svg",
        alt: "Composition éditoriale de soins visage",
      },
    },
    {
      eyebrow: "Le rituel du soir",
      title: "Ralentir, nourrir, retrouver l’équilibre.",
      buttonLabel: "Découvrir la routine nuit",
      href: "#rituels",
      image: {
        src: "/placeholders/banner-2.svg",
        alt: "Composition éditoriale de soins nocturnes",
      },
    },
  ],
  productSections: [
    {
      id: "collections",
      eyebrow: "Soin visage",
      title: "Les essentiels du quotidien",
      href: "#collections",
      products: [
        {
          name: "Sérum Éclat Minéral",
          category: "Sérum visage",
          price: "48 000 Ar",
          image: {
            src: "/placeholders/product-1.svg",
            alt: "Sérum Éclat Minéral",
          },
          hoverImage: {
            src: "/placeholders/product-2.svg",
            alt: "Texture du Sérum Éclat Minéral",
          },
        },
        {
          name: "Crème Lumière d’Aube",
          category: "Crème hydratante",
          price: "42 000 Ar",
          image: {
            src: "/placeholders/product-2.svg",
            alt: "Crème Lumière d’Aube",
          },
          hoverImage: {
            src: "/placeholders/product-1.svg",
            alt: "Texture de la Crème Lumière d’Aube",
          },
        },
        {
          name: "Gel Douceur Botanique",
          category: "Nettoyant visage",
          price: "36 000 Ar",
          image: {
            src: "/placeholders/product-3.svg",
            alt: "Gel Douceur Botanique",
          },
          hoverImage: {
            src: "/placeholders/product-4.svg",
            alt: "Texture du Gel Douceur Botanique",
          },
        },
        {
          name: "Brume Réveil de Peau",
          category: "Brume hydratante",
          price: "31 000 Ar",
          image: {
            src: "/placeholders/product-4.svg",
            alt: "Brume Réveil de Peau",
          },
          hoverImage: {
            src: "/placeholders/product-3.svg",
            alt: "Texture de la Brume Réveil de Peau",
          },
        },
      ],
    },
    {
      id: "rituels",
      eyebrow: "Soin corps",
      title: "Des gestes qui prolongent le rituel",
      href: "#rituels",
      products: [
        {
          name: "Huile Silence Botanique",
          category: "Huile corps",
          price: "56 000 Ar",
          image: {
            src: "/placeholders/product-5.svg",
            alt: "Huile Silence Botanique",
          },
          hoverImage: {
            src: "/placeholders/product-6.svg",
            alt: "Texture de l’Huile Silence Botanique",
          },
        },
        {
          name: "Baume Caresse Nocturne",
          category: "Baume corps",
          price: "39 000 Ar",
          image: {
            src: "/placeholders/product-6.svg",
            alt: "Baume Caresse Nocturne",
          },
          hoverImage: {
            src: "/placeholders/product-5.svg",
            alt: "Texture du Baume Caresse Nocturne",
          },
        },
        {
          name: "Savon Terre & Jasmin",
          category: "Savon naturel",
          price: "18 000 Ar",
          image: {
            src: "/placeholders/product-7.svg",
            alt: "Savon Terre & Jasmin",
          },
          hoverImage: {
            src: "/placeholders/product-8.svg",
            alt: "Texture du Savon Terre & Jasmin",
          },
        },
        {
          name: "Crème Main Apaisante",
          category: "Soin des mains",
          price: "27 000 Ar",
          image: {
            src: "/placeholders/product-8.svg",
            alt: "Crème Main Apaisante",
          },
          hoverImage: {
            src: "/placeholders/product-7.svg",
            alt: "Texture de la Crème Main Apaisante",
          },
        },
      ],
    },
  ],
  feature: {
    eyebrow: "Notre savoir-faire",
    title: "Des formules pensées pour durer.",
    description:
      "Nous recherchons la juste concentration : assez d’actifs pour agir, assez de douceur pour respecter les usages quotidiens. Chaque formule est testée pour offrir une expérience claire et constante.",
    linkLabel: "Découvrir nos ingrédients",
    href: "#ingredients",
    image: {
      src: "/placeholders/feature.svg",
      alt: "Atelier de formulation de soins naturels",
    },
  },
  boutiques: {
    eyebrow: "Nos boutiques",
    title: "Retrouvez RaaBeeS près de vous.",
    description:
      "Découvrez nos soins, échangez avec nos conseillers et prenez le temps de tester votre prochain rituel.",
    locations: [
      {
        city: "Antananarivo",
        name: "Boutique Ambatonakanga",
        address: "12 rue des Orchidées, Ambatonakanga",
        hours: "Lun–Sam · 09h00–18h00",
      },
      {
        city: "Toamasina",
        name: "Boutique Boulevard Joffre",
        address: "8 boulevard Joffre, centre-ville",
        hours: "Lun–Sam · 09h00–17h30",
      },
      {
        city: "Mahajanga",
        name: "Boutique Bord de mer",
        address: "24 avenue de la Plage, Mahajanga",
        hours: "Lun–Sam · 09h30–17h30",
      },
    ],
  },
  trustItems: [
    {
      title: "Paiement sécurisé",
      description: "Vos transactions sont protégées.",
    },
    {
      title: "Livraison soignée",
      description: "Expédition partout à Madagascar.",
    },
    {
      title: "Points de vente",
      description: "Retrouvez nos soins auprès de nos partenaires.",
    },
    {
      title: "Assistance",
      description: "Notre équipe vous accompagne.",
    },
  ],
  footer: {
    whatsappPhone: "261340000000",
    shopLinks: [
      { label: "Soins visage", href: "#collections" },
      { label: "Soins corps", href: "#rituels" },
      { label: "Rituels", href: "#rituels" },
      { label: "Coffrets", href: "#boutique" },
    ],
    informationLinks: [
      { label: "Notre histoire", href: "#histoire" },
      { label: "Ingrédients", href: "#ingredients" },
      { label: "Livraison & retours", href: "#contact" },
      { label: "FAQ", href: "#contact" },
    ],
    contact: {
      email: "bonjour@raabees.example",
      phone: "+261 34 00 000 00",
      address: "Antananarivo, Madagascar",
    },
    socialLinks: [
      { label: "Instagram", href: "#" },
      { label: "Pinterest", href: "#" },
      { label: "Facebook", href: "#" },
    ],
  },
};
