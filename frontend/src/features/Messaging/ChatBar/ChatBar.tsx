import React, { useState } from 'react';
import './ChatBar.css';
import ChatWindow from '../ChatWindow/ChatWindow';
import plusIcon from '../../../assets/icons8-plus.svg';

interface Chat {
  id: number;
  name: string;
  lastMessage: string;
}

interface Message {
  id: number;
  text: string;
  sender: string;
}

interface ChatBarProps {
  chats: Chat[];
  messages: Message[];
  selectedChatId: number | null;
  onSelectChat: (chatId: number) => void;
  onSendMessage: (message: string) => void;
  onCreateChat: (email: string) => void;
  isChatWindowMinimized: boolean;
  toggleChatWindow: () => void;
}

const ChatBar: React.FC<ChatBarProps> = ({
  chats,
  messages,
  selectedChatId,
  onSelectChat,
  onSendMessage,
  onCreateChat,
  isChatWindowMinimized,
  toggleChatWindow,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showForm, setShowForm] = useState(false);
  const [newChatEmail, setNewChatEmail] = useState('');
  const selectedChat = chats.find((chat) => chat.id === selectedChatId);

  const filteredChats = chats.filter((chat) =>
    chat.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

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
          placeholder="Search..."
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
          <div key={chat.id} className="chat-item" onClick={() => onSelectChat(chat.id)}>
            <div className="chat-name">{chat.name}</div>
            <div className="chat-last-message">{chat.lastMessage}</div>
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
              chatName={selectedChat.name}
              messages={messages}
              onSendMessage={onSendMessage}
            />
          )}
        </div>
      )}
    </div>
  );
};

export default ChatBar;
