import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, ArrowRight, ArrowLeft, ChevronLeft, ChevronRight, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CoinLogo3D from '@/components/CoinLogo3D';
import heroSkyline from '@/assets/hero-skyline.jpg';
import heroConference from '@/assets/hero-conference.jpg';
import heroTraining from '@/assets/hero-training.jpg';
import heroAward from '@/assets/hero-award.jpg';
import bseLogo from '@/assets/bse-logo.png';
import { externalUrls, localizedUrl } from '@/data/navigation';
import { useLanguage } from '@/contexts/LanguageContext';

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const { lang, t } = useLanguage();
  const Arrow = lang === 'ar' ? ArrowLeft : ArrowRight;

  const slides = [
    {
      id: 1,
      titleAr: 'جمعية المهندسين البحرينية',
      titleEn: 'Bahrain Society of Engineers',
      subAr: 'المنظمة المهنية الرائدة في مملكة البحرين',
      subEn: 'The leading professional organisation in the Kingdom of Bahrain',
      descAr: 'منذ عام 1972، تجمع الجمعية مهندسي البحرين من مختلف التخصصات لدعم المهنة والتنمية الوطنية والتمثيل المهني.',
      descEn: 'Since 1972, the Society brings together Bahraini engineers across disciplines to support the profession, national development and professional representation.',
      background: heroSkyline,
      dateAr: 'منذ عام 1972', dateEn: 'Since 1972',
      locAr: 'مملكة البحرين', locEn: 'Kingdom of Bahrain',
      hlAr: ['+5000 عضو', '+50 شريك', '+200 فعالية', '50 سنة خبرة'],
      hlEn: ['5000+ members', '50+ partners', '200+ events', '50 years of expertise'],
      ctaAr: 'استكشف الجمعية', ctaEn: 'Explore the Society', href: '/about-us',
      secondaryAr: 'تواصل معنا', secondaryEn: 'Contact us', secondaryHref: '/contact',
      barAr: 'الجمعية', barEn: 'Society', logo: bseLogo, accent: '#2563eb',
      links: [
        { ar: 'عن الجمعية', en: 'About Us', href: '/about-us' },
        { ar: 'اللجان', en: 'Committees', href: '/committees' },
        { ar: 'اتصل بنا', en: 'Contact Us', href: '/contact' },
      ],
    },
    {
      id: 2,
      titleAr: 'مركز التدريب BSE',
      titleEn: 'BSE Training Center',
      subAr: 'برامج تدريبية معتمدة للمهندسين',
      subEn: 'Accredited engineering training programs',
      descAr: 'مركز متخصص يقدم دورات وشهادات مهنية معتمدة دولياً لتطوير مهارات المهندسين والمتخصصين.',
      descEn: 'A specialised centre offering internationally accredited courses and professional certifications that develop engineers’ skills.',
      background: heroTraining,
      dateAr: 'منذ عام 2002', dateEn: 'Since 2002',
      locAr: 'المنامة، البحرين', locEn: 'Manama, Bahrain',
      hlAr: ['دورات معتمدة', 'شهادات مهنية', 'تدريب عملي', 'مدربون خبراء'],
      hlEn: ['Accredited courses', 'Certifications', 'Hands-on training', 'Expert trainers'],
      ctaAr: 'تصفح الدورات', ctaEn: 'Browse courses', href: localizedUrl(externalUrls.training.courses, lang),
      secondaryAr: 'عن المركز', secondaryEn: 'About the center', secondaryHref: localizedUrl(externalUrls.training.about, lang),
      barAr: 'مركز التدريب', barEn: 'Training Center', logo: '/training-logo.png', accent: '#0d9488',
      links: [
        { ar: 'الدورات التدريبية', en: 'Training Courses', href: localizedUrl(externalUrls.training.courses, lang) },
        { ar: 'عن المركز', en: 'About the Center', href: localizedUrl(externalUrls.training.about, lang) },
        { ar: 'التسجيل', en: 'Registration', href: localizedUrl(externalUrls.training.registration, lang) },
      ],
    },
    {
      id: 3,
      titleAr: 'BSE Event',
      titleEn: 'BSE Event',
      subAr: 'فعاليات ومؤتمرات الجمعية',
      subEn: 'Society events and conferences',
      descAr: 'منصة فعاليات الجمعية ومؤتمراتها ولقاءاتها المهنية التي تجمع المهندسين والخبراء من مختلف التخصصات.',
      descEn: 'The Society’s hub for events, conferences and professional gatherings connecting engineers and experts across disciplines.',
      background: heroConference,
      dateAr: 'فعاليات مستمرة', dateEn: 'Year-round events',
      locAr: 'مملكة البحرين', locEn: 'Kingdom of Bahrain',
      hlAr: ['مؤتمرات', 'ورش عمل', 'لقاءات مهنية', 'فعاليات سنوية'],
      hlEn: ['Conferences', 'Workshops', 'Professional meetups', 'Annual events'],
      ctaAr: 'زيارة موقع الفعاليات', ctaEn: 'Visit events site', href: localizedUrl(externalUrls.event.home, lang),
      secondaryAr: 'المؤتمرات القادمة', secondaryEn: 'Upcoming conferences', secondaryHref: localizedUrl(externalUrls.bse.conferences, lang),
      barAr: 'الفعاليات', barEn: 'Events', logo: bseLogo, accent: '#7c3aed',
      links: [
        { ar: 'موقع الفعاليات', en: 'Events Hub', href: localizedUrl(externalUrls.event.home, lang) },
        { ar: 'الفعاليات والأنشطة', en: 'Events & Activities', href: localizedUrl(externalUrls.bse.eventsActivities, lang) },
        { ar: 'المؤتمرات', en: 'Conferences', href: localizedUrl(externalUrls.bse.conferences, lang) },
      ],
    },
    {
      id: 4,
      titleAr: 'المركز الإعلامي BSE',
      titleEn: 'BSE Media Center',
      subAr: 'أخبار ومجلات وإصدارات هندسية',
      subEn: 'Engineering news, magazines and publications',
      descAr: 'تابع آخر أخبار الجمعية، ومجلة المهندس، والمهندس تايمز، والتغطيات الرسمية للقطاع الهندسي.',
      descEn: 'Follow the Society’s latest news, Al Mohandis Magazine, Al Mohandis Times and official engineering-sector coverage.',
      background: heroSkyline,
      dateAr: 'تحديث مستمر', dateEn: 'Always updated',
      locAr: 'bse.bh', locEn: 'bse.bh',
      hlAr: ['أخبار', 'مجلة المهندس', 'المهندس تايمز', 'إصدارات'],
      hlEn: ['News', 'Al Mohandis Magazine', 'Al Mohandis Times', 'Publications'],
      ctaAr: 'آخر الأخبار', ctaEn: 'Latest news', href: localizedUrl(externalUrls.bse.news, lang),
      secondaryAr: 'مجلة المهندس', secondaryEn: 'Al Mohandis Magazine', secondaryHref: localizedUrl(externalUrls.bse.magazine, lang),
      barAr: 'المركز الإعلامي', barEn: 'Media Center', logo: bseLogo, accent: '#0284c7',
      links: [
        { ar: 'آخر الأخبار', en: 'Latest News', href: localizedUrl(externalUrls.bse.news, lang) },
        { ar: 'مجلة المهندس', en: 'Al Mohandis Magazine', href: localizedUrl(externalUrls.bse.magazine, lang) },
        { ar: 'المهندس تايمز', en: 'Al Mohandis Times', href: localizedUrl(externalUrls.bse.times, lang) },
      ],
    },
    {
      id: 5,
      titleAr: 'جائزة BSE',
      titleEn: 'BSE Award',
      subAr: 'تكريم المهندسين والمشاريع المتميزة',
      subEn: 'Recognising outstanding engineers and projects',
      descAr: 'جائزة جمعية المهندسين البحرينية تحتفي بالمهندسين المتميزين وأفضل مشاريع التخرج والإنجازات الحياتية.',
      descEn: 'The Bahrain Society of Engineers Award honours distinguished engineers, top graduation projects and lifetime achievements.',
      background: heroAward,
      dateAr: 'النسخة السابعة 2026', dateEn: '7th Edition 2026',
      locAr: 'مملكة البحرين', locEn: 'Kingdom of Bahrain',
      hlAr: ['المهندس المتميز', 'أفضل مشروع تخرج', 'إنجاز مدى الحياة', 'تكريم سنوي'],
      hlEn: ['Distinguished Engineer', 'Best Graduation Project', 'Life Achievement', 'Annual honours'],
      ctaAr: 'عن الجائزة', ctaEn: 'About the award', href: localizedUrl(externalUrls.award.home, lang),
      secondaryAr: 'التقديم الآن', secondaryEn: 'Apply now', secondaryHref: localizedUrl(externalUrls.award.distinguishedEngineer, lang),
      barAr: 'جائزة BSE', barEn: 'BSE Award', logo: '/award-logo.png', accent: '#d97706',
      links: [
        { ar: 'عن الجائزة', en: 'About the Award', href: localizedUrl(externalUrls.award.home, lang) },
        { ar: 'المهندس المتميز', en: 'Distinguished Engineer', href: localizedUrl(externalUrls.award.distinguishedEngineer, lang) },
        { ar: 'أفضل مشروع تخرج', en: 'Best Graduation Project', href: localizedUrl(externalUrls.award.bestGraduationProject, lang) },
      ],
    },
  ];

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => setCurrentSlide((p) => (p + 1) % slides.length), 6000);
    return () => clearInterval(timer);
  }, [isHovered, slides.length]);

  const s = slides[currentSlide];

  const renderCta = (href: string, label: string, primary = true) => {
    const external = href.startsWith('http');
    const content = (
      <span className="flex items-center gap-2">
        {label}
        <Arrow className="w-5 h-5" />
      </span>
    );

    if (primary) {
      return (
        <Button asChild size="lg" className="rounded-full px-8 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800 text-white">
          {external ? (
            <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
              {content}
            </a>
          ) : (
            <Link to={href} className="flex items-center gap-2">
              {content}
            </Link>
          )}
        </Button>
      );
    }

    return (
      <Button asChild size="lg" variant="outline" className="rounded-full px-8 border-2 border-white/40 bg-transparent text-white hover:bg-white hover:text-blue-900">
        {external ? (
          <a href={href} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2">
            {content}
          </a>
        ) : (
          <Link to={href} className="flex items-center gap-2">
            {content}
          </Link>
        )}
      </Button>
    );
  };

  return (
    <section
      className="relative min-h-[92vh] overflow-hidden bg-gradient-to-br from-blue-950 via-blue-900 to-indigo-950"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={s.id}
          initial={{ opacity: 0, scale: 1.08 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: 'easeInOut' }}
          className="absolute inset-0"
        >
          <img src={s.background} alt="" aria-hidden="true" className="w-full h-full object-cover brightness-[0.35]" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        </motion.div>
      </AnimatePresence>

      <button
        onClick={() => setCurrentSlide((p) => (p - 1 + slides.length) % slides.length)}
        aria-label={t('الشريحة السابقة', 'Previous slide')}
        className="absolute start-3 top-1/2 -translate-y-1/2 z-20 text-white/80 hover:text-white transition-colors"
      >
        <ChevronLeft className="w-8 h-8 rtl:rotate-180" />
      </button>
      <button
        onClick={() => setCurrentSlide((p) => (p + 1) % slides.length)}
        aria-label={t('الشريحة التالية', 'Next slide')}
        className="absolute end-3 top-1/2 -translate-y-1/2 z-20 text-white/80 hover:text-white transition-colors"
      >
        <ChevronRight className="w-8 h-8 rtl:rotate-180" />
      </button>

      <div className="relative z-10 max-w-7xl mx-auto px-4 pt-24 pb-56 min-h-[92vh] grid lg:grid-cols-[1.3fr_1fr] gap-10 items-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={s.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.7 }}
            className="text-white text-start"
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">{t(s.titleAr, s.titleEn)}</h1>
            <h2 className="text-xl md:text-2xl mb-4 text-blue-200 font-semibold">{t(s.subAr, s.subEn)}</h2>
            <p className="text-base md:text-xl mb-8 max-w-2xl text-gray-200">{t(s.descAr, s.descEn)}</p>

            <div className="flex flex-wrap gap-6 mb-6 text-sm md:text-base">
              <span className="flex items-center gap-2"><Calendar className="w-5 h-5" />{t(s.dateAr, s.dateEn)}</span>
              <span className="flex items-center gap-2"><MapPin className="w-5 h-5" />{t(s.locAr, s.locEn)}</span>
            </div>

            <div className="flex flex-wrap gap-3 mb-8">
              {(lang === 'ar' ? s.hlAr : s.hlEn).map((h) => (
                <span key={h} className="bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 text-sm">
                  {h}
                </span>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              {renderCta(s.href, t(s.ctaAr, s.ctaEn), true)}
              {s.secondaryHref && renderCta(s.secondaryHref, t(s.secondaryAr, s.secondaryEn), false)}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="hidden lg:flex justify-center">
          <motion.div
            key={`coin-${s.id}`}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <CoinLogo3D size={320} logo={s.logo} accent={s.accent} />
          </motion.div>
        </div>
      </div>

      {/* bottom fade spanning the full width of the slider */}
      <div
        className="absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/85 via-black/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* section quick links + selector */}
      <div className="absolute inset-x-0 bottom-0 z-20 pb-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col items-center gap-4 pointer-events-none">
          <AnimatePresence mode="wait">
            <motion.div
              key={`links-${s.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
              className="pointer-events-auto flex flex-wrap justify-center gap-2"
            >
              {s.links.map((l) => {
                const external = l.href.startsWith('http');
                const cls =
                  'flex items-center gap-1.5 rounded-full bg-white/10 hover:bg-white/20 backdrop-blur-md px-4 py-1.5 text-xs font-semibold text-white transition-all duration-300 hover:scale-105';
                const inner = (
                  <>
                    {t(l.ar, l.en)}
                    {external ? <ExternalLink className="w-3 h-3 opacity-70" /> : <Arrow className="w-3 h-3" />}
                  </>
                );
                return external ? (
                  <a key={l.en} href={l.href} target="_blank" rel="noopener noreferrer" className={cls}>
                    {inner}
                  </a>
                ) : (
                  <Link key={l.en} to={l.href} className={cls}>
                    {inner}
                  </Link>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="pointer-events-auto flex items-end gap-1.5 rounded-[1.75rem] bg-white/10 backdrop-blur-xl px-3 py-2.5 shadow-2xl max-w-[calc(100vw-2rem)] overflow-x-auto">
            {slides.map((sl, i) => {
              const active = currentSlide === i;
              return (
                <button
                  key={sl.id}
                  onClick={() => setCurrentSlide(i)}
                  aria-label={`${t('القسم', 'Section')}: ${t(sl.barAr, sl.barEn)}`}
                  aria-current={active ? 'true' : undefined}
                  className={`group relative flex flex-col items-center gap-1 rounded-2xl px-3 pt-2 pb-1.5 transition-all duration-300 ${
                    active ? 'bg-white/15 scale-105' : 'hover:bg-white/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <span className="relative">
                    <img
                      src={sl.logo}
                      alt=""
                      aria-hidden="true"
                      className={`w-12 h-12 rounded-full object-contain bg-white p-1 shadow-lg transition-all duration-300 ${
                        active ? 'ring-2 ring-white scale-110' : 'ring-1 ring-white/20 group-hover:ring-white/50'
                      }`}
                    />
                    {active && (
                      <motion.span
                        layoutId="hero-bar-dot"
                        className="absolute -bottom-0.5 -end-0.5 w-4 h-4 rounded-full border-2 border-black/40"
                        style={{ backgroundColor: sl.accent }}
                        transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                      />
                    )}
                  </span>
                  <span
                    className={`text-[11px] font-bold whitespace-nowrap transition-colors duration-300 ${
                      active ? 'text-white' : 'text-white/65 group-hover:text-white'
                    }`}
                  >
                    {t(sl.barAr, sl.barEn)}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
