
import { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  Bookmark02Icon,
  News01Icon,
  UserIcon,
  Search01Icon,
  PlayIcon,
  ViewIcon,
  Comment01Icon,
  ArrowLeft02Icon,
  ArrowRight02Icon,
  Tick02Icon,
} from "@hugeicons/core-free-icons";
import {
  getProfileInfo,
  getMyCourses,
  getMyCoursesReserve,
  getMyFavoriteNews,
} from "../../api/services/panel/panel";
import { getTopCourses } from "../../api/services/courseService/courseService";
import apiClient from "../../api/interceptor/apiClient";
import { useLanguage } from "../../context/LanguageContext";
import { DashboardTranslation } from "../../constants/PanelTranslation/DashboardTranslation";

const MAX_PRICE = 7000000;
const STEP_PRICE = 50000;

const Dashboard = () => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const t = DashboardTranslation[language] ?? DashboardTranslation.fa;
  const isRtl = language === "fa" || language === "ar";
  const dateLocale = t.localeDate ?? (isRtl ? "fa-IR" : "en-US");

  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState(null);
  const [coursesCount, setCoursesCount] = useState(0);
  const [reserveCount, setReserveCount] = useState(0);
  const [favNewsCount, setFavNewsCount] = useState(0);
  const [topCourses, setTopCourses] = useState([]);
  const [reservedCourseIds, setReservedCourseIds] = useState(new Set());
  const [paidCourseIds, setPaidCourseIds] = useState(new Set());
  const [reservingId, setReservingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [teacherQuery, setTeacherQuery] = useState("");
  const [priceRange, setPriceRange] = useState(MAX_PRICE);

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        setLoading(true);

        const [profileRes, coursesRes, reserveRes, favNewsRes, topCoursesRes] =
          await Promise.allSettled([
            getProfileInfo(),
            getMyCourses(),
            getMyCoursesReserve(),
            getMyFavoriteNews(),
            getTopCourses({ Count: 10 }),
          ]);

        if (profileRes.status === "fulfilled" && profileRes.value?.data) {
          setProfile(profileRes.value.data);
        }

        let paidIds = new Set();

        if (coursesRes.status === "fulfilled" && coursesRes.value?.data) {
          const data = coursesRes.value.data;
          const list = data?.listOfMyCourses ?? (Array.isArray(data) ? data : []);
          const paidCourses = list.filter(
            (item) => item.paymentStatus === "پرداخت شده"
          );

          paidIds = new Set(
            paidCourses.map((course) => course.courseId).filter(Boolean)
          );

          setPaidCourseIds(paidIds);
          setCoursesCount(paidCourses.length);
        }

        if (reserveRes.status === "fulfilled" && reserveRes.value?.data) {
          const list = Array.isArray(reserveRes.value.data)
            ? reserveRes.value.data
            : [];

          const reserveIds = new Set(
            list.map((item) => item.courseId).filter(Boolean)
          );

          setReservedCourseIds(reserveIds);

          const activeReserves = list.filter(
            (item) => !paidIds.has(item.courseId)
          );

          setReserveCount(activeReserves.length);
        }

        if (favNewsRes.status === "fulfilled" && favNewsRes.value?.data) {
          const list = favNewsRes.value.data?.myFavoriteNews ?? [];
          setFavNewsCount(list.length);
        }

        if (topCoursesRes.status === "fulfilled" && topCoursesRes.value) {
          const coursesData = Array.isArray(topCoursesRes.value)
            ? topCoursesRes.value
            : topCoursesRes.value?.data ?? [];

          setTopCourses(coursesData);
        }
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const userName =
    profile?.fName && profile?.lName
      ? `${profile.fName} ${profile.lName}`
      : profile?.user?.fName && profile?.user?.lName
        ? `${profile.user.fName} ${profile.user.lName}`
        : t.defaultUser;

  const profileCompletion = Number(profile?.profileValue) || 100;

  const handleStartLearning = async (courseId) => {
    try {
      setReservingId(courseId);

      await apiClient.post("/CourseReserve/ReserveAdd", { courseId });

      toast.success(t.reserveSuccess);
      setReservedCourseIds((previous) => new Set(previous).add(courseId));
      setReserveCount((previous) => previous + 1);
    } catch {
      toast.error(t.reserveError);
    } finally {
      setReservingId(null);
    }
  };

  const filteredCourses = useMemo(() => {
    return topCourses.filter((item) => {
      const title = item.title || "";
      const matchesSearch = searchQuery.trim()
        ? title.toLowerCase().includes(searchQuery.trim().toLowerCase())
        : true;

      const teacherName = item.teacherName || "";
      const matchesTeacher = teacherQuery.trim()
        ? teacherName.toLowerCase().includes(teacherQuery.trim().toLowerCase())
        : true;

      const cost = Number(item.cost) || 0;
      const matchesPrice = cost <= priceRange;

      return matchesSearch && matchesTeacher && matchesPrice;
    });
  }, [topCourses, searchQuery, teacherQuery, priceRange]);

  if (loading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-[320px] items-center justify-center"
        role="status"
        aria-label={t.loadingAria}
      >
        <span
          aria-hidden="true"
          className="size-10 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 dark:border-zinc-700 dark:border-t-cyan-400"
        />
      </div>
    );
  }

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="w-full space-y-6">
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl bg-gradient-to-l from-[#0CBDE2] to-blue-600 p-6 text-white shadow-sm lg:col-span-2">
          <div className="space-y-2">
            <h1 className="text-xl font-bold">
              {t.greeting} {userName}
            </h1>
            <p className="max-w-md text-xs font-medium text-cyan-100">
              {t.bannerSubtitle}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between">
            <span className="rounded-xl bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur-md">
              {t.studentPanelBadge}
            </span>

            <div className="flex size-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md">
              <HugeiconsIcon icon={UserIcon} size={28} className="text-white" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
          <h3 className="text-base font-bold text-gray-800 transition-colors dark:text-gray-100">
            {t.profileCompleted}
          </h3>

          <div className="relative my-4 flex size-28 items-center justify-center">
            <svg className="size-full -rotate-90" viewBox="0 0 100 100">
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="currentColor"
                strokeWidth="7"
                className="text-gray-100 dark:text-[#323232]"
              />
              <circle
                cx="50"
                cy="50"
                r="42"
                fill="none"
                stroke="#0CBDE2"
                strokeWidth="7"
                strokeLinecap="round"
                strokeDasharray="264"
                strokeDashoffset={264 - (264 * profileCompletion) / 100}
                className="transition-all duration-700 ease-out"
              />
            </svg>

            <span className="absolute text-2xl font-black text-[#0CBDE2]">
              {profileCompletion.toLocaleString(dateLocale)}%
            </span>
          </div>

          <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.accountStatus}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-[#0CBDE2]/10 text-[#0CBDE2]">
            <HugeiconsIcon icon={Book02Icon} size={24} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.myCoursesStat}
            </p>
            <h4 className="mt-0.5 text-lg font-bold text-gray-800 transition-colors dark:text-gray-100">
              {coursesCount.toLocaleString(dateLocale)} {t.coursesUnit}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-amber-500/10 text-amber-500">
            <HugeiconsIcon icon={Bookmark02Icon} size={24} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.activeReservesStat}
            </p>
            <h4 className="mt-0.5 text-lg font-bold text-gray-800 transition-colors dark:text-gray-100">
              {reserveCount.toLocaleString(dateLocale)} {t.reservesUnit}
            </h4>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
          <div className="flex size-12 items-center justify-center rounded-2xl bg-violet-500/10 text-violet-500">
            <HugeiconsIcon icon={News01Icon} size={24} />
          </div>
          <div>
            <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.favNewsStat}
            </p>
            <h4 className="mt-0.5 text-lg font-bold text-gray-800 transition-colors dark:text-gray-100">
              {favNewsCount.toLocaleString(dateLocale)} {t.articlesUnit}
            </h4>
          </div>
        </div>

        <div
          role="button"
          tabIndex={0}
          onClick={() => navigate("/panel/my-activities")}
          onKeyDown={(event) =>
            event.key === "Enter" && navigate("/panel/my-activities")
          }
          className="group flex cursor-pointer items-center justify-between rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-[#0CBDE2]/60 hover:shadow-md dark:border-[#333] dark:bg-[#232323]"
        >
          <div className="flex items-center gap-4">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-500 transition-colors group-hover:bg-[#0CBDE2]/10 group-hover:text-[#0CBDE2]">
              <HugeiconsIcon icon={Comment01Icon} size={24} />
            </div>
            <div>
              <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
                {t.myActivitiesStat}
              </p>
              <h4 className="mt-0.5 text-sm font-bold text-gray-800 transition-colors group-hover:text-[#0CBDE2] dark:text-gray-100">
                {t.viewComments}
              </h4>
            </div>
          </div>

          <div className="flex size-8 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-all group-hover:translate-x-0 rtl:group-hover:-translate-x-1 ltr:group-hover:translate-x-1 group-hover:bg-[#0CBDE2] group-hover:text-white dark:bg-[#323232]">
            <HugeiconsIcon
              icon={isRtl ? ArrowLeft02Icon : ArrowRight02Icon}
              size={16}
            />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={() => navigate("/panel/my-backpack")}
        className="group flex w-full items-center justify-between gap-4 rounded-3xl border border-gray-200 bg-white p-5 text-start shadow-sm transition-all hover:border-[#0CBDE2]/60 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333] dark:bg-[#232323]"
      >
        <div className="flex items-center gap-4">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-[#0CBDE2]/10 text-[#0CBDE2]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="size-6"
              aria-hidden="true"
            >
              <path d="M7 7V5.5A2.5 2.5 0 0 1 9.5 3h5A2.5 2.5 0 0 1 17 5.5V7" />
              <rect x="4" y="7" width="16" height="14" rx="3" />
              <path d="M4 12h16M9 12v2m6-2v2" />
              <path d="M9 3v2m6-2v2" />
            </svg>
          </div>

          <div>
            <h3 className="font-bold text-gray-800 transition-colors group-hover:text-[#0CBDE2] dark:text-gray-100">
              {t.backpackTitle}
            </h3>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {t.backpackDescription}
            </p>
          </div>
        </div>

        <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gray-100 text-gray-400 transition-all group-hover:bg-[#0CBDE2] group-hover:text-white dark:bg-[#323232]">
          <HugeiconsIcon
            icon={isRtl ? ArrowLeft02Icon : ArrowRight02Icon}
            size={16}
          />
        </div>
      </button>

      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] md:grid-cols-3">
        <div>
          <label
            htmlFor="dashboard-search-course"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.searchCourseLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              aria-hidden="true"
            />
            <input
              id="dashboard-search-course"
              type="text"
              placeholder={t.searchCoursePlaceholder}
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="dashboard-search-teacher"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.teacherLabel}
          </label>
          <input
            id="dashboard-search-teacher"
            type="text"
            placeholder={t.teacherPlaceholder}
            value={teacherQuery}
            onChange={(event) => setTeacherQuery(event.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
          />
        </div>

        <div className="space-y-2">
          <div className="flex justify-between text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            <span>{t.priceRangeLabel}</span>
            <span className="font-bold text-[#0CBDE2]">
              {t.upTo} {priceRange.toLocaleString(dateLocale)} {t.currency}
            </span>
          </div>
          <input
            type="range"
            aria-label={t.priceRangeLabel}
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
        {filteredCourses.length === 0 ? (
          <div className="py-20 text-center text-xs text-gray-400 dark:text-neutral-500">
            {t.emptyCourses}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-[#383838] dark:text-gray-400">
                  <th className="px-5 py-3.5 text-start font-medium">{t.colCourseName}</th>
                  <th className="px-5 py-3.5 text-start font-medium">{t.colTeacher}</th>
                  <th className="px-5 py-3.5 text-start font-medium">{t.colPrice}</th>
                  <th className="px-5 py-3.5 text-center font-medium">{t.colActions}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]/60">
                {filteredCourses.map((item) => {
                  const courseId = item.courseId;
                  const cost = Number(item.cost) || 0;
                  const isCurrentReserving = reservingId === courseId;
                  const isPaid = paidCourseIds.has(courseId);
                  const isReserved = reservedCourseIds.has(courseId);

                  return (
                    <tr
                      key={courseId}
                      className="transition-colors hover:bg-gray-50/70 dark:hover:bg-[#323232]/40"
                    >
                      <td className="px-5 py-4 font-bold text-gray-800 transition-colors dark:text-gray-100">
                        {item.title}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        {item.teacherName}
                      </td>
                      <td className="px-5 py-4 font-semibold text-gray-800 transition-colors dark:text-gray-200">
                        {cost > 0
                          ? `${cost.toLocaleString(dateLocale)} ${t.currency}`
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
                              <HugeiconsIcon icon={Tick02Icon} size={15} aria-hidden="true" />
                              {t.purchased}
                            </button>
                          ) : isReserved ? (
                            <button
                              type="button"
                              onClick={() => navigate("/panel/my-reserves")}
                              className="flex items-center gap-1.5 rounded-2xl bg-emerald-600 px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-500"
                            >
                              <HugeiconsIcon icon={Tick02Icon} size={15} aria-hidden="true" />
                              {t.reserved}
                            </button>
                          ) : (
                            <button
                              type="button"
                              disabled={isCurrentReserving}
                              onClick={() => handleStartLearning(courseId)}
                              className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:opacity-50"
                            >
                              <HugeiconsIcon icon={PlayIcon} size={15} />
                              {isCurrentReserving ? t.reserving : t.startLearning}
                            </button>
                          )}

                          <button
                            type="button"
                            aria-label={t.viewCourseAria}
                            onClick={() => navigate(`/courses/${courseId}`)}
                            className="rounded-2xl border border-gray-200 bg-gray-50 p-2 text-gray-600 transition-colors hover:border-[#0CBDE2] hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#383838] dark:bg-[#323232] dark:text-gray-300"
                          >
                            <HugeiconsIcon icon={ViewIcon} size={16} />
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

export default Dashboard;
