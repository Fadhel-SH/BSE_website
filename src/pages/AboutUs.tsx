import Header from "@/components/Header";
import AboutDeck from "@/components/about-deck/AboutDeck";
import { useLanguage } from "@/contexts/LanguageContext";

const AboutUs = () => {
  const { dir } = useLanguage();

  return (
    <div className="min-h-screen bg-background" dir={dir}>
      <Header />
      <AboutDeck />
    </div>
  );
};

export default AboutUs;
