import React, { useState, useEffect, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  ViewIcon,
  Calendar03Icon,
  Book02Icon,
  CheckmarkCircle02Icon,
  Clock01Icon,
} from "@hugeicons/core-free-icons";
import { getMyCoursesComments } from "../../../api/services/panel/panel";
import { useLanguage } from "../../../context/LanguageContext";
import { myActivitiesTranslation } from "../../../constants/PanelTranslation/MyActivities";

const MyCoursesComments = () => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const t = myActivitiesTranslation[language] ?? myActivitiesTranslation.fa;

  const [loading, setLoading] = useState(true);
  const [comments, setComments] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getMyCoursesComments();
        const responseData = res?.data ?? res;
        const data = Array.isArray(responseData)
          ? responseData
          : responseData?.myCommentsDtos ??
            responseData?.myCoursesCommetDtos ??
            responseData?.myCoursesCommentDtos ??
            responseData?.data ??
            [];
        setComments(Array.isArray(data) ? data : []);
      } catch {
        setComments([]);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const filteredComments = useMemo(() => {
    return comments.filter((item) => {
      const q = search.trim().toLowerCase();
      if (!q) return true;
      const title = (item.title || "").toLowerCase();
      const desc = (item.describe || "").toLowerCase();
      const courseTitle = (
        item.course?.title ||
        item.courseTitle ||
        ""
      ).toLowerCase();
      return title.includes(q) || desc.includes(q) || courseTitle.includes(q);
    });
  }, [comments, search]);

  const handleNavigate = (courseId, commentId) => {
    if (!courseId) return;
    navigate(`/courses/${courseId}#comment-${commentId}`);
  };

  if (loading) {
    return (
      <div className="flex min-h-[220px] items-center justify-center">
        <span className="h-8 w-8 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 dark:border-zinc-700 dark:border-t-cyan-400" />
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="relative max-w-sm">
        <HugeiconsIcon
          icon={Search01Icon}
          size={18}
          className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
        />
        <input
          type="text"
          placeholder={t.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>

      {filteredComments.length === 0 ? (
        <div className="rounded-3xl border border-gray-200 bg-white py-16 text-center text-xs text-gray-400 transition-colors dark:border-[#333] dark:bg-[#232323] dark:text-neutral-500">
          {t.emptyCourses}
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredComments.map((item) => {
            const courseId = item.courseId || item.course?.courseId || item.course?.id;
            const courseTitle =
              item.course?.title || item.courseTitle || t.targetCourse;
            const dateStr = item.insertDate
              ? new Date(item.insertDate).toLocaleDateString(
                  language === "fa"
                    ? "fa-IR"
                    : language === "ar"
                    ? "ar-EG"
                    : "en-US"
                )
              : "";

            return (
              <div
                key={item.id}
                className="flex flex-col justify-between rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-all hover:border-[#0CBDE2]/50 dark:border-[#333] dark:bg-[#232323]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 border-b border-gray-100 pb-3 dark:border-[#333]">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0CBDE2]">
                      <HugeiconsIcon icon={Book02Icon} size={16} />
                      <span className="line-clamp-1">{courseTitle}</span>
                    </div>
                    {item.accept ? (
                      <span className="flex items-center gap-1 rounded-xl bg-emerald-500/10 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                        <HugeiconsIcon icon={CheckmarkCircle02Icon} size={13} />
                        {t.statusAccepted}
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 rounded-xl bg-amber-500/10 px-2.5 py-1 text-[11px] font-semibold text-amber-600 dark:text-amber-400">
                        <HugeiconsIcon icon={Clock01Icon} size={13} />
                        {t.statusPending}
                      </span>
                    )}
                  </div>

                  <div>
                    <h4 className="text-xs font-bold text-gray-800 dark:text-gray-100">
                      {item.title}
                    </h4>
                    <p className="mt-1 text-xs leading-relaxed text-gray-600 dark:text-gray-300">
                      {item.describe}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-gray-100 pt-3 text-xs text-gray-400 dark:border-[#333] dark:text-gray-400">
                  <div className="flex items-center gap-1.5 text-[11px]">
                    <HugeiconsIcon icon={Calendar03Icon} size={14} />
                    <span>{dateStr}</span>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleNavigate(courseId, item.id)}
                    className="flex items-center gap-1.5 rounded-xl bg-[#0CBDE2]/10 px-3 py-1.5 text-xs font-semibold text-[#0CBDE2] transition-colors hover:bg-[#0CBDE2] hover:text-white"
                  >
                    <HugeiconsIcon icon={ViewIcon} size={14} />
                    <span>{t.viewDetails}</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default MyCoursesComments;
