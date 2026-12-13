
import { useEffect } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { Cancel01Icon } from "@hugeicons/core-free-icons";
import { BASE_URL } from "../../api/interceptor/apiClient";
import { useLanguage } from "../../context/LanguageContext";

const translations = {
  fa: {
    title: "مقایسه دوره‌ها",
    course: "دوره",
    close: "بستن پنجره",
    clear: "حذف مقایسه",
    unknown: "ثبت نشده",
    free: "رایگان",
    toman: "تومان",
    fields: {
      teacher: "مدرس",
      cost: "هزینه دوره",
      capacity: "ظرفیت",
      registrants: "تعداد ثبت‌نام",
      rating: "امتیاز",
      ratingCount: "تعداد رأی‌ها",
      start: "تاریخ شروع",
      end: "تاریخ پایان",
      description: "توضیح کوتاه",
    },
  },
  en: {
    title: "Course Comparison",
    course: "Course",
    close: "Close window",
    clear: "Clear comparison",
    unknown: "Not available",
    free: "Free",
    toman: "Toman",
    fields: {
      teacher: "Teacher",
      cost: "Price",
      capacity: "Capacity",
      registrants: "Registrations",
      rating: "Rating",
      ratingCount: "Rating count",
      start: "Start date",
      end: "End date",
      description: "Short description",
    },
  },
  ar: {
    title: "مقارنة الدورات",
    course: "الدورة",
    close: "إغلاق النافذة",
    clear: "مسح المقارنة",
    unknown: "غير متوفر",
    free: "مجاني",
    toman: "تومان",
    fields: {
      teacher: "المدرس",
      cost: "السعر",
      capacity: "السعة",
      registrants: "عدد المسجلين",
      rating: "التقييم",
      ratingCount: "عدد التقييمات",
      start: "تاريخ البدء",
      end: "تاريخ الانتهاء",
      description: "وصف مختصر",
    },
  },
};

const getImageUrl = (image) => {
  if (!image || image === "null") return "";

  return /^https?:\/\//i.test(image)
    ? image
    : `${BASE_URL}/files/${image.replace(/^\/?(files\/)?/, "")}`;
};

