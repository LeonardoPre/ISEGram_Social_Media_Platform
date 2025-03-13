import React, { useEffect, useState } from 'react';
import ChatBar from '../../features/Messaging/ChatBar/ChatBar';

interface Chat {
  id: number;
  name: string;
  lastMessage: string;
}

interface Message {
  id: number;
  text: string;
  sender: string;
  chatId: number;
}

export const Messaging: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([
    { id: 1, name: 'Leo', lastMessage: 'Hello' },
    { id: 2, name: 'Bob', lastMessage: 'Hi' },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    { id: 1, text: 'Hello', sender: 'Leo', chatId: 1 },
    { id: 2, text: 'Hi', sender: 'Bob', chatId: 2 },
  ]);

  useEffect(() => {}, []);

  const [selectedChatId, setSelectedChatId] = useState<number | null>(null);
  const [isChatWindowMinimized, setIsChatWindowMinimized] = useState<boolean>(false);

  const handleSelectChat = (chatId: number) => {
    setSelectedChatId(chatId);
  };

  const handleSendMessage = (message: string) => {
    if (selectedChatId !== null) {
      setMessages([
        ...messages,
        { id: messages.length + 1, text: message, sender: 'You', chatId: selectedChatId },
      ]);
    }
  };

  const handleCreateChat = (email: string) => {
    const newChat: Chat = {
      id: chats.length + 1,
      name: email,
      lastMessage: '',
    };
    setChats([...chats, newChat]);
  };

  const toggleChatWindow = () => {
    setIsChatWindowMinimized(!isChatWindowMinimized);
  };

  const filteredMessages =
    selectedChatId !== null ? messages.filter((msg) => msg.chatId === selectedChatId) : [];

  return (
    <ChatBar
      chats={chats}
      messages={filteredMessages}
      selectedChatId={selectedChatId}
      onSelectChat={handleSelectChat}
      onSendMessage={handleSendMessage}
      onCreateChat={handleCreateChat}
      isChatWindowMinimized={isChatWindowMinimized}
      toggleChatWindow={toggleChatWindow}
    />
  );
};

export default Messaging;
