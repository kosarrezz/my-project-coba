import { useEffect, useState, useMemo } from "react";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Search01Icon,
  ViewIcon,
  Delete02Icon,
} from "@hugeicons/core-free-icons";
import {
  deleteFavoriteNews,
  getMyFavoriteNews,
} from "../../api/services/panel/panel";
import { BASE_URL } from "../../api/interceptor/apiClient";
import defaultPic from "../../assets/images/defultNpagePic.png";
import { useLanguage } from "../../context/LanguageContext";
import { FavArticlesTranslation } from "../../constants/PanelTranslation/FavArticlesTranslation";

const ArticleThumbnail = ({ src, alt }) => {
  const [imgSrc, setImgSrc] = useState(src || defaultPic);

  useEffect(() => {
    setImgSrc(src || defaultPic);
  }, [src]);

  return (
    <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-2xl bg-gray-100 dark:bg-[#323232]">
      <img
        src={imgSrc}
        alt={alt}
        onError={() => setImgSrc(defaultPic)}
        className="h-full w-full object-cover"
        loading="lazy"
      />
    </div>
  );
};

const FavArticles = () => {
  const { language = "fa" } = useLanguage();
  const t = FavArticlesTranslation[language] ?? FavArticlesTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [articles, setArticles] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deletingId, setDeletingId] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [authorQuery, setAuthorQuery] = useState("");

  const fetchFavorites = async () => {
    try {
      setLoading(true);
      const response = await getMyFavoriteNews();
      setArticles(response?.data?.myFavoriteNews ?? []);
    } catch {
      setArticles([]);
      toast.error(t.loadError ?? "خطا در دریافت مقالات مورد علاقه");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchFavorites();
  }, []);

  const filteredArticles = useMemo(() => {
    return articles.filter((item) => {
      const title = item.title || "";
      const author = item.auther || "";

      const matchesTitle = title
        .toLowerCase()
        .includes(searchQuery.trim().toLowerCase());
      const matchesAuthor = author
        .toLowerCase()
        .includes(authorQuery.trim().toLowerCase());

      return matchesTitle && matchesAuthor;
    });
  }, [articles, searchQuery, authorQuery]);

  const handleDelete = async (favoriteId) => {
    try {
      setDeletingId(favoriteId);
      await deleteFavoriteNews(favoriteId);

      setArticles((prev) =>
        prev.filter((item) => item.favoriteId !== favoriteId)
      );

      toast.success(t.removeSuccess);
    } catch {
      toast.error(t.removeError);
    } finally {
      setDeletingId(null);
    }
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath || imagePath === "null") return defaultPic;
    return imagePath.startsWith("http")
      ? imagePath
      : `${BASE_URL}/files/${imagePath}`;
  };

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="w-full space-y-6">
      <div className="rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
        <h1 className="text-xl font-bold text-gray-800 transition-colors dark:text-gray-100">
          {t.title}
        </h1>
        <p className="mt-1 text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <div className="grid grid-cols-1 items-center gap-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] md:grid-cols-2">
        <div>
          <label
            htmlFor="article-search"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.searchLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Search01Icon}
              size={18}
              aria-hidden="true"
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-300"
            />
            <input
              id="article-search"
              type="text"
              value={searchQuery}
              placeholder={t.searchPlaceholder}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="author-search"
            className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400"
          >
            {t.authorLabel}
          </label>
          <input
            id="author-search"
            type="text"
            value={authorQuery}
            placeholder={t.authorPlaceholder}
            onChange={(e) => setAuthorQuery(e.target.value)}
            className="w-full rounded-2xl border border-gray-200 bg-gray-100 px-4 py-2.5 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-400"
          />
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]">
        {loading ? (
          <div className="flex justify-center py-20">
            <div className="size-8 animate-spin rounded-full border-2 border-gray-200 border-t-[#0CBDE2]" />
          </div>
        ) : filteredArticles.length === 0 ? (
          <div className="py-20 text-center text-xs text-gray-400 dark:text-neutral-500">
            {t.empty}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-start text-xs">
              <thead>
                <tr className="border-b border-gray-200 text-gray-500 dark:border-[#383838] dark:text-gray-400">
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.tableImage}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.tableTitle}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.tableAuthor}
                  </th>
                  <th className="px-5 py-3.5 text-start font-medium">
                    {t.tableDate}
                  </th>
                  <th className="px-5 py-3.5 text-center font-medium">
                    {t.tableActions}
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-[#383838]/60">
                {filteredArticles.map((item) => {
                  const isCurrentDeleting = deletingId === item.favoriteId;
                  const itemImage =
                    item.currentImageAddressTumb ||
                    item.news?.currentImageAddressTumb ||
                    item.news?.currentImageAddress;

                  return (
                    <tr
                      key={item.favoriteId}
                      className="transition-colors hover:bg-gray-50/70 dark:hover:bg-[#323232]/40"
                    >
                      <td className="px-5 py-4">
                        <ArticleThumbnail
                          src={getImageUrl(itemImage)}
                          alt={item.title}
                        />
                      </td>
                      <td className="px-5 py-4 font-bold text-gray-800 transition-colors dark:text-gray-100">
                        {item.title}
                      </td>
                      <td className="px-5 py-4 font-medium text-gray-600 transition-colors dark:text-gray-300">
                        {item.auther}
                      </td>
                      <td className="px-5 py-4 text-gray-500 transition-colors dark:text-gray-400">
                        {item.news?.insertDate
                          ? new Date(item.news.insertDate).toLocaleDateString(
                              isRtl ? "fa-IR" : "en-US"
                            )
                          : "—"}
                      </td>
                      <td className="px-5 py-4">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/news/${item.newsId}`}
                            aria-label={t.view}
                            className="rounded-2xl border border-gray-200 bg-gray-50 p-2 text-gray-600 transition-colors hover:border-[#0CBDE2] hover:text-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#383838] dark:bg-[#323232] dark:text-gray-300"
                          >
                            <HugeiconsIcon icon={ViewIcon} size={16} />
                          </Link>
                          <button
                            type="button"
                            aria-label={t.remove}
                            disabled={isCurrentDeleting}
                            onClick={() => handleDelete(item.favoriteId)}
                            className="rounded-2xl border border-red-200 bg-red-50/60 p-2 text-red-500 transition-colors hover:bg-red-500 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 disabled:cursor-not-allowed disabled:opacity-50 dark:border-transparent dark:bg-[#383838] dark:text-red-400 dark:hover:bg-red-500/20"
                          >
                            <HugeiconsIcon icon={Delete02Icon} size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
};

export default FavArticles;
