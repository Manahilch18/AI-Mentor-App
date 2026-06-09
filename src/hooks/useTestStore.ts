import { useState } from 'react';

export type TestDifficulty = 'Easy' | 'Medium' | 'Hard';
type QuestionStatus = 'idle' | 'submitting' | 'revealed';

interface TestQuestion {
  id: string;
  prompt: string;
}

export interface QuestionFeedback {
  score: number;
  didWell: string;
  missed: string;
  bigTechUsage: string;
}

export interface TestResult {
  question: string;
  answer: string;
  feedback: QuestionFeedback;
}

const QUESTION_TEMPLATES: Record<TestDifficulty, string[]> = {
  Easy: [
    'Explain the core idea of {topic} in simple terms and give one beginner-friendly example.',
    'What problem does {topic} solve, and when would you choose it in a small project?',
    'Describe one common mistake a beginner makes with {topic} and how to avoid it.',
    'Walk through a simple workflow where {topic} helps a developer build faster.',
    'If you had to teach {topic} to a new teammate in 2 minutes, what would you say?',
    'Give a real-world example where {topic} improves clarity or maintainability.',
    'What is one sign that someone understands the basics of {topic} well?',
    'Compare {topic} to an easier alternative and explain the tradeoff briefly.',
    'What question would you ask a candidate to confirm they understand {topic} fundamentals?',
    'Name one debugging clue that tells you {topic} is being used incorrectly.',
  ],
  Medium: [
    'Design a medium-sized feature using {topic} and explain the main decisions you would make.',
    'What tradeoffs appear when {topic} is introduced into a growing production app?',
    'Describe how you would debug an issue where {topic} behaves correctly locally but fails in staging.',
    'How would you explain the lifecycle or flow of {topic} during an interview whiteboard discussion?',
    'Pick a realistic team scenario and explain how {topic} affects maintainability.',
    'What metrics or signals would tell you your use of {topic} is working well?',
    'Compare two implementation strategies involving {topic} and defend your choice.',
    'How would you review a pull request that heavily uses {topic}?',
    'Describe an edge case involving {topic} that a mid-level engineer should anticipate.',
    'How would you refactor a messy implementation to use {topic} more effectively?',
  ],
  Hard: [
    'Design a production-grade architecture using {topic}, including tradeoffs, failure modes, and scaling concerns.',
    'How would you justify a complex decision involving {topic} to a senior interview panel?',
    'Describe a difficult incident where poor use of {topic} caused regressions and how you would fix it.',
    'How would you evaluate whether {topic} still fits after the system evolves significantly?',
    'What deep performance or reliability pitfalls can appear with {topic}, and how would you detect them?',
    'Propose a migration plan from a legacy pattern to {topic} in a high-traffic application.',
    'How would you balance developer experience, observability, and long-term maintenance when using {topic}?',
    'Describe an interview task where {topic} interacts with distributed systems or complex data flow.',
    'What design review questions would you ask before approving a critical {topic}-based implementation?',
    'How would you explain the strategic value of {topic} to both engineers and product stakeholders?',
  ],
};

const buildQuestions = (topic: string, difficulty: TestDifficulty): TestQuestion[] => {
  const allTemplates = QUESTION_TEMPLATES[difficulty];
  // Shuffle and pick 5
  const shuffled = [...allTemplates].sort(() => 0.5 - Math.random());
  return shuffled.slice(0, 5).map((template, index) => ({
    id: `${difficulty}-${index + 1}`,
    prompt: template.replaceAll('{topic}', topic),
  }));
};

