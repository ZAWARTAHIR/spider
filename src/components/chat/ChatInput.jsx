import { useState } from 'react';

function ChatInput({ onSend, isConnected }) {
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim() || !isConnected) return;
    onSend(text);
    setText('');
  };

  return (
    <form className="chat-input-area" onSubmit={handleSubmit}>
      <input
        type="text"
        className="chat-input"
        placeholder={isConnected ? 'Type a message...' : 'Connecting...'}
        value={text}
        onChange={(e) => setText(e.target.value)}
        disabled={!isConnected}
        id="chat-message-input"
        maxLength={500}
        autoComplete="off"
      />
      <button
        type="submit"
        className="chat-send-btn"
        disabled={!text.trim() || !isConnected}
        id="chat-send-btn"
        aria-label="Send message"
      >
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="22" y1="2" x2="11" y2="13" />
          <polygon points="22 2 15 22 11 13 2 9 22 2" />
        </svg>
      </button>
    </form>
  );
}

export default ChatInput;
