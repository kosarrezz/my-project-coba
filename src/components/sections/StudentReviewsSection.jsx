import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Avatar, AvatarGroup } from "@heroui/react";
import {
  ArrowLeft02Icon,
  ArrowRight02Icon,
  StarIcon,
} from "hugeicons-react";
import { useLanguage } from "../../context/LanguageContext";
import { ReviewTranslation } from "../../constants/LandingTranslation/ReviewTranslation";

import { getCourseComments } from "../../api/services/courseDetailService/courseDetailService";
import "swiper/css";

const COURSE_ID = "290031e6-00cc-4a9d-8276-64bb290b5aa1";



const FALLBACK_AVATARS = [
  "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?auto=format&fit=crop&q=80&w=150",
  "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150",
  "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=150",
  "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=150",
  "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150",
  "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&q=80&w=150",
];

const Stars = ({ blue = false, className = "" }) => (
  <div
    dir="ltr"
    aria-hidden="true"
    className={`flex items-center gap-1 ${className}`}
  >
    {Array.from({ length: 5 }, (_, index) => (
      <StarIcon
        key={index}
        className={`h-4 w-4 fill-current ${
          blue ? "text-[#0CBDE2]" : "text-amber-400"
        }`}
      />
    ))}
  </div>
);

const formatDate = (value, language) => {
  if (!value) return "";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const locale =
    language === "fa" ? "fa-IR" : language === "ar" ? "ar" : "en";

  return new Intl.DateTimeFormat(locale, {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(date);
};

const ReviewCardItem = ({ review, index, language }) => {
  const date = formatDate(review.insertDate, language);
  const avatar =
    review.pictureAddress || FALLBACK_AVATARS[index % FALLBACK_AVATARS.length];

  return (
    <article className="flex h-[380px] flex-col justify-between rounded-3xl bg-white p-7 shadow-[0_18px_48px_rgba(15,23,42,0.08)] transition-shadow duration-300 hover:shadow-[0_22px_55px_rgba(15,23,42,0.14)] dark:bg-[#2a2a2a] dark:shadow-[0_18px_48px_rgba(0,0,0,0.35)] dark:hover:shadow-[0_22px_55px_rgba(0,0,0,0.45)]">
      <div>
        <Stars className="mb-5" />

        {review.title && (
          <h3 className="mb-2 line-clamp-1 text-right text-sm font-bold text-gray-900 dark:text-white">
            {review.title}
          </h3>
        )}

        <p className="line-clamp-5 text-right text-sm leading-7 text-gray-700 dark:text-gray-200">
          “{review.describe}”
        </p>
      </div>

      <div className="flex items-center gap-3 border-t border-gray-100 pt-4 dark:border-gray-800">
        <img
          src={avatar}
          alt={review.author || ""}
          loading="lazy"
          className="h-11 w-11 shrink-0 rounded-full object-cover shadow-sm"
        />

        <div className="min-w-0 flex-1 text-right">
          <h3 className="truncate text-sm font-bold text-gray-900 dark:text-white">
            {review.author}
          </h3>
          <span className="block truncate text-xs text-gray-400 dark:text-gray-400">
            {date}
          </span>
        </div>
      </div>
    </article>
  );
};

const StudentReviewsSection = () => {
  const { language } = useLanguage();
  const isRtl = language === "fa" || language === "ar";
  const direction = isRtl ? "rtl" : "ltr";
  const t = ReviewTranslation[language] || ReviewTranslation.fa;

  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [swiperInstance, setSwiperInstance] = useState(null);

  useEffect(() => {
    let isMounted = true;

    const loadReviews = async () => {
      try {
        const response = await getCourseComments(COURSE_ID);

        if (isMounted) {
          setReviews(Array.isArray(response) ? response : []);
        }
      } catch {
        if (isMounted) {
          setHasError(true);
        }
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    loadReviews();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    if (swiperInstance && !swiperInstance.destroyed) {
      swiperInstance.changeLanguageDirection(direction);
      swiperInstance.update();
    }
  }, [direction, swiperInstance]);

  const handlePrevious = () => {
    if (swiperInstance && !swiperInstance.destroyed) {
      swiperInstance.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperInstance && !swiperInstance.destroyed) {
      swiperInstance.slideNext();
    }
  };

  return (
    <section
      dir={direction}
      className="hidden overflow-hidden bg-white py-20 transition-colors duration-200 dark:bg-[#212121] lg:block"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-12 items-center gap-12">
          <div className="col-span-5 flex flex-col items-start text-right">
            <span className="mb-4 text-xs font-semibold text-[#0CBDE2]">
              {t.sectionBadge}
            </span>

            <h2 className="mb-4 text-3xl font-bold leading-tight text-gray-900 transition-colors duration-200 dark:text-white sm:text-4xl">
              {t.mainHeading}
            </h2>

            <p className="mb-8 text-sm leading-relaxed text-gray-600 transition-colors duration-200 dark:text-gray-300 sm:text-base">
              {t.description}
            </p>

            <div className="mb-4 flex items-center gap-4">
              <span className="text-4xl font-black text-gray-900 transition-colors duration-200 dark:text-white">
                4.8
              </span>

              <AvatarGroup max={3} total={18} size="md">
                {FALLBACK_AVATARS.map((avatar, index) => (
                  <Avatar
                    key={avatar}
                    src={avatar}
                    alt={`Student ${index + 1}`}
                  />
                ))}
              </AvatarGroup>
            </div>

            <Stars blue className="mb-8 text-xl" />

            <div className="flex items-center gap-3">
              <button
                type="button"
                aria-label={t.previousReview}
                onClick={handlePrevious}
                className="cursor-pointer rounded-full border border-gray-300 p-3 text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] active:scale-95 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-[#2a2a2a]"
              >
                {isRtl ? (
                  <ArrowRight02Icon className="h-5 w-5" />
                ) : (
                  <ArrowLeft02Icon className="h-5 w-5" />
                )}
              </button>

              <button
                type="button"
                aria-label={t.nextReview}
                onClick={handleNext}
                className="cursor-pointer rounded-full border border-gray-300 p-3 text-gray-700 shadow-sm transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] active:scale-95 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-[#2a2a2a]"
              >
                {isRtl ? (
                  <ArrowLeft02Icon className="h-5 w-5" />
                ) : (
                  <ArrowRight02Icon className="h-5 w-5" />
                )}
              </button>
            </div>
          </div>

          <div className="col-span-7 min-w-0 overflow-hidden py-6">
            {isLoading ? (
              <div className="flex min-h-[400px] items-center justify-center">
                <div className="h-10 w-10 animate-spin rounded-full border-b-2 border-[#0CBDE2]" />
              </div>
            ) : reviews.length > 0 ? (
              <Swiper
                dir={direction}
                modules={[Autoplay]}
                onSwiper={setSwiperInstance}
                spaceBetween={24}
                slidesPerView={2}
                loop
                speed={600}
                autoplay={{
                  delay: 3000,
                  disableOnInteraction: false,
                  pauseOnMouseEnter: false,
                }}
                className="!overflow-visible pb-6 pt-2"
              >
                {reviews.map((review, index) => (
                  <SwiperSlide key={review.id} className="!h-auto">
                    <ReviewCardItem
                      review={review}
                      index={index}
                      language={language}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <div className="flex min-h-[400px] items-center justify-center text-center text-sm text-gray-600 dark:text-gray-300">
                {hasError ? t.loadError : t.noReviews}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default StudentReviewsSection;
