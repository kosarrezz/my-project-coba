import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { MapContainer, TileLayer, Marker, useMapEvents } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

import { HugeiconsIcon } from "@hugeicons/react";
import {
  Gps01Icon,
  FloppyDiskIcon,
  Loading03Icon,
} from "@hugeicons/core-free-icons";

import { useLanguage } from "../../../context/LanguageContext";
import { ProfileAdTranslation } from "../../../constants/ProfileTranslation/ProfileAddressTranslation";

import { useTheme } from "next-themes";
import { updateProfileInfo } from "../../../api/services/panel/panel";

const customMarkerIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});



const DEFAULT_COORDS = {
  lat: 35.7219,
  lng: 51.3347,
};

const LocationPicker = ({ position, onSelectPosition }) => {
  const map = useMapEvents({
    click(e) {
      onSelectPosition(e.latlng.lat, e.latlng.lng);
    },
  });

  useEffect(() => {
    if (position) {
      map.flyTo(position, map.getZoom());
    }
  }, [position, map]);

  return position ? (
    <Marker position={position} icon={customMarkerIcon} />
  ) : null;
};

const ProfileAddress = ({ profile = {}, onProfileUpdate }) => {
  const { language = "fa" } = useLanguage();
  const { theme } = useTheme();
  const t = ProfileAdTranslation[language] ?? ProfileAdTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const [addressText, setAddressText] = useState("");
  const [coordinates, setCoordinates] = useState(DEFAULT_COORDS);
  const [isDetecting, setIsDetecting] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setAddressText(profile.homeAdderess ?? "");
      const lat = parseFloat(profile.latitude);
      const lng = parseFloat(profile.longitude);
      if (!isNaN(lat) && !isNaN(lng) && lat !== 0 && lng !== 0) {
        setCoordinates({ lat, lng });
      }
    }
  }, [profile]);

  const handleSelectPosition = (lat, lng) => {
    setCoordinates({ lat, lng });
  };

  const handleDetectLocation = () => {
    if (!navigator.geolocation) {
      toast.error(t.locationError);
      return;
    }

    setIsDetecting(true);

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setCoordinates({
          lat: pos.coords.latitude,
          lng: pos.coords.longitude,
        });
        setIsDetecting(false);
        toast.success(t.locationSuccess);
      },
      () => {
        setIsDetecting(false);
        toast.error(t.locationError);
      },
      { enableHighAccuracy: true, timeout: 10000 }
    );
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const formData = new FormData();
      formData.append("HomeAdderess", addressText);
      formData.append("Latitude", String(coordinates.lat));
      formData.append("Longitude", String(coordinates.lng));

      if (profile.fName) formData.append("FName", profile.fName);
      if (profile.lName) formData.append("LName", profile.lName);
      if (profile.nationalCode) formData.append("NationalCode", profile.nationalCode);
      if (profile.birthDay) formData.append("BirthDay", profile.birthDay);
      if (profile.email) formData.append("Email", profile.email);
      if (profile.phoneNumber) formData.append("PhoneNumber", profile.phoneNumber);
      if (profile.userAbout) formData.append("UserAbout", profile.userAbout);
      if (profile.gender !== undefined && profile.gender !== null) {
        formData.append("Gender", profile.gender);
      }
      if (profile.telegramLink) formData.append("TelegramLink", profile.telegramLink);
      if (profile.linkdinProfile) formData.append("LinkdinProfile", profile.linkdinProfile);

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

  const tileLayerUrl =
    theme === "dark"
      ? "https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
      : "https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png";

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

      <form onSubmit={handleSave} className="space-y-5">
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-semibold text-gray-600 dark:text-gray-300">
              {t.mapTitle}
            </span>
            <button
              type="button"
              onClick={handleDetectLocation}
              disabled={isDetecting}
              className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2]/10 px-3.5 py-1.5 text-xs font-bold text-[#0CBDE2] transition-colors hover:bg-[#0CBDE2]/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:opacity-50"
            >
              <HugeiconsIcon
                icon={isDetecting ? Loading03Icon : Gps01Icon}
                size={15}
                className={isDetecting ? "animate-spin" : ""}
              />
              <span>{isDetecting ? t.detecting : t.detectLocation}</span>
            </button>
          </div>

          <div className="h-72 w-full overflow-hidden rounded-2xl border border-gray-200 shadow-inner transition-colors dark:border-[#333]">
            <MapContainer
              center={[coordinates.lat, coordinates.lng]}
              zoom={13}
              scrollWheelZoom={false}
              className="size-full z-0"
            >
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                url={tileLayerUrl}
              />
              <LocationPicker
                position={[coordinates.lat, coordinates.lng]}
                onSelectPosition={handleSelectPosition}
              />
            </MapContainer>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-xs font-medium text-gray-500 transition-colors dark:text-gray-400">
            {t.addressLabel}
          </label>
          <textarea
            rows={3}
            value={addressText}
            onChange={(e) => setAddressText(e.target.value)}
            placeholder={t.addressPlaceholder}
            className="w-full resize-none rounded-2xl border border-gray-200 bg-gray-100 p-3.5 text-xs font-medium text-gray-800 placeholder-gray-400 outline-none transition-colors focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-transparent dark:bg-[#323232] dark:text-gray-100 dark:placeholder-gray-500"
          />
        </div>

        <div className="flex justify-start pt-1">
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

export default ProfileAddress;
