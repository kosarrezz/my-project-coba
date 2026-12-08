import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { useLanguage } from "../context/LanguageContext";
import { getNewsHeroDetails } from "../api/services/getNews/NewsDetail/NewsHeroService";
import NewsHeroSection from "../components/newsDetail/NewsHeroSection";
import NewsInfoSidebar from "../components/newsDetail/NewsInfoSidebar";
import NewsDescription from "../components/newsDetail/NewsDescription";
import NewsComments from "../components/newsDetail/NewsComments";

const NewsDetailPage = () => {
  const params = useParams();
  const id = params.id || params.newsId || Object.values(params)[0];

  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";

  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    if (!id) {
      setLoading(false);
      return;
    }

    const loadData = async () => {
      setLoading(true);
      try {
        const res = await getNewsHeroDetails(id);
        const targetData =
          res?.detailsNewsDto || res?.data?.detailsNewsDto || res?.data || res;

        if (targetData && typeof targetData === "object") {
          setNews(targetData);
        } else {
          setNews(null);
        }
      } catch {
        toast.error("دریافت اطلاعات خبر ناموفق بود");
        setNews(null);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, [id]);

  const refreshNews = async () => {
    if (!id) return;
    try {
      const res = await getNewsHeroDetails(id);
      const targetData =
        res?.detailsNewsDto || res?.data?.detailsNewsDto || res?.data || res;
      if (targetData) setNews(targetData);
    } catch (e) {
      console.error(e);
    }
  };

  if (loading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-[#212121]"
      >
        <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#0CBDE2] border-t-transparent" />
      </div>
    );
  }

  if (!news) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-[#212121]"
      >
        <span className="text-gray-500 dark:text-neutral-400">
          اطلاعات خبر در دسترس نیست
        </span>
      </div>
    );
  }

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className={`min-h-screen bg-neutral-50 transition-colors duration-300 dark:bg-[#212121] ${
        isRtl ? "text-right" : "text-left"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <NewsHeroSection news={news} onRefresh={refreshNews} />
            <NewsDescription news={news} />
            <NewsComments newsId={id} />
          </div>

          <div className="lg:col-span-4">
            <NewsInfoSidebar news={news} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default NewsDetailPage;
