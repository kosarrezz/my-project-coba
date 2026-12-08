import { useLanguage } from "/src/context/LanguageContext";
import teachersImage from "/src/assets/images/teachers.png";
import bgPattern from "/src/assets/images/background.png";
import dotsPattern from "/src/assets/images/noghte.png";
import { TeacherHeroTranslations } from "../../../constants/TeacherTranslation/TeacherHeroTranslations";

const TeacherHeroSection = () => {
  const { language = "fa" } = useLanguage();
  const t = TeacherHeroTranslations[language] || TeacherHeroTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  return (
    <section dir={isRtl ? "rtl" : "ltr"} className="mx-auto max-w-6xl px-4 py-12 lg:py-20">
      <div className="flex flex-col-reverse items-center gap-8 lg:flex-row lg:gap-16">
        <div className="w-full text-center lg:w-1/2 lg:text-start">
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
            {t.title}{" "}
            <span className="border-b-4 border-[#0CBDE2] pb-1">
              {t.highlight}
            </span>
          </h1>

          <p className="mt-6 text-sm leading-8 text-gray-500 dark:text-gray-300">
            {t.description}
          </p>
        </div>

        <div className="relative flex w-full justify-center lg:w-1/2">
          <img
            src={bgPattern}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-4 w-64 -translate-x-1/2 select-none"
          />

          <img
            src={dotsPattern}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-2 -end-2 w-20 select-none opacity-80"
          />

          <img
            src={teachersImage}
            alt={t.imageAlt}
            className="relative z-10 w-full object-contain"
          />
        </div>
      </div>
    </section>
  );
};

export default TeacherHeroSection;
