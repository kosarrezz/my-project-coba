import { Link } from "react-router-dom";
import lineUnderTitle from "../../assets/images/line-6.png";
import waveDesktop from "../../assets/icons/Frame 237766.svg";
import htmlIcon from "../../assets/icons/Rectangle (1).svg";
import cssIcon from "../../assets/icons/Rectangle.svg";
import jsIcon from "../../assets/icons/Rectangle (2).svg";
import reactIcon from "../../assets/icons/Rectangle (3).svg";
import figmaIcon from "../../assets/icons/Rectangle (4).svg";
import waveMobile from "../../assets/icons/Group 11314.svg";
import { useLanguage } from "../../context/LanguageContext";
import { RoadmapTranslation } from "../../constants/LandingTranslation/RoadmapTranslation";

const STEPS_CONFIG = [
  {
    id: 1,
    query: "html-css",
    title: (
      <>
        <span className="text-[#FF5722]">HTML</span>
        <span className="text-[#101828] dark:text-white"> &amp; </span>
        <span className="text-[#2965F1]">CSS</span>
      </>
    ),
  },
  {
    id: 2,
    query: "javascript",
    title: (
      <>
        <span className="text-[#FAFF00]">JAVA</span>
        <span className="text-[#333333] dark:text-[#E0E0E0]">SCRIPT</span>
      </>
    ),
  },
  {
    id: 3,
    query: "react",
    title: <span className="text-[#61DAFB]">REACT JS</span>,
  },
  {
    id: 4,
    query: "figma",
    title: (
      <span className="inline-flex tracking-normal">
        <span className="text-[#F24E1E]">F</span>
        <span className="text-[#FF7262]">I</span>
        <span className="text-[#A259FF]">G</span>
        <span className="text-[#1ABCFE]">M</span>
        <span className="text-[#0ACF83]">A</span>
      </span>
    ),
  },
];

const StepDescription = ({ step, description, isRtl }) => (
  <Link
    to={`/courses?category=${step.query}`}
    className="group flex flex-col items-center px-2 transition-transform duration-200 hover:-translate-y-1 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0CBDE2]"
  >
    <h3 className="mb-2 font-sans text-[20px] font-black tracking-wider transition-opacity duration-200 group-hover:opacity-80">
      {step.title}
    </h3>
    <p
      dir={isRtl ? "rtl" : "ltr"}
      className="max-w-[210px] text-center text-[12px] leading-[1.8] text-[#667085] transition-colors duration-200 group-hover:text-black dark:text-gray-300 dark:group-hover:text-white"
    >
      {description}
    </p>
  </Link>
);

const RoadmapSection = () => {
  const { language } = useLanguage();
  const currentLanguage = RoadmapTranslation[language] ? language : "fa";
  const t = RoadmapTranslation[currentLanguage];
  const isRtl = currentLanguage === "fa" || currentLanguage === "ar";

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full select-none bg-white px-4 py-16 transition-colors duration-200 dark:bg-[#212121] md:px-8"
    >
      <div className="mx-auto max-w-[1240px]">
        <div className="mb-12 flex flex-col items-center justify-center text-center md:mb-24">
          <div className="relative inline-block">
            <img
              src={lineUnderTitle}
              alt=""
              className="pointer-events-none absolute -bottom-2 left-1/2 z-0 w-[150px] -translate-x-1/2 object-contain md:-bottom-3 md:w-[180px]"
            />
            <h2 className="relative z-10 text-[28px] font-black tracking-tight text-[#101828] dark:text-white md:text-[34px]">
              {t.title}
            </h2>
          </div>

          <p className="mt-3 text-[13px] font-medium text-[#667085] dark:text-gray-300 md:text-[14px]">
            {t.subtitle}
          </p>
        </div>

        <div className="mx-auto hidden w-full max-w-[1025px] pb-16 lg:block">
          <div className="relative h-[240px] w-full">
            <img
              src={waveDesktop}
              alt={t.title}
              className="pointer-events-none h-full w-full object-fill"
            />

            <Link
              to="/courses?category=html-css"
              className="absolute left-[17%] top-[55%] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0CBDE2]"
            >
              <div className="relative h-[145px] w-[145px] transition-transform duration-200 hover:scale-110">
                <img
                  src={cssIcon}
                  alt="CSS"
                  className="absolute left-0 top-3 h-[108px] w-[108px] object-contain drop-shadow-md"
                />
                <img
                  src={htmlIcon}
                  alt="HTML"
                  className="absolute right-0 top-0 z-10 h-[114px] w-[114px] object-contain drop-shadow-xl"
                />
              </div>
            </Link>

            <Link
              to="/courses?category=javascript"
              className="absolute left-[39%] top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0CBDE2]"
            >
              <img
                src={jsIcon}
                alt="JavaScript"
                className="h-[112px] w-[112px] object-contain drop-shadow-lg transition-transform duration-200 hover:scale-110"
              />
            </Link>

            <Link
              to="/courses?category=react"
              className="absolute left-[61%] top-[48%] flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0CBDE2]"
            >
              <img
                src={reactIcon}
                alt="React JS"
                className="h-[168px] w-[168px] object-contain drop-shadow-lg transition-transform duration-200 hover:scale-110"
              />
            </Link>

            <Link
              to="/courses?category=figma"
              className="absolute left-[82%] top-1/2 flex -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0CBDE2]"
            >
              <img
                src={figmaIcon}
                alt="Figma"
                className="h-[135px] w-[135px] object-contain drop-shadow-lg transition-transform duration-200 hover:scale-110"
              />
            </Link>
          </div>

          <div
            dir="ltr"
            className="mt-24 grid w-full grid-cols-4 gap-6 text-center"
          >
            {STEPS_CONFIG.map((step, index) => (
              <StepDescription
                key={step.id}
                step={step}
                description={t.steps[index]?.description ?? ""}
                isRtl={isRtl}
              />
            ))}
          </div>
        </div>

        <div className="flex w-full justify-center lg:hidden">
          <div className="relative w-full max-w-[280px]">
            <img
              src={waveMobile}
              alt={t.title}
              className="pointer-events-none h-auto w-full object-contain"
            />

            <Link
              to="/courses?category=react"
              className="absolute left-1/2 top-[62%] z-10 -translate-x-1/2 -translate-y-1/2 rounded-2xl focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#0CBDE2]"
            >
              <img
                src={reactIcon}
                alt="React JS"
                className="h-[168px] w-[168px] object-contain drop-shadow-md transition-transform hover:scale-110"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RoadmapSection;
