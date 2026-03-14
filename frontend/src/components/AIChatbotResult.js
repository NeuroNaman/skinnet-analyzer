import React, { useState, useRef, useEffect } from "react";
import axios from "axios";
import "./AIBotResult.css";

function AIChatbotResult() {
  const [messages, setMessages] = useState([
    {
      role: "ai",
      text: "Hello 👋 I’m Skintelix AI. Ask me anything about skin diseases, symptoms, or care."
    }
  ]);

  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  const chatEndRef = useRef(null);
  const BASE_URL = process.env.REACT_APP_BACKEND_API_URL;

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim()) return;

    const userMsg = { role: "user", text: input };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setIsTyping(true);

    try {
      const res = await axios.post(`${BASE_URL}/api/chat`, {
        question: input,
      });

      const aiMsg = {
        role: "ai",
        text: res.data.answer,
      };

      setMessages((prev) => [...prev, aiMsg]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "ai", text: "⚠️ AI server error. Try again." },
      ]);
    }

    setIsTyping(false);
  };

  return (
    <div className="chatbot-container">

      {/* Header */}
      <div className="chatbot-header">
        <h2>Skintelix AI Assistant</h2>
        <p>Your intelligent dermatology companion</p>
      </div>

      {/* Chat Body */}
      <div className="chatbot-body">

        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-bubble ${msg.role === "user" ? "user" : "ai"}`}
          >
            {msg.text}
          </div>
        ))}

        {isTyping && (
          <div className="chat-bubble ai typing">
            <span></span><span></span><span></span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input Area */}
      <div className="chatbot-input-area">
        <input
          type="text"
          placeholder="Ask about symptoms, care, prevention..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>
          Send
        </button>
      </div>
    </div>
  );
}

export default AIChatbotResult;

