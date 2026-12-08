import React, { useMemo, useState } from "react";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Input } from "@heroui/react";
import { Mail01Icon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import toast from "react-hot-toast";
import logo from "../../../../assets/logo.png";
import { forgetPasswordAPI } from "../../../../api/services/auth/auth";
import { emailStepTranslations } from "../../../../constants/AuthTranslation/emailStepTranslations";

const getValidationSchema = (t) =>
  Yup.object({
    email: Yup.string()
      .trim()
      .email(t.validation.emailInvalid)
      .required(t.validation.emailRequired),
  });

const EmailStep = ({ email, setEmail, onGoToLogin, currentLang = "fa" }) => {
  const [isSent, setIsSent] = useState(false);
  const t = emailStepTranslations[currentLang] || emailStepTranslations.fa;
  const isRtl = currentLang !== "en";

  const baseUrl = useMemo(
    () => `${window.location.origin}/resetpassword`,
    []
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const trimmedEmail = values.email.trim();

      const response = await forgetPasswordAPI({
        email: trimmedEmail,
        baseUrl,
      });

      if (response?.data?.success) {
        setEmail(trimmedEmail);
        setIsSent(true);
        toast.success(response.data.message || t.successSent);
      } else {
        toast.error(response?.data?.message || t.defaultError);
      }
    } catch (err) {
      toast.error(err?.response?.data?.message || t.defaultError);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="w-full max-w-[377px] sm:max-w-[503px] min-h-[560px] sm:h-[600px] bg-white dark:bg-[#2E2E2E] rounded-[24px] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.1)] px-[32px] sm:px-[80px] py-[40px] sm:py-[48px] flex flex-col items-center justify-between transition-all duration-300 relative z-10"
      dir={isRtl ? "rtl" : "ltr"}
    >
      <div className="flex flex-col items-center w-full">
        <img
          src={logo}
          alt={t.logoAlt}
          className="w-[187px] h-[209px] object-contain mb-5"
        />

        <div className="flex flex-col items-center w-full text-center">
          <h2 className="text-[24px] sm:text-[28px] font-bold leading-[1] tracking-normal text-[#272727] dark:text-white mb-4 sm:mb-5">
            {t.title}
          </h2>

          <p className="text-[16px] sm:text-[18px] font-normal leading-[155%] text-[#A6A6A6]">
            {t.subtitle}
          </p>
        </div>
      </div>

      <Formik
        initialValues={{ email: email || "" }}
        validationSchema={getValidationSchema(t)}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ isSubmitting, errors, touched, handleChange, values }) => (
          <Form className="w-full flex flex-col items-center">
            <div className="w-full flex flex-col items-center mt-3 sm:mt-4">
              <div className="relative w-[297px] md:w-[415px] flex items-center">
                <Field name="email">
                  {({ field }) => (
                    <Input
                      {...field}
                      value={values.email}
                      type="email"
                      placeholder={t.emailPlaceholder}
                      aria-label={t.emailAria}
                      variant="secondary"
                      disabled={isSubmitting || isSent}
                      onChange={(event) => {
                        handleChange(event);
                        setEmail(event.target.value);
                      }}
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
                  icon={Mail01Icon}
                  size={22}
                  className="w-[22px] h-[22px]"/>

                </div>
              </div>

              {touched.email && errors.email && (
                <div
                  className={`w-[297px] md:w-[415px] ${
                    isRtl ? "text-right" : "text-left"
                  } mt-1 text-xs text-red-500`}
                >
                  {errors.email}
                </div>
              )}
            </div>

            <div className="w-[297px] md:w-[415px] mt-6">
              <button
                type="submit"
                disabled={isSubmitting || isSent}
                className="w-full py-3.5 px-4 bg-[#0CBDE2] text-white font-medium rounded-lg hover:opacity-95 active:scale-[0.99] transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting
                  ? t.submittingBtn
                  : isSent
                  ? t.submittedBtn
                  : t.submitBtn}
              </button>
            </div>
          </Form>
        )}
      </Formik>

      <div className="text-[14px] text-[#272727] dark:text-gray-300 text-center mt-4">
        {t.hasAccount}{" "}
        <button
          type="button"
          onClick={onGoToLogin}
          className="text-[#0CBDE2] font-bold hover:underline cursor-pointer bg-transparent border-none p-0 inline"
        >
          {t.loginLink}
        </button>
      </div>
    </div>
  );
};

export default EmailStep;
