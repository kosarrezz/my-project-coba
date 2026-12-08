import { HugeiconsIcon } from "@hugeicons/react";
import { CodeCircleIcon } from "@hugeicons/core-free-icons";
import heroStudentsImg from "../../assets/images/img_mark 2.png";
import { useLanguage } from "../../context/LanguageContext";
import { HeroBannerTranslations } from "../../constants/HeroBannerTranslation";

const CoursesHeroBanner = () => {
  const { language = "fa" } = useLanguage();
  const translations = HeroBannerTranslations[language] ?? HeroBannerTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="mb-8 flex flex-col items-center justify-between gap-8 rounded-[32px] border border-gray-100 bg-white p-6 shadow-sm transition-colors dark:border-gray-800 dark:bg-[#212121] lg:flex-row lg:p-10"
    >
      <div className={`flex-1 ${isRtl ? "text-right" : "text-left"}`}>
        <h1 className="mb-4 text-2xl font-black leading-tight text-gray-900 dark:text-white lg:text-3xl">
          {translations.titleBefore}
          <span className="relative inline-block text-[#0CBDE2]">
            {translations.titleHighlight}
            <span
              className={`absolute bottom-1 -z-10 h-2 w-full rounded-full bg-[#0CBDE2]/25 ${
                isRtl ? "right-0" : "left-0"
              }`}
            />
          </span>
        </h1>
        <p className="max-w-xl text-sm leading-relaxed text-gray-500 dark:text-gray-400 lg:text-base">
          {translations.desc}
        </p>
      </div>

      <div className="flex w-full shrink-0 justify-center lg:w-auto">
        <div className="relative h-[240px] w-full max-w-[450px] lg:h-[260px]">
          <img
            src={heroStudentsImg}
            alt={translations.imgAlt}
            className="h-full w-full rounded-3xl object-cover"
          />

          <div
            className={`absolute -bottom-3 z-20 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#0CBDE2] text-gray-950 shadow-md ring-4 ring-white dark:ring-[#212121] ${
              isRtl ? "-left-3" : "-right-3"
            }`}
          >
            <HugeiconsIcon
              icon={CodeCircleIcon}
              size={28}
              strokeWidth={2.2}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesHeroBanner;
