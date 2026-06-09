'use client';

import React, { useState } from 'react';
import {
  ClipboardCheck,
  RotateCcw,
  Loader2,
  CheckCircle2,
  XCircle,
  ChevronRight,
  Trophy,
  ArrowRight,
  Target,
  Sparkles,
} from 'lucide-react';
import { useTestStore, TestDifficulty } from '@/hooks/useTestStore';
import './TestArena.css';

interface TestArenaProps {
  store: ReturnType<typeof useTestStore>;
  userLevel: string;
}

export const TestArena: React.FC<TestArenaProps> = ({ store, userLevel }) => {
  const {
    status,
    topic,
    difficulty,
    questions,
    currentIndex,
    currentQuestion,
    questionStatus,
    currentFeedback,
    draftAnswer,
    testHistory,
    setDraftAnswer,
    setTopic,
    setDifficulty,
    startTest,
    submitAnswer,
    goToNextQuestion,
    resetTest,
  } = store;

  const [loading, setLoading] = useState(false);

  const handleStart = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;
    startTest(topic, difficulty);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!draftAnswer.trim() || questionStatus === 'submitting') return;
    setLoading(true);
    try {
      await submitAnswer(draftAnswer, userLevel);
    } catch (err) {
      console.error('Submit error in TestArena:', err);
    } finally {
      setLoading(false);
    }
  };

  const isLastQuestion = currentIndex === questions.length - 1;

  // Calculate overall score
  const totalScore = testHistory.reduce((sum, item) => sum + item.feedback.score, 0);
  const averageScore = testHistory.length > 0 ? (totalScore / (testHistory.length * 10)) * 100 : 0;

  return (
    <section className="test-arena">
      <div className="test-arena-scroll">
        <div className="test-arena-shell">
          
          {/* ── Header ── */}
          {status !== 'completed' && (
            <header className="test-arena-header animate-message">
              <div className="test-arena-badge">
                <Target size={16} />
                <span>Test Arena</span>
              </div>
              <h1>Precision Testing: {userLevel} Edition</h1>
              <p>Master {topic || 'new topics'} with industry-grade evaluations.</p>
            </header>
          )}

          {/* ── Setup ── */}
          {status === 'setup' && (
            <form className="test-setup-card glass animate-message" onSubmit={handleStart}>
              <div className="test-field">
                <label htmlFor="test-topic">Focus Topic</label>
                <input
                  id="test-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  placeholder="e.g. Python Basics"
                  className="test-input"
                  required
                />
              </div>

              <div className="test-field">
                <label>Target Difficulty</label>
                <div className="test-difficulty-group">
                  {(['Easy', 'Medium', 'Hard'] as TestDifficulty[]).map((opt) => (
                    <button
                      key={opt}
                      type="button"
                      className={`test-difficulty-btn ${difficulty === opt ? 'active' : ''}`}
                      onClick={() => setDifficulty(opt)}
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>

              <button type="submit" className="test-primary-btn" disabled={!topic.trim()}>
                Initialize Assessment
                <ChevronRight size={18} />
              </button>
            </form>
          )}

          {/* ── Question Flow ── */}
          {status === 'inProgress' && currentQuestion && (
            <div className="test-question-container animate-message">
              <div className="test-question-card glass">
                <div className="test-progress-header">
                  <div className="test-step-indicator">
                    Question {currentIndex + 1} of {questions.length}
                  </div>
                  <div className="test-difficulty-chip">{difficulty}</div>
                </div>
                
                <div className="test-progress-bar">
                  <div 
                    className="test-progress-fill" 
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>

                <h2 className="test-question-text">{currentQuestion.prompt}</h2>

                {questionStatus !== 'revealed' ? (
                  <form className="test-answer-form" onSubmit={handleSubmit}>
                    <textarea
                      value={draftAnswer}
                      onChange={(e) => setDraftAnswer(e.target.value)}
                      placeholder="Type your technical solution here..."
                      className="test-answer-textarea"
                      disabled={questionStatus === 'submitting'}
                    />
                    <button 
                      type="submit" 
                      className="test-primary-btn"
                      disabled={!draftAnswer.trim() || questionStatus === 'submitting' || loading}
                    >
                      {questionStatus === 'submitting' ? (
                        <>
                          <Loader2 size={18} className="spinner" />
                          Analyzing...
                        </>
                      ) : (
                        <>
                          Submit for Evaluation
                          <Sparkles size={18} />
                        </>
                      )}
                    </button>
                  </form>
                ) : (
                  <div className="test-feedback-area animate-feedback">
                    <div className={`test-feedback-score-card ${currentFeedback?.score && currentFeedback.score >= 7 ? 'pass' : 'fail'}`}>
                      <div className="score-main">
                        <span className="score-value">{currentFeedback?.score}/10</span>
                        <span className="score-label">Mastery Score</span>
                      </div>
                      <div className="score-status">
                        {currentFeedback?.score && currentFeedback.score >= 7 ? (
                          <><CheckCircle2 size={20} /> PASSED</>
                        ) : (
                          <><XCircle size={20} /> NEEDS WORK</>
                        )}
                      </div>
                    </div>

                    <div className="test-feedback-details">
                      <div className="feedback-section">
                        <h4>✅ Strengths</h4>
                        <p>{currentFeedback?.didWell}</p>
                      </div>
                      <div className="feedback-section">
                        <h4>🔍 Gaps</h4>
                        <p>{currentFeedback?.missed}</p>
                      </div>
                      <div className="feedback-section premium">
                        <h4>🏢 Industry Context</h4>
                        <p>{currentFeedback?.bigTechUsage}</p>
                      </div>
                    </div>

                    <button 
                      onClick={goToNextQuestion} 
                      className="test-primary-btn"
                    >
                      {isLastQuestion ? 'View Final Summary' : 'Proceed to Next Step'}
                      <ArrowRight size={18} />
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* ── Completion Summary ── */}
          {status === 'completed' && (
            <div className="test-summary-view animate-message">
              <div className="summary-hero glass">
                <div className="summary-icon-box">
                  <Trophy size={48} className="trophy-icon" />
                </div>
                <h2>Assessment Complete</h2>
                <div className="summary-stats">
                  <div className="stat-item">
                    <span className="stat-value">{averageScore.toFixed(0)}%</span>
                    <span className="stat-label">Total Mastery</span>
                  </div>
                  <div className="stat-divider" />
                  <div className="stat-item">
                    <span className="stat-value">{testHistory.length}</span>
                    <span className="stat-label">Questions</span>
                  </div>
                </div>
                <p className="summary-praise">
                  {averageScore >= 80 
                    ? "Exceptional! You've demonstrated senior-level understanding." 
                    : averageScore >= 50 
                    ? "Good progress. Focus on the identified gaps to reach mastery."
                    : "A solid attempt. Revisit the fundamentals and try again."}
                </p>
              </div>

              <div className="history-list">
                <h3>Detailed Performance Breakdown</h3>
                {testHistory.map((item, idx) => (
                  <div key={idx} className="history-card glass">
                    <div className="history-header">
                      <span className="history-number">#{idx + 1}</span>
                      <span className={`history-score-chip ${item.feedback.score >= 7 ? 'pass' : 'fail'}`}>
                        {item.feedback.score}/10
                      </span>
                    </div>
                    <p className="history-question">{item.question}</p>
                    <div className="history-footer">
                      <details>
                        <summary>View Evaluation Details</summary>
                        <div className="details-content">
                          <p><strong>Your Answer:</strong> {item.answer}</p>
                          <p><strong>Gaps:</strong> {item.feedback.missed}</p>
                        </div>
                      </details>
                    </div>
                  </div>
                ))}
              </div>

              <div className="summary-actions">
                <button onClick={resetTest} className="test-primary-btn">
                  <RotateCcw size={18} />
                  Restart Assessment
                </button>
                <button onClick={() => window.location.href = '/'} className="test-secondary-btn">
                  Return to Mentor
                </button>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
