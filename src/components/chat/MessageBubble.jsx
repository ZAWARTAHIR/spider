function MessageBubble({ message, isOwn }) {
  const time = new Date(message.timestamp).toLocaleTimeString([], {
    hour: '2-digit',
    minute: '2-digit',
  });

  return (
    <div className={`message-bubble ${isOwn ? 'own' : 'other'}`}>
      {!isOwn && (
        <span className="message-sender-name">{message.senderName || 'Admin'}</span>
      )}
      <div className="message-content">
        <p className="message-text">{message.message}</p>
        <span className="message-time">{time}</span>
      </div>
    </div>
  );
}

export default MessageBubble;
