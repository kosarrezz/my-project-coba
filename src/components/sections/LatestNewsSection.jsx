import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { UserMultiple02Icon, Book02Icon } from "hugeicons-react";
import pythonBg from "../../assets/images/Rectangle 19266 (1).png";
import { useLanguage } from "../../context/LanguageContext";
import { LatestNewsTranslation } from "../../constants/LandingTranslation/LatestNewsTranslation";

import { getNewsList } from "../../api/services/news/newsService";



const NewsCardItem = ({ card, viewsSuffix }) => (
  <Link
    to={`/news/${card.id}`}
    className="group relative block h-[440px] w-full max-w-[340px] overflow-hidden rounded-[28px] shadow-lg transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-4 md:h-[460px] dark:focus-visible:ring-offset-[#181818]"
  >
    <article className="h-full">
      <img
        src={card.currentImageAddressTumb || pythonBg}
        alt=""
        loading="lazy"
        onError={(event) => {
          const image = event.currentTarget;

          if (image.getAttribute("src") !== pythonBg) {
            image.src = pythonBg;
          }
        }}
        className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
      />

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0b1320] via-[#0b1320]/60 to-transparent" />

      <div className="absolute inset-x-0 bottom-0 flex flex-col justify-end p-5 text-start text-white">
        <h3 className="mb-2 line-clamp-1 text-xl font-black">
          {card.title}
        </h3>

        <p className="mb-4 line-clamp-3 text-xs leading-relaxed text-gray-200">
          {card.miniDescribe}
        </p>

        <div className="flex items-center justify-between gap-3 border-t border-white/15 pt-3 text-xs text-gray-300">
          <div className="flex shrink-0 items-center gap-1.5">
            <UserMultiple02Icon size={16} aria-hidden="true" />

            <span>
              {card.currentView} {viewsSuffix}
            </span>
          </div>

          <div className="flex min-w-0 items-center gap-1.5">
            <Book02Icon
              size={16}
              aria-hidden="true"
              className="shrink-0"
            />

            <span className="truncate">{card.newsCatregoryName}</span>
          </div>
        </div>
      </div>
    </article>
  </Link>
);

const LatestNewsSection = () => {
  const { language } = useLanguage();
  const t = LatestNewsTranslation[language] ?? LatestNewsTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [activeTab, setActiveTab] = useState(0);
  const [news, setNews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let active = true;

    const fetchNews = async () => {
      try {
        const response = await getNewsList({
          PageNumber: 1,
          RowsOfPage: 3,
        });

        if (active) {
          setNews(response.news.slice(0, 3));
        }
      } catch {
        if (active) {
          setHasError(true);
        }
      } finally {
        if (active) {
          setIsLoading(false);
        }
      }
    };

    fetchNews();

    return () => {
      active = false;
    };
  }, []);

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full bg-white py-16 font-sans transition-colors duration-200 dark:bg-[#181818]"
    >
      <div className="mx-auto flex w-full max-w-[1180px] flex-col items-center px-4">
        <div className="mb-10 text-center">
          <div className="relative inline-block pb-3">
            <h2 className="text-[28px] font-black tracking-tight text-[#101828] md:text-[34px] dark:text-white">
              {t.heading}
            </h2>

            <svg
              className="absolute bottom-0 left-0 h-[14px] w-full -translate-y-1 text-[#0CBDE2] transition-colors duration-200 dark:text-[#07687C]"
              viewBox="0 0 220 20"
              fill="none"
              preserveAspectRatio="none"
              aria-hidden="true"
            >
              <path
                d="M 5 12 C 45 4, 90 3, 140 10 C 175 15, 205 13, 215 9"
                stroke="currentColor"
                strokeWidth="4.5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <p className="mt-3 text-[13px] text-[#98A2B3] md:text-sm dark:text-gray-300">
            {t.subheading}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {t.categories.map((category, index) => (
              <button
                key={category}
                type="button"
                aria-pressed={activeTab === index}
                onClick={() => setActiveTab(index)}
                className={`cursor-pointer rounded-full border px-5 py-1.5 text-xs font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2 active:scale-95 dark:focus-visible:ring-offset-[#181818] ${
                  activeTab === index
                    ? "border-[#0CBDE2] bg-[#0CBDE2] text-white shadow-sm dark:border-[#07687C] dark:bg-[#07687C]"
                    : "border-[#0CBDE2] bg-white text-[#0CBDE2] hover:bg-[#0CBDE2]/10 dark:border-[#07687C] dark:bg-transparent dark:text-[#07687C] dark:hover:bg-[#07687C]/10"
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        <div className="mb-12 w-full" aria-busy={isLoading}>
          {isLoading ? (
            <div
              className="flex min-h-[320px] items-center justify-center"
              role="status"
              aria-label={t.loading}
            >
              <span
                aria-hidden="true"
                className="h-10 w-10 animate-spin rounded-full border-4 border-cyan-200 border-t-cyan-600 dark:border-zinc-700 dark:border-t-cyan-400"
              />
            </div>
          ) : hasError ? (
            <div
              role="alert"
              className="flex min-h-[320px] items-center justify-center text-center text-sm text-gray-600 dark:text-gray-300"
            >
              {t.error}
            </div>
          ) : news.length === 0 ? (
            <div className="flex min-h-[320px] items-center justify-center text-center text-sm text-gray-600 dark:text-gray-300">
              {t.empty}
            </div>
          ) : (
            <div className="grid grid-cols-1 justify-items-center gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {news.map((card) => (
                <NewsCardItem
                  key={card.id}
                  card={card}
                  viewsSuffix={t.viewsSuffix}
                />
              ))}
            </div>
          )}
        </div>

        <Link
          to="/news"
          className="inline-flex cursor-pointer items-center justify-center rounded-full bg-[#0CBDE2] px-8 py-3 text-sm font-bold text-white shadow-md transition-colors duration-200 hover:bg-[#065a6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2 active:scale-95 dark:bg-[#07687C] dark:hover:bg-[#055363] dark:focus-visible:ring-offset-[#181818]"
        >
          {t.moreBtn}
        </Link>
      </div>
    </section>
  );
};

export default LatestNewsSection;
