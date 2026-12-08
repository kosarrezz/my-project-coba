import React from "react";
import contactHeroImg from "../../assets/images/contactUs.jpg";
import { useLanguage } from "../../context/LanguageContext";
import { ContactUsTranslations } from "../../constants/ContactUsTranslation/ContactUsTranslation";

const ContactHero = () => {
  const { language } = useLanguage();
  const t = ContactUsTranslations[language] || ContactUsTranslations.fa;

  return (
    <section className="mx-auto my-6 w-full max-w-[1320px] px-4">
      <div className="relative hidden aspect-[1320/353] w-full overflow-hidden lg:block">
        <svg
          viewBox="0 0 1320 353"
          className="h-full w-full"
          preserveAspectRatio="none"
        >
          <defs>
            <clipPath id="contactHeroClip">
              <path d="M1065 26.5C1065 41.1355 1076.86 53 1091.5 53H1288C1305.67 53 1320 67.3269 1320 85V321C1320 338.673 1305.67 353 1288 353H475C457.327 353 443 338.673 443 321V311C443 293.327 428.673 279 411 279H32C14.3269 279 0 264.673 0 247V32C0 14.3269 14.3269 0 32 0H1038.5C1053.14 0 1065 11.8645 1065 26.5Z" />
            </clipPath>
          </defs>

          <g clipPath="url(#contactHeroClip)">
            <image
              href={contactHeroImg}
              width="1320"
              height="353"
              preserveAspectRatio="xMidYMid slice"
            />
            <rect width="1320" height="353" fill="black" fillOpacity="0.4" />
          </g>
        </svg>

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="mb-3 text-4xl font-bold drop-shadow">{t.heroTitle}</h1>
          <p className="max-w-xl text-base text-gray-200 drop-shadow">
            {t.heroSubtitle}
          </p>
        </div>
      </div>

      <div className="relative aspect-[1.08/1] overflow-hidden rounded-[24px] lg:hidden">
        <img
          src={contactHeroImg}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />

        <div className="absolute inset-0 flex flex-col items-center justify-center px-4 text-center text-white">
          <h1 className="mb-3 text-2xl font-bold drop-shadow">{t.heroTitle}</h1>
          <p className="max-w-xs text-sm text-gray-200 drop-shadow">
            {t.heroSubtitle}
          </p>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;
