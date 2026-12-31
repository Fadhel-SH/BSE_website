// Development & Code by Ultra Cube Team
// www.ucubetech.com
// https://github.com/ultra-cube

import bseLogo from "@/assets/bse-logo.png";

export type SiteLang = "ar" | "en";

export interface LocalizedUrl {
  ar: string;
  en: string;
}

export interface PrimaryNavItem {
  ar: string;
  en: string;
  path: string;
}

export interface ExternalLink {
  ar: string;
  en: string;
  url: LocalizedUrl;
  descAr?: string;
  descEn?: string;
}

export interface AffiliatedSite {
  id: "event" | "training" | "media" | "award";
  ar: string;
  en: string;
  descAr: string;
  descEn: string;
  url: LocalizedUrl;
  logo: string;
  links: ExternalLink[];
}

export const localizedUrl = (url: LocalizedUrl, lang: SiteLang) =>
  lang === "ar" ? url.ar : url.en;

export const primaryNavItems: PrimaryNavItem[] = [
  { ar: "الرئيسية", en: "Home", path: "/" },
  { ar: "عن الجمعية والمؤسسون", en: "About & Founders", path: "/about-us" },
  { ar: "اللجان", en: "Committees", path: "/committees" },
  { ar: "اتصل بنا", en: "Contact Us", path: "/contact" },
];

export const externalUrls = {
  bse: {
    home: { ar: "https://bse.bh/ar/", en: "https://bse.bh/en/" },
    about: { ar: "https://bse.bh/ar/about-us/", en: "https://bse.bh/en/about-us/" },
    founders: { ar: "https://bse.bh/ar/founders/", en: "https://bse.bh/en/founders/" },
    currentDirectors: { ar: "https://bse.bh/ar/current-directors/", en: "https://bse.bh/en/current-directors/" },
    byLaws: { ar: "https://bse.bh/ar/by-laws/", en: "https://bse.bh/en/by-laws/" },
    agmReport: { ar: "https://bse.bh/ar/agm-report/", en: "https://bse.bh/en/agm-report/" },
    internalCommittees: { ar: "https://bse.bh/ar/internal-committees/", en: "https://bse.bh/en/internal-committees/" },
    news: { ar: "https://bse.bh/ar/news/", en: "https://bse.bh/en/news/" },
    magazine: { ar: "https://bse.bh/ar/al-mohandis-magazine/", en: "https://bse.bh/en/al-mohandis-magazine/" },
    times: { ar: "https://bse.bh/ar/al-mohandis-times/", en: "https://bse.bh/en/al-mohandis-times/" },
    otherPublications: { ar: "https://bse.bh/ar/other-publications/", en: "https://bse.bh/en/other-publications/" },
    mediaAlbum: { ar: "https://bse.bh/ar/media-album/", en: "https://bse.bh/en/media-album/" },
    conferences: { ar: "https://bse.bh/ar/conferences/", en: "https://bse.bh/en/conferences/" },
    pastConferences: { ar: "https://bse.bh/ar/past-conferences/", en: "https://bse.bh/en/past-conferences/" },
    eventsActivities: { ar: "https://bse.bh/ar/events-activities/", en: "https://bse.bh/en/events-activities/" },
    community: { ar: "https://bse.bh/ar/community/", en: "https://bse.bh/en/community/" },
    adminCirculars: { ar: "https://bse.bh/ar/administrtive-circulars/", en: "https://bse.bh/en/administrtive-circulars/" },
    engineerDay: { ar: "https://bse.bh/ar/bahraini-engineers-day/", en: "https://bse.bh/en/bahraini-engineers-day/" },
    contact: { ar: "https://bse.bh/ar/contact-us/", en: "https://bse.bh/en/contact-us/" },
    membershipApplication: { ar: "https://bse.bh/ar/membership-application/", en: "https://bse.bh/en/membership-application/" },
    membershipCategories: { ar: "https://bse.bh/ar/membership-categories/", en: "https://bse.bh/en/membership-categories/" },
    scholarships: { ar: "https://bse.bh/ar/scholarships/", en: "https://bse.bh/en/scholarships/" },
  },
  training: {
    home: { ar: "https://training.bse.bh/", en: "https://training.bse.bh/" },
    about: { ar: "https://training.bse.bh/about", en: "https://training.bse.bh/about" },
    courses: { ar: "https://training.bse.bh/courses", en: "https://training.bse.bh/courses" },
    library: { ar: "https://training.bse.bh/library", en: "https://training.bse.bh/library" },
    registration: { ar: "https://training.bse.bh/registration", en: "https://training.bse.bh/registration" },
    contact: { ar: "https://training.bse.bh/contact", en: "https://training.bse.bh/contact" },
  },
  event: {
    home: { ar: "https://event.bse.bh/", en: "https://event.bse.bh/" },
  },
  award: {
    home: { ar: "https://award.bse.bh/", en: "https://award.bse.bh/" },
    distinguishedEngineer: { ar: "https://award.bse.bh/distinguished-engineer", en: "https://award.bse.bh/distinguished-engineer" },
    bestGraduationProject: { ar: "https://award.bse.bh/best-graduation-project", en: "https://award.bse.bh/best-graduation-project" },
    lifeAchievement: { ar: "https://award.bse.bh/life-achievement", en: "https://award.bse.bh/life-achievement" },
    contact: { ar: "https://award.bse.bh/#contact", en: "https://award.bse.bh/#contact" },
  },
} as const;

