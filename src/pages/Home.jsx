import { useNavigate } from "react-router-dom";
import {
  Target,
  TrendingUp,
  Star,
  MessageCircle,
  ShieldCheck,
} from "lucide-react";
import "./Home.css";

function Home() {
  const navigate = useNavigate();

  const handleStartChat = () => {
    navigate("/chat");
  };

  return (
    <div className="home-container">
      <svg
        className="hero-background"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <linearGradient id="fieldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              style={{ stopColor: "#0f5f2f", stopOpacity: 0.3 }}
            />
            <stop
              offset="100%"
              style={{ stopColor: "#1a8c3f", stopOpacity: 0.2 }}
            />
          </linearGradient>
        </defs>
        <rect width="1200" height="600" fill="url(#fieldGrad)" />
        <line
          x1="600"
          y1="0"
          x2="600"
          y2="600"
          stroke="rgba(255,255,255,0.05)"
          strokeWidth="2"
        />
        <circle
          cx="600"
          cy="300"
          r="80"
          fill="none"
          stroke="rgba(255,255,255,0.04)"
          strokeWidth="2"
        />
        <circle cx="600" cy="300" r="8" fill="rgba(255,140,0,0.3)" />
        <rect
          x="50"
          y="200"
          width="100"
          height="200"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="2"
        />
        <rect
          x="1050"
          y="200"
          width="100"
          height="200"
          fill="none"
          stroke="rgba(255,255,255,0.03)"
          strokeWidth="2"
        />
      </svg>
      <div className="home-content">
        <div className="logo-section">
          <div className="football-icon">⚽</div>
          <h1 className="app-title">DD Football Analyst</h1>
        </div>

        <div className="welcome-section">
          <h2 className="welcome-text">Your AI-Powered Football Expert</h2>
          <p className="description">
            Get real-time predictions, player stats, team analysis, and expert
            insights about your favorite football clubs, players, and managers.
          </p>

          <div className="features">
            <div className="feature-item">
              <TrendingUp size={18} className="feature-icon" />
              <span>Match Predictions</span>
            </div>
            <div className="feature-item">
              <Star size={18} className="feature-icon" />
              <span>Player Analysis</span>
            </div>
            <div className="feature-item">
              <ShieldCheck size={18} className="feature-icon" />
              <span>Team Strategy</span>
            </div>
            <div className="feature-item">
              <MessageCircle size={18} className="feature-icon" />
              <span>Live Football Chat</span>
            </div>
          </div>
        </div>

        <button className="start-chat-btn" onClick={handleStartChat}>
          <span>Start Chat</span>
          <Target size={18} className="btn-arrow" />
        </button>

        <p className="footer-text">
          Powered by AI • Real-time Football Intelligence
        </p>
      </div>
    </div>
  );
}

export default Home;
