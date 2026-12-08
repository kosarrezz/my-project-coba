import { useEffect, useState, useMemo, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  Delete02Icon,
  PlayIcon,
  ViewIcon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import {
  getMyFavoriteCourses,
  deleteCourseFavorite,
} from "../../api/services/panel/panel";
import { getMyCoursesApi } from "../../api/services/Payment/Payment";
import apiClient from "../../api/interceptor/apiClient";
import { useLanguage } from "../../context/LanguageContext";
import { FavCoursesTranslation } from "../../constants/PanelTranslation/FavCoursesTranslation";

const MAX_PRICE = 5000000;
const STEP_PRICE = 50000;

const FavCourses = () => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const t = FavCoursesTranslation[language] ?? FavCoursesTranslation.fa;
  const isRtl = language === "fa" || language === "ar";
  const numberLocale = language === "fa" ? "fa-IR" : language === "ar" ? "ar" : "en-US";

  const [courses, setCourses] = useState([]);
  const [reservedCourseIds, setReservedCourseIds] = useState(new Set());
  const [paidCourseIds, setPaidCourseIds] = useState(new Set());
  const [loading, setLoading] = useState(false);
  const [reservingId, setReservingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [teacherQuery, setTeacherQuery] = useState("");
  const [priceRange, setPriceRange] = useState(MAX_PRICE);

  const fetchStatusData = useCallback(async () => {
    try {
      const [reservesRes, coursesRes] = await Promise.all([
        apiClient.get("/SharePanel/GetMyCoursesReserve"),
        getMyCoursesApi(),
      ]);

      const rawReserves = Array.isArray(reservesRes.data) ? reservesRes.data : [];
      const reserveIds = new Set(
        rawReserves.map((r) => r.courseId).filter(Boolean)
      );
      setReservedCourseIds(reserveIds);

      const myCoursesList =
        coursesRes?.listOfMyCourses || (Array.isArray(coursesRes) ? coursesRes : []);
      const paidIds = new Set(
        myCoursesList
          .filter((c) => c.paymentStatus === "پرداخت شده")
          .map((c) => c.courseId)
          .filter(Boolean)
      );
      setPaidCourseIds(paidIds);
    } catch {
      setReservedCourseIds(new Set());
      setPaidCourseIds(new Set());
    }
  }, []);

  const fetchFavorites = useCallback(async () => {
    try {
      setLoading(true);
      const res = await getMyFavoriteCourses({
        Query: searchQuery.trim(),
      });
      setCourses(res?.data?.favoriteCourseDto ?? []);
    } catch {
      setCourses([]);
      toast.error(t.fetchError);
    } finally {
      setLoading(false);
    }
  }, [searchQuery, t.fetchError]);

  useEffect(() => {
    fetchFavorites();
    fetchStatusData();
  }, [fetchFavorites, fetchStatusData]);

  const handleDelete = async (favoriteId) => {
    try {
      setDeletingId(favoriteId);
      await deleteCourseFavorite(favoriteId);
      toast.success(t.deleteSuccess);
      await fetchFavorites();
    } catch {
      toast.error(t.deleteError);
    } finally {
      setDeletingId(null);
    }
  };

  const handleStartLearning = async (courseId) => {
    try {
      setReservingId(courseId);
      await apiClient.post("/CourseReserve/ReserveAdd", { courseId });
      toast.success(t.reserveSuccess);
      setReservedCourseIds((prev) => new Set(prev).add(courseId));
    } catch {
      toast.error(t.reserveError);
    } finally {
      setReservingId(null);
    }
  };

  const filteredCourses = useMemo(() => {
    return courses.filter((item) => {
      const teacherName = item.teacheName || "";
      const matchesTeacher = teacherQuery.trim()
        ? teacherName.toLowerCase().includes(teacherQuery.trim().toLowerCase())
        : true;

      const cost = Number(item.cost) || 0;
      const matchesPrice = cost <= priceRange;

      return matchesTeacher && matchesPrice;
    });
  }, [courses, teacherQuery, priceRange]);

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

      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] md:grid-cols-3">
        <div>
          <label
            htmlFor="course-search-input"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.searchLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              aria-hidden="true"
            />
            <input
              id="course-search-input"
              type="text"
              placeholder={t.searchPlaceholder}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              aria-label={t.searchLabel}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="course-teacher-input"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.teacherLabel}
          </label>
          <input
            id="course-teacher-input"
            type="text"
            placeholder={t.teacherPlaceholder}
            value={teacherQuery}
            onChange={(event) => setTeacherQuery(event.target.value)}
            aria-label={t.teacherLabel}
            className="w-full rounded-2xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            <span>{t.priceLabel}</span>
            <span className="font-bold text-[#0CBDE2]">
              {t.upTo} {priceRange.toLocaleString(numberLocale)} {t.toman}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={MAX_PRICE}
            step={STEP_PRICE}
            value={priceRange}
            onChange={(event) => setPriceRange(Number(event.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-gray-200 accent-[#0CBDE2] dark:bg-[#383838]"
          />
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
            {t.empty}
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
                    {t.colPrice}
                  </th>
                  <th className="px-5 py-3.5 text-center font-medium">
                    {t.colActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]/60">
                {filteredCourses.map((item) => {
                  const courseId = item.courseId;
                  const favoriteId =
                    item.favoriteId || item.id || item.userFavoriteId;
                  const cost = Number(item.cost) || 0;
                  const isCurrentReserving = reservingId === courseId;
                  const isCurrentDeleting = deletingId === favoriteId;
                  const isPaid = paidCourseIds.has(courseId);
                  const isReserved = reservedCourseIds.has(courseId);

                  return (
                    <tr
                      key={favoriteId}
                      className="transition-colors hover:bg-gray-50/70 dark:hover:bg-[#323232]/40"
                    >
                      <td className="px-5 py-4 font-bold text-gray-800 transition-colors dark:text-gray-100">
                        {item.courseTitle}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        {item.teacheName}
                      </td>
                      <td className="px-5 py-4 font-semibold text-gray-800 transition-colors dark:text-gray-200">
                        {cost > 0
                          ? `${cost.toLocaleString(numberLocale)} ${t.toman}`
                          : t.free}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          {isPaid ? (
                            <button
                              type="button"
                              onClick={() => navigate("/panel/my-courses")}
                              className="flex items-center gap-1.5 rounded-2xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            >
                              <HugeiconsIcon
                                icon={Tick02Icon}
                                size={15}
                                aria-hidden="true"
                              />
                              {t.purchased}
                            </button>
                          ) : isReserved ? (
                            <button
                              type="button"
                              onClick={() => navigate("/panel/my-reserves")}
                              className="flex items-center gap-1.5 rounded-2xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            >
                              <HugeiconsIcon
                                icon={Tick02Icon}
                                size={15}
                                aria-hidden="true"
                              />
                              {t.reserved}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isCurrentReserving || isCurrentDeleting}
                              onClick={() => handleStartLearning(courseId)}
                              className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:opacity-50"
                            >
                              <HugeiconsIcon
                                icon={PlayIcon}
                                size={15}
                                aria-hidden="true"
                              />
                              {isCurrentReserving
                                ? t.submitting
                                : t.startLearning}
                            </button>
                          )}
                          <button
                            type="button"
                            aria-label={t.viewCourse}
                            onClick={() => navigate(`/courses/${courseId}`)}
                            className="rounded-2xl border border-gray-200 bg-gray-50 p-2 text-gray-600 transition-colors hover:border-[#0CBDE2] hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#383838] dark:bg-[#323232] dark:text-gray-300"
                          >
                            <HugeiconsIcon
                              icon={ViewIcon}
                              size={16}
                              aria-hidden="true"
                            />
                          </button>
                          <button
                            type="button"
                            disabled={isCurrentDeleting}
                            aria-label={t.deleteFromFavorites}
                            onClick={() => handleDelete(favoriteId)}
                            className="rounded-2xl border border-red-200 bg-red-50/60 p-2 text-red-500 transition-colors hover:bg-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-50 dark:border-transparent dark:bg-[#383838] dark:text-red-400 dark:hover:bg-red-500/20"
                          >
                            <HugeiconsIcon
                              icon={Delete02Icon}
                              size={16}
                              aria-hidden="true"
                            />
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

export default FavCourses;
