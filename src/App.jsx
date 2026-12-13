import { Routes, Route, Navigate } from "react-router-dom";
import { ThemeProvider } from "./context/ThemeContext";
import ScrollToTop from "./components/common/ScrollToTop";
import MainLayout from "./components/layout/MainLayout";
import AuthLayout from "./components/layout/AuthLayout";
import PanelLayout from "./components/Panel/PanelLayout";
import Dashboard from "./pages/panel/Dashboard";
import MyCourses from "./pages/panel/MyCourses";
import MyReserve from "./pages/panel/MyReserve";
import Payment from "./pages/panel/Payment";
import FavCourses from "./pages/panel/FavCourses";
import MyActivities from "./pages/panel/MyActivities/MyActivities";
import FavArticles from "./pages/panel/FavArticles";
import Profile from "./pages/panel/profile/Profile";
import MyBackpack from "./pages/panel/MyBackpack";
import Home from "./pages/Home";
import CoursesPage from "./pages/CoursesPage";
import CourseDetailPage from "./pages/CourseDetailPage";
import TeachersPage from "./pages/TeachersPage";
import TeacherDetailPage from "./pages/TeacherDetailPage";
import NewsPage from "./pages/NewsPage";
import NewsDetailPage from "./pages/NewsDetailPage";
import ContactUsPage from "./pages/ContactUsPage";
import LoginForm from "./components/Auth/LoginForm";
import RegisterForm from "./components/Auth/RegisterForm";
import ResetPassword from "./components/Auth/ResetPassword/ResetPassword";
import BudgetBuilder from "./pages/BudgetBuilder";
import QuizPage from "./pages/QuizPage";
import { Toaster } from "react-hot-toast";
import AIChatWidget from "./components/AIChatWidget/AIChatWidget";

export default function App() {
  return (
    <ThemeProvider>
      <ScrollToTop />
      <Toaster />

      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/courses" element={<CoursesPage />} />
          <Route path="/courses/:id" element={<CourseDetailPage />} />
          <Route path="/teachers" element={<TeachersPage />} />
          <Route path="/teachers/:teacherId" element={<TeacherDetailPage />} />
          <Route path="/news" element={<NewsPage />} />
          <Route path="/news/:newsId" element={<NewsDetailPage />} />
          <Route path="/contact" element={<ContactUsPage />} />
          <Route path="/quiz" element={<QuizPage />} />
          <Route path="/budget-builder" element={<BudgetBuilder />} />
        </Route>

        <Route element={<AuthLayout />}>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/forgot-password" element={<ResetPassword />} />
          <Route path="/resetpassword" element={<ResetPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />
          <Route path="/resetpassword/*" element={<ResetPassword />} />
        </Route>

        <Route path="/panel" element={<PanelLayout />}>
          <Route index element={<Navigate to="dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="my-courses" element={<MyCourses />} />
          <Route path="my-reserves" element={<MyReserve />} />
          <Route path="payment/:reserveId" element={<Payment />} />
          <Route path="fav-courses" element={<FavCourses />} />
          <Route path="fav-articles" element={<FavArticles />} />
          <Route path="my-activities" element={<MyActivities />} />
          <Route path="profile" element={<Profile />} />
          <Route path="my-backpack" element={<MyBackpack />} />
        </Route>

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <AIChatWidget />
    </ThemeProvider>
  );
}