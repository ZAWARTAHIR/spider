import { useState, useEffect, useCallback } from 'react';
import socket from '../services/socket';

const API_URL = 'http://localhost:5000';

export function useChat(userId, userName) {
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!userId || !userName) return;

    // Connect socket
    socket.connect();

    const onConnect = () => {
      setIsConnected(true);
      socket.emit('join', { userId, userName });
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    const onReceiveMessage = (messageData) => {
      setMessages((prev) => {
        // Avoid duplicates
        const exists = prev.some((m) => m._id === messageData._id);
        if (exists) return prev;
        return [...prev, messageData];
      });
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive_message', onReceiveMessage);

    // If already connected, join immediately
    if (socket.connected) {
      onConnect();
    }

    // Fetch chat history
    setIsLoading(true);
    fetch(`${API_URL}/messages/${userId}`)
      .then((res) => res.json())
      .then((data) => {
        setMessages(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error('Failed to fetch messages:', err);
        setIsLoading(false);
      });

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive_message', onReceiveMessage);
    };
  }, [userId, userName]);

  const sendMessage = useCallback(
    (text) => {
      if (!text.trim() || !userId) return;

      socket.emit('send_message', {
        userId,
        sender: 'user',
        senderName: userName,
        message: text.trim(),
      });
    },
    [userId, userName]
  );

  return { messages, sendMessage, isConnected, isLoading };
}
