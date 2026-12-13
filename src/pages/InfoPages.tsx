import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { LANG_CODES, type LangCode } from "@/i18n/config";
import { useLocale } from "@/hooks/useLocale";
import { LanguageSwitcher } from "@/components/LanguageSwitcher";
import { Hreflang } from "@/components/Hreflang";

const SITE = "https://tweetgoon.net";

const XIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

interface InfoPageProps {
  pageKey: "about" | "contact" | "privacy" | "terms" | "disclaimer";
  children: React.ReactNode;
}

const InfoPage = ({ pageKey, children }: InfoPageProps) => {
  const { lang } = useParams<{ lang?: string }>();
  if (lang && !LANG_CODES.includes(lang as LangCode)) {
    return <Navigate to="/404" replace />;
  }
  const { t, i18n } = useTranslation();
  const { current, localePath } = useLocale();

  const path = `/${pageKey}`;
  const canonical = current === "en" ? `${SITE}${path}` : `${SITE}/${current}${path}`;

  return (
    <>
      <Helmet>
        <html lang={current} dir={i18n.dir(current)} />
        <title>{t(`info.${pageKey}.metaTitle`)}</title>
        <meta name="description" content={t(`info.${pageKey}.metaDescription`)} />
        <link rel="canonical" href={canonical} />
        <meta property="og:locale" content={current} />
      </Helmet>
      <Hreflang path={path} />

      <div className="min-h-screen bg-background">
        <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
          <div className="container mx-auto px-4 py-3 flex items-center justify-between">
            <Link to={localePath("/")} className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-2xl bg-foreground flex items-center justify-center">
                <XIcon className="w-4 h-4 text-background" />
              </div>
              <span className="font-bold text-xl text-foreground tracking-tight">TweetGoon</span>
            </Link>
            <div className="flex items-center gap-3">
              <LanguageSwitcher compact />
              <Link to="/viewer" className="text-sm font-semibold bg-primary text-primary-foreground px-4 py-2 rounded-full hover:bg-primary/90 transition-colors">
                {t("nav.openViewer")}
              </Link>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-12 max-w-3xl">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-8">{t(`info.${pageKey}.title`)}</h1>
          <div className="prose prose-lg max-w-none text-muted-foreground space-y-4">{children}</div>
        </div>

        <footer className="py-8 border-t border-border">
          <div className="container mx-auto px-4 text-center">
            <p className="text-xs text-muted-foreground/60">© {new Date().getFullYear()} TweetGoon — All Rights Reserved.</p>
          </div>
        </footer>
      </div>
    </>
  );
};

const T = ({ k }: { k: string }) => {
  const { t } = useTranslation();
  return <>{t(k)}</>;
};

export const About = () => (
  <InfoPage pageKey="about">
    <p><T k="info.about.p1" /></p>
    <p><T k="info.about.p2" /></p>
    <p><T k="info.about.p3" /></p>
    <p><T k="info.about.p4" /></p>
  </InfoPage>
);

export const Contact = () => {
  const { t } = useTranslation();
  return (
    <InfoPage pageKey="contact">
      <p>{t("info.contact.p1")}</p>
      <p><strong>{t("info.contact.email")}:</strong> contact@tweetgoon.net</p>
      <p><strong>{t("info.contact.responseTime")}:</strong> {t("info.contact.responseTimeValue")}</p>
      <p>{t("info.contact.techNote")}</p>
    </InfoPage>
  );
};

export const Privacy = () => {
  const { t } = useTranslation();
  return (
    <InfoPage pageKey="privacy">
      <p><strong>{t("info.privacy.lastUpdated")}</strong></p>
      <p>{t("info.privacy.intro")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.privacy.h1")}</h2>
      <p>{t("info.privacy.p1")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.privacy.h2")}</h2>
      <p>{t("info.privacy.p2")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.privacy.h3")}</h2>
      <p>{t("info.privacy.p3")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.privacy.h4")}</h2>
      <p>{t("info.privacy.p4")}</p>
    </InfoPage>
  );
};

export const Terms = () => {
  const { t } = useTranslation();
  return (
    <InfoPage pageKey="terms">
      <p><strong>{t("info.terms.lastUpdated")}</strong></p>
      <p>{t("info.terms.intro")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.terms.h1")}</h2>
      <p>{t("info.terms.p1")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.terms.h2")}</h2>
      <p>{t("info.terms.p2")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.terms.h3")}</h2>
      <p>{t("info.terms.p3")}</p>
      <h2 className="text-xl font-bold text-foreground">{t("info.terms.h4")}</h2>
      <p>{t("info.terms.p4")}</p>
    </InfoPage>
  );
};

export const Disclaimer = () => (
  <InfoPage pageKey="disclaimer">
    <p><T k="info.disclaimer.p1" /></p>
    <p><T k="info.disclaimer.p2" /></p>
    <p><T k="info.disclaimer.p3" /></p>
    <p><T k="info.disclaimer.p4" /></p>
  </InfoPage>
);
