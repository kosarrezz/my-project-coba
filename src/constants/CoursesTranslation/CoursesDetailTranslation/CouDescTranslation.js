export const CouDescTranslation = {
  fa: {
    descriptionTab: "توضیحات و اهداف دوره",
    curriculumTab: "سرفصل‌ها و جلسات",
    aboutCourse: "درباره این دوره",
    prerequisites: "پیش‌نیازهای ورود به دوره",
    free: "رایگان",
    episodeFree: (title) => `پخش جلسه رایگان: ${title}`,
    chapterToggle: (title, isOpen) =>
      `${isOpen ? "بستن" : "باز کردن"} سرفصل: ${title}`,
    defaultDescription:
      "جاوا اسکریپت زبان برنامه‌نویسی وب است که به شما امکان می‌دهد صفحات وب تعاملی، مدرن و پویا ایجاد کنید. در این دوره آموزشی که به صورت گام‌به‌گام و پروژه محور آماده شده است، از مفاهیم پایه‌ای سینتکس، متغیرها و توابع شروع کرده و تا مفاهیم پیشرفته‌ای مثل Async/Await، رویدادها، DOM Manipulation و کار با APIهای واقعی پیش خواهیم رفت. هدف این دوره آماده‌سازی شما برای ورود حرفه‌ای به بازار کار برنامه‌نویسی فرانت‌اند است.",
    defaultPrerequisites: [
      "آشنایی مقدماتی با مفاهیم وب (HTML5 و CSS3)",
      "اشتیاق به یادگیری، تمرین مداوم و حل مسئله",
      "سیستم کامپیوتر یا لپ‌تاپ معمولی جهت کدنویسی",
    ],
    curriculum: [
      {
        id: 1,
        title: "فصل اول: مقدمه، نصب ابزارها و مفاهیم اولیه زبان",
        totalDuration: "۲ ساعت و ۱۵ دقیقه",
        episodes: [
          {
            id: 101,
            title: "معرفی دوره و شیوه یادگیری",
            duration: "۱۵:۰۰",
            isFree: true,
          },
          {
            id: 102,
            title: "نصب ابزارهای موردنیاز (VS Code، مرورگرها)",
            duration: "۲۰:۳۰",
            isFree: true,
          },
          {
            id: 103,
            title: "اولین برنامه و درک ساختار فایل JS",
            duration: "۲۵:۱۰",
            isFree: false,
          },
        ],
      },
      {
        id: 2,
        title: "فصل دوم: عملگرها، متغیرها و ساختارهای کنترلی",
        totalDuration: "۴ ساعت",
        episodes: [
          {
            id: 201,
            title: "متغیرها: var, let, const و تفاوت‌های کلیدی",
            duration: "۳۰:۰۰",
            isFree: false,
          },
          {
            id: 202,
            title: "انواع داده در جاوا اسکریپت (Primitive vs Reference)",
            duration: "۴۰:۱۵",
            isFree: false,
          },
          {
            id: 203,
            title: "ساختارهای شرطی (if/else و switch case)",
            duration: "۳۵:۰۰",
            isFree: false,
          },
        ],
      },
      {
        id: 3,
        title: "فصل سوم: توابع و ساختار داده‌های کاربردی",
        totalDuration: "۵ ساعت و ۴۰ دقیقه",
        episodes: [
          {
            id: 301,
            title: "توابع معمولی و Arrow Functions",
            duration: "۴۵:۰۰",
            isFree: false,
          },
          {
            id: 302,
            title: "کار با آرایه‌ها و متدهای پرکاربرد (Map, Filter, Reduce)",
            duration: "۵۰:۲۰",
            isFree: false,
          },
          {
            id: 303,
            title: "آبجکت‌ها و Destructuring",
            duration: "۴۰:۰۰",
            isFree: false,
          },
        ],
      },
    ],
  },
  en: {
    descriptionTab: "Course Description & Goals",
    curriculumTab: "Curriculum & Lessons",
    aboutCourse: "About This Course",
    prerequisites: "Prerequisites",
    free: "Free",
    episodeFree: (title) => `Play free lesson: ${title}`,
    chapterToggle: (title, isOpen) =>
      `${isOpen ? "Collapse" : "Expand"} chapter: ${title}`,
    defaultDescription:
      "JavaScript is the core programming language of the web that lets you build interactive, modern, and dynamic web applications. In this project-based course, we start from basic syntax, variables, and functions, advancing all the way through Async/Await, events, DOM Manipulation, and real-world API consumption. This course is tailored to prepare you directly for the front-end job market.",
    defaultPrerequisites: [
      "Basic understanding of web essentials (HTML5 & CSS3)",
      "Passion for learning, constant practice, and problem solving",
      "A personal computer or laptop for coding",
    ],
    curriculum: [
      {
        id: 1,
        title: "Chapter 1: Intro, Tooling & Core Syntax Concepts",
        totalDuration: "2h 15m",
        episodes: [
          {
            id: 101,
            title: "Course Overview & Learning Strategy",
            duration: "15:00",
            isFree: true,
          },
          {
            id: 102,
            title: "Setting Up Tools (VS Code, Browsers)",
            duration: "20:30",
            isFree: true,
          },
          {
            id: 103,
            title: "First JS Program & Execution Context",
            duration: "25:10",
            isFree: false,
          },
        ],
      },
      {
        id: 2,
        title: "Chapter 2: Operators, Variables & Control Flow",
        totalDuration: "4h 00m",
        episodes: [
          {
            id: 201,
            title: "Variables: var, let, const & Scoping",
            duration: "30:00",
            isFree: false,
          },
          {
            id: 202,
            title: "Data Types (Primitive vs Reference)",
            duration: "40:15",
            isFree: false,
          },
          {
            id: 203,
            title: "Conditional Structures (if/else & switch)",
            duration: "35:00",
            isFree: false,
          },
        ],
      },
      {
        id: 3,
        title: "Chapter 3: Functions & Modern Data Structures",
        totalDuration: "5h 40m",
        episodes: [
          {
            id: 301,
            title: "Regular Functions vs Arrow Functions",
            duration: "45:00",
            isFree: false,
          },
          {
            id: 302,
            title: "Arrays & Iteration (Map, Filter, Reduce)",
            duration: "50:20",
            isFree: false,
          },
          {
            id: 303,
            title: "Objects & Modern Destructuring",
            duration: "40:00",
            isFree: false,
          },
        ],
      },
    ],
  },
  ar: {
    descriptionTab: "وصف الدورة وأهدافها",
    curriculumTab: "المحتوى والدروس",
    aboutCourse: "عن هذه الدورة",
    prerequisites: "المتطلبات السابقة",
    free: "مجاني",
    episodeFree: (title) => `تشغيل الدرس المجاني: ${title}`,
    chapterToggle: (title, isOpen) =>
      `${isOpen ? "إغلاق" : "فتح"} الفصل: ${title}`,
    defaultDescription:
      "جافاسكريبت هي لغة البرمجة الأساسية للويب التي تتيح لك بناء صفحات تفاعلية وديناميكية وحديثة. في هذه الدورة التعليمية المبنية على المشاريع العملية، سنبدأ من المفاهيم الأساسية للمتغيرات الدوال، وصولاً إلى المفاهيم المتقدمة مثل Async/Await والتلاعب بـ DOM والتعامل مع واجهات برمجة التطبيقات الفعلية (APIs). الهدف هو تأهيلك لسوق العمل في تطوير الواجهات الأمامية.",
    defaultPrerequisites: [
      "معرفة أولية بمفاهيم الويب الأساسية (HTML5 و CSS3)",
      "شغف التعلم والممارسة المستمرة وحل المشكلات",
      "جهاز حاسوب أو لابتوب متاح لكتابة الشيفرات البرمجية",
    ],
    curriculum: [
      {
        id: 1,
        title: "الفصل الأول: المقدمة وتثبيت الأدوات والمفاهيم الأولية",
        totalDuration: "ساعتان و ١٥ دقيقة",
        episodes: [
          {
            id: 101,
            title: "التعريف بالدورة وأسلوب التعلم",
            duration: "١٥:٠٠",
            isFree: true,
          },
          {
            id: 102,
            title: "تثبيت الأدوات (VS Code والمتصفحات)",
            duration: "٢٠:٣٠",
            isFree: true,
          },
          {
            id: 103,
            title: "البرنامج الأول وفهم هيكل ملفات JS",
            duration: "٢٥:١٠",
            isFree: false,
          },
        ],
      },
      {
        id: 2,
        title: "الفصل الثاني: المعاملات والمتغيرات وبُنى التحكم",
        totalDuration: "٤ ساعات",
        episodes: [
          {
            id: 201,
            title: "المتغيرات: var و let و const والفروقات الجوهرية",
            duration: "٣٠:٠٠",
            isFree: false,
          },
          {
            id: 202,
            title: "أنواع البيانات في جافاسكريبت (الأولية مقابل المرجعية)",
            duration: "٤٠:١٥",
            isFree: false,
          },
          {
            id: 203,
            title: "الجمل الشرطية (if/else و switch case)",
            duration: "٣٥:٠٠",
            isFree: false,
          },
        ],
      },
      {
        id: 3,
        title: "الفصل الثالث: الدوال وهياكل البيانات العملية",
        totalDuration: "٥ ساعات و ٤٠ دقيقة",
        episodes: [
          {
            id: 301,
            title: "الدوال التقليدية والدوال السهمية (Arrow Functions)",
            duration: "٤٥:٠٠",
            isFree: false,
          },
          {
            id: 302,
            title: "المصفوفات والتوابع الشائعة (Map, Filter, Reduce)",
            duration: "٥٠:٢٠",
            isFree: false,
          },
          {
            id: 303,
            title: "الكائنات (Objects) والتفكيك (Destructuring)",
            duration: "٤٠:٠٠",
            isFree: false,
          },
        ],
      },
    ],
  },
};