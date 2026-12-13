import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ShieldAlert, Smartphone } from "lucide-react";

const MESSAGES: Record<string, { title: string; desc: string; how: string; alt: string; refresh: string }> = {
  en: {
    title: "Ad Blocker Detected",
    desc: "Please disable your ad blocker to continue viewing this profile.",
    how: "Turn off your ad blocker (uBlock, AdBlock, Brave Shields…) for this site, then refresh the page.",
    alt: "Or open this page on another phone / browser without an ad blocker.",
    refresh: "I disabled it — Refresh",
  },
  es: {
    title: "Bloqueador de Anuncios Detectado",
    desc: "Desactiva tu bloqueador de anuncios para continuar viendo este perfil.",
    how: "Apaga tu bloqueador (uBlock, AdBlock, Brave…) para este sitio y recarga la página.",
    alt: "O abre esta página en otro teléfono / navegador sin bloqueador.",
    refresh: "Lo desactivé — Recargar",
  },
  fr: {
    title: "Bloqueur de Publicités Détecté",
    desc: "Veuillez désactiver votre bloqueur de publicités pour voir ce profil.",
    how: "Désactivez votre bloqueur (uBlock, AdBlock, Brave…) sur ce site puis rechargez la page.",
    alt: "Ou ouvrez cette page sur un autre téléphone / navigateur sans bloqueur.",
    refresh: "C'est désactivé — Recharger",
  },
  de: {
    title: "Werbeblocker Erkannt",
    desc: "Bitte deaktiviere deinen Werbeblocker, um dieses Profil zu sehen.",
    how: "Deaktiviere deinen Adblocker (uBlock, AdBlock, Brave…) für diese Seite und lade neu.",
    alt: "Oder öffne diese Seite auf einem anderen Handy / Browser ohne Adblocker.",
    refresh: "Deaktiviert — Neu laden",
  },
  it: {
    title: "Ad Blocker Rilevato",
    desc: "Disattiva il tuo ad blocker per continuare a vedere questo profilo.",
    how: "Disattiva il blocco annunci (uBlock, AdBlock, Brave…) per questo sito e ricarica.",
    alt: "Oppure apri questa pagina su un altro telefono / browser senza ad blocker.",
    refresh: "Disattivato — Ricarica",
  },
  pt: {
    title: "Bloqueador de Anúncios Detectado",
    desc: "Desative seu bloqueador de anúncios para continuar vendo este perfil.",
    how: "Desligue o bloqueador (uBlock, AdBlock, Brave…) para este site e recarregue.",
    alt: "Ou abra esta página em outro telefone / navegador sem bloqueador.",
    refresh: "Desativei — Recarregar",
  },
  tr: {
    title: "Reklam Engelleyici Algılandı",
    desc: "Bu profili görüntülemek için lütfen reklam engelleyicinizi devre dışı bırakın.",
    how: "Bu site için reklam engelleyicinizi kapatın ve sayfayı yenileyin.",
    alt: "Veya bu sayfayı reklam engelleyicisi olmayan başka bir telefonda / tarayıcıda açın.",
    refresh: "Kapattım — Yenile",
  },
  ja: {
    title: "広告ブロッカーを検出",
    desc: "このプロフィールを表示するには広告ブロッカーを無効にしてください。",
    how: "このサイトの広告ブロッカー(uBlock、AdBlock、Brave等)を無効にしてリロードしてください。",
    alt: "または、広告ブロッカーのない別のスマホ/ブラウザで開いてください。",
    refresh: "無効にした — 再読み込み",
  },
  ko: {
    title: "광고 차단기 감지됨",
    desc: "이 프로필을 보려면 광고 차단기를 비활성화하세요.",
    how: "이 사이트에 대한 광고 차단기(uBlock, AdBlock, Brave 등)를 끄고 새로 고침하세요.",
    alt: "또는 광고 차단기가 없는 다른 휴대폰/브라우저에서 이 페이지를 여세요.",
    refresh: "비활성화함 — 새로 고침",
  },
  ar: {
    title: "تم اكتشاف مانع الإعلانات",
    desc: "يرجى تعطيل مانع الإعلانات لمواصلة عرض هذا الملف الشخصي.",
    how: "أوقف مانع الإعلانات (uBlock، AdBlock، Brave…) لهذا الموقع ثم أعد تحميل الصفحة.",
    alt: "أو افتح هذه الصفحة على هاتف / متصفح آخر بدون مانع إعلانات.",
    refresh: "تم التعطيل — إعادة تحميل",
  },
};

