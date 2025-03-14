import React, { useEffect, useState, useRef } from 'react';
import ChatBar from '../ChatBar/ChatBar';
import { io } from 'socket.io-client';
import { Chat, Message } from '../../../types/Messaging';
import { User } from '../../../types/userService';

const VITE_API_BASE_URL_Messaging: string = import.meta.env.VITE_API_BASE_URL_Messaging;
const VITE_API_BASE_URL_SOCKET: string = import.meta.env.VITE_API_BASE_URL_SOCKET;

type Props = {
  loggedUser: User;
};

export const ChatPanel: React.FC<Props> = ({ loggedUser }: Props) => {
  const [chats, setChats] = useState<Chat[]>([]);

  const [messages, setMessages] = useState<Message[]>([]);
  const [selectedChat, setSelectedChat] = useState<Chat | null>(null);
  const [isChatWindowMinimized, setIsChatWindowMinimized] = useState<boolean>(false);

  const loggedUserEmail = loggedUser.account.email;
  useEffect(() => {
    const url = `${VITE_API_BASE_URL_Messaging}/user?user=${loggedUserEmail}`;
    fetch(url)
      .then((response) => response.json())
      .then((data) => {
        console.log('Fetched messages:', data);
        const newMessages = data.map((msg: any) => ({
          id: msg.id,
          username: msg.from_uid,
          recipient: msg.to_uid,
          message: msg.message_text,
        }));

        setMessages(newMessages);

        console.log('messages:', newMessages);

        // Extract chats from messages
        const chatMap: { [key: string]: Chat } = {};
        newMessages.forEach((msg: Message) => {
          const partner = msg.username === loggedUserEmail ? msg.recipient : msg.username;
          if (!chatMap[partner]) {
            chatMap[partner] = {
              id: Object.keys(chatMap).length + 1,
              partner: partner,
              lastMessage: msg.message,
              sender: msg.username,
            };
          } else {
            chatMap[partner].lastMessage = msg.message;
            chatMap[partner].sender = msg.username;
          }
        });
        console.log('chatMap:', chatMap);
        setChats(Object.values(chatMap));
      })
      .catch((error) => {
        console.error('Error fetching messages:', error);
      });
  }, []);

  const socketRef = useRef<any>(null);

  useEffect(() => {
    const socket = io(`${VITE_API_BASE_URL_SOCKET}?email=${loggedUserEmail}`);

    socketRef.current = socket;

    socket.on('connect', () => {
      console.log('Connected to server');
    });

    socket.on('private_message', (msg: any) => {
      setMessages((prevMessages) => {
        const newMessage: Message = {
          id: prevMessages.length + 1,
          username: msg.from,
          recipient: loggedUserEmail,
          message: msg.message,
        };
        console.log('Received message:', newMessage);
        console.log('messages', messages);
        return [...prevMessages, newMessage];
      });
      setChats((prevChats) => {
        const partner = msg.from;
        const newChats = prevChats.map((chat) => {
          if (chat.partner === partner) {
            return { ...chat, lastMessage: msg.message, sender: msg.from };
          }
          return chat;
        });
        return newChats;
      });
    });

    return () => {
      socket.disconnect();
    };
  }, []);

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
      setChats((prevChats) => {
        const partner = recipient;
        const newChats = prevChats.map((chat) => {
          if (chat.partner === partner) {
            return { ...chat, lastMessage: message, sender: username };
          }
          return chat;
        });
        return newChats;
      });
      socketRef.current.emit('private_message', {
        username: username,
        recipient: recipient,
        message: message,
      });
    }
  };

  const handleSelectChat = (chat: Chat) => {
    setSelectedChat(chat);
  };

  const handleCreateChat = (email: string) => {
    if (chats.find((chat) => chat.partner === email)) {
      return;
    }
    const newChat: Chat = {
      id: chats.length + 1,
      partner: email,
      lastMessage: '',
      sender: '',
    };
    setChats([...chats, newChat]);
  };

  const toggleChatWindow = () => {
    setIsChatWindowMinimized(!isChatWindowMinimized);
  };

  const filteredMessages =
    selectedChat !== null
      ? messages.filter(
          (msg) =>
            (msg.username === selectedChat.partner && msg.recipient === loggedUserEmail) ||
            (msg.username === loggedUserEmail && msg.recipient === selectedChat.partner)
        )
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
      loggedUser={loggedUser}
    />
  );
};

export default ChatPanel;
