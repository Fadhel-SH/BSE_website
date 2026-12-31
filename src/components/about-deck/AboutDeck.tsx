import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { A11y, HashNavigation, Keyboard, Mousewheel } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import gsap from "gsap";
import {
  ChevronLeft,
  ChevronRight,
  List,
  Maximize,
  Minimize,
  Pause,
  Play,
  X,
} from "lucide-react";
import { aboutDeckSlides, type DeckSlide } from "@/data/aboutDeck";
import SlideContent from "@/components/about-deck/DeckSlides";
import { useLanguage } from "@/contexts/LanguageContext";
import "@/styles/bse-blueprint.css";
import "swiper/css";
import "./deck.css";

const AUTOPLAY_MS = 9000;

const AboutDeck = () => {
  const { lang, t } = useLanguage();
  const location = useLocation();
  const rootRef = useRef<HTMLDivElement>(null);
  const swiperRef = useRef<SwiperType | null>(null);
  const [active, setActive] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [autoplay, setAutoplay] = useState(false);
  const [fullscreen, setFullscreen] = useState(false);
  const [stageH, setStageH] = useState<number | undefined>(undefined);
  const reducedMotion = useMemo(
    () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches,
    []
  );

  const slides = useMemo(
    () => aboutDeckSlides.filter((s) => !s.hidden),
    []
  );
  const count = slides.length;

  /* stage height = viewport minus measured header height */
  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      if (header) {
        const bottom = header.getBoundingClientRect().bottom;
        setStageH(Math.max(480, window.innerHeight - bottom - 8));
      }
    };
    measure();
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    const header = document.querySelector("header");
    if (header) ro.observe(header);
    return () => {
      window.removeEventListener("resize", measure);
      ro.disconnect();
    };
  }, []);

  /* deep-link: /about-us#founders → matching slide */
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (!hash || !swiperRef.current) return;
    const idx = slides.findIndex((s) => s.id === hash);
    if (idx >= 0) swiperRef.current.slideTo(idx);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.hash]);

  /* staggered entrance animation on every slide change (GSAP) */
  const playIntro = useCallback(() => {
    if (reducedMotion) return;
    const root = swiperRef.current?.el;
    if (!root) return;
    const activeSlide = root.querySelector<HTMLElement>(".swiper-slide-active");
    if (!activeSlide) return;
    const targets = activeSlide.querySelectorAll<HTMLElement>("[data-animate]");
    gsap.fromTo(
      targets,
      { opacity: 0, y: 22 },
      { opacity: 1, y: 0, duration: 0.65, stagger: 0.07, ease: "power3.out", overwrite: "auto" }
    );
  }, [reducedMotion]);

  const goTo = useCallback(
    (i: number) => swiperRef.current?.slideTo((i + count) % count, 700),
    [count]
  );

  const handleSlideChange = useCallback(
    (s: SwiperType) => {
      setActive(s.activeIndex);
      setMenuOpen(false);
      playIntro();
    },
    [playIntro]
  );

  /* extra keyboard controls: Space, PageUp/Down, Home/End */
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      const sw = swiperRef.current;
      if (!sw) return;
      switch (e.key) {
        case " ":
          e.preventDefault();
          sw.slideNext();
          break;
        case "PageDown":
          e.preventDefault();
          sw.slideNext();
          break;
        case "PageUp":
          e.preventDefault();
          sw.slidePrev();
          break;
        case "Home":
          e.preventDefault();
          sw.slideTo(0);
          break;
        case "End":
          e.preventDefault();
          sw.slideTo(count - 1);
          break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  /* optional autoplay */
  useEffect(() => {
    if (!autoplay || count < 2) return;
    const id = window.setInterval(() => {
      swiperRef.current?.slideNext();
    }, AUTOPLAY_MS);
    return () => window.clearInterval(id);
  }, [autoplay, count]);

  /* fullscreen */
  const toggleFullscreen = useCallback(() => {
    const el = rootRef.current;
    if (!el) return;
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else if (el.requestFullscreen) {
      el.requestFullscreen();
    }
  }, []);

  useEffect(() => {
    const onFs = () => setFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  }, []);

  const slide = slides[active];
  const canFullscreen = typeof document !== "undefined" && Boolean(document.documentElement.requestFullscreen);

  return (
    <div
      ref={rootRef}
      className="about-deck bse-blueprint"
      style={stageH ? { height: stageH } : undefined}
      dir={lang === "ar" ? "rtl" : "ltr"}
    >
      <div className="deck-grid-bg" aria-hidden="true" />

      {/* top: progress + counter */}
      <div className="deck-topbar">
        <div
          className="deck-progress"
          role="progressbar"
          aria-valuemin={1}
          aria-valuemax={count}
          aria-valuenow={active + 1}
          aria-label={t("تقدم العرض", "Presentation progress")}
        >
          <i style={{ width: `${((active + 1) / count) * 100}%` }} />
        </div>
        <span className="deck-counter">
          <span className="cur">{String(active + 1).padStart(2, "0")}</span> / {String(count).padStart(2, "0")}
        </span>
      </div>

      {/* named slide menu — side rail on desktop */}
      <nav className="deck-rail" aria-label={t("قائمة السلايدات", "Slides menu")}>
        {slides.map((s: DeckSlide, i) => (
          <button
            key={s.id}
            type="button"
            onClick={() => goTo(i)}
            className={i === active ? "active" : ""}
            aria-current={i === active ? "true" : undefined}
          >
            <span className="rail-dot" aria-hidden="true" />
            {lang === "ar" ? s.title.ar : s.title.en}
          </button>
        ))}
      </nav>

      {/* stage */}
      <div className="deck-stage">
        <Swiper
          modules={[Keyboard, Mousewheel, HashNavigation, A11y]}
          className="h-full"
          speed={700}
          keyboard={{ enabled: true }}
          mousewheel={{ forceToAxis: true, thresholdDelta: 40, releaseOnEdges: true }}
          hashNavigation={{ watchState: true, replaceState: true }}
          a11y={{ enabled: true }}
          onSwiper={(sw) => {
            swiperRef.current = sw;
            // honour deep link on first mount
            const hash = location.hash.replace("#", "");
            const idx = slides.findIndex((s) => s.id === hash);
            if (idx > 0) sw.slideTo(idx, 0);
            playIntro();
          }}
          onSlideChange={handleSlideChange}
        >
          {slides.map((s) => (
            <SwiperSlide key={s.id} data-hash={s.id}>
              <div className="slide-scroll">
                <SlideContent slide={s} />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* screen-reader announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {slide ? `${t("الشريحة", "Slide")} ${active + 1} ${t("من", "of")} ${count}: ${lang === "ar" ? slide.title.ar : slide.title.en}` : ""}
      </div>

      {/* mobile slide menu drawer */}
      {menuOpen && (
        <div className="deck-drawer" role="dialog" aria-label={t("قائمة السلايدات", "Slides menu")}>
          {slides.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              className={i === active ? "active" : ""}
            >
              <span className="didx">{String(i + 1).padStart(2, "0")}</span>
              {lang === "ar" ? s.title.ar : s.title.en}
            </button>
          ))}
        </div>
      )}

      {/* bottom controls */}
      <div className="deck-controls">
        <button
          type="button"
          className="deck-btn"
          onClick={() => goTo(active - 1)}
          disabled={active === 0}
          aria-label={t("الشريحة السابقة", "Previous slide")}
        >
          <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
          <span className="lbl">{t("السابق", "Prev")}</span>
        </button>

        <button
          type="button"
          className="deck-btn deck-menu-btn"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label={t("قائمة السلايدات", "Slides menu")}
        >
          {menuOpen ? <X className="w-4 h-4" /> : <List className="w-4 h-4" />}
          <span className="lbl">{t("الأقسام", "Sections")}</span>
        </button>

        <button
          type="button"
          className="deck-btn"
          onClick={() => setAutoplay((a) => !a)}
          aria-pressed={autoplay}
          aria-label={autoplay ? t("إيقاف التشغيل التلقائي", "Stop autoplay") : t("تشغيل تلقائي", "Autoplay")}
        >
          {autoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span className="lbl">{autoplay ? t("إيقاف", "Pause") : t("تشغيل", "Play")}</span>
        </button>

        {canFullscreen && (
          <button
            type="button"
            className="deck-btn"
            onClick={toggleFullscreen}
            aria-label={fullscreen ? t("الخروج من ملء الشاشة", "Exit fullscreen") : t("ملء الشاشة", "Fullscreen")}
          >
            {fullscreen ? <Minimize className="w-4 h-4" /> : <Maximize className="w-4 h-4" />}
            <span className="lbl">{fullscreen ? t("تصغير", "Exit") : t("ملء الشاشة", "Fullscreen")}</span>
          </button>
        )}

        <button
          type="button"
          className="deck-btn"
          onClick={() => goTo(active + 1)}
          disabled={active === count - 1}
          aria-label={t("الشريحة التالية", "Next slide")}
        >
          <span className="lbl">{t("التالي", "Next")}</span>
          <ChevronRight className="w-4 h-4 rtl:rotate-180" />
        </button>
      </div>
    </div>
  );
};

export default AboutDeck;
