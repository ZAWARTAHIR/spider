import { useState } from 'react';
import ChatBox from './ChatBox';
import './ChatWidget.css';

function ChatWidget() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleChat = () => {
    setIsOpen((prev) => !prev);
  };

  return (
    <div className="chat-widget" id="chat-widget">
      {/* Chat Box */}
      <div className={`chat-box-wrapper ${isOpen ? 'open' : ''}`}>
        <ChatBox onClose={() => setIsOpen(false)} />
      </div>

      {/* Floating Action Button */}
      <button
        className={`chat-fab ${isOpen ? 'active' : ''}`}
        onClick={toggleChat}
        id="chat-fab"
        aria-label="Toggle chat"
      >
        <span className="chat-fab-icon">
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          ) : (
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
              <circle cx="9" cy="10" r="0.8" fill="currentColor" />
              <circle cx="12" cy="10" r="0.8" fill="currentColor" />
              <circle cx="15" cy="10" r="0.8" fill="currentColor" />
            </svg>
          )}
        </span>
        <span className="chat-fab-pulse" />
      </button>
    </div>
  );
}

export default ChatWidget;
