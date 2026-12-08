import { useCallback, useEffect, useState } from "react";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import { Loading03Icon } from "@hugeicons/core-free-icons";

import apiClient from "../../../api/interceptor/apiClient";
import { useLanguage } from "../../../context/LanguageContext";
import { ProfilTranslation } from "../../../constants/ProfileTranslation/ProfilTranslation";

import ProfileHeader from "./ProfileHeader";
import ProfilePersonalInfo from "./ProfilePersonalInfo";
import ProfileImagesTab from "./ProfileImages";
import ProfileAddress from "./ProfileAddress";
import ProfileLinks from "./ProfileLinks";

const initialProfile = {
  fName: "",
  lName: "",
  nationalCode: "",
  phoneNumber: "",
  email: "",
  birthDay: "",
  gender: true,
  telegramLink: "",
  linkdinProfile: "",
  homeAdderess: "",
  userAbout: "",
  receiveMessageEvent: false,
  profileCompletionPercentage: 0,
  currentPictureAddress: null,
  latitude: "",
  longitude: "",
};

const Profile = ({ lang }) => {
  const { language: contextLang } = useLanguage();
  const currentLang = lang || contextLang || "fa";
  const t = ProfilTranslation[currentLang] ?? ProfilTranslation.fa;
  const isRtl = currentLang === "fa" || currentLang === "ar";

  const [profile, setProfile] = useState(initialProfile);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [activeTab, setActiveTab] = useState("personal");

  const fetchProfile = useCallback(async () => {
    try {
      setLoading(true);
      const response = await apiClient.get("/SharePanel/GetProfileInfo");
      const data = response?.data?.data ?? response?.data ?? {};

      setProfile({
        ...initialProfile,
        ...data,
        fName: data.fName ?? "",
        lName: data.lName ?? "",
        birthDay: data.birthDay ? String(data.birthDay).split("T")[0] : "",
        gender: typeof data.gender === "boolean" ? data.gender : true,
        homeAdderess: data.homeAdderess ?? "",
        linkdinProfile: data.linkdinProfile ?? "",
        telegramLink: data.telegramLink ?? "",
        latitude: data.latitude ? String(data.latitude) : "",
        longitude: data.longitude ? String(data.longitude) : "",
        profileCompletionPercentage: data.profileCompletionPercentage ?? 0,
        currentPictureAddress: data.currentPictureAddress ?? null,
      });

      window.dispatchEvent(new Event("auth-changed"));
    } catch {
      toast.error(t.loadError);
    } finally {
      setLoading(false);
    }
  }, [t.loadError]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleSave = async () => {
    setSaving(true);

    const payload = new FormData();
    payload.append("FName", profile.fName || "");
    payload.append("LName", profile.lName || "");
    payload.append("UserAbout", profile.userAbout || "");
    payload.append("LinkdinProfile", profile.linkdinProfile || "");
    payload.append("TelegramLink", profile.telegramLink || "");
    payload.append("ReceiveMessageEvent", String(Boolean(profile.receiveMessageEvent)));
    payload.append("HomeAdderess", profile.homeAdderess || "");
    payload.append("NationalCode", profile.nationalCode || "");
    payload.append("Gender", String(profile.gender));
    payload.append("BirthDay", profile.birthDay || "");
    payload.append("Latitude", profile.latitude || "");
    payload.append("Longitude", profile.longitude || "");

    try {
      const response = await apiClient.put("/SharePanel/UpdateProfileInfo", payload);

      if (response?.data?.success !== false) {
        toast.success(response?.data?.message || t.saveSuccess);
        await fetchProfile();
      } else {
        toast.error(response?.data?.message || t.saveError);
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || t.saveError);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div
        dir={isRtl ? "rtl" : "ltr"}
        className="flex min-h-[400px] w-full flex-col items-center justify-center gap-3"
      >
        <HugeiconsIcon
          icon={Loading03Icon}
          size={32}
          className="animate-spin text-[#0CBDE2]"
        />
        <p className="text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
          {t.loading}
        </p>
      </div>
    );
  }

  return (
    <main dir={isRtl ? "rtl" : "ltr"} className="flex w-full flex-col gap-6">
      <ProfileHeader
        profile={profile}
        activeTab={activeTab}
        tabs={t.tabs}
        onTabChange={setActiveTab}
      />

      {activeTab === "personal" && (
        <ProfilePersonalInfo
          lang={currentLang}
          profile={profile}
          setProfile={setProfile}
          onSave={handleSave}
          saving={saving}
        />
      )}

      {activeTab === "images" && (
        <ProfileImagesTab
          lang={currentLang}
          profile={profile}
          onProfileUpdate={fetchProfile}
        />
      )}

      {activeTab === "address" && (
        <ProfileAddress
          lang={currentLang}
          profile={profile}
          onProfileUpdate={fetchProfile}
        />
      )}

      {activeTab === "links" && (
        <ProfileLinks
          lang={currentLang}
          profile={profile}
          onProfileUpdate={fetchProfile}
        />
      )}
    </main>
  );
};

export default Profile;
