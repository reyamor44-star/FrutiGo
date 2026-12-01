import React, { useState, useEffect } from "react";
import { 
  FileText, 
  Download, 
  Plus, 
  Trash2, 
  Edit3, 
  Save, 
  ExternalLink, 
  Copy, 
  Check, 
  RotateCcw, 
  Search, 
  CheckCircle2, 
  AlertCircle,
  Tag,
  DollarSign,
  Package,
  Layers,
  Sparkles,
  Phone,
  Calendar,
  Info
} from "lucide-react";
import { DEFAULT_PRICE_LIST, PriceListConfig, PriceListItem } from "../data/defaultPriceList";
import { downloadPriceListPdf } from "../utils/priceListPdfGenerator";

interface AdminPriceListProps {
  adminPassword?: string;
  onSavedNotify?: (msg: string) => void;
}

export const AdminPriceList: React.FC<AdminPriceListProps> = ({
  adminPassword = "1234",
  onSavedNotify
}) => {
  const [config, setConfig] = useState<PriceListConfig>(() => {
    // Try localStorage first
    try {
      const saved = localStorage.getItem("fg_price_list_config");
      if (saved) return JSON.parse(saved);
    } catch (e) {}
    return DEFAULT_PRICE_LIST;
  });

  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);
  const [downloadingPdf, setDownloadingPdf] = useState(false);
  
  // Filtering & search
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("TODAS");

  // Edit / Add modal
  const [editingItem, setEditingItem] = useState<PriceListItem | null>(null);
  const [isNewItem, setIsNewItem] = useState(false);
  const [showItemModal, setShowItemModal] = useState(false);

  // Fetch from server on mount
  useEffect(() => {
    const fetchServerConfig = async () => {
      try {
        setLoading(true);
        const res = await fetch("/api/price-list");
        if (res.ok) {
          const data = await res.json();
          if (data && data.items && Array.isArray(data.items)) {
            setConfig(data);
            localStorage.setItem("fg_price_list_config", JSON.stringify(data));
          }
        }
      } catch (err) {
        console.warn("Could not fetch remote price-list, using cached/default:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchServerConfig();
  }, []);

  const handleSaveAll = async () => {
    setSaving(true);
    setSaveSuccess(false);
    try {
      // 1. Save in localStorage
      localStorage.setItem("fg_price_list_config", JSON.stringify(config));

      // 2. Save on server
      const res = await fetch("/api/admin/price-list", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          password: adminPassword,
          priceList: {
            ...config,
            lastUpdated: new Date().toISOString().split("T")[0]
          }
        })
      });

      if (!res.ok) {
        const errorData = await res.json().catch(() => ({}));
        throw new Error(errorData.error || "Error al guardar en el servidor");
      }

      setSaveSuccess(true);
      if (onSavedNotify) {
        onSavedNotify("Lista de precios actualizada y sincronizada en frutigo.com.mx/listaprecios");
      }
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err: any) {
      console.error("Save price list error:", err);
      alert(err.message || "Error al guardar los cambios en la lista de precios");
    } finally {
      setSaving(false);
    }
  };

  const handleDownloadPdf = async () => {
    try {
      setDownloadingPdf(true);
      await downloadPriceListPdf(config, `Lista_de_Precios_FrutiGo_${new Date().toISOString().split("T")[0]}.pdf`);
    } catch (err) {
      console.error("PDF generation error:", err);
      alert("Hubo un detalle al generar el PDF. Verifica los datos.");
    } finally {
      setDownloadingPdf(false);
    }
  };

  const handleCopyLink = () => {
    const url = "https://frutigo.com.mx/listaprecios";
    navigator.clipboard.writeText(url).then(() => {
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    });
  };

  const handleResetDefaults = () => {
    if (window.confirm("¿Seguro que deseas restablecer la lista de precios a los valores iniciales predeterminados?")) {
      setConfig(DEFAULT_PRICE_LIST);
      localStorage.setItem("fg_price_list_config", JSON.stringify(DEFAULT_PRICE_LIST));
    }
  };

  const openAddItemModal = () => {
    const newItem: PriceListItem = {
      id: "item-" + Date.now(),
      code: "FG-" + String(config.items.length + 1).padStart(3, "0"),
      category: selectedCategory !== "TODAS" ? selectedCategory : "Frutas al Mayoreo",
      name: "",
      presentation: "Caja 20 Kg",
      wholesalePrice: 0,
      retailPrice: 0,
      unit: "Caja",
      status: "disponible",
      description: "",
      highlight: false
    };
    setEditingItem(newItem);
    setIsNewItem(true);
    setShowItemModal(true);
  };

  const openEditItemModal = (item: PriceListItem) => {
    setEditingItem({ ...item });
    setIsNewItem(false);
    setShowItemModal(true);
  };

  const saveItemModal = () => {
    if (!editingItem || !editingItem.name.trim()) {
      alert("Por favor ingresa al menos el nombre del producto o servicio.");
      return;
    }

    if (isNewItem) {
      setConfig((prev) => ({
        ...prev,
        items: [...prev.items, editingItem]
      }));
    } else {
      setConfig((prev) => ({
        ...prev,
        items: prev.items.map((it) => (it.id === editingItem.id ? editingItem : it))
      }));
    }
    setShowItemModal(false);
    setEditingItem(null);
  };

  const handleDeleteItem = (id: string, name: string) => {
    if (window.confirm(`¿Estás seguro de eliminar "${name}" de la lista de precios?`)) {
      setConfig((prev) => ({
        ...prev,
        items: prev.items.filter((it) => it.id !== id)
      }));
    }
  };

  const handleDuplicateItem = (item: PriceListItem) => {
    const duplicated: PriceListItem = {
      ...item,
      id: "item-" + Date.now(),
      code: item.code ? `${item.code}-C` : undefined,
      name: `${item.name} (Copia)`
    };
    setConfig((prev) => ({
      ...prev,
      items: [...prev.items, duplicated]
    }));
  };

  // Categories list
  const categoriesList = Array.from(new Set(config.items.map((i) => i.category || "General")));

  // Filtered items
  const filteredItems = config.items.filter((item) => {
    const matchesCategory = selectedCategory === "TODAS" || item.category === selectedCategory;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch = !q || 
      item.name.toLowerCase().includes(q) || 
      (item.code && item.code.toLowerCase().includes(q)) ||
      (item.description && item.description.toLowerCase().includes(q)) ||
      (item.presentation && item.presentation.toLowerCase().includes(q));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner & Quick Actions */}
      <div className="bg-gradient-to-r from-emerald-800 via-emerald-700 to-teal-800 text-white rounded-2xl p-6 shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-12 -translate-y-8 opacity-10 pointer-events-none">
          <FileText className="w-80 h-80" />
        </div>

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-400/30 text-emerald-200 text-xs font-semibold uppercase tracking-wider mb-2">
              <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
              Dirección Pública Indexable: frutigo.com.mx/listaprecios
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Control Oficial de Lista de Precios
            </h2>
            <p className="text-emerald-100 text-sm max-w-2xl mt-1">
              Modifica los precios de mayoreo, fletes y servicios aquí. Los cambios se sincronizan en vivo en la página web pública y se reflejan automáticamente en el PDF que descargan tus clientes.
            </p>
          </div>

          {/* Action buttons */}
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={handleSaveAll}
              disabled={saving}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all ${
                saveSuccess
                  ? "bg-green-500 text-white"
                  : "bg-amber-400 hover:bg-amber-300 text-slate-900"
              }`}
            >
              {saving ? (
                <>Guardando cambios...</>
              ) : saveSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4" /> ¡Guardado con Éxito!
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" /> Guardar Todo
                </>
              )}
            </button>

            <button
              onClick={handleDownloadPdf}
              disabled={downloadingPdf}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all"
            >
              <Download className="w-4 h-4 text-emerald-300" />
              {downloadingPdf ? "Generando PDF..." : "Descargar PDF"}
            </button>

            <a
              href="/listaprecios"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm bg-white/10 hover:bg-white/20 text-white border border-white/20 backdrop-blur-sm transition-all"
            >
              <ExternalLink className="w-4 h-4 text-amber-300" />
              Ver Página Pública
            </a>

            <button
              onClick={handleCopyLink}
              className="flex items-center gap-1.5 px-3 py-2.5 rounded-xl font-medium text-xs bg-emerald-900/60 hover:bg-emerald-900 text-emerald-200 border border-emerald-600/40 transition-all"
              title="Copiar enlace público"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-green-300" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedLink ? "Copiado" : "Copiar Enlace"}
            </button>
          </div>
        </div>
      </div>

      {/* General Settings / Headers Card */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
        <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Info className="w-5 h-5 text-emerald-600" />
            <h3 className="font-bold text-slate-800 text-base">
              Encabezado y Datos de la Lista (Aparecen en Web y en el PDF)
            </h3>
          </div>
          <button
            onClick={handleResetDefaults}
            className="flex items-center gap-1 text-xs text-slate-400 hover:text-red-500 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" /> Restablecer a valores por defecto
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Título Principal
            </label>
            <input
              type="text"
              value={config.title}
              onChange={(e) => setConfig({ ...config, title: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Edición / Fecha Vigente
            </label>
            <input
              type="text"
              value={config.edition}
              onChange={(e) => setConfig({ ...config, edition: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Teléfono / WhatsApp de Pedidos
            </label>
            <input
              type="text"
              value={config.phone}
              onChange={(e) => setConfig({ ...config, phone: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-2">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Subtítulo Descriptivo
            </label>
            <input
              type="text"
              value={config.subtitle}
              onChange={(e) => setConfig({ ...config, subtitle: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Validez de Precios
            </label>
            <input
              type="text"
              value={config.validUntil}
              onChange={(e) => setConfig({ ...config, validUntil: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>

          <div className="md:col-span-3">
            <label className="block text-xs font-semibold text-slate-600 mb-1">
              Condiciones Comerciales, Entregas y Pagos (Pie del PDF y Web)
            </label>
            <textarea
              rows={2}
              value={config.commercialNotes}
              onChange={(e) => setConfig({ ...config, commercialNotes: e.target.value })}
              className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Items Management Section */}
      <div className="bg-white rounded-2xl border border-slate-200 p-6 shadow-sm space-y-4">
        {/* Filter bar & Add button */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setSelectedCategory("TODAS")}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                selectedCategory === "TODAS"
                  ? "bg-emerald-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              Todas ({config.items.length})
            </button>
            {categoriesList.map((cat) => {
              const count = config.items.filter((i) => i.category === cat).length;
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    selectedCategory === cat
                      ? "bg-emerald-600 text-white shadow-sm"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  {cat} ({count})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2">
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Buscar por producto, clave o precio..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-9 pr-3 py-1.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
              />
            </div>

            <button
              onClick={openAddItemModal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm transition-all whitespace-nowrap"
            >
              <Plus className="w-4 h-4" /> Agregar Ítem / Tarifa
            </button>
          </div>
        </div>

        {/* Table of items */}
        <div className="border border-slate-200 rounded-xl overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-600">
            <thead className="bg-slate-50 text-slate-700 uppercase font-semibold border-b border-slate-200 text-[10px] tracking-wider">
              <tr>
                <th className="px-3 py-2.5">Clave</th>
                <th className="px-3 py-2.5">Producto / Servicio</th>
                <th className="px-3 py-2.5">Categoría</th>
                <th className="px-3 py-2.5">Presentación</th>
                <th className="px-3 py-2.5 text-right">Precio Mayoreo</th>
                <th className="px-3 py-2.5 text-right">Menudeo / Base</th>
                <th className="px-3 py-2.5 text-center">Estatus</th>
                <th className="px-3 py-2.5 text-center">Acciones</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredItems.length === 0 ? (
                <tr>
                  <td colSpan={8} className="text-center py-8 text-slate-400">
                    No se encontraron productos o servicios que coincidan con la búsqueda.
                  </td>
                </tr>
              ) : (
                filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-3 py-2.5 font-mono text-slate-400 font-semibold">
                      {item.code || "—"}
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="font-bold text-slate-900 flex items-center gap-1.5">
                        {item.name}
                        {item.highlight && (
                          <span className="px-1.5 py-0.5 rounded text-[9px] bg-amber-100 text-amber-800 font-semibold">
                            Destacado
                          </span>
                        )}
                      </div>
                      {item.description && (
                        <div className="text-[11px] text-slate-500 line-clamp-1">
                          {item.description}
                        </div>
                      )}
                    </td>
                    <td className="px-3 py-2.5">
                      <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-slate-100 text-slate-700">
                        {item.category}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-slate-700 font-medium">
                      {item.presentation || item.unit}
                    </td>
                    <td className="px-3 py-2.5 text-right font-bold text-emerald-700 text-sm">
                      {item.wholesalePrice > 0 ? (
                        `$${item.wholesalePrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`
                      ) : (
                        <span className="text-emerald-600 text-xs">GRATIS / 0%</span>
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-right text-slate-600">
                      {item.retailPrice !== undefined && item.retailPrice > 0 ? (
                        `$${item.retailPrice.toLocaleString("es-MX", { minimumFractionDigits: 2 })}`
                      ) : (
                        "—"
                      )}
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span
                        className={`inline-block px-2 py-0.5 rounded-full text-[10px] font-bold ${
                          item.status === "disponible" || item.status === "activo"
                            ? "bg-green-100 text-green-700"
                            : item.status === "temporada"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-blue-100 text-blue-700"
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
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1">
                        <button
                          onClick={() => openEditItemModal(item)}
                          className="p-1.5 text-slate-500 hover:text-emerald-600 hover:bg-emerald-50 rounded-md transition-colors"
                          title="Editar"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDuplicateItem(item)}
                          className="p-1.5 text-slate-500 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors"
                          title="Duplicar"
                        >
                          <Copy className="w-3.5 h-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteItem(item.id, item.name)}
                          className="p-1.5 text-slate-500 hover:text-red-600 hover:bg-red-50 rounded-md transition-colors"
                          title="Eliminar"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer info & count */}
        <div className="flex items-center justify-between text-xs text-slate-400 pt-2">
          <span>Mostrando {filteredItems.length} de {config.items.length} ítems en total</span>
          <span>Última actualización guardada: {config.lastUpdated || "Hoy"}</span>
        </div>
      </div>

      {/* Edit / Add Modal */}
      {showItemModal && editingItem && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3 mb-4">
              <h3 className="font-bold text-slate-900 text-lg flex items-center gap-2">
                {isNewItem ? <Plus className="w-5 h-5 text-emerald-600" /> : <Edit3 className="w-5 h-5 text-emerald-600" />}
                {isNewItem ? "Agregar Nuevo Producto o Tarifa" : "Editar Producto o Tarifa"}
              </h3>
              <button
                onClick={() => setShowItemModal(false)}
                className="text-slate-400 hover:text-slate-600 text-lg font-bold"
              >
                ×
              </button>
            </div>

            <div className="space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Nombre del Producto o Tarifa de Servicio *
                </label>
                <input
                  type="text"
                  value={editingItem.name}
                  onChange={(e) => setEditingItem({ ...editingItem, name: e.target.value })}
                  placeholder="Ej: Aguacate Hass Calidad Exportación o Taxi Local ZMG"
                  className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Categoría
                  </label>
                  <input
                    type="text"
                    list="cat-suggestions"
                    value={editingItem.category}
                    onChange={(e) => setEditingItem({ ...editingItem, category: e.target.value })}
                    placeholder="Categoría..."
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                  <datalist id="cat-suggestions">
                    {categoriesList.map((c) => (
                      <option key={c} value={c} />
                    ))}
                  </datalist>
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Código / Clave (Opcional)
                  </label>
                  <input
                    type="text"
                    value={editingItem.code || ""}
                    onChange={(e) => setEditingItem({ ...editingItem, code: e.target.value })}
                    placeholder="Ej: FRU-001 o LOG-001"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Presentación o Unidad de Venta
                  </label>
                  <input
                    type="text"
                    value={editingItem.presentation}
                    onChange={(e) => setEditingItem({ ...editingItem, presentation: e.target.value, unit: e.target.value })}
                    placeholder="Ej: Caja 20 Kg, Costal 25 Kg, Viaje, Mes"
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Estatus / Disponibilidad
                  </label>
                  <select
                    value={editingItem.status}
                    onChange={(e) => setEditingItem({ ...editingItem, status: e.target.value as any })}
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  >
                    <option value="disponible">Disponible</option>
                    <option value="activo">Activo</option>
                    <option value="temporada">Temporada</option>
                    <option value="bajo_pedido">Bajo Pedido</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Precio Mayoreo / Tarifa ($ MXN) *
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={editingItem.wholesalePrice}
                    onChange={(e) => setEditingItem({ ...editingItem, wholesalePrice: parseFloat(e.target.value) || 0 })}
                    className="w-full px-3 py-2 text-sm font-bold text-emerald-700 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-slate-700 mb-1">
                    Menudeo / Referencia ($ MXN)
                  </label>
                  <input
                    type="number"
                    step="0.5"
                    value={editingItem.retailPrice ?? ""}
                    onChange={(e) => setEditingItem({ ...editingItem, retailPrice: e.target.value ? parseFloat(e.target.value) : undefined })}
                    placeholder="Opcional"
                    className="w-full px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-slate-700 mb-1">
                  Descripción o Especificaciones
                </label>
                <textarea
                  rows={2}
                  value={editingItem.description || ""}
                  onChange={(e) => setEditingItem({ ...editingItem, description: e.target.value })}
                  placeholder="Detalles de calidad, sabor, rendimiento o condiciones del servicio..."
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:outline-none"
                />
              </div>

              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="chk-highlight"
                  checked={!!editingItem.highlight}
                  onChange={(e) => setEditingItem({ ...editingItem, highlight: e.target.checked })}
                  className="w-4 h-4 text-emerald-600 rounded border-slate-300 focus:ring-emerald-500"
                />
                <label htmlFor="chk-highlight" className="font-semibold text-slate-700 cursor-pointer">
                  Destacar este producto/tarifa con insignia dorada
                </label>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 border-t border-slate-100 pt-4 mt-5">
              <button
                onClick={() => setShowItemModal(false)}
                className="px-4 py-2 rounded-lg font-semibold text-slate-600 hover:bg-slate-100 transition-colors"
              >
                Cancelar
              </button>
              <button
                onClick={saveItemModal}
                className="px-5 py-2 rounded-lg font-bold bg-emerald-600 hover:bg-emerald-700 text-white shadow-md transition-all"
              >
                {isNewItem ? "Agregar a la Lista" : "Guardar Cambios"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
