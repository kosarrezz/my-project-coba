import { ArrowUp } from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";

import logoPart1 from "../../assets/icons/Untitled-1 3.svg";
import logoPart2 from "../../assets/icons/Untitled-1 4.svg";
import samandehiImg from "../../assets/images/samandehi-ezgif 1.png";

const FOOTER_TRANSLATIONS = {
  fa: {
    about: "«آکادمی بحرالعلوم با تکیه بر اساتید مجرب و رویکرد کاملاً پروژه‌محور، بستری جامع برای یادگیری تخصصی برنامه‌نویسی و مهارت‌های ورود به بازار کار فناوری اطلاعات فراهم کرده است.»",
    usefulLinksTitle: "لینک های مفید",
    usefulLinks: ["ارزش های ما", "هیئت مشاوران ما", "شرکای ما", "شریک شدن", "در Future Learn کار کنید", "Quizlet Plus"],
    companyLinksTitle: "شرکت ما",
    companyLinks: ["با ما تماس بگیرید", "معلم شوید", "وبلاگ", "مناسبت ها"],
    contactTitle: "در تماس باشید",
    contactText: "پاسخگوی سوالات شما در تمامی روزهای هفته هستیم. با ما در ارتباط باشید.",
    copyright: "تمام حقوق مادی و معنوی این طراحی متعلق به امیرمحمد خیرآبادی میباشد ©",
    scrollToTopLabel: "رفتن به بالای صفحه",
    logoAlt: "آکادمی بحر",
    samandehiAlt: "ساماندهی",
  },
  en: {
    about: "“Bahr Academy delivers comprehensive, project-driven software development training backed by experienced instructors to empower future-ready tech careers.”",
    usefulLinksTitle: "Useful Links",
    usefulLinks: ["Our Values", "Advisory Board", "Our Partners", "Become a Partner", "Careers at Future Learn", "Quizlet Plus"],
    companyLinksTitle: "Our Company",
    companyLinks: ["Contact Us", "Become an Instructor", "Blog", "Events"],
    contactTitle: "Stay in Touch",
    contactText: "We are here to support your learning journey throughout the week. Feel free to reach out.",
    copyright: "All rights reserved © Designed and developed by Amir Mohammad Kheirabadi.",
    scrollToTopLabel: "Scroll to top",
    logoAlt: "Bahr Academy",
    samandehiAlt: "Certification badge",
  },
  ar: {
    about: "«توفر أكاديمية بحر العلوم بيئة تعليمية متكاملة لتدريب البرمجة والمهارات التقنية القائمة على المشاريع العملية بإشراف نخبة من الخبراء.»",
    usefulLinksTitle: "روابط مفيدة",
    usefulLinks: ["قيمنا", "المجلس الاستشاري", "شركاؤنا", "كن شريكاً معنا", "وظائف في Future Learn", "Quizlet Plus"],
    companyLinksTitle: "شركتنا",
    companyLinks: ["اتصل بنا", "كن مدرباً معنا", "المدونة", "الفعاليات"],
    contactTitle: "ابق على تواصل",
    contactText: "فريقنا جاهز للإجابة على استفساراتكم طوال أيام الأسبوع ومساعدتكم في مساركم التعليمي.",
    copyright: "جميع حقوق التصميم المادية والمعنوية محفوظة © لأمير محمد خیرآبادي.",
    scrollToTopLabel: "العودة إلى الأعلى",
    logoAlt: "أكاديمية بحر",
    samandehiAlt: "شارة الاعتماد",
  },
};

const SOCIAL_LINKS = [
  { name: "Instagram", href: "#", path: "M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.79 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" },
  { name: "X", href: "#", path: "M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" },
  { name: "Facebook", href: "#", path: "M9 8H6v4h3v12h5V12h3.642L18 8h-4V6.333C14 5.37 14.5 5 15.5 5H18V0h-3.808C10.5 0 9 1.5 9 4.714V8z" },
  { name: "WhatsApp", href: "#", path: "M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.124-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" },
  { name: "LinkedIn", href: "#", path: "M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" },
];

