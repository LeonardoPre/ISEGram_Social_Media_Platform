import React, { useEffect, useState } from 'react';
import './ChatBar.css';
import ChatWindow from '../ChatWindow/ChatWindow';
import plusIcon from '../../../assets/icons8-plus.svg';
import { User } from '../../../types/userService';

import { Chat, Message } from '../../../types/Messaging';

interface ChatBarProps {
  chats: Chat[];
  messages: Message[];
  selectedChat: Chat | null;
  onSelectChat: (chat: Chat) => void;
  onSendMessage: (message: string, recipient: string, username: string) => void;
  onCreateChat: (email: string) => void;
  isChatWindowMinimized: boolean;
  toggleChatWindow: () => void;
  loggedUser: User;
}

const ChatBar: React.FC<ChatBarProps> = ({
  chats,
  messages,
  selectedChat,
  onSelectChat,
  onSendMessage,
  onCreateChat,
  isChatWindowMinimized,
  toggleChatWindow,
  loggedUser,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newChatEmail, setNewChatEmail] = useState('');

  const [filteredChats, setFilteredChats] = useState<Chat[]>([]);

  //TODO: Change this to the current user's email
  const currUser = 'user_1@gmail.com';

  useEffect(() => {
    setFilteredChats(
      chats.filter((chat) => chat.partner.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  }, [chats, searchTerm, messages]);

  const handleCreateChat = (e: React.FormEvent) => {
    e.preventDefault();
    onCreateChat(newChatEmail);
    setShowForm(false);
    setNewChatEmail('');
  };

  return (
    <div className="leftMenu">
      <div className="header-bar">
        <img
          src={plusIcon}
          alt="Add Chat"
          className="add-chat-icon"
          onClick={() => setShowForm(!showForm)}
        />
        <input
          type="text"
          placeholder="Search Chat..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="search-input"
        />
      </div>
      {showForm && (
        <form className="new-chat-form" onSubmit={handleCreateChat}>
          <input
            type="email"
            placeholder="Enter email"
            value={newChatEmail}
            onChange={(e) => setNewChatEmail(e.target.value)}
            required
          />
          <button type="submit">Create Chat</button>
        </form>
      )}
      <div className="chat-list">
        {filteredChats.map((chat) => (
          <div key={chat.id} className="chat-item" onClick={() => onSelectChat(chat)}>
            <div className="chat-name">{chat.partner}</div>
            <div className="chat-last-message">
              {chat.lastMessage === ''
                ? ' '
                : chat.sender === currUser
                  ? `You: ${chat.lastMessage}`
                  : `${chat.sender}: ${chat.lastMessage}`}
            </div>
          </div>
        ))}
      </div>
      {selectedChat && (
        <div className={`chat-window-container ${isChatWindowMinimized ? 'minimized' : ''}`}>
          <button className="minimize-button" onClick={toggleChatWindow}>
            {isChatWindowMinimized ? 'Expand' : 'Minimize'}
          </button>
          {!isChatWindowMinimized && (
            <ChatWindow
              chatName={selectedChat.partner}
              messages={messages}
              loggedUser={loggedUser}
              onSendMessage={onSendMessage}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ChatBar;
