import { useEffect, useState, useCallback } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  Calendar03Icon,
  Coins01Icon,
  Tick02Icon,
  UserIcon,
} from "@hugeicons/core-free-icons";
import { getMyCoursesApi } from "../../api/services/Payment/Payment";
import { useLanguage } from "../../context/LanguageContext";
import { MyCouTranslation } from "../../constants/PanelTranslation/MyCouTranslation";

const MyCourses = () => {
  const { language = "fa" } = useLanguage();
  const t = MyCouTranslation[language] ?? MyCouTranslation.fa;
  const isRtl = language === "fa" || language === "ar";
  const dateLocale = t.localeDate ?? (isRtl ? "fa-IR" : "en-US");

  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courseQuery, setCourseQuery] = useState("");
  const [teacherQuery, setTeacherQuery] = useState("");

  const fetchCourses = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getMyCoursesApi();
      const list = res?.listOfMyCourses ?? (Array.isArray(res) ? res : []);
      const paidCourses = list.filter((item) => item.paymentStatus === "پرداخت شده");
      setCourses(paidCourses);
    } catch {
      setCourses([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchCourses();
  }, [fetchCourses]);

  const formatDate = (value) => {
    if (!value) return t.unknownDate;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return t.unknownDate;
    return date.toLocaleDateString(dateLocale);
  };

  const normalizedCourseQuery = courseQuery.trim().toLowerCase();
  const normalizedTeacherQuery = teacherQuery.trim().toLowerCase();

  const filteredCourses = courses.filter((course) => {
    const courseTitle = (course.courseTitle || course.course?.title || "").toLowerCase();
    const teacherName = (
      course.fullName ||
      `${course.course?.teacher?.fName || ""} ${course.course?.teacher?.lName || ""}`
    ).trim().toLowerCase();

    return (
      courseTitle.includes(normalizedCourseQuery) &&
      teacherName.includes(normalizedTeacherQuery)
    );
  });

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="w-full space-y-6">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
        <h1 className="text-xl font-bold text-gray-800 transition-colors dark:text-gray-100">
          {t.title}
        </h1>
        <p className="mt-1 text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] md:grid-cols-2">
        <div>
          <label
            htmlFor="course-search"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.courseSearchLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              aria-hidden="true"
            />
            <input
              id="course-search"
              type="text"
              placeholder={t.courseSearchPlaceholder}
              value={courseQuery}
              onChange={(e) => setCourseQuery(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="teacher-search"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.teacherSearchLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              aria-hidden="true"
            />
            <input
              id="teacher-search"
              type="text"
              placeholder={t.teacherSearchPlaceholder}
              value={teacherQuery}
              onChange={(e) => setTeacherQuery(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
        {loading ? (
          <div
            className="flex justify-center py-20"
            role="status"
            aria-label={t.loading}
          >
            <div
              aria-hidden="true"
              className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0CBDE2]"
            />
          </div>
        ) : filteredCourses.length === 0 ? (
          <div className="py-20 text-center text-xs text-gray-400 dark:text-neutral-500">
            {t.notFound}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-[#383838] dark:text-gray-400">
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.colTitle}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.colTeacher}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.colStatus}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.colDates}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.colCost}
                  </th>
                  <th className="px-5 py-3.5 text-center font-medium">
                    {t.colActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]/60">
                {filteredCourses.map((course) => {
                  const courseId = course.id || course.courseId;
                  const courseTitle = course.courseTitle || course.course?.title || "";
                  const teacherName =
                    course.fullName ||
                    `${course.course?.teacher?.fName || ""} ${course.course?.teacher?.lName || ""}`.trim() ||
                    "---";
                  const courseCost = course.cost ?? course.course?.cost ?? 0;

                  return (
                    <tr
                      key={courseId}
                      className="transition-colors hover:bg-gray-50/70 dark:hover:bg-[#323232]/40"
                    >
                      <td className="px-5 py-4 font-bold text-gray-800 transition-colors dark:text-gray-100">
                        {courseTitle}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        <div className="flex items-center gap-1.5">
                          <HugeiconsIcon icon={UserIcon} size={15} className="shrink-0 text-gray-400" />
                          <span>{teacherName}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <span className="inline-flex rounded-full bg-emerald-600 px-3 py-1 text-xs font-semibold text-white">
                          {t.paidStatus}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        <div className="flex items-center gap-2">
                          <HugeiconsIcon
                            icon={Calendar03Icon}
                            size={15}
                            className="shrink-0 text-[#0CBDE2]"
                            aria-hidden="true"
                          />
                          <span>{formatDate(course.lastUpdate)}</span>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-700 dark:text-gray-200">
                        <div className="flex items-center gap-1.5">
                          <HugeiconsIcon
                            icon={Coins01Icon}
                            size={15}
                            className="shrink-0 text-emerald-500"
                            aria-hidden="true"
                          />
                          <span>
                            {courseCost === 0
                              ? t.free
                              : `${courseCost.toLocaleString(dateLocale)} ${t.currency}`}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center">
                          <button
                            type="button"
                            className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                          >
                            <HugeiconsIcon
                              icon={Tick02Icon}
                              size={15}
                              aria-hidden="true"
                            />
                            {t.continueLearning}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default MyCourses;
