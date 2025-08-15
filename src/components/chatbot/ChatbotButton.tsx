import { useState, type FC } from "react";
import ChatbotPopup from "./ChatbotPopup";
import "./chatbot.scss";

const ChatbotButton: FC = () => {
  const [isOpen, setIsOpen] = useState<boolean>(false);

  return (
    <section className="chatbot-container">
      {isOpen && <ChatbotPopup onClose={() => setIsOpen(false)} />}
      <button
        className="chatbot-button"
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Chatbot"
      >
        <svg viewBox="0 0 24 24" width="28" height="28">
          <path
            fill="currentColor"
            d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10h8c1.1,0,2-0.9,2-2v-8C22,6.48,17.52,2,12,2z M12,20c-4.41,0-8-3.59-8-8 s3.59-8,8-8s8,3.59,8,8v7h-7C12.34,19,12,19.34,12,20z M8.5,13.5l-1.5-1.5l7-7l1.5,1.5L8.5,13.5z"
          />
        </svg>
      </button>
    </section>
  );
};

export default ChatbotButton;
