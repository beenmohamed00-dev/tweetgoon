import React, { useState, useEffect } from "react";
import { Helmet } from "react-helmet-async";
import { Link, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { User, Search } from "lucide-react";
import { fetchTwitterUser } from "@/lib/twitter-api";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
  </svg>
);

const translations: Record<string, {
  pageTitle: string; pageDesc: string; heading: string;
  subheading: string; placeholder: string; connect: string; connecting: string;
  locatingProfile: string; fetchingProfile: string;
  step1: string; step2: string; step3: string;
  errorNotFound: string; errorFailed: string;
}> = {
  en: {
    pageTitle: "Private Twitter/X Viewer — View Private Profiles | TweetGoon",
    pageDesc: "View private Twitter/X profiles securely and anonymously with TweetGoon",
    heading: "Enter Profile Username",
    subheading: "Enter the Twitter/X username of the profile you would like to view.",
    placeholder: "Twitter username...",
    connect: "Connect",
    connecting: "Connecting...",
    locatingProfile: "Locating profile securely",
    fetchingProfile: "fetching_profile_data()",
    step1: 'Enter Twitter/X username of a private account and click on "Connect".',
    step2: 'Review the shown account and click on "Confirm" to proceed to selecting the unlocking package.',
    step3: "Select your preferred unlocking package and start the process.",
    errorNotFound: "Profile not found or invalid username.",
    errorFailed: "Failed to connect. Please try again.",
  },
  es: {
    pageTitle: "Visor Privado de Twitter/X — Ver Perfiles Privados | TweetGoon",
    pageDesc: "Ve perfiles privados de Twitter/X de forma segura y anónima con TweetGoon",
    heading: "Ingresa el Usuario",
    subheading: "Ingresa el nombre de usuario de Twitter/X del perfil que deseas ver.",
    placeholder: "Nombre de usuario...",
    connect: "Conectar",
    connecting: "Conectando...",
    locatingProfile: "Localizando perfil de forma segura",
    fetchingProfile: "obteniendo_datos_perfil()",
    step1: 'Ingresa un usuario de una cuenta privada y pulsa "Conectar".',
    step2: 'Revisa la cuenta mostrada y pulsa "Confirmar" para seleccionar el paquete.',
    step3: "Selecciona tu paquete preferido e inicia el proceso.",
    errorNotFound: "Perfil no encontrado o usuario inválido.",
    errorFailed: "Error de conexión. Por favor, inténtalo de nuevo.",
  },
  de: {
    pageTitle: "Privater Twitter/X-Viewer — Private Profile ansehen | TweetGoon",
    pageDesc: "Private Twitter/X-Profile sicher und anonym ansehen mit TweetGoon",
    heading: "Benutzername eingeben",
    subheading: "Gib den Twitter/X-Benutzernamen des Profils ein, das du ansehen möchtest.",
    placeholder: "Benutzername...",
    connect: "Verbinden",
    connecting: "Verbinden...",
    locatingProfile: "Profil wird sicher gefunden",
    fetchingProfile: "profildaten_abrufen()",
    step1: 'Gib einen Benutzernamen ein und klicke auf "Verbinden".',
    step2: 'Überprüfe das Konto und klicke auf "Bestätigen".',
    step3: "Wähle dein bevorzugtes Paket und starte den Prozess.",
    errorNotFound: "Profil nicht gefunden oder ungültiger Benutzername.",
    errorFailed: "Verbindung fehlgeschlagen. Bitte erneut versuchen.",
  },
  ar: {
    pageTitle: "عارض Twitter/X الخاص — عرض الملفات الخاصة | TweetGoon",
    pageDesc: "عرض ملفات Twitter/X الخاصة بأمان وسرية تامة مع TweetGoon",
    heading: "أدخل اسم المستخدم",
    subheading: "أدخل اسم المستخدم للملف الشخصي الذي تريد عرضه.",
    placeholder: "اسم المستخدم...",
    connect: "اتصال",
    connecting: "جار الاتصال...",
    locatingProfile: "جار تحديد الملف الشخصي بأمان",
    fetchingProfile: "جلب_بيانات_الملف()",
    step1: 'أدخل اسم المستخدم واضغط "اتصال".',
    step2: 'راجع الحساب واضغط "تأكيد" للمتابعة.',
    step3: "اختر حزمة الفتح المفضلة وابدأ العملية.",
    errorNotFound: "الملف الشخصي غير موجود أو اسم المستخدم غير صالح.",
    errorFailed: "فشل الاتصال. يرجى المحاولة مرة أخرى.",
  },
  fr: {
    pageTitle: "Visionneur Twitter/X Privé — Voir les Profils Privés | TweetGoon",
    pageDesc: "Consultez des profils Twitter/X privés de façon sécurisée et anonyme avec TweetGoon",
    heading: "Entrez le nom d'utilisateur",
    subheading: "Entrez le nom d'utilisateur Twitter/X du profil que vous souhaitez voir.",
    placeholder: "Nom d'utilisateur...",
    connect: "Connecter",
    connecting: "Connexion...",
    locatingProfile: "Localisation sécurisée du profil",
    fetchingProfile: "récupération_données_profil()",
    step1: "Entrez un nom d'utilisateur et cliquez sur \"Connecter\".",
    step2: "Vérifiez le compte et cliquez sur \"Confirmer\".",
    step3: "Sélectionnez votre forfait préféré et lancez le processus.",
    errorNotFound: "Profil introuvable ou nom d'utilisateur invalide.",
    errorFailed: "Échec de la connexion. Veuillez réessayer.",
  },
};

