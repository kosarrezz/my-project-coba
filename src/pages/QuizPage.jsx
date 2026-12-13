import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import CoursesGridCard from "../components/courses-page/CoursesGridCard";
import { getCourses } from "../api/services/getCourses/getCourses";
import { useLanguage } from "../context/LanguageContext";
import { quizQuestions } from "../constants/quizQuestions";

const getCoursesArray = (response) => {
  if (!response) return [];
  if (Array.isArray(response)) return response;
  const data = response.data ?? response;
  if (Array.isArray(data)) return data;
  const lists = [
    data.courseFilterDtos,
    data.courses,
    data.courseList,
    data.items,
    data.list,
    data.result?.courseFilterDtos,
    data.result?.courses,
    data.result?.items,
    data.result?.list,
    data.data?.courseFilterDtos,
    data.data?.courses,
    data.data?.items,
    data.data?.list,
  ];
  return lists.find(Array.isArray) ?? [];
};

const QuizPage = () => {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const isRtl = language === "fa" || language === "ar";

  const [questionIndex, setQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [levelName, setLevelName] = useState("");
  const [courses, setCourses] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [hasError, setHasError] = useState(false);

  const fetchCourses = async (name) => {
    setIsLoading(true);
    setHasError(false);
    try {
      const response = await getCourses({
        PageNumber: 1,
        RowsOfPage: 100,
        SortingCol: "Active",
        SortType: "DESC",
      });
      const list = getCoursesArray(response);
      const filtered = list.filter(
        (course) =>
          course.levelName === name && course.active && !course.isDelete,
      );
      setCourses(filtered);
    } catch (error) {
      setHasError(true);
      toast.error("خطا در دریافت دوره ها");
    } finally {
      setIsLoading(false);
    }
  };

  const getResult = (allAnswers) => {
    const counts = {};
    allAnswers.forEach((item) => {
      counts[item.levelName] = (counts[item.levelName] || 0) + 1;
    });
    const result = Object.keys(counts).sort((a, b) => counts[b] - counts[a])[0];
    setLevelName(result);
    fetchCourses(result);
  };

  const handleSelect = (option) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (questionIndex < quizQuestions.length - 1) {
      setQuestionIndex(questionIndex + 1);
    } else {
      getResult(newAnswers);
    }
  };

  const handleRestart = () => {
    setQuestionIndex(0);
    setAnswers([]);
    setLevelName("");
    setCourses([]);
    setHasError(false);
  };

  const question = quizQuestions[questionIndex];

  return (
    <div
      className="min-h-screen bg-gray-50/50 px-4 py-6 dark:bg-[#181818] sm:px-6 lg:px-8"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="mx-auto max-w-7xl">
        <h4 className="mb-1 text-sm font-bold text-gray-800 dark:text-white">
          کوییز تعیین سطح
        </h4>
        <p className="text-xs text-gray-400 dark:text-neutral-400">
          به چند سؤال پاسخ بده تا دوره مناسب تو پیشنهاد داده شود
        </p>

        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-[#212121]">
          {!levelName ? (
            <>
              <div className="mb-2 text-xs text-gray-400">
                سؤال {questionIndex + 1} از {quizQuestions.length}
              </div>
              <h5 className="mb-4 text-sm font-bold text-gray-800 dark:text-white">
                {question.question}
              </h5>
              <div className="flex flex-col gap-2">
                {question.options.map((option, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => handleSelect(option)}
                    className="rounded-xl border border-gray-200 bg-white px-4 py-2.5 text-start text-xs font-bold text-gray-700 transition-colors hover:bg-gray-50 dark:border-neutral-800 dark:bg-[#212121] dark:text-neutral-200 dark:hover:bg-neutral-800"
                  >
                    {option.text}
                  </button>
                ))}
              </div>
            </>
          ) : isLoading ? (
            <div className="animate-pulse py-24 text-center text-xs font-medium text-gray-400 dark:text-neutral-500">
              در حال دریافت دوره ها...
            </div>
          ) : (
            <div>
              <h5 className="mb-4 text-center text-sm font-bold text-gray-800 dark:text-white">
                سطح پیشنهادی شما: {levelName}
              </h5>
              {hasError ? (
                <p className="text-center text-xs text-red-500">
                  خطا در دریافت دوره ها
                </p>
              ) : courses.length > 0 ? (
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {courses.map((course) => {
                    const courseId = course.courseId || course.id;
                    return (
                      <div
                        key={courseId}
                        role="link"
                        tabIndex={0}
                        onClick={() =>
                          courseId && navigate(`/courses/${courseId}`)
                        }
                        onKeyDown={(event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            if (courseId) navigate(`/courses/${courseId}`);
                          }
                        }}
                        className="cursor-pointer transition-transform duration-200 hover:-translate-y-1"
                      >
                        <CoursesGridCard course={course} />
                      </div>
                    );
                  })}
                </div>
              ) : (
                <p className="text-center text-xs text-gray-400 dark:text-neutral-400">
                  دوره فعالی برای این سطح پیدا نشد
                </p>
              )}
              <div className="mt-6 text-center">
                <button
                  type="button"
                  onClick={handleRestart}
                  className="rounded-xl bg-[#0CBDE2]/10 px-4 py-2 text-xs font-bold text-[#0CBDE2] transition-colors hover:bg-[#0CBDE2]/20 dark:bg-[#0CBDE2]/20 dark:hover:bg-[#0CBDE2]/30"
                >
                  شروع دوباره
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
