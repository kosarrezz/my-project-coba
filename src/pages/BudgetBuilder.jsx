
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  TeacherIcon,
  UserGroupIcon,
  BookOpen01Icon,
  CheckmarkSquare01Icon,
  ArrowDown01Icon,
} from "@hugeicons/core-free-icons";

import { BASE_URL } from "../api/interceptor/apiClient";
import defaultPic from "../assets/images/CoBaCoursPIC.jpg";
import { useLanguage } from "../context/LanguageContext";
import { getCourses } from "../api/services/getCourses/getCourses";
import { createBackpack } from "../api/services/budgetService/budgetService";

const translations = {
  fa: {
    title: "انتخاب دوره با بودجه",
    description: "بودجه خودت رو مشخص کن و دوره‌های مناسب رو انتخاب کن.",
    budget: "بودجه شما",
    budgetPlaceholder: "مبلغ بودجه را وارد کنید",
    courses: "دوره‌های موجود",
    selected: "دوره‌های انتخاب‌شده",
    total: "مجموع هزینه",
    remaining: "بودجه باقی‌مانده",
    choose: "انتخاب دوره",
    remove: "حذف از انتخاب‌ها",
    save: "ذخیره در کوله‌پشتی",
    saving: "در حال ذخیره...",
    empty: "دوره‌ای برای نمایش وجود ندارد.",
    noSelection: "هنوز دوره‌ای انتخاب نکرده‌اید.",
    loadError: "دریافت دوره‌ها با خطا مواجه شد.",
    budgetError: "ابتدا بودجه خود را وارد کنید.",
    selectError: "حداقل یک دوره انتخاب کنید.",
    budgetLimit: "هزینه این دوره از بودجه باقی‌مانده بیشتر است.",
    saveSuccess: "بسته با موفقیت در کوله‌پشتی ذخیره شد.",
    saveError: "ذخیره بسته با خطا مواجه شد.",
    toman: "تومان",
    free: "رایگان",
    showMore: "نمایش دوره‌های بیشتر",
    showLess: "نمایش کمتر",
    details: "مشاهده جزئیات",
  },
  en: {
    title: "Choose Courses Within Your Budget",
    description: "Set your budget and select the courses that suit you.",
    budget: "Your budget",
    budgetPlaceholder: "Enter your budget",
    courses: "Available courses",
    selected: "Selected courses",
    total: "Total cost",
    remaining: "Remaining budget",
    choose: "Select course",
    remove: "Remove selection",
    save: "Save to Backpack",
    saving: "Saving...",
    empty: "No courses available.",
    noSelection: "You haven't selected any courses yet.",
    loadError: "Failed to load courses.",
    budgetError: "Please enter your budget first.",
    selectError: "Select at least one course.",
    budgetLimit: "This course costs more than your remaining budget.",
    saveSuccess: "Package saved to backpack successfully.",
    saveError: "Failed to save the package.",
    toman: "Toman",
    free: "Free",
    showMore: "Show more courses",
    showLess: "Show less",
    details: "View details",
  },
  ar: {
    title: "اختيار الدورات حسب الميزانية",
    description: "حدد ميزانيتك واختر الدورات المناسبة لك.",
    budget: "ميزانيتك",
    budgetPlaceholder: "أدخل ميزانيتك",
    courses: "الدورات المتاحة",
    selected: "الدورات المختارة",
    total: "التكلفة الإجمالية",
    remaining: "الميزانية المتبقية",
    choose: "اختيار الدورة",
    remove: "إزالة الاختيار",
    save: "حفظ في حقيبة الدورات",
    saving: "جارٍ الحفظ...",
    empty: "لا توجد دورات للعرض.",
    noSelection: "لم تختر أي دورة بعد.",
    loadError: "تعذر تحميل الدورات.",
    budgetError: "يرجى إدخال ميزانيتك أولاً.",
    selectError: "اختر دورة واحدة على الأقل.",
    budgetLimit: "تكلفة هذه الدورة تتجاوز الميزانية المتبقية.",
    saveSuccess: "تم حفظ الباقة بنجاح.",
    saveError: "تعذر حفظ الباقة.",
    toman: "تومان",
    free: "مجاني",
    showMore: "عرض المزيد من الدورات",
    showLess: "عرض أقل",
    details: "عرض التفاصيل",
  },
};

