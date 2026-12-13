export const defaultVoiceCommands = [
  { id: "dark", phrase: "دارک مود ", action: "dark" },
  { id: "light", phrase: "لایت مود ", action: "light" },
  { id: "home", phrase: "خانه", action: "navigate:/" },
  { id: "courses", phrase: "دوره ها", action: "navigate:/courses" },
  { id: "teachers", phrase: "اساتید", action: "navigate:/teachers" },
  { id: "news", phrase: "اخبار", action: "navigate:/news" },
  { id: "contact", phrase: "ارتباط با ما", action: "navigate:/contact" },
  { id: "quiz", phrase: "تست تعیین سطح", action: "navigate:/quiz" },
  { id: "panel", phrase: "پنل من", action: "navigate:/panel/dashboard" },
];

export const getStoredCommands = () => {
  const email = localStorage.getItem("userEmail") || "guest";
  const key = `voiceCommands_${email}`;
  const stored = localStorage.getItem(key);
  if (!stored) return defaultVoiceCommands;
  try {
    const parsed = JSON.parse(stored);
    return Array.isArray(parsed) && parsed.length
      ? parsed
      : defaultVoiceCommands;
  } catch {
    return defaultVoiceCommands;
  }
};
