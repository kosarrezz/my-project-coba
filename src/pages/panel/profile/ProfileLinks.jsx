import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  TelegramIcon,
  Linkedin01Icon,
  FloppyDiskIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons";

import { useLanguage } from "../../../context/LanguageContext";
import { ProfileLinkTranslation } from "../../../constants/ProfileTranslation/ProfileLinkTranslation";

import { updateProfileInfo } from "../../../api/services/panel/panel";



const ProfileLinks = ({ profile = {}, onProfileUpdate }) => {
  const { language = "fa" } = useLanguage();
  const t = ProfileLinkTranslation[language] ?? ProfileLinkTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [telegramLink, setTelegramLink] = useState("");
  const [linkedinLink, setLinkedinLink] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setTelegramLink(profile.telegramLink ?? "");
      setLinkedinLink(profile.linkdinProfile ?? "");
    }
  }, [profile]);

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const formData = new FormData();
      formData.append("TelegramLink", telegramLink);
      formData.append("LinkdinProfile", linkedinLink);

      if (profile.fName) formData.append("FName", profile.fName);
      if (profile.lName) formData.append("LName", profile.lName);
      if (profile.nationalCode) formData.append("NationalCode", profile.nationalCode);
      if (profile.birthDay) formData.append("BirthDay", profile.birthDay);
      if (profile.email) formData.append("Email", profile.email);
      if (profile.phoneNumber) formData.append("PhoneNumber", profile.phoneNumber);
      if (profile.userAbout) formData.append("UserAbout", profile.userAbout);
      if (profile.homeAdderess) formData.append("HomeAdderess", profile.homeAdderess);
      if (profile.latitude) formData.append("Latitude", profile.latitude);
      if (profile.longitude) formData.append("Longitude", profile.longitude);
      if (profile.gender !== undefined && profile.gender !== null) {
        formData.append("Gender", profile.gender);
      }

      await updateProfileInfo(formData);
      toast.success(t.successMsg);

      if (onProfileUpdate) {
        await onProfileUpdate();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || t.errorMsg);
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="space-y-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323]"
    >
      <div>
        <h2 className="text-base font-bold text-gray-800 transition-colors dark:text-gray-100">
          {t.title}
        </h2>
        <p className="mt-1 text-xs text-gray-500 transition-colors dark:text-gray-400">
          {t.subtitle}
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-4">
        <div>
          <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.telegramLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={TelegramIcon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            />
            <input
              type="text"
              value={telegramLink}
              onChange={(e) => setTelegramLink(e.target.value)}
              placeholder={t.telegramPlaceholder}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.linkedinLabel}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={Linkedin01Icon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
            />
            <input
              type="text"
              value={linkedinLink}
              onChange={(e) => setLinkedinLink(e.target.value)}
              placeholder={t.linkedinPlaceholder}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
            />
          </div>
        </div>

        <div className="flex justify-start pt-2">
          <button
            type="submit"
            disabled={isSaving}
            className="flex items-center gap-2 rounded-2xl bg-[#0CBDE2] px-6 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <HugeiconsIcon
              icon={isSaving ? Loading03Icon : FloppyDiskIcon}
              size={16}
              className={isSaving ? "animate-spin" : ""}
            />
            <span>{isSaving ? t.saving : t.saveBtn}</span>
          </button>
        </div>
      </form>
    </div>
  );
};

export default ProfileLinks;
