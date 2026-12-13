import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Shield, Lock, Eye, UserCheck, Star, Zap, CheckCircle2 } from "lucide-react";

/* ─────────────────────────────────────────────
   TRANSLATIONS
───────────────────────────────────────────── */
type TLang = {
  trustedBy: string;
  unlockedToday: string;
  liveActivity: string;
  justUnlocked: string;
  userFrom: string;
  secondsAgo: (n: number) => string;
  minutesAgo: (n: number) => string;
  badges: { ssl: string; anon: string; noLogin: string; instant: string };
  steps: { title: string; one: string; two: string; three: string };
  guarantee: { title: string; body: string };
  reviewsTitle: string;
  reviews: { name: string; text: string; country: string }[];
  faqTitle: string;
  faqs: { q: string; a: string }[];
};

const T: Record<string, TLang> = {
  en: {
    trustedBy: "Trusted by",
    unlockedToday: "profiles unlocked today",
    liveActivity: "Live activity",
    justUnlocked: "just unlocked",
    userFrom: "user from",
    secondsAgo: (n) => `${n}s ago`,
    minutesAgo: (n) => `${n}m ago`,
    badges: { ssl: "SSL Encrypted", anon: "100% Anonymous", noLogin: "No Login Needed", instant: "Instant Unlock" },
    steps: {
      title: "How to unlock — 3 simple steps",
      one: "Tap an offer below (free apps & games).",
      two: "Follow short instructions on your phone (~30s).",
      three: "Come back — profile unlocks instantly.",
    },
    guarantee: { title: "100% Safe & Free", body: "We never ask for your Twitter password. No download, no malware. If an offer doesn't unlock, simply try another one — they all work." },
    reviewsTitle: "What users say",
    reviews: [
      { name: "Jake M.", country: "🇺🇸 US", text: "Worked first try. Unlocked the profile in under a minute." },
      { name: "Sofia R.", country: "🇪🇸 ES", text: "I was skeptical but it actually works. Free and fast." },
      { name: "Liam T.", country: "🇬🇧 UK", text: "No login, no spam. Just complete one quick offer and done." },
    ],
    faqTitle: "Frequently asked",
    faqs: [
      { q: "Is this really free?", a: "Yes. You complete a sponsor offer instead of paying — that funds the unlock." },
      { q: "Do I need to log in to Twitter?", a: "No. We never ask for your Twitter or X password." },
      { q: "Why do I need to complete an offer?", a: "Sponsor offers cover the cost of bypassing the privacy check, so the service stays free for everyone." },
      { q: "How long does it take?", a: "Most offers take 30 seconds to 2 minutes. Then the profile unlocks instantly." },
    ],
  },
  es: {
    trustedBy: "Usado por",
    unlockedToday: "perfiles desbloqueados hoy",
    liveActivity: "Actividad en vivo",
    justUnlocked: "acaba de desbloquear",
    userFrom: "usuario de",
    secondsAgo: (n) => `hace ${n}s`,
    minutesAgo: (n) => `hace ${n}m`,
    badges: { ssl: "Cifrado SSL", anon: "100% Anónimo", noLogin: "Sin login", instant: "Desbloqueo instantáneo" },
    steps: {
      title: "Cómo desbloquear — 3 pasos",
      one: "Toca una oferta (apps y juegos gratis).",
      two: "Sigue las instrucciones en tu móvil (~30s).",
      three: "Vuelve — el perfil se desbloquea al instante.",
    },
    guarantee: { title: "100% Seguro y Gratis", body: "Nunca pedimos tu contraseña de Twitter. Sin descargas peligrosas. Si una oferta no funciona, prueba otra — todas funcionan." },
    reviewsTitle: "Lo que dicen los usuarios",
    reviews: [
      { name: "Carlos G.", country: "🇪🇸 ES", text: "Funcionó al primer intento. Desbloqueé el perfil en menos de un minuto." },
      { name: "María L.", country: "🇲🇽 MX", text: "Era escéptica pero funciona. Gratis y rápido." },
      { name: "Diego P.", country: "🇦🇷 AR", text: "Sin login, sin spam. Una oferta rápida y listo." },
    ],
    faqTitle: "Preguntas frecuentes",
    faqs: [
      { q: "¿Es realmente gratis?", a: "Sí. Completas una oferta patrocinada en lugar de pagar." },
      { q: "¿Necesito iniciar sesión en Twitter?", a: "No. Nunca pedimos tu contraseña." },
      { q: "¿Por qué debo completar una oferta?", a: "Las ofertas patrocinadas cubren el coste y mantienen el servicio gratis." },
      { q: "¿Cuánto tarda?", a: "La mayoría tarda de 30s a 2 minutos. Luego se desbloquea al instante." },
    ],
  },
  fr: {
    trustedBy: "Utilisé par",
    unlockedToday: "profils débloqués aujourd'hui",
    liveActivity: "Activité en direct",
    justUnlocked: "vient de débloquer",
    userFrom: "utilisateur de",
    secondsAgo: (n) => `il y a ${n}s`,
    minutesAgo: (n) => `il y a ${n}m`,
    badges: { ssl: "Crypté SSL", anon: "100% Anonyme", noLogin: "Sans connexion", instant: "Déblocage instantané" },
    steps: {
      title: "Comment débloquer — 3 étapes",
      one: "Choisissez une offre (apps & jeux gratuits).",
      two: "Suivez les instructions sur votre téléphone (~30s).",
      three: "Revenez — le profil se débloque immédiatement.",
    },
    guarantee: { title: "100% Sûr et Gratuit", body: "Nous ne demandons jamais votre mot de passe Twitter. Pas de virus. Si une offre ne marche pas, essayez-en une autre." },
    reviewsTitle: "Avis des utilisateurs",
    reviews: [
      { name: "Lucas M.", country: "🇫🇷 FR", text: "A marché du premier coup. Profil débloqué en moins d'une minute." },
      { name: "Emma B.", country: "🇫🇷 FR", text: "J'étais sceptique mais ça marche. Gratuit et rapide." },
      { name: "Yanis K.", country: "🇲🇦 MA", text: "Pas de login, pas de spam. Une offre rapide et c'est fait." },
    ],
    faqTitle: "Questions fréquentes",
    faqs: [
      { q: "C'est vraiment gratuit ?", a: "Oui. Vous complétez une offre sponsorisée au lieu de payer." },
      { q: "Dois-je me connecter à Twitter ?", a: "Non. Nous ne demandons jamais votre mot de passe." },
      { q: "Pourquoi compléter une offre ?", a: "Les offres financent le service, qui reste gratuit." },
      { q: "Combien de temps ça prend ?", a: "La plupart prennent 30s à 2 minutes. Puis déblocage immédiat." },
    ],
  },
  de: {
    trustedBy: "Vertraut von",
    unlockedToday: "Profile heute freigeschaltet",
    liveActivity: "Live-Aktivität",
    justUnlocked: "hat gerade freigeschaltet",
    userFrom: "Nutzer aus",
    secondsAgo: (n) => `vor ${n}s`,
    minutesAgo: (n) => `vor ${n}m`,
    badges: { ssl: "SSL-verschlüsselt", anon: "100% Anonym", noLogin: "Kein Login", instant: "Sofort-Freischaltung" },
    steps: {
      title: "So schaltest du frei — 3 Schritte",
      one: "Tippe ein Angebot (kostenlose Apps & Spiele).",
      two: "Folge der Anleitung auf deinem Handy (~30s).",
      three: "Komm zurück — Profil wird sofort freigeschaltet.",
    },
    guarantee: { title: "100% Sicher & Kostenlos", body: "Wir fragen nie nach deinem Twitter-Passwort. Keine Malware. Wenn ein Angebot nicht klappt, probier ein anderes." },
    reviewsTitle: "Was Nutzer sagen",
    reviews: [
      { name: "Max W.", country: "🇩🇪 DE", text: "Hat sofort funktioniert. Profil in unter einer Minute freigeschaltet." },
      { name: "Lena S.", country: "🇦🇹 AT", text: "War skeptisch, aber es funktioniert wirklich. Kostenlos und schnell." },
      { name: "Tim H.", country: "🇩🇪 DE", text: "Kein Login, kein Spam. Ein schnelles Angebot und fertig." },
    ],
    faqTitle: "Häufige Fragen",
    faqs: [
      { q: "Ist es wirklich kostenlos?", a: "Ja. Du machst ein Sponsor-Angebot statt zu zahlen." },
      { q: "Muss ich mich bei Twitter anmelden?", a: "Nein. Wir fragen nie nach deinem Passwort." },
      { q: "Warum ein Angebot abschließen?", a: "Die Sponsor-Angebote finanzieren den Dienst, damit er kostenlos bleibt." },
      { q: "Wie lange dauert es?", a: "Die meisten 30s bis 2 Minuten. Dann sofortige Freischaltung." },
    ],
  },
  ar: {
    trustedBy: "موثوق من",
    unlockedToday: "ملفات مفتوحة اليوم",
    liveActivity: "النشاط المباشر",
    justUnlocked: "فتح للتو",
    userFrom: "مستخدم من",
    secondsAgo: (n) => `قبل ${n} ث`,
    minutesAgo: (n) => `قبل ${n} د`,
    badges: { ssl: "تشفير SSL", anon: "مجهول 100%", noLogin: "بدون تسجيل دخول", instant: "فتح فوري" },
    steps: {
      title: "كيف تفتح — 3 خطوات",
      one: "اختر عرضاً (تطبيقات وألعاب مجانية).",
      two: "اتبع التعليمات على هاتفك (~30 ث).",
      three: "ارجع — يُفتح الملف فوراً.",
    },
    guarantee: { title: "آمن ومجاني 100%", body: "لا نطلب أبداً كلمة سر تويتر. لا فيروسات. إذا لم يعمل عرض، جرّب آخر." },
    reviewsTitle: "آراء المستخدمين",
    reviews: [
      { name: "أحمد ع.", country: "🇸🇦 SA", text: "عمل من أول مرة. فتحت الملف في أقل من دقيقة." },
      { name: "سارة م.", country: "🇪🇬 EG", text: "كنت متشككة لكنه يعمل فعلاً. مجاني وسريع." },
      { name: "يوسف ك.", country: "🇲🇦 MA", text: "بدون تسجيل دخول وبدون إزعاج. عرض سريع وانتهيت." },
    ],
    faqTitle: "أسئلة شائعة",
    faqs: [
      { q: "هل هو مجاني فعلاً؟", a: "نعم. تكمل عرضاً ممولاً بدل الدفع." },
      { q: "هل أحتاج لتسجيل الدخول لتويتر؟", a: "لا. لا نطلب كلمة السر أبداً." },
      { q: "لماذا أكمل عرضاً؟", a: "العروض الممولة تغطي تكلفة الخدمة وتبقيها مجانية." },
      { q: "كم يستغرق الأمر؟", a: "أغلبها 30 ث إلى دقيقتين. ثم فتح فوري." },
    ],
  },
};

