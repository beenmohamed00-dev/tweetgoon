import React from "react";
import { Helmet } from "react-helmet-async";
import { Link, Navigate, useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { Eye, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { LANG_CODES, type LangCode } from "@/i18n/config";

const SITE = "https://tweetgoon.net";

const Index = () => {
  const { lang } = useParams<{ lang?: string }>();
  if (lang && !LANG_CODES.includes(lang as LangCode)) {
    return <Navigate to="/404" replace />;
  }

  const canonical = lang && lang !== "en" ? `${SITE}/${lang}` : `${SITE}/`;

  return (
    <>
      <Helmet>
        <title>TweetGoon — Best Twitter X Viewer Official Website</title>
        <meta name="description" content="TweetGoon — the best Twitter/X private profile viewer. Official website." />
        <link rel="canonical" href={canonical} />
      </Helmet>

      <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 text-center">
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-center gap-6"
        >
          <img src="/images/logo.png" alt="TweetGoon" className="w-20 h-20" />

          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight text-foreground">
            TweetGoon
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground max-w-xl">
            Best Twitter X Viewer — Official Website
          </p>

          <Link to="/viewer">
            <Button
              size="lg"
              className="rounded-full bg-primary text-primary-foreground font-bold text-lg px-10 py-7 hover:bg-primary/90 shadow-xl shadow-primary/25"
            >
              <Eye className="w-5 h-5 mr-2" />
              View Private tw Now
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
          </Link>
        </motion.div>
      </div>
    </>
  );
};

export default Index;
