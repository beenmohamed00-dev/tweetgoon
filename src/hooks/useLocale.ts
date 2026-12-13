import { useEffect } from "react";
import { useTranslation } from "react-i18next";
import { useParams, useLocation } from "react-router-dom";
import { LANG_CODES, isRTL, type LangCode } from "@/i18n/config";

export const useLocale = () => {
  const { lang } = useParams<{ lang?: string }>();
  const { i18n } = useTranslation();
  const location = useLocation();

  const current: LangCode = (LANG_CODES.includes((lang || "") as LangCode)
    ? lang
    : "en") as LangCode;

  useEffect(() => {
    if (i18n.language !== current) i18n.changeLanguage(current);
    document.documentElement.lang = current;
    document.documentElement.dir = isRTL(current) ? "rtl" : "ltr";
  }, [current, i18n]);

  // Path without lang prefix (always starts with /)
  const stripped = (() => {
    const parts = location.pathname.split("/").filter(Boolean);
    if (parts[0] && LANG_CODES.includes(parts[0] as LangCode)) parts.shift();
    return "/" + parts.join("/");
  })();

  const localePath = (path: string, target?: LangCode) => {
    const code = target ?? current;
    const clean = path.startsWith("/") ? path : "/" + path;
    if (code === "en") return clean === "/" ? "/" : clean;
    return clean === "/" ? `/${code}` : `/${code}${clean}`;
  };

  return { current, stripped, localePath };
};