function FooterColumn({ title, links, isRtl }) {
  return (
    <div className={`hidden space-y-3 md:block ${isRtl ? "text-right" : "text-left"}`}>
      <h3 className="text-base font-bold text-slate-800 dark:text-white">{title}</h3>
      <div className={`mb-2 h-1 w-10 rounded-full bg-[#0BACCE] ${isRtl ? "" : "mr-auto"}`} />
      <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-300">
        {links.map((link) => (
          <li key={link} className="cursor-pointer transition-colors hover:text-[#0BACCE] dark:hover:text-[#0BACCE]">
            {link}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Footer() {
  const { language } = useLanguage();
  const t = FOOTER_TRANSLATIONS[language] ?? FOOTER_TRANSLATIONS.fa;
  const isRtl = language === "fa" || language === "ar";

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <footer dir={isRtl ? "rtl" : "ltr"} className="relative mt-24 w-full select-none">
      <div
        className={`absolute -top-8 z-10 flex h-24 w-24 items-center justify-center rounded-2xl bg-[#f8fafc] transition-colors duration-200 dark:bg-[#212121] ${
          isRtl ? "left-[8%] md:left-[13%]" : "right-[8%] md:right-[13%]"
        }`}
      >
        <button
          type="button"
          onClick={scrollToTop}
          aria-label={t.scrollToTopLabel}
          className="flex h-20 w-20 cursor-pointer items-center justify-center rounded-2xl bg-[#0BACCE] text-white shadow-lg transition-all duration-200 hover:bg-[#0096C7] active:scale-95 dark:bg-[#07687C] dark:hover:bg-[#055363]"
        >
          <ArrowUp className="h-8 w-8 stroke-[3]" />
        </button>
      </div>

      <div className="w-full rounded-t-[48px] bg-[#f8fafc] px-8 pb-8 pt-20 transition-colors duration-200 dark:bg-[#212121] md:px-16">
        <div className="mx-auto max-w-7xl">
          <div className={`mb-14 grid grid-cols-1 gap-8 md:grid-cols-5 ${isRtl ? "text-right" : "text-left"}`}>
            <div className="space-y-4 md:col-span-1">
              <div className={`flex items-center gap-2 ${isRtl ? "" : "justify-start"}`}>
                <img src={logoPart2} alt={t.logoAlt} className="h-10 w-auto" />
                {language === "fa" && <img src={logoPart1} alt={t.logoAlt} className="h-10 w-auto" />}
              </div>
              <p className={`text-sm font-light leading-7 text-slate-500 dark:text-gray-300 ${isRtl ? "text-justify" : "text-left"}`}>
                {t.about}
              </p>
            </div>

            <FooterColumn title={t.usefulLinksTitle} links={t.usefulLinks} isRtl={isRtl} />
            <FooterColumn title={t.companyLinksTitle} links={t.companyLinks} isRtl={isRtl} />

            <div className="space-y-3">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">{t.contactTitle}</h3>
              <div className={`mb-2 h-1 w-10 rounded-full bg-[#0BACCE] ${isRtl ? "" : "mr-auto"}`} />
              <p className="text-sm leading-6 text-slate-500 dark:text-gray-300">{t.contactText}</p>
            </div>

            <div className={`flex flex-col items-center justify-start space-y-3 ${isRtl ? "md:items-start md:mr-auto md:pr-8" : "md:items-end md:ml-auto md:pl-8"}`}>
              <div className="rounded-2xl border border-transparent bg-white p-3 shadow-sm transition-colors dark:border-[#333333] dark:bg-[#1a1a1a]">
                <img src={samandehiImg} alt={t.samandehiAlt} className="w-20 object-contain" />
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-between gap-4 rounded-2xl bg-[#6A6A7A] px-6 py-4 text-white transition-colors duration-200 dark:bg-[#181818] sm:flex-row">
            <p className={`hidden text-xs opacity-90 md:block ${isRtl ? "sm:text-right" : "sm:text-left"}`}>{t.copyright}</p>
            <div className="flex w-full items-center justify-center gap-3 sm:w-auto" dir="ltr">
              {SOCIAL_LINKS.map(({ name, href, path }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-600 transition-colors hover:bg-[#0BACCE] dark:bg-[#2a2a2a]"
                >
                  <svg className="h-4 w-4 fill-current" viewBox="0 0 24 24">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
