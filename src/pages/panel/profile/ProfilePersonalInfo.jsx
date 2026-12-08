import DatePicker from "react-multi-date-picker";
import DateObject from "react-date-object";
import persian from "react-date-object/calendars/persian";
import persian_fa from "react-date-object/locales/persian_fa";
import gregorian from "react-date-object/calendars/gregorian";
import gregorian_en from "react-date-object/locales/gregorian_en";
import arabic from "react-date-object/calendars/arabic";
import arabic_ar from "react-date-object/locales/arabic_ar";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserIcon,
  SmartPhone01Icon,
  Mail01Icon,
  Calendar03Icon,
  ShieldIcon,
  FileEditIcon,
} from "@hugeicons/core-free-icons";
import { ProfileInfoTranslation } from "../../../constants/ProfileTranslation/ProfileInfoTranslation";

const PickerComponent = DatePicker?.default || DatePicker;

const calendarConfigs = {
  fa: { calendar: persian, locale: persian_fa },
  ar: { calendar: arabic, locale: arabic_ar },
  en: { calendar: gregorian, locale: gregorian_en },
};

const ProfilePersonalInfo = ({
  lang = "fa",
  profile = {},
  setProfile,
  onSave,
  saving = false,
}) => {
  const t = ProfileInfoTranslation[lang] ?? ProfileInfoTranslation.fa;
  const isRtl = lang === "fa" || lang === "ar";
  const { calendar, locale } = calendarConfigs[lang] ?? calendarConfigs.fa;

  const handleChange = (field, value) => {
    setProfile((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleDateChange = (date) => {
    if (!date) {
      handleChange("birthDay", "");
      return;
    }
    const jsDate = date instanceof DateObject ? date.toDate() : new Date(date);
    handleChange("birthDay", jsDate.toISOString());
  };

  const selectedDate = profile.birthDay
    ? new DateObject({
        date: new Date(profile.birthDay),
        calendar,
        locale,
      })
    : "";

  const completionPercentage = Number(profile.profileCompletionPercentage) || 0;
  const circleCircumference = 326.72;
  const strokeOffset =
    circleCircumference - (circleCircumference * completionPercentage) / 100;

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      className="grid grid-cols-1 gap-6 lg:grid-cols-12"
    >
      <div className="space-y-6 rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] lg:col-span-8">
        <h2 className="text-base font-bold text-gray-800 transition-colors dark:text-gray-100">
          {t.title}
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.firstName}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={UserIcon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                value={profile.fName ?? ""}
                onChange={(e) => handleChange("fName", e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.lastName}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={UserIcon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                value={profile.lName ?? ""}
                onChange={(e) => handleChange("lName", e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.nationalCode}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={ShieldIcon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                value={profile.nationalCode ?? ""}
                onChange={(e) => handleChange("nationalCode", e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.phone}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={SmartPhone01Icon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="text"
                value={profile.phoneNumber ?? ""}
                onChange={(e) => handleChange("phoneNumber", e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.email}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={Mail01Icon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <input
                type="email"
                value={profile.email ?? ""}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>

          <div>
            <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
              {t.birthDay}
            </label>
            <div className="relative">
              <HugeiconsIcon
                icon={Calendar03Icon}
                size={18}
                className="pointer-events-none absolute start-3.5 top-1/2 z-10 -translate-y-1/2 text-gray-400 dark:text-gray-500"
              />
              <PickerComponent
                value={selectedDate}
                onChange={handleDateChange}
                calendar={calendar}
                locale={locale}
                calendarPosition="bottom-right"
                containerClassName="w-full"
                inputClass="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
              />
            </div>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.about}
          </label>
          <div className="relative">
            <HugeiconsIcon
              icon={FileEditIcon}
              size={18}
              className="pointer-events-none absolute start-3.5 top-3.5 text-gray-400 dark:text-gray-500"
            />
            <textarea
              rows={3}
              value={profile.userAbout ?? ""}
              onChange={(e) => handleChange("userAbout", e.target.value)}
              placeholder={t.aboutPlaceholder}
              className="w-full rounded-2xl border border-gray-200 bg-gray-100 py-2.5 pe-4 ps-11 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
            />
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.gender}
          </label>
          <div className="flex items-center gap-6 rounded-2xl border border-gray-200 bg-gray-100 px-4 py-3 dark:border-transparent dark:bg-[#323232]">
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300">
              <input
                type="radio"
                name="gender"
                checked={profile.gender === true}
                onChange={() => handleChange("gender", true)}
                className="size-4 cursor-pointer accent-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
              />
              <span>{t.male}</span>
            </label>
            <label className="flex cursor-pointer items-center gap-2 text-xs font-medium text-gray-700 dark:text-gray-300">
              <input
                type="radio"
                name="gender"
                checked={profile.gender === false}
                onChange={() => handleChange("gender", false)}
                className="size-4 cursor-pointer accent-[#0CBDE2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
              />
              <span>{t.female}</span>
            </label>
          </div>
        </div>

        <div className="flex justify-start pt-2">
          <button
            type="button"
            onClick={onSave}
            disabled={saving}
            className="flex items-center justify-center rounded-2xl bg-[#0CBDE2] px-6 py-2.5 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:cursor-not-allowed disabled:opacity-50"
          >
            {saving ? "در حال ذخیره..." : t.submitBtn}
          </button>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center rounded-3xl border border-gray-200 bg-white p-6 shadow-sm transition-colors dark:border-[#333] dark:bg-[#232323] lg:col-span-4">
        <div className="relative flex items-center justify-center">
          <svg className="size-32 -rotate-90 transform">
            <circle
              cx="64"
              cy="64"
              r="52"
              stroke="currentColor"
              strokeWidth="10"
              className="text-gray-100 dark:text-[#383838]"
              fill="transparent"
            />
            <circle
              cx="64"
              cy="64"
              r="52"
              stroke="currentColor"
              strokeWidth="10"
              className="text-[#0CBDE2] transition-all duration-500 ease-in-out"
              fill="transparent"
              strokeDasharray={circleCircumference}
              strokeDashoffset={strokeOffset}
              strokeLinecap="round"
            />
          </svg>
          <div className="absolute flex flex-col items-center justify-center">
            <span className="text-xl font-bold text-gray-800 dark:text-gray-100">
              {completionPercentage}%
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs font-medium text-gray-500 dark:text-gray-400">
          {t.completionLabel}
        </p>
      </div>
    </div>
  );
};

export default ProfilePersonalInfo;
