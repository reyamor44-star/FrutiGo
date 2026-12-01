import React, { useState } from "react";
import {
  User,
  Mail,
  Phone,
  Lock,
  CheckCircle2,
  AlertCircle,
  ExternalLink,
  ArrowLeft,
  Download,
  Sparkles,
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  Check,
  Bike,
  Store,
  Briefcase
} from "lucide-react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db, defaultDb } from "../lib/firebase";
import { AppRegistrationData } from "../types";

interface RegistroFrutigoProps {
  onBackToHome?: () => void;
  onGoToStore?: () => void;
  onViewTerms?: () => void;
}

export default function RegistroFrutigo({
  onBackToHome,
  onGoToStore,
  onViewTerms
}: RegistroFrutigoProps) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    role: "cliente" as "cliente" | "repartidor" | "negocio",
    password: "",
    confirmPassword: "",
    termsAccepted: false
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [showSuccessModal, setShowSuccessModal] = useState(false);
  const [copiedLink, setCopiedLink] = useState(false);

  const PLAY_STORE_URL =
    "https://play.google.com/store/apps/details?id=com.frutigo.app";
  const OFFICIAL_LOGO = "/logo.svg";

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value
    }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleRoleSelect = (role: "cliente" | "repartidor" | "negocio") => {
    setFormData((prev) => ({ ...prev, role }));
    if (errorMsg) setErrorMsg(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    // Validation
    const cleanName = formData.name.trim();
    const cleanEmail = formData.email.trim().toLowerCase();
    const cleanPhone = formData.phone.trim();

    if (!cleanName) {
      setErrorMsg("Por favor, ingresa tu nombre completo.");
      return;
    }
    if (!cleanEmail || !cleanEmail.includes("@")) {
      setErrorMsg("Por favor, ingresa un correo electrónico válido.");
      return;
    }
    if (!cleanPhone || cleanPhone.length < 10) {
      setErrorMsg("Por favor, ingresa un número telefónico de al menos 10 dígitos.");
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setErrorMsg("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMsg("Las contraseñas no coinciden. Asegúrate de que sean iguales.");
      return;
    }
    if (!formData.termsAccepted) {
      setErrorMsg("Debes aceptar los Términos y Condiciones para continuar.");
      return;
    }

    setIsLoading(true);

    try {
      // 1. Crear el usuario en Firebase Authentication con createUserWithEmailAndPassword
      const userCredential = await createUserWithEmailAndPassword(
        auth,
        cleanEmail,
        formData.password
      );
      const firebaseUser = userCredential.user;
      const userUid = firebaseUser.uid;

      // 2. Asignar el nombre del usuario en el perfil de Firebase Auth
      try {
        await updateProfile(firebaseUser, {
          displayName: cleanName
        });
      } catch (profileErr) {
        console.warn("No se pudo actualizar displayName en Auth:", profileErr);
      }

      // 3. Documento unificado para Firestore
      const userDocData = {
        id: userUid,
        uid: userUid,
        name: cleanName,
        nombre: cleanName,
        fullName: cleanName,
        displayName: cleanName,
        email: cleanEmail,
        correo: cleanEmail,
        phone: cleanPhone,
        telefono: cleanPhone,
        role: formData.role,
        rol: formData.role,
        tipo: formData.role,
        termsAccepted: true,
        source: "web_registrofrutigo",
        createdAt: new Date().toISOString(),
        registered_at: new Date().toISOString(),
        fechaRegistro: new Date().toISOString(),
        status: "Activo",
        estatus: "activo",
        documents_submitted: formData.role === "cliente"
      };

      // 4. Guardar en Firestore (en colecciones 'users', 'usuarios' y 'app_users')
      const targetDatabases = [defaultDb];
      if (db && db !== defaultDb) {
        targetDatabases.push(db);
      }

      for (const targetDb of targetDatabases) {
        for (const colName of ["users", "usuarios", "app_users"]) {
          try {
            await setDoc(doc(targetDb, colName, userUid), userDocData, { merge: true });
          } catch (fsErr) {
            console.warn(`Firestore write warning (${colName}):`, fsErr);
          }
        }
      }

      // 5. Notificar al backend local para mantener sincronizados registros locales
      try {
        await fetch("/api/app-users/register", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            ...userDocData,
            password: formData.password
          })
        });
      } catch (apiErr) {
        console.warn("Backend local sync:", apiErr);
      }

      // 6. Respaldo en localStorage
      try {
        const localRegistrations = JSON.parse(
          localStorage.getItem("frutigo_registrations") || "[]"
        );
        localRegistrations.unshift(userDocData);
        localStorage.setItem("frutigo_registrations", JSON.stringify(localRegistrations.slice(0, 50)));
      } catch (e) {}

      // Éxito: abrir modal de felicitaciones
      setShowSuccessModal(true);
    } catch (err: any) {
      console.error("Error en createUserWithEmailAndPassword:", err);
      let friendlyMessage = "Ocurrió un error al registrar la cuenta en Firebase. Por favor, intenta de nuevo.";

      if (err?.code === "auth/email-already-in-use") {
        friendlyMessage = "Este correo electrónico ya está registrado en Firebase Authentication. Si ya tienes una cuenta, abre la app de Fruti Go e inicia sesión, o utiliza un correo distinto.";
      } else if (err?.code === "auth/invalid-email") {
        friendlyMessage = "El formato del correo electrónico ingresado no es válido.";
      } else if (err?.code === "auth/weak-password") {
        friendlyMessage = "La contraseña es muy débil. Debe tener al menos 6 caracteres (se recomienda combinar letras y números).";
      } else if (err?.code === "auth/operation-not-allowed") {
        friendlyMessage = "El proveedor de Correo/Contraseña no está habilitado en Firebase Authentication. Por favor, actívalo en la consola de Firebase en 'Sign-in method'.";
      } else if (err?.code === "auth/network-request-failed") {
        friendlyMessage = "Error de red al conectar con Firebase Authentication. Por favor, revisa tu conexión a internet.";
      } else if (err?.code === "auth/too-many-requests") {
        friendlyMessage = "Se han realizado demasiados intentos fallidos. Por seguridad, espera unos momentos antes de volver a intentar.";
      } else if (err?.message) {
        friendlyMessage = err.message;
      }

      setErrorMsg(friendlyMessage);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopyLink = () => {
    const url = "https://frutigo.com.mx/registrofrutigo";
    navigator.clipboard.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2500);
  };

  return (
    <div className="min-h-[85vh] py-4 sm:py-10 px-2.5 sm:px-4 flex items-center justify-center animate-in fade-in duration-300">
      <div className="w-full max-w-xl mx-auto">
        
        {/* Navigation back */}
        <div className="mb-4 sm:mb-6 flex items-center justify-between gap-2 flex-wrap">
          <div className="flex items-center gap-2">
            {onBackToHome && (
              <button
                onClick={onBackToHome}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-black text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-3.5 py-2 rounded-2xl transition cursor-pointer active:scale-95 shadow-xs"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Volver a Fruti Go</span>
              </button>
            )}

            {onGoToStore && (
              <button
                onClick={onGoToStore}
                className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-black text-white bg-gradient-to-r from-emerald-600 to-brand-green hover:from-emerald-500 hover:to-emerald-700 border border-emerald-400/40 px-3.5 py-2 rounded-2xl transition cursor-pointer active:scale-95 shadow-md"
                title="Ir a la Tienda Online"
              >
                <Store className="w-4 h-4 text-brand-yellow shrink-0" />
                <span>Ir a la Tienda</span>
              </button>
            )}
          </div>

          <button
            onClick={handleCopyLink}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-zinc-600 hover:text-emerald-800 bg-white hover:bg-zinc-50 border border-zinc-200 px-3 py-2 rounded-2xl transition cursor-pointer shadow-xs ml-auto"
            title="Copiar enlace directo de registro"
          >
            {copiedLink ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-700 font-extrabold">¡Enlace Copiado!</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-zinc-400" />
                <span>Copiar Enlace</span>
              </>
            )}
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-3xl sm:rounded-[36px] shadow-2xl border border-emerald-100/90 overflow-hidden relative">
          
          {/* Header Banner with Brand Colors */}
          <div className="bg-gradient-to-br from-[#FABF08] to-[#E5AC00] p-6 sm:p-8 text-center relative overflow-hidden">
            <div className="absolute top-0 right-0 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none -mr-10 -mt-10" />
            
            {/* Logo Badge */}
            <div className="relative inline-block mb-3">
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-white p-1.5 rounded-3xl shadow-xl mx-auto border-2 border-[#0F3A1D]/15 overflow-hidden flex items-center justify-center transform hover:scale-105 transition">
                <img
                  src={OFFICIAL_LOGO}
                  alt="Logo Oficial Fruti Go"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <span className="absolute -bottom-1 -right-1 bg-[#0F3A1D] text-[#FABF08] p-1.5 rounded-full shadow-md">
                <Sparkles className="w-4 h-4" />
              </span>
            </div>

            <h1 className="text-2xl sm:text-3xl font-black text-[#0F3A1D] tracking-tight">
              Regístrate en Fruti Go
            </h1>
            <p className="text-xs sm:text-sm font-bold text-[#0F3A1D]/90 mt-1 max-w-md mx-auto">
              Crea tu cuenta oficial para disfrutar de pedidos exprés de frutas, paquetería urbana y taxi pet en la app oficial.
            </p>

            <div className="inline-flex items-center gap-1.5 mt-3 px-3 py-1 bg-white/70 backdrop-blur-md rounded-full text-[11px] font-black text-[#0F3A1D] border border-white/60">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-800" />
              <span>Registro Seguro Oficial • frutigo.com.mx</span>
            </div>
          </div>

          {/* Form Content */}
          <div className="p-5 sm:p-8">
            {errorMsg && (
              <div className="mb-5 p-3.5 bg-rose-50 border border-rose-200 text-rose-800 text-xs sm:text-sm rounded-2xl flex items-start gap-2.5 animate-in fade-in duration-200">
                <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                <span className="font-semibold">{errorMsg}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5">
              {/* Selector de Rol: Cliente | Repartidor | Negocio */}
              <div>
                <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-2">
                  ¿Cómo deseas registrarte?
                </label>
                <div className="grid grid-cols-3 gap-2 sm:gap-3">
                  {/* Rol: Cliente */}
                  <button
                    type="button"
                    onClick={() => handleRoleSelect("cliente")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                      formData.role === "cliente"
                        ? "bg-[#FABF08]/15 border-[#0F3A1D] text-[#0F3A1D] shadow-sm font-black ring-2 ring-[#FABF08]/40"
                        : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-600 font-bold"
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${formData.role === "cliente" ? "bg-[#0F3A1D] text-[#FABF08]" : "bg-zinc-200 text-zinc-600"}`}>
                      <User className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-xs sm:text-sm">Cliente</span>
                    <span className="text-[10px] text-zinc-500 font-normal hidden sm:inline">Para ordenar</span>
                  </button>

                  {/* Rol: Repartidor */}
                  <button
                    type="button"
                    onClick={() => handleRoleSelect("repartidor")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                      formData.role === "repartidor"
                        ? "bg-[#FABF08]/15 border-[#0F3A1D] text-[#0F3A1D] shadow-sm font-black ring-2 ring-[#FABF08]/40"
                        : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-600 font-bold"
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${formData.role === "repartidor" ? "bg-[#0F3A1D] text-[#FABF08]" : "bg-zinc-200 text-zinc-600"}`}>
                      <Bike className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-xs sm:text-sm">Repartidor</span>
                    <span className="text-[10px] text-zinc-500 font-normal hidden sm:inline">Para entregar</span>
                  </button>

                  {/* Rol: Negocio */}
                  <button
                    type="button"
                    onClick={() => handleRoleSelect("negocio")}
                    className={`p-3 rounded-2xl border-2 text-center transition flex flex-col items-center justify-center gap-1.5 cursor-pointer ${
                      formData.role === "negocio"
                        ? "bg-[#FABF08]/15 border-[#0F3A1D] text-[#0F3A1D] shadow-sm font-black ring-2 ring-[#FABF08]/40"
                        : "bg-zinc-50 hover:bg-zinc-100 border-zinc-200 text-zinc-600 font-bold"
                    }`}
                  >
                    <div className={`p-2 rounded-xl ${formData.role === "negocio" ? "bg-[#0F3A1D] text-[#FABF08]" : "bg-zinc-200 text-zinc-600"}`}>
                      <Store className="w-4 h-4 sm:w-5 sm:h-5" />
                    </div>
                    <span className="text-xs sm:text-sm">Negocio</span>
                    <span className="text-[10px] text-zinc-500 font-normal hidden sm:inline">Para vender</span>
                  </button>
                </div>
              </div>

              {/* Nombre */}
              <div>
                <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-1.5">
                  {formData.role === "negocio" ? "Nombre del Negocio o Titular" : "Nombre Completo"}
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                    {formData.role === "negocio" ? <Briefcase className="w-4 h-4" /> : <User className="w-4 h-4" />}
                  </div>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder={formData.role === "negocio" ? "Ej. Frutas Don Juan / Juan Pérez" : "Ej. Juan Pérez González"}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm text-zinc-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition"
                  />
                </div>
              </div>

              {/* Correo Electrónico */}
              <div>
                <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-1.5">
                  Correo Electrónico
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                    <Mail className="w-4 h-4" />
                  </div>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="tucorreo@ejemplo.com"
                    required
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm text-zinc-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition"
                  />
                </div>
              </div>

              {/* Teléfono */}
              <div>
                <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-1.5">
                  Teléfono (WhatsApp / Contacto)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                    <Phone className="w-4 h-4" />
                  </div>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="Ej. 3312345678"
                    maxLength={15}
                    required
                    className="w-full pl-10 pr-4 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm text-zinc-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition"
                  />
                </div>
              </div>

              {/* Contraseña */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-1.5">
                    Contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showPassword ? "text" : "password"}
                      name="password"
                      value={formData.password}
                      onChange={handleChange}
                      placeholder="Mínimo 6 caracteres"
                      required
                      minLength={6}
                      className="w-full pl-10 pr-10 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm text-zinc-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-600 transition cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div>
                  <label className="block text-xs sm:text-sm font-black text-zinc-800 mb-1.5">
                    Confirmar Contraseña
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-zinc-400">
                      <Lock className="w-4 h-4" />
                    </div>
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      placeholder="Repite la contraseña"
                      required
                      minLength={6}
                      className="w-full pl-10 pr-10 py-3 bg-zinc-50 border border-zinc-200 rounded-2xl text-xs sm:text-sm text-zinc-900 font-medium focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 focus:bg-white outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-zinc-400 hover:text-zinc-600 transition cursor-pointer"
                    >
                      {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {/* Términos y Condiciones Checkbox */}
              <div className="pt-2">
                <label className="flex items-start gap-3 cursor-pointer group select-none">
                  <input
                    type="checkbox"
                    name="termsAccepted"
                    checked={formData.termsAccepted}
                    onChange={handleChange}
                    className="mt-1 w-4 h-4 rounded-md border-zinc-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
                  />
                  <span className="text-xs sm:text-sm text-zinc-600 leading-snug">
                    Acepto los{" "}
                    <button
                      type="button"
                      onClick={(e) => {
                        e.preventDefault();
                        if (onViewTerms) onViewTerms();
                      }}
                      className="text-emerald-700 font-black underline hover:text-emerald-800 cursor-pointer"
                    >
                      Términos y Condiciones
                    </button>{" "}
                    y el{" "}
                    <span className="font-bold text-zinc-800">
                      Aviso de Privacidad
                    </span>{" "}
                    de Fruti Go.
                  </span>
                </label>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full py-4 bg-brand-green hover:bg-emerald-800 text-brand-yellow font-black text-sm sm:text-base rounded-2xl shadow-lg hover:shadow-xl transition transform active:scale-[0.99] flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 border border-brand-yellow/30"
                >
                  {isLoading ? (
                    <div className="w-5 h-5 border-2 border-brand-yellow border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <CheckCircle2 className="w-5 h-5 text-brand-yellow" />
                      <span>
                        {formData.role === "cliente" && "Registrarme como Cliente"}
                        {formData.role === "repartidor" && "Registrarme como Repartidor"}
                        {formData.role === "negocio" && "Registrar mi Negocio"}
                      </span>
                    </>
                  )}
                </button>
              </div>
            </form>

            {/* Direct Google Play Store link box */}
            <div className="mt-6 pt-5 border-t border-zinc-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
              <div>
                <p className="text-xs font-black text-zinc-800">
                  ¿Ya tienes la app de Fruti Go instalada?
                </p>
                <p className="text-[11px] text-zinc-500">
                  Abre la app e ingresa con tu correo y contraseña registrados.
                </p>
              </div>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#FABF08] hover:bg-[#E5AC00] text-[#0F3A1D] font-black text-xs rounded-xl shadow-sm transition shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Google Play</span>
                <ExternalLink className="w-3 h-3 ml-0.5 opacity-70" />
              </a>
            </div>

          </div>
        </div>
      </div>

      {/* Celebratory Notification Modal */}
      {showSuccessModal && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-3 sm:p-5 bg-black/75 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-white rounded-3xl sm:rounded-[36px] max-w-md w-full p-6 sm:p-8 shadow-2xl border border-emerald-100 text-center relative overflow-hidden animate-in zoom-in-95 duration-200">
            
            {/* Background Glow */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-64 h-32 bg-[#FABF08]/20 rounded-full blur-2xl pointer-events-none" />

            {/* Official Logo Banner */}
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 sm:w-28 sm:h-28 bg-[#FABF08] p-2 rounded-3xl shadow-xl mx-auto border-2 border-[#0F3A1D]/20 flex items-center justify-center">
                <img
                  src={OFFICIAL_LOGO}
                  alt="Logo Oficial Fruti Go"
                  className="w-full h-full object-contain rounded-2xl"
                />
              </div>
              <span className="absolute -top-2 -right-2 bg-emerald-600 text-white p-2 rounded-full shadow-lg">
                <CheckCircle2 className="w-5 h-5" />
              </span>
            </div>

            {/* Notification Title & Body */}
            <h2 className="text-2xl sm:text-3xl font-black text-[#0F3A1D] tracking-tight">
              ¡Felicidades!
            </h2>
            <div className="inline-block my-1.5 px-3 py-1 bg-emerald-100 text-emerald-900 rounded-full text-xs font-black capitalize">
              Registro de {formData.role} completado con éxito
            </div>

            <p className="text-xs sm:text-sm text-zinc-600 font-medium mt-2 leading-relaxed">
              Tu cuenta de <strong className="text-emerald-800 capitalize">{formData.role}</strong> ha sido creada exitosamente. Ahora descarga la app oficial de <strong className="text-emerald-800">Fruti Go</strong> en Google Play Store para ingresar con tu cuenta.
            </p>

            {/* CTA Button to Google Play Store */}
            <div className="mt-6 space-y-3">
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 px-6 bg-[#FABF08] hover:bg-[#E5AC00] text-[#0F3A1D] font-black text-sm sm:text-base rounded-2xl shadow-xl hover:shadow-2xl transition transform active:scale-95 flex items-center justify-center gap-2 border-2 border-[#0F3A1D]/15 cursor-pointer"
              >
                <Download className="w-5 h-5" />
                <span>DESCARGAR APP EN GOOGLE PLAY</span>
                <ExternalLink className="w-4 h-4 ml-1" />
              </a>

              {onBackToHome && (
                <button
                  onClick={() => {
                    setShowSuccessModal(false);
                    onBackToHome();
                  }}
                  className="w-full py-2.5 text-xs sm:text-sm font-bold text-zinc-500 hover:text-zinc-800 transition cursor-pointer"
                >
                  Continuar explorando Fruti Go
                </button>
              )}
            </div>

            <div className="mt-4 pt-3 border-t border-zinc-100 text-[11px] text-zinc-400">
              Enlace de descarga directa:{" "}
              <span className="font-mono text-zinc-600 break-all">
                play.google.com/store/apps/details?id=com.frutigo.app
              </span>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
