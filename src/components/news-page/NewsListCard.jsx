import { Link } from "react-router-dom";
import { useState } from "react";
import { BASE_URL } from "../../api/interceptor/apiClient";
import defaultPic from "../../assets/images/defultNpagePic.png";
import { HugeiconsIcon } from "@hugeicons/react";
import { UserGroupIcon, Book02Icon } from "@hugeicons/core-free-icons";
import { useLanguage } from "../../context/LanguageContext";
import { NewsCardTranslation } from "../../constants/NewsTranslation/NewsCardTranslations";

const NewsListCard = ({ news }) => {
  const { language = "fa" } = useLanguage();
  const t = NewsCardTranslation[language] ?? NewsCardTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const newsId = news?.id;
  
  const rawImg = news?.currentImageAddress || news?.currentImageAddressTumb;
  const imageUrl = (rawImg && rawImg !== "null")
    ? (rawImg.startsWith("http") ? rawImg : `${BASE_URL}/files/${rawImg}`)
    : defaultPic;
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  
  const title = news?.title || news?.googleTitle || t.defaultTitle;
  const description = news?.miniDescribe || news?.googleDescribe || t.defaultDesc;
  const view = news?.currentView ?? 0;
  const lessonsCount = news?.lessonsCount ?? 2;


  return (
    <Link
      to={newsId ? `/news/${newsId}` : "#"}
      onClick={(event) => {
        if (!newsId) event.preventDefault();
      }}
      dir={isRtl ? "rtl" : "ltr"}
      className="group relative block h-90 w-full overflow-hidden rounded-[28px] border border-blue-500/20 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl dark:border-white/10"
    >
      <img
        src={defaultPic}
        alt={title}
        className="absolute inset-0 z-10 h-full w-full object-cover object-center"
      />

      <img
        src={imageUrl}
        alt={title}
        onLoad={() => setIsImageLoaded(true)}
        onError={() => setIsImageLoaded(false)}
        className={`absolute inset-0 z-10 h-full w-full object-cover object-center transition-all duration-500 ${
          isImageLoaded ? "opacity-100 group-hover:scale-105" : "opacity-0"
        }`}
      />

      <div className="pointer-events-none absolute inset-0 z-20 bg-gradient-to-t from-[#0b1320]/95 via-[#0b1320]/55 to-transparent" />

      <div className="absolute inset-0 z-30 flex flex-col justify-end p-6 text-white md:p-7">
        <h3 className="mb-2 line-clamp-1 text-[18px] font-black md:text-[20px]">
          {title}
        </h3>

        <p className="mb-5 line-clamp-2 text-[12px] leading-relaxed text-gray-200 md:text-[13px]">
          {description}
        </p>

        <div className="flex items-center gap-5 border-t border-white/15 pt-3.5 text-[12px] text-gray-200">
          <div className="flex items-center gap-1.5 rounded-xl bg-black/30 px-3 py-1.5">
            <HugeiconsIcon icon={UserGroupIcon} size={15} />
            <span>
              {Number(view).toLocaleString("en-US")} {t.viewsSuffix}
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-xl bg-black/30 px-3 py-1.5">
            <HugeiconsIcon icon={Book02Icon} size={15} />
            <span>
              {Number(lessonsCount).toLocaleString("en-US")} {t.lessonsSuffix}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default NewsListCard;
