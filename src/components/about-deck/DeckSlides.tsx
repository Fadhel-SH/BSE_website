import {
  AboutActivitiesSection,
  AboutContactSection,
  AboutGoalsSection,
  AboutHeroSection,
  AboutHistorySection,
  AboutOverviewSection,
  AboutServicesSection,
  AboutValuesSection,
  AboutVisionMissionSection,
} from "@/components/about/AboutBlueprintSections";
import {
  FoundersHeroSection,
  FoundingStorySection,
  FoundationJourneySection,
  FoundersNamesSection,
  FoundersLegacySection,
} from "@/components/founders/FoundersBlueprintSections";
import type { DeckSlide } from "@/data/aboutDeck";
import { useLanguage } from "@/contexts/LanguageContext";

/**
 * Each deck slide renders the original "About Us" / "Founders"
 * blueprint sections — same content and design as before, grouped
 * into presentation slides.
 */
const SlideContent = ({ slide }: { slide: DeckSlide }) => {
  const { lang } = useLanguage();

  const foundingStory = {
    year: "1978",
    title: lang === "ar" ? "قصة التأسيس" : "The Founding Story",
    description:
      lang === "ar"
        ? "في عام 1978، اجتمع مجموعة من المهندسين الطموحين في البحرين لتحقيق حلم مشترك: إنشاء منظمة مهنية تجمع كل المهندسين البحرينيين. بدأ الأمر بمحادثات في مقهى صغير في المنامة، حيث كانوا يتبادلون الأفكار حول كيفية تطوير المهنة الهندسية في البلاد. بعد أشهر من التخطيط والعمل الدؤوب، تم تأسيس جمعية المهندسين البحرينية رسمياً في 15 نوفمبر 1978، لتصبح أول منظمة مهنية للمهندسين في مملكة البحرين."
        : "In 1978, a group of ambitious engineers in Bahrain gathered to achieve a shared dream: creating a professional organization that would unite all Bahraini engineers. It began with conversations in a small café in Manama, where they exchanged ideas about how to develop the engineering profession in the country. After months of planning and hard work, the Bahrain Society of Engineers was officially established on November 15, 1978, becoming the first professional organization for engineers in the Kingdom of Bahrain.",
    keyMoments: [
      {
        date: lang === "ar" ? "يناير 1978" : "January 1978",
        event: lang === "ar" ? "أول اجتماع للمؤسسين" : "First meeting of founders",
      },
      {
        date: lang === "ar" ? "يونيو 1978" : "June 1978",
        event: lang === "ar" ? "إعداد النظام الأساسي" : "Preparation of bylaws",
      },
      {
        date: lang === "ar" ? "نوفمبر 1978" : "November 1978",
        event: lang === "ar" ? "التأسيس الرسمي للجمعية" : "Official establishment of the society",
      },
      {
        date: lang === "ar" ? "ديسمبر 1978" : "December 1978",
        event: lang === "ar" ? "انتخاب أول مجلس إدارة" : "Election of first board of directors",
      },
    ],
  };

  switch (slide.id) {
    case "who-we-are":
      return (
        <>
          <AboutHeroSection currentLang={lang} />
          <AboutOverviewSection currentLang={lang} />
        </>
      );
    case "our-story":
      return (
        <>
          <AboutHistorySection currentLang={lang} />
          <FoundingStorySection currentLang={lang} foundingStory={foundingStory} />
          <FoundationJourneySection currentLang={lang} />
        </>
      );
    case "vision-mission":
      return (
        <>
          <AboutVisionMissionSection currentLang={lang} />
          <AboutGoalsSection currentLang={lang} />
          <AboutValuesSection currentLang={lang} />
        </>
      );
    case "activities":
      return (
        <>
          <AboutActivitiesSection currentLang={lang} />
          <AboutServicesSection currentLang={lang} />
        </>
      );
    case "founders":
      return (
        <>
          <FoundersHeroSection currentLang={lang} />
          <FoundersNamesSection currentLang={lang} />
          <FoundersLegacySection currentLang={lang} />
        </>
      );
    case "join-contact":
      return <AboutContactSection currentLang={lang} />;
    default:
      return null;
  }
};

export default SlideContent;
