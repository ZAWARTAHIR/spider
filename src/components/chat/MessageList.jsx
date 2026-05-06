import { useEffect, useRef } from 'react';
import MessageBubble from './MessageBubble';

function MessageList({ messages, currentUser }) {
  const listRef = useRef(null);

  // Auto-scroll to bottom when messages change
  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages]);

  return (
    <div className="message-list" ref={listRef} id="message-list">
      {messages.length === 0 ? (
        <div className="message-list-empty">
          <span className="message-list-empty-icon">💬</span>
          <p>No messages yet. Say hi!</p>
        </div>
      ) : (
        messages.map((msg) => (
          <MessageBubble
            key={msg._id}
            message={msg}
            isOwn={msg.sender === currentUser}
          />
        ))
      )}
    </div>
  );
}

export default MessageList;