const FALLBACK_NAMES = [
  "Jake", "Mia", "Lucas", "Emma", "Noah", "Sofia", "Liam", "Aria",
  "Diego", "Yuki", "Ahmed", "Lena", "Carlos", "Nina", "Tom", "Sara",
];
const FALLBACK_FLAGS = ["🇺🇸", "🇬🇧", "🇫🇷", "🇩🇪", "🇪🇸", "🇮🇹", "🇵🇹", "🇧🇷", "🇲🇽", "🇸🇦", "🇲🇦", "🇯🇵", "🇰🇷", "🇹🇷", "🇨🇦", "🇦🇺"];

function pick<T>(arr: T[]): T {
  return arr[Math.floor(Math.random() * arr.length)];
}

function getT(lang: string): TLang {
  return T[lang] ?? T.en;
}

/* ─────────────────────────────────────────────
   LIVE ACTIVITY FEED
───────────────────────────────────────────── */
function maskName(first: string) {
  if (first.length <= 2) return first[0] + "***";
  return first[0] + "***" + first[first.length - 1];
}

function maskHandle() {
  const a = "abcdefghijklmnoprstuvwxyz"[Math.floor(Math.random() * 25)];
  const tailPool = ["12", "07", "24", "x", "b", "k", "23", "_", "99", "08", "rr"];
  return a + "***" + tailPool[Math.floor(Math.random() * tailPool.length)];
}

