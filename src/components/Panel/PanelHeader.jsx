import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import {
  Bell,
  ChevronDown,
  Globe,
  Moon,
  Sun,
  UserRound,
  Check,
  LogOut,
  Home,
  Settings,
} from "lucide-react";
import { useLanguage } from "../../context/LanguageContext";
import { PanelHeaderTranslation } from "../../constants/PanelTranslation/PanelHeader";


import { useTheme } from "../../context/ThemeContext";
import { getProfileInfo } from "../../api/services/panel/panel";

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
      <path fill="#fff" d="M180 230h280v20H180z" />
      <circle cx="320" cy="190" r="22" fill="#fff" />
    </svg>
  );
}

const LANGUAGES_LIST = [
  { code: "fa", label: "فارسی", country: "ایران", flag: IranFlag },
  { code: "en", label: "English", country: "United Kingdom", flag: UkFlag },
  { code: "ar", label: "العربية", country: "المملكة العربية السعودية", flag: SaudiFlag },
];



const PanelHeader = ({ onMenuClick }) => {
  const { isDark, toggleDarkMode } = useTheme();
  const { language, setLanguage } = useLanguage();

  const [isLangOpen, setIsLangOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [profile, setProfile] = useState(() => {
    if (typeof window === "undefined") return null;
    const cachedAvatar = localStorage.getItem("userAvatar");
    return cachedAvatar ? { currentPictureAddress: cachedAvatar } : null;
  });
  const [userEmail, setUserEmail] = useState(() => {
    if (typeof window === "undefined") return "";
    return localStorage.getItem("userEmail") || localStorage.getItem("email") || "";
  });

  const langRef = useRef(null);
  const userRef = useRef(null);

  const t = PanelHeaderTranslation[language] || PanelHeaderTranslation.fa;
  const currentLang = LANGUAGES_LIST.find((item) => item.code === language) || LANGUAGES_LIST[0];
  const CurrentFlag = currentLang.flag;

  useEffect(() => {
    const fetchUserData = async () => {
      const storedEmail = localStorage.getItem("userEmail") || localStorage.getItem("email") || "";

      if (storedEmail) {
        setUserEmail(storedEmail);
      }

      try {
        const response = await getProfileInfo({});
        const data = response?.data?.result || response?.result || response?.data || response;

        if (data) {
          setProfile(data);

          if (data.currentPictureAddress) {
            localStorage.setItem("userAvatar", data.currentPictureAddress);
          }

          if (data.email) {
            setUserEmail(data.email);
            localStorage.setItem("userEmail", data.email);
          }
        }
      } catch {
        setProfile((currentProfile) => currentProfile);
      }
    };

    fetchUserData();

    const handleAuth = () => fetchUserData();
    window.addEventListener("auth-changed", handleAuth);

    return () => window.removeEventListener("auth-changed", handleAuth);
  }, []);

  useEffect(() => {
    function handleClickOutside(event) {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false);
      }
      if (userRef.current && !userRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    sessionStorage.removeItem("token");
    localStorage.removeItem("userEmail");
    localStorage.removeItem("userAvatar");
    window.dispatchEvent(new Event("auth-changed"));
    window.location.href = "/";
  };

  const profileImage =
    profile?.currentPictureAddress ||
    profile?.userImage?.[profile?.userImage?.length - 1]?.puctureAddress ||
    profile?.userImage?.[profile?.userImage?.length - 1]?.pictureAddress ||
    profile?.userPicture?.[profile?.userPicture?.length - 1]?.puctureAddress ||
    profile?.userPicture?.[profile?.userPicture?.length - 1]?.pictureAddress ||
    "";

  const displayUserIdentifier =
    userEmail ||
    profile?.email ||
    profile?.phoneNumber ||
    "کاربر گرامی";

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-gray-100 bg-white/80 px-4 backdrop-blur-md transition-colors duration-200 dark:border-[#333333] dark:bg-[#1f1f1f]/90 sm:px-6">
      <div className="flex items-center gap-3">
        {onMenuClick && (
          <button
            type="button"
            onClick={onMenuClick}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-gray-200 text-gray-700 hover:bg-gray-50 dark:border-[#333333] dark:text-gray-200 dark:hover:bg-[#2c2c2c] lg:hidden"
            aria-label="باز کردن منو"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        )}
        <div className="hidden sm:block">
          <p className="text-xs text-gray-400 dark:text-gray-500">{t.welcome}</p>
          <h2 className="max-w-[220px] truncate text-sm font-bold text-gray-800 dark:text-gray-100" dir="ltr">
            {displayUserIdentifier}
          </h2>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-3">
        <div className="relative" ref={langRef}>
          <button
            type="button"
            onClick={() => setIsLangOpen((prev) => !prev)}
            aria-label={t.selectLang}
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-gray-200 bg-gray-50 px-2.5 text-xs text-gray-700 transition-colors hover:bg-gray-100 dark:border-[#333333] dark:bg-[#2a2a2a] dark:text-gray-200 dark:hover:bg-[#383838]"
          >
            <Globe className="h-4 w-4 text-[#0CBDE2]" />
            <CurrentFlag />
            <ChevronDown className={`h-3 w-3 text-gray-400 transition-transform ${isLangOpen ? "rotate-180" : ""}`} />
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
                    className={`flex w-full cursor-pointer items-center justify-between px-3 py-2 text-xs transition-colors ${
                      isSelected
                        ? "bg-cyan-50 font-bold text-[#0CBDE2] dark:bg-[#07687C]/20"
                        : "text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#323232]"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Flag />
                      <span className="flex flex-col text-start">
                        <span>{label}</span>
                        <span className="text-[10px] text-gray-400">{country}</span>
                      </span>
                    </span>
                    {isSelected && <Check className="h-4 w-4 text-[#0CBDE2]" />}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <button
          type="button"
          onClick={toggleDarkMode}
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 transition-colors hover:bg-gray-100 dark:border-[#333333] dark:bg-[#2a2a2a] dark:text-gray-200 dark:hover:bg-[#333333]"
          aria-label={t.changeTheme}
        >
          {isDark ? <Sun className="h-4 w-4 text-white" /> : <Moon className="h-4 w-4 text-gray-700" />}
        </button>

        <button
          type="button"
          aria-label={t.notifications}
          className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-gray-200 bg-gray-50 text-gray-700 transition-colors hover:bg-gray-100 dark:border-[#333333] dark:bg-[#2a2a2a] dark:text-gray-200 dark:hover:bg-[#333333]"
        >
          <Bell className="h-4 w-4 text-gray-500 dark:text-gray-400" />
          <span className="absolute top-2 end-2 h-1.5 w-1.5 rounded-full bg-[#0CBDE2]" />
        </button>

        <div className="relative" ref={userRef}>
          <button
            type="button"
            onClick={() => setDropdownOpen((prev) => !prev)}
            className="flex cursor-pointer items-center gap-2 rounded-xl border border-gray-200 bg-gray-50 p-1.5 transition-colors hover:bg-gray-100 dark:border-[#333333] dark:bg-[#2a2a2a] dark:hover:bg-[#333333]"
          >
            <div className="flex h-7 w-7 shrink-0 items-center justify-center overflow-hidden rounded-lg border border-gray-200 bg-gray-200 dark:border-[#333333] dark:bg-gray-700">
              {profileImage ? (
                <img
                  src={profileImage}
                  alt="Avatar"
                  className="h-full w-full object-cover"
                  onError={(event) => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              ) : (
                <UserRound className="h-4 w-4 text-gray-400 dark:text-gray-500" />
              )}
            </div>
            <ChevronDown className={`h-3 w-3 text-gray-400 transition-transform ${dropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {dropdownOpen && (
            <div className="absolute end-0 top-full z-50 mt-2 w-56 rounded-2xl border border-gray-100 bg-white py-2 shadow-xl dark:border-[#3a3a3a] dark:bg-[#262626]">
              <div className="border-b border-gray-100 px-4 py-2.5 dark:border-[#333333]">
                <p className="text-[11px] text-gray-400">{t.loggedInAs}</p>
                <p className="mt-1 truncate text-left text-xs font-semibold text-gray-800 dark:text-gray-200" dir="ltr">
                  {displayUserIdentifier}
                </p>
              </div>

              <div className="py-1">
                <Link
                  to="/"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#323232]"
                >
                  <Home className="h-4 w-4 text-[#0CBDE2]" />
                  <span>{t.homePage}</span>
                </Link>
                <Link
                  to="/panel/profile"
                  onClick={() => setDropdownOpen(false)}
                  className="flex items-center gap-2.5 px-4 py-2 text-xs text-gray-700 hover:bg-gray-50 dark:text-gray-300 dark:hover:bg-[#323232]"
                >
                  <Settings className="h-4 w-4 text-[#0CBDE2]" />
                  <span>{t.profile}</span>
                </Link>
              </div>

              <div className="border-t border-gray-100 pt-1 dark:border-[#333333]">
                <button
                  type="button"
                  onClick={handleLogout}
                  className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-2 text-start text-xs text-red-500 hover:bg-red-50 dark:hover:bg-red-950/30"
                >
                  <LogOut className="h-4 w-4" />
                  <span>{t.logout}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};

export default PanelHeader;
