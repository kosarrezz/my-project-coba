import React from "react";
import { useLanguage } from "../../context/LanguageContext";
import { ContactLastTranslations } from "../../constants/ContactUsTranslation/ContactUsTranslation";
import {
  GlobeIcon,
  SmartPhone01Icon,
  TelegramIcon,
  InstagramIcon,
} from "hugeicons-react";

const ContactInfoCard = () => {
  const { language } = useLanguage();
  const t = ContactLastTranslations[language] || ContactLastTranslations.fa;

  const contactItems = [
    {
      title: t.addressTitle,
      value: t.addressValue,
      icon: GlobeIcon,
      href: "https://www.BaHr-AC.ir",
    },
    {
      title: t.phoneTitle,
      value: t.phoneValue,
      icon: SmartPhone01Icon,
      href: "tel:09332965018",
    },
    {
      title: t.telegramTitle,
      value: t.telegramValue,
      icon: TelegramIcon,
      href: "https://t.me/Bahr_AC",
    },
    {
      title: t.instagramTitle,
      value: t.instagramValue,
      icon: InstagramIcon,
      href: "https://instagram.com/bahr_ac",
    },
  ];

  return (
    <div className="flex w-full flex-col justify-center gap-4 rounded-[28px] bg-[#8FE1F2] p-5 shadow-sm dark:border dark:border-[#333] dark:bg-[#232323]">
      {contactItems.map(({ title, value, icon: Icon, href }) => (
        <a
          key={title}
          href={href}
          target={href.startsWith("tel:") ? undefined : "_blank"}
          rel={href.startsWith("tel:") ? undefined : "noreferrer"}
          dir="ltr"
          className="flex min-h-[74px] items-center justify-end gap-4 rounded-[20px] bg-white px-5 py-3.5 shadow-sm transition-shadow focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:bg-[#323232] dark:shadow-none"
        >
          <div className="text-right">
            <p className="font-bold text-zinc-900 dark:text-gray-100">{title}</p>
            <p
              className="mt-1 text-sm font-semibold text-zinc-400 dark:text-gray-300"
              dir="ltr"
            >
              {value}
            </p>
          </div>

          <Icon className="h-9 w-9 shrink-0 text-zinc-900 dark:text-gray-100" />
        </a>
      ))}
    </div>
  );
};

export default ContactInfoCard;
