import React from "react";
import introPic from "../../assets/images/introPic.png";
import { useLanguage } from "../../context/LanguageContext";
import { ContactIntroTranslations } from "../../constants/ContactUsTranslation/ContactUsTranslation";

const ContactIntroSection = () => {
  const { language } = useLanguage();
  const t = ContactIntroTranslations[language] || ContactIntroTranslations.fa;

  return (
    <section className="mx-auto my-12 w-full max-w-[1320px] px-4">
      <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-8">
        <div className="relative aspect-square w-full shrink-0 overflow-hidden rounded-[22px] bg-[#5CD3EC] lg:aspect-[0.94/1] lg:w-[292px]">
          <img
            src={introPic}
            alt=""
            className="h-full w-full object-cover"
          />
        </div>

        <div className="text-start">
          <h2 className="mb-4 text-2xl font-bold text-gray-900 dark:text-white lg:text-3xl">
            {t.introTitle}
          </h2>
          <p className="text-sm leading-8 text-gray-500 dark:text-gray-300 lg:text-base">
            {t.introDescription}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactIntroSection;

