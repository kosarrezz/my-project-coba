import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowUp02Icon,
  InstagramIcon,
  NewTwitterIcon,
  Facebook02Icon,
  WhatsappIcon,
  Linkedin02Icon,
} from "@hugeicons/core-free-icons";
import { useLanguage } from "../../context/LanguageContext";
import { FooterTranslation } from "../../constants/FooterTranslation";

import logoPart1 from "../../assets/icons/Untitled-1 3.svg";
import logoPart2 from "../../assets/icons/Untitled-1 4.svg";
import samandehiImg from "../../assets/images/samandehi-ezgif 1.png";



const SOCIAL_LINKS = [
  { name: "Instagram", href: "#", icon: InstagramIcon },
  { name: "X", href: "#", icon: NewTwitterIcon },
  { name: "Facebook", href: "#", icon: Facebook02Icon },
  { name: "WhatsApp", href: "#", icon: WhatsappIcon },
  { name: "LinkedIn", href: "#", icon: Linkedin02Icon },
];

const Footer = () => {
  const { language = "fa" } = useLanguage();
  const t = FooterTranslation[language] ?? FooterTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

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
          <HugeiconsIcon icon={ArrowUp02Icon} size={32} strokeWidth={2.5} />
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

            <div className="hidden space-y-3 md:block">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">{t.usefulLinksTitle}</h3>
              <div className={`mb-2 h-1 w-10 rounded-full bg-[#0BACCE] ${isRtl ? "" : "mr-auto"}`} />
              <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-300">
                {t.usefulLinks.map((link) => (
                  <li key={link} className="cursor-pointer transition-colors hover:text-[#0BACCE] dark:hover:text-[#0BACCE]">
                    {link}
                  </li>
                ))}
              </ul>
            </div>

            <div className="hidden space-y-3 md:block">
              <h3 className="text-base font-bold text-slate-800 dark:text-white">{t.companyLinksTitle}</h3>
              <div className={`mb-2 h-1 w-10 rounded-full bg-[#0BACCE] ${isRtl ? "" : "mr-auto"}`} />
              <ul className="space-y-2 text-sm text-slate-500 dark:text-gray-300">
                {t.companyLinks.map((link) => (
                  <li key={link} className="cursor-pointer transition-colors hover:text-[#0BACCE] dark:hover:text-[#0BACCE]">
                    {link}
                  </li>
                ))}
              </ul>
            </div>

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
              {SOCIAL_LINKS.map(({ name, href, icon }) => (
                <a
                  key={name}
                  href={href}
                  aria-label={name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-600 transition-colors hover:bg-[#0BACCE] dark:bg-[#2a2a2a]"
                >
                  <HugeiconsIcon icon={icon} size={16} className="text-white" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