const CourseCompareModal = ({ courses, onClose, onClear }) => {
  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";
  const t = translations[language] || translations.fa;

  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  const formatNumber = (value) => {
    if (value === null || value === undefined || value === "") {
      return t.unknown;
    }

    const number = Number(value);

    if (!Number.isFinite(number)) return String(value);

    const locale =
      language === "fa" ? "fa-IR" : language === "ar" ? "ar-EG" : "en-US";

    return number.toLocaleString(locale);
  };

  const formatPrice = (value) => {
    if (value === null || value === undefined || value === "") {
      return t.unknown;
    }

    const price = Number(value);

    if (!Number.isFinite(price)) return String(value);
    if (price === 0) return t.free;

    return `${formatNumber(price)} ${t.toman}`;
  };

  const formatDate = (value) => {
    if (!value) return t.unknown;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return String(value);

    const locale =
      language === "fa" ? "fa-IR" : language === "ar" ? "ar-EG" : "en-US";

    return date.toLocaleDateString(locale);
  };

  const rows = [
    {
      key: "teacher",
      label: t.fields.teacher,
      value: (course) => course.teacherName,
    },
    {
      key: "cost",
      label: t.fields.cost,
      value: (course) => formatPrice(course.cost),
    },
    {
      key: "capacity",
      label: t.fields.capacity,
      value: (course) => formatNumber(course.capacity),
    },
    {
      key: "registrants",
      label: t.fields.registrants,
      value: (course) => formatNumber(course.currentRegistrants),
    },
    {
      key: "rating",
      label: t.fields.rating,
      value: (course) =>
        course.courseRate?.avg != null
          ? `${formatNumber(course.courseRate.avg)} / 5`
          : t.unknown,
    },
    {
      key: "ratingCount",
      label: t.fields.ratingCount,
      value: (course) => formatNumber(course.courseRate?.count),
    },
    {
      key: "start",
      label: t.fields.start,
      value: (course) => formatDate(course.startTime),
    },
    {
      key: "end",
      label: t.fields.end,
      value: (course) => formatDate(course.endTime),
    },
    {
      key: "description",
      label: t.fields.description,
      value: (course) => course.miniDescribe || t.unknown,
    },
  ];

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 p-2 backdrop-blur-sm sm:p-5"
      dir={isRtl ? "rtl" : "ltr"}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="course-compare-title"
        className="flex max-h-[95vh] w-full max-w-[1100px] flex-col overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-2xl dark:border-gray-700 dark:bg-[#202020]"
      >
        <header className="flex shrink-0 items-center justify-between gap-4 border-b border-gray-100 px-5 py-4 dark:border-gray-700 sm:px-8">
          <h2
            id="course-compare-title"
            className="text-lg font-extrabold text-gray-900 dark:text-white sm:text-2xl"
          >
            {t.title}
          </h2>

          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            title={t.close}
            className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gray-100 text-gray-600 transition hover:bg-gray-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:bg-gray-800 dark:text-gray-200 dark:hover:bg-gray-700"
          >
            <HugeiconsIcon icon={Cancel01Icon} size={20} />
          </button>
        </header>

        <div className="min-h-0 flex-1 overflow-y-auto p-4 sm:p-7">
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            {courses.map((course, index) => {
              const imageUrl = getImageUrl(
                course.imageAddress || course.tumbImageAddress
              );

              return (
                <article
                  key={course.courseId}
                  className="min-w-0 overflow-hidden rounded-2xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-[#262626]"
                >
                  <div className="border-b border-gray-100 bg-[#E6F7FA] p-4 dark:border-gray-700 dark:bg-[#0CBDE2]/10 sm:p-5">
                    <div className="mb-3 flex items-center gap-2">
                      <span className="flex size-7 items-center justify-center rounded-lg bg-[#0CBDE2] text-xs font-extrabold text-white">
                        {index + 1}
                      </span>
                      <span className="text-xs font-bold text-[#009bb8] dark:text-[#0CBDE2]">
                        {t.course}
                      </span>
                    </div>

                    <div className="flex items-center gap-4">
                      {imageUrl ? (
                        <img
                          src={imageUrl}
                          alt={course.title || ""}
                          className="size-20 shrink-0 rounded-xl object-cover sm:size-24"
                        />
                      ) : (
                        <div className="flex size-20 shrink-0 items-center justify-center rounded-xl bg-white text-xs text-gray-400 dark:bg-gray-800 sm:size-24">
                          {t.unknown}
                        </div>
                      )}

                      <div className="min-w-0">
                        <h3 className="break-words text-base font-extrabold text-gray-900 dark:text-white sm:text-lg">
                          {course.title || t.unknown}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <div className="divide-y divide-gray-100 dark:divide-gray-700">
                    {rows.map((row) => (
                      <div
                        key={row.key}
                        className="grid grid-cols-[minmax(105px,0.8fr)_minmax(0,1.4fr)] gap-3 px-4 py-3 text-xs sm:px-5 sm:text-sm"
                      >
                        <div className="font-bold leading-6 text-gray-500 dark:text-gray-400">
                          {row.label}
                        </div>

                        <div className="min-w-0 break-words leading-6 text-gray-800 dark:text-gray-200">
                          {row.value(course) || t.unknown}
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="flex shrink-0 justify-end border-t border-gray-100 bg-white px-5 py-4 dark:border-gray-700 dark:bg-[#202020] sm:px-8">
          <button
            type="button"
            onClick={onClear}
            className="rounded-xl border border-red-200 px-5 py-3 text-sm font-bold text-red-500 transition hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 dark:border-red-900 dark:hover:bg-red-950/30"
          >
            {t.clear}
          </button>
        </footer>
      </section>
    </div>
  );
};

export default CourseCompareModal;
