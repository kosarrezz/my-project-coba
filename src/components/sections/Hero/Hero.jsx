import { Link } from "react-router-dom";
import HeroStats from "./HeroStats";
import { useLanguage } from "../../../context/LanguageContext";
import { HeroTranslation } from "../../../constants/LandingTranslation/HeroTranslation";



const Hero = () => {
  const { language } = useLanguage();
  const t = HeroTranslation[language] ?? HeroTranslation.fa;

  return (
    <section className="w-full bg-transparent px-4 pb-14 pt-8 text-center transition-colors duration-200 dark:bg-[#212121]">
      <div className="mx-auto flex max-w-3xl flex-col items-center">
        <h1 className="flex flex-wrap items-center justify-center gap-2 text-2xl font-bold leading-tight text-[#1e293b] dark:text-white sm:text-4xl md:text-5xl">
          <span>{t.part1}</span>

          <span className="my-1 inline-flex items-center justify-center rounded-full bg-[#5CD3EC] px-4 py-1 text-xl font-medium text-white shadow-sm transition-colors duration-200 dark:bg-[#07687C] sm:px-6 sm:py-2 md:text-4xl">
            {t.badge}
          </span>

          <span>{t.part2}</span>
        </h1>

        <p className="mt-3 text-lg font-semibold text-[#1e293b] dark:text-slate-100 sm:text-2xl md:text-3xl">
          {t.subtitle}
        </p>

        <p className="mt-4 max-w-xl text-xs font-light leading-relaxed text-slate-500 dark:text-gray-300 sm:text-sm sm:font-normal md:text-base">
          {t.description}
        </p>

        <Link
          to="/courses"
          className="mt-6 inline-block rounded-full bg-[#0CBDE2] px-7 py-2.5 text-xs font-medium text-white shadow-sm transition-all duration-200 hover:bg-[#065a6b] hover:shadow focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0CBDE2] active:scale-95 dark:bg-[#07687C] dark:hover:bg-[#055363] dark:focus-visible:outline-[#5CD3EC] sm:mt-8 sm:px-8 sm:py-3 sm:text-sm"
        >
          {t.startBtn}
        </Link>
      </div>

      <HeroStats />
    </section>
  );
};

export default Hero;
