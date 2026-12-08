import { useEffect, useState } from "react";
import { useLanguage } from "../../context/LanguageContext";
import { CouSimilarTranslation } from "../../constants/CoursesTranslation/CoursesDetailTranslation/CouSimilarTranslation";
import apiClient from "../../api/interceptor/apiClient";
import CoursesGridCard from "../../components/courses-page/CoursesGridCard";

const SimilarCourses = ({ currentCourseId }) => {
  const { language = "fa" } = useLanguage();
  const t = CouSimilarTranslation[language] ?? CouSimilarTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const controller = new AbortController();

    const fetchCourses = async () => {
      setLoading(true);
      setError(false);

      try {
        const { data } = await apiClient.get("/Home/GetCoursesTop", {
          params: { Count: 5 },
          signal: controller.signal,
        });

        if (!Array.isArray(data)) {
          throw new Error("Invalid courses response");
        }

        if (!controller.signal.aborted) {
          setCourses(
            data
              .filter(
                (course) =>
                  course.courseId &&
                  String(course.courseId) !== String(currentCourseId)
              )
              .slice(0, 4)
          );
        }
      } catch {
        if (!controller.signal.aborted) {
          setError(true);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    };

    fetchCourses();

    return () => controller.abort();
  }, [currentCourseId]);

  return (
    <section className="my-16 w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="mb-8 flex justify-center">
        <h2 className="relative inline-block text-xl font-bold text-gray-900 dark:text-white sm:text-2xl">
          {t.sectionTitle}
          <span className="absolute -bottom-2 right-0 h-1.5 w-full rounded-full bg-[#0CBDE2] opacity-80" />
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {loading ? (
          Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="h-80 animate-pulse rounded-3xl bg-gray-100 dark:bg-gray-800"
            />
          ))
        ) : error || courses.length === 0 ? (
          <div className="col-span-full rounded-3xl border border-dashed border-gray-200 bg-gray-50 py-12 text-center text-xs text-gray-400 dark:border-neutral-800 dark:bg-[#212121] dark:text-neutral-500">
            {error ? t.loadError : t.noCourses}
          </div>
        ) : (
          courses.map((course) => (
            <CoursesGridCard key={course.courseId} course={course} />
          ))
        )}
      </div>
    </section>
  );
};

export default SimilarCourses;
