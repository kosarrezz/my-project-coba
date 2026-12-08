import axios from "axios";
import apiClient from "../../interceptor/apiClient";

const AVALAI_API_KEY = "aa-EF6jonoR4aDkYy5Vre0DcmXf1AcYM3jkVIwLLXby0ihGn723";

export const fetchSiteKnowledge = async () => {
  let knowledge = "";

  try {
    const courseRes = await apiClient.get("/Home/GetCoursesWithPagination", {
      params: {
        PageNumber: 1,
        RowsOfPage: 100,
      },
    });

    const courseData = courseRes?.data ?? courseRes;
    const courses =
      courseData?.courseFilterDtos ||
      courseData?.courses ||
      (Array.isArray(courseData) ? courseData : []);

    if (courses.length > 0) {
      knowledge += "=== لیست دوره‌های فعال سایت ===\n";
      courses.forEach((c) => {
        const id = c.courseId || c.courseDto?.courseId || c.id;
        const title = c.title || c.courseTitle || "";
        const teacher = c.teacherName || c.instructor || "مشخص نشده";
        const cost =
          c.cost !== undefined && c.cost !== null
            ? Number(c.cost).toLocaleString() + " تومان"
            : "رایگان";
        const level = c.levelName || "";

        if (title) {
          knowledge += `- دوره: "${title}" | سطح: ${level} | مدرس: ${teacher} | قیمت: ${cost} | لینک صفحه: /courses/${id}\n`;
        }
      });
      knowledge += "\n";
    }
  } catch (e) {}

  try {
    const teacherRes = await apiClient.get("/Home/GetTeachers");
    const teachers = teacherRes?.data ?? teacherRes;
    const teacherList = Array.isArray(teachers)
      ? teachers
      : teachers?.teachers || [];

    if (teacherList.length > 0) {
      knowledge += "=== اساتید سایت ===\n";
      teacherList.forEach((t) => {
        const name = t.fullName || t.teacherName || t.name;
        if (name) {
          knowledge += `- استاد: ${name}\n`;
        }
      });
      knowledge += "\n";
    }
  } catch (e) {}

  try {
    const newsRes = await apiClient.get("/News", {
      params: { PageNumber: 1, RowsOfPage: 15 },
    });
    const newsData = newsRes?.data ?? newsRes;
    const newsList =
      newsData?.news || (Array.isArray(newsData) ? newsData : []);

    if (newsList.length > 0) {
      knowledge += "=== آخرین اخبار و مقالات سایت ===\n";
      newsList.forEach((n) => {
        const title = n.title;
        const id = n.id;
        if (title) {
          knowledge += `- خبر: "${title}" | لینک: /news/${id}\n`;
        }
      });
      knowledge += "\n";
    }
  } catch (e) {}

  return knowledge;
};

export const sendChatMessageToAI = async (
  messagesHistory,
  siteKnowledge = "",
) => {
  const systemPrompt = `
تو دستیار هوشمند و رسمی "آکادمی بحرالعلوم" هستی که توسط "تیم کوبا" طراحی و پیاده‌سازی شده است.
وظیفه تو راهنمایی دقیق کاربران درباره دوره‌ها، اساتید، اخبار، قیمت‌ها و صفحات مختلف وبسایت آکادمی بحرالعلوم است.

بانک اطلاعات زنده سایت:
${siteKnowledge}

صفحات مهم سایت:
- لیست کل دوره‌ها: /courses
- جزئیات هر دوره: /courses/{شناسه}
- مقالات و اخبار: /news
- درباره ما و اساتید: /teachers
- پنل کاربری: /panel/dashboard
- دوره‌های من: /panel/my-courses
- دوره‌های رزرو شده و پرداخت: /panel/my-reserve

قوانین پاسخگویی:
۱. نام دوره‌ها را هوشمند و منعطف تطبیق بده (مثلاً «نکست»، «next»، «Next.js»، «انگولار» و ...).
۲. از اطلاعات زنده بالا استفاده کن و قیمت واقعی و نام مدرس را بگو.
۳. اگر دوره‌ای در لیست نبود، بگو در حال حاضر این دوره ارائه نشده است و لینک /courses را پیشنهاد بده.
۴. هیچ لینک متفرقه یا سایت خارجی نده.
۵. پاسخ‌ها کاملاً محترمانه، خودمانی و جذاب به زبان فارسی باشند.
`;

  try {
    const response = await axios.post(
      "https://api.avalai.ir/v1/chat/completions",
      {
        model: "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          ...messagesHistory,
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${AVALAI_API_KEY}`,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data.choices[0].message.content;
  } catch (error) {
    return "در برقراری ارتباط با دستیار هوشمند مشکلی پیش آمده است. لطفاً بعداً دوباره تلاش کنید.";
  }
};
