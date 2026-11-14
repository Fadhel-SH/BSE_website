import { useEffect, useRef, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import {
  Menu,
  X,
  Moon,
  Sun,
  Globe,
  ChevronDown,
  Users,
  ExternalLink,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import MegaMenu from "@/components/MegaMenu";
import { affiliatedSites, localizedUrl, primaryNavItems } from "@/data/navigation";
import bseLogo from "@/assets/bse-logo.png";
import { useLanguage } from "@/contexts/LanguageContext";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);
  const [isMegaOpen, setIsMegaOpen] = useState(false);
  const [isMobileSitesOpen, setIsMobileSitesOpen] = useState(false);
  const { lang, t, toggleLang } = useLanguage();
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const shouldBeDark = savedTheme === "dark" || (!savedTheme && prefersDark);

    setIsDark(shouldBeDark);
    if (shouldBeDark) {
      document.documentElement.classList.add("dark");
    }
  }, []);

  useEffect(() => {
    if (!isMegaOpen) return;

    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setIsMegaOpen(false);
    const onClick = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setIsMegaOpen(false);
      }
    };

    window.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [isMegaOpen]);

  const toggleTheme = () => {
    const newTheme = !isDark;
    setIsDark(newTheme);

    if (newTheme) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  };

  const closeMenus = () => {
    setIsMenuOpen(false);
    setIsMegaOpen(false);
    setIsMobileSitesOpen(false);
  };

  const isActive = (path: string) =>
    path === "/" ? location.pathname === "/" : location.pathname.startsWith(path);

  const navLinkClass = (active: boolean) =>
    `relative px-4 py-2 text-sm font-semibold rounded-full transition-all duration-300 ${
      active
        ? "text-white bg-gradient-to-r from-blue-700 to-blue-600 shadow-lg"
        : "text-gray-700 dark:text-gray-200 hover:text-white hover:bg-gradient-to-r hover:from-blue-700 hover:to-blue-600 dark:hover:from-white dark:hover:to-gray-100 dark:hover:text-blue-700"
    }`;

  return (
    <>
      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="fixed top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-800 via-blue-600 to-blue-800 z-50"
      />

      <motion.header
        ref={headerRef}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="sticky top-4 z-40"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            animate={{ borderRadius: isMegaOpen ? 16 : 9999 }}
            transition={{
              borderRadius: {
                duration: 0.2,
                ease: [0.4, 0, 0.2, 1],
                delay: isMegaOpen ? 0 : 0.28,
              },
            }}
            className="w-full mx-auto bg-white/95 dark:bg-blue-900/95 backdrop-blur-xl shadow-2xl border border-white/20 dark:border-blue-700/50 my-4 relative overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-blue-700/10 via-blue-600/10 to-blue-700/10 animate-pulse" />

            <div className="relative flex items-center justify-between h-16 sm:h-18 lg:h-20 px-4 sm:px-6">
              <div className="flex items-center gap-2 min-w-0">
                <Link
                  to="/"
                  onClick={closeMenus}
                  className="flex items-center gap-2 sm:gap-3 group"
                  aria-label={t("العودة إلى الرئيسية", "Back to home")}
                >
                  <motion.img
                    src={bseLogo}
                    alt="BSE Logo"
                    className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full"
                    whileHover={{ scale: 1.08 }}
                    transition={{ type: "spring", stiffness: 400, damping: 10 }}
                  />
                  <span className="hidden sm:flex flex-col leading-tight min-w-0">
                    <span className="text-sm lg:text-base font-bold text-blue-700 dark:text-blue-100 truncate group-hover:text-blue-800 dark:group-hover:text-blue-300 transition-colors">
                      {t("جمعية المهندسين البحرينية", "Bahrain Society of Engineers")}
                    </span>
                    <span className="text-[11px] lg:text-xs text-muted-foreground truncate">
                      {t("منذ عام 1972", "Since 1972")}
                    </span>
                  </span>
                </Link>
              </div>

              <nav className="hidden md:flex items-center gap-1 flex-shrink-0">
                {primaryNavItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    onClick={() => setIsMegaOpen(false)}
                    className={navLinkClass(isActive(item.path))}
                  >
                    {t(item.ar, item.en)}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={() => setIsMegaOpen((open) => !open)}
                  aria-expanded={isMegaOpen}
                  className={`${navLinkClass(false)} flex items-center gap-1.5 ${
                    isMegaOpen ? "bg-gradient-to-r from-blue-700 to-blue-600 text-white shadow-lg" : ""
                  }`}
                >
                  {t("أقسام الجمعية", "Society Sections")}
                  <ChevronDown className={`w-4 h-4 transition-transform ${isMegaOpen ? "rotate-180" : ""}`} />
                </button>
              </nav>

              <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                <button
                  type="button"
                  onClick={toggleTheme}
                  aria-label={isDark ? t("الوضع الفاتح", "Light mode") : t("الوضع الداكن", "Dark mode")}
                  className="p-2 rounded-full hover:bg-muted transition-colors"
                >
                  {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </button>

                <button
                  type="button"
                  onClick={toggleLang}
                  aria-label={lang === "ar" ? "Switch to English" : "التبديل إلى العربية"}
                  className="flex items-center gap-1 px-2 py-1.5 rounded-full hover:bg-muted transition-colors text-sm font-semibold"
                >
                  <Globe className="w-4 h-4" />
                  {lang === "ar" ? "EN" : "AR"}
                </button>

                <Button asChild className="hidden lg:inline-flex bg-gradient-to-r from-blue-700 to-blue-600 hover:from-blue-800 hover:to-blue-700 text-white rounded-full px-4 py-2 text-sm font-semibold shadow-lg">
                  <a href="/#membership" onClick={closeMenus} className="flex items-center gap-2">
                    <Users className="w-4 h-4" />
                    {t("مركز العضوية", "Membership Center")}
                  </a>
                </Button>

                <button
                  type="button"
                  onClick={() => setIsMenuOpen((open) => !open)}
                  aria-label={isMenuOpen ? t("إغلاق القائمة", "Close menu") : t("فتح القائمة", "Open menu")}
                  aria-expanded={isMenuOpen}
                  className="md:hidden p-2 rounded-full hover:bg-muted transition-colors"
                >
                  {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <MegaMenu open={isMegaOpen} onClose={() => setIsMegaOpen(false)} />
          </motion.div>
        </div>
      </motion.header>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden border-t border-border bg-white/95 dark:bg-blue-900/95 backdrop-blur-xl"
          >
            <nav className="px-4 py-4 space-y-2">
              {primaryNavItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  onClick={closeMenus}
                  className={`block rounded-xl px-4 py-3 text-sm font-semibold transition-colors ${
                    isActive(item.path)
                      ? "bg-blue-600 text-white"
                      : "bg-muted/60 text-foreground hover:bg-muted"
                  }`}
                >
                  {t(item.ar, item.en)}
                </Link>
              ))}

              <button
                type="button"
                onClick={() => setIsMobileSitesOpen((open) => !open)}
                aria-expanded={isMobileSitesOpen}
                className="w-full flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold bg-muted/60 hover:bg-muted transition-colors"
              >
                {t("أقسام الجمعية", "Society Sections")}
                <ChevronDown className={`w-4 h-4 transition-transform ${isMobileSitesOpen ? "rotate-180" : ""}`} />
              </button>

              <AnimatePresence initial={false}>
                {isMobileSitesOpen && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-3 pt-1">
                      {affiliatedSites.map((site) => (
                        <div key={site.id} className="rounded-xl border border-border p-3">
                          <a
                            href={localizedUrl(site.url, lang)}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={closeMenus}
                            className="flex items-center gap-3 mb-2"
                          >
                            <img src={site.logo} alt={t(site.ar, site.en)} className="w-9 h-9 rounded-full object-contain bg-card p-1 ring-1 ring-border" />
                            <span className="flex-1 min-w-0">
                              <span className="block text-sm font-bold text-primary truncate">{t(site.ar, site.en)}</span>
                              <span className="block text-[11px] text-muted-foreground truncate">{t(site.descAr, site.descEn)}</span>
                            </span>
                            <ExternalLink className="w-4 h-4 text-muted-foreground" />
                          </a>
                          <div className="space-y-1">
                            {site.links.slice(1).map((link, index) => (
                              <a
                                key={`${site.id}-${link.en}-${index}`}
                                href={localizedUrl(link.url, lang)}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={closeMenus}
                                className="block rounded-lg px-3 py-2 text-xs text-muted-foreground hover:bg-muted hover:text-primary transition-colors"
                              >
                                {t(link.ar, link.en)}
                              </a>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <Button asChild className="w-full bg-gradient-to-r from-blue-700 to-blue-600 text-white rounded-full">
                <a href="/#membership" onClick={closeMenus} className="flex items-center justify-center gap-2">
                  <Users className="w-4 h-4" />
                  {t("مركز العضوية", "Membership Center")}
                </a>
              </Button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
