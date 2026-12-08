import { useEffect, useState, useRef } from "react";
import { useLocation, useNavigate, useParams, useSearchParams } from "react-router-dom";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  ArrowRight01Icon,
  CreditCardIcon,
  SecurityCheckIcon,
  CheckmarkCircle02Icon,
  Loading03Icon,
} from "@hugeicons/core-free-icons";
import { getPaymentStepOne, getPaymentStepTwo } from "../../api/services/Payment/Payment";

const Payment = () => {
  const navigate = useNavigate();
  const { reserveId } = useParams();
  const { state } = useLocation();
  const [searchParams] = useSearchParams();

  const reserve = state?.reserve;
  const [loading, setLoading] = useState(false);
  const paymentProcessed = useRef(false);

  useEffect(() => {
    const authority = searchParams.get("Authority");
    const status = searchParams.get("Status");

    if (!authority || !status || paymentProcessed.current) return;

    if (status !== "OK") {
      paymentProcessed.current = true;
      toast.error("پرداخت ناموفق بود یا لغو شد.");
      navigate("/panel/my-reserve", { replace: true });
      return;
    }

    if (!reserveId) return;

    const verifyStepTwo = async () => {
      paymentProcessed.current = true;
      try {
        setLoading(true);
        const res = await getPaymentStepTwo(reserveId, authority);
        if (res?.success) {
          toast.success(res?.message || "پرداخت با موفقیت انجام شد.");
          navigate("/panel/my-courses", { replace: true });
        } else {
          toast.error(res?.message || "خطا در تایید پرداخت.");
          navigate("/panel/my-reserve", { replace: true });
        }
      } catch (error) {
        toast.error(
          error?.response?.data?.message || "خطای سرور در تایید پرداخت."
        );
        navigate("/panel/my-reserve", { replace: true });
      } finally {
        setLoading(false);
      }
    };

    verifyStepTwo();
  }, [searchParams, reserveId, navigate]);

  const handlePayment = async () => {
    if (!reserveId || loading) return;

    try {
      setLoading(true);
      const res = await getPaymentStepOne(reserveId);
      
      const isSuccess = res?.success;
      const paymentLink = res?.link;

      if (!isSuccess || !paymentLink) {
        toast.error(res?.message || "لینک پرداخت دریافت نشد.");
        return;
      }

      toast.success(res?.message || "در حال انتقال به درگاه پرداخت...");
      window.location.href = paymentLink;
    } catch (error) {
      toast.error(
        error?.response?.data?.message || "خطا در برقراری ارتباط با درگاه پرداخت."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-gray-50 p-4 transition-colors dark:bg-[#1a1a1a] md:p-6">
      <div className="mx-auto max-w-4xl">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="mb-6 inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] dark:text-gray-300 dark:hover:bg-[#232323]"
        >
          <HugeiconsIcon icon={ArrowRight01Icon} size={18} />
          بازگشت
        </button>

        <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
          <section className="rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#333] dark:bg-[#232323] md:p-6">
            <h1 className="mb-6 text-lg font-bold text-gray-800 dark:text-gray-100">
              پرداخت دوره
            </h1>

            <div className="flex flex-col gap-4 sm:flex-row">
              <img
                src={reserve?.image || "/default-course.png"}
                alt={reserve?.courseName || "دوره"}
                onError={(event) => {
                  event.currentTarget.onerror = null;
                  event.currentTarget.src = "/default-course.png";
                }}
                className="h-40 w-full rounded-2xl object-cover sm:h-28 sm:w-40"
              />

              <div className="space-y-3">
                <h2 className="text-base font-bold text-gray-800 dark:text-gray-100">
                  {reserve?.courseName || "دوره انتخاب‌شده"}
                </h2>

                {reserve?.teacher && (
                  <p className="text-sm text-gray-500 dark:text-gray-400">
                    مدرس: {reserve.teacher}
                  </p>
                )}

                <div className="flex items-center gap-2 text-sm text-emerald-600 dark:text-emerald-400">
                  <HugeiconsIcon icon={CheckmarkCircle02Icon} size={18} />
                  <span>رزرو شما تأیید شده است</span>
                </div>
              </div>
            </div>

            <div className="mt-6 rounded-2xl bg-gray-50 p-4 dark:bg-[#2d2d2d]">
              <p className="text-xs leading-6 text-gray-600 dark:text-gray-300">
                با کلیک روی دکمه پرداخت، به درگاه امن بانکی منتقل می‌شوید. اطلاعات کارت بانکی در سایت شما دریافت نمی‌شود.
              </p>
            </div>
          </section>

          <aside className="h-fit rounded-3xl border border-gray-200 bg-white p-5 shadow-sm dark:border-[#333] dark:bg-[#232323]">
            <div className="mb-5 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-100">
              <HugeiconsIcon
                icon={SecurityCheckIcon}
                size={20}
                className="text-emerald-500"
              />
              پرداخت امن
            </div>

            <p className="mb-5 text-xs leading-6 text-gray-500 dark:text-gray-400">
              پرداخت از طریق درگاه بانکی انجام می‌شود.
            </p>

            <button
              type="button"
              onClick={handlePayment}
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#0CBDE2] px-4 py-3 text-sm font-bold text-white transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0CBDE2] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {loading ? (
                <>
                  <HugeiconsIcon
                    icon={Loading03Icon}
                    size={18}
                    className="animate-spin"
                  />
                  در حال انتقال...
                </>
              ) : (
                <>
                  <HugeiconsIcon icon={CreditCardIcon} size={18} />
                  پرداخت آنلاین
                </>
              )}
            </button>
          </aside>
        </div>
      </div>
    </main>
  );
};

export default Payment;
