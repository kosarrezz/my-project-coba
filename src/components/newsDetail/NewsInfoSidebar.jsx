import { Calendar03Icon, ViewIcon, StarIcon } from "hugeicons-react";
import { useLanguage } from "../../context/LanguageContext";

const BASE_URL = import.meta.env.VITE_BASE_URL || "";

const NewsInfoSidebar = ({ news }) => {
  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";

  const formatDate = (value) => {
    if (!value) return "1405/09/10";
    const date = new Date(value);
    if (Number.isNaN(date.getTime())) return value;
    return new Intl.DateTimeFormat(isRtl ? "fa-IR" : "en-US", {
      day: "numeric",
      month: "long",
      year: "numeric",
    }).format(date);
  };

  const rawAvatar = news?.addUserProfileImage;
  const avatarUrl =
    rawAvatar && rawAvatar !== "<string>"
      ? rawAvatar.startsWith("http")
        ? rawAvatar
        : `${BASE_URL}/files/${rawAvatar}`
      : "https://placehold.co/80x80";

  const authorName =
    news?.addUserFullName && news.addUserFullName !== "null null"
      ? news.addUserFullName
      : "نویسنده خبر";

  const rateValue = Number(news?.newsRate?.avg ?? news?.currentRate ?? 0);
  const formattedRate = rateValue > 0 ? rateValue.toFixed(1) : "۰";

  const stars = [1, 2, 3, 4, 5];

  return (
    <aside className="w-full space-y-4" dir={isRtl ? "rtl" : "ltr"}>
      <section className="rounded-3xl border border-gray-100 bg-white p-6 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900">
        <h3 className="mb-6 text-center text-lg font-bold text-gray-900 dark:text-white">
          {news?.title || "عنوان خبر"}
        </h3>

        <div className="space-y-4 text-sm">
          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-gray-400 dark:text-neutral-500">
              <ViewIcon size={20} className="shrink-0" />
              <span>بازدید</span>
            </span>
            <span className="font-bold text-gray-800 dark:text-neutral-200">
              {Number(news?.currentView || 0).toLocaleString("fa-IR")}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <span className="flex items-center gap-2 text-gray-400 dark:text-neutral-500">
              <Calendar03Icon size={20} className="shrink-0" />
              <span>تاریخ</span>
            </span>
            <span className="font-bold text-gray-800 dark:text-neutral-200">
              {formatDate(news?.insertDate)}
            </span>
          </div>
        </div>
      </section>

      <section className="rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src={avatarUrl}
              alt={authorName}
              onError={(e) => {
                e.currentTarget.src = "https://placehold.co/80x80";
              }}
              className="h-12 w-12 shrink-0 rounded-full border border-gray-100 object-cover dark:border-neutral-800"
            />
            <div className="min-w-0">
              <h4 className="truncate text-sm font-bold text-gray-900 dark:text-white">
                {authorName}
              </h4>
              <p className="mt-0.5 text-xs text-gray-400 dark:text-neutral-500">
                @{news?.userId ? `user_${news.userId}` : "author"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="flex items-center justify-between rounded-3xl border border-gray-100 bg-white p-5 shadow-sm transition-colors dark:border-neutral-800 dark:bg-neutral-900">
        <span className="text-sm font-bold text-gray-800 dark:text-neutral-200">
          رضایت کاربران از خبر
        </span>

        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1">
            {stars.map((star) => (
              <StarIcon
                key={star}
                size={18}
                className={
                  star <= Math.round(rateValue)
                    ? "fill-amber-400 text-amber-400"
                    : "fill-gray-200 text-gray-200 dark:fill-neutral-700 dark:text-neutral-700"
                }
              />
            ))}
          </div>
          <span className="text-xs text-gray-400 dark:text-neutral-500">
            {formattedRate} امتیاز
          </span>
        </div>
      </section>
    </aside>
  );
};

export default NewsInfoSidebar;
