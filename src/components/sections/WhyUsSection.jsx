import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserGroupIcon, BookOpen01Icon } from "@hugeicons/core-free-icons";

import subtractImg from "../../assets/images/Subtract.png";
import { useLanguage } from "../../context/LanguageContext";
import { WhyUsTranslation } from "../../constants/LandingTranslation/WhyUsTranslation";

const ICONS_MAP = {
  1: UserGroupIcon,
  2: BookOpen01Icon,
};

const FeatureItem = ({ item, isRtl }) => {
  const IconComponent = ICONS_MAP[item.id] ?? UserGroupIcon;

  return (
    <div className={`mb-4 flex items-start gap-3.5 ${isRtl ? "" : "text-left"}`}>
      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#0CBDE2]/15 text-[#0CBDE2] transition-colors duration-200 dark:bg-[#07687C]/30 dark:text-[#38bdf8]">
        <HugeiconsIcon icon={IconComponent} size={16} strokeWidth={2} />
      </div>

      <div>
        <h3 className="mb-0.5 text-[14.5px] font-bold text-[#101828] transition-colors duration-200 dark:text-white">
          {item.title}
        </h3>
        <p
          className={`text-[12.5px] leading-[1.7] text-[#667085] transition-colors duration-200 dark:text-gray-400 ${
            isRtl ? "text-justify" : "text-left"
          }`}
        >
          {item.description}
        </p>
      </div>
    </div>
  );
};

const WhyUsSection = () => {
  const { language } = useLanguage();
  const currentLanguage = WhyUsTranslation[language] ? language : "fa";
  const t = WhyUsTranslation[currentLanguage];
  const isRtl = currentLanguage === "fa" || currentLanguage === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="hidden w-full select-none bg-white px-6 py-14 transition-colors duration-200 dark:bg-[#212121] lg:block"
    >
      <div className="mx-auto grid max-w-[1240px] grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="flex justify-center lg:col-span-6 lg:justify-start">
          <div className="relative w-full max-w-[420px]">
            <img
              src={subtractImg}
              alt={t.imgAlt}
              loading="lazy"
              className="h-[450px] w-full rounded-[40px] object-cover"
            />

            <div
              style={{
                top: "348px",
                ...(isRtl ? { left: "1px" } : { right: "250px" }),
              }}
              className="absolute z-10 flex h-[155px] w-[170px] flex-col items-center justify-center rounded-[32px] bg-[#0CBDE2] text-white transition-colors duration-200 dark:bg-[#07687C]"
            >
              <span className="mb-1 text-[38px] font-black leading-none tracking-tighter">
                {t.experienceYears}
              </span>
              <p className="whitespace-pre-line px-2 text-center text-[12px] font-bold leading-[1.6]">
                {t.experienceText}
              </p>
            </div>
          </div>
        </div>

        <div
          className={`mx-auto flex max-w-[430px] flex-col items-start justify-center lg:col-span-6 lg:mx-0 ${
            isRtl ? "text-right" : "text-left"
          }`}
        >
          <h2 className="mb-3.5 text-[22px] font-black leading-[1.35] text-[#101828] transition-colors duration-200 dark:text-white md:text-[26px]">
            {t.sectionTitle}
          </h2>

          <p
            className={`mb-5 text-[13px] font-normal leading-[1.9] text-[#667085] transition-colors duration-200 dark:text-gray-300 ${
              isRtl ? "text-justify" : "text-left"
            }`}
          >
            {t.sectionDesc}
          </p>

          <div className="mb-2 w-full">
            {t.features?.map((item) => (
              <FeatureItem key={item.id} item={item} isRtl={isRtl} />
            ))}
          </div>

          <Link
            to="/contact"
            className="rounded-full bg-[#0CBDE2] px-6 py-2.5 text-[13px] font-bold text-white shadow-sm transition-all duration-200 hover:bg-[#065a6b] hover:shadow active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0CBDE2] dark:bg-[#07687C] dark:hover:bg-[#055363]"
          >
            {t.moreBtn}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
