
import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import { FilterIcon,Search01Icon,ArrowDown01Icon,Cancel01Icon,} from "@hugeicons/core-free-icons";
import { useLanguage } from "../../context/LanguageContext";
import { NewsFilterTranslations } from "../../constants/NewsTranslation/NewsFilterTranslation";

const NewsFilterSidebar = ({
  isOpenMobile,
  onCloseMobile,
  categories = [],
  selectedCategories = [],
  onSelectCategory,
  searchValue = "",
  onSearchChange,
  isLoading = false,
}) => {
  const { language = "fa" } = useLanguage();

  const t =
    NewsFilterTranslations[language] || NewsFilterTranslations.fa;

  const isRtl = language === "fa" || language === "ar";

  const [isCategoriesOpen, setIsCategoriesOpen] = useState(true);
  const [internalSearch, setInternalSearch] = useState("");
  const [showAll, setShowAll] = useState(false);

  const searchText = internalSearch.trim().toLowerCase();

  const filteredCategories = categories.filter((category) =>
    category.categoryName.toLowerCase().includes(searchText)
  );

  const displayedCategories = showAll
    ? filteredCategories
    : filteredCategories.slice(0, 5);

  const content = (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full rounded-3xl border border-gray-200 bg-white p-5 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]"
    >
      <div className="relative mb-5">
        <HugeiconsIcon
          icon={FilterIcon}
          size={20}
          className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
        />

        <input
          type="text"
          value={searchValue}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder={t.inputPlaceholder}
          aria-label={t.inputPlaceholder}
          className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-3 pe-4 ps-11 text-xs font-semibold text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
        />
      </div>

      <div>
        <button
          type="button"
          onClick={() => setIsCategoriesOpen((open) => !open)}
          aria-expanded={isCategoriesOpen}
          className="flex w-full items-center justify-between py-2 text-sm font-bold text-gray-700 transition-colors hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:text-gray-200"
        >
          <span>{t.categories}</span>

          <HugeiconsIcon
            icon={ArrowDown01Icon}
            size={18}
            className={`transition-transform duration-200 ${
              isCategoriesOpen ? "" : "-rotate-90"
            }`}
          />
        </button>

        <div className="my-2 h-px w-full bg-gray-200 dark:bg-[#383838]" />

        {isCategoriesOpen && (
          <div className="pt-2">
            <div className="relative mb-4">
              <HugeiconsIcon
                icon={Search01Icon}
                size={17}
                className="pointer-events-none absolute start-3 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
              />

              <input
                type="text"
                value={internalSearch}
                onChange={(event) => setInternalSearch(event.target.value)}
                placeholder={t.searchPlaceholder}
                aria-label={t.searchPlaceholder}
                className="w-full rounded-2xl border border-gray-200 bg-gray-50 py-2.5 pe-3 ps-10 text-xs font-medium text-gray-700 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#383838] dark:text-gray-200 dark:placeholder-gray-400"
              />
            </div>

            {isLoading ? (
              <div className="animate-pulse space-y-2">
                <div className="h-6 w-full rounded bg-gray-100 dark:bg-[#323232]" />
                <div className="h-6 w-full rounded bg-gray-100 dark:bg-[#323232]" />
                <div className="h-6 w-full rounded bg-gray-100 dark:bg-[#323232]" />
              </div>
            ) : displayedCategories.length > 0 ? (
              <div className="space-y-3">
                {displayedCategories.map((category) => (
                  <label
                    key={category.id}
                    className="group flex cursor-pointer items-center justify-between py-0.5 text-xs text-gray-700 transition-colors hover:text-[#0CBDE2] dark:text-gray-200"
                  >
                    <span className="select-none font-medium group-hover:text-[#0CBDE2]">
                      {category.categoryName}
                    </span>

                    <input
                      type="checkbox"
                      checked={selectedCategories.includes(
                        category.categoryName
                      )}
                      onChange={() =>
                        onSelectCategory(category.categoryName)
                      }
                      className="h-4 w-4 cursor-pointer rounded accent-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:bg-[#323232]"
                    />
                  </label>
                ))}

                <div className="my-2 h-px w-full bg-gray-200 dark:bg-[#383838]" />

                {filteredCategories.length > 5 && (
                  <button
                    type="button"
                    onClick={() => setShowAll((value) => !value)}
                    className="mt-2 text-xs font-bold text-[#0CBDE2] transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                  >
                    {showAll ? t.showLess : t.showMore}
                  </button>
                )}
              </div>
            ) : (
              <div className="py-3 text-center text-xs text-gray-400 dark:text-neutral-500">
                {t.noCategories}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden w-full lg:block">{content}</div>

      {isOpenMobile && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-sm lg:hidden">
          <div
            role="dialog"
            aria-modal="true"
            aria-label={t.categories}
            className="h-full w-80 overflow-y-auto bg-white p-6 dark:bg-[#232323]"
          >
            <div className="mb-5 flex items-center justify-between">
              <span className="text-sm font-bold text-gray-800 dark:text-gray-200">
                {t.categories}
              </span>

              <button
                type="button"
                onClick={onCloseMobile}
                aria-label="Close"
                className="rounded-lg p-1 text-gray-400 hover:text-gray-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:hover:text-gray-200"
              >
                <HugeiconsIcon icon={Cancel01Icon} size={20} />
              </button>
            </div>

            {content}
          </div>
        </div>
      )}
    </>
  );
};

export default NewsFilterSidebar;
