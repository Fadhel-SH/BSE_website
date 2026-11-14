import { useEffect } from "react";
import { localizedUrl, type LocalizedUrl } from "@/data/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

interface ExternalRedirectProps {
  url: LocalizedUrl;
}

const ExternalRedirect = ({ url }: ExternalRedirectProps) => {
  const { lang, t } = useLanguage();

  useEffect(() => {
    window.location.replace(localizedUrl(url, lang));
  }, [lang, url]);

  return (
    <div className="min-h-screen grid place-items-center bg-background px-6 text-center">
      <div>
        <div className="mx-auto mb-5 h-10 w-10 animate-spin rounded-full border-4 border-primary border-t-transparent" />
        <p className="text-lg font-semibold text-foreground">
          {t("جارٍ تحويلك إلى الموقع المناسب...", "Redirecting you to the right website...")}
        </p>
      </div>
    </div>
  );
};

export default ExternalRedirect;
