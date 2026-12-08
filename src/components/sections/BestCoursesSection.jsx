import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { StarIcon, UserMultiple02Icon } from "hugeicons-react";
import cssIcon from "../../assets/images/Rectangle 10.png";
import { useLanguage } from "../../context/LanguageContext";
import { BestCoursesTranslation } from "../../constants/LandingTranslation/BestCoursesTranslation";
import { getTopCourses } from "../../api/services/courseService/courseService";

const formatPrice = (value, language) => {
  if (value === null || value === undefined || value === "") return "—";

  const price = Number(value);

  if (!Number.isFinite(price)) return "—";

  const locale = language === "fa" ? "fa-IR" : "en-US";

  return `${new Intl.NumberFormat(locale).format(price)} تومان`;
};

const mapApiCourse = (item, language) => {
  const rating = Number(item.courseRate?.avg);

  return {
    id: item.courseId || item.id,
    title: item.title || "—",
    teacherName: item.teacherName || "—",
    rating: Number.isFinite(rating) ? Math.max(0, Math.min(5, rating)) : 0,
    students: item.currentRegistrants ?? "—",
    price: formatPrice(item.cost, language),
    image: item.tumbImageAddress || item.imageAddress || cssIcon,
  };
};

const CourseCardItem = ({ course, isRtl, onCardClick }) => {
  return (
    <div
      onClick={onCardClick}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          onCardClick();
        }
      }}
      role="button"
      tabIndex={0}
      dir={isRtl ? "rtl" : "ltr"}
      className="relative flex w-full max-w-[360px] cursor-pointer select-none flex-col justify-end overflow-hidden rounded-[24px] bg-[#1E40AF] px-3 pb-3 pt-12 shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B4D8] focus-visible:ring-offset-2 dark:bg-[#1e293b]"
    >
      <div className="my-4 flex items-center justify-center">
        <img
          src={course.image}
          alt={course.title}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.onerror = null;
            event.currentTarget.src = cssIcon;
          }}
          className="h-16 w-auto object-contain drop-shadow"
        />
      </div>

      <div
        className={`mt-3 rounded-[20px] border border-transparent bg-white p-4 shadow-sm transition-colors duration-200 dark:border-[#333333] dark:bg-[#212121] ${
          isRtl ? "text-right" : "text-left"
        }`}
      >
        <div
          className={`mb-3 h-1 w-10 rounded-full bg-[#FBBF24] ${
            isRtl ? "mr-0 ml-auto" : "ml-0 mr-auto"
          }`}
        />

        <h3 className="mb-3 line-clamp-1 text-[17px] font-black text-[#101828] dark:text-white">
          {course.title}
        </h3>

        <div className="flex items-center justify-between border-b border-gray-100 pb-3 dark:border-[#333333]">
          <div className="flex items-center gap-1.5 rounded-lg bg-[#E0F2FE] px-2 py-1 text-[11px] font-bold text-[#0284C7] dark:bg-[#0369a1]/30 dark:text-[#38bdf8]">
            <span>{course.teacherName}</span>
          </div>

          <div
            className="flex items-center gap-0.5"
            dir="ltr"
            role="img"
            aria-label={`${course.rating} / 5`}
          >
            {Array.from({ length: 5 }, (_, index) => {
              const fill = Math.max(0, Math.min(1, course.rating - index)) * 100;

              return (
                <span
                  key={index}
                  className="relative inline-flex items-center justify-center"
                >
                  <StarIcon
                    size={14}
                    className="fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600"
                  />
                  {fill > 0 && (
                    <StarIcon
                      size={14}
                      style={{ clipPath: `inset(0 ${100 - fill}% 0 0)` }}
                      className="absolute inset-0 fill-[#F59E0B] text-[#F59E0B]"
                    />
                  )}
                </span>
              );
            })}
          </div>
        </div>

        <div className="flex items-center justify-between pt-3">
          <span className="text-[13px] font-black text-[#10B981]">
            {course.price}
          </span>

          <div className="flex items-center gap-1 rounded-lg bg-[#F1F5F9] px-2 py-0.5 text-[11px] text-[#64748B] dark:bg-[#2c2c2c] dark:text-gray-300">
            <UserMultiple02Icon size={13} />
            <span>{course.students}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const BestCoursesSection = () => {
  const navigate = useNavigate();
  const { language } = useLanguage();
  const t = BestCoursesTranslation[language] ?? BestCoursesTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchCourses = async () => {
      try {
        const response = await getTopCourses({ Count: 6 });

        const data = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
            ? response.data
            : Array.isArray(response?.data?.data)
              ? response.data.data
              : [];

        if (isMounted) {
          setCourses(data);
        }
      } catch (error) {
        console.error("API ERROR in TopCourses:", error);

        if (isMounted) {
          setCourses([]);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    fetchCourses();

    return () => {
      isMounted = false;
    };
  }, []);

  const displayedCourses = courses
    .filter((course) => course && (course.courseId || course.id))
    .map((course) => mapApiCourse(course, language));

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="hidden w-full bg-[#F8FAFC] py-16 font-sans transition-colors duration-200 md:block dark:bg-[#2E2E2E]"
    >
      <div className="mx-auto max-w-[1240px] px-4">
        <div className="mb-12 flex flex-col items-center justify-center">
          <div className="relative inline-block">
            <h2 className="text-[30px] font-black text-[#101828] md:text-[34px] dark:text-white">
              {t.sectionTitle}
            </h2>
            <svg
              className="absolute -bottom-2 left-0 h-[10px] w-full text-[#00B4D8]"
              viewBox="0 0 160 12"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <path
                d="M3 8.5C45 2.5 115 1.5 157 7"
                stroke="currentColor"
                strokeWidth="4"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {isLoading ? (
          <div
            className="flex min-h-[320px] items-center justify-center"
            role="status"
            aria-label={language === "en" ? "Loading courses" : "در حال بارگذاری دوره‌ها"}
          >
            <span className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 dark:border-zinc-700 dark:border-t-cyan-400" />
          </div>
        ) : (
          <div className="grid grid-cols-1 justify-items-center gap-8 md:grid-cols-2 lg:grid-cols-3">
            {displayedCourses.map((course) => (
              <CourseCardItem
                key={course.id}
                course={course}
                isRtl={isRtl}
                onCardClick={() => navigate(`/courses/${course.id}`)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default BestCoursesSection;
