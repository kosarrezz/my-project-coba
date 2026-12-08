import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { getTeacherDetails } from "../api/services/Teacher/TeacherService";
import TeacherProfileCard from "../components/TeacherPages/TeacherDetailPages/TeacherProfileCard";
import TeacherBioCard from "../components/TeacherPages/TeacherDetailPages/TeacherBioCard";
import TeacherCoursesList from "../components/TeacherPages/TeacherDetailPages/TeacherCoursesList";
import { useLanguage } from "../context/LanguageContext";
import { TeacherDetailPageTranslations } from "../constants/TeacherTranslation/TeacherDetailTranslations";

const TeacherDetailPage = () => {
  const { teacherId } = useParams();
  const { language = "fa" } = useLanguage();
  const t =
    TeacherDetailPageTranslations[language] ||
    TeacherDetailPageTranslations.fa;

  const isRtl = language === "fa" || language === "ar";

  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        const data = await getTeacherDetails(teacherId);
        setTeacher(data);
      } catch {
        toast.error(t.loadError);
      } finally {
        setLoading(false);
      }
    };

    if (teacherId) fetchDetails();
  }, [teacherId, t.loadError]);

  if (loading) {
    return (
      <div
        role="status"
        aria-label={t.loading}
        className="flex min-h-[50vh] items-center justify-center"
      >
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-[#0CBDE2] border-t-transparent" />
      </div>
    );
  }

  if (!teacher) return null;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="mx-auto flex max-w-6xl flex-col gap-12 px-4 py-12"
    >
      <div className="grid gap-8 lg:grid-cols-[360px_minmax(0,1fr)]">
        <aside className="w-full">
          <TeacherProfileCard teacher={teacher} />
        </aside>

        <main className="min-w-0">
          <TeacherBioCard />
        </main>
      </div>

      <section className="w-full">
        <TeacherCoursesList
          courses={teacher?.courses}
          teacherName={teacher?.fullName}
        />
      </section>
    </div>
  );
};

export default TeacherDetailPage;
