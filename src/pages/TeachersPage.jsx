import { useEffect, useState } from "react";
import TeacherHeroSection from "../components/TeacherPages/TeacherPages/TeacherHeroSection";
import TeacherLeadershipSection from "../components/TeacherPages/TeacherPages/TeacherLeadershipSection";
import TeacherCard from "../components/TeacherPages/TeacherPages/TeacherCard";
import { getAllTeachers } from "../api/services/Teacher/TeacherService";

const TeachersPage = () => {
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTeachers = async () => {
      try {
        const data = await getAllTeachers();
        setTeachers(Array.isArray(data) ? data : []);
      } catch (error) {
        setTeachers([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTeachers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 pb-20 transition-colors dark:bg-[#1a1a1a]">
      <TeacherHeroSection />
      <TeacherLeadershipSection />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {!loading && (
          <div className="grid grid-cols-1 justify-items-center gap-8 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            {teachers.map((teacher, index) => (
              <TeacherCard
                key={teacher?.teacherId || index}
                teacher={teacher}
              />
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default TeachersPage;
