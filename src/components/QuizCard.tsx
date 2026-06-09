'use client';

import React, { useState } from 'react';
import { Brain, LoaderCircle, Sparkles, X } from 'lucide-react';
import './QuizCard.css';

export interface MasteryFeedback {
  score: number;
  answer: string;
  question: string;
  didWell: string;
  missed: string;
  bigTechUsage: string;
}

interface QuizCardProps {
  mode: 'overview' | 'deepdive';
  question: string;
  onSubmit: (answer: string) => Promise<void>;
  isSubmitting: boolean;
  result: MasteryFeedback | null;
  onCloseResult: () => void;
}

export const QuizCard: React.FC<QuizCardProps> = ({
  mode,
  question,
  onSubmit,
  isSubmitting,
  result,
  onCloseResult,
}) => {
  const [answer, setAnswer] = useState('');

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();

    if (!answer.trim() || isSubmitting) {
      return;
    }

    await onSubmit(answer.trim());
    setAnswer('');
  };

  return (
    <>
      <section className="quiz-card glass animate-message">
        <div className="quiz-card-header">
          <div className="quiz-card-badge">
            <Brain size={16} />
            <span>{mode === 'overview' ? 'Quick Quiz' : 'Problem-Solving Challenge'}</span>
          </div>
          <div className="quiz-card-pulse">
            <Sparkles size={15} />
          </div>
        </div>

        <p className="quiz-card-label">
          {mode === 'overview'
            ? 'Overview Mode active hai. Simple example-based chhota quiz solve karo:'
            : 'Deep Dive Mode active hai. Ab is harder technical task se apni understanding test karo:'}
        </p>
        <h3 className="quiz-card-question">{question}</h3>

        <form className="quiz-card-form" onSubmit={handleSubmit}>
          <textarea
            value={answer}
            onChange={(event) => setAnswer(event.target.value)}
            placeholder={
              mode === 'overview'
                ? 'Simple example ke saath chhota jawab likho...'
                : 'Technical reasoning ke saath apna detailed solution likho...'
            }
            className="quiz-card-textarea"
            rows={5}
            disabled={isSubmitting}
          />
          <button
            type="submit"
            className="quiz-card-submit"
            disabled={!answer.trim() || isSubmitting}
          >
            {isSubmitting ? (
              <>
                <LoaderCircle size={16} className="quiz-card-spinner" />
                Evaluating...
              </>
            ) : (
              'Check Mastery'
            )}
          </button>
        </form>
      </section>

      {result ? (
        <div className="mastery-modal-backdrop" role="presentation" onClick={onCloseResult}>
          <div
            className="mastery-modal glass animate-message"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mastery-modal-title"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="mastery-modal-close"
              onClick={onCloseResult}
              aria-label="Close mastery feedback"
            >
              <X size={18} />
            </button>

            <div className="mastery-modal-topline">
              <span className="mastery-modal-chip">Mastery Score</span>
              <div className="mastery-modal-score">{result.score}/10</div>
            </div>

            <h3 id="mastery-modal-title" className="mastery-modal-title">
              Feedback on your solution
            </h3>

            <div className="mastery-modal-section">
              <p className="mastery-modal-section-label">Challenge</p>
              <p className="mastery-modal-copy">{result.question}</p>
            </div>

            <div className="mastery-modal-section">
              <p className="mastery-modal-section-label">Your answer</p>
              <p className="mastery-modal-copy">{result.answer}</p>
            </div>

            <div className="mastery-modal-section">
              <p className="mastery-modal-section-label">AI feedback</p>
              <ul className="mastery-modal-list">
                <li className="mastery-modal-copy">
                  <strong>What you did well:</strong> {result.didWell}
                </li>
                <li className="mastery-modal-copy">
                  <strong>What you missed:</strong> {result.missed}
                </li>
                <li className="mastery-modal-copy">
                  <strong>How this is used in Big Tech companies (Google/Amazon):</strong> {result.bigTechUsage}
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : null}
    </>
  );
};
