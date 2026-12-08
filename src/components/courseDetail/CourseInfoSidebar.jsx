import { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Calendar03Icon,
  UserGroupIcon,
  StarIcon,
  TeacherIcon,
} from "hugeicons-react";
import toast from "react-hot-toast";

import { useLanguage } from "../../context/LanguageContext";
import { CouInfoSidebarTranslation } from "../../constants/CoursesTranslation/CoursesDetailTranslation/CouInfoSidebarTranslation";
import { getMyCoursesApi } from "../../api/services/Payment/Payment";
import apiClient from "../../api/interceptor/apiClient";

const CourseInfoSidebar = ({ course, onReserve }) => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const t =
    CouInfoSidebarTranslation[language] ||
    CouInfoSidebarTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [isStarting, setIsStarting] = useState(false);
  const [isCheckingStatus, setIsCheckingStatus] = useState(true);
  const [imageError, setImageError] = useState(false);
  const [isReserved, setIsReserved] = useState(false);
  const [isPaid, setIsPaid] = useState(false);

  const targetCourseId = course?.courseId || course?.id;
  const teacherId = course?.teacherId;

  const checkCourseStatus = useCallback(async () => {
    if (!targetCourseId) {
      setIsCheckingStatus(false);
      return;
    }

    try {
      setIsCheckingStatus(true);
      const [reservesRes, coursesRes] = await Promise.all([
        apiClient.get("/SharePanel/GetMyCoursesReserve"),
        getMyCoursesApi(),
      ]);

      const myCoursesList =
        coursesRes?.listOfMyCourses || (Array.isArray(coursesRes) ? coursesRes : []);
      const paidFound = myCoursesList.some(
        (c) => c.courseId === targetCourseId && c.paymentStatus === "پرداخت شده"
      );
      setIsPaid(paidFound);

      const rawReserves = Array.isArray(reservesRes.data) ? reservesRes.data : [];
      const reserveFound = rawReserves.some(
        (r) => r.courseId === targetCourseId
      );
      setIsReserved(reserveFound || Boolean(course?.isCourseReseve));
    } catch {
      setIsReserved(Boolean(course?.isCourseReseve));
    } finally {
      setIsCheckingStatus(false);
    }
  }, [targetCourseId, course?.isCourseReseve]);

  useEffect(() => {
    checkCourseStatus();
  }, [checkCourseStatus]);

  useEffect(() => {
    setImageError(false);
  }, [course?.imageAddress, course?.teacherAvatar]);

  const teacherAvatarSrc =
    (course?.imageAddress?.trim() || course?.teacherAvatar?.trim()) || null;

  const formatPrice = (value) => {
    if (!value || Number(value) === 0) return t.free;

    return `${Number(value).toLocaleString("fa-IR")} ${t.toman}`;
  };

  const formatDate = (value) => {
    if (!value) return t.unavailable;

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) {
      return value;
    }

    return new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
      dateStyle: "medium",
    }).format(date);
  };

  const handleStartLearning = async () => {
    if (isPaid || isReserved || isCheckingStatus) return;

    if (!onReserve) {
      toast.error(t.reserveNotConnected);
      return;
    }

    setIsStarting(true);

    try {
      const result = await onReserve();

      if (result === true) {
        setIsReserved(true);
        toast.success(t.reserveSuccess || "دوره شما با موفقیت رزرو شد.");
      }
    } finally {
      setIsStarting(false);
    }
  };

  const handleTeacherClick = () => {
    if (teacherId) {
      navigate(`/teachers/${teacherId}`);
    }
  };

  const ratingValue = Number(course?.currentRate || course?.courseRate);
  const rating = Number.isFinite(ratingValue)
    ? Math.max(0, Math.min(5, ratingValue))
    : 0;

  return (
    <aside className="w-full space-y-4" dir={isRtl ? "rtl" : "ltr"}>
      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-4 text-base font-bold text-gray-900 dark:text-white">
          {course?.title || t.unavailable}
        </h3>

        <div className="divide-y divide-gray-100 text-sm dark:divide-neutral-800">
          <div className="flex items-center justify-between gap-3 py-3">
            <span className="flex items-center gap-2 text-gray-500 dark:text-neutral-400">
              <UserGroupIcon size={18} className="shrink-0" />
              {t.students}
            </span>

            <span className="font-semibold text-gray-800 dark:text-neutral-200">
              {Number(course?.studentCount || course?.capacity || 0).toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <span className="text-gray-500 dark:text-neutral-400">
              {t.status}
            </span>

            <span className="font-semibold text-gray-800 dark:text-neutral-200">
              {course?.courseStatusName || course?.statusName || t.unavailable}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <span className="flex items-center gap-2 text-gray-500 dark:text-neutral-400">
              <Calendar03Icon size={18} className="shrink-0" />
              {t.start}
            </span>

            <span className="font-semibold text-gray-800 dark:text-neutral-200">
              {formatDate(course?.startTime)}
            </span>
          </div>

          <div className="flex items-center justify-between gap-3 py-3">
            <span className="flex items-center gap-2 text-gray-500 dark:text-neutral-400">
              <Calendar03Icon size={18} className="shrink-0" />
              {t.end}
            </span>

            <span className="font-semibold text-gray-800 dark:text-neutral-200">
              {formatDate(course?.endTime)}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between gap-3 border-t border-gray-100 pt-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={handleStartLearning}
            disabled={isStarting || isCheckingStatus || isPaid || isReserved}
            className={`rounded-xl px-5 py-2.5 text-sm font-bold text-white transition ${
              isPaid || isReserved
                ? "cursor-default bg-emerald-500"
                : "bg-[#0CBDE2] hover:bg-[#0aa6c7]"
            } disabled:opacity-70`}
          >
            {isCheckingStatus || isStarting
              ? t.loading
              : isPaid
                ? t.purchased
                : isReserved
                  ? t.reserved
                  : t.startLearning}
          </button>

          <div className={isRtl ? "text-left" : "text-right"}>
            <span className="mb-0.5 block text-xs text-gray-500 dark:text-neutral-400">
              {t.price}
            </span>

            <span className="text-base font-bold text-[#0CBDE2]">
              {formatPrice(course?.cost)}
            </span>
          </div>
        </div>
      </section>

      <section
        onClick={handleTeacherClick}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            handleTeacherClick();
          }
        }}
        tabIndex={teacherId ? 0 : undefined}
        role={teacherId ? "button" : undefined}
        className={`group rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-neutral-800 dark:bg-neutral-900 ${
          teacherId ? "cursor-pointer hover:border-[#0CBDE2]/40" : ""
        }`}
      >
        <div className="flex items-center gap-3">
          {teacherAvatarSrc && !imageError ? (
            <img
              src={teacherAvatarSrc}
              alt={course?.teacherName || t.unavailable}
              onError={() => setImageError(true)}
              className="h-12 w-12 shrink-0 rounded-full border border-gray-200 object-cover transition-transform group-hover:scale-105 dark:border-neutral-700"
            />
          ) : (
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-gray-200 bg-gray-100 text-gray-400 transition-colors group-hover:text-[#0CBDE2] dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-500">
              <TeacherIcon size={24} />
            </div>
          )}

          <div className="min-w-0">
            <h4 className="truncate text-sm font-bold text-gray-900 transition-colors group-hover:text-[#0CBDE2] dark:text-white dark:group-hover:text-[#0CBDE2]">
              {course?.teacherName || t.unavailable}
            </h4>

            {course?.teacherId && (
              <p className="mt-0.5 text-xs text-gray-400 dark:text-neutral-500">
                {t.teacherId}: {course.teacherId}
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center justify-between gap-3">
          <span className="text-xs text-gray-500 dark:text-neutral-400">
            {t.teacherRating}
          </span>

          <div
            className="flex items-center gap-0.5"
            dir="ltr"
            role="img"
            aria-label={`${rating} / 5`}
          >
            {Array.from({ length: 5 }, (_, index) => {
              const fill = Math.max(
                0,
                Math.min(1, rating - index)
              ) * 100;

              return (
                <span
                  key={index}
                  className="relative inline-flex items-center justify-center"
                >
                  <StarIcon
                    size={18}
                    className="fill-gray-300 text-gray-300 dark:fill-gray-600 dark:text-gray-600"
                  />

                  {fill > 0 && (
                    <StarIcon
                      size={18}
                      style={{
                        clipPath: `inset(0 ${100 - fill}% 0 0)`,
                      }}
                      className="absolute inset-0 fill-amber-400 text-amber-400"
                    />
                  )}
                </span>
              );
            })}
          </div>
        </div>
      </section>
    </aside>
  );
};

export default CourseInfoSidebar;
