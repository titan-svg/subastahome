export interface Property {
  id: string;
  title: string;
  type: 'cesion' | 'remate' | 'reo';
  propertyType: 'apartamento' | 'casa' | 'local' | 'terreno' | 'oficina';
  location: string;
  city: string;
  province: string;
  originalPrice: number;
  currentPrice: number;
  discount: number;
  bedrooms: number;
  bathrooms: number;
  area: number;
  image: string;
  images: string[];
  description: string;
  features: string[];
  status: 'disponible' | 'reservado' | 'vendido';
  auctionDate?: string;
  courtName?: string;
  expediente?: string;
  views: number;
  favorites: number;
  createdAt: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  type: 'comprador' | 'inversor' | 'profesional';
  avatar: string;
  savedProperties: string[];
  viewedProperties: string[];
  createdAt: string;
}

export interface Transaction {
  id: string;
  propertyId: string;
  userId: string;
  type: 'consulta' | 'visita' | 'oferta' | 'reserva' | 'venta';
  status: 'pendiente' | 'confirmada' | 'cancelada' | 'completada';
  amount?: number;
  date: string;
  notes?: string;
}

export const properties: Property[] = [
  {
    id: '1',
    title: 'Piso luminoso en zona prime de Madrid',
    type: 'cesion',
    propertyType: 'apartamento',
    location: 'Calle Gran Via 45, 3B',
    city: 'Madrid',
    province: 'Madrid',
    originalPrice: 450000,
    currentPrice: 285000,
    discount: 37,
    bedrooms: 3,
    bathrooms: 2,
    area: 120,
    image: 'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
    images: [
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=800',
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    ],
    description: 'Espectacular piso de 120m2 en plena Gran Via. Cesion de remate con todos los tramites legales en regla. Oportunidad unica para inversores.',
    features: ['Ascensor', 'Calefaccion central', 'Balcon', 'Trastero', 'Plaza garaje'],
    status: 'disponible',
    auctionDate: '2026-04-15',
    courtName: 'Juzgado Primera Instancia 24 Madrid',
    expediente: '1234/2025',
    views: 342,
    favorites: 45,
    createdAt: '2026-02-01',
  },
  {
    id: '2',
    title: 'Chalet adosado con jardin privado',
    type: 'reo',
    propertyType: 'casa',
    location: 'Urbanizacion Los Pinos, 12',
    city: 'Pozuelo de Alarcon',
    province: 'Madrid',
    originalPrice: 680000,
    currentPrice: 425000,
    discount: 38,
    bedrooms: 4,
    bathrooms: 3,
    area: 250,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
    images: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    ],
    description: 'Magnifico chalet adosado procedente de entidad bancaria. Jardin de 100m2, garaje para 2 vehiculos. Zona residencial premium.',
    features: ['Jardin privado', 'Piscina comunitaria', 'Garaje doble', 'Aire acondicionado', 'Alarma'],
    status: 'disponible',
    views: 567,
    favorites: 89,
    createdAt: '2026-01-15',
  },
  {
    id: '3',
    title: 'Local comercial en zona comercial',
    type: 'remate',
    propertyType: 'local',
    location: 'Avenida Diagonal 450',
    city: 'Barcelona',
    province: 'Barcelona',
    originalPrice: 320000,
    currentPrice: 175000,
    discount: 45,
    bedrooms: 0,
    bathrooms: 1,
    area: 85,
    image: 'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800',
    images: [
      'https://images.unsplash.com/photo-1582037928769-181f2644ecb7?w=800',
    ],
    description: 'Local comercial en subasta judicial. Gran escaparate. Ideal para comercio o restauracion. Descuento del 45% sobre tasacion.',
    features: ['Escaparate', 'Almacen', 'Aire acondicionado', 'Acceso minusvalidos'],
    status: 'disponible',
    auctionDate: '2026-03-28',
    courtName: 'Juzgado Mercantil 3 Barcelona',
    expediente: '789/2025',
    views: 234,
    favorites: 32,
    createdAt: '2026-02-10',
  },
  {
    id: '4',
    title: 'Atico duplex con terraza panoramica',
    type: 'cesion',
    propertyType: 'apartamento',
    location: 'Paseo de la Castellana 89',
    city: 'Madrid',
    province: 'Madrid',
    originalPrice: 890000,
    currentPrice: 595000,
    discount: 33,
    bedrooms: 4,
    bathrooms: 3,
    area: 180,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
    images: [
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800',
      'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800',
    ],
    description: 'Exclusivo atico duplex con terraza de 50m2 y vistas a toda la ciudad. Cesion de remate con posibilidad de financiacion.',
    features: ['Terraza panoramica', 'Jacuzzi', 'Domotica', 'Garaje', 'Portero 24h'],
    status: 'reservado',
    auctionDate: '2026-05-10',
    courtName: 'Juzgado Primera Instancia 15 Madrid',
    expediente: '2567/2024',
    views: 789,
    favorites: 156,
    createdAt: '2026-01-20',
  },
  {
    id: '5',
    title: 'Piso reformado en el centro historico',
    type: 'reo',
    propertyType: 'apartamento',
    location: 'Calle Sierpes 34',
    city: 'Sevilla',
    province: 'Sevilla',
    originalPrice: 280000,
    currentPrice: 165000,
    discount: 41,
    bedrooms: 2,
    bathrooms: 1,
    area: 75,
    image: 'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    images: [
      'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
    ],
    description: 'Precioso piso totalmente reformado en el corazon de Sevilla. Procedente de cartera bancaria. Listo para entrar a vivir.',
    features: ['Reformado', 'Aire acondicionado', 'Cocina equipada', 'Suelos de madera'],
    status: 'disponible',
    views: 445,
    favorites: 67,
    createdAt: '2026-02-05',
  },
  {
    id: '6',
    title: 'Terreno urbanizable con proyecto',
    type: 'remate',
    propertyType: 'terreno',
    location: 'Sector Norte, Parcela 15',
    city: 'Valencia',
    province: 'Valencia',
    originalPrice: 520000,
    currentPrice: 285000,
    discount: 45,
    bedrooms: 0,
    bathrooms: 0,
    area: 1500,
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    images: [
      'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=800',
    ],
    description: 'Parcela urbanizable de 1500m2 con proyecto aprobado para 6 viviendas. En subasta judicial con descuento del 45%.',
    features: ['Proyecto aprobado', 'Servicios urbanisticos', 'Acceso asfaltado'],
    status: 'disponible',
    auctionDate: '2026-04-20',
    courtName: 'Juzgado Primera Instancia 8 Valencia',
    expediente: '456/2025',
    views: 312,
    favorites: 78,
    createdAt: '2026-02-12',
  },
  {
    id: '7',
    title: 'Oficina en torre empresarial',
    type: 'cesion',
    propertyType: 'oficina',
    location: 'Torre Picasso, Planta 12',
    city: 'Madrid',
    province: 'Madrid',
    originalPrice: 750000,
    currentPrice: 450000,
    discount: 40,
    bedrooms: 0,
    bathrooms: 2,
    area: 200,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    images: [
      'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800',
    ],
    description: 'Oficina premium en la emblemática Torre Picasso. Cesion de remate con excelente rentabilidad para inversion.',
    features: ['Vistas panoramicas', 'Salas de reunion', 'Parking ejecutivo', 'Seguridad 24h'],
    status: 'disponible',
    auctionDate: '2026-05-05',
    courtName: 'Juzgado Mercantil 2 Madrid',
    expediente: '890/2025',
    views: 198,
    favorites: 34,
    createdAt: '2026-02-18',
  },
  {
    id: '8',
    title: 'Casa rural con finca',
    type: 'reo',
    propertyType: 'casa',
    location: 'Camino de la Sierra, 5',
    city: 'Ronda',
    province: 'Malaga',
    originalPrice: 380000,
    currentPrice: 195000,
    discount: 49,
    bedrooms: 5,
    bathrooms: 2,
    area: 320,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    images: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800',
    ],
    description: 'Espectacular casa rural con 2 hectareas de finca. Procedente de banco. Ideal para turismo rural o residencia vacacional.',
    features: ['Finca 2 hectareas', 'Piscina', 'Olivos', 'Pozo propio', 'Barbacoa'],
    status: 'disponible',
    views: 567,
    favorites: 123,
    createdAt: '2026-01-28',
  },
];

