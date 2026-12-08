import React, { useState } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  News01Icon,
  Comment01Icon,
} from "@hugeicons/core-free-icons";
import { useLanguage } from "../../../context/LanguageContext";
import { myActivitiesTranslation } from "../../../constants/PanelTranslation/MyActivities";
import MyCoursesComments from "./MyCoursesComments";
import MyNewsComments from "./MyNewsComments";

const MyActivities = () => {
  const { language = "fa" } = useLanguage();
  const t = myActivitiesTranslation[language] ?? myActivitiesTranslation.fa;

  const [activeTab, setActiveTab] = useState("courses");
  const isRtl = language === "fa" || language === "ar";

  return (
    <div dir={isRtl ? "rtl" : "ltr"} className="w-full space-y-6">
      <div className="flex flex-col justify-between gap-4 rounded-3xl bg-gradient-to-l from-[#0CBDE2] to-blue-600 p-6 text-white shadow-sm sm:flex-row sm:items-center">
        <div className="space-y-1.5">
          <h1 className="text-xl font-bold">{t.pageTitle}</h1>
          <p className="text-xs font-medium text-cyan-100">{t.pageSubtitle}</p>
        </div>
        <div className="flex size-14 items-center justify-center self-end rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md sm:self-auto">
          <HugeiconsIcon icon={Comment01Icon} size={28} className="text-white" />
        </div>
      </div>

      <div className="flex items-center gap-3 border-b border-gray-200 pb-3 transition-colors dark:border-[#333]">
        <button
          type="button"
          onClick={() => setActiveTab("courses")}
          className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all ${
            activeTab === "courses"
              ? "bg-[#0CBDE2] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 dark:border dark:border-[#333] dark:bg-[#232323] dark:text-gray-300 dark:hover:bg-[#323232]"
          }`}
        >
          <HugeiconsIcon icon={Book02Icon} size={16} />
          <span>{t.tabCourses}</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("news")}
          className={`flex items-center gap-2 rounded-2xl px-4 py-2.5 text-xs font-bold transition-all ${
            activeTab === "news"
              ? "bg-[#0CBDE2] text-white shadow-sm"
              : "bg-white text-gray-600 hover:bg-gray-100 dark:border dark:border-[#333] dark:bg-[#232323] dark:text-gray-300 dark:hover:bg-[#323232]"
          }`}
        >
          <HugeiconsIcon icon={News01Icon} size={16} />
          <span>{t.tabNews}</span>
        </button>
      </div>

      <div>
        {activeTab === "courses" ? <MyCoursesComments /> : <MyNewsComments />}
      </div>
    </div>
  );
};

export default MyActivities;
