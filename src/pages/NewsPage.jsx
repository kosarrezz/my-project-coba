
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowDown01Icon,
  FilterHorizontalIcon,
  GridViewIcon,
  ListViewIcon,
  Search01Icon,
  Sorting05Icon,
} from "hugeicons-react";
import NewsHeroBanner from "../components/news-page/NewsHeroBanner";
import NewsGridCard from "../components/news-page/NewsGridCard";
import NewsListCard from "../components/news-page/NewsListCard";
import NewsFilterSidebar from "../components/news-page/NewsFilterSidebar";
import { getNews } from "../api/services/getNews/getNews";
import { getNewsCategories } from "../api/services/getNews/getNewsCategories";
import { useLanguage } from "../context/LanguageContext";
import { NewsPageTranslations } from "../constants/NewsTranslation/NewsPageTranslation";

const ITEMS_PER_PAGE = 12;
const VISIBLE_PAGES = 5;

const SORT_OPTIONS = [
  { id: "newest", labelKey: "newest", col: "InsertDate", type: "DESC" },
  { id: "popular", labelKey: "popular", col: "LikeCount", type: "DESC" },
  { id: "oldest", labelKey: "oldest", col: "InsertDate", type: "ASC" },
];

const NewsPage = () => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const t = NewsPageTranslations[language] || NewsPageTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  const sortRef = useRef(null);
  const [isGridView, setIsGridView] = useState(true);
  const [loading, setLoading] = useState(true);
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);
  const [rawNews, setRawNews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [isLoadingCategories, setIsLoadingCategories] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [debouncedSearch, setDebouncedSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedSort, setSelectedSort] = useState(SORT_OPTIONS[0]);
  const [selectedCategories, setSelectedCategories] = useState([]);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedSearch(searchQuery);
      setCurrentPage(1);
    }, 400);

    return () => clearTimeout(timer);
  }, [searchQuery]);

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (sortRef.current && !sortRef.current.contains(event.target)) {
        setIsSortOpen(false);
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => document.removeEventListener("mousedown", handleOutsideClick);
  }, []);

  const fetchNews = useCallback(async () => {
    try {
      setLoading(true);

      const response = await getNews({
        PageNumber: 1,
        RowsOfPage: 100,
        SortingCol: selectedSort.col,
        SortType: selectedSort.type,
      });

      setRawNews(Array.isArray(response?.news) ? response.news : []);
    } catch {
      setRawNews([]);
    } finally {
      setLoading(false);
    }
  }, [selectedSort]);

  const fetchCategories = useCallback(async () => {
    try {
      setIsLoadingCategories(true);

      const response = await getNewsCategories();
      const list = Array.isArray(response)
        ? response
        : response?.data || response?.result || [];

      setCategories(Array.isArray(list) ? list : []);
    } catch {
      setCategories([]);
    } finally {
      setIsLoadingCategories(false);
    }
  }, []);

  useEffect(() => {
    fetchNews();
    fetchCategories();
  }, [fetchNews, fetchCategories]);

  const filteredNews = useMemo(() => {
    let result = [...rawNews];
    const query = debouncedSearch.trim().toLowerCase();

    if (query) {
      result = result.filter((item) => {
        const title = item?.title || item?.googleTitle || "";
        return String(title).toLowerCase().includes(query);
      });
    }

    if (selectedCategories.length > 0) {
      result = result.filter((item) => {
        const categoryName = item?.newsCatregoryName || "";
        const categoryId = item?.newsCatregoryId;

        return selectedCategories.some(
          (category) =>
            category === categoryName ||
            category === categoryId ||
            String(category) === String(categoryId)
        );
      });
    }

    return result;
  }, [rawNews, debouncedSearch, selectedCategories]);

  const totalPages = Math.max(
    1,
    Math.ceil(filteredNews.length / ITEMS_PER_PAGE)
  );

  const safePage = Math.min(currentPage, totalPages);

  const paginatedNews = useMemo(() => {
    const start = (safePage - 1) * ITEMS_PER_PAGE;
    return filteredNews.slice(start, start + ITEMS_PER_PAGE);
  }, [filteredNews, safePage]);

  const pageNumbers = useMemo(() => {
    const start = Math.max(
      1,
      Math.min(safePage - Math.floor(VISIBLE_PAGES / 2), totalPages - VISIBLE_PAGES + 1)
    );
    const end = Math.min(totalPages, start + VISIBLE_PAGES - 1);

    return Array.from({ length: end - start + 1 }, (_, index) => start + index);
  }, [safePage, totalPages]);

  const goToPage = (nextPage) => {
    setCurrentPage(Math.min(Math.max(1, nextPage), totalPages));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const formatNum = (number) => String(number);

  return (
    <div
      className="min-h-screen bg-gray-50/50 px-4 py-6 dark:bg-[#181818] sm:px-6 lg:px-8"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-7xl">
        <NewsHeroBanner />

        <div className="flex flex-col items-start gap-8 lg:flex-row">
          <div className="w-full shrink-0 lg:w-72">
            <NewsFilterSidebar
              isOpenMobile={isMobileFilterOpen}
              onCloseMobile={() => setIsMobileFilterOpen(false)}
              categories={categories}
              isLoading={isLoadingCategories}
              selectedCategories={selectedCategories}
              onSelectCategory={(category) => {
                setSelectedCategories((previous) =>
                  previous.includes(category)
                    ? previous.filter((item) => item !== category)
                    : [...previous, category]
                );
                setCurrentPage(1);
              }}
            />
          </div>

          <div className="w-full flex-1">
            <div className="mb-6 flex flex-col items-center justify-between gap-4 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm dark:border-neutral-800 dark:bg-[#212121] lg:flex-row">
              <div className="flex w-full items-center gap-3 lg:flex-1">
                <div className="hidden shrink-0 items-center gap-1 rounded-2xl bg-gray-100 p-1.5 dark:bg-neutral-800 lg:flex">
                  <button
                    type="button"
                    onClick={() => setIsGridView(true)}
                    aria-label={t.gridTitle || "Grid view"}
                    aria-pressed={isGridView}
                    className={`rounded-xl p-2 ${
                      isGridView
                        ? "bg-white text-gray-800 shadow-sm dark:bg-[#212121] dark:text-white"
                        : "text-gray-400"
                    }`}
                  >
                    <GridViewIcon size={20} strokeWidth={2} />
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsGridView(false)}
                    aria-label={t.listTitle || "List view"}
                    aria-pressed={!isGridView}
                    className={`rounded-xl p-2 ${
                      !isGridView
                        ? "bg-white text-gray-800 shadow-sm dark:bg-[#212121] dark:text-white"
                        : "text-gray-400"
                    }`}
                  >
                    <ListViewIcon size={20} strokeWidth={2} />
                  </button>
                </div>

                <div className="relative flex-1">
                  <Search01Icon
                    size={16}
                    strokeWidth={2}
                    className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400"
                  />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(event) => setSearchQuery(event.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full rounded-2xl border border-transparent bg-gray-100/70 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 outline-none focus:border-[#0CBDE2] dark:border-neutral-700/50 dark:bg-neutral-800/80 dark:text-neutral-100"
                  />
                </div>

                <div ref={sortRef} className="relative hidden shrink-0 lg:block">
                  <button
                    type="button"
                    onClick={() => setIsSortOpen((previous) => !previous)}
                    className="flex items-center gap-2 rounded-2xl bg-gray-100 px-4 py-2.5 text-xs font-bold text-gray-700 hover:text-[#0CBDE2] dark:bg-neutral-800 dark:text-neutral-200"
                  >
                    <Sorting05Icon size={16} strokeWidth={2} />
                    <span>{t.sortLabels[selectedSort.labelKey]}</span>
                    <ArrowDown01Icon
                      size={14}
                      strokeWidth={2}
                      className={`transition-transform ${isSortOpen ? "rotate-180" : ""}`}
                    />
                  </button>

                  {isSortOpen && (
                    <div className="absolute start-0 z-20 mt-2 w-44 rounded-2xl border border-gray-100 bg-white py-2 shadow-lg dark:border-neutral-800 dark:bg-[#232323]">
                      {SORT_OPTIONS.map((sort) => (
                        <button
                          key={sort.id}
                          type="button"
                          onClick={() => {
                            setSelectedSort(sort);
                            setIsSortOpen(false);
                            setCurrentPage(1);
                          }}
                          className={`w-full px-4 py-2 text-start text-xs font-semibold ${
                            selectedSort.id === sort.id
                              ? "bg-[#0CBDE2]/10 text-[#0CBDE2]"
                              : "text-gray-600 dark:text-neutral-300"
                          }`}
                        >
                          {t.sortLabels[sort.labelKey]}
                        </button>
                      ))}
                    </div>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setIsMobileFilterOpen(true)}
                  className="flex shrink-0 items-center gap-2 rounded-2xl bg-[#0CBDE2] px-4 py-2.5 text-xs font-bold text-white lg:hidden"
                >
                  <FilterHorizontalIcon size={16} strokeWidth={2} />
                  <span>{t.filterSortBtn}</span>
                </button>
              </div>
            </div>

            {loading ? (
              <div className="py-24 text-center text-xs font-medium text-gray-400">
                {t.loading}
              </div>
            ) : paginatedNews.length > 0 ? (
              <>
                <div
                  className={
                    isGridView
                      ? "grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3"
                      : "flex flex-col gap-4"
                  }
                >
                  {paginatedNews.map((item) => {
                    const id = item.id;

                    return (
                      <div
                        key={id}
                        onClick={() => id && navigate(`/news/${id}`)}
                        className="cursor-pointer"
                      >
                        {isGridView ? (
                          <NewsGridCard news={item} />
                        ) : (
                          <NewsListCard news={item} />
                        )}
                      </div>
                    );
                  })}
                </div>

                {totalPages > 1 && (
                  <nav
                    className="mt-10 flex items-center justify-center gap-2"
                    dir="ltr"
                    aria-label="Pagination"
                  >
                    <button
                      type="button"
                      onClick={() => goToPage(safePage - 1)}
                      disabled={safePage <= 1}
                      aria-label="Previous page"
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#0CBDE2] text-lg font-bold text-white transition-colors hover:bg-[#0aa9c9] disabled:cursor-not-allowed disabled:bg-[#0CBDE2]/30 dark:disabled:bg-[#0CBDE2]/20"
                    >
                      ←
                    </button>

                    <div className="flex items-center gap-1.5">
                      {pageNumbers.map((pageNumber) => (
                        <button
                          key={pageNumber}
                          type="button"
                          onClick={() => goToPage(pageNumber)}
                          aria-current={pageNumber === safePage ? "page" : undefined}
                          aria-label={`Page ${pageNumber}`}
                          className={`h-9 w-9 rounded-xl text-xs font-bold transition-colors ${
                            pageNumber === safePage
                              ? "bg-[#0CBDE2] text-white shadow-sm"
                              : "border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 dark:border-neutral-800 dark:bg-[#212121] dark:text-neutral-300 dark:hover:bg-neutral-800"
                          }`}
                        >
                          {formatNum(pageNumber)}
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => goToPage(safePage + 1)}
                      disabled={safePage >= totalPages}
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
                <h3 className="mb-1 text-sm font-bold text-gray-800 dark:text-white">
                  {t.notFoundTitle}
                </h3>
                <p className="mb-4 text-xs text-gray-400">{t.notFoundDesc}</p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategories([]);
                    setSelectedSort(SORT_OPTIONS[0]);
                    setSearchQuery("");
                    setDebouncedSearch("");
                    setCurrentPage(1);
                  }}
                  className="rounded-xl bg-[#0CBDE2]/10 px-4 py-2 text-xs font-bold text-[#0CBDE2]"
                >
                  {t.clearFilters}
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsPage;
