import { useState, useEffect, useCallback } from 'react';
import socket from '../services/socket';

const API_URL = 'http://localhost:5000';

export function useAdminChat() {
  const [conversations, setConversations] = useState([]);
  const [activeUserId, setActiveUserId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [isConnected, setIsConnected] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Connect as admin
  useEffect(() => {
    socket.connect();

    const onConnect = () => {
      setIsConnected(true);
      socket.emit('admin_join');
    };

    const onDisconnect = () => {
      setIsConnected(false);
    };

    const onReceiveMessage = (messageData) => {
      // Update messages if the active conversation matches
      setMessages((prev) => {
        const exists = prev.some((m) => m._id === messageData._id);
        if (exists) return prev;
        return [...prev, messageData];
      });

      // Update conversation list
      setConversations((prev) => {
        const updated = prev.map((c) => {
          if (c._id === messageData.userId) {
            return {
              ...c,
              lastMessage: messageData.message,
              lastTimestamp: messageData.timestamp,
              messageCount: c.messageCount + 1,
              senderName: messageData.sender === 'user' ? messageData.senderName : c.senderName,
            };
          }
          return c;
        });

        // If new user, add to list
        const exists = updated.some((c) => c._id === messageData.userId);
        if (!exists) {
          updated.unshift({
            _id: messageData.userId,
            senderName: messageData.senderName,
            lastMessage: messageData.message,
            lastTimestamp: messageData.timestamp,
            messageCount: 1,
          });
        }

        return updated.sort(
          (a, b) => new Date(b.lastTimestamp) - new Date(a.lastTimestamp)
        );
      });
    };

    socket.on('connect', onConnect);
    socket.on('disconnect', onDisconnect);
    socket.on('receive_message', onReceiveMessage);

    if (socket.connected) {
      onConnect();
    }

    return () => {
      socket.off('connect', onConnect);
      socket.off('disconnect', onDisconnect);
      socket.off('receive_message', onReceiveMessage);
    };
  }, []);

  // Fetch conversations
  const fetchConversations = useCallback(async () => {
    try {
      const res = await fetch(`${API_URL}/admin/conversations`);
      const data = await res.json();
      setConversations(data);
    } catch (err) {
      console.error('Failed to fetch conversations:', err);
    }
  }, []);

  // Load conversations on mount
  useEffect(() => {
    fetchConversations();
  }, [fetchConversations]);

  // Fetch messages for a specific user
  const selectConversation = useCallback(async (userId) => {
    setActiveUserId(userId);
    setIsLoading(true);
    try {
      const res = await fetch(`${API_URL}/admin/messages/${userId}`);
      const data = await res.json();
      setMessages(data);
    } catch (err) {
      console.error('Failed to fetch messages:', err);
    } finally {
      setIsLoading(false);
    }
  }, []);

  // Admin sends a reply
  const sendReply = useCallback(
    (text) => {
      if (!text.trim() || !activeUserId) return;

      socket.emit('send_message', {
        userId: activeUserId,
        sender: 'admin',
        senderName: 'Admin',
        message: text.trim(),
      });
    },
    [activeUserId]
  );

  return {
    conversations,
    activeUserId,
    messages,
    isConnected,
    isLoading,
    selectConversation,
    sendReply,
  };
}
