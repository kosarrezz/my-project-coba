
import { useEffect, useMemo, useRef, useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Cancel01Icon,
  Search01Icon,
  ArrowDown01Icon,
  CheckmarkSquare01Icon,
} from "@hugeicons/core-free-icons";
import { useLanguage } from "../../context/LanguageContext";
import { getTechnologies } from "../../api/services/getTechnologies/getTechnologies";
import { getTeachers } from "../../api/services/getTeachers/getTeachers";
import { CoursesFilterTranslations } from "../../constants/CoursesTranslation/CoursesFilterTranslation";

const MIN_PRICE = 0;
const MAX_PRICE = 10000000;
const STEP = 10000;
const VISIBLE_COUNT = 3;

const getArray = (response) => {
  if (Array.isArray(response)) return response;
  if (Array.isArray(response?.data)) return response.data;
  if (Array.isArray(response?.result)) return response.result;
  return [];
};

const CoursesFilterSidebar = ({
  onSelectCategory,
  selectedCategories = [],
  selectedPriceType = "all",
  setSelectedPriceType,
  minPrice = MIN_PRICE,
  setMinPrice,
  maxPrice = MAX_PRICE,
  setMaxPrice,
  selectedTeacher = "",
  setSelectedTeacher,
  isOpenMobile = false,
  onCloseMobile,
}) => {
  const { language = "fa" } = useLanguage();
  const t = CoursesFilterTranslations[language] ?? CoursesFilterTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  const [technologies, setTechnologies] = useState([]);
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [techSearch, setTechSearch] = useState("");
  const [teacherSearch, setTeacherSearch] = useState("");
  const [showAllTechs, setShowAllTechs] = useState(false);
  const [showAllTeachers, setShowAllTeachers] = useState(false);
  const [openSections, setOpenSections] = useState({
    tech: true,
    price: true,
    teacher: true,
  });

  const trackRef = useRef(null);
  const [activeThumb, setActiveThumb] = useState(null);

  useEffect(() => {
    const loadFilters = async () => {
      try {
        const [techResponse, teacherResponse] = await Promise.all([
          getTechnologies(),
          getTeachers(),
        ]);

        setTechnologies(getArray(techResponse));
        setTeachers(getArray(teacherResponse));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadFilters();
  }, []);

  useEffect(() => {
    if (!activeThumb) return;

    const handleMove = (event) => {
      if (!trackRef.current) return;

      const rect = trackRef.current.getBoundingClientRect();
      const clientX = event.touches
        ? event.touches[0].clientX
        : event.clientX;

      const offset = isRtl ? rect.right - clientX : clientX - rect.left;
      const ratio = Math.max(0, Math.min(1, offset / rect.width));
      const value = Math.round((ratio * MAX_PRICE) / STEP) * STEP;

      if (activeThumb === "min") {
        setMinPrice?.(Math.min(value, maxPrice - STEP));
      } else {
        setMaxPrice?.(Math.max(value, minPrice + STEP));
      }
    };

    const stopDragging = () => setActiveThumb(null);

    window.addEventListener("mousemove", handleMove);
    window.addEventListener("mouseup", stopDragging);
    window.addEventListener("touchmove", handleMove);
    window.addEventListener("touchend", stopDragging);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      window.removeEventListener("mouseup", stopDragging);
      window.removeEventListener("touchmove", handleMove);
      window.removeEventListener("touchend", stopDragging);
    };
  }, [activeThumb, isRtl, maxPrice, minPrice, setMaxPrice, setMinPrice]);

  const filteredTechs = useMemo(() => {
    const query = techSearch.trim().toLowerCase();

    return technologies.filter((item) => {
      const name = String(item?.techName ?? item?.name ?? "");
      return name.toLowerCase().includes(query);
    });
  }, [technologies, techSearch]);

  const filteredTeachers = useMemo(() => {
    const query = teacherSearch.trim().toLowerCase();

    return teachers.filter((item) => {
      const name = String(item?.fullName ?? item?.teacherName ?? "");
      return name.toLowerCase().includes(query);
    });
  }, [teachers, teacherSearch]);

  const minPercent = ((minPrice - MIN_PRICE) / MAX_PRICE) * 100;
  const maxPercent = ((maxPrice - MIN_PRICE) / MAX_PRICE) * 100;

  const noResultsText =
    language === "fa"
      ? "موردی پیدا نشد"
      : language === "ar"
        ? "لم يتم العثور على نتائج"
        : "No results found";

  const toggleSection = (section) => {
    setOpenSections((current) => ({
      ...current,
      [section]: !current[section],
    }));
  };

  const renderSectionTitle = (title, section) => (
    <button
      type="button"
      onClick={() => toggleSection(section)}
      aria-expanded={openSections[section]}
      className="flex w-full items-center justify-between text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
    >
      <span className="text-sm font-bold text-gray-700 dark:text-gray-200">
        {title}
      </span>
      <HugeiconsIcon
        icon={ArrowDown01Icon}
        size={16}
        className={`text-gray-400 transition-transform dark:text-gray-300 ${
          openSections[section] ? "rotate-180" : ""
        }`}
      />
    </button>
  );

  const renderCheckbox = (checked) => (
    <span
      className={`flex size-4 shrink-0 items-center justify-center rounded border transition-colors ${
        checked
          ? "border-[#0CBDE2] bg-[#0CBDE2]"
          : "border-gray-200 dark:border-transparent dark:bg-[#323232]"
      }`}
    >
      {checked && (
        <HugeiconsIcon
          icon={CheckmarkSquare01Icon}
          size={14}
          className="text-white"
        />
      )}
    </span>
  );

  const renderItems = (
    items,
    showAll,
    setShowAll,
    renderItem,
    searchActive = false
  ) => (
    <>
      {items.length > 0 ? (
        items
          .slice(0, showAll || searchActive ? items.length : VISIBLE_COUNT)
          .map(renderItem)
      ) : (
        <p className="py-2 text-xs text-gray-400 dark:text-neutral-500">
          {noResultsText}
        </p>
      )}

      {!searchActive && items.length > VISIBLE_COUNT && (
        <button
          type="button"
          onClick={() => setShowAll((value) => !value)}
          className="text-xs font-bold text-[#0CBDE2] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
        >
          {showAll ? t.showLess : t.showMore}
        </button>
      )}
    </>
  );

  const filterContent = (
    <div dir={isRtl ? "rtl" : "ltr"} className="flex flex-col">
      <div className="mx-auto mb-4 h-1 w-12 rounded-full bg-gray-200 dark:bg-[#383838] lg:hidden" />

      <div className="mb-3 flex items-center justify-between border-b border-gray-200 pb-3 dark:border-[#383838] lg:hidden">
        <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
          {t.title}
        </span>
        <button
          type="button"
          onClick={onCloseMobile}
          aria-label={t.title}
          className="rounded-lg p-1 text-gray-400 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:hover:text-gray-200"
        >
          <HugeiconsIcon icon={Cancel01Icon} size={20} />
        </button>
      </div>

      <div className="relative mb-5">
        <HugeiconsIcon
          icon={Search01Icon}
          size={17}
          className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
          aria-hidden="true"
        />
        <input
          type="search"
          value={techSearch}
          onChange={(event) => setTechSearch(event.target.value)}
          placeholder={t.searchTech}
          className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-3 pe-4 ps-11 text-xs font-semibold text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>

      <section className="mb-5 border-b border-gray-200 pb-5 dark:border-[#383838]">
        {renderSectionTitle(t.categories, "tech")}

        {openSections.tech &&
          (loading ? (
            <p className="py-2 text-center text-xs text-gray-400 dark:text-neutral-500">
              {t.loading}
            </p>
          ) : (
            <div className="mt-3 space-y-2">
              {renderItems(
                filteredTechs,
                showAllTechs,
                setShowAllTechs,
                (tech) => {
                  const name = String(tech?.techName ?? tech?.name ?? "");
                  const id = String(tech?.id ?? tech?.techId ?? "");
                  const key = name || id;

                  const checked =
                    selectedCategories.includes(key) ||
                    (id && selectedCategories.includes(id));

                  return (
                    <button
                      key={key}
                      type="button"
                      role="checkbox"
                      aria-checked={Boolean(checked)}
                      onClick={() => onSelectCategory?.(key)}
                      className="group flex w-full items-center gap-2.5 rounded-lg py-1 text-xs text-gray-700 transition-colors hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:text-gray-200"
                    >
                      {renderCheckbox(checked)}
                      <span className="select-none font-medium group-hover:text-[#0CBDE2]">
                        {name}
                      </span>
                    </button>
                  );
                },
                Boolean(techSearch.trim())
              )}
            </div>
          ))}
      </section>

      <section className="mb-5 border-b border-gray-200 pb-5 dark:border-[#383838]">
        {renderSectionTitle(t.price, "price")}

        {openSections.price && (
          <div className="mt-3">
            <div
              className="relative mx-2 my-4 h-1.5 rounded-full bg-gray-200 dark:bg-[#383838]"
              ref={trackRef}
            >
              <div
                className="absolute inset-y-0 rounded-full bg-[#0CBDE2]"
                style={
                  isRtl
                    ? {
                        right: `${minPercent}%`,
                        left: `${100 - maxPercent}%`,
                      }
                    : {
                        left: `${minPercent}%`,
                        right: `${100 - maxPercent}%`,
                      }
                }
              />

              {[["min", minPercent], ["max", maxPercent]].map(
                ([thumb, percent]) => (
                  <button
                    key={thumb}
                    type="button"
                    aria-label={thumb === "min" ? t.from : t.to}
                    onMouseDown={() => setActiveThumb(thumb)}
                    onTouchStart={() => setActiveThumb(thumb)}
                    style={{
                      [isRtl ? "right" : "left"]: `calc(${percent}% - 8px)`,
                    }}
                    className="absolute -top-1.5 size-4 cursor-grab rounded-full border-2 border-white bg-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#232323]"
                  />
                )
              )}
            </div>

            <p className="mb-4 text-center text-xs font-medium text-gray-700 dark:text-gray-200">
              {t.from} {minPrice.toLocaleString(isRtl ? "fa-IR" : "en-US")}{" "}
              {t.to} {maxPrice.toLocaleString(isRtl ? "fa-IR" : "en-US")}{" "}
              {t.toman}
            </p>

            <div className="flex items-center justify-between text-xs text-gray-700 dark:text-gray-200">
              {[
                { id: "all", label: t.all },
                { id: "paid", label: t.paid },
                { id: "free", label: t.free },
              ].map(({ id, label }) => {
                const checked = selectedPriceType === id;

                return (
                  <button
                    key={id}
                    type="button"
                    role="checkbox"
                    aria-checked={checked}
                    onClick={() => setSelectedPriceType?.(id)}
                    className="flex items-center gap-1.5 rounded-md p-1 font-medium transition-colors hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                  >
                    {renderCheckbox(checked)}
                    {label}
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <section>
        {renderSectionTitle(t.teachers, "teacher")}

        {openSections.teacher && (
          <div className="mt-3">
            <div className="relative mb-3">
              <HugeiconsIcon
                icon={Search01Icon}
                size={16}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
                aria-hidden="true"
              />
              <input
                type="search"
                value={teacherSearch}
                onChange={(event) => setTeacherSearch(event.target.value)}
                placeholder={t.searchTeacher}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-2.5 pe-3 ps-10 text-xs font-medium text-gray-700 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#383838] dark:text-gray-200 dark:placeholder-gray-400"
              />
            </div>

            {loading ? (
              <p className="py-2 text-center text-xs text-gray-400 dark:text-neutral-500">
                {t.loading}
              </p>
            ) : (
              <div className="space-y-2">
                {renderItems(
                  filteredTeachers,
                  showAllTeachers,
                  setShowAllTeachers,
                  (teacher) => {
                    const id = String(teacher?.teacherId ?? teacher?.id ?? "");
                    const name = String(
                      teacher?.fullName ?? teacher?.teacherName ?? ""
                    );

                    const checked =
                      String(selectedTeacher) === id ||
                      String(selectedTeacher) === name;

                    return (
                      <button
                        key={id || name}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() =>
                          setSelectedTeacher?.(checked ? "" : id || name)
                        }
                        className="group flex w-full items-center gap-2.5 rounded-lg py-1 text-xs text-gray-700 transition-colors hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:text-gray-200"
                      >
                        {renderCheckbox(checked)}
                        <span className="select-none font-medium group-hover:text-[#0CBDE2]">
                          {name}
                        </span>
                      </button>
                    );
                  },
                  Boolean(teacherSearch.trim())
                )}
              </div>
            )}
          </div>
        )}

        <button
          type="button"
          onClick={onCloseMobile}
          className="mt-4 w-full rounded-2xl bg-[#0CBDE2] py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] lg:hidden"
        >
          {t.apply}
        </button>
      </section>
    </div>
  );

  return (
    <>
      <aside className="hidden h-fit w-full max-w-80 shrink-0 rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] lg:block">
        {filterContent}
      </aside>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 backdrop-blur-sm lg:hidden">
          <div className="max-h-[85vh] w-full overflow-y-auto rounded-t-3xl bg-white p-5 transition-colors dark:bg-[#232323]">
            {filterContent}
          </div>
        </div>
      )}
    </>
  );
};

export default CoursesFilterSidebar;
