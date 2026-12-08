import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useLanguage } from "../context/LanguageContext";
import {
  getCourseDetail,
  reserveCourse,
} from "../api/services/courseDetailService/courseDetailService";
import CourseHeroSection from "../components/courseDetail/CourseHeroSection";
import CourseInfoSidebar from "../components/courseDetail/CourseInfoSidebar";
import CourseDescription from "../components/courseDetail/CourseDescription";
import CourseComments from "../components/courseDetail/CourseComments";
import SimilarCourses from "../components/courseDetail/SimilarCourses";
import { CouDetailPagrTranslation } from "../constants/CoursesTranslation/CoursesDetailTranslation/CouDetailPagrTranslation";

const CourseDetailPage = () => {
  const { id } = useParams();
  const { language = "fa" } = useLanguage();
  const t = CouDetailPagrTranslation[language] || CouDetailPagrTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [courseData, setCourseData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  useEffect(() => {
    let isMounted = true;

    const fallbackDetails = {
      courseId: id,
      title: id ? `${t.fallbackTitle} ${id}` : t.defaultTitle,
      describe: t.defaultDescribe,
      teacherName: t.defaultTeacher,
      courseLevelName: t.defaultLevel,
      courseStatusName: t.defaultStatus,
    };

    const fetchCourseDetails = async () => {
      if (!id) {
        setCourseData(fallbackDetails);
        setLoading(false);
        return;
      }

      setLoading(true);

      try {
        const data = await getCourseDetail(id);
        const hasValidData =
          data &&
          typeof data === "object" &&
          !Array.isArray(data) &&
          (data.title || data.courseTitle || data.courseId);

        if (isMounted) {
          setCourseData(hasValidData ? data : fallbackDetails);
        }
      } catch {
        if (isMounted) setCourseData(fallbackDetails);
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchCourseDetails();

    return () => {
      isMounted = false;
    };
  }, [id, language]);

  const checkUserLogin = () => {
    const token =
      localStorage.getItem("token") ||
      sessionStorage.getItem("token");

    if (!token) {
      toast.error(t.loginPrompt || "لطفاً ابتدا وارد حساب کاربری خود شوید.");
      return false;
    }

    return true;
  };

  const handleReserve = async () => {
    if (!checkUserLogin() || !id) return false;

    try {
      const response = await reserveCourse(id);
      const isSuccess = response?.success ?? Boolean(response);

      if (isSuccess) {
        return true;
      }

      toast.error(response?.message || t.reserveError);
      return false;
    } catch (error) {
      if (error?.response?.status === 401) {
        toast.error(t.loginPrompt || "لطفاً ابتدا وارد حساب کاربری خود شوید.");
      } else {
        toast.error(error?.response?.data?.message || t.reserveError);
      }
      return false;
    }
  };

  if (loading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-[#212121]"
      >
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-[#0CBDE2] border-t-transparent" />
          <span className="text-sm font-medium text-gray-600 dark:text-neutral-300">
            {t.loading}
          </span>
        </div>
      </div>
    );
  }

  if (!courseData) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-screen items-center justify-center bg-neutral-50 dark:bg-[#212121]"
      >
        <span className="text-gray-500 dark:text-neutral-400">
          {t.notFound}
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
      <div className="mx-auto max-w-7xl space-y-12 px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-8">
            <CourseHeroSection course={courseData} />
            <CourseDescription course={courseData} />
            <CourseComments courseId={id} />
          </div>

          <div className="sticky top-24 lg:col-span-4">
            <CourseInfoSidebar course={courseData} onReserve={handleReserve} />
          </div>
        </div>

        <SimilarCourses currentCourseId={id} />
      </div>
    </div>
  );
};

export default CourseDetailPage;
