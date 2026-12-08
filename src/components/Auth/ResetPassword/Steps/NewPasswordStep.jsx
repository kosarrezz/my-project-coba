import React, { useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Input } from "@heroui/react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ViewIcon,
  ViewOffSlashIcon,
  SquareLockPasswordIcon,
  Mail01Icon,
} from "@hugeicons/core-free-icons";
import toast from "react-hot-toast";
import logo from "../../../../assets/logo.png";
import { resetPasswordAPI } from "../../../../api/services/auth/auth";
import { newPasswordTranslations } from "../../../../constants/AuthTranslation/NewPasswordTranslation";

const getValidationSchema = (t) =>
  Yup.object({
    userEmail: Yup.string()
      .trim()
      .email(t.validation.emailInvalid)
      .required(t.validation.emailRequired),
    newPassword: Yup.string()
      .min(6, t.validation.passwordMin)
      .required(t.validation.passwordRequired),
    confirmPassword: Yup.string()
      .oneOf([Yup.ref("newPassword"), null], t.validation.confirmMismatch)
      .required(t.validation.confirmRequired),
  });

const NewPasswordStep = ({
  email,
  resetValue,
  onSuccess,
  onGoToLogin,
  currentLang = "fa",
}) => {
  const [showPassword, setShowPassword] = useState(false);
  const t = newPasswordTranslations[currentLang] || newPasswordTranslations.fa;
  const isRtl = currentLang !== "en";

  const handleSubmit = async (values, { setSubmitting }) => {
    const effectiveEmail = (values.userEmail || email || "").trim();

    if (!effectiveEmail) {
      toast.error(t.validation.emailRequired);
      setSubmitting(false);
      return;
    }

    if (!resetValue) {
      toast.error(t.validation.missingResetValue);
      setSubmitting(false);
      return;
    }

    try {
      const payload = {
        gmail: effectiveEmail,
        newPassword: values.newPassword,
        resetValue: String(resetValue).trim(),
      };

      const response = await resetPasswordAPI(payload);

      if (response?.data?.success === false) {
        toast.error(response?.data?.message || t.defaultError);
        return;
      }

      toast.success(response?.data?.message || t.successMessage);
      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || t.defaultError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="w-full max-w-[377px] sm:max-w-[503px] min-h-[724px] sm:h-[725px] bg-white dark:bg-[#2E2E2E] rounded-[24px] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.1)] px-[32px] sm:px-[80px] py-[40px] sm:py-[48px] flex flex-col items-center justify-between transition-all duration-300 relative z-10"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="flex flex-col items-center w-full">
        <img
          src={logo}
          alt={t.logoAlt}
          className="w-[187px] h-[209px] object-contain mb-5"
        />

        <div className="flex flex-col items-center w-full gap-y-3 sm:gap-y-4 text-center">
          <h2 className="text-[24px] sm:text-[28px] font-bold leading-[1] tracking-normal text-[#272727] dark:text-white">
            {t.title}
          </h2>

          <p className="text-[16px] sm:text-[18px] font-normal leading-[155%] text-[#A6A6A6]">
            {t.subtitle}
          </p>
        </div>
      </div>

      <Formik
        initialValues={{
          userEmail: email || "",
          newPassword: "",
          confirmPassword: "",
        }}
        validationSchema={getValidationSchema(t)}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting, errors, touched }) => (
          <Form className="w-full flex flex-col items-center mt-2">
            <div className="w-full flex flex-col items-center mt-3">
              <div className="relative w-[297px] md:w-[415px] flex items-center">
                <Field name="userEmail">
                  {({ field }) => (
                    <Input
                      {...field}
                      type="email"
                      placeholder={t.emailPlaceholder}
                      aria-label={t.emailAria}
                      variant="secondary"
                      readOnly={Boolean(email)}
                      disabled={isSubmitting}
                      className={`w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 ${
                        isRtl ? "!pr-12" : "!pl-12"
                      } text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-[#0CBDE2] focus:!bg-white dark:focus:!bg-[#4F4F4F] disabled:opacity-60 read-only:cursor-default`}
                    />
                  )}
                </Field>

                <div
                  className={`absolute ${
                    isRtl ? "right-4" : "left-4"
                  } flex items-center pointer-events-none text-gray-400`}
                >
                  <HugeiconsIcon
                    icon={Mail01Icon}
                    size={22}
                    className="w-[22px] h-[22px]"
                  />
                </div>
              </div>

              {touched.userEmail && errors.userEmail && (
                <div
                  className={`w-[297px] md:w-[415px] ${
                    isRtl ? "text-right" : "text-left"
                  } mt-1 text-xs text-red-500`}
                >
                  {errors.userEmail}
                </div>
              )}
            </div>

            <div className="w-full flex flex-col items-center mt-4">
              <div className="relative w-[297px] md:w-[415px] flex items-center">
                <Field name="newPassword">
                  {({ field }) => (
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder={t.passwordPlaceholder}
                      aria-label={t.passwordAria}
                      variant="secondary"
                      disabled={isSubmitting}
                      className={`w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 ${
                        isRtl ? "!pr-12 !pl-12" : "!pl-12 !pr-12"
                      } text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-[#0CBDE2] focus:!bg-white dark:focus:!bg-[#4F4F4F] disabled:opacity-60`}
                    />
                  )}
                </Field>

                <div
                  className={`absolute ${
                    isRtl ? "right-4" : "left-4"
                  } flex items-center pointer-events-none text-gray-400`}
                >
                  <HugeiconsIcon
                    icon={SquareLockPasswordIcon}
                    size={22}
                    className="w-[22px] h-[22px]"
                  />
                </div>

                <button
                  type="button"
                  aria-label={showPassword ? t.hidePassword : t.showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                  className={`absolute ${
                    isRtl ? "left-4" : "right-4"
                  } text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition cursor-pointer flex items-center justify-center`}
                >
                  <HugeiconsIcon
                    icon={showPassword ? ViewOffSlashIcon : ViewIcon}
                    size={20}
                    className="w-[20px] h-[20px]"
                  />
                </button>
              </div>

              {touched.newPassword && errors.newPassword && (
                <div
                  className={`w-[297px] md:w-[415px] ${
                    isRtl ? "text-right" : "text-left"
                  } mt-1 text-xs text-red-500`}
                >
                  {errors.newPassword}
                </div>
              )}
            </div>

            <div className="w-full flex flex-col items-center mt-4">
              <div className="relative w-[297px] md:w-[415px] flex items-center">
                <Field name="confirmPassword">
                  {({ field }) => (
                    <Input
                      {...field}
                      type={showPassword ? "text" : "password"}
                      placeholder={t.confirmPlaceholder}
                      aria-label={t.confirmAria}
                      variant="secondary"
                      disabled={isSubmitting}
                      className={`w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 ${
                        isRtl ? "!pr-12" : "!pl-12"
                      } text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-[#0CBDE2] focus:!bg-white dark:focus:!bg-[#4F4F4F] disabled:opacity-60`}
                    />
                  )}
                </Field>

                <div
                  className={`absolute ${
                    isRtl ? "right-4" : "left-4"
                  } flex items-center pointer-events-none text-gray-400`}
                >
                  <HugeiconsIcon
                    icon={SquareLockPasswordIcon}
                    size={22}
                    className="w-[22px] h-[22px]"
                  />
                </div>
              </div>

              {touched.confirmPassword && errors.confirmPassword && (
                <div
                  className={`w-[297px] md:w-[415px] ${
                    isRtl ? "text-right" : "text-left"
                  } mt-1 text-xs text-red-500`}
                >
                  {errors.confirmPassword}
                </div>
              )}
            </div>

            <div className="w-[297px] md:w-[415px] mt-6">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-3.5 px-4 bg-[#0CBDE2] text-white font-medium rounded-lg hover:opacity-95 active:scale-[0.99] transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? t.submittingBtn : t.submitBtn}
              </button>
            </div>

            <div className="w-[297px] md:w-[415px] text-center mt-6">
              <button
                type="button"
                onClick={onGoToLogin}
                className="text-[#A6A6A6] hover:underline text-sm font-medium bg-transparent border-none p-0 cursor-pointer"
              >
                {t.backToLogin}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default NewPasswordStep;
