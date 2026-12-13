import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowDown01Icon,
  BookOpen01Icon,
  FilterHorizontalIcon,
  GridViewIcon,
  ListViewIcon,
  Search01Icon,
} from "@hugeicons/core-free-icons";

import CoursesHeroBanner from "../components/courses-page/CoursesHeroBanner";
import CoursesGridCard from "../components/courses-page/CoursesGridCard";
import CoursesListCard from "../components/courses-page/CoursesListCard";
import CoursesFilterSidebar from "../components/courses-page/CoursesFilterSidebar";
import CourseCompareModal from "../components/courses-page/CourseCompareModal";
import { getCourses } from "../api/services/getCourses/getCourses";
import { useLanguage } from "../context/LanguageContext";
import { CoursesPageTranslation } from "../constants/CoursesTranslation/CoursesPageTranslation";
import {
  getCompareCourses,
  saveCompareCourses,
} from "../utils/courseCompareStorage";

const ITEMS_PER_PAGE = 12;
const VISIBLE_PAGES = 5;

const SORT_OPTIONS = [
  { id: "popular", col: "LikeCount", type: "DESC" },
  { id: "cheapest", col: "Cost", type: "ASC" },
  { id: "expensive", col: "Cost", type: "DESC" },
  { id: "newest", col: "InsertDate", type: "DESC" },
];

const getCoursesArray = (response) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;

  const data = response.data ?? response;
  if (Array.isArray(data)) return data;

  const lists = [
    data.courseFilterDtos,
    data.courses,
    data.courseList,
    data.items,
    data.list,
    data.result?.courseFilterDtos,
    data.result?.courses,
    data.result?.items,
    data.result?.list,
    data.data?.courseFilterDtos,
    data.data?.courses,
    data.data?.items,
    data.data?.list,
  ];

  return lists.find(Array.isArray) ?? [];
};

const cleanWord = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/\s+/g, "")
    .replace(/[^a-z0-9\u0600-\u06FF]/gi, "");

