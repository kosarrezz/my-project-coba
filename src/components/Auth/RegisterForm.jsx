import { useRef, useEffect, useState, useMemo, Fragment } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Input } from "@heroui/react";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Mail01Icon,
  SquareLockPasswordIcon,
  CallIcon,
} from "@hugeicons/core-free-icons";

import logo from "../../assets/logo.png";
import { useLanguage } from "../../context/LanguageContext";
import { RegisterTranslations } from "../../constants/AuthTranslation/RegisterTranslation";
import {
  sendVerifyMessageAPI,
  verifyMessageAPI,
  registerAPI,
} from "../../api/services/auth/auth";

const Button = ({
  children,
  type = "button",
  disabled = false,
  ...props
}) => {
  return (
    <button
      type={type}
      disabled={disabled}
      className="w-full py-3.5 px-4 bg-gradient-to-r bg-[#0CBDE2] text-white dark:bg-[#07687C] font-medium rounded-lg hover:opacity-95 active:scale-[0.99] transition-all duration-200 shadow-md cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
      {...props}
    >
      {children}
    </button>
  );
};

export const RegisterForm = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const { language = "fa" } = useLanguage();
  const t = RegisterTranslations[language] ?? RegisterTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  const currentStepParam = searchParams.get("step");
  const step =
    currentStepParam === "profile" ? 3 : currentStepParam === "otp" ? 2 : 1;

  const [timeLeft, setTimeLeft] = useState(120);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (step !== 2 || timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [step, timeLeft]);

  const step1Schema = useMemo(
    () =>
      Yup.object({
        gmail: Yup.string()
          .trim()
          .email(t.emailInvalid)
          .required(t.emailRequired),
      }),
    [t]
  );

  const step3Schema = useMemo(
    () =>
      Yup.object({
        phoneNumber: Yup.string()
          .trim()
          .required(t.phoneRequired),
        password: Yup.string()
          .min(6, t.passwordMin)
          .required(t.passwordRequired),
        confirmPassword: Yup.string()
          .oneOf([Yup.ref("password"), null], t.confirmPasswordMismatch)
          .required(t.confirmPasswordRequired),
      }),
    [t]
  );

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleOtpChange = (index, value, setFieldValue, otpValues) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const newOtp = [...otpValues];
    newOtp[index] = digit;
    setFieldValue("otp", newOtp);

    if (digit && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (index, e, otpValues) => {
    if (e.key === "Backspace" && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      if (step === 1) {
        const res = await sendVerifyMessageAPI({
          gmail: values.gmail.trim(),
        });
        const resData = res?.data ?? res;

        if (resData?.success) {
          toast.success(resData?.message || t.submitStep1);
          setSearchParams({ step: "otp" });
          setTimeLeft(120);
        } else {
          toast.error(resData?.message || t.defaultError);
        }
      } else if (step === 2) {
        const fullCode = values.otp.join("");
        if (fullCode.length < 6) {
          toast.error(t.otpIncomplete);
          setSubmitting(false);
          return;
        }

        const res = await verifyMessageAPI({
          gmail: values.gmail.trim(),
          verifyCode: fullCode,
        });
        const resData = res?.data ?? res;

        if (resData?.success) {
          toast.success(resData?.message || t.submitStep2);
          setSearchParams({ step: "profile" });
        } else {
          toast.error(resData?.message || t.defaultError);
        }
      } else if (step === 3) {
        const payload = {
          password: values.password.trim(),
          gmail: values.gmail.trim(),
          phoneNumber: values.phoneNumber.trim(),
        };

        const res = await registerAPI(payload);
        const resData = res?.data ?? res;

        if (resData?.success) {
          navigate("/login", {
            state: {
              registrationSuccess: true,
            },
          });
        } else {
          toast.error(resData?.message || t.defaultError);
        }
      }
    } catch (err) {
      toast.error(
        err?.response?.data?.message ||
          err?.message ||
          t.defaultError
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      className="w-full max-w-[377px] sm:max-w-[503px] h-fit bg-white dark:bg-[#2E2E2E] rounded-[24px] shadow-[0_50px_100px_-15px_rgba(0,0,0,0.1)] px-[32px] sm:px-[80px] py-[40px] sm:py-[48px] flex flex-col items-center transition-all duration-300 relative z-10"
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

          <p className="text-[18px] sm:text-[18px] font-normal leading-[155%] text-[#A6A6A6]">
            {step === 2
              ? t.subtitleStep2
              : step === 3
                ? t.subtitleStep3
                : t.subtitleStep1}
          </p>
        </div>
      </div>

      <Formik
        initialValues={{
          gmail: "",
          phoneNumber: "",
          otp: ["", "", "", "", "", ""],
          password: "",
          confirmPassword: "",
        }}
        validateOnChange={false}
        validateOnBlur={false}
        validationSchema={
          step === 1 ? step1Schema : step === 3 ? step3Schema : Yup.object()
        }
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, submitCount, values, setFieldValue }) => (
          <Form className="w-full flex flex-col items-center">
            {step === 1 && (
              <div className="w-full flex flex-col items-center mt-6">
                <div className="relative w-[297px] md:w-[415px] flex items-center">
                  <Field name="gmail">
                    {({ field }) => (
                      <Input
                        {...field}
                        type="email"
                        placeholder={t.emailPlaceholder}
                        aria-label={t.emailPlaceholder}
                        variant="secondary"
                        className="w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 !pr-12 text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-blue-500 focus:!bg-white dark:focus:!bg-[#4F4F4F]"
                      />
                    )}
                  </Field>

                  <div className="absolute right-4 flex items-center pointer-events-none text-gray-400">
                    <HugeiconsIcon icon={Mail01Icon} size={22} className="w-[24px] h-[24px]" />
                  </div>
                </div>

                {submitCount > 0 && errors.gmail && (
                  <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                    {errors.gmail}
                  </div>
                )}
              </div>
            )}

            {step === 2 && (
              <div className="w-full flex flex-col items-center mt-6" dir="ltr">
                <div className="flex items-center justify-center gap-2 sm:gap-3 w-[297px] md:w-[415px]">
                  {[0, 1, 2, 3, 4, 5].map((index) => (
                    <Fragment key={index}>
                      {index === 3 && (
                        <span className="text-gray-400 font-bold text-lg select-none">
                          -
                        </span>
                      )}

                      <input
                        ref={(el) => (inputRefs.current[index] = el)}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={values.otp[index]}
                        onChange={(e) =>
                          handleOtpChange(
                            index,
                            e.target.value,
                            setFieldValue,
                            values.otp
                          )
                        }
                        onKeyDown={(e) =>
                          handleOtpKeyDown(index, e, values.otp)
                        }
                        className="w-10 h-12 sm:w-12 sm:h-14 text-center text-xl font-bold bg-[#F4F4F4] dark:bg-[#4F4F4F] border border-gray-200 dark:border-transparent rounded-[12px] focus:outline-none focus:border-[#0CBDE2] text-gray-800 dark:text-white transition-all shadow-none"
                      />
                    </Fragment>
                  ))}
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="w-full flex flex-col items-center gap-y-4 mt-6">
                <div className="w-full flex flex-col items-center">
                  <div className="relative w-[297px] md:w-[415px] flex items-center">
                    <Field name="phoneNumber">
                      {({ field }) => (
                        <Input
                          {...field}
                          type="tel"
                          placeholder={t.phonePlaceholder}
                          aria-label={t.phonePlaceholder}
                          variant="secondary"
                          className="w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 !pr-12 text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-blue-500 focus:!bg-white dark:focus:!bg-[#4F4F4F]"
                        />
                      )}
                    </Field>

                    <div className="absolute right-4 flex items-center pointer-events-none text-gray-400">
                      <HugeiconsIcon icon={CallIcon} size={22} className="w-[24px] h-[24px]" />
                    </div>
                  </div>

                  {submitCount > 0 && errors.phoneNumber && (
                    <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                      {errors.phoneNumber}
                    </div>
                  )}
                </div>

                <div className="w-full flex flex-col items-center">
                  <div className="relative w-[297px] md:w-[415px] flex items-center">
                    <Field name="password">
                      {({ field }) => (
                        <Input
                          {...field}
                          type="password"
                          placeholder={t.passwordPlaceholder}
                          aria-label={t.passwordPlaceholder}
                          variant="secondary"
                          className="w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 !pr-12 text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-blue-500 focus:!bg-white dark:focus:!bg-[#4F4F4F]"
                        />
                      )}
                    </Field>

                    <div className="absolute right-4 flex items-center pointer-events-none text-gray-400">
                      <HugeiconsIcon
                        icon={SquareLockPasswordIcon}
                        size={22}
                        className="w-[24px] h-[24px]"
                      />
                    </div>
                  </div>

                  {submitCount > 0 && errors.password && (
                    <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                      {errors.password}
                    </div>
                  )}
                </div>

                <div className="w-full flex flex-col items-center">
                  <div className="relative w-[297px] md:w-[415px] flex items-center">
                    <Field name="confirmPassword">
                      {({ field }) => (
                        <Input
                          {...field}
                          type="password"
                          placeholder={t.confirmPasswordPlaceholder}
                          aria-label={t.confirmPasswordPlaceholder}
                          variant="secondary"
                          className="w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 !pr-12 text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-blue-500 focus:!bg-white dark:focus:!bg-[#4F4F4F]"
                        />
                      )}
                    </Field>

                    <div className="absolute right-4 flex items-center pointer-events-none text-gray-400">
                      <HugeiconsIcon
                        icon={SquareLockPasswordIcon}
                        size={22}
                        className="w-[25px] h-[25px]"
                      />
                    </div>
                  </div>

                  {submitCount > 0 && errors.confirmPassword && (
                    <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                      {errors.confirmPassword}
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="w-[297px] md:w-[415px] mt-6">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting
                  ? t.submitting
                  : step === 1
                    ? t.submitStep1
                    : step === 2
                      ? t.submitStep2
                      : t.submitStep3}
              </Button>
            </div>
          </Form>
        )}
      </Formik>

      {step === 2 ? (
        <div className="text-[14px] text-gray-500 dark:text-gray-400 mt-6 font-mono dir-ltr select-none">
          {formatTime(timeLeft)}
        </div>
      ) : (
        <div className="text-[16px] text-gray-500 text-center mt-6">
          {t.hasAccount}{" "}
          <button
            type="button"
            onClick={() => navigate("/login")}
            className="text-[#0CBDE2] font-bold hover:underline cursor-pointer bg-transparent border-none p-0 inline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
          >
            {t.loginLink}
          </button>
        </div>
      )}
    </div>
  );
};

export default RegisterForm;
