import type {
  CapsuleColorKey,
  ClientPlan,
  DailyMenu,
  MenuPresets,
  OrderReservation,
  RegularMenuItem,
  TicketTransaction,
  VisualMenuSlot,
} from '../types/catatumbo';

export const CATATUMBO_INFO = {
  brand: 'Catatumbo',
  tagline: 'Arepas, bowls y algo más.',
  subtagline: '¡El Restaurant buffet con el mejor precio de Chapinero!',
  address: 'Cra. 9a #61-27, Bogotá',
  mapsUrl:
    'https://www.google.com/maps?aep=16&hl=es&sca_esv=7810fbf201bb02ee&udm=50&mstk=AUtExfB2yiK1ETulM7p14TYOdgAuoXL3j5Yf-IFoKf8sTdZz2JdT6rCv5IiATXuP_jNPOUFqUbTUWWaM3KT1wNTbCYUiw1cK1nK02Sq3WXgDRb8B-r_j11fHGzXrw8gNLVIZAtC6Fjyn9KsFNPmOqXM3TMCCxG38j2MiGk9sElvECd0FTdxcNKmY_Is9o48WwQc4hzHSnT9-bsM2Stklgi954SY6v-8FR0NehNNgrFjTuERhgj1qNeKLTRryBAWT-KP2NUCiYJVD10WOjgw2AGAmexUM-oudkgJi93n8jQ065rkBKEyZx75sVlfYwDgb0xIXdnPv-7hbHuHMOg&pvq=Cg0vZy8xMXZ5c3I4eW52ShVjYXRhdHVtYm8gcmVzdGF1cmFudGViYhJgEl4KEmFyZXBhIHdpdGggZmlsbGluZwoMcHJvdGVpbiBib3dsChNyZXN0YXVyYW50IGludGVyaW9yCg9vdXRkb29yIHNlYXRpbmcKFGZhY2FkZSBvZiByZXN0YXVyYW50gAECkAEC&fvr=1&vet=10CAAQoqAOahcKEwiwu6j8obuYAxUAAAAAHQAAAAAQBQ..i&cs=1&um=1&ie=UTF-8&fb=1&gl=co&sa=X&ftid=0x8e3f9b83dd085d21:0x2308b2acf2d01061',
  phoneDisplay: '314 764 3790',
  phoneRaw: '573147643790',
  secondaryPhone: '+57 302 849 9309',
  instagram: 'catatumbo.col',
  bbvaHandle: '@bbva3147643790',
  nequiNumber: '314 764 3790',
  extraProteinPrice: 6000,
  planPrice: 179900,
  planLunchesCount: 10,
  planPricePerLunch: 17900,
  bowlStandardPrice: 19900,
  bowlPremiumPrice: 25900,
  openHourText: '8:00 a.m.',
  breakfastWindowText: '8:00 a.m. – 11:00 a.m.',
  prepWindowText: '9:00 a.m. – 11:00 a.m.',
  menuUpdateHourText: '10:00 a.m.',
  lunchWindowText: '11:30 a.m. – 3:00 p.m.',
};

export const DEFAULT_VISUAL_MENU_SLOTS: VisualMenuSlot[] = [
  { id: 'slot-portada', title: 'Página 1 · Portada del Menú', imageUrl: '', enabled: true },
  { id: 'slot-desayunos', title: 'Página 2 · Desayunos que enamoran', imageUrl: '', enabled: true },
  { id: 'slot-favoritos', title: 'Página 3 · Nuestros Favoritos', imageUrl: '', enabled: true },
  { id: 'slot-bowls', title: 'Página 4 · Bowl Tradicional y Premium', imageUrl: '', enabled: true },
  { id: 'slot-extras', title: 'Página 5 · Extras y Bebidas', imageUrl: '', enabled: true },
  { id: 'slot-cierre', title: 'Página 6 · Cierre y Contacto', imageUrl: '', enabled: true },
];

export const CAPSULE_COLORS: Record<
  CapsuleColorKey,
  {
    label: string;
    swatch: string;
    activeBg: string;
    activeText: string;
    activeBorder: string;
    idleBg: string;
    idleText: string;
    idleBorder: string;
  }