export const affiliatedSites: AffiliatedSite[] = [
  {
    id: "event",
    ar: "BSE Event",
    en: "BSE Event",
    descAr: "موقع فعاليات ومؤتمرات الجمعية",
    descEn: "Society events and conferences hub",
    url: externalUrls.event.home,
    logo: bseLogo,
    links: [
      { ar: "الرئيسية", en: "Home", url: externalUrls.event.home },
      { ar: "المؤتمرات القادمة", en: "Upcoming Conferences", url: externalUrls.bse.conferences, descAr: "على موقع BSE Media", descEn: "On BSE Media" },
      { ar: "الفعاليات والأنشطة", en: "Events & Activities", url: externalUrls.bse.eventsActivities, descAr: "على موقع BSE Media", descEn: "On BSE Media" },
      { ar: "يوم المهندس البحريني", en: "Bahraini Engineer's Day", url: externalUrls.bse.engineerDay, descAr: "على موقع BSE Media", descEn: "On BSE Media" },
    ],
  },
  {
    id: "training",
    ar: "مركز التدريب BSE",
    en: "BSE Training Center",
    descAr: "برامج تدريبية معتمدة للمهندسين",
    descEn: "Accredited engineering training programs",
    url: externalUrls.training.home,
    logo: "/training-logo.png",
    links: [
      { ar: "الرئيسية", en: "Home", url: externalUrls.training.home },
      { ar: "الدورات التدريبية", en: "Training Courses", url: externalUrls.training.courses },
      { ar: "عن المركز", en: "About the Center", url: externalUrls.training.about },
      { ar: "المكتبة", en: "Library", url: externalUrls.training.library },
      { ar: "التسجيل", en: "Registration", url: externalUrls.training.registration },
    ],
  },
  {
    id: "media",
    ar: "المركز الإعلامي BSE",
    en: "BSE Media Center",
    descAr: "الأخبار والمجلات والإصدارات الرسمية",
    descEn: "News, magazines and official publications",
    url: externalUrls.bse.home,
    logo: bseLogo,
    links: [
      { ar: "الرئيسية", en: "Home", url: externalUrls.bse.home },
      { ar: "آخر الأخبار", en: "Latest News", url: externalUrls.bse.news },
      { ar: "مجلة المهندس", en: "Al Mohandis Magazine", url: externalUrls.bse.magazine },
      { ar: "المهندس تايمز", en: "Al Mohandis Times", url: externalUrls.bse.times },
      { ar: "إصدارات أخرى", en: "Other Publications", url: externalUrls.bse.otherPublications },
      { ar: "الألبوم", en: "Photo Album", url: externalUrls.bse.mediaAlbum },
      { ar: "المؤتمرات", en: "Conferences", url: externalUrls.bse.conferences },
    ],
  },
  {
    id: "award",
    ar: "جائزة BSE",
    en: "BSE Award",
    descAr: "جوائز وتكريمات المهندسين",
    descEn: "Engineer awards and recognition",
    url: externalUrls.award.home,
    logo: "/award-logo.png",
    links: [
      { ar: "الرئيسية", en: "Home", url: externalUrls.award.home },
      { ar: "المهندس المتميز", en: "Distinguished Engineer", url: externalUrls.award.distinguishedEngineer },
      { ar: "أفضل مشروع تخرج", en: "Best Graduation Project", url: externalUrls.award.bestGraduationProject },
      { ar: "إنجاز مدى الحياة", en: "Life Achievement", url: externalUrls.award.lifeAchievement },
      { ar: "اتصل بنا", en: "Contact Us", url: externalUrls.award.contact },
    ],
  },
];