export function LiveActivity({ lang, displayUsername }: { lang: string; displayUsername: string }) {
  const t = getT(lang);
  const [items, setItems] = useState<{ id: number; name: string; flag: string; ago: string; target: string }[]>([]);

  const invalidUsername = !displayUsername || displayUsername === ":username" || displayUsername === "Profile";

  useEffect(() => {
    if (invalidUsername) return;
    const make = () => ({
      id: Date.now() + Math.random(),
      name: maskName(pick(FALLBACK_NAMES)),
      flag: pick(FALLBACK_FLAGS),
      ago: t.secondsAgo(Math.floor(Math.random() * 40) + 8),
      target: maskHandle(),
    });
    setItems([make(), make(), make()]);
    const interval = setInterval(() => {
      setItems((prev) => [make(), ...prev.slice(0, 2)]);
    }, 6500);
    return () => clearInterval(interval);
  }, [lang, invalidUsername]);

  if (invalidUsername) return null;

  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{ background: "hsl(210 15% 7%)", border: "1px solid hsl(210 10% 15%)" }}
    >
      <div
        className="px-4 py-2.5 flex items-center gap-2"
        style={{ borderBottom: "1px solid hsl(210 10% 13%)", background: "hsla(142 71% 45% / 0.05)" }}
      >
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "hsl(142 71% 50%)" }} />
          <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "hsl(142 71% 50%)" }} />
        </span>
        <p className="text-[11px] font-bold text-white/90 uppercase tracking-wider">{t.liveActivity}</p>
      </div>
      <div className="px-4 py-2 relative" style={{ height: 96 }}>
        <AnimatePresence initial={false}>
          {items.map((it, idx) => (
            <motion.div
              key={it.id}
              initial={{ opacity: 0, y: -16 }}
              animate={{ opacity: idx === 2 ? 0.5 : 1, y: idx * 28 }}
              exit={{ opacity: 0, y: 84 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
              className="absolute left-4 right-4 flex items-center gap-2 h-7"
            >
              <p className="text-[12px] text-white/75 leading-snug flex-1 truncate">
                <span className="text-white/90 font-medium">{t.userFrom} </span>
                <span className="text-sm leading-none">{it.flag}</span>
                <span className="text-white/45"> {t.justUnlocked} </span>
                <span className="text-[hsl(204,89%,53%)] font-medium">@{it.target}</span>
              </p>
              <span className="text-[10px] text-white/30 font-medium flex-shrink-0">{it.ago}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   TRUST BADGES
───────────────────────────────────────────── */
export function TrustBadges({ lang }: { lang: string }) {
  const t = getT(lang);
  const items = [
    { icon: Lock, label: t.badges.ssl, color: "hsl(142 71% 45%)" },
    { icon: Eye, label: t.badges.anon, color: "hsl(204 89% 53%)" },
    { icon: UserCheck, label: t.badges.noLogin, color: "hsl(280 70% 60%)" },
    { icon: Zap, label: t.badges.instant, color: "hsl(45 100% 55%)" },
  ];
  return (
    <div className="grid grid-cols-2 gap-2 mb-4">
      {items.map((b, i) => (
        <motion.div
          key={i}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 * i }}
          className="flex items-center gap-2 px-3 py-2.5 rounded-xl"
          style={{ background: "hsl(210 15% 8%)", border: "1px solid hsl(210 10% 15%)" }}
        >
          <b.icon size={14} style={{ color: b.color }} className="flex-shrink-0" />
          <p className="text-[11px] font-bold text-white/85 leading-tight">{b.label}</p>
        </motion.div>
      ))}
    </div>
  );
}

/* ─────────────────────────────────────────────
   STATS BAR (unlocked today)
───────────────────────────────────────────── */
export function StatsBar({ lang }: { lang: string }) {
  const t = getT(lang);
  const [count, setCount] = useState(() => 4800 + Math.floor(Math.random() * 800));
  useEffect(() => {
    const interval = setInterval(() => setCount((c) => c + Math.floor(Math.random() * 3) + 1), 4000);
    return () => clearInterval(interval);
  }, []);
  return (
    <div
      className="flex items-center justify-between px-4 py-3 rounded-2xl mb-4"
      style={{ background: "hsla(204 89% 53% / 0.06)", border: "1px solid hsla(204 89% 53% / 0.18)" }}
    >
      <div className="flex items-center gap-2">
        <Shield size={16} style={{ color: "hsl(204 89% 53%)" }} />
        <p className="text-[12px] text-white/70 font-medium">{t.trustedBy}</p>
      </div>
      <div className="flex items-baseline gap-1.5">
        <motion.span
          key={count}
          initial={{ scale: 1.1, color: "hsl(142 71% 55%)" }}
          animate={{ scale: 1, color: "hsl(0 0% 100%)" }}
          className="text-[15px] font-extrabold"
        >
          {count.toLocaleString()}
        </motion.span>
        <span className="text-[11px] text-white/55 font-medium">{t.unlockedToday}</span>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   STEPS GUIDE
───────────────────────────────────────────── */
export function StepsGuide({ lang }: { lang: string }) {
  const t = getT(lang);
  const steps = [t.steps.one, t.steps.two, t.steps.three];
  return (
    <div
      className="rounded-2xl p-4 mb-4"
      style={{ background: "hsl(210 15% 7%)", border: "1px solid hsl(210 10% 15%)" }}
    >
      <p className="text-[13px] font-bold text-white mb-3">{t.steps.title}</p>
      <div className="space-y-2.5">
        {steps.map((s, i) => (
          <div key={i} className="flex items-start gap-3">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center flex-shrink-0 text-[11px] font-extrabold text-white"
              style={{ background: "hsl(204 89% 53%)" }}
            >
              {i + 1}
            </div>
            <p className="text-[12.5px] text-white/80 leading-snug pt-0.5">{s}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   GUARANTEE CARD
───────────────────────────────────────────── */
export function Guarantee({ lang }: { lang: string }) {
  const t = getT(lang);
  return (
    <div
      className="rounded-2xl p-4 mb-4 flex items-start gap-3"
      style={{ background: "hsla(142 71% 45% / 0.06)", border: "1px solid hsla(142 71% 45% / 0.25)" }}
    >
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
        style={{ background: "hsla(142 71% 45% / 0.15)" }}
      >
        <CheckCircle2 size={20} style={{ color: "hsl(142 71% 55%)" }} />
      </div>
      <div className="flex-1">
        <p className="text-[13px] font-extrabold text-white mb-1">{t.guarantee.title}</p>
        <p className="text-[11.5px] text-white/65 leading-relaxed">{t.guarantee.body}</p>
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   REVIEWS
───────────────────────────────────────────── */
export function Reviews({ lang }: { lang: string }) {
  const t = getT(lang);
  return (
    <div
      className="rounded-2xl p-4 mb-4"
      style={{ background: "hsl(210 15% 7%)", border: "1px solid hsl(210 10% 15%)" }}
    >
      <div className="flex items-center justify-between mb-3">
        <p className="text-[13px] font-bold text-white">{t.reviewsTitle}</p>
        <div className="flex items-center gap-0.5">
          {[0, 1, 2, 3, 4].map((i) => (
            <Star key={i} size={11} fill="hsl(45 100% 55%)" stroke="hsl(45 100% 55%)" />
          ))}
          <span className="text-[11px] text-white/60 ml-1.5 font-bold">4.8</span>
        </div>
      </div>
      <div className="space-y-2.5">
        {t.reviews.map((r, i) => (
          <div
            key={i}
            className="rounded-xl p-3"
            style={{ background: "hsl(210 15% 9%)", border: "1px solid hsl(210 10% 14%)" }}
          >
            <div className="flex items-center justify-between mb-1.5">
              <p className="text-[12px] font-bold text-white">{r.name}</p>
              <div className="flex items-center gap-1">
                <span className="text-[10px] text-white/50">{r.country}</span>
                <div className="flex">
                  {[0, 1, 2, 3, 4].map((s) => (
                    <Star key={s} size={8} fill="hsl(45 100% 55%)" stroke="hsl(45 100% 55%)" />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-[11.5px] text-white/70 leading-snug">"{r.text}"</p>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─────────────────────────────────────────────
   FAQ
───────────────────────────────────────────── */
export function FAQ({ lang }: { lang: string }) {
  const t = getT(lang);
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div
      className="rounded-2xl overflow-hidden mb-4"
      style={{ background: "hsl(210 15% 7%)", border: "1px solid hsl(210 10% 15%)" }}
    >
      <div className="px-4 py-3" style={{ borderBottom: "1px solid hsl(210 10% 13%)" }}>
        <p className="text-[13px] font-bold text-white">{t.faqTitle}</p>
      </div>
      <div className="divide-y" style={{ borderColor: "hsl(210 10% 13%)" }}>
        {t.faqs.map((f, i) => (
          <div key={i} style={{ borderColor: "hsl(210 10% 13%)" }}>
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full px-4 py-3 flex items-center justify-between text-left"
            >
              <p className="text-[12.5px] font-semibold text-white/90 flex-1 pr-2">{f.q}</p>
              <span
                className="text-white/50 text-[14px] flex-shrink-0 transition-transform"
                style={{ transform: open === i ? "rotate(45deg)" : "rotate(0deg)" }}
              >
                +
              </span>
            </button>
            <AnimatePresence>
              {open === i && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="px-4 pb-3 text-[11.5px] text-white/60 leading-relaxed">{f.a}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </div>
  );
}
