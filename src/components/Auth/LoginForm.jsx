import { useMemo, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { Formik, Form, Field } from "formik";
import * as Yup from "yup";
import { Input } from "@heroui/react";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  UserIcon,
  SquareLockPasswordIcon,
} from "@hugeicons/core-free-icons";

import logo from "../../assets/logo.png";
import { useLanguage } from "../../context/LanguageContext";
import { LoginTranslations } from "../../constants/AuthTranslation/LoginTranslation";
import { loginAPI } from "../../api/services/auth/auth";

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

export const LoginForm = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { language = "fa" } = useLanguage();
  const t = LoginTranslations[language] ?? LoginTranslations.fa;
  const isRtl = language === "fa" || language === "ar";

  useEffect(() => {
    if (location.state?.registrationSuccess) {
      toast.success(t.registrationSuccess || "ثبت‌نام با موفقیت انجام شد؛ لطفاً وارد حساب خود شوید.");
      navigate(location.pathname, { replace: true, state: null });
    }
  }, [location, navigate, t]);

  const validationSchema = useMemo(
    () =>
      Yup.object({
        phoneOrGmail: Yup.string()
          .trim()
          .required(t.identifierRequired),
        password: Yup.string().required(t.passwordRequired),
      }),
    [t]
  );

  const handleSubmit = async (values, { setSubmitting }) => {
    try {
      const payload = {
        phoneOrGmail: values.phoneOrGmail.trim(),
        password: values.password.trim(),
        rememberMe: values.rememberMe,
      };

      const res = await loginAPI(payload);
      const resData = res?.data ?? res;

      if (resData?.success && resData?.token) {
        localStorage.setItem("token", resData.token);
        sessionStorage.removeItem("token");

        window.dispatchEvent(new Event("auth-changed"));

        toast.success(resData?.message || t.loginSuccess);
        navigate("/panel/dashboard");
      } else {
        toast.error(resData?.message || t.defaultError);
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
      <div className="flex flex-col items-center">
        <img
          src={logo}
          alt={t.logoAlt}
          className="w-[187px] h-[209px] object-contain mb-5"
        />

        <div className="flex flex-col items-center w-full gap-y-3 sm:gap-y-4 text-center">
          <h2 className="text-[24px] sm:text-[28px] font-bold leading-[1] tracking-normal text-[#272727] dark:text-white">
            {t.title}
          </h2>

          <p className="text-[20px] sm:text-[18px] font-normal leading-[155%] text-[#A6A6A6]">
            {t.subtitle}
          </p>
        </div>
      </div>

      <Formik
        initialValues={{
          phoneOrGmail: "",
          password: "",
          rememberMe: false,
        }}
        validateOnChange={false}
        validateOnBlur={false}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ isSubmitting, errors, submitCount, values, setFieldValue }) => (
          <Form className="w-full flex flex-col items-center">
            <div className="w-full flex flex-col items-center mt-6">
              <div className="relative w-[297px] md:w-[415px] flex items-center">
                <Field name="phoneOrGmail">
                  {({ field }) => (
                    <Input
                      {...field}
                      type="text"
                      placeholder={t.identifierPlaceholder}
                      aria-label={t.identifierPlaceholder}
                      variant="secondary"
                      className="w-full h-[53px] min-h-[53px] box-border !bg-[#F4F4F4] dark:!bg-[#4F4F4F] !border !border-transparent !rounded-[12px] !px-5 !pr-12 text-sm !text-gray-800 dark:!text-white placeholder:!text-gray-400 !shadow-none !outline-none transition-all duration-200 focus:!border-blue-500 focus:!bg-white dark:focus:!bg-[#4F4F4F]"
                    />
                  )}
                </Field>

                <div className="absolute right-4 flex items-center pointer-events-none text-gray-400">
                  <HugeiconsIcon icon={UserIcon} size={22} className="w-[25px] h-[25px]" />
                </div>
              </div>

              {submitCount > 0 && errors.phoneOrGmail && (
                <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                  {errors.phoneOrGmail}
                </div>
              )}
            </div>

            <div className="w-full flex flex-col items-center mt-6">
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
                    className="w-[25px] h-[25px]"
                  />
                </div>
              </div>

              {submitCount > 0 && errors.password && (
                <div className="w-[297px] md:w-[415px] text-right mt-1 text-xs text-red-500">
                  {errors.password}
                </div>
              )}
            </div>

            <div className="w-[297px] md:w-[415px] flex items-center justify-between text-sm mt-4">
              <label className="flex items-center gap-2 cursor-pointer select-none">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={values.rememberMe}
                  onChange={(e) =>
                    setFieldValue("rememberMe", e.target.checked)
                  }
                  className="w-4 h-4 rounded border border-sky-300 bg-sky-100/60 accent-[#0986A0] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
                />

                <span className="text-gray-600 dark:text-gray-300 font-normal">
                  {t.rememberMe}
                </span>
              </label>

              <button
                type="button"
                onClick={() => navigate("/forgot-password")}
                className="text-[#A6A6A6] hover:underline font-medium bg-transparent border-none p-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
              >
                {t.forgotPassword}
              </button>
            </div>

            <div className="w-[297px] md:w-[415px] mt-7">
              <Button type="submit" disabled={isSubmitting}>
                {isSubmitting ? t.submitting : t.submit}
              </Button>
            </div>
          </Form>
        )}
      </Formik>

      <div className="text-[16px] text-gray-500 text-center mt-7">
        {t.noAccount}{" "}
        <button
          type="button"
          onClick={() => navigate("/register")}
          className="text-[#0CBDE2] font-bold hover:underline cursor-pointer bg-transparent border-none p-0 inline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2]"
        >
          {t.register}
        </button>
      </div>
    </div>
  );
};

export default LoginForm;