const CoursesPage = () => {
  const { language = "fa" } = useLanguage();
  const t = CoursesPageTranslation[language] || CoursesPageTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [isGridView, setIsGridView] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [courses, setCourses] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearchQuery, setDebouncedSearchQuery] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState(SORT_OPTIONS[0]);
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedPriceType, setSelectedPriceType] = useState("all");
  const [minPrice, setMinPrice] = useState(0);
  const [maxPrice, setMaxPrice] = useState(10000000);
  const [selectedTeacher, setSelectedTeacher] = useState("");
  const [compareCourses, setCompareCourses] = useState(getCompareCourses);
  const [isCompareModalOpen, setIsCompareModalOpen] = useState(false);

  useEffect(() => {
    saveCompareCourses(compareCourses);
  }, [compareCourses]);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      setDebouncedSearchQuery(searchQuery);
    }, 300);

    return () => clearTimeout(timeoutId);
  }, [searchQuery]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const response = await getCourses({
          PageNumber: 1,
          RowsOfPage: 100,
          SortingCol: "Active",
          SortType: "DESC",
        });

        setCourses(getCoursesArray(response));
      } catch {
        setCourses([]);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  const toggleCompare = (course) => {
    const courseId = course.courseId;

    const isSelected = compareCourses.some(
      (item) => item.courseId === courseId
    );

    if (isSelected) {
      setCompareCourses((previous) =>
        previous.filter((item) => item.courseId !== courseId)
      );
      return;
    }

    if (compareCourses.length >= 2) return;

    const nextCourses = [...compareCourses, course];
    setCompareCourses(nextCourses);

    if (nextCourses.length === 2) {
      setIsCompareModalOpen(true);
    }
  };

  const clearCompare = () => {
    setCompareCourses([]);
    setIsCompareModalOpen(false);
  };

  const filteredCourses = useMemo(() => {
    let result = [...courses];
    const query = debouncedSearchQuery.trim().toLowerCase();

    if (query) {
      result = result.filter((course) =>
        [
          course?.title,
          course?.courseTitle,
          course?.describe,
          course?.description,
          course?.teacherName,
          course?.technologyList,
        ].some((value) =>
          String(value || "")
            .toLowerCase()
            .includes(query)
        )
      );
    }

    if (selectedCategories.length) {
      result = result.filter((course) => {
        const technologies = [];

        if (typeof course?.technologyList === "string") {
          technologies.push(...course.technologyList.split(","));
        }

        if (Array.isArray(course?.technologies)) {
          course.technologies.forEach((technology) => {
            if (typeof technology === "string") {
              technologies.push(technology);
            } else if (technology?.name || technology?.techName) {
              technologies.push(technology.name || technology.techName);
            }
          });
        }

        if (course?.categoryName) technologies.push(course.categoryName);
        if (course?.techName) technologies.push(course.techName);
        if (course?.title) technologies.push(course.title);

        const ids = [
          course?.categoryId,
          course?.categoryID,
          course?.techId,
          course?.techID,
          course?.technologyId,
        ]
          .map((value) => String(value || "").trim())
          .filter(Boolean);

        const names = technologies.map(cleanWord).filter(Boolean);

        return selectedCategories.some((category) => {
          const categoryId = String(category || "").trim();
          const categoryName = cleanWord(category);

          return (
            ids.includes(categoryId) ||
            names.some(
              (name) =>
                name === categoryName ||
                name.includes(categoryName) ||
                categoryName.includes(name)
            )
          );
        });
      });
    }

    if (selectedTeacher) {
      const teacherValue = String(selectedTeacher).trim().toLowerCase();

      result = result.filter((course) => {
        const teacherId = String(
          course?.teacherId ??
            course?.teacherID ??
            course?.teacher?.id ??
            course?.teacher?.teacherId ??
            ""
        ).trim();

        const teacherName = String(
          course?.teacherName ??
            course?.teacher?.fullName ??
            course?.teacher?.name ??
            ""
        )
          .trim()
          .toLowerCase();

        return (
          teacherId === teacherValue ||
          teacherName === teacherValue ||
          teacherName.includes(teacherValue)
        );
      });
    }

    if (selectedPriceType !== "all") {
      result = result.filter((course) => {
        const cost = Number(course?.cost ?? course?.Cost ?? 0);
        return selectedPriceType === "free" ? cost === 0 : cost > 0;
      });
    }

    result = result.filter((course) => {
      const cost = Number(course?.cost ?? course?.Cost ?? 0);
      return cost >= minPrice && cost <= maxPrice;
    });

    result.sort((a, b) => {
      const aValue = a?.[selectedSort.col];
      const bValue = b?.[selectedSort.col];

      if (aValue == null && bValue == null) return 0;
      if (aValue == null) return 1;
      if (bValue == null) return -1;

      if (selectedSort.type === "ASC") return aValue > bValue ? 1 : -1;
      return aValue < bValue ? 1 : -1;
    });

    return result;
  }, [
    courses,
    debouncedSearchQuery,
    selectedCategories,
    selectedTeacher,
    selectedPriceType,
    minPrice,
    maxPrice,
    selectedSort,
  ]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredCourses.length / ITEMS_PER_PAGE)
  );

  const page = Math.min(currentPage, totalPages);
  const pageCourses = filteredCourses.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  );

  const pageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(
        page - Math.floor(VISIBLE_PAGES / 2),
        totalPages - VISIBLE_PAGES + 1
      )
    );
    const end = Math.min(totalPages, start + VISIBLE_PAGES - 1);

    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  }, [page, totalPages]);

  const formatNumber = (number) => {
    const locale =
      language === "fa" ? "fa-IR" : language === "ar" ? "ar-EG" : "en-US";

    return number.toLocaleString(locale);
  };

  const goToPage = (nextPage) => {
    setCurrentPage(Math.min(Math.max(1, nextPage), totalPages));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const clearFilters = () => {
    setSelectedCategories([]);
    setSelectedPriceType("all");
    setSelectedTeacher("");
    setSelectedSort(SORT_OPTIONS[0]);
    setSearchQuery("");
    setDebouncedSearchQuery("");
    setMinPrice(0);
    setMaxPrice(10000000);
    setCurrentPage(1);
  };

  const updateFilter = (setter, value) => {
    setter(value);
    setCurrentPage(1);
  };

  const renderCourse = (course) => {
    const isSelected = compareCourses.some(
      (item) => item.courseId === course.courseId
    );

    return (
      <div
        key={course.courseId}
        className="transition-transform duration-200 hover:-translate-y-1"
      >
        {isGridView ? (
          <CoursesGridCard
            course={course}
            isSelected={isSelected}
            onToggleCompare={toggleCompare}
          />
        ) : (
          <CoursesListCard
            course={course}
            isSelected={isSelected}
            onToggleCompare={toggleCompare}
          />
        )}
      </div>
    );
  };

  return (
    <div
      className="min-h-screen bg-gray-50/50 px-4 py-6 transition-colors duration-200 dark:bg-[#181818] sm:px-6 lg:px-8"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-7xl">
        <CoursesHeroBanner />

        <div className="mb-6 flex flex-col items-start justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-[#212121] sm:flex-row sm:items-center">
          <div>
            <h2 className="text-sm font-bold text-gray-800 dark:text-white">
              نمی‌دونی از چه سطحی شروع کنی؟
            </h2>
            <p className="mt-1 text-xs text-gray-400 dark:text-neutral-400">
              با پاسخ به چند سؤال ساده، سطح مناسب تو مشخص می‌شود.
            </p>
          </div>

          <Link
            to="/quiz"
            className="shrink-0 rounded-xl bg-[#0CBDE2] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0aa9c9]"
          >
            شروع تست تعیین سطح
          </Link>
        </div>

        <div className="mb-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-[#0CBDE2]/20 bg-white p-5 shadow-sm dark:border-[#0CBDE2]/20 dark:bg-[#212121] sm:flex-row">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-[#E6F7FA] p-3 text-[#0CBDE2] dark:bg-[#0CBDE2]/20">
              <HugeiconsIcon icon={BookOpen01Icon} size={24} />
            </div>
            <div>
              <h2 className="font-bold text-gray-800 dark:text-white">
                {t.budgetBannerTitle}
              </h2>
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                {t.budgetBannerDescription}
              </p>
            </div>
          </div>

          <Link
            to="/budget-builder"
            className="shrink-0 rounded-xl bg-[#0CBDE2] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#09a8c9]"
          >
            {t.budgetBannerButton}
          </Link>
        </div>

        <div className="flex flex-col items-start gap-8 lg:flex-row">
          <div className="w-full shrink-0 lg:w-72">
            <CoursesFilterSidebar
              isOpenMobile={isMobileFilterOpen}
              onCloseMobile={() => setIsMobileFilterOpen(false)}
              selectedCategories={selectedCategories}
              onSelectCategory={(category) => {
                setSelectedCategories((previous) =>
                  previous.includes(category)
                    ? previous.filter((item) => item !== category)
                    : [...previous, category]
                );
                setCurrentPage(1);
              }}
              selectedPriceType={selectedPriceType}
              setSelectedPriceType={(value) =>
                updateFilter(setSelectedPriceType, value)
              }
              minPrice={minPrice}
              setMinPrice={(value) => updateFilter(setMinPrice, value)}
              maxPrice={maxPrice}
              setMaxPrice={(value) => updateFilter(setMaxPrice, value)}
              selectedTeacher={selectedTeacher}
              setSelectedTeacher={(teacher) => {
                setSelectedTeacher((previous) =>
                  previous === teacher ? "" : teacher
                );
                setCurrentPage(1);
              }}
            />
          </div>

          <main className="w-full flex-1">
            <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm transition-colors duration-200 dark:border-neutral-800 dark:bg-[#212121] lg:flex-row">
              <div className="flex w-full items-center gap-3 lg:flex-1">
                <div className="hidden shrink-0 items-center gap-1 rounded-2xl bg-gray-100 p-1.5 dark:bg-neutral-800 lg:flex">
                  <button
                    type="button"
                    onClick={() => setIsGridView(true)}
                    aria-label={t.gridTitle}
                    aria-pressed={isGridView}
                    className={`rounded-xl p-2 transition-colors ${
                      isGridView
                        ? "bg-white text-gray-800 shadow-sm dark:bg-[#212121] dark:text-white"
                        : "text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
                    }`}
                  >
                    <HugeiconsIcon icon={GridViewIcon} size={20} />
                  </button>

                  <button
                    type="button"
                    onClick={() => setIsGridView(false)}
                    aria-label={t.listTitle}
                    aria-pressed={!isGridView}
                    className={`rounded-xl p-2 transition-colors ${
                      !isGridView
                        ? "bg-white text-gray-800 shadow-sm dark:bg-[#212121] dark:text-white"
                        : "text-gray-400 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-neutral-300"
                    }`}
                  >
                    <HugeiconsIcon icon={ListViewIcon} size={20} />
                  </button>
                </div>

                <div className="relative flex-1">
                  <label htmlFor="course-search" className="sr-only">
                    {t.searchPlaceholder}
                  </label>
                  <input
                    id="course-search"
                    type="search"
                    value={searchQuery}
                    onChange={(event) => {
                      setSearchQuery(event.target.value);
                      setCurrentPage(1);
                    }}
                    placeholder={t.searchPlaceholder}
                    className={`w-full rounded-2xl border border-transparent bg-gray-100/70 py-2.5 text-xs font-medium text-gray-800 placeholder:text-gray-400 focus:border-[#0CBDE2] focus:bg-white focus:outline-none dark:border-neutral-700/50 dark:bg-neutral-800/80 dark:text-neutral-100 dark:placeholder:text-neutral-500 dark:focus:bg-[#212121] ${
                      isRtl ? "pl-10 pr-4" : "pl-4 pr-10"
                    }`}
                  />
                  <span
                    className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400 dark:text-neutral-500 ${
                      isRtl ? "left-3" : "right-3"
                    }`}
                    aria-hidden="true"
                  >
                    <HugeiconsIcon icon={Search01Icon} size={16} />
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  aria-label={t.filterSortBtn}
                  className="flex shrink-0 items-center justify-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-4 py-2.5 text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#0aa9c9] lg:hidden"
                >
                  <HugeiconsIcon icon={FilterHorizontalIcon} size={16} />
                  <span>{t.filterSortBtn}</span>
                </button>
              </div>

              <div className="relative hidden shrink-0 lg:block">
                <label htmlFor="course-sort" className="sr-only">
                  {t.sortLabels[selectedSort.id]}
                </label>
                <select
                  id="course-sort"
                  value={selectedSort.id}
                  onChange={(event) => {
                    const option = SORT_OPTIONS.find(
                      (item) => item.id === event.target.value
                    );

                    if (option) {
                      setSelectedSort(option);
                      setCurrentPage(1);
                    }
                  }}
                  className="w-full cursor-pointer appearance-none rounded-2xl border border-transparent bg-gray-100 py-2.5 pl-9 pr-9 text-xs font-semibold text-gray-700 hover:bg-gray-200/70 focus:outline-none focus:ring-1 focus:ring-[#0CBDE2] dark:border-neutral-700/50 dark:bg-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-700/60 sm:w-auto"
                >
                  {SORT_OPTIONS.map((option) => (
                    <option key={option.id} value={option.id}>
                      {t.sortLabels[option.id]}
                    </option>
                  ))}
                </select>
                <span
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-500 dark:text-neutral-400 ${
                    isRtl ? "right-3" : "left-3"
                  }`}
                  aria-hidden="true"
                >
                  <HugeiconsIcon icon={FilterHorizontalIcon} size={16} />
                </span>
                <span
                  className={`pointer-events-none absolute top-1/2 -translate-y-1/2 text-gray-400 dark:text-neutral-500 ${
                    isRtl ? "left-3" : "right-3"
                  }`}
                  aria-hidden="true"
                >
                  <HugeiconsIcon icon={ArrowDown01Icon} size={14} />
                </span>
              </div>
            </div>

            {loading ? (
              <div
                className="animate-pulse py-24 text-center text-xs font-medium text-gray-400 dark:text-neutral-500"
                role="status"
                aria-live="polite"
              >
                {t.loading}
              </div>
            ) : pageCourses.length ? (
              <>
                <div
                  className={
                    isGridView
                      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                      : "flex flex-col gap-4"
                  }
                >
                  {pageCourses.map(renderCourse)}
                </div>

                {totalPages > 1 && (
                  <nav
                    className="mt-10 flex items-center justify-center gap-2"
                    dir="ltr"
                    aria-label="Pagination"
                  >
                    <button
                      type="button"
                      onClick={() => goToPage(page - 1)}
                      disabled={page <= 1}
                      aria-label="Previous page"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0CBDE2] text-lg font-bold text-white transition-colors hover:bg-[#0aa9c9] disabled:cursor-not-allowed disabled:bg-[#0CBDE2]/30 dark:disabled:bg-[#0CBDE2]/20"
                    >
                      ←
                    </button>

                    <div
                      className="flex items-center gap-1.5"
                      dir={isRtl ? "rtl" : "ltr"}
                    >
                      {pageNumbers.map((number) => (
                        <button
                          key={number}
                          type="button"
                          onClick={() => goToPage(number)}
                          aria-current={number === page ? "page" : undefined}
                          aria-label={`Page ${number}`}
                          className={`h-9 w-9 rounded-xl text-xs font-bold transition-colors ${
                            number === page
                              ? "bg-[#0CBDE2] text-white shadow-sm"
                              : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-neutral-800 dark:bg-[#212121] dark:text-neutral-300 dark:hover:bg-neutral-800/80"
                          }`}
                        >
                          {formatNumber(number)}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => goToPage(page + 1)}
                      disabled={page >= totalPages}
                      aria-label="Next page"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0CBDE2] text-lg font-bold text-white transition-colors hover:bg-[#0aa9c9] disabled:cursor-not-allowed disabled:bg-[#0CBDE2]/30 dark:disabled:bg-[#0CBDE2]/20"
                    >
                      →
                    </button>
                  </nav>
                )}
              </>
            ) : (
              <div className="my-6 rounded-3xl border border-gray-100 bg-white p-12 text-center shadow-sm dark:border-neutral-800 dark:bg-[#212121]">
                <h2 className="mb-1 text-sm font-bold text-gray-800 dark:text-white">
                  {t.notFoundTitle}
                </h2>
                <p className="mb-4 text-xs text-gray-400 dark:text-neutral-400">
                  {t.notFoundDesc}
                </p>
                <button
                  type="button"
                  onClick={clearFilters}
                  className="rounded-xl bg-[#0CBDE2]/10 px-4 py-2 text-xs font-bold text-[#0CBDE2] transition-colors hover:bg-[#0CBDE2]/20 dark:bg-[#0CBDE2]/20 dark:hover:bg-[#0CBDE2]/30"
                >
                  {t.clearFilters}
                </button>
              </div>
            )}
          </main>
        </div>
      </div>

      {compareCourses.length === 2 && !isCompareModalOpen && (
        <button
          type="button"
          onClick={() => setIsCompareModalOpen(true)}
          className="fixed bottom-6 left-6 z-40 flex items-center gap-2 rounded-2xl bg-[#0CBDE2] px-5 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#09a8c9] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2"
        >
          <span>
            {language === "fa"
              ? "مشاهده مقایسه"
              : language === "ar"
                ? "عرض المقارنة"
                : "View comparison"}
          </span>
          <span className="rounded-lg bg-white/20 px-2 py-0.5" dir="ltr">
            2
          </span>
        </button>
      )}

      {isCompareModalOpen && compareCourses.length === 2 && (
        <CourseCompareModal
          courses={compareCourses}
          onClose={() => setIsCompareModalOpen(false)}
          onClear={clearCompare}
        />
      )}
    </div>
  );
};

export default CoursesPage;