const COUNTRY_LANG: Record<string, string> = {
  ES: "es", MX: "es", AR: "es", CO: "es", PE: "es", VE: "es", CL: "es",
  EC: "es", GT: "es", CU: "es", BO: "es", DO: "es", HN: "es", PY: "es",
  SV: "es", NI: "es", CR: "es", PA: "es", UY: "es",
  DE: "de", AT: "de",
  SA: "ar", AE: "ar", EG: "ar", IQ: "ar", JO: "ar", KW: "ar",
  LB: "ar", LY: "ar", MA: "ar", OM: "ar", QA: "ar", SY: "ar", TN: "ar", YE: "ar",
  FR: "fr", BE: "fr", MC: "fr", SN: "fr", CI: "fr", CM: "fr", DZ: "fr",
};

async function detectLang(): Promise<string> {
  try {
    const res = await fetch("https://ipapi.co/json/", { signal: AbortSignal.timeout(4000) });
    const data = await res.json();
    return COUNTRY_LANG[(data.country_code || "").toUpperCase()] || "en";
  } catch { return "en"; }
}

const TW_BLUE = "#1D9BF0";
const TW_DARK = "#15202B";
const TW_GRADIENT = "linear-gradient(135deg, #1D9BF0 0%, #0A66C2 45%, #1a8cd8 80%)";
const HEADER_GRADIENT = "linear-gradient(-26deg, #1D9BF0 0%, #0A66C2 50%, #1a8cd8 100%)";
const STEP_GRADIENT = "linear-gradient(135deg, #1D9BF0 0%, #0A66C2 50%, #1a8cd8 100%)";
const BG_GRADIENT = "linear-gradient(135deg, #000000 0%, #0D1117 50%, #000000 100%)";

const TypingText = ({ text }: { text: string }) => (
  <span className="inline-flex items-center gap-0.5">
    {text}
    <motion.span
      className="inline-block w-0.5 h-4 ml-0.5 rounded-full"
      style={{ background: TW_BLUE }}
      animate={{ opacity: [1, 0, 1] }}
      transition={{ duration: 0.9, repeat: Infinity }}
    />
  </span>
);

