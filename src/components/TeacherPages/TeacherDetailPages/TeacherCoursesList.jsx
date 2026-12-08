import { useState } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  StarIcon,
  TeacherIcon,
  UserGroupIcon,
} from "@hugeicons/core-free-icons";
import { BASE_URL } from "../../../api/interceptor/apiClient";
import defaultPic from "../../../assets/images/defultNpagePic.png";
import { useLanguage } from "../../../context/LanguageContext";
import { CoursesCardTranslation } from "../../../constants/CoursesTranslation/CoursesCardTranslations";

const TeacherCoursesList = ({ courses = [], teacherName = "" }) => {
  const { language = "fa" } = useLanguage();
  const t = CoursesCardTranslation[language] ?? CoursesCardTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  if (!courses || courses.length === 0) return null;

  return (
    <div className="w-full space-y-10" dir={isRtl ? "rtl" : "ltr"}>
      <div className="flex flex-col items-center justify-center text-center">
        <div className="relative inline-block pb-4">
          <h3 className="relative z-10 text-2xl font-black text-gray-900 dark:text-white md:text-3xl">
            {language === "en"
              ? "Teacher Courses"
              : language === "ar"
                ? "دورات المعلم"
                : "دوره‌های استاد"}
          </h3>
          <svg
            width="178"
            height="28"
            viewBox="0 0 178 28"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="pointer-events-none absolute -bottom-2.5 left-1/2 -translate-x-1/2 text-[#00B4D8] dark:text-[#0CBDE2]"
            aria-hidden="true"
          >
            <path
              d="M177.176 9.29354C180.791 -5.8275 47.2656 -1.17185 1.72956 16.4031C-0.71557 16.9804 -0.0777136 19.3983 2.50916 18.8209C65.5509 6.94801 110.024 5.54056 150.847 6.94801C210.31 9.29354 77.4222 16.1866 69.449 22.8991C67.9915 24.1261 67.181 27.7349 72.3902 27.2297C123.065 18.9654 174.631 19.9398 177.176 9.29354Z"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="0.39057"
            />
          </svg>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {courses.map((course) => {
          const courseId = course?.courseId;
          const courseTitle = course?.title || t.defaultTitle;
          const courseDescription = course?.miniDescribe || t.defaultDesc;
          const displayTeacherName = teacherName || t.defaultTeacher;

          const rawImg = course?.imageAddress || course?.tumbImageAddress;
          const imageUrl =
            rawImg && rawImg !== "null"
              ? rawImg.startsWith("http")
                ? rawImg
                : `${BASE_URL}/files/${rawImg}`
              : defaultPic;

          return (
            <CourseCardItem
              key={courseId}
              courseId={courseId}
              courseTitle={courseTitle}
              courseDescription={courseDescription}
              teacherName={displayTeacherName}
              imageUrl={imageUrl}
              defaultPic={defaultPic}
              t={t}
              isRtl={isRtl}
            />
          );
        })}
      </div>
    </div>
  );
};

const CourseCardItem = ({
  courseId,
  courseTitle,
  courseDescription,
  teacherName,
  imageUrl,
  defaultPic,
  t,
  isRtl,
}) => {
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <Link
      to={`/courses/${courseId}`}
      dir={isRtl ? "rtl" : "ltr"}
      tabIndex={0}
      className="group block overflow-hidden rounded-[32px] border border-gray-100 bg-[#F8F9FA] shadow-[0_4px_20px_rgba(0,0,0,0.04)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-[#00A7C4] dark:border-gray-800 dark:bg-[#212121]"
    >
      <div className="relative h-[190px] w-full overflow-hidden bg-gray-100 dark:bg-gray-800">
        <div className="pointer-events-none absolute -right-6 -top-6 z-20 h-24 w-24 rounded-full border-[6px] border-white/20" />
        <div className="pointer-events-none absolute -left-6 top-8 z-20 h-16 w-16 rounded-full border-[5px] border-white/20" />

        <img
          src={defaultPic}
          alt={courseTitle}
          className="absolute inset-0 z-10 h-full w-full object-cover object-center"
        />

        <img
          src={imageUrl}
          alt={courseTitle}
          onLoad={() => setIsImageLoaded(true)}
          onError={() => setIsImageLoaded(false)}
          className={`absolute inset-0 z-10 h-full w-full object-cover object-center transition-all duration-500 ${
            isImageLoaded ? "opacity-100 group-hover:scale-105" : "opacity-0"
          }`}
        />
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
            <div
              className="flex items-center gap-0.5 text-amber-400"
              aria-label="5 stars"
            >
              {Array.from({ length: 5 }, (_, index) => (
                <HugeiconsIcon
                  key={index}
                  icon={StarIcon}
                  size={14}
                  fill="currentColor"
                  aria-hidden="true"
                />
              ))}
            </div>

            <div className="inline-flex items-center gap-1.5 rounded-xl bg-[#E6F7FA] px-2 py-1 text-xs font-bold text-[#00A7C4] dark:bg-[#0CBDE2]/20 dark:text-[#0CBDE2]">
              <HugeiconsIcon
                icon={TeacherIcon}
                size={15}
                strokeWidth={2.2}
                aria-hidden="true"
              />
              <span>{teacherName}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between border-t border-gray-100 pt-3 dark:border-gray-800">
          <div className="inline-flex items-center gap-1.5 rounded-xl border border-[#E0EBF0] bg-[#F4F8FA] px-2.5 py-1 text-xs font-bold text-[#00B4D8] dark:border-gray-700 dark:bg-gray-800/80 dark:text-[#38bdf8]">
            <HugeiconsIcon
              icon={UserGroupIcon}
              size={15}
              strokeWidth={2}
              aria-hidden="true"
            />
            <span dir="ltr">۰</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-xs font-black text-[#00C26D] dark:text-[#34d399] md:text-sm">
              {t.free}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default TeacherCoursesList;
