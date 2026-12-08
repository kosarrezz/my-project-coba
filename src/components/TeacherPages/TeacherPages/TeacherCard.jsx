import { useState } from "react";
import { Link } from "react-router-dom";
import { BASE_URL } from "../../../api/interceptor/apiClient";
import defaultPic from "../../../assets/images/teacherpic.png";
import { useLanguage } from "../../../context/LanguageContext";
import { TeacherCardTranslations } from "../../../constants/TeacherTranslation/TeacherCardTranslations";

const TeacherCard = ({ teacher }) => {
  const { language = "fa" } = useLanguage();
  const t = TeacherCardTranslations[language] || TeacherCardTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  const teacherId = teacher?.teacherId;
  const rawImg = teacher?.pictureAddress;
  const imageUrl =
    rawImg && rawImg !== "null"
      ? rawImg.startsWith("http")
        ? rawImg
        : `${BASE_URL}/files/${rawImg}`
      : defaultPic;

  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const fullName = teacher?.fullName || t.defaultName;
  const courseCounts = teacher?.courseCounts ?? 0;

  return (
    <Link
      to={teacherId ? `/teachers/${teacherId}` : "#"}
      onClick={(e) => {
        if (!teacherId) e.preventDefault();
      }}
      dir={isRtl ? "rtl" : "ltr"}
      tabIndex={0}
      className="group flex flex-col items-center text-center outline-none transition-transform duration-300 hover:-translate-y-1 focus-visible:ring-2 focus-visible:ring-[#0CBDE2] rounded-2xl p-2"
    >
      <div className="relative flex h-64 w-60 items-end justify-center">
        <div className="absolute inset-x-3 bottom-0 top-12 rounded-t-[40px] rounded-b-2xl bg-[#72D6EA] dark:bg-[#1a5568]" />

        <img
          src={defaultPic}
          alt={fullName}
          className="relative z-10 max-h-full w-auto object-contain select-none"
        />

        <img
          src={imageUrl}
          alt={fullName}
          onLoad={() => setIsImageLoaded(true)}
          onError={() => setIsImageLoaded(false)}
          className={`absolute bottom-0 z-20 max-h-full w-auto object-contain transition-opacity duration-500 ${
            isImageLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      </div>

      <div className="mt-4 flex flex-col items-center">
        <h3 className="text-base font-bold text-gray-900 transition-colors group-hover:text-[#0CBDE2] dark:text-white md:text-lg">
          {fullName}
        </h3>
        <p className="mt-1 text-xs text-gray-400 dark:text-gray-300">
          {t.defaultSkill}
        </p>
        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
          {t.coursesPrefix} {Number(courseCounts).toLocaleString("en-US")}{" "}
          {t.coursesSuffix}
        </p>
      </div>
    </Link>
  );
};

export default TeacherCard;
