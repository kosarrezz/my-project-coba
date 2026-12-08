import { useState, useEffect, useRef } from "react";
import { MessageSquare, X, Send, Bot, User } from "lucide-react";
import {
  fetchSiteKnowledge,
  sendChatMessageToAI,
} from "../../api/services/AIServices/ai.service";
import "./AIChatWidget.css";

const AIChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [siteKnowledge, setSiteKnowledge] = useState("");
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "سلام! من دستیار هوشمند آکادمی بحرالعلوم (طراحی شده توسط تیم کوبا) هستم. درباره دوره‌ها، اساتید یا قیمت‌ها هر سوالی داری در خدمتم!",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  useEffect(() => {
    const loadKnowledge = async () => {
      const knowledge = await fetchSiteKnowledge();
      setSiteKnowledge(knowledge);
    };
    loadKnowledge();
  }, []);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!inputValue.trim() || isLoading) return;

    const userMsg = { role: "user", content: inputValue.trim() };
    const updatedMessages = [...messages, userMsg];

    setMessages(updatedMessages);
    setInputValue("");
    setIsLoading(true);

    const historyForAI = updatedMessages.map((m) => ({
      role: m.role,
      content: m.content,
    }));

    const aiReply = await sendChatMessageToAI(historyForAI, siteKnowledge);

    setMessages((prev) => [...prev, { role: "assistant", content: aiReply }]);
    setIsLoading(false);
  };

  return (
    <div className="ai-chat-wrapper">
      {!isOpen && (
        <button
          className="ai-chat-toggle-btn"
          onClick={() => setIsOpen(true)}
          title="دستیار هوشمند"
        >
          <MessageSquare size={24} />
        </button>
      )}

      {isOpen && (
        <div className="ai-chat-box">
          <div className="ai-chat-header">
            <div className="ai-chat-header-title">
              <Bot size={20} />
              <span>دستیار هوشمند پنل</span>
            </div>
            <button
              className="ai-chat-close-btn"
              onClick={() => setIsOpen(false)}
            >
              <X size={18} />
            </button>
          </div>

          <div className="ai-chat-body">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`ai-chat-message ${
                  msg.role === "user" ? "user-message" : "bot-message"
                }`}
              >
                <div className="ai-message-avatar">
                  {msg.role === "user" ? <User size={14} /> : <Bot size={14} />}
                </div>
                <div className="ai-message-text">{msg.content}</div>
              </div>
            ))}
            {isLoading && (
              <div className="ai-chat-message bot-message">
                <div className="ai-message-avatar">
                  <Bot size={14} />
                </div>
                <div className="ai-message-text loading-text">
                  در حال بررسی و پاسخ...
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form className="ai-chat-footer" onSubmit={handleSend}>
            <input
              type="text"
              placeholder="پیام خود را بنویسید..."
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              disabled={isLoading}
            />
            <button type="submit" disabled={isLoading || !inputValue.trim()}>
              <Send size={18} />
            </button>
          </form>
        </div>
      )}
    </div>
  );
};

export default AIChatWidget;
