import React from 'react';
import './ChatBar.css';
import ChatWindow from '../ChatWindow/ChatWindow';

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
  isChatWindowMinimized: boolean;
  toggleChatWindow: () => void;
}

const ChatBar: React.FC<ChatBarProps> = ({
  chats,
  messages,
  selectedChatId,
  onSelectChat,
  onSendMessage,
  isChatWindowMinimized,
  toggleChatWindow,
}) => {
  const selectedChat = chats.find((chat) => chat.id === selectedChatId);

  return (
    <div className="leftMenu">
      <div className="chat-list">
        {chats.map((chat) => (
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
