
import { useState } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  TeacherIcon,
  UserGroupIcon,
  BookOpen01Icon,
  GitCompareIcon,
} from "@hugeicons/core-free-icons";
import { BASE_URL } from "../../api/interceptor/apiClient";
import defaultPic from "../../assets/images/CoBaCoursPIC.jpg";
import { useLanguage } from "../../context/LanguageContext";
import { CoursesCardTranslation } from "../../constants/CoursesTranslation/CoursesCardTranslations";

const CoursesListCard = ({ course, isSelected, onToggleCompare }) => {
  const { language = "fa" } = useLanguage();
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const t = CoursesCardTranslation[language] ?? CoursesCardTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const courseId = course?.courseId;
  const courseDescription = course?.describe || t.defaultDesc;
  const courseTitle = course?.title || course?.googleTitle || t.defaultTitle;
  const teacherName = course?.teacherName || t.defaultTeacher;
  const studentsCount = course?.currentRegistrants ?? 0;
  const rawCost = course?.cost;
  const courseLink = courseId ? `/courses/${courseId}` : "#";

  const rawImg = course?.tumbImageAddress;
  const imageUrl =
    rawImg && rawImg !== "null"
      ? rawImg.startsWith("http")
        ? rawImg
        : `${BASE_URL}/files/${rawImg}`
      : defaultPic;

  const rating = Math.min(
    5,
    Math.max(0, Number(course?.courseRate ?? course?.rating ?? 5))
  );

  const formatNumber = (value) => {
    if (value === null || value === undefined || value === "") return "";

    const number = Number(value);

    if (Number.isNaN(number)) return String(value);
    if (language === "fa") return number.toLocaleString("fa-IR");
    if (language === "ar") return number.toLocaleString("ar-EG");

    return number.toLocaleString("en-US");
  };

  const preventInvalidNavigation = (event) => {
    if (!courseId) event.preventDefault();
  };

  const compareAriaLabel = isSelected
    ? language === "fa"
      ? "حذف از مقایسه"
      : language === "ar"
        ? "إزالة من المقارنة"
        : "Remove from comparison"
    : language === "fa"
      ? "افزودن به مقایسه"
      : language === "ar"
        ? "إضافة إلى المقارنة"
        : "Add to comparison";

  const handleCompare = (event) => {
    event.preventDefault();
    event.stopPropagation();
    onToggleCompare(course);
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`mb-6 flex flex-col items-center gap-7 rounded-[28px] border border-gray-100 bg-white p-6 shadow-[0_4px_25px_rgba(0,0,0,0.03)] transition-all duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:border-gray-800 dark:bg-[#212121] md:p-7 lg:flex-row ${
        isRtl ? "text-right" : "text-left"
      }`}
    >
      <Link
        to={courseLink}
        onClick={preventInvalidNavigation}
        aria-label={courseTitle}
        className="group relative flex h-[190px] w-[260px] max-w-full shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-2xl bg-gray-100 dark:bg-gray-800"
      >
        <img
          src={defaultPic}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        <img
          key={imageUrl}
          src={imageUrl}
          alt={courseTitle}
          loading="lazy"
          onLoad={() => setIsImageLoaded(true)}
          onError={() => setIsImageLoaded(false)}
          className={`absolute inset-0 h-full w-full object-cover object-center transition-all duration-500 ${
            isImageLoaded
              ? "opacity-100 group-hover:scale-105"
              : "opacity-0"
          }`}
        />
      </Link>

      <div className="flex w-full flex-1 flex-col justify-between self-stretch">
        <div>
          <div className="mb-3 flex items-center justify-between gap-3">
            <Link
              to={courseLink}
              onClick={preventInvalidNavigation}
              className="inline-block"
            >
              <h3 className="text-[20px] font-extrabold leading-snug text-[#101828] transition-colors hover:text-[#00BAE2] dark:text-white md:text-[22px]">
                {courseTitle}
              </h3>
            </Link>

            <button
              type="button"
              onClick={handleCompare}
              aria-pressed={Boolean(isSelected)}
              aria-label={compareAriaLabel}
              title={compareAriaLabel}
              className={`flex size-10 shrink-0 items-center justify-center rounded-xl transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2 ${
                isSelected
                  ? "bg-[#0CBDE2] text-white"
                  : "bg-[#E6F7FA] text-[#00A7C4] hover:bg-[#d3f2f7] dark:bg-[#0CBDE2]/20 dark:text-[#0CBDE2]"
              }`}
            >
              <HugeiconsIcon icon={GitCompareIcon} size={20} />
            </button>
          </div>

          <p className="line-clamp-2 text-justify text-[14px] font-normal leading-[1.9] text-[#475467] dark:text-gray-300 md:line-clamp-3 md:text-[15px]">
            {courseDescription}
          </p>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-5 sm:flex-row sm:items-end">
          <div className="flex w-full flex-col items-start gap-3 sm:w-auto">
            <div className="flex items-center">
              <div className="flex h-9 items-center justify-center rounded-full bg-[#D1FADF] px-4 text-[13.5px] font-bold text-[#039855] dark:bg-[#064e3b]/50 dark:text-[#34d399]">
                {formatNumber(rawCost)} {t.currency || t.toman}
              </div>
            </div>

            <div className="inline-flex items-center gap-2 rounded-2xl bg-[#00BAE2] px-4 py-2 text-[14px] font-bold text-white shadow-xs">
              <HugeiconsIcon
                icon={TeacherIcon}
                size={20}
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{teacherName}</span>
            </div>
          </div>

          <div className="flex w-full flex-col items-start gap-2.5 sm:w-auto sm:items-end">
            <div className="flex items-center gap-2 rounded-xl bg-[#F2F4F7] px-3 py-1 text-[13px] font-bold text-[#475467] dark:bg-gray-800/80 dark:text-gray-300">
              <HugeiconsIcon
                icon={UserGroupIcon}
                size={16}
                strokeWidth={2}
                className="shrink-0 text-[#00BAE2] dark:text-[#38bdf8]"
                aria-hidden="true"
              />
              <span dir="ltr">{formatNumber(studentsCount)}</span>
            </div>

            <div
              className="flex items-center gap-1 py-0.5"
              dir="ltr"
              aria-label={`${rating} / 5`}
            >
              {Array.from({ length: 5 }, (_, index) => (
                <HugeiconsIcon
                  key={index}
                  icon={StarIcon}
                  size={18}
                  fill={index < rating ? "currentColor" : "none"}
                  className={
                    index < rating
                      ? "text-[#FFB800]"
                      : "text-gray-200 dark:text-gray-700"
                  }
                  aria-hidden="true"
                />
              ))}
            </div>

            <Link
              to={courseLink}
              onClick={preventInvalidNavigation}
              className="flex cursor-pointer items-center justify-center gap-2.5 rounded-2xl bg-[#00BAE2] px-6 py-2.5 text-[14px] font-bold text-white shadow-[0_4px_14px_rgba(0,186,226,0.28)] transition-all duration-200 hover:bg-[#00a3c7] active:scale-95"
            >
              <HugeiconsIcon
                icon={BookOpen01Icon}
                size={20}
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{t.startLearning}</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CoursesListCard;
