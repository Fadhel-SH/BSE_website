import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowLeft, ArrowRight, ExternalLink, Globe } from "lucide-react";
import { affiliatedSites, localizedUrl } from "@/data/navigation";
import { useLanguage } from "@/contexts/LanguageContext";

interface MegaMenuProps {
  open: boolean;
  onClose: () => void;
}

/** Expanded navigation surface for the society's affiliated sections */
const MegaMenu = ({ open, onClose }: MegaMenuProps) => {
  const { lang, t } = useLanguage();
  const Arrow = lang === "ar" ? ArrowLeft : ArrowRight;

  return (
    <AnimatePresence initial={false}>
      {open && (
        <motion.div
          key="mega"
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "auto", opacity: 1 }}
          exit={{ height: 0, opacity: 0 }}
          transition={{
            height: { duration: open ? 0.48 : 0.3, delay: open ? 0.2 : 0, ease: [0.22, 1, 0.36, 1] },
            opacity: { duration: open ? 0.3 : 0.18, delay: open ? 0.28 : 0 }
          }}
          className="relative overflow-hidden"
        >
          <div className="border-t border-border/60 px-5 sm:px-8 py-6 md:py-8">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-lg font-bold text-foreground flex items-center gap-2">
                  <Globe className="w-5 h-5 text-primary" />
                  {t("أقسام الجمعية", "Society Sections")}
                </h2>
                <p className="text-sm text-muted-foreground mt-1">
                  {t("انتقل مباشرة إلى أبرز روابط كل موقع تابع للجمعية", "Jump directly to the top links of each affiliated Society website")}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label={t("إغلاق القائمة", "Close menu")}
                className="p-2 rounded-full hover:bg-muted transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
              {affiliatedSites.map((site, siteIndex) => (
                <motion.section
                  key={site.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * siteIndex }}
                  className="rounded-2xl border border-border bg-card/80 p-4 hover:border-primary/40 transition-colors"
                >
                  <a
                    href={localizedUrl(site.url, lang)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={onClose}
                    className="group flex items-center gap-3 mb-4"
                  >
                    <img
                      src={site.logo}
                      alt={t(site.ar, site.en)}
                      width={44}
                      height={44}
                      loading="lazy"
                      className="w-11 h-11 rounded-full object-contain bg-background p-1 ring-1 ring-border"
                    />
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-bold text-primary truncate group-hover:text-primary/80 transition-colors">
                        {t(site.ar, site.en)}
                      </span>
                      <span className="block text-[11px] text-muted-foreground truncate">
                        {t(site.descAr, site.descEn)}
                      </span>
                    </span>
                    <ExternalLink className="w-3.5 h-3.5 text-muted-foreground opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </a>

                  <ul className="space-y-1 border-t border-border/70 pt-3">
                    {site.links.map((link, linkIndex) => (
                      <li key={`${site.id}-${link.en}-${linkIndex}`}>
                        <a
                          href={localizedUrl(link.url, lang)}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={onClose}
                          className="group flex items-center gap-2 rounded-lg px-2 py-1.5 text-sm text-muted-foreground hover:bg-muted/70 hover:text-primary transition-colors"
                        >
                          <Arrow className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                          <span className="min-w-0">
                            <span className="block truncate font-medium">{t(link.ar, link.en)}</span>
                            {(lang === "ar" ? link.descAr : link.descEn) && (
                              <span className="block truncate text-[10px] text-muted-foreground/80">
                                {t(link.descAr || "", link.descEn || "")}
                              </span>
                            )}
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </motion.section>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default MegaMenu;