export const users: User[] = [
  {
    id: '1',
    name: 'Carlos Martinez',
    email: 'carlos@email.com',
    phone: '+34 612 345 678',
    type: 'inversor',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150',
    savedProperties: ['1', '4', '7'],
    viewedProperties: ['1', '2', '3', '4', '5', '7'],
    createdAt: '2025-06-15',
  },
  {
    id: '2',
    name: 'Maria Garcia',
    email: 'maria@email.com',
    phone: '+34 623 456 789',
    type: 'comprador',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150',
    savedProperties: ['2', '5'],
    viewedProperties: ['1', '2', '5', '8'],
    createdAt: '2025-08-20',
  },
];

export const transactions: Transaction[] = [
  {
    id: '1',
    propertyId: '1',
    userId: '1',
    type: 'consulta',
    status: 'completada',
    date: '2026-02-20',
    notes: 'Solicitud de informacion adicional sobre tramites legales',
  },
  {
    id: '2',
    propertyId: '4',
    userId: '1',
    type: 'visita',
    status: 'confirmada',
    date: '2026-03-05',
    notes: 'Visita programada para las 10:00',
  },
  {
    id: '3',
    propertyId: '2',
    userId: '2',
    type: 'oferta',
    status: 'pendiente',
    amount: 410000,
    date: '2026-02-28',
  },
];

export const provinces = [
  'Madrid', 'Barcelona', 'Valencia', 'Sevilla', 'Malaga', 'Alicante',
  'Vizcaya', 'Zaragoza', 'Murcia', 'Las Palmas', 'A Coruna', 'Granada',
];

export const propertyTypes = [
  { value: 'apartamento', label: 'Apartamento' },
  { value: 'casa', label: 'Casa' },
  { value: 'local', label: 'Local comercial' },
  { value: 'terreno', label: 'Terreno' },
  { value: 'oficina', label: 'Oficina' },
];

export const auctionTypes = [
  { value: 'cesion', label: 'Cesion de remate', description: 'Compra de derechos sobre inmueble en subasta' },
  { value: 'remate', label: 'Subasta judicial', description: 'Inmueble en proceso de subasta judicial' },
  { value: 'reo', label: 'REO Bancario', description: 'Inmueble procedente de cartera bancaria' },
];

export const stats = {
  totalProperties: 847,
  activeAuctions: 234,
  successfulSales: 1523,
  averageDiscount: 38,
  registeredUsers: 12450,
  trustedPartners: 45,
};
