import { LandingPageContent } from "../types";

export const DEFAULT_LANDING_PAGES: Record<string, LandingPageContent> = {
  taxis: {
    id: "taxis",
    path: "/taxis",
    url: "https://frutigo.com.mx/taxis",
    filename: "taxis.html",
    name: "1. Taxis ZMG (Tradicionales y Sitios)",
    icon: "🚖",
    themeColor: "#0D7A3F",

    title: "Registro de Taxis en Fruti Go Driver | 0% Comisión por 2 Meses en Guadalajara",
    metaDescription: "Integra tu taxi o sitio de taxis en la ZMG. 0% de comisión por 2 meses a partir de tu registro y después solo el 8% para mantenimiento de la plataforma vía recarga en tu billetera digital.",
    keywords: "registro de taxis Guadalajara, taxi Fruti Go Driver, taxis amarillos Guadalajara, sitio de taxis Zapopan, taxi comision baja, Fruti Go Driver taxi, transporte privado ZMG, ganar dinero con mi taxi Guadalajara, billetera conductor frutigo",

    topBarText: "REGISTRO DE TAXIS EN GUADALAJARA • 0% de comisión por 2 meses al registrarte y después solo 8% de mantenimiento",
    badgeText: "🚖 0% COMISIÓN X 2 MESES • LUEGO SOLO 8% • TAXIS ZMG",
    heroH1Prefix: "Registro de Taxis en",
    heroH1Highlight: "Fruti Go Driver",
    heroDesc: "Integra tu taxi regular o de sitio a la plataforma que respalda tu esfuerzo en Guadalajara, Zapopan, Tlaquepaque, Tonalá y Tlajomulco. Disfruta de 0% de comisión durante tus primeros 2 meses a partir de tu registro, y después solo el 8% para mantenimiento de la plataforma. Esquema transparente mediante recargas a tu billetera digital con transferencia desde tu celular o depósito manual, cobrando tus viajes 100% en efectivo directamente del pasajero.",

    benefit1: "0% de comisión por 2 meses: A partir de tu registro no pagas comisión alguna.",
    benefit2: "Después solo 8% de mantenimiento: Mucho más justo que el 25% o 35% de otras aplicaciones.",
    benefit3: "Billetera digital recargable: Abona saldo por transferencia desde tu banca móvil o depósito manual.",
    benefit4: "Cobro directo en efectivo: El dinero del viaje te lo paga el pasajero directo en tu mano al llegar.",

    cardTitle: "Registra tu Taxi",
    cardDesc: "Únete a la red de taxistas más justa de Guadalajara y recibe viajes directamente en tu celular.",
    cardStatNumber: "0% x 2m",
    cardStatText: "0% de comisión los primeros 2 meses. Después solo 8% para mantenimiento de la plataforma.",

    sectionTag: "Ventajas para Taxistas",
    sectionTitle: "¿Por qué afiliar tu taxi a Fruti Go Driver?",
    sectionSubtitle: "Un modelo transparente y accesible para el gremio taxista de la Zona Metropolitana de Guadalajara.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, deseo registrar mi taxi en Fruti Go Driver Guadalajara y aprovechar la promoción de 0% comisión por 2 meses",

    ctaBannerTitle: "¿Manejas un taxi en Guadalajara? Comienza a ganar más",
    ctaBannerDesc: "Súmate a Fruti Go Driver hoy. 0% de comisión durante 2 meses y después solo 8% de mantenimiento con recargas a tu billetera digital.",

    faq1Question: "¿Cómo funciona la comisión del 0% y el 8% posterior?",
    faq1Answer: "Al registrarte en Fruti Go Driver disfrutas de 0% de comisión durante tus primeros 2 meses completos. Transcurrido ese periodo, únicamente abonas un 8% de comisión destinado exclusivamente al mantenimiento técnico de la plataforma. Otras apps te quitan del 25% al 35%; aquí conservas casi la totalidad de tus ganancias.",
    faq2Question: "¿Cómo funciona la billetera digital y cómo se recarga?",
    faq2Answer: "El esquema opera mediante una billetera digital dentro de tu perfil de conductor en la app. Tú tienes el control de tu saldo y puedes abonar fácilmente mediante transferencia bancaria SPEI desde la banca de tu celular o mediante depósito manual en efectivo (OXXO, practicajas o ventanilla bancaria).",
    faq3Question: "¿Cómo y cuándo cobro el dinero de mis viajes?",
    faq3Answer: "Cobras el 100% del viaje directamente al pasajero en efectivo (o el método acordado con él) en cuanto finaliza el trayecto. El dinero va inmediato a tu bolsillo, sin retenciones semanales ni trámites bancarios engorrosos."
  },

  "ciudad-a-ciudad": {
    id: "ciudad-a-ciudad",
    path: "/ciudad-a-ciudad",
    url: "https://frutigo.com.mx/ciudad-a-ciudad",
    filename: "ciudad-a-ciudad.html",
    name: "2. Viajes Interurbanos (Ciudad a Ciudad)",
    icon: "🚗",
    themeColor: "#1E40AF",

    title: "Viajes Foráneos e Interurbanos | Fruti Go Driver Jalisco | 0% Comisión 2 Meses",
    metaDescription: "Viajes de Guadalajara a Chapala, Tequila, Puerto Vallarta y más. 0% de comisión por 2 meses y luego solo 8% de mantenimiento mediante recargas a tu billetera digital.",
    keywords: "viajes foráneos Guadalajara, viajes interurbanos Jalisco, chofer foráneo Guadalajara Chapala, taxi a Puerto Vallarta desde Guadalajara, conductor foráneo Fruti Go Driver, viajes por carretera Jalisco comisión baja, billetera digital conductor",

    topBarText: "VIAJES CIUDAD A CIUDAD • 0% de comisión por 2 meses desde tu registro y luego solo 8% de mantenimiento",
    badgeText: "🛣️ TRAYECTOS FORÁNEOS • 0% X 2 MESES • LUEGO SOLO 8%",
    heroH1Prefix: "Viajes Ciudad a Ciudad en",
    heroH1Highlight: "Fruti Go Driver",
    heroDesc: "Conduce en trayectos foráneos e interurbanos desde Guadalajara hacia los principales destinos de Jalisco y México. Aprovecha 0% de comisión durante 2 meses a partir de tu registro, y posteriormente solo el 8% para mantenimiento de la plataforma. Gestiona tus abonos en tu billetera digital con transferencia bancaria desde tu celular o depósito manual, y cobra directo en mano al pasajero.",

    benefit1: "0% de comisión por 2 meses: Arranca con ganancias netas completas en cada viaje de carretera.",
    benefit2: "Posteriormente solo 8%: Tarifa mínima transparente exclusivamente para sostener la app.",
    benefit3: "Billetera digital en tu app: Recargas cómodas por transferencia desde tu banca móvil o depósito manual.",
    benefit4: "Pacto y cobro directo: Acuerda tarifa, casetas y maletas antes de salir y recibe tu dinero en efectivo.",

    cardTitle: "Activa Viajes Foráneos",
    cardDesc: "Realiza viajes de larga distancia con ingresos superiores por trayecto terminado.",
    cardStatNumber: "0% x 2m",
    cardStatText: "0% comisión 2 meses. Después solo 8% de mantenimiento vía billetera digital.",

    sectionTag: "Rutas Rentables",
    sectionTitle: "Destinos más solicitados saliendo de Guadalajara",
    sectionSubtitle: "Atiende traslados ejecutivos, familiares y turísticos a los principales corredores carreteros.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, deseo activar la categoría de Viajes Ciudad a Ciudad en Fruti Go Driver con la promo de 0% comisión por 2 meses",

    ctaBannerTitle: "¿Tu auto está listo para carretera? Gana más en cada trayecto",
    ctaBannerDesc: "Regístrate en Fruti Go Driver. 0% de comisión los primeros 2 meses y después solo 8% de mantenimiento mediante recargas en tu billetera digital.",

    faq1Question: "¿Cómo aplica el 0% de comisión y el 8% posterior en foráneos?",
    faq1Answer: "Durante los primeros 2 meses posteriores a tu registro gozas de 0% de comisión. Cumplido este periodo de bienvenida, solo abonas el 8% por viaje para el mantenimiento y soporte técnico de la plataforma.",
    faq2Question: "¿Cómo se recarga la billetera digital para los viajes foráneos?",
    faq2Answer: "Dentro de tu perfil de conductor cuentas con tu billetera digital. Puedes recargar saldo en cualquier momento haciendo una transferencia bancaria (SPEI desde tu celular) o un depósito en efectivo manual en tiendas de conveniencia y bancos.",
    faq3Question: "¿Cómo se cobran los costos de casetas y combustible?",
    faq3Answer: "Tú negocias directamente con el usuario antes de partir si las casetas van incluidas en la tarifa total o se pagan por separado. El cobro lo realizas directamente en efectivo o transferencia acordada con el pasajero."
  },

  "fletes-y-carga": {
    id: "fletes-y-carga",
    path: "/fletes-y-carga",
    url: "https://frutigo.com.mx/fletes-y-carga",
    filename: "fletes-y-carga.html",
    name: "3. Transporte de Carga y Fletes",
    icon: "📦",
    themeColor: "#D97706",

    title: "Transporte de Carga y Fletes en Fruti Go Driver | 0% Comisión por 2 Meses",
    metaDescription: "Suma tu camioneta o camión a Fruti Go Driver en Guadalajara. 0% de comisión por 2 meses y luego solo 8% de mantenimiento con recargas a tu billetera digital.",
    keywords: "fletes Guadalajara camioneta, mudanzas ZMG Fruti Go Driver, transporte de carga Guadalajara, fletes pick up Zapopan, registro camiones de carga Jalisco, fletes baja comision, billetera digital fletero frutigo",

    topBarText: "FLETES Y MUDANZAS EN GUADALAJARA • 0% de comisión por 2 meses y después solo 8% de mantenimiento",
    badgeText: "📦 FLETES Y MUDANZAS • 0% X 2 MESES • LUEGO SOLO 8%",
    heroH1Prefix: "Transporte de Carga y Fletes en",
    heroH1Highlight: "Fruti Go Driver",
    heroDesc: "Suma tu camioneta pick-up, estaquitas, van o camión de carga en Guadalajara, Zapopan y toda la ZMG. Conecta con clientes para mudanzas y traslados comerciales disfrutando de 0% de comisión por 2 meses a partir de tu registro, y después solo el 8% de mantenimiento de la plataforma. Recarga tu billetera digital mediante transferencia desde tu celular o depósito manual y cobra tus fletes en efectivo.",

    benefit1: "0% de comisión por 2 meses: Todo el monto de tus fletes va íntegro a tu bolsillo desde tu registro.",
    benefit2: "Luego solo 8% de mantenimiento: Sin cuotas ocultas ni deducciones desproporcionadas sobre maniobras.",
    benefit3: "Recargas fáciles a tu billetera digital: Por transferencia móvil desde tu celular o depósito manual en efectivo.",
    benefit4: "Cobro inmediato en mano: El cliente te paga directamente en efectivo al entregar la carga.",

    cardTitle: "Registra tu Camioneta",
    cardDesc: "Activa tu vehículo de carga en la red de fletes y mudanzas de mayor crecimiento en la ZMG.",
    cardStatNumber: "0% x 2m",
    cardStatText: "0% de comisión los primeros 2 meses. Después solo 8% para mantenimiento de plataforma.",

    sectionTag: "Ventajas para Fleteros",
    sectionTitle: "Pon a trabajar tu camioneta con rentabilidad real",
    sectionSubtitle: "No dejes tu vehículo de carga estacionado. Consigue clientes directos todos los días.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, deseo registrar mi camioneta de carga en Fruti Go Driver con 0% comisión por 2 meses",

    ctaBannerTitle: "¿Tienes camioneta de carga? Hazla rendir al máximo",
    ctaBannerDesc: "Regístrate gratis en Fruti Go Driver. 0% de comisión durante 2 meses y después solo 8% de mantenimiento vía billetera digital.",

    faq1Question: "¿Cómo funciona el esquema de 0% y 8% en servicios de carga?",
    faq1Answer: "A partir de tu fecha de registro tienes 0% de comisión durante 2 meses completos. Al término de este lapso, únicamente abonas el 8% de comisión correspondiente al mantenimiento de la plataforma tecnológica.",
    faq2Question: "¿Cómo opera la billetera digital y cómo se abona saldo?",
    faq2Answer: "En tu perfil de chofer dispones de una billetera digital donde se refleja tu saldo de servicio. Puedes abonar saldo cómodamente realizando una transferencia desde la app bancaria de tu teléfono celular o haciendo un depósito manual en efectivo en tiendas o sucursales.",
    faq3Question: "¿Cómo cobro las maniobras pesadas y el servicio de flete?",
    faq3Answer: "Negocias el precio total (traslado y posibles maniobras de carga/descarga) con el cliente en la app antes de acudir. Al finalizar el servicio, el cliente te paga directamente en efectivo."
  },

  "taxi-pet": {
    id: "taxi-pet",
    path: "/taxi-pet",
    url: "https://frutigo.com.mx/taxi-pet",
    filename: "taxi-pet.html",
    name: "4. Chofer Pet Friendly (Taxi Pet)",
    icon: "🐾",
    themeColor: "#059669",

    title: "Chofer Pet Friendly en Fruti Go Driver | 0% Comisión por 2 Meses en Guadalajara",
    metaDescription: "Conduce para Taxi Pet en Fruti Go Driver. 0% de comisión por 2 meses y luego solo 8% de mantenimiento mediante recargas a tu billetera digital.",
    keywords: "taxi pet Guadalajara, chofer pet friendly ZMG, transporte mascotas Guadalajara, taxi perros gatos Guadalajara, conductor pet friendly Fruti Go Driver, traslado veterinario Zapopan, billetera digital conductor",

    topBarText: "CATEGORÍA TAXI PET • 0% de comisión por 2 meses desde tu registro y luego solo 8% de mantenimiento",
    badgeText: "🐾 TAXI PET • 0% COMISIÓN X 2 MESES • LUEGO SOLO 8%",
    heroH1Prefix: "Chofer Pet Friendly en",
    heroH1Highlight: "Fruti Go Driver",
    heroDesc: "Conduce para la categoría Taxi Pet en Fruti Go Driver en Guadalajara y la ZMG. Genera ingresos extra trasladando pasajeros con sus mascotas con tarifas especializadas superiores. Aprovecha 0% de comisión por 2 meses a partir de tu registro, y después solo el 8% para mantenimiento de la plataforma mediante recargas a tu billetera digital por transferencia desde tu celular o depósito manual.",

    benefit1: "0% de comisión por 2 meses: Comienza a ganar desde tu registro sin comisiones.",
    benefit2: "Luego solo 8% de mantenimiento: Una aportación mínima exclusiva para soporte de la app.",
    benefit3: "Recargas en billetera digital: Abona saldo por transferencia desde tu celular o depósito manual en efectivo.",
    benefit4: "Cobro directo y tarifas superiores: Pagos directos en efectivo y mayor valor por viaje especializado.",

    cardTitle: "Activa Taxi Pet en tu Auto",
    cardDesc: "Aprovecha la gran demanda de traslados a veterinarias, estéticas y paseos en Guadalajara.",
    cardStatNumber: "0% x 2m",
    cardStatText: "0% comisión los primeros 2 meses. Después solo 8% para mantenimiento de plataforma.",

    sectionTag: "Ventajas de la Categoría",
    sectionTitle: "¿Por qué conducir para Taxi Pet en Fruti Go Driver?",
    sectionSubtitle: "Un nicho de alta fidelidad, excelente trato y tarifas justas que reconocen tu servicio.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, deseo registrarme como chofer Pet Friendly en Fruti Go Driver con 0% comisión por 2 meses",

    ctaBannerTitle: "¿Amas a los animales y tienes auto? Gana más hoy",
    ctaBannerDesc: "Conviértete en chofer Pet Friendly en Fruti Go Driver. 0% de comisión por 2 meses y luego solo 8% de mantenimiento vía billetera digital.",

    faq1Question: "¿Cómo funciona la comisión en la categoría Taxi Pet?",
    faq1Answer: "Obtienes 0% de comisión durante los primeros 2 meses a partir de tu registro. Después de ese tiempo, solo se abona el 8% de comisión dedicado exclusivamente al mantenimiento y mejora de la plataforma.",
    faq2Question: "¿Cómo funciona el abono a la billetera digital?",
    faq2Answer: "En la sección de perfil de conductor encontrarás tu billetera digital. Para tener saldo activo, puedes hacer una transferencia electrónica SPEI desde tu celular o hacer un depósito manual en efectivo en tiendas o bancos autorizados.",
    faq3Question: "¿Cómo recibo el pago de los traslados Pet Friendly?",
    faq3Answer: "El usuario te paga directamente en efectivo al concluir el traslado, asegurando disponibilidad inmediata de tu dinero sin esperas bancarias."
  },

  "renta-de-plataforma": {
    id: "renta-de-plataforma",
    path: "/renta-de-plataforma",
    url: "https://frutigo.com.mx/renta-de-plataforma",
    filename: "renta-de-plataforma.html",
    name: "5. Renta de Plataforma (Concesión por Zona)",
    icon: "🏢",
    themeColor: "#0D7A3F",

    title: "Renta de Plataforma Fruti Go | Concesión y Despliegue por Zona - frutigo.com.mx",
    metaDescription: "Renta la plataforma tecnológica de Fruti Go para operar tu propio sistema de repartos y mandados en tu ciudad o zona geográfica con tu propio panel de administración.",
    keywords: "renta de plataforma de reparto, franquicia delivery México, software para mandados y envios, concesion tecnologica reparto, app de entregas marca blanca, panel de control repartidores zona, rentar app estilo uber eats rappi",

    topBarText: "CONCESIÓN TECNOLÓGICA FRUTI GO • Opera tu propio sistema de repartos y mandados en tu ciudad o municipio",
    badgeText: "🏢 CONCESIÓN TECNOLÓGICA • EXCLUSIVIDAD POR ZONA GEOGRÁFICA",
    heroH1Prefix: "Renta la Tecnología de",
    heroH1Highlight: "Fruti Go para tu Ciudad",
    heroDesc: "Inicia y opera tu propia empresa tecnológica de entregas, fletes y servicios bajo demanda en tu municipio o zona geográfica. Recibe tu propio panel administrativo independiente, control de tarifas, gestión de repartidores en tiempo real y asesoría técnica continua.",

    benefit1: "Delimitación por geocercas: Control total del polígono o municipio exclusivo asignado.",
    benefit2: "Panel de administración independiente: Monitorea pedidos, repartidores y comisiones en tiempo real.",
    benefit3: "Despliegue rápido llave en mano: Tu plataforma operando en pocos días con soporte técnico.",
    benefit4: "Ingresos directos: Administra tus propias tarifas, cobros a comercios y billeteras de choferes.",

    cardTitle: "Concesión de Plataforma",
    cardDesc: "Lleva la infraestructura digital de Fruti Go a tu región sin invertir meses en desarrollo de software.",
    cardStatNumber: "100%",
    cardStatText: "Control operativo independiente en tu ciudad con respaldo de servidores y tecnología.",

    sectionTag: "Modelo de Negocio",
    sectionTitle: "¿Por qué rentar la infraestructura de Fruti Go?",
    sectionSubtitle: "Una solución probada, escalable y con herramientas integrales para operadores locales.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, me interesa solicitar informes para rentar la plataforma Fruti Go en mi ciudad o zona geográfica",

    ctaBannerTitle: "¿Listo para operar tu propia plataforma en tu ciudad?",
    ctaBannerDesc: "Completa el formulario de solicitud de renta para evaluar la disponibilidad de tu municipio o zona geográfica.",

    faq1Question: "¿En qué consiste la renta de la plataforma?",
    faq1Answer: "Te otorgamos acceso completo como administrador operativo de Fruti Go para tu zona geográfica o municipio, permitiéndote registrar comercios locales, choferes y clientes bajo tus propias reglas y tarifas.",
    faq2Question: "¿Cómo se delimita la zona de cobertura?",
    faq2Answer: "Mediante geocercas digitales configuradas en el mapa satelital. Cada pedido o solicitud originada en tu perímetro asignado ingresa automáticamente a tu panel de administración.",
    faq3Question: "¿Qué soporte técnico y actualizaciones recibo?",
    faq3Answer: "Fruti Go se encarga del mantenimiento de servidores, seguridad en la nube, actualizaciones de apps y resolución de incidencias para que tú te concentres exclusivamente en la operación comercial y logística de tu zona."
  },

  "listaprecios": {
    id: "listaprecios",
    path: "/listaprecios",
    url: "https://frutigo.com.mx/listaprecios",
    filename: "listaprecios.html",
    name: "6. Lista de Precios Oficial (PDF y Web)",
    icon: "📋",
    themeColor: "#0D7A3F",

    title: "Lista Oficial de Precios y Tarifas | Fruti Go Zapopan y Guadalajara",
    metaDescription: "Lista oficial y actualizada de precios al mayoreo de frutas y verduras frescas en Guadalajara y Zapopan, tarifas de transporte y fletes Fruti Go Driver 0% comisión. Descarga en PDF oficial.",
    keywords: "lista de precios frutas y verduras guadalajara, precios mercado de abastos zapopan, lista de precios mayoreo frutigo, tarifas fletes guadalajara, fletes ligeros zapopan, taxi pet tarifa guadalajara, transporte sin comision jalisco, descargar lista de precios pdf",

    topBarText: "LISTA OFICIAL DE PRECIOS VIGENTES • Consulta en vivo y descarga en PDF con formato oficial",
    badgeText: "📋 EDICIÓN VIGENTE 2026 • ACTUALIZACIÓN DIARIA",
    heroH1Prefix: "Lista Oficial de Precios y Tarifas",
    heroH1Highlight: "Fruti Go Zapopan y GDL",
    heroDesc: "Consulta los precios vigentes al mayoreo para restaurantes, fruterías, hoteles y comedores industriales, así como las tarifas oficiales de transporte, fletes y servicios de la plataforma Fruti Go Driver.",

    benefit1: "Precios directos de Mercado de Abastos con calidad exportación.",
    benefit2: "Descarga instantánea en PDF oficial para imprimir o compartir.",
    benefit3: "Tarifas de transporte sin comisiones ocultas (0% comisión).",
    benefit4: "Facturación electrónica CFDI 4.0 para personas físicas y morales.",

    cardTitle: "Catálogo Mayorista y Logística",
    cardDesc: "Precios transparentes y actualizados en tiempo real para cotizaciones rápidas.",
    cardStatNumber: "100%",
    cardStatText: "Precios transparentes en moneda nacional con opción de descarga en PDF.",

    sectionTag: "Transparencia Comercial",
    sectionTitle: "¿Por qué consultar la lista oficial Fruti Go?",
    sectionSubtitle: "La mejor relación calidad-precio y certeza operativa en la Zona Metropolitana de Guadalajara.",

    whatsappPhone: "+523317093598",
    whatsappPretext: "Hola, me interesa hacer un pedido con base en la lista oficial de precios Fruti Go",

    ctaBannerTitle: "¿Deseas descargar la lista completa en PDF?",
    ctaBannerDesc: "Haz clic en el botón de descarga en la página para obtener el documento oficial con sellos, códigos y condiciones de entrega.",

    faq1Question: "¿Con qué frecuencia se actualizan los precios?",
    faq1Answer: "Los precios de frutas y verduras al mayoreo se ajustan conforme a las condiciones diarias del Mercado de Abastos y cosechas de temporada, garantizando siempre el precio más competitivo.",
    faq2Question: "¿Cómo descargo la lista en formato PDF?",
    faq2Answer: "Directamente desde frutigo.com.mx/listaprecios tocando el botón 'Descargar PDF'. El archivo se genera en alta resolución listo para imprimir o enviar por WhatsApp.",
    faq3Question: "¿Cuentan con facturación electrónica CFDI 4.0?",
    faq3Answer: "Sí, todos los pedidos al mayoreo y servicios de fletes o logística pueden facturarse con requisitos fiscales del SAT al momento de concretar la orden."
  }
};

