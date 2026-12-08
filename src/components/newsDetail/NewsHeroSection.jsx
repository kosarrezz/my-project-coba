import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ThumbsUpIcon, ThumbsDownIcon, FavouriteIcon } from "hugeicons-react";
import toast from "react-hot-toast";

import { useLanguage } from "../../context/LanguageContext";
import { NewsHeroTranslation } from "../../constants/NewsTranslation/NewsDetail/newsHeroTranslations";

import {
  addNewsLike,
  deleteNewsLike,
  addNewsDislike,
  addNewsFavorite,
} from "../../api/services/getNews/NewsDetail/NewsHeroService";
import {
  deleteFavoriteNews,
  getMyFavoriteNews,
} from "../../api/services/panel/panel";
import defaultBannerImg from "../../assets/images/CoBaNewsPIC.jpg";

const BASE_URL = import.meta.env.VITE_BASE_URL || "";

const NewsHeroSection = ({ news, onRefresh }) => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";
  const t = NewsHeroTranslation[language] || NewsHeroTranslation.fa;

  const [pending, setPending] = useState(false);
  const [isImageLoaded, setIsImageLoaded] = useState(false);
  const [favoriteId, setFavoriteId] = useState(null);

  const rawImg = news?.currentImageAddress || news?.currentImageAddressTumb;
  const imageUrl = rawImg
    ? rawImg.startsWith("http")
      ? rawImg
      : `${BASE_URL}/files/${rawImg}`
    : null;

  useEffect(() => {
    setIsImageLoaded(false);
  }, [imageUrl]);

  const syncFavoriteStatus = async () => {
    const token = localStorage.getItem("token");
    if (!token || !news?.id) {
      setFavoriteId(null);
      return;
    }

    try {
      const res = await getMyFavoriteNews();
      const favList = res?.data?.myFavoriteNews || [];
      const currentFav = favList.find(
        (item) => item.newsId === news.id || item.news?.id === news.id
      );

      setFavoriteId(currentFav ? currentFav.favoriteId || currentFav.id : null);
    } catch {
      setFavoriteId(null);
    }
  };

  useEffect(() => {
    syncFavoriteStatus();
  }, [news?.id]);

  const checkAuth = () => {
    if (localStorage.getItem("token")) return true;

    toast.error(t.loginFirst);
    navigate("/login");
    return false;
  };

  const handleAction = async (action, param, successMessage) => {
    if (pending || !checkAuth()) return;

    setPending(true);

    try {
      await action(param);
      await onRefresh();

      if (successMessage) toast.success(successMessage);
    } catch (error) {
      if (error?.response?.status === 401) {
        toast.error(t.loginFirst);
        navigate("/login");
      } else {
        toast.error(t.operationFailed);
      }
    } finally {
      setPending(false);
    }
  };

  const handleToggleLike = async () => {
    if (news?.currentUserIsLike) {
      const targetId = news?.currentUserLikeId || news?.likeId || news?.id;
      await handleAction(deleteNewsLike, targetId, t.likeRemoved);
    } else {
      await handleAction(addNewsLike, news?.id, t.liked);
    }
  };

  const handleToggleDislike = async () => {
    await handleAction(
      addNewsDislike,
      news?.id,
      news?.currentUserIsDissLike ? t.dislikeRemoved : t.disliked
    );
  };

  const handleToggleFavorite = async () => {
    if (pending || !checkAuth()) return;

    setPending(true);

    try {
      if (favoriteId) {
        await deleteFavoriteNews(favoriteId);
        setFavoriteId(null);
        await onRefresh();
        toast.success(t.removedFromFavorites);
      } else {
        await addNewsFavorite(news?.id);
        await syncFavoriteStatus();
        await onRefresh();
        toast.success(t.addedToFavorites);
      }
    } catch (error) {
      if (error?.response?.status === 401) {
        toast.error(t.loginFirst);
        navigate("/login");
      } else {
        toast.error(t.operationFailed);
      }
    } finally {
      setPending(false);
    }
  };

  const isFavorited = Boolean(favoriteId);

  return (
    <section className="relative w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="relative flex aspect-video max-h-96 w-full flex-col justify-end overflow-hidden rounded-3xl border border-gray-100 bg-gray-100 p-4 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-800 sm:p-6">
        <img
          src={defaultBannerImg}
          alt={news?.title || t.bannerAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {imageUrl && (
          <img
            src={imageUrl}
            alt={news?.title || t.bannerAlt}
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
              disabled={pending}
              onClick={handleToggleFavorite}
              aria-label={isFavorited ? t.removeFromFavorites : t.addToFavorites}
              className={`rounded-full p-1.5 transition-colors ${
                isFavorited
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 hover:text-red-500 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <FavouriteIcon
                size={20}
                fill={isFavorited ? "currentColor" : "none"}
              />
            </button>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              disabled={pending}
              onClick={handleToggleDislike}
              aria-label={t.dislike}
              className={`rounded-full p-1.5 transition-colors ${
                news?.currentUserIsDissLike
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsDownIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {news?.currentDissLikeCount || 0}
            </span>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              disabled={pending}
              onClick={handleToggleLike}
              aria-label={t.like}
              className={`rounded-full p-1.5 transition-colors ${
                news?.currentUserIsLike
                  ? "bg-cyan-50 text-[#0CBDE2] dark:bg-cyan-950/30"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsUpIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {news?.currentLikeCount || 0}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default NewsHeroSection;
