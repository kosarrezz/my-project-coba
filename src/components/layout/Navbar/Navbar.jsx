import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Globe02Icon,
  Sun01Icon,
  Moon02Icon,
  Menu01Icon,
  Cancel01Icon,
  ArrowDown01Icon,
  CheckmarkBadge01Icon,
  DashboardSquare01Icon,
  Settings02Icon,
  Logout01Icon,
  UserIcon,
} from "hugeicons-react";
import { useLanguage } from "../../../context/LanguageContext";
import { useTheme } from "../../../context/ThemeContext";
import { getProfileInfo } from "../../../api/services/panel/panel";

import logoIcon from "../../../assets/icons/Untitled-1 4.svg";
import logoText from "../../../assets/icons/Untitled-1 3.svg";

function IranFlag() {
  return (
    <svg className="h-3.5 w-5 shrink-0 rounded-sm shadow-sm" viewBox="0 0 640 480" aria-label="پرچم ایران" role="img">
      <path fill="#228848" d="M0 0h640v160H0z" />
      <path fill="#fff" d="M0 160h640v160H0z" />
      <path fill="#da0000" d="M0 320h640v160H0z" />
      <circle cx="320" cy="240" r="38" fill="#da0000" />
      <circle cx="320" cy="240" r="28" fill="#fff" />
    </svg>
  );
}

function UkFlag() {
  return (
    <svg className="h-3.5 w-5 shrink-0 rounded-sm shadow-sm" viewBox="0 0 640 480" aria-label="پرچم بریتانیا" role="img">
      <path fill="#012169" d="M0 0h640v480H0z" />
      <path fill="#fff" d="m75 0 245 180L565 0h75v60L440 240l200 150v90h-65L320 295 85 480H0v-60l200-155L0 85V0z" />
      <path fill="#C8102E" d="m425 285 215 160v35h-35L390 315zM215 195 0 35V0h35l215 160zM0 445 195 300l35 25L35 480H0zm640-410L445 180l-35-25L605 0h35z" />
      <path fill="#fff" d="M250 0h140v480H250zM0 170h640v140H0z" />
      <path fill="#C8102E" d="M275 0h90v480h-90zM0 195h640v90H0z" />
    </svg>
  );
}

function SaudiFlag() {
  return (
    <svg className="h-3.5 w-5 shrink-0 rounded-sm shadow-sm" viewBox="0 0 640 480" aria-label="پرچم عربستان" role="img">
      <path fill="#0a6934" d="M0 0h640v480H0z" />
      <path fill="#fff" d="d180 230h280v20H180z" />
      <circle cx="320" cy="190" r="22" fill="#fff" />
    </svg>
  );
}

const LANGUAGES_LIST = [
  { code: "fa", label: "فارسی", country: "ایران", flag: IranFlag },
  { code: "en", label: "English", country: "United Kingdom", flag: UkFlag },
  { code: "ar", label: "العربية", country: "المملكة العربية السعودية", flag: SaudiFlag },
];

const TRANSLATIONS = {
  fa: {
    links: [
      { id: 1, title: "خانه", to: "/" },
      { id: 2, title: "دوره ها", to: "/courses" },
      { id: 3, title: "اساتید", to: "/teachers" },
      { id: 4, title: "اخبار و مقالات", to: "/news" },
      { id: 5, title: "ارتباط با ما", to: "/contact" },
    ],
    login: "ورود یا ثبت نام",
    loginShort: "ورود",
    selectLang: "انتخاب زبان",
    changeTheme: "تغییر تم",
    menu: "منو",
    home: "خانه",
    logo: "لوگو آکادمی بحر",
    logoText: "آکادمی کدنویسی بحر",
    dashboard: "داشبورد من",
    profileSettings: "تنظیمات پروفایل",
    logout: "خروج از حساب",
    loggedInAs: "ورودی با حساب:",
  },
  en: {
    links: [
      { id: 1, title: "Home", to: "/" },
      { id: 2, title: "Courses", to: "/courses" },
      { id: 3, title: "Teachers", to: "/teachers" },
      { id: 4, title: "Articles", to: "/news" },
      { id: 5, title: "Contact Us", to: "/contact" },
    ],
    login: "Login / Register",
    loginShort: "Login",
    selectLang: "Select Language",
    changeTheme: "Change theme",
    menu: "Menu",
    home: "Home",
    logo: "Bahr Academy logo",
    logoText: "Bahr Coding Academy",
    dashboard: "My Dashboard",
    profileSettings: "Profile Settings",
    logout: "Logout",
    loggedInAs: "Logged in as:",
  },
  ar: {
    links: [
      { id: 1, title: "الرئيسية", to: "/" },
      { id: 2, title: "الدورات", to: "/courses" },
      { id: 3, title: "الأساتذة", to: "/teachers" },
      { id: 4, title: "المقالات", to: "/news" },
      { id: 5, title: "اتصل بنا", to: "/contact" },
    ],
    login: "تسجيل الدخول",
    loginShort: "دخول",
    selectLang: "اختر اللغة",
    changeTheme: "تغيير المظهر",
    menu: "القائمة",
    home: "الرئيسية",
    logo: "شعار أكاديمية بحر",
    logoText: "أكاديمية بحر للبرمجة",
    dashboard: "لوحة التحكم",
    profileSettings: "إعدادات الملف الشخصي",
    logout: "تسجيل الخروج",
    loggedInAs: "مسجل الدخول باسم:",
  },
};

