import { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  BookOpen,
  Clock,
  Bookmark,
  FileText,
  MessageCircle,
  User,
  LogOut,
  AlertTriangle,
  X,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import logoIcon from "../../assets/icons/Untitled-1 4.svg";
import logoText from "../../assets/icons/Untitled-1 3.svg";

const SIDEBAR_TRANSLATIONS = {
  fa: {
    dashboard: "داشبورد",
    myCourses: "دوره‌های من",
    myReserves: "رزرو من",
    favCourses: "علاقه‌مندی دوره",
    favArticles: "علاقه‌مندی مقالات",
    myActivities: "فعالیت‌های من",
    profile: "پروفایل",
    logout: "خروج از حساب",
    modalTitle: "خروج از حساب کاربری",
    modalDesc: "آیا مطمئن هستید که می‌خواهید از حساب کاربری خود خارج شوید؟",
    modalConfirm: "بله، خارج شو",
    modalCancel: "انصراف",
  },
  en: {
    dashboard: "Dashboard",
    myCourses: "My Courses",
    myReserves: "My Reserves",
    favCourses: "Favorite Courses",
    favArticles: "Favorite Articles",
    myActivities: "My Activities",
    profile: "Profile",
    logout: "Log Out",
    modalTitle: "Log Out Account",
    modalDesc: "Are you sure you want to log out of your account?",
    modalConfirm: "Yes, Log Out",
    modalCancel: "Cancel",
  },
  ar: {
    dashboard: "لوحة التحكم",
    myCourses: "دوراتي",
    myReserves: "حجوزاتي",
    favCourses: "الدورات المفضلة",
    favArticles: "المقالات المفضلة",
    myActivities: "نشاطاتي",
    profile: "الملف الشخصي",
    logout: "تسجيل الخروج",
    modalTitle: "تسجيل الخروج من الحساب",
    modalDesc: "هل أنت متأكد من رغبتك في تسجيل الخروج من حسابك؟",
    modalConfirm: "نعم، تسجيل الخروج",
    modalCancel: "إلغاء",
  },
};

export default function PanelSidebar() {
  const navigate = useNavigate();
  const { language = "fa" } = useLanguage();
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const t = SIDEBAR_TRANSLATIONS[language] || SIDEBAR_TRANSLATIONS.fa;
  const isRtl = language === "fa" || language === "ar";

  const menuItems = [
    { name: t.dashboard, path: "/panel/dashboard", icon: LayoutDashboard },
    { name: t.myCourses, path: "/panel/my-courses", icon: BookOpen },
    { name: t.myReserves, path: "/panel/my-reserves", icon: Clock },
    { name: t.favCourses, path: "/panel/fav-courses", icon: Bookmark },
    { name: t.favArticles, path: "/panel/fav-articles", icon: FileText },
    { name: t.myActivities, path: "/panel/my-activities", icon: MessageCircle },
    { name: t.profile, path: "/panel/profile", icon: User },
  ];

  const handleOpenModal = () => setShowConfirmModal(true);
  const handleCloseModal = () => setShowConfirmModal(false);

  const handleConfirmLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    localStorage.removeItem("userEmail");
    sessionStorage.clear();
    setShowConfirmModal(false);
    window.dispatchEvent(new Event("auth-changed"));
    navigate("/", { replace: true });
  };

  return (
    <>
      <aside
        dir={isRtl ? "rtl" : "ltr"}
        className={`w-64 bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 flex flex-col justify-between p-6 shadow-sm min-h-screen ${
          isRtl ? "border-l text-right" : "border-r text-left"
        }`}
      >
        <div>
          <div className="flex items-center gap-3 mb-10">
            <img src={logoIcon} alt="Logo" className="w-10 h-10 object-contain" />
            <img src={logoText} alt="Logo Text" className="h-6 object-contain" />
          </div>

          <nav className="flex flex-col gap-2">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${
                      isActive
                        ? "bg-cyan-500 text-white shadow-md shadow-cyan-500/20"
                        : "text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800"
                    }`
                  }
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div>
          <button
            type="button"
            onClick={handleOpenModal}
            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl border border-red-200 text-red-500 hover:bg-red-50 dark:border-red-900/50 dark:hover:bg-red-950/30 transition-all font-medium text-sm cursor-pointer"
          >
            <LogOut className="w-4 h-4 shrink-0" />
            <span>{t.logout}</span>
          </button>
        </div>
      </aside>

      {showConfirmModal && (
        <div
          dir={isRtl ? "rtl" : "ltr"}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
        >
          <div className="bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 rounded-2xl p-6 max-w-sm w-full shadow-2xl animate-in fade-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between mb-4">
              <div className="w-10 h-10 rounded-xl bg-red-100 dark:bg-red-950/50 text-red-500 flex items-center justify-center">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <button
                type="button"
                onClick={handleCloseModal}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors p-1 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <h3 className="text-lg font-bold text-zinc-900 dark:text-white mb-2">
              {t.modalTitle}
            </h3>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed mb-6">
              {t.modalDesc}
            </p>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleConfirmLogout}
                className="flex-1 py-2.5 px-4 rounded-xl bg-red-500 hover:bg-red-600 text-white font-medium text-sm transition-colors cursor-pointer"
              >
                {t.modalConfirm}
              </button>
              <button
                type="button"
                onClick={handleCloseModal}
                className="flex-1 py-2.5 px-4 rounded-xl border border-zinc-200 dark:border-zinc-700 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 font-medium text-sm transition-colors cursor-pointer"
              >
                {t.modalCancel}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