> = {
  blanco: {
    label: 'Blanco',
    swatch: '#FFFFFF',
    activeBg: 'bg-white',
    activeText: 'text-[#181513]',
    activeBorder: 'border-[#181513] ring-1 ring-[#181513]',
    idleBg: 'bg-[#FAF7F2]',
    idleText: 'text-[#4B3F37]',
    idleBorder: 'border-[#D8C9B8]',
  },
  naranja: {
    label: 'Naranja',
    swatch: '#EB6B1D',
    activeBg: 'bg-[#EB6B1D]',
    activeText: 'text-white',
    activeBorder: 'border-[#C8530E]',
    idleBg: 'bg-[#FFF3EA]',
    idleText: 'text-[#9A3E08]',
    idleBorder: 'border-[#F3C8A8]',
  },
  vinotinto: {
    label: 'Vinotinto',
    swatch: '#64101B',
    activeBg: 'bg-[#64101B]',
    activeText: 'text-white',
    activeBorder: 'border-[#470911]',
    idleBg: 'bg-[#FCEEEF]',
    idleText: 'text-[#64101B]',
    idleBorder: 'border-[#E6B8BE]',
  },
  negro: {
    label: 'Negro',
    swatch: '#181513',
    activeBg: 'bg-[#181513]',
    activeText: 'text-white',
    activeBorder: 'border-[#181513]',
    idleBg: 'bg-[#EFECE8]',
    idleText: 'text-[#181513]',
    idleBorder: 'border-[#C9C1B8]',
  },
};

export const REGULAR_MENU: RegularMenuItem[] = [
  {
    id: 'bowl-tradicional',
    category: 'bowls',
    name: 'Bowl Tradicional (Estándar)',
    subtitle: 'El plato más seleccionado',
    description:
      'Arma tu bowl entre nuestras opciones del día: elige 1 base, 1 proteína, 2 acompañamientos y arma tu ensalada con toppings. Incluye crema o sopa del día y jugo.',
    price: 19900,
    featured: true,
  },
  {
    id: 'bowl-premium',
    category: 'bowls',
    name: 'Bowl Premium',
    subtitle: 'Doble proteína',
    description:
      'La versión más completa, con dos proteínas a elección en lugar de una, 1 base, 2 acompañamientos, ensalada con toppings, crema o sopa y jugo del día.',
    price: 25900,
  },
  {
    id: 'arepa-rellena-1',
    category: 'desayunos',
    name: 'Arepa rellena (1 sabor)',
    subtitle: 'Hecha al momento · Bajo aprobación después de 11 a.m.',
    description: 'Clásica, doradita y rellena con tu sabor favorito.',
    price: 9900,
    afterElevenPolicy: 'approval',
  },
  {
    id: 'arepa-mixta-2',
    category: 'desayunos',
    name: 'Arepa mixta (2 sabores)',
    subtitle: 'Hecha al momento · Bajo aprobación después de 11 a.m.',
    description: 'Perfecta para los indecisos. Dos sabores en una sola mordida.',
    price: 14900,
    afterElevenPolicy: 'approval',
  },
  {
    id: 'huevos-arepitas',
    category: 'desayunos',
    name: 'Huevos al gusto con arepitas',
    subtitle: 'Solo desayunos 8:00 a.m. – 11:00 a.m.',
    description: 'Tradicional y fresco, preparados al momento.',
    price: 10900,
    afterElevenPolicy: 'cutoff',
  },
  {
    id: 'arepa-choclo',
    category: 'desayunos',
    name: 'Arepa de choclo',
    subtitle: 'Hecha al momento · Bajo aprobación después de 11 a.m.',
    description: 'Dorada, crujiente, con mucho queso derretido y suero costeño cremoso.',
    price: 9900,
    afterElevenPolicy: 'approval',
  },
  {
    id: 'huevos-napolitanos',
    category: 'favoritos',
    name: 'Huevos napolitanos',
    subtitle: 'Solo desayunos 8:00 a.m. – 11:00 a.m.',
    description:
      'Huevos suaves en salsa napolitana, con perejil fresco y un toque de oliva. Acompañados de pan crujiente.',
    price: 12900,
    afterElevenPolicy: 'cutoff',
  },
  {
    id: 'huevos-libaneses',
    category: 'favoritos',
    name: 'Huevos poché libaneses',
    subtitle: 'Solo desayunos 8:00 a.m. – 11:00 a.m.',
    description:
      'Huevos poché sobre pan pita con especias, tocineta, pimentón y perejil fresco. Cubiertos con nuestra salsa cremosa especial.',
    price: 14900,
    afterElevenPolicy: 'cutoff',
  },
  {
    id: 'desayuno-tipico',
    category: 'favoritos',
    name: 'Desayuno típico',
    subtitle: 'Solo desayunos 8:00 a.m. – 11:00 a.m.',
    description:
      'Dos arepitas, huevo frito, fríjoles, queso rallado, aguacate y proteína a elección.',
    price: 16900,
    afterElevenPolicy: 'cutoff',
  },
  {
    id: 'extra-sopa',
    category: 'extras',
    name: 'Sopa o Crema del día',
    description: 'Porción adicional preparada al momento.',
    price: 6000,
  },
  {
    id: 'extra-ensalada',
    category: 'extras',
    name: 'Ensalada al gusto',
    description: 'Toppings frescos de la barra del día.',
    price: 5000,
  },
  {
    id: 'extra-acompanamiento',
    category: 'extras',
    name: 'Acompañamiento adicional',
    description: 'Agrega una guarnición extra a tu plato.',
    price: 3000,
  },
  {
    id: 'bebida-batido',
    category: 'bebidas',
    name: 'Batido natural',
    description: 'Fruta fresca licuada al momento.',
    price: 6900,
  },
  {
    id: 'bebida-milo',
    category: 'bebidas',
    name: 'Milo caliente o frío',
    description: 'Bebida achocolatada en leche.',
    price: 6000,
  },
  {
    id: 'bebida-cafe',
    category: 'bebidas',
    name: 'Capuccino o americano',
    description: 'Café colombiano recién molido.',
    price: 5000,
  },
  {
    id: 'bebida-ginger',
    category: 'bebidas',
    name: 'Ginger',
    description: 'Refrescante bebida con toque de jengibre.',
    price: 4000,
  },
  {
    id: 'bebida-cocacola',
    category: 'bebidas',
    name: 'Coca-Cola',
    description: 'Presentación personal fría.',
    price: 3000,
  },
  {
    id: 'bebida-agua',
    category: 'bebidas',
    name: 'Agua (sin o con gas)',
    description: 'Botella personal.',
    price: 3000,
  },
  {
    id: 'bebida-agua-sabor',
    category: 'bebidas',
    name: 'Agua saborizada',
    description: 'Ligera y refrescante.',
    price: 3000,
  },
  {
    id: 'bebida-jugo',
    category: 'bebidas',
    name: 'Jugo del día',
    description: 'Jugo natural único del día.',
    price: 3000,
  },
];

