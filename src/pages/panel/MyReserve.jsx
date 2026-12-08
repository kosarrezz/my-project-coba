import { useCallback, useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  Calendar03Icon,
  Delete02Icon,
  PlayIcon,
  Cancel01Icon,
  CreditCardIcon,
} from "@hugeicons/core-free-icons";
import http from "../../api/interceptor/apiClient";
import { getMyCoursesApi } from "../../api/services/Payment/Payment";
import { useLanguage } from "../../context/LanguageContext";
import { MyReservTranslation } from "../../constants/PanelTranslation/MyReserve";

const MyReserve = () => {
  const { language = "fa" } = useLanguage();
  const t = MyReservTranslation[language] || MyReservTranslation.fa;
  const isRtl = language === "fa" || language === "ar";
  const dateLocale = t.localeDate || (isRtl ? "fa-IR" : "en-US");
  const navigate = useNavigate();

  const [reserves, setReserves] = useState([]);
  const [loading, setLoading] = useState(true);
  const [courseQuery, setCourseQuery] = useState("");
  const [teacherQuery, setTeacherQuery] = useState("");
  const [selectedReserve, setSelectedReserve] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const confirmBtnRef = useRef(null);

  const fetchMyReserves = useCallback(async () => {
    try {
      setLoading(true);
      const [reservesRes, coursesRes] = await Promise.all([
        http.get("/SharePanel/GetMyCoursesReserve"),
        getMyCoursesApi(),
      ]);

      const rawReserves = Array.isArray(reservesRes.data) ? reservesRes.data : [];
      const myCoursesList = coursesRes?.listOfMyCourses || (Array.isArray(coursesRes) ? coursesRes : []);

      const paidReserveIds = new Set(
        myCoursesList
          .filter((c) => c.paymentStatus === "پرداخت شده")
          .map((c) => c.reserveId)
          .filter(Boolean)
      );

      const activeReserves = rawReserves.filter((r) => {
        const id = r.reserveId || r.id;
        return !paidReserveIds.has(id);
      });

      setReserves(activeReserves);
    } catch {
      setReserves([]);
      toast.error(t.fetchError);
    } finally {
      setLoading(false);
    }
  }, [t.fetchError]);

  useEffect(() => {
    fetchMyReserves();
  }, [fetchMyReserves]);

  useEffect(() => {
    if (selectedReserve) {
      confirmBtnRef.current?.focus();
    }
  }, [selectedReserve]);

  const formatDate = (value) => {
    if (!value) return t.unknownDate;
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return t.unknownDate;
    return date.toLocaleDateString(dateLocale);
  };

  const handleDelete = async (reserveId) => {
    try {
      setDeletingId(reserveId);
      await http.delete("/CourseReserve", {
        data: { id: reserveId },
      });
      toast.success(t.deleteSuccess);
      await fetchMyReserves();
    } catch {
      toast.error(t.deleteError);
    } finally {
      setDeletingId(null);
    }
  };

  const handleConfirmPayment = () => {
    if (!selectedReserve) return;
    const reserveIdentifier = selectedReserve.reserveId || selectedReserve.id;
    if (!reserveIdentifier) {
      toast.error(t.invalidReserve);
      return;
    }
    setSelectedReserve(null);
    navigate(`/panel/payment/${reserveIdentifier}`, {
      state: { reserve: selectedReserve },
    });
  };

  const normalizedCourseQuery = courseQuery.trim().toLowerCase();
  const normalizedTeacherQuery = teacherQuery.trim().toLowerCase();

  const filteredReserves = reserves.filter((reserve) => {
    const courseName = (reserve.courseName || "").toLowerCase();
    const teacherName = (reserve.teacher || "").toLowerCase();
    return (
      courseName.includes(normalizedCourseQuery) &&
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
            htmlFor="reserve-course-search"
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
              id="reserve-course-search"
              type="text"
              placeholder={t.courseSearchPlaceholder}
              value={courseQuery}
              onChange={(event) => setCourseQuery(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="reserve-teacher-search"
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
              id="reserve-teacher-search"
              type="text"
              placeholder={t.teacherSearchPlaceholder}
              value={teacherQuery}
              onChange={(event) => setTeacherQuery(event.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0CBDE2]" />
          </div>
        ) : filteredReserves.length === 0 ? (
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
                  <th className="px-5 py-3.5 text-center font-medium">
                    {t.colActions}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]/60">
                {filteredReserves.map((reserve) => {
                  const reserveId = reserve.reserveId || reserve.id;
                  const isDeleting = deletingId === reserveId;

                  return (
                    <tr
                      key={reserveId}
                      className="transition-colors hover:bg-gray-50/70 dark:hover:bg-[#323232]/40"
                    >
                      <td className="px-5 py-4 font-bold text-gray-800 transition-colors dark:text-gray-100">
                        {reserve.courseName}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        {reserve.teacher}
                      </td>
                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white ${
                            reserve.accept ? "bg-emerald-600" : "bg-amber-500"
                          }`}
                        >
                          {reserve.accept ? t.accepted : t.pending}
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
                          <span>
                            {formatDate(reserve.startDate)} —{" "}
                            {formatDate(reserve.endDate)}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedReserve(reserve)}
                            className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-3.5 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                          >
                            <HugeiconsIcon
                              icon={PlayIcon}
                              size={15}
                              aria-hidden="true"
                            />
                            {t.startLearning}
                          </button>
                          <button
                            type="button"
                            disabled={isDeleting}
                            aria-label={t.deleteReserve}
                            title={t.deleteReserve}
                            onClick={() => handleDelete(reserveId)}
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

      {selectedReserve && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reserve-modal-title"
          onKeyDown={(event) => {
            if (event.key === "Escape") setSelectedReserve(null);
          }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
        >
          <div className="w-full max-w-md rounded-3xl border border-gray-200 bg-white p-6 shadow-2xl transition-colors dark:border-[#333] dark:bg-[#232323]">
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="flex size-9 items-center justify-center rounded-xl bg-cyan-50 text-[#0CBDE2] dark:bg-[#323232]">
                  <HugeiconsIcon
                    icon={CreditCardIcon}
                    size={20}
                    aria-hidden="true"
                  />
                </span>
                <h2
                  id="reserve-modal-title"
                  className="text-sm font-bold text-gray-800 dark:text-gray-100"
                >
                  {t.modalTitle}
                </h2>
              </div>

              <button
                type="button"
                aria-label={t.modalCancel}
                onClick={() => setSelectedReserve(null)}
                className="rounded-lg p-1.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:hover:bg-[#323232] dark:hover:text-gray-200"
              >
                <HugeiconsIcon
                  icon={Cancel01Icon}
                  size={18}
                  aria-hidden="true"
                />
              </button>
            </div>

            <p className="mb-2 text-xs font-semibold text-gray-800 dark:text-gray-200">
              {selectedReserve.courseName}
            </p>
            <p className="mb-6 text-xs leading-relaxed text-gray-500 dark:text-gray-400">
              {t.modalDesc}
            </p>

            <div className="flex gap-3">
              <button
                ref={confirmBtnRef}
                type="button"
                onClick={handleConfirmPayment}
                className="flex-1 rounded-2xl bg-[#0CBDE2] py-2.5 text-center text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
              >
                {t.modalConfirm}
              </button>
              <button
                type="button"
                onClick={() => setSelectedReserve(null)}
                className="rounded-2xl border border-gray-200 bg-gray-50 px-5 py-2.5 text-xs font-medium text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-300 dark:border-[#383838] dark:bg-[#323232] dark:text-gray-300 dark:hover:bg-[#383838]"
              >
                {t.modalCancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyReserve;
