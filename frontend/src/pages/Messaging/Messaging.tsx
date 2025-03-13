import React, { useEffect, useState } from 'react';
import ChatBar from '../../features/Messaging/ChatBar/ChatBar';

//TODO change this
const currUser = 'user_1@gmail.com';
interface Chat {
  id: number;
  partner: string;
  lastMessage: string;
}

interface Message {
  id: number;
  username: string;
  recipient: string;
  message: string;
}

export const Messaging: React.FC = () => {
  const [chats, setChats] = useState<Chat[]>([
    { id: 1, partner: 'user_2@gmail.com', lastMessage: 'Hello' },
  ]);

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      recipient: 'user_1@gmail.com',
      username: 'user_2@gmail.com',
      message: 'Hello',
    },
    {
      id: 2,
      recipient: 'user_2@gmail.com',
      username: 'user_1@gmail.com',
      message: 'Hello back',
    },
  ]);

  useEffect(() => {
    const url = `http://127.0.0.1:5005/messages/user?user=${currUser}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        setMessages(data);

        // Extract chats from messages
        const chatMap: { [key: string]: Chat } = {};
        data.forEach((msg: Message) => {
          const partner = msg.username === currUser ? msg.recipient : msg.username;
          if (!chatMap[partner]) {
            chatMap[partner] = {
              id: Object.keys(chatMap).length + 1,
              partner: partner,
              lastMessage: msg.message,
            };
          } else {
            chatMap[partner].lastMessage = msg.message;
          }
        });
        setChats(Object.values(chatMap));
      })
      .catch((error) => {
        console.error('Error fetching messages:', error);
      });
  }, []);

  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isChatWindowMinimized, setIsChatWindowMinimized] = useState<boolean>(false);

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
  };

  const handleNewMessage = (message: string, recipient: string, username: string) => {
    if (selectedChat !== null) {
      setMessages([
        ...messages,
        {
          id: messages.length + 1,
          username: username,
          recipient: recipient,
          message: message,
        },
      ]);
    }
  };

  const handleCreateChat = (email: string) => {
    const newChat: Chat = {
      id: chats.length + 1,
      partner: email,
      lastMessage: '',
    };
    setChats([...chats, newChat]);
  };

  const toggleChatWindow = () => {
    setIsChatWindowMinimized(!isChatWindowMinimized);
  };

  const filteredMessages =
    selectedChat !== null
      ? messages.filter((msg) => msg.username === selectedChat.partner || msg.username === currUser)
      : [];

  return (
    <ChatBar
      chats={chats}
      messages={filteredMessages}
      selectedChat={selectedChat}
      onSelectChat={handleSelectChat}
      onSendMessage={handleNewMessage}
      onCreateChat={handleCreateChat}
      isChatWindowMinimized={isChatWindowMinimized}
      toggleChatWindow={toggleChatWindow}
    />
  );
};

export default Messaging;
