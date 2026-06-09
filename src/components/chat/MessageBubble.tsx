import React from 'react';
import { User, Sparkles } from 'lucide-react';
import './MessageBubble.css';

export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

interface MessageBubbleProps {
  message: Message;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({ message }) => {
  const isUser = message.role === 'user';

  return (
    <div className={`message-wrapper animate-message ${isUser ? 'is-user' : 'is-ai'}`}>
      <div className="message-avatar">
        {isUser ? <User size={18} /> : <Sparkles size={18} className="ai-icon-inner" />}
      </div>
      <div className="message-bubble glass">
        <div className="message-content">
          {message.content.split('\n').map((line, i) => (
            <React.Fragment key={i}>
              {line}
              {i !== message.content.split('\n').length - 1 && <br />}
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};
