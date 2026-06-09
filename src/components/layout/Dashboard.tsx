'use client';

import React from 'react';
import { BookOpen, FlaskConical, TrendingUp, Sparkles, ChevronRight } from 'lucide-react';
import type { UserLevel } from '@/hooks/useChatStore';
import './Dashboard.css';

interface DashboardProps {
  currentTopic: string;
  progressPercentage: number;
  passedQuizzes: number;
  selectedLevel: UserLevel;
  onGoToChat: () => void;
  onGoToArena: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  currentTopic,
  progressPercentage,
  passedQuizzes,
  selectedLevel,
  onGoToChat,
  onGoToArena,
}) => {
  return (
    <div className="dashboard">
      <div className="dashboard-scroll">
        <div className="dashboard-shell">

          {/* Hero */}
          <header className="dashboard-hero animate-message">
            <div className="dashboard-hero-badge">
              <Sparkles size={15} />
              <span>Echo Mind</span>
            </div>
            <h1 className="dashboard-hero-title">
              Your AI-Powered<br />Learning Hub
            </h1>
            <p className="dashboard-hero-sub">
              Choose your mode. Go deep or go wide. Master concepts at your own pace.
            </p>
          </header>

          {/* Stats row */}
          <div className="dashboard-stats animate-message">
            <div className="stat-card glass">
              <TrendingUp size={20} className="stat-icon" />
              <div className="stat-body">
                <span className="stat-value">{progressPercentage}%</span>
                <span className="stat-label">Mastery Progress</span>
              </div>
              <div className="stat-bar-track">
                <div className="stat-bar-fill" style={{ width: `${progressPercentage}%` }} />
              </div>
            </div>
            <div className="stat-card glass">
              <FlaskConical size={20} className="stat-icon accent-green" />
              <div className="stat-body">
                <span className="stat-value">{passedQuizzes}</span>
                <span className="stat-label">Quizzes Passed</span>
              </div>
            </div>
            <div className="stat-card glass">
              <BookOpen size={20} className="stat-icon accent-pink" />
              <div className="stat-body">
                <span className="stat-value">{selectedLevel}</span>
                <span className="stat-label">Your Level</span>
              </div>
            </div>
          </div>

          {/* Mode cards */}
          <div className="dashboard-cards animate-message">

            {/* Overview Chat card */}
            <button
              type="button"
              className="mode-card glass mode-card--overview"
              onClick={onGoToChat}
              aria-label="Go to Chat – Overview mode"
            >
              <div className="mode-card-icon-wrap">
                <BookOpen size={28} />
              </div>
              <div className="mode-card-body">
                <span className="mode-card-badge">Overview Mode</span>
                <h2 className="mode-card-title">Quick Start Mentor</h2>
                <p className="mode-card-desc">
                  Get concise, beginner-friendly explanations of any topic. Perfect for a quick mental model.
                </p>
                {currentTopic && (
                  <span className="mode-card-topic">Last topic: {currentTopic}</span>
                )}
              </div>
              <ChevronRight size={20} className="mode-card-arrow" />
            </button>

            {/* Deep Dive Chat card */}
            <button
              type="button"
              className="mode-card glass mode-card--deepdive"
              onClick={onGoToChat}
              aria-label="Go to Chat – Deep Dive mode"
            >
              <div className="mode-card-icon-wrap">
                <Sparkles size={28} />
              </div>
              <div className="mode-card-body">
                <span className="mode-card-badge">Deep Dive Mode</span>
                <h2 className="mode-card-title">Mastery Mode</h2>
                <p className="mode-card-desc">
                  Technical deep-dives with system reasoning, tradeoffs, edge cases, and senior-level detail.
                </p>
              </div>
              <ChevronRight size={20} className="mode-card-arrow" />
            </button>

            {/* Test Arena card */}
            <button
              type="button"
              className="mode-card glass mode-card--arena"
              onClick={onGoToArena}
              aria-label="Go to Test Arena"
            >
              <div className="mode-card-icon-wrap">
                <FlaskConical size={28} />
              </div>
              <div className="mode-card-body">
                <span className="mode-card-badge">Test Arena</span>
                <h2 className="mode-card-title">Challenge Yourself</h2>
                <p className="mode-card-desc">
                  Build a custom focused test. Answer one question at a time. Track your progress every 5 questions.
                </p>
                {passedQuizzes > 0 && (
                  <span className="mode-card-topic">{passedQuizzes} quizzes completed</span>
                )}
              </div>
              <ChevronRight size={20} className="mode-card-arrow" />
            </button>

          </div>
        </div>
      </div>
    </div>
  );
};
