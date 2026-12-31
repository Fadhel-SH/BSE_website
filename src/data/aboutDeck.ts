/**
 * About Us — Slide Deck metadata
 * تعريف السلايدات فقط: المعرف (=id الهاش)، العنوان، الترتيب، والإظهار.
 *
 * id        → يظهر في الرابط مثل /about-us#founders
 * hidden    → true لإخفاء السلايد من العرض
 *
 * المحتوى الفعلي لكل سلايد يأتي من مكونات
 * src/components/about/ و src/components/founders/
 * (نفس محتوى صفحات "من نحن" و"المؤسسون" السابقة).
 */

export interface LocalizedText {
  ar: string;
  en: string;
}

export interface DeckSlide {
  id: string;
  title: LocalizedText;
  /** إخفاء السلايد من العرض */
  hidden?: boolean;
}

export const aboutDeckSlides: DeckSlide[] = [
  {
    id: "who-we-are",
    title: { ar: "نظرة عامة", en: "Overview" },
  },
  {
    id: "our-story",
    title: { ar: "التاريخ والتأسيس", en: "History & Founding" },
  },
  {
    id: "vision-mission",
    title: { ar: "الرؤية والأهداف", en: "Vision & Goals" },
  },
  {
    id: "activities",
    title: { ar: "الأنشطة والخدمات", en: "Activities & Services" },
  },
  {
    id: "founders",
    title: { ar: "المؤسسون", en: "The Founders" },
  },
  {
    id: "join-contact",
    title: { ar: "تواصل معنا", en: "Contact Us" },
  },
];
