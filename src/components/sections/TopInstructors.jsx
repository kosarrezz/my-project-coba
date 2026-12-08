import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import instructorImg from "../../assets/images/Rectangle-5122-1 1.png";
import { useLanguage } from "../../context/LanguageContext";
import { getTeachers } from "../../api/services/getTeachers/getTeachers";

const translations = {
  fa: {
    sectionTitle: "اساتید برتر",
    sectionSubtitle: "کلاس‌های مسترلاین توسط رهبران صنعت آموزش داده می‌شود که خود بسیار هیجان‌زده هستند ابزارها، تکنیک‌ها و سفرهای حرفه‌ای خود را با شما به اشتراک بگذارند.",
    moreBtn: "دوست داری بیشتر ببینی",
    coursesLabel: "تعداد دوره‌ها: ",
    defaultRole: "مدرس آکادمی",
    instructors: [
      { teacherId: 1, fullName: "دکتر بحرالعلوم", role: "طراحی وب سایت", courseCounts: 3 },
      { teacherId: 2, fullName: "دکتر بحرالعلوم", role: "طراحی وب سایت", courseCounts: 3 },
      { teacherId: 3, fullName: "دکتر بحرالعلوم", role: "طراحی وب سایت", courseCounts: 3 },
      { teacherId: 4, fullName: "دکتر بحرالعلوم", role: "طراحی وب سایت", courseCounts: 3 },
    ],
  },
  en: {
    sectionTitle: "Top Instructors",
    sectionSubtitle: "Masterline classes are taught by industry leaders who are excited to share their tools, techniques, and professional journeys with you.",
    moreBtn: "Want to see more?",
    coursesLabel: "Courses: ",
    defaultRole: "Academy Instructor",
    instructors: [
      { teacherId: 1, fullName: "Dr. Bahrololoumi", role: "Web Design", courseCounts: 3 },
      { teacherId: 2, fullName: "Dr. Bahrololoumi", role: "Web Design", courseCounts: 3 },
      { teacherId: 3, fullName: "Dr. Bahrololoumi", role: "Web Design", courseCounts: 3 },
      { teacherId: 4, fullName: "Dr. Bahrololoumi", role: "Web Design", courseCounts: 3 },
    ],
  },
  ar: {
    sectionTitle: "أبرز المعلمين",
    sectionSubtitle: "يتم تدريس دروس مسترلاين من قبل رواد الصناعة المتحمسين لمشاركة أدواتهم وتقنياتهم ورحلاتهم المهنية معك.",
    moreBtn: "هل ترغب في رؤية المزيد؟",
    coursesLabel: "عدد الدورات: ",
    defaultRole: "مدرس الأكاديمية",
    instructors: [
      { teacherId: 1, fullName: "د. بحرالعلومي", role: "تصمیم المواقع", courseCounts: 3 },
      { teacherId: 2, fullName: "د. بحرالعلومي", role: "تصمیم المواقع", courseCounts: 3 },
      { teacherId: 3, fullName: "د. بحرالعلومي", role: "تصمیم المواقع", courseCounts: 3 },
      { teacherId: 4, fullName: "د. بحرالعلومي", role: "تصمیم المواقع", courseCounts: 3 },
    ],
  },
};

const InstructorCard = ({ instructor, coursesLabel, defaultRole }) => {
  const displayImage = instructor.pictureAddress || instructorImg;
  const displayRole = instructor.role || defaultRole;
  const courseCountText = instructor.courseCounts ?? instructor.coursesCount ?? 0;

  return (
    <Link
      to={`/teachers/${instructor.teacherId}`}
      className="group flex cursor-pointer flex-col items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0CBDE2]"
    >
      <div className="relative mb-4 flex h-[250px] w-[230px] items-end justify-center">
        <div className="absolute bottom-0 left-0 h-[190px] w-full overflow-hidden rounded-2xl bg-[#0CBDE2]/15 dark:bg-[#07687C]/30">
          <div className="absolute left-0 top-0 h-[55px] w-[65px] rounded-br-[30px] bg-white transition-colors duration-200 dark:bg-[#212121]" />
        </div>

        <img
          src={displayImage}
          alt={instructor.fullName}
          loading="lazy"
          className="relative z-10 h-[240px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="text-center">
        <h3 className="text-[18px] font-black text-[#1E293B] transition-colors duration-200 dark:text-white">
          {instructor.fullName}
        </h3>
        <p className="mt-1 text-[14px] font-medium text-[#475467] transition-colors duration-200 dark:text-gray-300">
          {displayRole}
        </p>
        <p className="text-[14px] font-medium text-[#475467] transition-colors duration-200 dark:text-gray-400">
          {coursesLabel}{courseCountText}
        </p>
      </div>
    </Link>
  );
};

const TopInstructors = () => {
  const { language } = useLanguage();
  const currentLang = translations[language] ? language : "fa";
  const t = translations[currentLang];
  const isRtl = currentLang !== "en";

  const [instructors, setInstructors] = useState(t.instructors);

  useEffect(() => {
    let isMounted = true;

    const fetchTeachers = async () => {
      try {
        const response = await getTeachers();
        const data = Array.isArray(response)
          ? response
          : Array.isArray(response?.data)
            ? response.data
            : [];

        if (isMounted && data.length > 0) {
          setInstructors(data.slice(0, 4));
        }
      } catch {
        if (isMounted) {
          setInstructors(t.instructors);
        }
      }
    };

    fetchTeachers();

    return () => {
      isMounted = false;
    };
  }, [currentLang]);

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full select-none bg-white px-4 py-8 transition-colors duration-200 dark:bg-[#212121] md:py-12"
    >
      <div className="mx-auto max-w-[1250px]">
        <div className="mb-10 text-center">
          <h2 className="mb-2 text-[28px] font-black tracking-tight text-[#101828] dark:text-white">
            {t.sectionTitle}
          </h2>
          <p className="mx-auto max-w-[650px] text-[14px] font-medium leading-6 text-[#475467] dark:text-gray-300">
            {t.sectionSubtitle}
          </p>
        </div>

        <div className="mb-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {instructors.map((instructor, index) => (
            <InstructorCard
              key={instructor.teacherId || index}
              instructor={instructor}
              coursesLabel={t.coursesLabel}
              defaultRole={t.defaultRole}
            />
          ))}
        </div>

        <div className="flex justify-center">
          <Link
            to="/teachers"
            className="cursor-pointer rounded-2xl bg-[#0CBDE2] px-10 py-3 text-[15px] font-bold text-white shadow-md transition-all duration-200 hover:bg-[#065a6b] hover:shadow-lg active:scale-95 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0CBDE2] dark:bg-[#07687C] dark:hover:bg-[#055363]"
          >
            {t.moreBtn}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopInstructors;
