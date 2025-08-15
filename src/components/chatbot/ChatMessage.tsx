import "./chatbot.scss";
interface ChatMessageProps {
  text: string;
  isBot: boolean;
}

const ChatMessage = ({ text, isBot }: ChatMessageProps) => {
  return (
    <section className={`message ${isBot ? "bot-message" : "user-message"}`}>
      <div className="message-content">{text}</div>
    </section>
  );
};

export default ChatMessage;
