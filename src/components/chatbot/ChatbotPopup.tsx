import { useState } from "react";
import ChatMessage from "./ChatMessage";
import "./chatbot.scss";

interface Message {
  text: string;
  isBot: boolean;
}

interface ChatbotPopupProps {
  onClose: () => void;
}

const commonQueries = [
  "How do I enroll in a course?",
  "How to contact support?",
  "What's included in the DevOps course?",
  "Do you offer certification?",
  "How long do I have access to course?",
  "Can I download course materials?",
  "Do you offer corporate training?",
];

const ChatbotPopup = ({ onClose }: ChatbotPopupProps) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      text: "Hi there! I'm NanoBot. Here are some common questions:",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState<string>("");

  const handleQueryClick = (query: string) => {
    setMessages([...messages, { text: query, isBot: false }]);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: getBotResponse(query),
          isBot: true,
        },
      ]);
    }, 800);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { text: input, isBot: false }]);
    setInput("");
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          text: getBotResponse(input),
          isBot: true,
        },
      ]);
    }, 1000);
  };

  const getBotResponse = (query: string): string => {
    const lowerQuery = query.toLowerCase();
    if (lowerQuery.includes("enroll")) {
      return "You can enroll by visiting any course page and clicking 'Enroll Now'.";
    } else if (lowerQuery.includes("course")) {
      return "You can visiting course tab";
    } else if (lowerQuery.includes("contact")) {
      return "You can visiting contact page";
    } else if (lowerQuery.includes("training")) {
      return "You can visiting About page";
    } else if (lowerQuery.includes("materials")) {
      return "You can visiting Resource page";
    } else {
      return "I can help direct you to the right information.";
    }
  };

  return (
    <section className="chatbot-popup">
      <div className="chatbot-header">
        <h3>NanoAcodeMics Assistant</h3>
        <button onClick={onClose} className="close-button">
          ×
        </button>
      </div>

      <div className="chatbot-messages">
        {messages.map((msg, i) => (
          <ChatMessage key={i} text={msg.text} isBot={msg.isBot} />
        ))}
      </div>

      <div className="quick-queries">
        {commonQueries.map((query, i) => (
          <button
            key={i}
            className="query-chip"
            onClick={() => handleQueryClick(query)}
          >
            {query}
          </button>
        ))}
      </div>

      <div className="chatbot-input">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type your question..."
          onKeyPress={(e) => e.key === "Enter" && handleSend()}
        />
        <button onClick={handleSend}>Send</button>
      </div>
    </section>
  );
};

export default ChatbotPopup;
