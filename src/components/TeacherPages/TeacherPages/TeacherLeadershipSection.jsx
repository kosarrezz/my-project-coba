import { useLanguage } from "/src/context/LanguageContext";
import linePattern from "/src/assets/images/line-6.png";
import { TeacherLeadershipTranslations } from "../../../constants/TeacherTranslation/TeacherLeadershipTranslations";

const TeacherLeadershipSection = () => {
  const { language = "fa" } = useLanguage();
  const t =
    TeacherLeadershipTranslations[language] ||
    TeacherLeadershipTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  return (
    <section
      tabIndex={0}
      dir={isRtl ? "rtl" : "ltr"}
      className="hidden md:flex flex-col items-center justify-center py-10 px-4 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] rounded-2xl"
    >
      <div className="relative inline-block">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white md:text-3xl">
          {t.title}
        </h2>
        <img
          src={linePattern}
          alt=""
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-3 left-1/2 w-48 -translate-x-1/2 select-none"
        />
      </div>

      <p className="mt-8 max-w-3xl text-sm leading-8 text-gray-500 dark:text-gray-300">
        {t.description}
      </p>
    </section>
  );
};

export default TeacherLeadershipSection;
