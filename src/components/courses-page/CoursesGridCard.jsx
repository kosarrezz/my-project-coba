
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  TeacherIcon,
  UserGroupIcon,
  GitCompareIcon,
} from "@hugeicons/core-free-icons";
import { BASE_URL } from "../../api/interceptor/apiClient";
import defaultPic from "../../assets/images/CoBaCoursPIC.jpg";
import { useLanguage } from "../../context/LanguageContext";
import { CoursesCardTranslation } from "../../constants/CoursesTranslation/CoursesCardTranslations";

const CoursesGridCard = ({ course, isSelected, onToggleCompare }) => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const [loadedImage, setLoadedImage] = useState(null);

  const t = CoursesCardTranslation[language] ?? CoursesCardTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const courseTitle = course.title || t.defaultTitle;
  const courseDescription = course.miniDescribe || t.defaultDesc;

  const image = course.imageAddress;
  let imageUrl = null;

  if (image && image !== "null") {
    imageUrl = /^https?:\/\//i.test(image)
      ? image
      : `${BASE_URL}/files/${image.replace(/^\/?(files\/)?/, "")}`;
  }

  const rating = course.courseRate?.avg;
  const hasRating = Number.isFinite(rating);
  const filledStars = hasRating
    ? Math.round(Math.max(0, Math.min(5, rating)))
    : 0;

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") return null;

    const value = Number(price);
    if (!Number.isFinite(value)) return null;
    if (value === 0) return t.free;

    return `${value.toLocaleString("fa-IR")} ${t.toman}`;
  };

  const price = formatPrice(course.cost);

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
      role="link"
      tabIndex={0}
      onClick={() => navigate(`/courses/${course.courseId}`)}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          navigate(`/courses/${course.courseId}`);
        }
      }}
      dir={isRtl ? "rtl" : "ltr"}
      className="group flex h-full cursor-pointer flex-col overflow-hidden rounded-[32px] border border-gray-100 bg-[#F8F9FA] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-gray-800 dark:bg-[#212121]"
    >
      <div className="relative h-[190px] w-full shrink-0 overflow-hidden bg-gray-100 dark:bg-gray-800">
        <img
          src={defaultPic}
          alt={imageUrl ? "" : courseTitle}
          className="absolute inset-0 z-10 h-full w-full object-cover object-center"
        />

        {imageUrl && (
          <img
            src={imageUrl}
            alt={courseTitle}
            onLoad={() => setLoadedImage(imageUrl)}
            onError={() => setLoadedImage(null)}
            className={`absolute inset-0 z-10 h-full w-full object-cover object-center transition-all duration-500 ${
              loadedImage === imageUrl
                ? "opacity-100 group-hover:scale-105"
                : "opacity-0"
            }`}
          />
        )}

        <button
          type="button"
          onClick={handleCompare}
          onKeyDown={(event) => event.stopPropagation()}
          aria-pressed={Boolean(isSelected)}
          aria-label={compareAriaLabel}
          title={compareAriaLabel}
          className={`absolute right-3 top-3 z-20 flex size-10 items-center justify-center rounded-xl shadow-md transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2 ${
            isSelected
              ? "bg-[#0CBDE2] text-white"
              : "bg-white text-gray-700 hover:bg-[#E6F7FA] dark:bg-[#212121] dark:text-white"
          }`}
        >
          <HugeiconsIcon icon={GitCompareIcon} size={20} />
        </button>
      </div>

      <div className="relative z-20 -mt-9 flex flex-1 flex-col justify-between rounded-[30px] bg-white p-5 pt-6 shadow-sm dark:bg-[#212121]">
        <div>
          <h4 className="mb-2 line-clamp-1 text-sm font-extrabold leading-snug text-gray-900 dark:text-white md:text-base">
            {courseTitle}
          </h4>

          <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
            {courseDescription}
          </p>

          <div className="mb-4 flex items-center justify-between gap-2">
            {hasRating ? (
              <div
                className="flex items-center gap-0.5"
                aria-label={`${rating.toFixed(1)} / 5`}
              >
                {Array.from({ length: 5 }, (_, index) => (
                  <HugeiconsIcon
                    key={index}
                    icon={StarIcon}
                    size={14}
                    fill="currentColor"
                    aria-hidden="true"
                    className={
                      index < filledStars ? "text-amber-400" : "text-gray-300"
                    }
                  />
                ))}
              </div>
            ) : (
              <span />
            )}

            {course.teacherName && (
              <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#E6F7FA] px-2 py-1 text-xs font-bold text-[#00A7C4] dark:bg-[#0CBDE2]/20 dark:text-[#0CBDE2]">
                <HugeiconsIcon
                  icon={TeacherIcon}
                  size={15}
                  strokeWidth={2.2}
                  aria-hidden="true"
                />
                <span>{course.teacherName}</span>
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
          {course.currentRegistrants !== null &&
            course.currentRegistrants !== undefined && (
              <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E0EBF0] bg-[#F4F8FA] px-2.5 py-1 text-xs font-bold text-[#00B4D8] dark:border-gray-700 dark:bg-gray-800/80 dark:text-[#38bdf8]">
                <HugeiconsIcon
                  icon={UserGroupIcon}
                  size={15}
                  strokeWidth={2}
                  aria-hidden="true"
                />
                <span dir="ltr">
                  {Number(course.currentRegistrants).toLocaleString("fa-IR")}
                </span>
              </div>
            )}

          {price && (
            <span className="text-xs font-black text-[#00C26D] dark:text-[#34d399] md:text-sm">
              {price}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

export default CoursesGridCard;
