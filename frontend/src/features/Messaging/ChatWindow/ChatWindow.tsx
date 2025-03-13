import React from 'react';
import './ChatWindow.css';
import { Message } from '../types';

const currUser = 'user_1@gmail.com';

interface ChatWindowProps {
  chatName: string;
  messages: Message[];
  onSendMessage: (message: string, recipient: string, username: string) => void;
}

export const ChatWindow: React.FC<ChatWindowProps> = ({ chatName, messages, onSendMessage }) => {
  const [message, setMessage] = React.useState('');

  const handleSendMessage = () => {
    if (message.trim()) {
      onSendMessage(message, chatName, currUser);
      setMessage('');
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'Enter') {
      handleSendMessage();
    }
  };

  return (
    <div className="chat-window">
      <div className="chat-header">
        <h2>{chatName}</h2>
      </div>
      <div className="chat-history">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`chat-message ${msg.username === currUser ? 'sent' : 'received'}`}>
            <strong>{msg.username}:</strong> {msg.message}
          </div>
        ))}
      </div>
      <div className="chat-input">
        <input
          type="text"
          placeholder="Type a message..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button onClick={handleSendMessage}>Send</button>
      </div>
    </div>
  );
};

export default ChatWindow;
