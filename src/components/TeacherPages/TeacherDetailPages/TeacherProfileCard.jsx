import { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Facebook01Icon,
  InstagramIcon,
  NewTwitterIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons";
import { BASE_URL } from "../../../api/interceptor/apiClient";
import defaultProfile from "../../../assets/images/OstadBahr.png";
import { useLanguage } from "../../../context/LanguageContext";
import { TeacherProfileCardTranslations } from "../../../constants/TeacherTranslation/TeacherDetailTranslations";

const TeacherProfileCard = ({ teacher }) => {
  const { language = "fa" } = useLanguage();
  const t =
    TeacherProfileCardTranslations[language] ||
    TeacherProfileCardTranslations.fa;

  const isRtl = language === "fa" || language === "ar";
  const fullName = teacher?.fullName || "";
  const coursesLength = teacher?.courses?.length ?? 0;
  const rawImg = teacher?.pictureAddress;
  const linkedinLink = teacher?.linkdinProfileLink;

  const imageUrl =
    rawImg && rawImg !== "null"
      ? rawImg.startsWith("http")
        ? rawImg
        : `${BASE_URL}/files/${rawImg}`
      : defaultProfile;

  const [isImageLoaded, setIsImageLoaded] = useState(false);

  return (
    <article
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full max-w-sm rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]"
    >
      <div className="flex flex-col items-center">
        <div className="relative h-32 w-32 overflow-hidden rounded-full bg-gray-100 dark:bg-[#323232]">
          <img
            src={defaultProfile}
            alt={fullName}
            className="absolute inset-0 h-full w-full select-none object-cover"
          />

          <img
            src={imageUrl}
            alt={fullName}
            onLoad={() => setIsImageLoaded(true)}
            onError={() => setIsImageLoaded(false)}
            className={`absolute inset-0 h-full w-full select-none object-cover transition-opacity duration-500 ${
              isImageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        </div>

        <h2 className="mt-4 text-center text-lg font-bold text-gray-900 dark:text-gray-100">
          {fullName}
        </h2>
      </div>

      <div className="mt-6 divide-y divide-gray-200 dark:divide-[#383838]">
        <div className="flex items-center justify-between py-3 text-sm">
          <span className="text-gray-700 dark:text-gray-300">
            {t.coursesCount}
          </span>

          <span className="text-gray-500 dark:text-gray-400">
            {coursesLength}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 text-sm">
          <span className="text-gray-700 dark:text-gray-300">
            {t.experience}
          </span>

          <span className="text-gray-500 dark:text-gray-400">
            {t.experienceValue}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 text-sm">
          <span className="text-gray-700 dark:text-gray-300">
            {t.favoriteLanguage}
          </span>

          <span className="text-gray-500 dark:text-gray-400">
            {t.languageValue}
          </span>
        </div>

        <div className="flex items-center justify-between py-3 text-sm">
          <span className="text-gray-700 dark:text-gray-300">
            {t.socialMedia}
          </span>

          <div className="flex items-center gap-3 text-gray-400 dark:text-gray-500">
            <HugeiconsIcon icon={Facebook01Icon} size={20} />
            <HugeiconsIcon icon={InstagramIcon} size={20} />
            <HugeiconsIcon icon={NewTwitterIcon} size={20} />

            {linkedinLink ? (
              <a
                href={linkedinLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="rounded text-[#0CBDE2] outline-none transition-opacity hover:opacity-80 focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
              >
                <HugeiconsIcon icon={Linkedin01Icon} size={20} />
              </a>
            ) : (
              <HugeiconsIcon icon={Linkedin01Icon} size={20} />
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export default TeacherProfileCard;
