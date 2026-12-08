import React, { useState, useEffect } from "react";
import { ThumbsUpIcon, ThumbsDownIcon, FavouriteIcon } from "hugeicons-react";
import toast from "react-hot-toast";

import { useLanguage } from "../../context/LanguageContext";
import { CouHeroTranslation } from "../../constants/CoursesTranslation/CoursesDetailTranslation/CouHeroTranslation";
import {
  addCourseLike,
  deleteCourseLike,
  addCourseDislike,
  deleteCourseDislike,
  addCourseFavorite,
  deleteCourseFavorite,
} from "../../api/services/courseDetailService/courseDetailService";
import defaultBannerImg from "../../assets/images/CoBaCoursPIC.jpg";

const BASE_URL = import.meta.env.VITE_BASE_URL || "";

const CourseHeroSection = ({ course }) => {
  const { language = "fa" } = useLanguage();
  const t = CouHeroTranslation[language] || CouHeroTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const courseId = course?.courseId || course?.id;

  const [likesCount, setLikesCount] = useState(0);
  const [dislikesCount, setDislikesCount] = useState(0);
  const [isLiked, setIsLiked] = useState(false);
  const [isDisliked, setIsDisliked] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  const [userLikeId, setUserLikeId] = useState(null);
  const [userDislikeId, setUserDislikeId] = useState(null);
  const [userFavoriteId, setUserFavoriteId] = useState(null);

  const [isImageLoaded, setIsImageLoaded] = useState(false);

  useEffect(() => {
    if (!course) return;

    setLikesCount(Number(course.likeCount) || 0);
    setDislikesCount(Number(course.dissLikeCount || course.disLikeCount) || 0);
    setIsLiked(Boolean(course.currentUserLike === "1" || course.currentUserLike === 1 || course.isCurrentUserLike));
    setIsDisliked(Boolean(course.currentUserDissLike === "1" || course.currentUserDissLike === 1 || course.isCurrentUserDissLike));
    setIsFavorite(Boolean(course.isUserFavorite || course.currentUserFavorite || course.isFavorite));

    setUserLikeId(course.userLikeId || null);
    setUserDislikeId(course.userDissLikeId || course.userDislikeId || null);
    setUserFavoriteId(course.userFavoriteId || course.courseFavoriteId || null);
  }, [course]);

  const rawImg = course?.imageAddress || course?.tumbImageAddress;
  const imageUrl = rawImg
    ? rawImg.startsWith("http")
      ? rawImg
      : `${BASE_URL}/files/${rawImg}`
    : null;

  const checkUserAuth = () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");
    if (!token) {
      toast.error(t.loginPrompt);
      return false;
    }
    return true;
  };

  const handleLikeToggle = async () => {
    if (!checkUserAuth() || !courseId) return;

    if (isLiked) {
      try {
        if (userLikeId) {
          await deleteCourseLike(userLikeId);
        }
        setIsLiked(false);
        setUserLikeId(null);
        setLikesCount((prev) => Math.max(0, prev - 1));
      } catch (err) {
        if (err?.response?.status === 401) checkUserAuth();
      }
      return;
    }

    try {
      const res = await addCourseLike(courseId);
      setIsLiked(true);
      setLikesCount((prev) => prev + 1);
      if (res?.likeId || res?.result) {
        setUserLikeId(res.likeId || res.result);
      }
      if (isDisliked) {
        setIsDisliked(false);
        setDislikesCount((prev) => Math.max(0, prev - 1));
        setUserDislikeId(null);
      }
    } catch (err) {
      if (err?.response?.status === 401) checkUserAuth();
    }
  };

  const handleDislikeToggle = async () => {
    if (!checkUserAuth() || !courseId) return;

    if (isDisliked) {
      try {
        if (userDislikeId) {
          await deleteCourseDislike(userDislikeId);
        }
        setIsDisliked(false);
        setUserDislikeId(null);
        setDislikesCount((prev) => Math.max(0, prev - 1));
      } catch (err) {
        if (err?.response?.status === 401) checkUserAuth();
      }
      return;
    }

    try {
      const res = await addCourseDislike(courseId);
      setIsDisliked(true);
      setDislikesCount((prev) => prev + 1);
      if (res?.dissLikeId || res?.result) {
        setUserDislikeId(res.dissLikeId || res.result);
      }
      if (isLiked) {
        setIsLiked(false);
        setLikesCount((prev) => Math.max(0, prev - 1));
        setUserLikeId(null);
      }
    } catch (err) {
      if (err?.response?.status === 401) checkUserAuth();
    }
  };

  const handleFavoriteToggle = async () => {
    if (!checkUserAuth() || !courseId) return;

    if (isFavorite) {
      if (!userFavoriteId) {
        return;
      }
      try {
        await deleteCourseFavorite(userFavoriteId);
        setIsFavorite(false);
        setUserFavoriteId(null);
      } catch (err) {
        if (err?.response?.status === 401) checkUserAuth();
      }
      return;
    }

    try {
      const res = await addCourseFavorite(courseId);
      setIsFavorite(true);
      if (res?.userFavoriteId || res?.result) {
        setUserFavoriteId(res.userFavoriteId || res.result);
      }
      toast.success(t.favoriteSuccess);
    } catch (err) {
      if (err?.response?.status === 401) {
        checkUserAuth();
      } else {
        toast.error(t.favoriteError);
      }
    }
  };

  return (
    <section className="relative w-full" dir={isRtl ? "rtl" : "ltr"}>
      <div className="relative aspect-video max-h-96 w-full overflow-hidden rounded-3xl border border-gray-100 bg-gray-100 p-4 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-800 sm:p-6 flex flex-col justify-end">
        <img
          src={defaultBannerImg}
          alt={t.bannerAlt}
          className="absolute inset-0 h-full w-full object-cover"
        />

        {imageUrl && (
          <img
            src={imageUrl}
            alt={t.bannerAlt}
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
              tabIndex={0}
              onClick={handleFavoriteToggle}
              aria-label={t.favorite}
              className={`rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                isFavorite
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 hover:text-red-500 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <FavouriteIcon size={20} fill={isFavorite ? "currentColor" : "none"} />
            </button>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              tabIndex={0}
              onClick={handleDislikeToggle}
              aria-label={t.dislike}
              className={`rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 ${
                isDisliked
                  ? "bg-red-50 text-red-500 dark:bg-red-950/40"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsDownIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {dislikesCount}
            </span>

            <span className="h-4 w-px bg-gray-200 dark:bg-neutral-700" />

            <button
              type="button"
              tabIndex={0}
              onClick={handleLikeToggle}
              aria-label={t.like}
              className={`rounded-full p-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] ${
                isLiked
                  ? "bg-cyan-50 text-[#0CBDE2] dark:bg-cyan-950/30"
                  : "text-gray-600 hover:bg-gray-100 dark:text-neutral-300 dark:hover:bg-neutral-800"
              }`}
            >
              <ThumbsUpIcon size={20} />
            </button>

            <span className="text-sm font-bold text-gray-800 dark:text-white">
              {likesCount}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CourseHeroSection;
