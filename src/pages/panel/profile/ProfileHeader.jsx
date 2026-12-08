import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserIcon,
  Image01Icon,
  Location01Icon,
  Link02Icon,
  Mail01Icon,
  CallIcon,
} from "@hugeicons/core-free-icons";
import { useLanguage } from "../../../context/LanguageContext";
import { ProfileHeaderTranslation } from "../../../constants/ProfileTranslation/ProfileHeaderTranslation";

const tabIcons = {
  personal: UserIcon,
  images: Image01Icon,
  address: Location01Icon,
  links: Link02Icon,
};


const ProfileHeader = ({ profile = {}, activeTab, tabs = [], onTabChange }) => {
  const { language = "fa" } = useLanguage();
  const t = ProfileHeaderTranslation[language] ?? ProfileHeaderTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const imagesList = profile.userImage || profile.userPicture || [];
  const latestImage = imagesList.length > 0 ? imagesList[imagesList.length - 1] : null;

  const userAvatar =
    profile.currentPictureAddress ||
    latestImage?.puctureAddress ||
    latestImage?.pictureAddress ||
    "";

  const fullName =
    [profile.fName, profile.lName].filter(Boolean).join(" ") || t.defaultName;

  return (
    <section
      dir={isRtl ? "rtl" : "ltr"}
      className="w-full overflow-hidden rounded-3xl border border-gray-200 bg-white shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]"
    >
      <div className="h-36 w-full bg-gradient-to-r from-[#0CBDE2] to-[#0ba5c5] dark:from-[#0CBDE2]/80 dark:to-[#09839c]" />

      <div className="px-6 pb-6">
        <div className="-mt-14 flex flex-col items-start gap-4 sm:flex-row sm:items-end">
          <div className="relative flex size-28 shrink-0 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-md transition-colors dark:border-[#232323] dark:bg-[#323232]">
            {userAvatar ? (
              <img
                src={userAvatar}
                alt={fullName}
                className="size-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <HugeiconsIcon
                icon={UserIcon}
                size={48}
                className="text-gray-400 dark:text-gray-500"
              />
            )}
          </div>

          <div className="flex-1 pb-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 className="text-lg font-bold text-gray-800 transition-colors dark:text-gray-100">
                {fullName}
              </h1>
              <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-medium text-gray-500 dark:bg-[#323232] dark:text-gray-400">
                {t.role}
              </span>
            </div>

            <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs font-medium text-gray-500 dark:text-gray-400">
              {profile.email && (
                <div className="flex items-center gap-1.5" dir="ltr">
                  <HugeiconsIcon
                    icon={Mail01Icon}
                    size={15}
                    className="text-[#0CBDE2]"
                  />
                  <span>{profile.email}</span>
                </div>
              )}
              {profile.phoneNumber && (
                <div className="flex items-center gap-1.5" dir="ltr">
                  <HugeiconsIcon
                    icon={CallIcon}
                    size={15}
                    className="text-[#0CBDE2]"
                  />
                  <span>{profile.phoneNumber}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        {profile.userAbout && (
          <div className="mt-5 rounded-2xl bg-gray-50 p-3.5 transition-colors dark:bg-[#323232]/40">
            <p className="mb-1 text-xs font-bold text-gray-600 dark:text-gray-400">
              {t.aboutMe}
            </p>
            <p className="text-xs leading-6 text-gray-600 dark:text-gray-300">
              {profile.userAbout}
            </p>
          </div>
        )}

        <nav className="mt-6 flex flex-wrap gap-2 border-t border-gray-100 pt-4 transition-colors dark:border-[#333]">
          {tabs.map((tab) => {
            const IconComponent = tabIcons[tab.id];
            const isActive = activeTab === tab.id;

            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`flex items-center gap-2 rounded-2xl px-4 py-2 text-xs font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] ${
                  isActive
                    ? "bg-[#0CBDE2] text-white shadow-sm"
                    : "bg-gray-100 text-gray-600 hover:bg-gray-200 dark:bg-[#323232] dark:text-gray-300 dark:hover:bg-[#383838]"
                }`}
              >
                {IconComponent && (
                  <HugeiconsIcon icon={IconComponent} size={16} />
                )}
                <span>{tab.label}</span>
              </button>
            );
          })}
        </nav>
      </div>
    </section>
  );
};

export default ProfileHeader;
