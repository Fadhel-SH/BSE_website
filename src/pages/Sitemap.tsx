import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { affiliatedSites, localizedUrl, primaryNavItems } from "@/data/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { ArrowRight, ArrowLeft, ExternalLink, FileText, Globe, Home, Users } from "lucide-react";

const Sitemap = () => {
  const { lang, t } = useLanguage();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <main className="pt-24 pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <h1 className="text-4xl lg:text-5xl font-bold text-foreground mb-4">
              {t("خريطة الموقع", "Sitemap")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              {t("تصفح الصفحات الرئيسية وروابط أقسام جمعية المهندسين البحرينية", "Browse the main pages and sections of the Bahrain Society of Engineers")}
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="lg:col-span-2 bg-card border border-border rounded-2xl p-6 shadow-lg"
            >
              <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                <FileText className="w-5 h-5 text-primary" />
                {t("التنقل الرئيسي", "Main Navigation")}
              </h2>

              <div className="grid sm:grid-cols-2 gap-3">
                {primaryNavItems.map((item, index) => (
                  <motion.a
                    key={item.path}
                    href={item.path}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.4, delay: 0.15 + index * 0.05 }}
                    className="flex items-center gap-3 rounded-xl border border-border p-4 hover:border-primary/50 hover:bg-muted/50 transition-colors"
                  >
                    <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                      <Home className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-bold text-foreground truncate">{t(item.ar, item.en)}</div>
                      <div className="text-xs text-muted-foreground truncate">{item.path}</div>
                    </div>
                    <Arrow className="w-4 h-4 text-muted-foreground ms-auto shrink-0" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="bg-card border border-border rounded-2xl p-6 shadow-lg"
              >
                <h2 className="text-xl font-bold text-foreground mb-6 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  {t("أقسام الجمعية", "Society Sections")}
                </h2>

                <div className="space-y-4">
                  {affiliatedSites.map((site, index) => (
                    <motion.div
                      key={site.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                      className="rounded-xl border border-border overflow-hidden"
                    >
                      <a
                        href={localizedUrl(site.url, lang)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-3 p-3 bg-muted/40 hover:bg-muted transition-colors"
                      >
                        <img src={site.logo} alt={t(site.ar, site.en)} className="w-10 h-10 rounded-full object-contain bg-card p-1 ring-1 ring-border" />
                        <div className="min-w-0 flex-1">
                          <div className="font-bold text-foreground text-sm truncate">{t(site.ar, site.en)}</div>
                          <div className="text-xs text-muted-foreground truncate">{t(site.descAr, site.descEn)}</div>
                        </div>
                        <ExternalLink className="w-4 h-4 text-muted-foreground shrink-0" />
                      </a>
                      <ul className="p-3 pt-0 space-y-1">
                        {site.links.slice(1).map((link, linkIndex) => (
                          <li key={`${site.id}-${link.en}-${linkIndex}`}>
                            <a
                              href={localizedUrl(link.url, lang)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted/60 hover:text-primary transition-colors"
                            >
                              <Arrow className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{t(link.ar, link.en)}</span>
                            </a>
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.45 }}
                className="bg-gradient-to-br from-primary to-primary/80 text-primary-foreground rounded-2xl p-6 shadow-lg"
              >
                <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Users className="w-5 h-5" />
                  {t("إحصائيات سريعة", "Quick Stats")}
                </h2>
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">{t("الصفحات الداخلية", "Internal Pages")}</span>
                    <span className="font-bold text-2xl">{primaryNavItems.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">{t("أقسام الجمعية", "Society Sections")}</span>
                    <span className="font-bold text-2xl">{affiliatedSites.length}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-primary-foreground/80">{t("إجمالي الروابط", "Total Links")}</span>
                    <span className="font-bold text-2xl">
                      {primaryNavItems.length + affiliatedSites.reduce((acc, site) => acc + site.links.length, 0)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Sitemap;
