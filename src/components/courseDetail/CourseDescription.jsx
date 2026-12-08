import React, { useState, useMemo } from "react";
import {
  BookOpen01Icon,
  PlayListIcon,
  ArrowDown01Icon,
  PlayCircle02Icon,
  LockKeyIcon,
} from "hugeicons-react";
import { useLanguage } from "../../context/LanguageContext";
import { CouDescTranslation } from "../../constants/CoursesTranslation/CoursesDetailTranslation/CouDescTranslation";

const parseCourseDescription = (describe, fallbackText) => {
  if (!describe) return fallbackText;

  if (typeof describe !== "string") return fallbackText;

  try {
    const parsed = JSON.parse(describe);
    if (parsed?.blocks && Array.isArray(parsed.blocks)) {
      const extractedText = parsed.blocks
        .map((block) => block?.data?.text || "")
        .filter(Boolean)
        .join("\n\n");
      return extractedText || fallbackText;
    }
    return fallbackText;
  } catch {
    return describe;
  }
};

const CourseDescription = ({ course }) => {
  const { language = "fa" } = useLanguage();
  const t = CouDescTranslation[language] || CouDescTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [activeTab, setActiveTab] = useState("description");
  const [openChapterId, setOpenChapterId] = useState(1);

  const parsedDescription = useMemo(() => {
    return parseCourseDescription(course?.describe, t.defaultDescription);
  }, [course?.describe, t.defaultDescription]);

  const prerequisites = t.defaultPrerequisites || [];
  const curriculum = t.curriculum || [];

  const toggleChapter = (id) => {
    setOpenChapterId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900 lg:p-8"
    >
      <div className="mb-6 flex items-center gap-6 border-b border-gray-100 pb-3 dark:border-neutral-800">
        <button
          type="button"
          onClick={() => setActiveTab("description")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] sm:text-base ${
            activeTab === "description"
              ? "border-[#0CBDE2] text-[#0CBDE2]"
              : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-neutral-300"
          }`}
        >
          <BookOpen01Icon size={20} />
          {t.descriptionTab}
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("curriculum")}
          className={`flex items-center gap-2 border-b-2 pb-3 text-sm font-bold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] sm:text-base ${
            activeTab === "curriculum"
              ? "border-[#0CBDE2] text-[#0CBDE2]"
              : "border-transparent text-gray-400 hover:text-gray-600 dark:hover:text-neutral-300"
          }`}
        >
          <PlayListIcon size={20} />
          {t.curriculumTab}
        </button>
      </div>

      {activeTab === "description" ? (
        <div className="space-y-6 text-sm text-gray-600 dark:text-neutral-300 sm:text-base">
          <div>
            <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-white sm:text-lg">
              {t.aboutCourse}
            </h3>
            <p className="whitespace-pre-line leading-8">{parsedDescription}</p>
          </div>

          <div className="border-t border-gray-100 pt-5 dark:border-neutral-800">
            <h3 className="mb-3 text-base font-bold text-gray-900 dark:text-white sm:text-lg">
              {t.prerequisites}
            </h3>
            <ul className="list-inside list-disc space-y-2 text-xs text-gray-500 dark:text-neutral-400 sm:text-sm">
              {prerequisites.map((item, idx) => (
                <li key={idx}>{item}</li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {curriculum.map((chapter) => {
            const isOpen = openChapterId === chapter.id;
            return (
              <div
                key={chapter.id}
                className="overflow-hidden rounded-2xl border border-gray-100 bg-gray-50/50 dark:border-neutral-800 dark:bg-neutral-800/40"
              >
                <button
                  type="button"
                  onClick={() => toggleChapter(chapter.id)}
                  aria-expanded={isOpen}
                  className="flex w-full items-center justify-between p-4 text-start transition-colors hover:bg-gray-100/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:hover:bg-neutral-800/80"
                >
                  <span className="text-sm font-bold text-gray-800 dark:text-neutral-100 sm:text-base">
                    {chapter.title}
                  </span>

                  <div className="flex items-center gap-3 text-xs text-gray-400">
                    <span className="hidden sm:inline">{chapter.totalDuration}</span>
                    <ArrowDown01Icon
                      size={18}
                      className={`transition-transform duration-200 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </div>
                </button>

                {isOpen && (
                  <div className="space-y-2 border-t border-gray-100 bg-white p-4 dark:border-neutral-800 dark:bg-neutral-900">
                    {chapter.episodes?.map((ep) => (
                      <div
                        key={ep.id}
                        tabIndex={0}
                        className="flex items-center justify-between rounded-xl px-3 py-2 text-xs transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#0CBDE2] dark:hover:bg-neutral-800/60 sm:text-sm"
                      >
                        <div className="flex items-center gap-2 text-gray-700 dark:text-neutral-200">
                          {ep.isFree ? (
                            <PlayCircle02Icon size={18} className="shrink-0 text-[#0CBDE2]" />
                          ) : (
                            <LockKeyIcon size={18} className="shrink-0 text-gray-400" />
                          )}
                          <span>{ep.title}</span>
                          {ep.isFree && (
                            <span className="rounded-full bg-cyan-50 px-2 py-0.5 text-[10px] font-bold text-[#0CBDE2] dark:bg-cyan-950/40">
                              {t.free}
                            </span>
                          )}
                        </div>

                        <span className="text-xs text-gray-400">{ep.duration}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};

export default CourseDescription;