function formatNumber(value, language) {
  return new Intl.NumberFormat(
    language === "en" ? "en-US" : language === "ar" ? "ar" : "fa-IR"
  ).format(value);
}

function normalizeDigits(value) {
  return value
    .replace(/[۰-۹]/g, (digit) => "۰۱۲۳۴۵۶۷۸۹".indexOf(digit))
    .replace(/[٠-٩]/g, (digit) => "٠١٢٣٤٥٦٧٨٩".indexOf(digit))
    .replace(/[^\d]/g, "");
}

function BudgetBuilder() {
  const { language } = useLanguage();
  const t = translations[language] || translations.fa;
  const isRtl = language === "fa" || language === "ar";

  const [courses, setCourses] = useState([]);
  const [budget, setBudget] = useState("");
  const [selectedCourses, setSelectedCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [visibleCount, setVisibleCount] = useState(6);

  useEffect(() => {
    const loadCourses = async () => {
      try {
        const response = await getCourses();
        setCourses(response?.courseFilterDtos || []);
      } catch {
        toast.error(t.loadError);
      } finally {
        setLoading(false);
      }
    };

    loadCourses();
  }, []);

  const budgetAmount = Number(budget) || 0;

  const totalCost = selectedCourses.reduce(
    (total, course) => total + Number(course.cost || 0),
    0
  );

  const remainingBudget = budgetAmount - totalCost;

  const toggleCourse = (course) => {
    const isSelected = selectedCourses.some(
      (item) => item.courseId === course.courseId
    );

    if (isSelected) {
      setSelectedCourses((current) =>
        current.filter((item) => item.courseId !== course.courseId)
      );
      return;
    }

    if (budgetAmount <= 0) {
      toast.error(t.budgetError);
      return;
    }

    if (Number(course.cost || 0) > remainingBudget) {
      toast.error(t.budgetLimit);
      return;
    }

    setSelectedCourses((current) => [...current, course]);
  };

  const saveBackpack = async () => {
    if (budgetAmount <= 0) {
      toast.error(t.budgetError);
      return;
    }

    if (selectedCourses.length === 0) {
      toast.error(t.selectError);
      return;
    }

    setSaving(true);

    const backpack = {
      title: t.title,
      budget: budgetAmount,
      totalCost,
      remainingBudget,
      courses: selectedCourses.map((course) => ({
        courseId: course.courseId,
        title: course.title,
        cost: Number(course.cost || 0),
        teacherName: course.teacherName,
      })),
      createdAt: new Date().toISOString(),
    };

    try {
      await createBackpack(backpack);
      toast.success(t.saveSuccess);
      setSelectedCourses([]);
      setBudget("");
    } catch {
      toast.error(t.saveError);
    } finally {
      setSaving(false);
    }
  };

  const getCourseImage = (image) => {
    if (!image || image === "null") return defaultPic;

    return /^https?:\/\//i.test(image)
      ? image
      : `${BASE_URL}/files/${image.replace(/^\/?(files\/)?/, "")}`;
  };

  const formatPrice = (price) => {
    if (price === null || price === undefined || price === "") return null;

    const value = Number(price);
    if (!Number.isFinite(value)) return null;
    if (value === 0) return t.free;

    return `${formatNumber(value, language)} ${t.toman}`;
  };

  const summaryItems = [
    { label: t.budget, value: budgetAmount, icon: BookOpen01Icon },
    { label: t.total, value: totalCost, icon: CheckmarkSquare01Icon },
    { label: t.remaining, value: remainingBudget, icon: UserGroupIcon },
  ];

  return (
    <main
      dir={isRtl ? "rtl" : "ltr"}
      className="min-h-screen bg-gray-50 px-4 py-10 text-gray-800 dark:bg-[#181818] dark:text-white sm:px-8"
    >
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <h1 className="mb-3 text-3xl font-bold">{t.title}</h1>
          <p className="text-gray-500 dark:text-gray-400">{t.description}</p>
        </div>

        <section className="mb-8 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#212121]">
          <label className="mb-3 flex items-center gap-2 font-semibold">
            <HugeiconsIcon
              icon={BookOpen01Icon}
              size={21}
              className="text-[#0CBDE2]"
            />
            {t.budget}
          </label>

          <div className="relative">
            <input
              type="text"
              inputMode="numeric"
              value={budget}
              onChange={(event) =>
                setBudget(normalizeDigits(event.target.value))
              }
              placeholder={t.budgetPlaceholder}
              className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 outline-none transition focus:border-[#0CBDE2] dark:border-gray-700"
            />

            <span
              className={`absolute top-1/2 -translate-y-1/2 text-sm text-gray-400 ${
                isRtl ? "left-4" : "right-4"
              }`}
            >
              {t.toman}
            </span>
          </div>
        </section>

        <section className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {summaryItems.map((item, index) => (
            <div
              key={item.label}
              className="rounded-2xl bg-white p-5 shadow-sm dark:bg-[#212121]"
            >
              <div className="mb-3 flex items-center gap-2 text-gray-500 dark:text-gray-400">
                <HugeiconsIcon
                  icon={item.icon}
                  size={20}
                  className="text-[#0CBDE2]"
                />
                <p className="text-sm">{item.label}</p>
              </div>

              <p
                className={`text-xl font-bold ${
                  index === 1 ? "text-[#0CBDE2]" : ""
                }`}
              >
                {formatNumber(item.value, language)}
                <span className="mr-1 text-sm font-normal text-gray-400">
                  {t.toman}
                </span>
              </p>
            </div>
          ))}
        </section>

        <div className="mb-5 flex items-center justify-between gap-2">
          <h2 className="text-xl font-bold">{t.courses}</h2>
          <span className="rounded-full bg-[#E6F7FA] px-3 py-1 text-sm font-bold text-[#00A7C4] dark:bg-[#0CBDE2]/20 dark:text-[#0CBDE2]">
            {formatNumber(courses.length, language)}
          </span>
        </div>

        {loading ? (
          <p className="py-10 text-center text-gray-500">{t.loading}</p>
        ) : courses.length === 0 ? (
          <p className="py-10 text-center text-gray-500">{t.empty}</p>
        ) : (
          <>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {courses.slice(0, visibleCount).map((course) => {
                const isSelected = selectedCourses.some(
                  (item) => item.courseId === course.courseId
                );

                const rating = Number(course.courseRate?.avg);
                const hasRating = Number.isFinite(rating);
                const filledStars = hasRating
                  ? Math.round(Math.max(0, Math.min(5, rating)))
                  : 0;

                const price = formatPrice(course.cost);

                return (
                  <article
                    key={course.courseId}
                    className={`group flex h-full flex-col overflow-hidden rounded-[32px] border bg-[#F8F9FA] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:bg-[#212121] ${
                      isSelected
                        ? "border-[#0CBDE2]"
                        : "border-gray-100 dark:border-gray-800"
                    }`}
                  >
                    <div className="relative h-[190px] w-full shrink-0 overflow-hidden bg-gray-100 dark:bg-gray-800">
                      <img
                        src={getCourseImage(course.imageAddress)}
                        alt={course.title || ""}
                        onError={(event) => {
                          event.currentTarget.src = defaultPic;
                        }}
                        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>

                    <div className="relative z-20 -mt-9 flex flex-1 flex-col justify-between rounded-[30px] bg-white p-5 pt-6 shadow-sm dark:bg-[#212121]">
                      <div>
                        <Link
                          to={`/courses/${course.courseId}`}
                          className="mb-2 block line-clamp-1 text-sm font-extrabold leading-snug text-gray-900 dark:text-white md:text-base"
                        >
                          {course.title}
                        </Link>

                        <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
                          {course.miniDescribe || course.describe}
                        </p>

                        <div className="mb-4 flex items-center justify-between gap-2">
                          {hasRating ? (
                            <div className="flex items-center gap-0.5">
                              {Array.from({ length: 5 }, (_, index) => (
                                <HugeiconsIcon
                                  key={index}
                                  icon={StarIcon}
                                  size={14}
                                  fill="currentColor"
                                  className={
                                    index < filledStars
                                      ? "text-amber-400"
                                      : "text-gray-300"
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
                              />
                              <span>{course.teacherName}</span>
                            </div>
                          )}
                        </div>
                      </div>

                      <div className="flex items-center justify-between gap-2 border-t border-gray-100 pt-3 dark:border-gray-800">
                        {course.currentRegistrants !== null &&
                          course.currentRegistrants !== undefined && (
                            <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E0EBF0] bg-[#F4F8FA] px-2.5 py-1 text-xs font-bold text-[#00B4D8] dark:border-gray-700 dark:bg-gray-800/80 dark:text-[#38bdf8]">
                              <HugeiconsIcon
                                icon={UserGroupIcon}
                                size={15}
                                strokeWidth={2}
                              />
                              <span dir="ltr">
                                {formatNumber(
                                  Number(course.currentRegistrants),
                                  language
                                )}
                              </span>
                            </div>
                          )}

                        {price && (
                          <span className="text-xs font-black text-[#00C26D] dark:text-[#34d399] md:text-sm">
                            {price}
                          </span>
                        )}
                      </div>

                      <button
                        type="button"
                        onClick={() => toggleCourse(course)}
                        className={`mt-4 w-full rounded-xl px-4 py-3 text-sm font-bold transition ${
                          isSelected
                            ? "bg-gray-200 text-gray-700 dark:bg-gray-700 dark:text-white"
                            : "bg-[#0CBDE2] text-white hover:bg-[#09a8c9]"
                        }`}
                      >
                        {isSelected ? (
                          <span className="inline-flex items-center justify-center gap-2">
                            <HugeiconsIcon
                              icon={CheckmarkSquare01Icon}
                              size={18}
                            />
                            {t.remove}
                          </span>
                        ) : (
                          t.choose
                        )}
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>

            {courses.length > 6 && (
              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={() =>
                    setVisibleCount(
                      visibleCount >= courses.length
                        ? 6
                        : visibleCount + 6
                    )
                  }
                  className="flex items-center gap-2 rounded-xl border border-[#0CBDE2] px-6 py-3 font-semibold text-[#0CBDE2] transition hover:bg-cyan-50 dark:hover:bg-cyan-950"
                >
                  {visibleCount >= courses.length
                    ? t.showLess
                    : t.showMore}

                  <HugeiconsIcon
                    icon={ArrowDown01Icon}
                    size={20}
                    className={
                      visibleCount >= courses.length ? "rotate-180" : ""
                    }
                  />
                </button>
              </div>
            )}
          </>
        )}

        <section className="mt-10 rounded-3xl border border-gray-100 bg-white p-6 shadow-sm dark:border-gray-700 dark:bg-[#212121]">
          <div className="mb-5 flex items-center gap-3">
            <div className="rounded-xl bg-cyan-50 p-3 text-[#0CBDE2] dark:bg-cyan-950">
              <HugeiconsIcon icon={CheckmarkSquare01Icon} size={23} />
            </div>

            <h2 className="text-xl font-bold">{t.selected}</h2>

            <span className="rounded-full bg-cyan-50 px-3 py-1 text-sm text-[#089fbd] dark:bg-cyan-950 dark:text-cyan-300">
              {formatNumber(selectedCourses.length, language)}
            </span>
          </div>

          {selectedCourses.length === 0 ? (
            <p className="text-sm text-gray-500">{t.noSelection}</p>
          ) : (
            <div className="mb-6 space-y-3">
              {selectedCourses.map((course) => (
                <div
                  key={course.courseId}
                  className="flex items-center justify-between gap-4 border-b border-gray-100 pb-3 dark:border-gray-700"
                >
                  <span>{course.title}</span>
                  <span className="font-semibold">
                    {formatNumber(Number(course.cost || 0), language)}{" "}
                    {t.toman}
                  </span>
                </div>
              ))}
            </div>
          )}

          <button
            type="button"
            onClick={saveBackpack}
            disabled={saving || selectedCourses.length === 0}
            className="w-full rounded-xl bg-[#0CBDE2] px-5 py-3 font-semibold text-white transition hover:bg-[#09a8c9] disabled:cursor-not-allowed disabled:opacity-50 sm:w-auto"
          >
            {saving ? t.saving : t.save}
          </button>
        </section>
      </div>
    </main>
  );
}

export default BudgetBuilder;
