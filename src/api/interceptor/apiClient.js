import axios from "axios";

export const BASE_URL = "http://87.107.2.216:3001";
export const apiClient = axios.create({
  baseURL: BASE_URL,
});

/* =========================================
   1. Request Interceptor
   ========================================= */
apiClient.interceptors.request.use(
  (config) => {
    // خواندن توکن از کلیدهای احتمالی
    let token =
      localStorage.getItem("token") ||
      localStorage.getItem("accessToken") ||
      localStorage.getItem("userToken") ||
      sessionStorage.getItem("token");

    if (token) {
      // اگر توکن با گیومه یا به صورت آبجکت ذخیره شده بود
      try {
        const parsed = JSON.parse(token);
        if (typeof parsed === "string") {
          token = parsed;
        } else if (parsed && parsed.token) {
          token = parsed.token;
        }
      } catch (e) {
        // توکن رشته ساده است، نیازی به کار خاصی نیست
      }

      // تنظیم هدر به صورت استاندارد
      config.headers = config.headers || {};
      config.headers.Authorization = token.startsWith("Bearer ")
        ? token
        : `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

/* =========================================
   2. Response Interceptor
   ========================================= */
apiClient.interceptors.response.use(
  (response) => {
    // بازگرداندن ریسپانس کامل تا هم response.data و هم خود response در دسترس باشند
    return response;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;
