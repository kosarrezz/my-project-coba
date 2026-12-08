import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BookOpen01Icon,
  UserIcon,
  StarIcon,
} from "@hugeicons/core-free-icons";

import "swiper/css";
import "swiper/css/pagination";

import line6 from "../../assets/images/line-6.png";
import outerFrame from "../../assets/images/Vector (1).png";
import vectorImage from "../../assets/images/Vector.png";
import { useLanguage } from "../../context/LanguageContext";
import { CoursSliderTranslation } from "../../constants/LandingTranslation/CoursSliderTranslation";
import { getTopCourses } from "../../api/services/getLandingData/getLandingData";

const formatPrice = (price, currencyText, freeText, language) => {
  const amount = Number(price);

  if (!Number.isFinite(amount) || amount === 0) return freeText;

  return `${amount.toLocaleString(language === "en" ? "en-US" : "fa-IR")} ${currencyText}`;
};

const CoursesSlider = () => {
  const { language } = useLanguage();
  const currentLanguage = CoursSliderTranslation[language] ? language : "fa";
  const t = CoursSliderTranslation[currentLanguage];
  const isRtl = currentLanguage !== "en";

  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        const response = await getTopCourses();
        const data = Array.isArray(response) ? response : response?.data ?? [];
        const activeCourses = data.filter(
          (course) => !course.isDelete && course.active !== false
        );

        if (isMounted) setCourses(activeCourses.slice(0, 4));
      } catch {
        if (isMounted) setCourses([]);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    };

    fetchCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="mx-auto w-full max-w-7xl bg-white px-4 pb-12 pt-4 transition-colors duration-200 dark:bg-[#1111]"
    >
      <div className="mb-8 flex flex-col items-center justify-center text-center">
        <div className="relative inline-block pb-3">
          <h2 className="relative z-10 text-2xl font-black text-slate-900 dark:text-white md:text-3xl">
            {t.sectionTitle}
          </h2>
          <img
            src={line6}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 z-0 max-h-4 w-full object-contain"
          />
        </div>

        <p className="mt-2 text-sm text-slate-600 dark:text-gray-300 md:text-base">
          {t.sectionSubtitle}
        </p>
      </div>

      {isLoading ? (
        <div
          className="flex min-h-[320px] items-center justify-center"
          role="status"
          aria-label={currentLanguage === "en" ? "Loading courses" : "در حال بارگذاری دوره‌ها"}
        >
          <span className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 dark:border-zinc-700 dark:border-t-cyan-400" />
        </div>
      ) : (
        <>
          {courses.length > 0 && (
            <>
              <div className="hidden md:block">
                <Swiper
                  key={currentLanguage}
                  dir={isRtl ? "rtl" : "ltr"}
                  modules={[Pagination, Autoplay]}
                  spaceBetween={24}
                  slidesPerView={1}
                  loop={courses.length > 1}
                  autoplay={{ delay: 6000, disableOnInteraction: false }}
                  pagination={{ clickable: true }}
                  className="courses-swiper pb-12"
                >
                  {courses.map((course) => {
                    const courseImage =
                      course.tumbImageAddress ||
                      course.imageAddress ||
                      vectorImage;
                    const rating = Number(course.courseRate?.avg);

                    return (
                      <SwiperSlide key={course.courseId}>
                        <div className="w-full px-2 py-4">
                          <div
                            dir="ltr"
                            className={`flex flex-col items-center justify-center gap-12 lg:flex-row lg:gap-20 ${
                              isRtl ? "lg:flex-row-reverse" : ""
                            }`}
                          >
                            <div
                              dir={isRtl ? "rtl" : "ltr"}
                              className={`flex w-full max-w-lg flex-1 flex-col justify-start ${
                                isRtl ? "text-right" : "text-left"
                              }`}
                            >
                              <div className="mb-3 flex flex-wrap items-center gap-3">
                                <h3 className="text-2xl font-extrabold text-slate-900 dark:text-white md:text-3xl">
                                  {course.title}
                                </h3>
                                <span className="rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                                  {t.offer}
                                </span>
                              </div>

                              {course.miniDescribe && (
                                <p className="mb-6 line-clamp-3 text-sm leading-relaxed text-slate-700 dark:text-gray-300 md:text-base">
                                  {course.miniDescribe}
                                </p>
                              )}

                              <div className="mb-6 flex flex-wrap items-center gap-3">
                                <span className="flex h-11 items-center justify-center rounded-full bg-emerald-100 px-5 text-sm font-bold text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300">
                                  {formatPrice(
                                    course.cost,
                                    t.toman,
                                    t.free,
                                    currentLanguage
                                  )}
                                </span>

                                {course.teacherName && (
                                  <span className="flex h-11 items-center gap-1.5 rounded-full bg-slate-100 px-4 text-xs font-semibold text-slate-800 dark:bg-zinc-800 dark:text-zinc-200">
                                    <HugeiconsIcon
                                      icon={UserIcon}
                                      size={16}
                                      strokeWidth={2}
                                    />
                                    {course.teacherName}
                                  </span>
                                )}

                                {Number.isFinite(rating) && rating > 0 && (
                                  <span className="flex h-11 items-center gap-1.5 rounded-full bg-amber-100 px-4 text-sm font-bold text-amber-800 dark:bg-amber-950 dark:text-amber-300">
                                    <HugeiconsIcon
                                      icon={StarIcon}
                                      size={18}
                                      strokeWidth={2}
                                    />
                                    {rating.toFixed(1)}
                                    {course.courseRate?.count > 0 && (
                                      <span className="font-normal">
                                        ({course.courseRate.count})
                                      </span>
                                    )}
                                  </span>
                                )}
                              </div>

                              <div
                                className={`flex w-full ${
                                  isRtl ? "justify-start" : "justify-end"
                                }`}
                              >
                                <Link
                                  to={`/courses/${course.courseId}`}
                                  className="flex items-center gap-2 rounded-xl bg-cyan-500 px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 active:scale-95 dark:bg-cyan-700 dark:hover:bg-cyan-600"
                                >
                                  <HugeiconsIcon
                                    icon={BookOpen01Icon}
                                    size={18}
                                    strokeWidth={2}
                                  />
                                  <span>{t.startLearning}</span>
                                </Link>
                              </div>
                            </div>

                            <div className="flex w-full flex-1 items-center justify-center">
                              <div className="relative flex h-64 w-80 max-w-full shrink-0 items-center justify-center">
                                <img
                                  src={outerFrame}
                                  alt=""
                                  aria-hidden="true"
                                  className="pointer-events-none absolute inset-0 h-full w-full object-contain"
                                />
                                <img
                                  src={courseImage}
                                  alt={course.title || ""}
                                  className="z-10 max-h-56 max-w-[280px] object-contain transition-transform duration-300 hover:scale-105"
                                />
                              </div>
                            </div>
                          </div>
                        </div>
                      </SwiperSlide>
                    );
                  })}
                </Swiper>
              </div>

              <div className="flex flex-col gap-5 px-2 md:hidden">
                {courses.map((course) => {
                  const courseImage =
                    course.tumbImageAddress ||
                    course.imageAddress ||
                    vectorImage;
                  const rating = Number(course.courseRate?.avg);

                  return (
                    <article
                      key={course.courseId}
                      dir={isRtl ? "rtl" : "ltr"}
                      className="mx-auto flex w-full max-w-sm flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-md dark:border-zinc-700 dark:bg-zinc-900"
                    >
                      <div className="relative flex h-44 w-full items-center justify-center bg-slate-100 p-4 dark:bg-zinc-800">
                        <img
                          src={courseImage}
                          alt={course.title || ""}
                          className="max-h-full max-w-full object-contain"
                        />
                        <span className="absolute top-3 start-3 rounded-full bg-rose-100 px-3 py-1 text-xs font-bold text-rose-700 dark:bg-rose-950 dark:text-rose-300">
                          {t.offer}
                        </span>
                      </div>

                      <div
                        className={`flex flex-1 flex-col p-4 ${
                          isRtl ? "text-right" : "text-left"
                        }`}
                      >
                        <h3 className="mb-2 text-base font-black text-slate-900 dark:text-white">
                          {course.title}
                        </h3>

                        {course.miniDescribe && (
                          <p className="mb-4 line-clamp-2 text-xs leading-relaxed text-slate-700 dark:text-gray-300">
                            {course.miniDescribe}
                          </p>
                        )}

                        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 text-xs">
                          {course.teacherName && (
                            <span className="font-semibold text-slate-700 dark:text-zinc-200">
                              {course.teacherName}
                            </span>
                          )}

                          {Number.isFinite(rating) && rating > 0 && (
                            <span className="flex items-center gap-1 text-amber-700 dark:text-amber-300">
                              <HugeiconsIcon
                                icon={StarIcon}
                                size={16}
                                strokeWidth={2}
                              />
                              <span className="font-bold">
                                {rating.toFixed(1)}
                              </span>
                              {course.courseRate?.count > 0 && (
                                <span>({course.courseRate.count})</span>
                              )}
                            </span>
                          )}
                        </div>

                        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
                          <span className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                            {formatPrice(
                              course.cost,
                              t.toman,
                              t.free,
                              currentLanguage
                            )}
                          </span>

                          <Link
                            to={`/courses/${course.courseId}`}
                            className="rounded-lg bg-cyan-500 px-3.5 py-2 text-xs font-bold text-white transition-colors hover:bg-cyan-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-600 dark:bg-cyan-700 dark:hover:bg-cyan-600"
                          >
                            {t.startLearning}
                          </Link>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </>
          )}
        </>
      )}

      <style>{`
        .courses-swiper .swiper-pagination-bullet {
          width: 8px;
          height: 8px;
          background-color: #94a3b8;
          opacity: 1;
          transition: all 0.3s ease;
        }
        .dark .courses-swiper .swiper-pagination-bullet {
          background-color: #64748b;
        }
        .courses-swiper .swiper-pagination-bullet-active {
          width: 24px;
          border-radius: 9999px;
          background-color: #06b6d4;
        }
      `}</style>
    </section>
  );
};

export default CoursesSlider;
