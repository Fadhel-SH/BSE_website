import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Mail, MapPin, Phone, Clock, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { useLanguage } from "@/contexts/LanguageContext";
import { bseInfo } from "@/data/bseOfficialData";

const Contact = () => {
  const { lang, dir, t } = useLanguage();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast.success(t("تم إرسال الرسالة! سنتواصل معك قريباً.", "Message sent! We'll get back to you soon."));
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const contactItems = [
    {
      icon: Mail,
      label: t("البريد الإلكتروني", "Email"),
      value: bseInfo.email,
      href: `mailto:${bseInfo.email}`,
      note: t("سنتواصل معك خلال 24 ساعة", "We'll respond within 24 hours"),
    },
    {
      icon: MapPin,
      label: t("الموقع", "Location"),
      value: lang === "ar" ? bseInfo.addressAr : bseInfo.addressEn,
      note: t("المقر الرئيسي للجمعية", "BSE Main Office"),
    },
    {
      icon: Phone,
      label: t("الهاتف", "Phone"),
      value: bseInfo.phone,
      href: `tel:${bseInfo.phone.replace(/\s/g, "")}`,
      note: t("الأحد - الخميس، 8 صباحاً - 4 مساءً", "Sun-Thu, 8am-4pm"),
    },
    {
      icon: Clock,
      label: t("ساعات العمل", "Working Hours"),
      value: t("الأحد - الخميس: 8:00 ص - 4:00 م", "Sunday - Thursday: 8:00 AM - 4:00 PM"),
      note: t("الجمعة والسبت: مغلق", "Friday & Saturday: Closed"),
    },
  ];

  const faqs = [
    {
      q: t("كيف يمكنني الانضمام إلى الجمعية؟", "How can I join the association?"),
      a: t("يمكنك التقديم عبر نموذج العضوية الإلكتروني على موقعنا.", "You can apply through our online membership application form on our website."),
    },
    {
      q: t("ما هي فئات العضوية المتاحة؟", "What membership categories are available?"),
      a: t("نقدم فئات مختلفة من العضوية للمهندسين وطلاب الهندسة والشركات.", "We offer different membership categories for engineers, engineering students, and companies."),
    },
    {
      q: t("هل تقدمون دورات تدريبية؟", "Do you offer training courses?"),
      a: t("نعم، مركز التدريب لدينا يقدم دورات معتمدة للمهندسين.", "Yes, our training center offers accredited courses for engineers."),
    },
  ];

  return (
    <div className="min-h-screen bg-background animate-fade-in" dir={dir}>
      <Header />

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <div className="mb-16 text-center space-y-6">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-slide-down">
            {t("تواصل معنا", "Contact Us")}
          </h1>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed animate-slide-up stagger-1">
            {t(
              "هل لديك سؤال أو اقتراح؟ نود أن نسمع منك. تواصل معنا اليوم.",
              "Have a question, suggestion, or inquiry? We'd love to hear from you. Contact us today."
            )}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <div className="rounded-2xl bg-card p-8 border border-border">
            <h2 className="text-2xl font-bold mb-6">{t("أرسل لنا رسالة", "Send us a message")}</h2>
            <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up stagger-2">
              <div>
                <label htmlFor="name" className="block text-sm font-medium mb-2">
                  {t("الاسم", "Name")}
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder={t("اسمك الكامل", "Your full name")}
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium mb-2">
                  {t("البريد الإلكتروني", "Email")}
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder={t("بريدك الإلكتروني", "your.email@example.com")}
                />
              </div>
              <div>
                <label htmlFor="subject" className="block text-sm font-medium mb-2">
                  {t("الموضوع", "Subject")}
                </label>
                <input
                  type="text"
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring"
                  placeholder={t("ماذا يخص رسالتك؟", "What is your message about?")}
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium mb-2">
                  {t("الرسالة", "Message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 rounded-lg border border-input bg-background focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                  placeholder={t("اكتب رسالتك هنا...", "Write your message here...")}
                />
              </div>
              <Button
                type="submit"
                className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full py-6"
              >
                <Send className="w-4 h-4 me-2 rtl:me-0 rtl:ms-2" />
                {t("إرسال الرسالة", "Send Message")}
              </Button>
            </form>
          </div>

          {/* Contact Information */}
          <div className="space-y-8">
            <div className="rounded-2xl bg-card p-8 border border-border">
              <h2 className="text-2xl font-bold mb-6">{t("معلومات التواصل", "Contact Information")}</h2>
              <div className="space-y-6">
                {contactItems.map((item) => (
                  <div key={item.label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900/40 flex items-center justify-center flex-shrink-0">
                      <item.icon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                    </div>
                    <div>
                      <h3 className="font-semibold mb-1">{item.label}</h3>
                      {item.href ? (
                        <a href={item.href} className="text-muted-foreground hover:text-blue-600 dark:hover:text-blue-400 transition-colors">
                          {item.value}
                        </a>
                      ) : (
                        <p className="text-muted-foreground">{item.value}</p>
                      )}
                      <p className="text-muted-foreground text-sm">{item.note}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-2xl bg-muted p-8">
              <h3 className="text-xl font-bold mb-4">{t("أسئلة شائعة", "Frequently Asked Questions")}</h3>
              <div className="space-y-4 text-sm">
                {faqs.map((faq) => (
                  <div key={faq.q}>
                    <h4 className="font-semibold mb-1">{faq.q}</h4>
                    <p className="text-muted-foreground">{faq.a}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
