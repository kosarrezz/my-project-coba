import { useLanguage } from "../../../context/LanguageContext";
import { TeacherBioCardTranslations } from "../../../constants/TeacherTranslation/TeacherDetailTranslations";

const biography =
        "من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا  دارم.من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا  دارم.من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا  دارم.من توسعه دهنده فرانت و دولور قالب برای راستچین هستم. من اشتیاق جدی به جلوه‌های رابط کاربری، انیمیشن‌ها و ایجاد تجربه‌های کاربری بصری و پویا  دارم."

const TeacherBioCard = () => {
  const { language = "fa" } = useLanguage();
  const t =
    TeacherBioCardTranslations[language] ||
    TeacherBioCardTranslations.fa;

  const isRtl = language === "fa" || language === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      aria-labelledby="teacher-biography-title"
      className="w-full"
    >
      <h2
        id="teacher-biography-title"
        className="text-xl font-semibold text-gray-900 dark:text-gray-100"
      >
        {t.biography}
      </h2>

      <p className="mt-5 text-sm leading-7 text-gray-600 dark:text-gray-300">
        {biography}
      </p>
    </section>
  );
};

export default TeacherBioCard;