const Navbar = () => {
  const navigate = useNavigate();
  const { isDark, toggleDarkMode } = useTheme();
  const { language, setLanguage } = useLanguage();

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isMobileLangOpen, setIsMobileLangOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [userEmail, setUserEmail] = useState("");
  const [profile, setProfile] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const langDropdownRef = useRef(null);
  const mobileLangDropdownRef = useRef(null);
  const userDropdownRef = useRef(null);

  const t = TRANSLATIONS[language] || TRANSLATIONS.fa;
  const currentLang = LANGUAGES_LIST.find((item) => item.code === language) || LANGUAGES_LIST[0];
  const CurrentFlag = currentLang.flag;

  const checkAuthAndFetchProfile = async () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    const storedEmail = localStorage.getItem("userEmail") || "";
    if (storedEmail) {
      setUserEmail(storedEmail);
    }

    if (!token) {
      setIsLoggedIn(false);
      setProfile(null);
      return;
    }

    try {
      const response = await getProfileInfo();
      const profileData = response?.data?.data ?? response?.data ?? response ?? {};

      setIsLoggedIn(true);
      setProfile(profileData);
      if (profileData.email && !storedEmail) {
        setUserEmail(profileData.email);
      }
    } catch {
      setIsLoggedIn(true);
      setProfile({});
    }
  };

  useEffect(() => {
    checkAuthAndFetchProfile();

    const handleAuthChange = (e) => {
      if (e?.detail?.currentPictureAddress !== undefined) {
        setProfile((prev) => ({
          ...prev,
          currentPictureAddress: e.detail.currentPictureAddress,
        }));
        return;
      }
      checkAuthAndFetchProfile();
    };

    window.addEventListener("auth-changed", handleAuthChange);
    window.addEventListener("storage", handleAuthChange);

    return () => {
      window.removeEventListener("auth-changed", handleAuthChange);
      window.removeEventListener("storage", handleAuthChange);
    };
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langDropdownRef.current && !langDropdownRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
      if (mobileLangDropdownRef.current && !mobileLangDropdownRef.current.contains(event.target)) {
        setIsMobileLangOpen(false);
      }
      if (userDropdownRef.current && !userDropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    setIsLoggedIn(false);
    setProfile(null);
    window.dispatchEvent(new Event("auth-changed"));
    navigate("/");
  };

  const profileImage = profile?.currentPictureAddress || "";

  return (
    <header className="sticky top-3 z-50 mx-2 mt-3 rounded-2xl bg-white px-3 py-2 shadow-lg shadow-gray-200/50 transition-colors duration-200 dark:bg-[#2E2E2E] dark:shadow-none sm:mx-4 sm:px-5 lg:px-8">
      <div dir="rtl" className="mx-auto flex h-[52px] max-w-[1320px] items-center justify-between font-bold sm:h-[60px]">
        <Link to="/" className="flex shrink-0 items-center gap-2.5 sm:gap-3" aria-label={t.home}>
          <img src={logoIcon} alt={t.logo} className="h-7 w-auto shrink-0 object-contain sm:h-8" />
          {language === "fa" && (
            <img src={logoText} alt={t.logoText} className="h-5 w-auto shrink-0 object-contain sm:h-7 lg:h-8" />
          )}
        </Link>

        <ul className="hidden items-center gap-8 lg:flex">
          {t.links.map(({ id, title, to }) => (
            <li key={id}>
              <NavLink
                to={to}
                end={to === "/"}
                dir={language === "en" ? "ltr" : "rtl"}
                className={({ isActive }) =>
                  `text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] rounded-md px-1 ${
                    isActive
                      ? "text-[#0CBDE2]"
                      : "text-gray-700 hover:text-[#07687C] dark:text-gray-200 dark:hover:text-[#0CBDE2]"
                  }`
                }
              >
                {title}
              </NavLink>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2 sm:gap-3 lg:gap-4">
          <div className="relative hidden lg:block" ref={langDropdownRef}>
            <button
              type="button"
              onClick={() => setIsLangOpen((prev) => !prev)}
              aria-label={t.selectLang}
              aria-expanded={isLangOpen}
              className="flex cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1.5 text-xs text-gray-700 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333333] dark:bg-[#2a2a2a] dark:text-gray-200 dark:hover:bg-[#383838] sm:text-sm"
            >
              <Globe02Icon size={16} className="text-[#0CBDE2]" />
              <CurrentFlag />
              <ArrowDown01Icon
                size={14}
                className={`text-gray-400 transition-transform duration-200 ${
                  isLangOpen ? "rotate-180" : ""
                }`}
              />
            </button>

            {isLangOpen && (
              <div className="absolute end-0 top-full z-50 mt-2 w-48 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl dark:border-[#3a3a3a] dark:bg-[#262626]">
                <div className="mb-1 border-b border-gray-100 px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:border-[#333333] dark:text-gray-500">
                  {t.selectLang}
                </div>

                {LANGUAGES_LIST.map(({ code, label, country, flag: Flag }) => {
                  const isSelected = language === code;
                  return (
                    <button
                      key={code}
                      type="button"
                      onClick={() => {
                        setLanguage(code);
                        setIsLangOpen(false);
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:bg-gray-100 dark:focus-visible:bg-[#323232] ${
                        isSelected
                          ? "bg-cyan-50 font-bold text-[#0CBDE2] dark:bg-[#07687C]/20"
                          : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#323232]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <Flag />
                        <span className="flex flex-col text-start">
                          <span>{label}</span>
                          <span className="text-[10px] font-normal text-gray-400">{country}</span>
                        </span>
                      </span>
                      {isSelected && <CheckmarkBadge01Icon size={16} className="text-[#0CBDE2]" />}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={toggleDarkMode}
            className="hidden h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-gray-50 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333333] dark:bg-[#2a2a2a] dark:hover:bg-[#333333] lg:flex"
            aria-label={t.changeTheme}
          >
            {isDark ? <Sun01Icon size={20} className="text-white" /> : <Moon02Icon size={20} className="text-gray-700" />}
          </button>

          {isLoggedIn ? (
            <div className="relative" ref={userDropdownRef}>
              <button
                type="button"
                onClick={() => setDropdownOpen((prev) => !prev)}
                className="flex cursor-pointer items-center gap-2 rounded-full border border-gray-200 bg-gray-50 px-2.5 py-1.5 transition-colors duration-200 hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333333] dark:bg-[#2a2a2a] dark:hover:bg-[#333333]"
              >
                <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-full border border-gray-200 bg-gray-200 dark:border-[#333333] dark:bg-gray-700">
                  {profileImage ? (
                    <img
                      src={profileImage}
                      alt="User"
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.style.display = "none";
                      }}
                    />
                  ) : (
                    <UserIcon size={16} className="text-gray-400 dark:text-gray-500" />
                  )}
                </div>
                <ArrowDown01Icon
                  size={14}
                  className={`text-gray-400 transition-transform duration-200 ${
                    dropdownOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {dropdownOpen && (
                <div className="absolute end-0 top-full z-50 mt-2 w-56 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl dark:border-[#3a3a3a] dark:bg-[#262626]">
                  <div className="mb-1 border-b border-gray-100 px-4 py-2.5 dark:border-[#333333]">
                    <p className="text-[11px] text-gray-400">{t.loggedInAs}</p>
                    <p className="mt-1 truncate text-left text-xs font-semibold text-gray-800 dark:text-gray-200" dir="ltr">
                      {userEmail || profile?.email || "حساب کاربری"}
                    </p>
                  </div>

                  <div className="py-1">
                    <Link
                      to="/panel/dashboard"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#323232] dark:focus-visible:bg-[#323232]"
                    >
                      <DashboardSquare01Icon size={16} className="text-[#0CBDE2]" />
                      <span>{t.dashboard}</span>
                    </Link>
                    <Link
                      to="/panel/profile"
                      onClick={() => setDropdownOpen(false)}
                      className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 focus-visible:outline-none focus-visible:bg-gray-100 dark:text-gray-300 dark:hover:bg-[#323232] dark:focus-visible:bg-[#323232]"
                    >
                      <Settings02Icon size={16} className="text-[#0CBDE2]" />
                      <span>{t.profileSettings}</span>
                    </Link>
                  </div>

                  <div className="border-t border-gray-100 pt-1 dark:border-[#333333]">
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-start text-xs text-red-500 hover:bg-red-50 focus-visible:outline-none focus-visible:bg-red-50 dark:hover:bg-red-950/30 dark:focus-visible:bg-red-950/30"
                    >
                      <Logout01Icon size={16} />
                      <span>{t.logout}</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <Link
              to="/login"
              dir={language === "en" ? "ltr" : "rtl"}
              className="flex h-8 items-center gap-1.5 whitespace-nowrap rounded-full bg-[#0CBDE2] px-3 text-xs text-white transition-colors duration-200 hover:bg-[#065a6b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] focus-visible:ring-offset-2 dark:bg-[#07687C] dark:hover:bg-[#055363] sm:h-10 sm:px-6 lg:text-sm"
            >
              <span className="sm:hidden">{t.loginShort}</span>
              <span className="hidden sm:inline">{t.login}</span>
            </Link>
          )}

          <button
            type="button"
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="flex shrink-0 cursor-pointer items-center justify-center p-1 text-gray-800 transition-opacity hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:text-gray-100 lg:hidden"
            aria-label={t.menu}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <Cancel01Icon size={24} /> : <Menu01Icon size={24} />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div className="mt-2 border-t border-gray-100 pb-3 pt-4 dark:border-[#333333] lg:hidden">
          <ul className="flex flex-col gap-3">
            {t.links.map(({ id, title, to }) => (
              <li key={id}>
                <NavLink
                  to={to}
                  end={to === "/"}
                  onClick={() => setIsMenuOpen(false)}
                  dir={language === "en" ? "ltr" : "rtl"}
                  className={({ isActive }) =>
                    `block rounded-md px-2 py-1 text-sm transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] ${
                      isActive
                        ? "text-[#0CBDE2]"
                        : "text-gray-700 hover:text-[#07687C] dark:text-gray-200 dark:hover:text-[#0CBDE2]"
                    }`
                  }
                >
                  {title}
                </NavLink>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4 dark:border-[#333333]">
            <div className="flex items-center gap-2">
              <img src={logoIcon} alt={t.logo} className="h-7 w-auto" />
              {language === "fa" && (
                <img src={logoText} alt={t.logoText} className="h-5 w-auto" />
              )}
            </div>

            <div className="flex items-center gap-2">
              <div className="relative" ref={mobileLangDropdownRef}>
                <button
                  type="button"
                  onClick={() => setIsMobileLangOpen((prev) => !prev)}
                  aria-label={t.selectLang}
                  aria-expanded={isMobileLangOpen}
                  className="flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-gray-200 bg-gray-50 px-2.5 text-xs text-gray-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333333] dark:bg-[#2a2a2a] dark:text-gray-200"
                >
                  <Globe02Icon size={16} className="text-[#0CBDE2]" />
                  <CurrentFlag />
                  <ArrowDown01Icon
                    size={12}
                    className={`text-gray-400 transition-transform duration-200 ${
                      isMobileLangOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isMobileLangOpen && (
                  <div className="absolute bottom-full start-0 z-50 mb-2 w-48 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl dark:border-[#3a3a3a] dark:bg-[#262626]">
                    <div className="mb-1 border-b border-gray-100 px-3 py-1.5 text-[11px] font-semibold text-gray-400 dark:border-[#333333] dark:text-gray-500">
                      {t.selectLang}
                    </div>

                    {LANGUAGES_LIST.map(({ code, label, country, flag: Flag }) => {
                      const isSelected = language === code;
                      return (
                        <button
                          key={code}
                          type="button"
                          onClick={() => {
                            setLanguage(code);
                            setIsMobileLangOpen(false);
                          }}
                          className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-xs transition-colors focus-visible:outline-none focus-visible:bg-gray-100 dark:focus-visible:bg-[#323232] ${
                            isSelected
                              ? "bg-cyan-50 font-bold text-[#0CBDE2] dark:bg-[#07687C]/20"
                              : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#323232]"
                          }`}
                        >
                          <span className="flex items-center gap-2.5">
                            <Flag />
                            <span className="flex flex-col text-start">
                              <span>{label}</span>
                              <span className="text-[10px] font-normal text-gray-400">{country}</span>
                            </span>
                          </span>
                          {isSelected && <CheckmarkBadge01Icon size={16} className="text-[#0CBDE2]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={toggleDarkMode}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-gray-200 bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:border-[#333333] dark:bg-[#2a2a2a]"
                aria-label={t.changeTheme}
              >
                {isDark ? <Sun01Icon size={16} className="text-white" /> : <Moon02Icon size={16} className="text-gray-700" />}
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