const TwitterViewer = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [lang, setLang] = useState("en");
  const [currentStep, setCurrentStep] = useState(1);
  const [foundUser, setFoundUser] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);

  const t = translations[lang] ?? translations.en;
  const isRTL = lang === "ar";

  useEffect(() => {
    detectLang().then(setLang);
  }, []);

  const stepsData = [
    { number: 1, title: t.step1 },
    { number: 2, title: t.step2 },
    { number: 3, title: t.step3 },
  ];

  const fetchProfile = async () => {
    const clean = username.trim().replace(/^@/, "");
    if (!clean) return;

    setLoading(true);
    setError(null);
    setCurrentStep(2);
    setFoundUser(null);

    setTimeout(async () => {
      try {
        const userData = await fetchTwitterUser(clean);
        if (userData && userData.username) {
          setFoundUser(userData.username);
          setLoading(false);
          setCurrentStep(2);
        } else {
          setError(t.errorNotFound);
          setLoading(false);
          setCurrentStep(1);
        }
      } catch {
        setError(t.errorFailed);
        setLoading(false);
        setCurrentStep(1);
      }
    }, 10000);
  };



  const handleConfirm = () => {
    if (!foundUser) return;
    setCurrentStep(3);
    setConfirming(true);

    setTimeout(() => {
      navigate(`/viewer/${foundUser}`);
    }, 1800);
  };


  return (
    <>
      <Helmet>
        <title>{t.pageTitle}</title>
        <meta name="description" content={t.pageDesc} />
        <link rel="canonical" href="https://tweetgoon.net/viewer" />
        <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </Helmet>

      <div className="min-h-screen relative overflow-hidden" dir={isRTL ? "rtl" : "ltr"}
        style={{ background: BG_GRADIENT, fontFamily: "'Outfit', sans-serif" }}>

        {/* HEADER */}
        <header className="flex items-center justify-center h-[60px] md:h-[80px] shadow-lg"
          style={{ background: HEADER_GRADIENT, boxShadow: "0 3px 8px 0 rgba(0,0,0,1)" }}>
          <Link to="/" className="flex items-center gap-2">
            <motion.div
              whileHover={{ scale: 1.08, rotate: 5 }}
              whileTap={{ scale: 0.92 }}
              className="relative w-9 h-9 md:w-10 md:h-10 rounded-xl flex items-center justify-center overflow-hidden"
              style={{ background: "rgba(255,255,255,0.25)" }}
            >
              <XIcon className="w-6 h-6 md:w-7 md:h-7 text-white" />
            </motion.div>
            <div>
              <h1 className="text-[1.4em] md:text-[1.8em] font-bold text-white leading-none m-0">TweetGoon</h1>
              <span className="text-white/75 text-[0.6em] md:text-[0.7em] block -mt-0.5">Private Twitter/X Profile Viewer</span>
            </div>
          </Link>
        </header>

        {/* PAGE CONTENT */}
        <div className="max-w-[600px] mx-auto px-3 md:px-4 mt-5 md:mt-[60px]">
          <div className="w-full">
            <div className="w-full">
              <motion.div
                initial={{ opacity: 0, y: 32 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="relative" style={{ padding: "20px 10px" }}>


                  <AnimatePresence mode="wait">
                    {/* LOADING STATE */}
                    {loading && !foundUser && (
                      <motion.div
                        key="loading"
                        initial={{ opacity: 0, scale: 0.88 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.88 }}
                        className="flex flex-col items-center justify-center py-6 gap-5"
                      >
                        <div className="relative" style={{ width: "140px", height: "140px" }}>
                          <svg className="w-full h-full" style={{ transform: "rotate(-90deg)" }} viewBox="0 0 100 100">
                            <circle cx="50" cy="50" r="42" fill="none" stroke="#f3f3f5" strokeWidth="8" />
                            <motion.circle
                              cx="50" cy="50" r="42"
                              fill="none"
                              stroke={TW_BLUE}
                              strokeWidth="8"
                              strokeLinecap="round"
                              strokeDasharray={264}
                              animate={{ strokeDashoffset: [264, 0] }}
                              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                            />
                          </svg>
                          <motion.div
                            className="absolute inset-0 flex items-center justify-center text-base font-semibold"
                            style={{ color: TW_BLUE }}
                            animate={{ opacity: [1, 0.6, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                          >
                            <TypingText text={t.connecting} />
                          </motion.div>
                        </div>


                        <p className="text-sm font-medium" style={{ color: "#555" }}>{t.locatingProfile}</p>
                      </motion.div>
                    )}

                    {/* FOUND PROFILE - CONFIRM */}
                    {foundUser && !loading && !confirming && (
                      <motion.div
                        key="confirm"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center py-6 gap-5"
                      >
                        <motion.div
                          className="w-[100px] h-[100px] rounded-full overflow-hidden border-4"
                          style={{ borderColor: TW_BLUE, boxShadow: `0 8px 30px rgba(29,155,240,0.3)` }}
                          initial={{ scale: 0.7 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200 }}
                        >
                          <img
                            src={`https://unavatar.io/twitter/${foundUser}`}
                            alt={`@${foundUser} Twitter avatar`}
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(foundUser)}&size=200&background=1d9bf0&color=fff&bold=true`;
                            }}
                          />
                        </motion.div>

                        <div className="text-center">
                          <h3 className="text-xl font-bold" style={{ color: "#111" }}>@{foundUser}</h3>
                        </div>

                        <div className="flex gap-3">
                          <motion.button
                            onClick={handleConfirm}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-8 h-[48px] rounded-[10px] text-white font-semibold relative overflow-hidden"
                            style={{ background: STEP_GRADIENT }}
                          >
                            <motion.span
                              className="absolute inset-0"
                              style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)" }}
                              animate={{ x: ["-100%", "200%"] }}
                              transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                            />
                            <span className="relative">Confirm</span>
                          </motion.button>
                          <motion.button
                            onClick={() => { setFoundUser(null); setCurrentStep(1); }}
                            whileHover={{ scale: 1.04 }}
                            whileTap={{ scale: 0.96 }}
                            className="px-6 h-[48px] rounded-[10px] font-semibold"
                            style={{ background: "#f3f3f5", color: "#555" }}
                          >
                            Cancel
                          </motion.button>
                        </div>
                      </motion.div>
                    )}

                    {/* STEP 3 — CONFIRMATION SUCCESS */}
                    {confirming && foundUser && (
                      <motion.div
                        key="confirmed"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.9 }}
                        className="flex flex-col items-center py-6 gap-5"
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", stiffness: 200, damping: 12 }}
                          className="w-[100px] h-[100px] rounded-full flex items-center justify-center"
                          style={{ background: "#22c55e", boxShadow: "0 8px 30px rgba(34,197,94,0.4)" }}
                        >
                          <motion.svg
                            width="56" height="56" viewBox="0 0 24 24" fill="none"
                            stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"
                          >
                            <motion.path
                              d="M5 13l4 4L19 7"
                              initial={{ pathLength: 0 }}
                              animate={{ pathLength: 1 }}
                              transition={{ duration: 0.5, delay: 0.2 }}
                            />
                          </motion.svg>
                        </motion.div>
                        <div className="text-center">
                          <h3 className="text-xl font-bold mb-1" style={{ color: "#111" }}>Confirmed</h3>
                          <p className="text-sm" style={{ color: "#666" }}>{t.step3}</p>
                        </div>
                      </motion.div>
                    )}

                    {!loading && !foundUser && (
                      <motion.div
                        key="input"
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -14 }}
                        className="space-y-5"
                      >
                        <div className="text-center mb-4">
                          <motion.div
                            className="mx-auto flex items-center justify-center"
                            animate={{ y: [0, -10, 0] }}
                            transition={{ duration: 4.5, repeat: Infinity }}
                          >
                            <div className="relative">
                              <User className="w-11 h-11" style={{ color: TW_BLUE }} />
                              <Search className="w-5 h-5 absolute -bottom-1 -right-1" style={{ color: "#0A66C2" }} />
                            </div>
                          </motion.div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                          <div className="w-[32px] h-[32px] rounded-[5px] flex items-center justify-center text-white font-semibold text-sm mx-auto"
                            style={{ background: STEP_GRADIENT }}>
                            1
                          </div>
                          <h2 className="text-[1.25em] md:text-[1.45em] font-semibold text-center text-white">
                            {t.heading}
                          </h2>
                          <p className="text-[0.85em] md:text-[0.95em] text-center text-white/70">
                            {t.subheading}
                          </p>

                        </div>

                        {error && (
                          <motion.div
                            initial={{ opacity: 0, y: -8 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-center py-2.5 px-4 rounded-xl text-sm font-medium"
                            style={{ background: "rgba(29,155,240,0.1)", color: TW_BLUE, border: `1px solid rgba(29,155,240,0.3)` }}
                          >
                            {error}
                          </motion.div>
                        )}

                        <div className="space-y-5">
                          <div className="relative">
                            <User className="absolute left-[14px] top-[16px] w-5 h-5" style={{ color: "#999" }} />
                            <input
                              type="text"
                              value={username}
                              placeholder={t.placeholder}
                              onChange={(e) => {
                                let v = e.target.value;
                                const m = v.match(/(?:twitter|x)\.com\/([A-Za-z0-9._]+)/);
                                if (m) v = m[1];
                                setUsername(v.replace(/^@/, ""));
                              }}
                              onPaste={(e) => {
                                const tx = e.clipboardData.getData("text");
                                const m = tx.match(/(?:twitter|x)\.com\/([A-Za-z0-9._]+)/);
                                if (m) { e.preventDefault(); setUsername(m[1]); }
                              }}
                              onKeyDown={(e) => e.key === "Enter" && fetchProfile()}
                              className="w-full h-[52px] rounded-[10px] pl-[46px] pr-5 text-sm border-none outline-none"
                              style={{ background: "#f8f8f8", color: "#222" }}
                            />
                          </div>

                          <div className="text-center">
                            <motion.button
                              onClick={fetchProfile}
                              disabled={!username.trim()}
                              whileHover={{ scale: username.trim() ? 1.04 : 1 }}
                              whileTap={{ scale: username.trim() ? 0.96 : 1 }}
                              className="w-[170px] h-[48px] rounded-[10px] text-white font-medium mx-auto flex items-center justify-center relative overflow-hidden disabled:opacity-50"
                              style={{ background: STEP_GRADIENT }}
                            >
                              {username.trim() && (
                                <motion.span
                                  className="absolute inset-0"
                                  style={{ background: "linear-gradient(105deg, transparent 30%, rgba(255,255,255,0.3) 50%, transparent 70%)" }}
                                  animate={{ x: ["-100%", "200%"] }}
                                  transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
                                />
                              )}
                              
                              <span>{t.connect}</span>
                            </motion.button>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default TwitterViewer;
