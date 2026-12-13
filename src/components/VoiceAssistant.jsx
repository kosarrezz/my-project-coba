import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";
import toast from "react-hot-toast";
import { HugeiconsIcon } from "@hugeicons/react";
import { Mic01Icon, Cancel01Icon } from "@hugeicons/core-free-icons";
import { useTheme } from "../context/ThemeContext";
import { getStoredCommands } from "../constants/voiceCommands";

const normalize = (value) =>
  String(value || "")
    .toLowerCase()
    .replace(/[‌\s]+/g, " ")
    .trim();

const VoiceAssistant = () => {
  const navigate = useNavigate();
  const { isDark, toggleDarkMode } = useTheme();
  const [isOpen, setIsOpen] = useState(false);
  const {
    transcript,
    finalTranscript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (isOpen && browserSupportsSpeechRecognition) {
      resetTranscript();
      SpeechRecognition.startListening({ continuous: true, language: "fa-IR" });
    }
    if (!isOpen) {
      SpeechRecognition.stopListening();
    }
  }, [isOpen, browserSupportsSpeechRecognition]);

  useEffect(() => {
    if (!finalTranscript || !isOpen) return;
    const text = normalize(finalTranscript);
    const commands = getStoredCommands();
    const matched = commands.find((command) =>
      text.includes(normalize(command.phrase)),
    );

    if (!matched) {
      toast.error("دستوری پیدا نشد");
      resetTranscript();
      return;
    }

    if (matched.action === "dark") {
      if (!isDark) toggleDarkMode();
      toast.success("حالت تیره فعال شد");
    } else if (matched.action === "light") {
      if (isDark) toggleDarkMode();
      toast.success("حالت روشن فعال شد");
    } else if (matched.action.startsWith("navigate:")) {
      navigate(matched.action.replace("navigate:", ""));
      toast.success(matched.phrase);
    }

    setIsOpen(false);
    resetTranscript();
  }, [finalTranscript]);

  if (!browserSupportsSpeechRecognition) return null;

  return (
    <div
      className="fixed right-6 top-1/2 z-[60] mt-20 flex -translate-y-1/2 flex-col items-end gap-3"
      dir="rtl"
    >
      <style>{`@keyframes voiceFloat { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }`}</style>

      {isOpen && (
        <div className="absolute right-full top-1/2 mr-3 w-64 -translate-y-1/2 rounded-2xl border border-gray-100 bg-white p-4 shadow-xl dark:border-neutral-800 dark:bg-[#212121]">
          <p className="mb-1 text-xs font-bold text-gray-800 dark:text-white">
            {listening ? "در حال گوش دادن..." : "میکروفون آماده نیست"}
          </p>
          <p className="min-h-6 text-xs text-gray-500 dark:text-neutral-400">
            {transcript || "یک دستور بگو؛ مثلاً برو تو صفحه ی دوره ها "}
          </p>
        </div>
      )}

      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? "بستن دستیار صوتی" : "دستیار صوتی"}
        style={{ animation: "voiceFloat 1.5s ease-in-out infinite" }}
        className={`flex h-15 w-15 items-center justify-center rounded-full text-white shadow-[0_0_25px_rgba(0,180,230,0.55)] transition-colors ${
          isOpen
            ? "bg-red-500 hover:bg-red-600"
            : "bg-gradient-to-b from-[#15BEE8] to-[#0091D9] hover:to-[#007FC3]"
        }`}
      >
        <HugeiconsIcon icon={isOpen ? Cancel01Icon : Mic01Icon} size={24} />
      </button>
    </div>
  );
};

export default VoiceAssistant;
