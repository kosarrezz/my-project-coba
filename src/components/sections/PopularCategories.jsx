import { Link } from "react-router-dom";
import lineUnderTitle from "../../assets/images/line-6.png";
import { useLanguage } from "../../context/LanguageContext";
import { PopularCatTranslation } from "../../constants/LandingTranslation/PopularCatTranslation";



const CATEGORIES = [
  { id: 1 },
  { id: 2 },
  { id: 3 },
  { id: 4 },
  { id: 5 },
  { id: 6 },
  { id: 7 },
  { id: 8 },
];

function CategoryPillItem({ categoryTitle, isRtl, to = "/courses" }) {
  return (
    <Link
      to={to}
      dir={isRtl ? "rtl" : "ltr"}
      className="flex flex-shrink-0 cursor-pointer select-none items-center justify-between gap-3 rounded-full border border-[#EAECF0] bg-white px-5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#0CBDE2] hover:shadow-md active:scale-95 dark:border-[#333333] dark:bg-[#212121] dark:hover:border-[#07687C]"
    >
      <div className="flex items-center justify-center rounded-lg border border-[#0CBDE2] bg-[#0CBDE2]/10 px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[#0CBDE2] dark:border-[#07687C] dark:bg-[#07687C]/20 dark:text-[#38bdf8]">
        API
      </div>

      <span className="whitespace-nowrap text-[14px] font-bold text-[#1D2939] dark:text-white">
        {categoryTitle}
      </span>

      <div className="flex h-6 w-6 items-center justify-center rounded-full border border-[#D0D5DD] text-[#98A2B3] dark:border-[#444444] dark:text-gray-400">
        <svg
          className={`h-3.5 w-3.5 ${isRtl ? "" : "rotate-180"}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2.5"
          aria-hidden="true"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </div>
    </Link>
  );
}

function CategoryGroup({ categoryTitle, isRtl, language, row }) {
  return (
    <div className="marquee-group">
      {CATEGORIES.map((category, index) => (
        <CategoryPillItem
          key={`${row}-${language}-${category.id}-${index}`}
          categoryTitle={categoryTitle}
          isRtl={isRtl}
          to="/courses"
        />
      ))}
    </div>
  );
}

export default function PopularCategories() {
  const { language } = useLanguage();
  const t = PopularCatTranslation[language] ?? PopularCatTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full overflow-hidden bg-[#FBFDFE] py-16 transition-colors duration-200 dark:bg-[#181818]"
    >
      <style>{`
        @keyframes scrollLeft {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .marquee-container {
          width: 100%;
          overflow: hidden;
          direction: ltr;
        }

        .marquee-track {
          display: flex;
          width: max-content;
          flex-shrink: 0;
          animation: scrollLeft 40s linear infinite;
          will-change: transform;
        }

        .marquee-group {
          display: flex;
          flex-shrink: 0;
          gap: 1rem;
          padding-right: 1rem;
        }

        .marquee-container:hover .marquee-track {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
          }
        }
      `}</style>

      <div className="mx-auto max-w-[1200px] px-4 text-center">
        <div className="mb-2 flex flex-col items-center justify-center">
          <h2 className="text-[28px] font-black text-[#101828] md:text-[34px] dark:text-white">
            {t.title}
          </h2>
          <img
            src={lineUnderTitle}
            alt=""
            loading="lazy"
            className="-mt-2 pointer-events-none w-[150px] select-none"
          />
        </div>

        <p className="mb-12 text-[14px] text-[#667085] md:text-[15px] dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <div className="flex flex-col gap-4">
        <div className="marquee-container">
          <div className="marquee-track">
            <CategoryGroup
              categoryTitle={t.categoryTitle}
              isRtl={isRtl}
              language={language}
              row="row1-main"
            />
            <CategoryGroup
              categoryTitle={t.categoryTitle}
              isRtl={isRtl}
              language={language}
              row="row1-copy"
            />
          </div>
        </div>

        <div className="marquee-container">
          <div className="marquee-track">
            <CategoryGroup
              categoryTitle={t.categoryTitle}
              isRtl={isRtl}
              language={language}
              row="row2-main"
            />
            <CategoryGroup
              categoryTitle={t.categoryTitle}
              isRtl={isRtl}
              language={language}
              row="row2-copy"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
