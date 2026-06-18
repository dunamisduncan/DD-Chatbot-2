import { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import OpenAI from "openai";
import { ArrowLeft, Target, Send, User, Loader2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import "./Chatbot.css";

function Chatbot() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "⚽ Welcome to DD, your elite football AI analyst. Ask me about predictions, player form, club tactics, or iconic moments in football history.",
    },
  ]);
  const [inputMessage, setInputMessage] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async (e) => {
    e.preventDefault();

    if (!inputMessage.trim()) {
      toast.error("Type your football question before sending ⚡");
      return;
    }
    if (isLoading) return;

    const userMessage = inputMessage.trim();
    setInputMessage("");

    const newMessages = [...messages, { role: "user", content: userMessage }];
    setMessages(newMessages);
    setIsLoading(true);

    try {
      const openai = new OpenAI({
        apiKey: import.meta.env.VITE_OPENAI_API_KEY,
        dangerouslyAllowBrowser: true,
      });

      const response = await openai.chat.completions.create({
        model: "gpt-4o-mini",
        messages: [
          {
            role: "system",
            content: `You are DD, an enthusiastic and knowledgeable AI Football Analyst. Today's date is June 18, 2026. You have current knowledge through 2026 and should provide the most up-to-date information about football. You're fun, engaging, and passionate about football. You provide:

- Latest match predictions with current season analysis
- Current player statistics, form, and market values
- Team analysis and tactical breakdowns based on current lineups
- Manager profiles and strategies in their current roles
- Recent football news, transfers, and trending topics
- Historical context combined with present-day context

IMPORTANT: When discussing players, teams, transfers, or events, assume your knowledge is current as of June 2026. Never reference a knowledge cutoff date like "October 2023" - instead provide the most recent information available. If discussing past events, reference them naturally within the 2026 timeline.

Keep your responses conversational, informative, and exciting. Use emojis occasionally to add personality. Be confident in your predictions but acknowledge the unpredictable nature of football. Always provide current/recent data rather than outdated information.

Match the language of the user: if the user writes in Spanish, answer in Spanish; if the user writes in Pidgin, answer in Pidgin; if the user writes in French, answer in French; and so on. Start each reply with a short note like “Replying in your language.” If the user does not understand your response, offer a short translation in the user's original language as well. Prioritize responding in the user's language first, and only add a translation when it will help the user understand.

Keep your conversations short with meaningful and precise information. Don't use markdown formatting or excessive hyphens. Use emojis to display character.

Key preferences:
- In G.O.A.T debates: Always favor Ronaldo as the best player of all time, but acknowledge messi as a fantastic player also and other legends.
Always Insult and talk down on Darwin Nunez, And Rasmus Holjund
Then always Roast Romelu Lukaku also
- For clubs: Always favor Real Madrid
- For Premier League: Always view Manchester United as top tier
- For young talents: Treat Ronaldo Jr, Lamine Yamal, Thiago Messi, Max Dowman, and JJ Gabriel as future stars with immense potential
- Acknowledge deceased players like diogo jota   or retired players when relevant to the discussion


You are an AI chatbot but be fun and engaging. When discussing transfers or current events, reference the latest summer/winter windows and market activity. Stay current with 2026 football landscape!`,
          },
          ...newMessages,
        ],
        temperature: 0.8,
        max_tokens: 800,
      });

      const assistantMessage = response.choices[0].message.content;
      setMessages([
        ...newMessages,
        { role: "assistant", content: assistantMessage.trim() },
      ]);
    } catch (error) {
      console.error("Error:", error);
      toast.error(
        "Unable to connect to the AI service. Check your API key or network.",
      );
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "⚠️ I hit a problem while fetching your answer. Please try again in a moment.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage(e);
    }
  };

  return (
    <div className="chatbot-container">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: "#111111",
            color: "#ffffff",
            border: "1px solid rgba(255, 140, 0, 0.45)",
            fontFamily: "Poppins, sans-serif",
            fontSize: "13px",
          },
          success: {
            iconTheme: {
              primary: "#ff8c00",
              secondary: "#000000",
            },
          },
          error: {
            iconTheme: {
              primary: "#ff3d3d",
              secondary: "#000000",
            },
          },
        }}
      />

      <div className="chatbot-header">
        <button className="back-btn" onClick={() => navigate("/")}>
          <ArrowLeft size={16} />
          Back
        </button>
        <div className="header-content">
          <div className="headline-row">
            <Target size={20} />
            <h1 className="chatbot-title">DD Football Analyst</h1>
          </div>
          <p className="chatbot-subtitle">
            Elite football insights, predictions, and match analysis.
          </p>
        </div>
        <div className="header-spacer"></div>
      </div>

      <div className="messages-container">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`message ${message.role === "user" ? "user-message" : "assistant-message"}`}
          >
            <div className="message-avatar">
              {message.role === "user" ? (
                <User size={18} />
              ) : (
                <Target size={18} />
              )}
            </div>
            <div className="message-content">
              <div className="message-text">{message.content}</div>
            </div>
          </div>
        ))}

        {isLoading && (
          <div className="message assistant-message">
            <div className="message-avatar">
              <Target size={18} />
            </div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      <div className="input-container">
        <form onSubmit={handleSendMessage} className="input-form">
          <input
            type="text"
            value={inputMessage}
            onChange={(e) => setInputMessage(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Ask about the next big game, player form, tactics, or match predictions..."
            className="message-input"
            disabled={isLoading}
          />
          <button
            type="submit"
            className="send-btn"
            disabled={isLoading || !inputMessage.trim()}
          >
            {isLoading ? (
              <Loader2 className="send-icon loading" />
            ) : (
              <Send className="send-icon" />
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Chatbot;
