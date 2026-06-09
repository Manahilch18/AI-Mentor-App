import React, { useEffect, useRef } from 'react';
import { Message, MessageBubble } from './MessageBubble';
import { ModeToggle } from '../controls/ModeToggle';
import { ChatInput } from '../controls/ChatInput';
import { IndustryInsights } from '../IndustryInsights';
import './ChatContainer.css';

interface ChatContainerProps {
  messages: Message[];
  mode: 'overview' | 'deepdive';
  setMode: (mode: 'overview' | 'deepdive') => void;
  onSendMessage: (content: string) => void;
  isLoading: boolean;
  hasHydrated: boolean;
  industryInsight: {
    topic: string;
    tip: string;
  } | null;
}

export const ChatContainer: React.FC<ChatContainerProps> = ({
  messages,
  mode,
  setMode,
  onSendMessage,
  isLoading,
  hasHydrated,
  industryInsight,
}) => {
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const isDeepDive = mode === 'deepdive';

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  return (
    <div className={`chat-container ${isDeepDive ? 'deepdive-theme' : 'overview-theme'}`}>
      <header className="chat-header glass">
        <ModeToggle mode={mode} setMode={setMode} />
      </header>
      
      <div className="messages-area">
        {!hasHydrated || messages.length === 0 ? (
          <div className={`empty-state animate-message ${isDeepDive ? 'deepdive-empty-state' : 'overview-empty-state'}`}>
            <div className="empty-state-icon"></div>
            <h2>{isDeepDive ? 'Mastery Mode' : 'Quick Start Mentor'}</h2>
            <p>
              {isDeepDive
                ? 'Dive into the technical depths and complex architectures.'
                : "Get a bird's eye view of any topic in minutes."}
            </p>
          </div>
        ) : (
          <div className="messages-list">
            {industryInsight ? (
              <section className="industry-insights-section animate-message">
                <div className="industry-insights-section-header">
                  <h2>Industry Insights</h2>
                  <p>See how the current topic shows up in senior-level interviews.</p>
                </div>
                <IndustryInsights topic={industryInsight.topic} tip={industryInsight.tip} />
              </section>
            ) : null}
            {messages.map((msg) => (
              <MessageBubble key={msg.id} message={msg} />
            ))}

            {isLoading && (
              <div className="message-wrapper is-ai animate-message">
                <div className="message-avatar typing-avatar">
                  <div className="typing-indicator">
                    <span></span><span></span><span></span>
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>
        )}
      </div>

      <div className="input-area">
        <ChatInput onSend={onSendMessage} isLoading={isLoading} />
      </div>
    </div>
  );
};
