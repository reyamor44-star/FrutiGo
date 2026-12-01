import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Download, 
  Search, 
  Phone, 
  MessageCircle, 
  CheckCircle2, 
  ArrowLeft, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  Receipt, 
  MapPin, 
  Calendar,
  Share2,
  ExternalLink,
  ChevronRight
} from "lucide-react";
import { DEFAULT_PRICE_LIST, PriceListConfig, PriceListItem } from "../data/defaultPriceList";
import { downloadPriceListPdf } from "../utils/priceListPdfGenerator";
import { FrutiGoLogo } from "./FrutiGoLogo";

interface PriceListPublicViewProps {
  onNavigateHome?: () => void;
  onNavigateStore?: () => void;
  onNavigateAdmin?: () => void;
}

export const PriceListPublicView: React.FC<PriceListPublicViewProps> = ({
  onNavigateHome,
  onNavigateStore,
  onNavigateAdmin
}) => {
  const [config, setConfig] = useState<PriceListConfig>(() => {
    try {
      const saved = localStorage.getItem("fg_price_list_config");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_PRICE_LIST;
  });

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("TODAS");
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedShare, setCopiedShare] = useState(false);

  // Load latest price list from API if available
  useEffect(() => {
    const fetchLiveConfig = async () => {
      try {
        const res = await fetch("/api/price-list");
        if (res.ok) {
          const data = await res.json();
          if (data && data.items && Array.isArray(data.items)) {
            setConfig(data);
            localStorage.setItem("fg_price_list_config", JSON.stringify(data));
          }
        }
      } catch (e) {
        // Fallback to static or cached
      }
    };
    fetchLiveConfig();
  }, []);

  const handleDownloadPdf = async () => {
    try {
      setDownloadingPdf(true);
      await downloadPriceListPdf(config, `Lista_de_Precios_FrutiGo_${config.lastUpdated || "2026"}.pdf`);
      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3500);
    } catch (err) {
      console.error("Error generating PDF:", err);
      alert("Ocurrió un detalle al descargar el PDF. Por favor intenta de nuevo.");
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleShare = () => {
    const url = "https://frutigo.com.mx/listaprecios";
    if (navigator.share) {
      navigator.share({
        title: config.title,
        text: "Consulta la lista oficial de precios y tarifas de Fruti Go en Zapopan y Guadalajara:",
        url
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(url).then(() => {
        setCopiedShare(true);
        setTimeout(() => setCopiedShare(false), 2500);
      });
    }
  };

  const categories = Array.from(new Set(config.items.map((i) => i.category || "General")));

  const filteredItems = config.items.filter((item) => {
    const matchCat = selectedCategory === "TODAS" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchSearch = !q ||
      item.name.toLowerCase().includes(q) ||
      (item.code && item.code.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q)) ||
      (item.presentation && item.presentation.toLowerCase().includes(q));
    return matchCat && matchSearch;
  });

  return (
    <div className="min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-amber-400 selection:text-slate-950">
      {/* Top Notification / SEO Badge */}
      <div className="bg-gradient-to-r from-emerald-950 via-emerald-900 to-slate-950 border-b border-emerald-800/40 py-2 px-4 text-center text-xs text-emerald-200">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
            <span>Precios vigentes para Zapopan, Guadalajara y toda la ZMG • Entrega a domicilio y negocios</span>
          </div>
          <div className="hidden sm:flex items-center gap-4 text-xs font-semibold">
            <a href="tel:3317093598" className="hover:text-white transition-colors flex items-center gap-1">
              <Phone className="w-3.5 h-3.5 text-amber-400" /> (33) 1709-3598
            </a>
            <span className="text-emerald-700">|</span>
            <span className="text-amber-400">Facturación CFDI 4.0</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="sticky top-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <a 
              href="/"
              onClick={(e) => {
                if (onNavigateHome) {
                  e.preventDefault();
                  onNavigateHome();
                }
              }}
              className="flex items-center gap-2.5 group"
            >
              <FrutiGoLogo className="w-10 h-10 shadow-lg shadow-emerald-500/20 group-hover:scale-105 transition-transform" />
              <div>
                <span className="text-xl font-black italic tracking-tight text-white block leading-none">
                  FRUTI <span className="text-amber-400">GO</span>
                </span>
                <span className="text-[10px] tracking-wider uppercase text-emerald-400 font-semibold">
                  Precios & Tarifas Oficiales
                </span>
              </div>
            </a>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              onClick={handleShare}
              className="p-2 sm:px-3 sm:py-2 rounded-xl text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors flex items-center gap-1.5"
              title="Compartir lista de precios"
            >
              <Share2 className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{copiedShare ? "¡Enlace Copiado!" : "Compartir"}</span>
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-extrabold text-xs sm:text-sm shadow-lg transition-all ${
                downloadSuccess
                  ? "bg-green-500 text-white"
                  : "bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-amber-500/20"
              }`}
            >
              <Download className="w-4 h-4" />
              <span>
                {downloadingPdf
                  ? "Generando PDF..."
                  : downloadSuccess
                  ? "¡PDF Descargado!"
                  : "Descargar PDF"}
              </span>
            </button>

            <a
              href="https://wa.me/523317093598?text=Hola%20Fruti%20Go,%20estoy%20viendo%20la%20lista%20de%20precios%20oficial%20y%20me%20gustar%C3%ADa%20hacer%20un%20pedido%20o%20cotizaci%C3%B3n"
              target="_blank"
              rel="noopener noreferrer"
              className="hidden md:flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg shadow-emerald-600/20 transition-all"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Pedir por WhatsApp</span>
            </a>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-12 px-4 sm:px-6 bg-gradient-to-b from-slate-900 via-slate-900/90 to-slate-950 border-b border-slate-800 overflow-hidden">
        {/* Background decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-64 bg-emerald-600/10 blur-3xl pointer-events-none rounded-full"></div>
        <div className="absolute top-1/3 right-10 w-64 h-64 bg-amber-500/10 blur-3xl pointer-events-none rounded-full"></div>

        <div className="max-w-5xl mx-auto text-center relative z-10 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-950/80 border border-emerald-500/30 text-emerald-300 text-xs font-bold tracking-wide">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            {config.edition || "Edición Oficial 2026 — Actualizada al Día"}
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
            {config.title || "Lista Oficial de Precios y Tarifas"}
          </h1>

          <p className="text-slate-300 text-sm sm:text-base max-w-3xl mx-auto leading-relaxed">
            {config.subtitle || "Abastecimiento de frutas y verduras al mayoreo directamente del Mercado de Abastos y servicios de transporte Fruti Go Driver con 0% de comisión."}
          </p>

          {/* Quick value badges */}
          <div className="flex flex-wrap items-center justify-center gap-3 pt-2 text-xs">
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-300">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Garantía de Frescura</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-300">
              <Truck className="w-4 h-4 text-amber-400" />
              <span>Reparto Diario ZMG</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-300">
              <Receipt className="w-4 h-4 text-emerald-400" />
              <span>Factura SAT CFDI 4.0</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800/80 border border-slate-700/80 text-slate-300">
              <MapPin className="w-4 h-4 text-amber-400" />
              <span>Zapopan & Guadalajara</span>
            </div>
          </div>

          {/* Action CTA Box */}
          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-black text-sm bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 shadow-xl shadow-amber-500/20 transition-all cursor-pointer"
            >
              <Download className="w-4 h-4" />
              <span>{downloadingPdf ? "Generando documento..." : "Descargar Lista Completa en PDF"}</span>
            </button>

            <a
              href="https://wa.me/523317093598?text=Hola%20Fruti%20Go,%20quiero%20cotizar%20un%20pedido%20con%20base%20en%20su%20lista%20de%20precios"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-bold text-sm bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/20 transition-all cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 fill-current" />
              <span>Hacer Pedido por WhatsApp</span>
            </a>
          </div>
        </div>
      </section>

      {/* Main Content Area: Search, Filters & Pricing Cards */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Filters and search box */}
        <div className="bg-slate-800/60 border border-slate-700/80 rounded-2xl p-4 sm:p-5 backdrop-blur-sm space-y-4">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por producto, verdura, flete, clave o servicio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 text-sm bg-slate-900 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery("")}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white text-xs font-bold"
                >
                  ✕
                </button>
              )}
            </div>

            {/* Results counter & direct download */}
            <div className="flex items-center justify-between md:justify-end gap-3 text-xs text-slate-400">
              <span>{filteredItems.length} ítems disponibles</span>
              <button
                onClick={handleDownloadPdf}
                className="flex items-center gap-1.5 text-amber-400 hover:text-amber-300 font-semibold"
              >
                <Download className="w-3.5 h-3.5" /> Descargar PDF
              </button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-thin">
            <button
              onClick={() => setSelectedCategory("TODAS")}
              className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedCategory === "TODAS"
                  ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                  : "bg-slate-900/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
              }`}
            >
              Todas las Categorías ({config.items.length})
            </button>
            {categories.map((cat) => {
              const count = config.items.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white shadow-md shadow-emerald-600/30"
                      : "bg-slate-900/80 text-slate-300 hover:bg-slate-700/80 border border-slate-700/60"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredItems.length === 0 ? (
            <div className="col-span-full py-16 text-center space-y-3">
              <FileText className="w-12 h-12 text-slate-600 mx-auto" />
              <p className="text-slate-400 text-sm">No encontramos productos ni tarifas para tu búsqueda.</p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("TODAS");
                }}
                className="px-4 py-2 rounded-lg text-xs font-bold bg-slate-800 text-slate-200 hover:bg-slate-700"
              >
                Ver todos los productos
              </button>
            </div>
          ) : (
            filteredItems.map((item) => (
              <div
                key={item.id}
                className="bg-slate-800/70 border border-slate-700/80 hover:border-emerald-500/50 rounded-2xl p-5 shadow-lg flex flex-col justify-between transition-all group"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-slate-900 text-slate-400">
                      {item.code || "FRUTIGO"}
                    </span>
                    <div className="flex items-center gap-1.5">
                      {item.highlight && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                          ★ Destacado
                        </span>
                      )}
                      <span
                        className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                          item.status === "disponible" || item.status === "activo"
                            ? "bg-emerald-500/20 text-emerald-300"
                            : item.status === "temporada"
                            ? "bg-amber-500/20 text-amber-300"
                            : "bg-blue-500/20 text-blue-300"
                        }`}
                      >
                        {item.status === "disponible"
                          ? "Disponible"
                          : item.status === "activo"
                          ? "Activo"
                          : item.status === "temporada"
                          ? "Temporada"
                          : "Bajo Pedido"}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h3 className="font-extrabold text-base text-white group-hover:text-amber-400 transition-colors">
                      {item.name}
                    </h3>
                    <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                      {item.description || `Suministro de ${item.name} con entrega directa.`}
                    </p>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-slate-700/60 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <div>
                      <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                        Presentación / Unidad
                      </span>
                      <span className="text-xs font-semibold text-slate-200">
                        {item.presentation || item.unit}
                      </span>
                    </div>

                    <div className="text-right">
                      <span className="text-[10px] uppercase tracking-wider text-emerald-400 font-bold block">
                        Precio Mayoreo / Tarifa
                      </span>
                      <span className="text-xl font-black text-emerald-400">
                        {item.wholesalePrice > 0 ? (
                          `$${item.wholesalePrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })} MXN`
                        ) : (
                          <span className="text-base text-emerald-300">0% Comisión</span>
                        )}
                      </span>
                      {item.retailPrice !== undefined && item.retailPrice > 0 && (
                        <div className="text-[10px] text-slate-400">
                          Menudeo: ${item.retailPrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* WhatsApp Order Button for this item */}
                  <a
                    href={`https://wa.me/523317093598?text=Hola%20Fruti%20Go,%20me%20interesa%20pedir:%20${encodeURIComponent(item.name)}%20(${encodeURIComponent(item.presentation || item.unit)})`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-700/60 hover:bg-emerald-600 text-slate-200 hover:text-white font-bold text-xs transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5 text-emerald-400 group-hover:text-white" />
                    <span>Cotizar / Pedir este ítem</span>
                  </a>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Commercial Conditions & FAQs */}
        <div className="bg-slate-800/80 border border-slate-700 rounded-2xl p-6 sm:p-8 space-y-6">
          <div className="border-b border-slate-700 pb-4">
            <h2 className="text-xl font-black text-white flex items-center gap-2">
              <Receipt className="w-5 h-5 text-amber-400" />
              Condiciones Comerciales, Entregas y Pagos
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Políticas de suministro para negocios, restaurantes, comedores industriales y transporte.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-300 leading-relaxed">
            <div className="space-y-2">
              <h4 className="font-bold text-emerald-400 uppercase tracking-wide">
                1. Horarios y Rutas de Entrega
              </h4>
              <p>
                Rutas matutinas de 6:00 AM a 1:00 PM y vespertinas bajo programación en Zapopan, Guadalajara, Tlaquepaque, Tonalá y Tlajomulco de Zúñiga.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-emerald-400 uppercase tracking-wide">
                2. Métodos de Pago
              </h4>
              <p>
                Aceptamos efectivo contra entrega, transferencia SPEI bancaria al momento y tarjetas bancarias mediante terminal o pasarela digital.
              </p>
            </div>

            <div className="space-y-2">
              <h4 className="font-bold text-emerald-400 uppercase tracking-wide">
                3. Facturación CFDI 4.0
              </h4>
              <p>
                Todos nuestros precios pueden ser facturados conforme a los requisitos fiscales del SAT. Solicita tu factura al confirmar tu pedido.
              </p>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-slate-900 border border-slate-700/80 text-xs text-slate-300 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-amber-400 shrink-0" />
              <div>
                <span className="font-bold text-white block">Matriz de Operaciones Fruti Go:</span>
                <span>San Rafael 2790, Col. El Campanario, Zapopan / Guadalajara, Jalisco. C.P. 45234</span>
              </div>
            </div>

            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="shrink-0 flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-xs bg-amber-400 hover:bg-amber-300 text-slate-950 transition-all"
            >
              <Download className="w-4 h-4" />
              <span>{downloadingPdf ? "Generando..." : "Descargar PDF"}</span>
            </button>
          </div>
        </div>

        {/* Links to Other Fruti Go Sections */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <a
            href="/tienda"
            className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
          >
            <div>
              <span className="font-bold text-sm text-white block group-hover:text-amber-400 transition-colors">
                Tienda Online & Menudeo
              </span>
              <span className="text-xs text-slate-400">Ver catálogo interactivo</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
          </a>

          <a
            href="/renta-de-plataforma"
            className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
          >
            <div>
              <span className="font-bold text-sm text-white block group-hover:text-amber-400 transition-colors">
                Renta de Plataforma
              </span>
              <span className="text-xs text-slate-400">Concesión por zona geográfica</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
          </a>

          <a
            href="/proveedor"
            className="p-4 rounded-xl bg-slate-800/50 hover:bg-slate-800 border border-slate-700/60 transition-colors flex items-center justify-between group"
          >
            <div>
              <span className="font-bold text-sm text-white block group-hover:text-amber-400 transition-colors">
                Proveedor al Mayoreo
              </span>
              <span className="text-xs text-slate-400">Restaurantes y hoteles</span>
            </div>
            <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
          </a>
        </div>
      </main>

      {/* Floating Sticky Mobile Download Bar */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-slate-800 p-3 flex items-center gap-2">
        <button
          onClick={handleDownloadPdf}
          disabled={downloadingPdf}
          className="flex-1 flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-black text-xs bg-amber-400 text-slate-950 shadow-md"
        >
          <Download className="w-4 h-4" />
          <span>{downloadingPdf ? "Generando..." : "Descargar Lista en PDF"}</span>
        </button>

        <a
          href="https://wa.me/523317093598?text=Hola%20Fruti%20Go,%20quiero%20hacer%20un%20pedido%20de%20su%20lista%20de%20precios"
          target="_blank"
          rel="noopener noreferrer"
          className="p-3 rounded-xl bg-emerald-600 text-white"
          title="Pedir por WhatsApp"
        >
          <MessageCircle className="w-5 h-5 fill-current" />
        </a>
      </div>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 px-4 text-center text-xs text-slate-500 space-y-2 mb-16 md:mb-0">
        <p>© 2026 FrutiGo Technologies & FrutiGo Logistics. Todos los derechos reservados.</p>
        <p>Dirección oficial indexable: <a href="https://frutigo.com.mx/listaprecios" className="text-amber-400 underline">frutigo.com.mx/listaprecios</a></p>
      </footer>
    </div>
  );
};
