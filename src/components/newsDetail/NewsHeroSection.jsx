import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThumbsUpIcon, ThumbsDownIcon, FavouriteIcon } from "hugeicons-react";
import toast from "react-hot-toast";

import { useLanguage } from "../../context/LanguageContext";
import {
  addNewsLike,
  addNewsDislike,
  addNewsFavorite,
} from "../../api/services/getNews/NewsDetail/NewsHeroService";
import defaultBannerImg from "../../assets/images/CoBaNewsPIC.jpg";

const BASE_URL = import.meta.env.VITE_BASE_URL || "";

const NewsHeroSection = ({ news, onRefresh }) => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";

  const [pending, setPending] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);

  const rawImg = news.currentImageAddress || news.currentImageAddressTumb;
  const imageUrl = rawImg
    ? rawImg.startsWith("http")
      ? rawImg
      : `${BASE_URL}/files/${rawImg}`
    : null;

  useEffect(() => {
    setIsImageLoaded(false);
  }, [imageUrl]);

  const checkAuth = () => {
    if (localStorage.getItem("token")) return true;

    toast.error("ابتدا وارد حساب کاربری خود شوید");
    navigate("/login");
    return false;
  };

  const handleAction = async (action, successMessage) => {
    if (pending || !checkAuth()) return;

    setPending(true);

    try {
      await action(news.id);
      await onRefresh();

      if (successMessage) toast.success(successMessage);
    } catch (error) {
      if (error?.response?.status === 401) {
        toast.error("ابتدا وارد حساب کاربری خود شوید");
        navigate("/login");
      } else {
        toast.error("عملیات انجام نشد");
      }
    } finally {
      setPending(false);
    }
  };

  return (
    <section className="relative w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="relative flex aspect-video max-h-96 w-full flex-col justify-end overflow-hidden rounded-3xl border border-gray-100 bg-gray-100 p-4 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-800 sm:p-6">
        <img
          src={defaultBannerImg}
          alt={news.title}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {imageUrl && (
          <img
            src={imageUrl}
            alt={news.title}
            onLoad={() => setIsImageLoaded(true)}
            onError={() => setIsImageLoaded(false)}
            className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
              isImageLoaded ? "opacity-100" : "opacity-0"
            }`}
          />
        )}

        <div className="relative z-10 flex w-full justify-end">
          <div className="flex items-center gap-3 rounded-2xl border border-gray-100 bg-white/90 px-4 py-2 shadow-sm backdrop-blur-md transition-colors dark:border-neutral-800 dark:bg-neutral-900/90">
            <button
              type="button"
              disabled={pending || news.isCurrentUserFavorite}
              onClick={() =>
                handleAction(addNewsFavorite, "خبر به علاقه‌مندی‌ها اضافه شد")
              }
              aria-label="افزودن به علاقه‌مندی‌ها"
              className={`rounded-full p-1.5 transition-colors disabled:cursor-default ${
                news.isCurrentUserFavorite
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 hover:text-red-500 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <FavouriteIcon
                size={20}
                fill={news.isCurrentUserFavorite ? "currentColor" : "none"}
              />
            </button>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              disabled={pending}
              onClick={() => handleAction(addNewsDislike)}
              aria-label="دیسلایک"
              className={`rounded-full p-1.5 transition-colors ${
                news.currentUserIsDissLike
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsDownIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {news.currentDissLikeCount}
            </span>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              disabled={pending}
              onClick={() => handleAction(addNewsLike)}
              aria-label="لایک"
              className={`rounded-full p-1.5 transition-colors ${
                news.currentUserIsLike
                  ? "bg-cyan-50 text-[#0CBDE2] dark:bg-cyan-950/30"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsUpIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {news.currentLikeCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsHeroSection;