export const useTestStore = () => {
  const [status, setStatus] = useState<'setup' | 'inProgress' | 'completed'>('setup');
  const [topic, setTopic] = useState('');
  const [difficulty, setDifficulty] = useState<TestDifficulty>('Easy');
  const [questions, setQuestions] = useState<TestQuestion[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  // Per-question evaluation state
  const [questionStatus, setQuestionStatus] = useState<QuestionStatus>('idle');
  const [currentFeedback, setCurrentFeedback] = useState<QuestionFeedback | null>(null);
  const [draftAnswer, setDraftAnswer] = useState('');
  const [testHistory, setTestHistory] = useState<TestResult[]>([]);

  const startTest = (nextTopic: string, nextDifficulty: TestDifficulty) => {
    const normalizedTopic = nextTopic.trim();
    const nextQuestions = buildQuestions(normalizedTopic, nextDifficulty);
    setTopic(normalizedTopic);
    setDifficulty(nextDifficulty);
    setQuestions(nextQuestions);
    setCurrentIndex(0);
    setQuestionStatus('idle');
    setCurrentFeedback(null);
    setDraftAnswer('');
    setTestHistory([]);
    setStatus('inProgress');
  };

  const submitAnswer = async (answer: string) => {
    const currentQuestion = questions[currentIndex];
    if (!currentQuestion || !answer.trim() || questionStatus === 'submitting') return;

    setQuestionStatus('submitting');
    setCurrentFeedback(null);

    try {
      const response = await fetch('/api/mastery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.prompt,
          answer: answer.trim(),
          lessonContext: `Topic: ${topic}. Difficulty: ${difficulty}.`,
          userLevel: 'Intermediate', // Default or passed from UI
        }),
      });

      if (!response.ok) throw new Error('Evaluation failed');

      const data = await response.json();

      const feedback: QuestionFeedback = {
        score: Number(data.mastery_score) || 1,
        didWell: data.what_you_did_well || 'Strong effort shown.',
        missed: data.what_you_missed || 'No gaps returned.',
        bigTechUsage: data.big_tech_usage || 'No Big Tech note returned.',
      };

      setCurrentFeedback(feedback);
      setTestHistory(prev => [...prev, {
        question: currentQuestion.prompt,
        answer: answer.trim(),
        feedback
      }]);
      setQuestionStatus('revealed');
    } catch (err) {
      console.error(err);
      setCurrentFeedback({
        score: 0,
        didWell: 'You attempted the question, which is a great start.',
        missed: 'Evaluation could not be completed. Please check your API key or network.',
        bigTechUsage: 'Unavailable — evaluation failed.',
      });
      setQuestionStatus('revealed');
    }
  };

  const goToNextQuestion = () => {
    const nextIndex = currentIndex + 1;
    if (nextIndex >= questions.length) {
      setStatus('completed');
      return;
    }
    setCurrentIndex(nextIndex);
    setQuestionStatus('idle');
    setCurrentFeedback(null);
    setDraftAnswer('');
  };

  const resetTest = () => {
    setStatus('setup');
    setTopic('');
    setDifficulty('Easy');
    setQuestions([]);
    setCurrentIndex(0);
    setQuestionStatus('idle');
    setCurrentFeedback(null);
    setDraftAnswer('');
    setTestHistory([]);
  };

  const currentQuestion = questions[currentIndex] ?? null;

  return {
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
    submitAnswer: (answer: string, userLevel?: string) => {
      // Overriding submitAnswer to accept userLevel
      const currentQuestion = questions[currentIndex];
      if (!currentQuestion || !answer.trim() || questionStatus === 'submitting') return;

      setQuestionStatus('submitting');
      setCurrentFeedback(null);

      fetch('/api/mastery', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: currentQuestion.prompt,
          answer: answer.trim(),
          lessonContext: `Topic: ${topic}. Difficulty: ${difficulty}.`,
          userLevel: userLevel || 'Intermediate',
        }),
      })
      .then(res => res.json())
      .then(data => {
        const feedback: QuestionFeedback = {
          score: Number(data.mastery_score) || 1,
          didWell: data.what_you_did_well || 'Strong effort shown.',
          missed: data.what_you_missed || 'No gaps returned.',
          bigTechUsage: data.big_tech_usage || 'No Big Tech note returned.',
        };
        setCurrentFeedback(feedback);
        setTestHistory(prev => [...prev, {
          question: currentQuestion.prompt,
          answer: answer.trim(),
          feedback
        }]);
        setQuestionStatus('revealed');
      })
      .catch(err => {
        console.error(err);
        const feedback = {
          score: 0,
          didWell: 'You attempted the question, which is a great start.',
          missed: 'Evaluation could not be completed. Please check your API key or network.',
          bigTechUsage: 'Unavailable — evaluation failed.',
        };
        setCurrentFeedback(feedback);
        setQuestionStatus('revealed');
      });
    },
    goToNextQuestion,
    resetTest,
  };
};
