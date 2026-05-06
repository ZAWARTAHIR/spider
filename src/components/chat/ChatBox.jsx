import { useState } from 'react';
import { useChat } from '../../hooks/useChat';
import MessageList from './MessageList';
import ChatInput from './ChatInput';

function ChatBox({ onClose }) {
  const [userId, setUserId] = useState('');
  const [userName, setUserName] = useState('');
  const [isJoined, setIsJoined] = useState(false);
  const [nameInput, setNameInput] = useState('');

  const { messages, sendMessage, isConnected, isLoading } = useChat(
    isJoined ? userId : null,
    isJoined ? userName : null
  );

  const handleJoin = (e) => {
    e.preventDefault();
    if (!nameInput.trim()) return;
    const name = nameInput.trim();
    const id = name.toLowerCase().replace(/\s+/g, '_') + '_' + Date.now();
    setUserName(name);
    setUserId(id);
    setIsJoined(true);
  };

  return (
    <div className="chat-box" id="chat-box">
      {/* Header */}
      <div className="chat-header">
        <div className="chat-header-info">
          <div className="chat-header-avatar">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
            </svg>
          </div>
          <div>
            <h3 className="chat-header-title">UCP CS Chat</h3>
            <span className={`chat-status ${isConnected ? 'online' : ''}`}>
              {isJoined ? (isConnected ? 'Online' : 'Connecting...') : 'Welcome'}
            </span>
          </div>
        </div>
        <button className="chat-close-btn" onClick={onClose} id="chat-close-btn" aria-label="Close chat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Body */}
      <div className="chat-body">
        {!isJoined ? (
          /* Username Input Screen */
          <div className="chat-join-screen">
            <div className="chat-join-icon">✦</div>
            <h3 className="chat-join-title">Welcome!</h3>
            <p className="chat-join-subtitle">Enter your name to start chatting with our team</p>
            <form className="chat-join-form" onSubmit={handleJoin}>
              <input
                type="text"
                className="chat-join-input"
                placeholder="Your name..."
                value={nameInput}
                onChange={(e) => setNameInput(e.target.value)}
                autoFocus
                id="chat-name-input"
                maxLength={30}
              />
              <button type="submit" className="chat-join-btn" id="chat-join-btn">
                Start Chat
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="5" y1="12" x2="19" y2="12" />
                  <polyline points="12 5 19 12 12 19" />
                </svg>
              </button>
            </form>
          </div>
        ) : (
          /* Chat Messages */
          <>
            {isLoading ? (
              <div className="chat-loading">
                <div className="chat-loading-spinner" />
                <span>Loading messages...</span>
              </div>
            ) : (
              <MessageList messages={messages} currentUser="user" />
            )}
          </>
        )}
      </div>

      {/* Input — only show after joining */}
      {isJoined && <ChatInput onSend={sendMessage} isConnected={isConnected} />}
    </div>
  );
}

export default ChatBox;