export const DEFAULT_PRESETS: MenuPresets = {
  soups: [
    { id: 'soup-espinaca', label: 'Crema de espinaca', colorKey: 'naranja' },
    { id: 'soup-ahuyama', label: 'Crema de ahuyama', colorKey: 'naranja' },
    { id: 'soup-verduras', label: 'Sopa de verduras', colorKey: 'blanco' },
    { id: 'soup-ajiaco', label: 'Ajiaco santafereño', colorKey: 'vinotinto' },
    { id: 'soup-lentejas', label: 'Sopa de lentejas', colorKey: 'negro' },
    { id: 'soup-tomate', label: 'Crema de tomate asado', colorKey: 'vinotinto' },
  ],
  bases: [
    { id: 'base-arroz-blanco', label: 'Arroz blanco 🍚', colorKey: 'blanco' },
    { id: 'base-arroz-amarillo', label: 'Arroz amarillo', colorKey: 'naranja' },
    { id: 'base-pasta-bechamel', label: 'Pasta en salsa bechamel', colorKey: 'negro' },
    { id: 'base-arroz-integral', label: 'Arroz integral', colorKey: 'vinotinto' },
    { id: 'base-arroz-coco', label: 'Arroz con coco', colorKey: 'blanco' },
  ],
  proteins: [
    { id: 'prot-pollo-desm', label: 'Pollo desmechado', colorKey: 'naranja' },
    {
      id: 'prot-lomo-cerdo',
      label: 'Lomo de cerdo en salsa rose con champiñones',
      colorKey: 'vinotinto',
    },
    { id: 'prot-goulash', label: 'Goulash de res', colorKey: 'negro' },
    { id: 'prot-pechuga', label: 'Pechuga a la plancha', colorKey: 'blanco' },
    { id: 'prot-chicharron', label: 'Chicharrón crocante', colorKey: 'naranja' },
    { id: 'prot-camarones', label: 'Camarones salteados', colorKey: 'vinotinto' },
    { id: 'prot-carne-desm', label: 'Carne desmechada', colorKey: 'negro' },
  ],
  sides: [
    { id: 'side-lentejas', label: 'Lentejas', colorKey: 'negro' },
    { id: 'side-arvejas', label: 'Arvejas', colorKey: 'blanco' },
    { id: 'side-madurito', label: 'Madurito', colorKey: 'naranja' },
    { id: 'side-zuchini', label: 'Zuchini salteado', colorKey: 'blanco' },
    { id: 'side-pure-napolitana', label: 'Puré a la napolitana', colorKey: 'vinotinto' },
    {
      id: 'side-habichuela',
      label: 'Habichuela salteada en salsa negra',
      colorKey: 'negro',
    },
    { id: 'side-espinacas-huevo', label: 'Espinacas con huevo y papitas', colorKey: 'naranja' },
    { id: 'side-frijoles', label: 'Fríjoles de la casa', colorKey: 'vinotinto' },
    { id: 'side-aguacate', label: 'Aguacate 🥑', colorKey: 'blanco' },
  ],
  salads: [
    { id: 'sal-papas-mostaza', label: 'Papas con mostaza y perejil', colorKey: 'naranja' },
    { id: 'sal-lechuga-huevo', label: 'Lechuga con huevo', colorKey: 'blanco' },
    { id: 'sal-pepino', label: 'Pepino', colorKey: 'negro' },
    { id: 'sal-zanahoria', label: 'Zanahoria rayada', colorKey: 'naranja' },
    { id: 'sal-tomate-maiz', label: 'Tomate y maíz tierno', colorKey: 'vinotinto' },
  ],
  juices: [
    { id: 'jui-mora', label: 'Jugo de mora', colorKey: 'vinotinto' },
    { id: 'jui-maracuya', label: 'Jugo de maracuyá', colorKey: 'naranja' },
    { id: 'jui-lulo', label: 'Jugo de lulo', colorKey: 'blanco' },
    { id: 'jui-mango', label: 'Jugo de mango', colorKey: 'naranja' },
    { id: 'jui-limonada', label: 'Limonada natural', colorKey: 'negro' },
  ],
};

