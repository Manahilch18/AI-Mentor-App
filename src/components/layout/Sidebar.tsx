import React from 'react';
import { BookOpen, FlaskConical, MessageSquareText, TrendingUp, History, Target, LayoutDashboard } from 'lucide-react';
import type { UserLevel } from '@/hooks/useChatStore';
import './Sidebar.css';

interface SidebarProps {
  currentTopic: string;
  progressPercentage: number;
  passedQuizzes: number;
  selectedLevel: UserLevel;
  setSelectedLevel: (level: UserLevel) => void;
  activeView: 'dashboard' | 'chat' | 'arena';
  onChangeView: (view: 'dashboard' | 'chat' | 'arena') => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentTopic,
  progressPercentage,
  passedQuizzes,
  selectedLevel,
  setSelectedLevel,
  activeView,
  onChangeView,
}) => {
  return (
    <aside className="sidebar glass">
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo-icon"></div>
          <h2>Echo Mind</h2>
        </div>
      </div>
      
      <div className="sidebar-content">
        <div className="view-switch-section">
          <h3 className="section-title"><MessageSquareText size={16} /> Workspace</h3>
          <div className="view-switch-group view-switch-group--three" role="tablist" aria-label="Switch app view">
            <button
              type="button"
              className={`view-switch-btn ${activeView === 'dashboard' ? 'active' : ''}`}
              onClick={() => onChangeView('dashboard')}
            >
              <LayoutDashboard size={16} />
              <span>Dashboard</span>
            </button>
            <button
              type="button"
              className={`view-switch-btn ${activeView === 'chat' ? 'active' : ''}`}
              onClick={() => onChangeView('chat')}
            >
              <MessageSquareText size={16} />
              <span>Chat</span>
            </button>
            <button
              type="button"
              className={`view-switch-btn ${activeView === 'arena' ? 'active' : ''}`}
              onClick={() => onChangeView('arena')}
            >
              <FlaskConical size={16} />
              <span>Test Arena</span>
            </button>
          </div>
        </div>

        <div className="progress-section">
          <h3 className="section-title"><TrendingUp size={16} /> Learning Progress</h3>
          <div className="progress-card">
            <div className="progress-info">
              <span>{currentTopic}</span>
              <span className="percentage">{progressPercentage}%</span>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progressPercentage}%` }}></div>
            </div>
            <div className="progress-meta">
              <span className="progress-meta-label">Quizzes Completed</span>
              <strong>{passedQuizzes}</strong>
            </div>
          </div>
        </div>

        <div className="level-section">
          <h3 className="section-title"><Target size={16} /> Your Level</h3>
          <div className="level-card">
            <p className="level-copy">Select the level that best matches how you want the AI to treat your background.</p>
            <div className="level-toggle-group" role="tablist" aria-label="Select your level">
              {(['Beginner', 'Intermediate', 'Senior'] as UserLevel[]).map((level) => (
                <button
                  key={level}
                  type="button"
                  className={`level-toggle-btn ${selectedLevel === level ? 'active' : ''}`}
                  onClick={() => setSelectedLevel(level)}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="history-section">
          <h3 className="section-title"><History size={16} /> Recent Sessions</h3>
          <ul className="history-list">
            <li className={`history-item ${activeView === 'chat' ? 'active' : ''}`}>
              <Target size={16} className="item-icon" />
              <span>{currentTopic}</span>
            </li>
            <li className={`history-item ${activeView === 'arena' ? 'active' : ''}`}>
              <FlaskConical size={16} className="item-icon" />
              <span>Practice Tests</span>
            </li>
            <li className="history-item">
              <BookOpen size={16} className="item-icon" />
              <span>Advanced State Management</span>
            </li>
          </ul>
        </div>
      </div>
    </aside>
  );
};
