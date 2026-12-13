import { Helmet } from "react-helmet-async";
import { LANG_CODES } from "@/i18n/config";
import { useLocale } from "@/hooks/useLocale";

const SITE = "https://tweetgoon.net";

interface Props {
  path?: string; // path WITHOUT language prefix, e.g. "/", "/about"
}

export const Hreflang = ({ path }: Props) => {
  const { stripped } = useLocale();
  const p = path ?? stripped;
  const clean = p === "/" ? "" : p;

  return (
    <Helmet>
      {LANG_CODES.map((code) => {
        const url = code === "en" ? `${SITE}${clean || "/"}` : `${SITE}/${code}${clean}`;
        return <link key={code} rel="alternate" hrefLang={code} href={url} />;
      })}
      <link rel="alternate" hrefLang="x-default" href={`${SITE}${clean || "/"}`} />
    </Helmet>
  );
};