export function getBogotaDateISO(): string {
  try {
    return new Intl.DateTimeFormat('en-CA', {
      timeZone: 'America/Bogota',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(new Date());
  } catch {
    return new Date().toISOString().slice(0, 10);
  }
}

export const INITIAL_DAILY_MENU: DailyMenu = {
  dateISO: getBogotaDateISO(),
  publishedAt: '10:00 a.m.',
  preparedTime: '11:30',
  soupOrCream: ['Crema de espinaca'],
  bases: ['Arroz blanco 🍚', 'Arroz amarillo', 'Pasta en salsa bechamel'],
  proteins: [
    'Pollo desmechado',
    'Lomo de cerdo en salsa rose con champiñones',
    'Goulash de res',
  ],
  sides: [
    'Lentejas',
    'Arvejas',
    'Madurito',
    'Zuchini salteado',
    'Puré a la napolitana',
    'Habichuela salteada en salsa negra',
    'Espinacas con huevo y papitas',
  ],
  salads: [
    'Papas con mostaza y perejil',
    'Lechuga con huevo',
    'Pepino',
    'Zanahoria rayada',
  ],
  juices: ['Jugo de mora'],
  notes:
    'Almuerzos disponibles de 11:30 a.m. a 3:00 p.m. Si tienes Plan de 10 Almuerzos eliges 3 acompañamientos en lugar de 2.',
};

export const INITIAL_CLIENTS: ClientPlan[] = [
  {
    id: 'cli-1',
    cardCode: 'CAT-1235-TRE',
    name: 'Camila Andrea Torres',
    phone: '3104829130',
    totalLunches: 10,
    remainingLunches: 7,
    bonusProteinAvailable: true,
    status: 'activo',
    createdAt: '2026-11-18T14:20:00Z',
    updatedAt: '2026-12-03T17:15:00Z',
    address: 'Calle 63 #9-42, Piso 4',
    notes: 'Prefiere sin cebolla en la ensalada',
  },
  {
    id: 'cli-2',
    cardCode: 'CAT-4820-KLM',
    name: 'Julián Esteban Mendoza',
    phone: '3157904412',
    totalLunches: 10,
    remainingLunches: 3,
    bonusProteinAvailable: false,
    status: 'activo',
    createdAt: '2026-11-10T11:00:00Z',
    updatedAt: '2026-12-04T12:40:00Z',
    address: 'Cra. 7 #62-15, Of. 302',
    notes: 'Suele pedir a las 12:30 p.m.',
  },
  {
    id: 'cli-3',
    cardCode: 'CAT-7391-BVA',
    name: 'Valeria Gómez Pardo',
    phone: '3208851944',
    totalLunches: 10,
    remainingLunches: 10,
    bonusProteinAvailable: true,
    status: 'activo',
    createdAt: '2026-12-04T09:15:00Z',
    updatedAt: '2026-12-04T09:15:00Z',
    address: 'Cra. 11 #60-48, Apto 501',
    notes: 'Plan recién adquirido por BBVA',
  },
];

export const INITIAL_TRANSACTIONS: TicketTransaction[] = [
  {
    id: 'tx-1',
    cardCode: 'CAT-1235-TRE',
    clientName: 'Camila Andrea Torres',
    type: 'compra_plan',
    delta: 10,
    balanceAfter: 10,
    note: 'Activación Plan 10 Almuerzos ($179.900)',
    timestamp: '2026-11-18T14:20:00Z',
  },
  {
    id: 'tx-2',
    cardCode: 'CAT-1235-TRE',
    clientName: 'Camila Andrea Torres',
    type: 'consumo',
    delta: -1,
    balanceAfter: 9,
    note: 'Bowl tradicional',
    timestamp: '2026-11-24T17:30:00Z',
  },
  {
    id: 'tx-3',
    cardCode: 'CAT-1235-TRE',
    clientName: 'Camila Andrea Torres',
    type: 'consumo',
    delta: -1,
    balanceAfter: 8,
    note: 'Bowl tradicional',
    timestamp: '2026-11-28T17:10:00Z',
  },
  {
    id: 'tx-4',
    cardCode: 'CAT-1235-TRE',
    clientName: 'Camila Andrea Torres',
    type: 'consumo',
    delta: -1,
    balanceAfter: 7,
    note: 'Bowl tradicional',
    timestamp: '2026-12-03T17:15:00Z',
  },
  {
    id: 'tx-5',
    cardCode: 'CAT-4820-KLM',
    clientName: 'Julián Esteban Mendoza',
    type: 'consumo',
    delta: -1,
    balanceAfter: 4,
    note: 'Bowl más proteína extra',
    timestamp: '2026-12-01T17:45:00Z',
  },
  {
    id: 'tx-6',
    cardCode: 'CAT-4820-KLM',
    clientName: 'Julián Esteban Mendoza',
    type: 'consumo',
    delta: -1,
    balanceAfter: 3,
    note: 'Bowl tradicional',
    timestamp: '2026-12-04T12:40:00Z',
  },
];

export const INITIAL_ORDERS: OrderReservation[] = [
  {
    id: 'ord-1',
    orderCode: 'PED-2401',
    createdAt: new Date().toISOString(),
    deliveryTime: '12:30 p.m.',
    customerName: 'Camila Andrea Torres',
    customerPhone: '3104829130',
    deliveryAddress: 'Calle 63 #9-42, Piso 4',
    deliveryNeighborhood: 'Chapinero Central',
    items: [
      {
        id: 'item-1',
        name: 'Bowl Plan 10 Almuerzos (3 acompañamientos)',
        quantity: 1,
        unitPrice: 0,
        isCoveredByPlan: true,
        details:
          'Base: Arroz blanco 🍚 · Proteína: Goulash de res · Acompañamientos (3): Lentejas, Madurito, Puré a la napolitana · Ensalada: Papas con mostaza y perejil, Pepino · Sopa: Crema de espinaca · Jugo: Jugo de mora',
      },
    ],
    totalCOP: 0,
    paymentMethod: 'plan_tiquetera',
    planCardCode: 'CAT-1235-TRE',
    planDeducted: false,
    notes: 'Timbrar en recepción',
    status: 'pendiente',
  },
];

export function formatCOP(amount: number): string {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(amount);
}
