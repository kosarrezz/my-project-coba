import { useState, useRef } from "react";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  CloudUploadIcon,
  Delete02Icon,
  Image01Icon,
  Cancel01Icon,
} from "@hugeicons/core-free-icons";

import { useLanguage } from "../../../context/LanguageContext";
import { ProfileImgTranslation } from "../../../constants/ProfileTranslation/ProfileImgTranslation";

import {
  addProfileImage,
  selectProfileImage,
  deleteProfileImage,
} from "../../../api/services/panel/panel";

const ProfileImages = ({ profile = {}, onProfileUpdate }) => {
  const { language = "fa" } = useLanguage();
  const t = ProfileImgTranslation[language] ?? ProfileImgTranslation.fa;
  const isRtl = language === "fa" || language === "ar";

  const imagesList = profile.userImage || profile.userPicture || [];
  const latestImage = imagesList.length > 0 ? imagesList[imagesList.length - 1] : null;

  const currentImageUrl =
    profile.currentPictureAddress ||
    latestImage?.puctureAddress ||
    latestImage?.pictureAddress ||
    "";

  const [selectedFile, setSelectedFile] = useState(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const fileInputRef = useRef(null);

  const handleValidateAndSelect = (file) => {
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      toast.error(t.selectError);
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error(t.sizeError);
      return;
    }

    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
  };

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    handleValidateAndSelect(file);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    handleValidateAndSelect(file);
  };

  const handleCancel = () => {
    setSelectedFile(null);
    setPreviewUrl("");
    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) return;

    setIsUploading(true);
    const uploadedPreview = previewUrl;
    const formData = new FormData();
    formData.append("formFile", selectedFile);

    try {
      const res = await addProfileImage(formData);
      const newImageId = res?.data?.id || res?.data?.result?.id || res?.data?.result;

      if (newImageId) {
        try {
          await selectProfileImage(newImageId);
        } catch {}
      }

      window.dispatchEvent(
        new CustomEvent("auth-changed", {
          detail: { currentPictureAddress: uploadedPreview },
        })
      );

      toast.success(t.successMsg);
      handleCancel();

      if (onProfileUpdate) {
        await onProfileUpdate();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || t.errorMsg);
    } finally {
      setIsUploading(false);
    }
  };

  const handleDelete = async () => {
    const imageId = latestImage?.id;
    if (!imageId) return;

    setIsDeleting(true);

    try {
      await deleteProfileImage(imageId);

      window.dispatchEvent(
        new CustomEvent("auth-changed", {
          detail: { currentPictureAddress: "" },
        })
      );

      toast.success(t.deleteSuccess);

      if (onProfileUpdate) {
        await onProfileUpdate();
      }
    } catch (error) {
      toast.error(error?.response?.data?.message || t.deleteError);
    } finally {
      setIsDeleting(false);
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

      <div className="grid grid-cols-1 items-start gap-6 md:grid-cols-2">
        <div className="flex flex-col items-center justify-center rounded-2xl border border-gray-200 bg-gray-50 p-6 dark:border-[#333] dark:bg-[#323232]/50">
          <p className="mb-4 text-xs font-semibold text-gray-500 dark:text-gray-400">
            {t.currentImage}
          </p>

          <div className="relative flex size-36 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gray-200 shadow-md dark:border-[#383838] dark:bg-[#232323]">
            {currentImageUrl ? (
              <img
                src={currentImageUrl}
                alt={t.currentImage}
                className="size-full object-cover"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />
            ) : (
              <HugeiconsIcon
                icon={Image01Icon}
                size={40}
                className="text-gray-400 dark:text-gray-600"
              />
            )}
          </div>

          {currentImageUrl && latestImage?.id && (
            <button
              type="button"
              onClick={handleDelete}
              disabled={isDeleting}
              className="mt-4 flex items-center gap-1.5 rounded-2xl border border-red-200 bg-red-50 px-4 py-2 text-xs font-bold text-red-600 transition-colors hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400 disabled:opacity-50 dark:border-red-900/50 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-950/70"
            >
              <HugeiconsIcon icon={Delete02Icon} size={16} />
              <span>{isDeleting ? t.deleting : t.deleteBtn}</span>
            </button>
          )}
        </div>

        <div>
          <div
            tabIndex={0}
            onDragOver={(e) => e.preventDefault()}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                fileInputRef.current?.click();
              }
            }}
            className="flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-6 text-center outline-none transition-colors hover:border-[#0CBDE2] focus-visible:border-[#0CBDE2] focus-visible:ring-2 focus-visible:ring-[#0CBDE2]/30 dark:border-[#383838] dark:bg-[#323232]/50 dark:hover:border-[#0CBDE2]"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/jpg"
              className="hidden"
              onChange={handleFileChange}
            />

            {previewUrl ? (
              <div className="flex flex-col items-center gap-3">
                <img
                  src={previewUrl}
                  alt="Preview"
                  className="size-28 rounded-full object-cover shadow-md"
                />
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleUpload();
                    }}
                    disabled={isUploading}
                    className="flex items-center gap-1.5 rounded-2xl bg-[#0CBDE2] px-4 py-2 text-xs font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:opacity-50"
                  >
                    <span>{isUploading ? t.uploading : t.saveBtn}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleCancel();
                    }}
                    className="flex items-center gap-1 rounded-2xl border border-gray-300 px-3 py-2 text-xs font-semibold text-gray-700 transition-colors hover:bg-gray-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gray-400 dark:border-[#383838] dark:text-gray-300 dark:hover:bg-[#383838]"
                  >
                    <HugeiconsIcon icon={Cancel01Icon} size={14} />
                    <span>{t.cancelBtn}</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <HugeiconsIcon
                  icon={CloudUploadIcon}
                  size={36}
                  className="text-[#0CBDE2]"
                />
                <p className="text-xs font-bold text-gray-700 dark:text-gray-200">
                  {t.uploadTitle}
                </p>
                <p className="max-w-xs text-[11px] text-gray-400 dark:text-gray-500">
                  {t.uploadDesc}
                </p>
                <span className="mt-2 rounded-2xl bg-[#0CBDE2]/10 px-4 py-2 text-xs font-bold text-[#0CBDE2]">
                  {t.selectFile}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileImages;
