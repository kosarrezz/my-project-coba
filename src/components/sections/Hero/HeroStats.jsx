import rect5 from "../../../assets/images/Rectangle 5.png";
import rect6 from "../../../assets/images/Rectangle 6.png";
import rect2 from "../../../assets/images/Rectangle 2.png";
import { useLanguage } from "../../../context/LanguageContext";
import { HeroTranslation } from "../../../constants/LandingTranslation/HeroStateTranslation";

const StatCardContent = ({ count, text, countColor, textColor }) => {
  return (
    <>
      <span className={`text-2xl font-black lg:text-3xl ${countColor}`}>
        {count}
      </span>
      <p className={`mt-2 whitespace-pre-line text-xs font-semibold leading-relaxed lg:text-sm ${textColor}`}>
        {text}
      </p>
    </>
  );
};

const HeroStats = () => {
  const { language } = useLanguage();
  const t = HeroTranslation[language] ?? HeroTranslation.fa;

  const stats = [
    {
      id: 1,
      type: "image",
      src: rect2,
      alt: t.imageAlts.team,
      size: "w-44 h-56 lg:w-48 lg:h-64",
    },
    {
      id: 2,
      type: "stat",
      count: "+20",
      text: t.experienceText,
      bg: "bg-[#e2e8f0] dark:bg-[#2a2a2a] dark:border dark:border-[#333333]",
      countColor: "text-slate-800 dark:text-white",
      textColor: "text-slate-700 dark:text-gray-300",
      size: "w-36 h-48 lg:w-40 lg:h-52",
    },
    {
      id: 3,
      type: "image",
      src: rect6,
      alt: t.imageAlts.coding,
      size: "w-40 h-32 lg:w-44 lg:h-36 self-center",
    },
    {
      id: 4,
      type: "stat",
      count: "+1000",
      text: t.studentsText,
      bg: "bg-[#a5f3fc] dark:bg-[#07687C] dark:border dark:border-[#07687C]/30",
      countColor: "text-slate-800 dark:text-white",
      textColor: "text-slate-700 dark:text-cyan-100",
      size: "w-36 h-48 lg:w-40 lg:h-52",
    },
    {
      id: 5,
      type: "image",
      src: rect5,
      alt: t.imageAlts.workspace,
      size: "w-44 h-56 lg:w-48 lg:h-64",
    },
  ];

  return (
    <div className="mx-auto mt-10 w-full max-w-5xl px-4">
      <div className="hidden items-center justify-center gap-3 md:flex lg:gap-4">
        {stats.map((item) => (
          <div
            key={item.id}
            className={`shrink-0 overflow-hidden rounded-3xl shadow-sm transition-transform duration-300 hover:-translate-y-1 ${item.size} ${
              item.type === "stat"
                ? `${item.bg} flex flex-col items-center justify-center p-4 text-center`
                : ""
            }`}
          >
            {item.type === "image" ? (
              <img
                src={item.src}
                alt={item.alt}
                className="h-full w-full object-cover"
              />
            ) : (
              <StatCardContent
                count={item.count}
                text={item.text}
                countColor={item.countColor}
                textColor={item.textColor}
              />
            )}
          </div>
        ))}
      </div>

      <div className="mx-auto flex w-full max-w-xs flex-col items-center gap-4 md:hidden">
        {stats
          .filter((item) => item.type === "stat")
          .map((item) => (
            <div
              key={item.id}
              className={`flex h-36 w-full flex-col items-center justify-center rounded-2xl p-4 text-center shadow-sm transition-transform duration-200 hover:-translate-y-1 ${item.bg}`}
            >
              <StatCardContent
                count={item.count}
                text={item.text}
                countColor={item.countColor}
                textColor={item.textColor}
              />
            </div>
          ))}
      </div>
    </div>
  );
};

export default HeroStats;