async function detectAdBlock(): Promise<boolean> {
  // Method 1: bait element with classes commonly hidden by adblockers
  const bait = document.createElement("div");
  bait.className = "ad-banner ads adsbox ad-placement adsbygoogle pub_300x250";
  bait.style.cssText = "position:absolute;left:-9999px;top:-9999px;width:1px;height:1px;";
  bait.innerHTML = "&nbsp;";
  document.body.appendChild(bait);
  await new Promise((r) => setTimeout(r, 120));
  const blockedByCss =
    bait.offsetParent === null ||
    bait.offsetHeight === 0 ||
    bait.clientHeight === 0 ||
    getComputedStyle(bait).display === "none" ||
    getComputedStyle(bait).visibility === "hidden";
  bait.remove();
  if (blockedByCss) return true;

  // Method 2: fetch a known ad URL
  try {
    await fetch("https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js", {
      method: "HEAD",
      mode: "no-cors",
      cache: "no-store",
    });
    return false;
  } catch {
    return true;
  }
}

interface Props {
  lang?: string;
  forceBlocked?: boolean;
}

export default function AdBlockGuard({ lang = "en", forceBlocked = false }: Props) {
  const [blocked, setBlocked] = useState(false);
  const [checked, setChecked] = useState(false);
  const t = MESSAGES[lang] ?? MESSAGES.en;
  const isRTL = lang === "ar";

  useEffect(() => {
    let cancelled = false;
    detectAdBlock().then((isBlocked) => {
      if (cancelled) return;
      setBlocked(isBlocked);
      setChecked(true);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  const show = forceBlocked || (checked && blocked);
  if (!show) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center p-4"
      dir={isRTL ? "rtl" : "ltr"}
      style={{ background: "rgba(0,0,0,0.92)", backdropFilter: "blur(8px)" }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.92, y: 12 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        className="w-full max-w-md rounded-2xl p-6 text-center"
        style={{
          background: "hsl(210 15% 8%)",
          border: "1px solid hsl(210 10% 18%)",
          boxShadow: "0 20px 60px rgba(0,0,0,0.6)",
        }}
      >
        <div
          className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4"
          style={{ background: "hsla(0 84% 60% / 0.12)", border: "1px solid hsla(0 84% 60% / 0.3)" }}
        >
          <ShieldAlert className="w-8 h-8" style={{ color: "hsl(0 84% 60%)" }} />
        </div>

        <h2 className="text-white text-xl font-bold mb-2">{t.title}</h2>
        <p className="text-white/70 text-sm mb-4">{t.desc}</p>

        <div
          className="rounded-xl p-3 text-left mb-3 text-[12.5px] text-white/80 leading-relaxed"
          style={{ background: "hsl(210 15% 12%)", border: "1px solid hsl(210 10% 18%)" }}
        >
          {t.how}
        </div>

        <div
          className="rounded-xl p-3 mb-5 flex items-start gap-2 text-[12.5px] text-white/80 leading-relaxed text-left"
          style={{ background: "hsla(204 89% 53% / 0.08)", border: "1px solid hsla(204 89% 53% / 0.25)" }}
        >
          <Smartphone className="w-4 h-4 flex-shrink-0 mt-0.5" style={{ color: "hsl(204 89% 53%)" }} />
          <span>{t.alt}</span>
        </div>

        <button
          onClick={() => window.location.reload()}
          className="w-full py-3 rounded-xl text-white font-bold text-sm uppercase tracking-wider"
          style={{ background: "hsl(204 89% 53%)" }}
        >
          {t.refresh}
        </button>
      </motion.div>
    </div>
  );
}
