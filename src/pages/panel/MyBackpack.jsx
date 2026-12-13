
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  BookOpen01Icon,
  Delete02Icon,
  ArrowLeft01Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";

import {
  getBackpacks,
  deleteBackpack,
} from "../../api/services/budgetService/budgetService";
import { getMyCoursesReserve } from "../../api/services/panel/panel";
import apiClient from "../../api/interceptor/apiClient";
import { useLanguage } from "../../context/LanguageContext";
import { MyBackpackTranslation } from "../../constants/PanelTranslation/MyBackpackTranslation";

const MyBackpack = () => {
  const navigate = useNavigate();

  const { language = "fa" } = useLanguage();
  const t = MyBackpackTranslation[language] || MyBackpackTranslation.fa;
  const isRtl = language === "fa" || language === "ar";
  const numberLocale =
    language === "fa" ? "fa-IR" : language === "ar" ? "ar" : "en-US";

  const [backpacks, setBackpacks] = useState([]);
  const [reservedCourses, setReservedCourses] = useState(new Set());
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [reservingId, setReservingId] = useState(null);
  const [expandedBackpackId, setExpandedBackpackId] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      const [backpacksRes, reservesRes] = await Promise.allSettled([
        getBackpacks(),
        getMyCoursesReserve(),
      ]);

      if (backpacksRes.status === "fulfilled") {
        setBackpacks(
          Array.isArray(backpacksRes.value) ? backpacksRes.value : []
        );
      } else {
        toast.error(t.loadError);
      }

      if (reservesRes.status === "fulfilled") {
        const list = Array.isArray(reservesRes.value?.data)
          ? reservesRes.value.data
          : [];

        setReservedCourses(
          new Set(list.map((item) => item.courseId).filter(Boolean))
        );
      }

      setLoading(false);
    };

    fetchData();
  }, []);

  const formatPrice = (price) =>
    `${Number(price || 0).toLocaleString(numberLocale)} ${t.currency}`;

  const handleToggleBackpack = (backpackId) => {
    setExpandedBackpackId((currentId) =>
      currentId === backpackId ? null : backpackId
    );
  };

  const handleDelete = async (backpackId) => {
    try {
      setDeletingId(backpackId);
      await deleteBackpack(backpackId);

      setBackpacks((previous) =>
        previous.filter((backpack) => backpack.id !== backpackId)
      );

      if (expandedBackpackId === backpackId) {
        setExpandedBackpackId(null);
      }

      toast.success(t.deleteSuccess);
    } catch {
      toast.error(t.deleteError);
    } finally {
      setDeletingId(null);
    }
  };

  const handleReserve = async (courseId) => {
    if (reservedCourses.has(courseId)) return;

    try {
      setReservingId(courseId);

      await apiClient.post("/CourseReserve/ReserveAdd", { courseId });

      setReservedCourses((previous) => new Set(previous).add(courseId));
      toast.success(t.reserveSuccess);
    } catch {
      toast.error(t.reserveError);
    } finally {
      setReservingId(null);
    }
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="w-full space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-900">
        <div>
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600">
              <HugeiconsIcon icon={BookOpen01Icon} size={24} />
            </div>

            <h1 className="text-xl font-bold text-zinc-800 dark:text-white">
              {t.title}
            </h1>
          </div>

          <p className="mt-3 text-sm text-zinc-500 dark:text-zinc-400">
            {t.description}
          </p>
        </div>

        <Link
          to="/budget-builder"
          className="inline-flex items-center gap-2 rounded-xl bg-[#0CBDE2] px-5 py-3 text-sm font-bold text-white transition hover:bg-cyan-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 focus-visible:ring-offset-2"
        >
          <HugeiconsIcon icon={BookOpen01Icon} size={18} />
          {t.createBackpack}
        </Link>
      </div>

      {loading ? (
        <div className="flex justify-center rounded-3xl border border-gray-200 bg-white py-20 shadow-sm dark:border-[#333] dark:bg-[#232323]">
          <div className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0CBDE2]" />
        </div>
      ) : backpacks.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <div className="mx-auto mb-4 flex size-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-600 dark:bg-cyan-950">
            <HugeiconsIcon icon={BookOpen01Icon} size={28} />
          </div>

          <h2 className="font-bold text-zinc-800 dark:text-white">
            {t.emptyTitle}
          </h2>

          <p className="mt-2 text-sm text-zinc-500 dark:text-zinc-400">
            {t.emptyDescription}
          </p>

          <Link
            to="/budget-builder"
            className="mt-5 inline-flex items-center gap-2 font-semibold text-cyan-600 hover:text-cyan-700"
          >
            {t.createBackpack}
            <HugeiconsIcon
              icon={ArrowLeft01Icon}
              size={18}
              className={isRtl ? "" : "rotate-180"}
            />
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {backpacks.map((backpack) => {
            const isExpanded = expandedBackpackId === backpack.id;
            const courses = Array.isArray(backpack.courses)
              ? backpack.courses
              : [];

            return (
              <section
                key={backpack.id}
                className="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm transition-colors dark:border-zinc-800 dark:bg-zinc-900"
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex min-w-0 items-center gap-3">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-cyan-500/10 text-cyan-600">
                        <HugeiconsIcon icon={BookOpen01Icon} size={24} />
                      </div>

                      <div className="min-w-0">
                        <h2 className="truncate font-bold text-zinc-800 dark:text-white">
                          {backpack.title}
                        </h2>

                        <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                          {t.createdAt}:{" "}
                          {backpack.createdAt
                            ? new Date(backpack.createdAt).toLocaleDateString(
                                t.localeDate
                              )
                            : t.unknownDate}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleDelete(backpack.id)}
                      disabled={deletingId === backpack.id}
                      className="inline-flex items-center gap-2 rounded-xl border border-red-200 px-3 py-2 text-xs font-semibold text-red-500 transition hover:bg-red-50 disabled:opacity-50 dark:border-red-900/50 dark:hover:bg-red-950/30"
                    >
                      <HugeiconsIcon icon={Delete02Icon} size={16} />
                      {deletingId === backpack.id ? t.deleting : t.delete}
                    </button>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.budget}
                      </p>
                      <p className="mt-2 font-bold text-zinc-800 dark:text-white">
                        {formatPrice(backpack.budget)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-zinc-50 p-4 dark:bg-zinc-800/70">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.totalCost}
                      </p>
                      <p className="mt-2 font-bold text-zinc-800 dark:text-white">
                        {formatPrice(backpack.totalCost)}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-emerald-50/70 p-4 dark:bg-emerald-950/20">
                      <p className="text-xs text-zinc-500 dark:text-zinc-400">
                        {t.remainingBudget}
                      </p>
                      <p className="mt-2 font-bold text-emerald-600 dark:text-emerald-400">
                        {formatPrice(backpack.remainingBudget)}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleToggleBackpack(backpack.id)}
                    aria-expanded={isExpanded}
                    className="mt-5 flex w-full items-center justify-between rounded-xl border border-zinc-200 px-4 py-3 text-sm font-bold text-zinc-700 transition hover:border-cyan-400 hover:bg-cyan-50/50 hover:text-cyan-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
                  >
                    <span>
                      {t.selectedCourses} ({courses.length})
                    </span>

                    <HugeiconsIcon
                      icon={ArrowLeft01Icon}
                      size={18}
                      className={`transition-transform ${
                        isExpanded
                          ? "rotate-90"
                          : isRtl
                          ? "-rotate-90"
                          : "rotate-180"
                      }`}
                    />
                  </button>
                </div>

                {isExpanded && (
                  <div className="space-y-3 border-t border-zinc-100 bg-zinc-50/70 p-5 dark:border-zinc-800 dark:bg-zinc-950/30">
                    {courses.length > 0 ? (
                      courses.map((course) => {
                        const isReserved = reservedCourses.has(
                          course.courseId
                        );
                        const isReserving = reservingId === course.courseId;

                        return (
                          <div
                            key={course.courseId}
                            className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900"
                          >
                            <div className="min-w-0">
                              <Link
                                to={`/courses/${course.courseId}`}
                                className="font-bold text-zinc-800 transition hover:text-cyan-600 dark:text-white"
                              >
                                {course.title}
                              </Link>

                              <p className="mt-1 text-xs text-zinc-500 dark:text-zinc-400">
                                {course.teacherName || t.noTeacher}
                              </p>

                              <p className="mt-2 text-sm font-bold text-cyan-600">
                                {formatPrice(course.cost)}
                              </p>
                            </div>

                            {isReserved ? (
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
                                onClick={() => handleReserve(course.courseId)}
                                disabled={isReserving}
                                className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:opacity-50"
                              >
                                {isReserving ? t.reserving : t.reserve}
                              </button>
                            )}
                          </div>
                        );
                      })
                    ) : (
                      <p className="py-5 text-center text-sm text-zinc-500">
                        {t.noCourses}
                      </p>
                    )}
                  </div>
                )}
              </section>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyBackpack;
