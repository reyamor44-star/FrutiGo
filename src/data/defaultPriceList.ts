export interface PriceListItem {
  id: string;
  category: string;
  code?: string;
  name: string;
  presentation: string;
  wholesalePrice: number;
  retailPrice?: number;
  unit: string;
  status: "disponible" | "temporada" | "bajo_pedido" | "activo";
  description?: string;
  highlight?: boolean;
}

export interface PriceListConfig {
  title: string;
  subtitle: string;
  edition: string;
  validUntil: string;
  companyName: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  website: string;
  commercialNotes: string;
  currency: string;
  lastUpdated: string;
  items: PriceListItem[];
}

export const DEFAULT_PRICE_LIST: PriceListConfig = {
  title: "Lista Oficial de Precios y Tarifas Fruti Go",
  subtitle: "Abastecimiento de Frutas y Verduras al Mayoreo | Logística, Fletes y Transporte Fruti Go Driver",
  edition: "Edición Vigente 2026 — Zapopan y Guadalajara",
  validUntil: "Precios de mayoreo sujetos a oferta diaria en Mercado de Abastos. Tarifas de transporte 0% comisión.",
  companyName: "FrutiGo Technologies & FrutiGo Logistics",
  phone: "33 1709 3598",
  whatsapp: "523317093598",
  email: "frutigo33@gmail.com",
  address: "San Rafael 2790, Col. El Campanario, Zapopan / Guadalajara, Jalisco, C.P. 45234",
  website: "https://frutigo.com.mx/listaprecios",
  commercialNotes: "• Precios en Moneda Nacional (MXN). • Entregas a domicilio y negocios en toda la ZMG (Zapopan, Guadalajara, Tlaquepaque, Tonalá y Tlajomulco). • Facturación electrónica CFDI 4.0 disponible. • Pedidos especiales y contratos de suministro hotelero/restaurantero vía WhatsApp al 33 1709 3598.",
  currency: "MXN",
  lastUpdated: "2026-10-20",
  items: [
    // 1. Frutas Frescas al Mayoreo
    {
      id: "aguacate-hass",
      code: "FRU-001",
      category: "Frutas al Mayoreo",
      name: "Aguacate Hass Calidad Exportación",
      presentation: "Caja 10 Kg",
      wholesalePrice: 420,
      retailPrice: 48,
      unit: "Caja",
      status: "disponible",
      description: "Pulpado cremoso, punto óptimo para guacamole de restaurante y comercios.",
      highlight: true
    },
    {
      id: "limon-colima",
      code: "FRU-002",
      category: "Frutas al Mayoreo",
      name: "Limón Colima con Semilla",
      presentation: "Costal 20 Kg",
      wholesalePrice: 380,
      retailPrice: 22,
      unit: "Costal",
      status: "disponible",
      description: "Alto rendimiento de jugo con acidez ideal para cocina y barras de bebidas.",
      highlight: true
    },
    {
      id: "platano-tabasco",
      code: "FRU-003",
      category: "Frutas al Mayoreo",
      name: "Plátano Tabasco Premium",
      presentation: "Caja 18 Kg",
      wholesalePrice: 270,
      retailPrice: 18,
      unit: "Caja",
      status: "disponible",
      description: "Dulzura consistente y maduración controlada."
    },
    {
      id: "pina-miel",
      code: "FRU-004",
      category: "Frutas al Mayoreo",
      name: "Piña Miel Esmeralda",
      presentation: "Caja 6 Piezas (aprox 12 kg)",
      wholesalePrice: 195,
      retailPrice: 38,
      unit: "Caja",
      status: "disponible",
      description: "Calidad dulce miel seleccionada para buffet y juguerías."
    },
    {
      id: "manzana-fuji",
      code: "FRU-005",
      category: "Frutas al Mayoreo",
      name: "Manzana Fuji / Gala Selección",
      presentation: "Caja 19 Kg",
      wholesalePrice: 540,
      retailPrice: 32,
      unit: "Caja",
      status: "disponible",
      description: "Fruta firme, crujiente y dulce para repostería y ensaladas."
    },
    {
      id: "naranja-valencia",
      code: "FRU-006",
      category: "Frutas al Mayoreo",
      name: "Naranja Valencia para Jugo",
      presentation: "Costal 30 Kg",
      wholesalePrice: 360,
      retailPrice: 16,
      unit: "Costal",
      status: "disponible",
      description: "Naranja dulce con cáscara delgada especial para extracción rápida de jugo."
    },
    {
      id: "fresa-zamora",
      code: "FRU-007",
      category: "Frutas al Mayoreo",
      name: "Fresa Fresca de Zamora",
      presentation: "Caja con 8 Clamshells (aprox 4 kg)",
      wholesalePrice: 240,
      retailPrice: 65,
      unit: "Caja",
      status: "temporada",
      description: "Selección roja brillante, ideal para postres y coctelería."
    },
    {
      id: "papaya-maradol",
      code: "FRU-008",
      category: "Frutas al Mayoreo",
      name: "Papaya Maradol Roja",
      presentation: "Caja 22 Kg",
      wholesalePrice: 390,
      retailPrice: 24,
      unit: "Caja",
      status: "disponible",
      description: "Textura firme, pulpa naranja rojiza de excelente sabor."
    },

    // 2. Verduras y Legumbres al Mayoreo
    {
      id: "jitomate-saladette",
      code: "VER-001",
      category: "Verduras al Mayoreo",
      name: "Jitomate Saladette de Primera",
      presentation: "Caja 20 Kg",
      wholesalePrice: 320,
      retailPrice: 20,
      unit: "Caja",
      status: "disponible",
      description: "Maduración uniforme, excelente firmeza para salsas, guisados y ensaladas.",
      highlight: true
    },
    {
      id: "cebolla-blanca",
      code: "VER-002",
      category: "Verduras al Mayoreo",
      name: "Cebolla Blanca Extra",
      presentation: "Costal 25 Kg",
      wholesalePrice: 290,
      retailPrice: 15,
      unit: "Costal",
      status: "disponible",
      description: "Bulbos limpios y secos de gran calibre."
    },
    {
      id: "papa-alpha",
      code: "VER-003",
      category: "Verduras al Mayoreo",
      name: "Papa Blanca Alpha Limpia",
      presentation: "Costal 40 Kg",
      wholesalePrice: 680,
      retailPrice: 22,
      unit: "Costal",
      status: "disponible",
      description: "Ideal para freír, hervir y puré. Textura cremosa sin tierra.",
      highlight: true
    },
    {
      id: "zanahoria-mediana",
      code: "VER-004",
      category: "Verduras al Mayoreo",
      name: "Zanahoria Mediana Lavada",
      presentation: "Costal 25 Kg",
      wholesalePrice: 230,
      retailPrice: 12,
      unit: "Costal",
      status: "disponible",
      description: "Zanahoria limpia y crujiente, lista para procesamiento."
    },
    {
      id: "chile-serrano",
      code: "VER-005",
      category: "Verduras al Mayoreo",
      name: "Chile Serrano Verde Fresco",
      presentation: "Caja 10 Kg",
      wholesalePrice: 210,
      retailPrice: 26,
      unit: "Caja",
      status: "disponible",
      description: "Picor equilibrado y brillo intenso para salsas mexicanas."
    },
    {
      id: "lechuga-romana",
      code: "VER-006",
      category: "Verduras al Mayoreo",
      name: "Lechuga Romana Hidropónica / Campo",
      presentation: "Caja 12 Piezas",
      wholesalePrice: 150,
      retailPrice: 16,
      unit: "Caja",
      status: "disponible",
      description: "Hojas crujientes y frescas, desinfectables al instante."
    },
    {
      id: "calabacita-italiana",
      code: "VER-007",
      category: "Verduras al Mayoreo",
      name: "Calabacita Italiana Tierna",
      presentation: "Caja 15 Kg",
      wholesalePrice: 195,
      retailPrice: 18,
      unit: "Caja",
      status: "disponible",
      description: "Tamaño parejo, sin semillas duras, ideal para salteados y caldos."
    },
    {
      id: "cilantro-manojo",
      code: "VER-008",
      category: "Verduras al Mayoreo",
      name: "Cilantro Fresco Selección",
      presentation: "Manojo Grande Mayoreo (aprox 5 kg)",
      wholesalePrice: 85,
      retailPrice: 10,
      unit: "Manojo",
      status: "disponible",
      description: "Aroma penetrante recién cosechado de campos de Jalisco."
    },

    // 3. Logística, Fletes y Transporte Fruti Go Driver (0% Comisión)
    {
      id: "tarifa-taxi-zmg",
      code: "LOG-001",
      category: "Transporte y Logística Driver",
      name: "Taxi Local ZMG (Fruti Go Driver)",
      presentation: "Tarifa Base por Viaje",
      wholesalePrice: 35,
      retailPrice: 8.50,
      unit: "Viaje",
      status: "activo",
      description: "Tarifa inicial de $35 MXN + $8.50 por kilómetro. Ganancias 100% en efectivo directo con 0% de comisión.",
      highlight: true
    },
    {
      id: "tarifa-foranea",
      code: "LOG-002",
      category: "Transporte y Logística Driver",
      name: "Viaje Ciudad a Ciudad / Foráneo",
      presentation: "Tarifa Base Intermunicipal",
      wholesalePrice: 250,
      retailPrice: 12.00,
      unit: "Viaje",
      status: "activo",
      description: "Traslados a Chapala, Tequila, Puerto Vallarta, Tapalpa, Mazamitla y ciudades vecinas. Pago en efectivo al conductor.",
      highlight: true
    },
    {
      id: "tarifa-fletes",
      code: "LOG-003",
      category: "Transporte y Logística Driver",
      name: "Flete Ligero y Mudanzas Pequeñas",
      presentation: "Camioneta Pick-Up / 1 Tonelada",
      wholesalePrice: 350,
      retailPrice: 18.00,
      unit: "Servicio",
      status: "activo",
      description: "Servicio con camioneta cerrada o estacas para traslados de mercancía, abarrotes y muebles en la ZMG."
    },
    {
      id: "tarifa-taxipet",
      code: "LOG-004",
      category: "Transporte y Logística Driver",
      name: "Taxi Pet (Transporte Pet Friendly)",
      presentation: "Servicio Especializado con Mascota",
      wholesalePrice: 65,
      retailPrice: 10.00,
      unit: "Viaje",
      status: "activo",
      description: "Viajes cómodos para perros y gatos hacia veterinarias, estéticas o parques sin recargos sorpresa."
    },
    {
      id: "tarifa-ruta-b2b",
      code: "LOG-005",
      category: "Transporte y Logística Driver",
      name: "Ruta Programada de Reparto para Negocios",
      presentation: "Por Entrega Programada",
      wholesalePrice: 120,
      retailPrice: 160,
      unit: "Punto de Entrega",
      status: "activo",
      description: "Entrega fija matutina o vespertina para restaurantes, comedores industriales y tiendas de abarrotes."
    },

    // 4. Concesiones y Renta Tecnológica
    {
      id: "renta-plataforma-mensual",
      code: "CON-001",
      category: "Concesiones Tecnológicas",
      name: "Renta de Plataforma Fruti Go por Zona",
      presentation: "Licencia Mensual Llave en Mano",
      wholesalePrice: 3500,
      retailPrice: 4500,
      unit: "Mes",
      status: "disponible",
      description: "Incluye App de Clientes, Panel de Repartidores, Geofencing por polígono satelital y soporte técnico dedicado.",
      highlight: true
    },
    {
      id: "activacion-driver-licencia",
      code: "CON-002",
      category: "Concesiones Tecnológicas",
      name: "Activación Oficial Fruti Go Driver (0% Comisión)",
      presentation: "Registro y Verificación de Unidad",
      wholesalePrice: 0,
      retailPrice: 0,
      unit: "Conductor",
      status: "activo",
      description: "Registro 100% gratuito sin comisiones abusivas para taxistas y conductores en la ZMG."
    }
  ]
};
