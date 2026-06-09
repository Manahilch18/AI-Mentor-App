'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Dashboard } from '@/components/layout/Dashboard';
import { ChatContainer } from '@/components/chat/ChatContainer';
import { useChatStore } from '@/hooks/useChatStore';
import { useTestStore } from '@/hooks/useTestStore';
import { TestArena } from '@/components/TestArena';
import { QuizCard } from '@/components/QuizCard';
import styles from './page.module.css';

type ActiveView = 'landing' | 'dashboard' | 'chat' | 'arena';

export default function Home() {
  const [activeView, setActiveView] = useState<ActiveView>('landing');
  const {
    messages,
    mode,
    setMode,
    selectedLevel,
    setSelectedLevel,
    sendMessage,
    isLoading,
    industryInsight,
    hasHydrated,
  } = useChatStore();
  const testStore = useTestStore();

  const progressPercentage = Math.min(100, (testStore.testHistory.length / 5) * 100) || 0;
  const passedQuizzes = testStore.testHistory.filter(h => h.feedback.score >= 3).length || 0;

  if (activeView === 'landing') {
    return (
      <div className={styles.freshLandingContainer}>
        {/* Navigation */}
        <nav className={styles.navBar}>
          <div className={styles.navContent}>
            <div className={styles.logo}>Echo Mind</div>
            <div className={styles.navMenu}>
              <a href="#features" className={styles.navItem}>Features</a>
              <button className={styles.ctaNav} onClick={() => setActiveView('dashboard')}>
                Start Free Trial
              </button>
            </div>
          </div>
        </nav>

        {/* Hero Section */}
        <section className={styles.freshHero}>
          <div className={styles.heroBackground}>
            <div className={styles.gradientOrb1}></div>
            <div className={styles.gradientOrb2}></div>
          </div>

          <div className={styles.heroContent}>
            <span className={styles.heroTag}>🚀 AI-Powered Learning</span>
            <h1 className={styles.heroTitle}>
              Your Personal <span className={styles.gradient}>AI Mentor</span> Awaits
            </h1>
            <p className={styles.heroSubtitle}>
              Master any skill with personalized guidance from advanced AI. From beginner to expert, Echo Mind adapts to your learning style and pace.
            </p>
            <div className={styles.heroCTA}>
              <button className={styles.btnPrimary} onClick={() => setActiveView('dashboard')}>
                Begin Your Journey
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className={styles.featuresSection}>
          <div className={styles.sectionTitle}>
            <h2>Powerful Features</h2>
            <p>Everything you need to learn faster and better</p>
          </div>

          <div className={styles.featureGrid}>
            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>psychology</span>
              <h3>AI Mentorship</h3>
              <p>Get real-time guidance from intelligent mentors that understand your learning goals and adapt to your pace.</p>
            </div>

            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>lightning_bolt</span>
              <h3>Instant Feedback</h3>
              <p>Receive immediate, actionable feedback on your progress with detailed explanations and improvement tips.</p>
            </div>

            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>trending_up</span>
              <h3>Progress Tracking</h3>
              <p>Watch your skills grow with beautiful dashboards that show your learning trajectory and achievements.</p>
            </div>

            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>quiz</span>
              <h3>Interactive Quizzes</h3>
              <p>Test your knowledge with adaptive quizzes that challenge you at just the right level.</p>
            </div>

            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>lock</span>
              <h3>Private & Secure</h3>
              <p>Your learning data is encrypted and never shared. Complete privacy for your educational journey.</p>
            </div>

            <div className={styles.featureCard}>
              <span className={`${styles.featureIcon} material-symbols-outlined`}>schedule</span>
              <h3>Learn Anywhere</h3>
              <p>Access your mentor anytime, anywhere. Seamless learning across all your devices.</p>
            </div>
          </div>

          <div className={styles.statsSection}>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>12K+</div>
              <div className={styles.statLabel}>Active Learners</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>500+</div>
              <div className={styles.statLabel}>Topics Available</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>98%</div>
              <div className={styles.statLabel}>Satisfaction Rate</div>
            </div>
            <div className={styles.statItem}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>AI Support</div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className={styles.footer} style={{ marginTop: '4rem' }}>
          <div className={styles.footerInner}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <span style={{ color: 'white', fontWeight: 'bold', fontSize: '1.25rem' }}>Echo Mind</span>
              <p style={{ color: '#71717a', maxWidth: '20rem', lineHeight: '1.6' }}>Transform your learning with AI-powered mentorship designed for the modern world.</p>
              <p style={{ color: '#52525b', fontSize: '0.75rem', marginTop: '0.5rem' }}>© 2024 Echo Mind AI. All rights reserved.</p>
            </div>
            <div style={{ display: 'flex', gap: '4rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ color: 'white', fontWeight: 600 }}>Product</span>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>Features</a>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>Pricing</a>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>Security</a>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <span style={{ color: 'white', fontWeight: 600 }}>Company</span>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>About</a>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>Blog</a>
                <a href="#" style={{ color: '#71717a', textDecoration: 'none', fontSize: '0.9rem' }}>Careers</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    );
  }

  return (
    <main className="app-layout">
      <Sidebar
        currentTopic={industryInsight?.topic ?? 'React Fundamentals'}
        progressPercentage={progressPercentage}
        passedQuizzes={passedQuizzes}
        selectedLevel={selectedLevel}
        setSelectedLevel={setSelectedLevel}
        activeView={activeView as Extract<ActiveView, 'dashboard' | 'chat' | 'arena'>}
        onChangeView={setActiveView as any}
      />
      <div className="main-content">
        {activeView === 'dashboard' && (
          <Dashboard
            currentTopic={industryInsight?.topic ?? 'React Fundamentals'}
            progressPercentage={progressPercentage}
            passedQuizzes={passedQuizzes}
            selectedLevel={selectedLevel}
            onGoToChat={() => setActiveView('chat')}
            onGoToArena={() => setActiveView('arena')}
          />
        )}

        {activeView === 'chat' && (
          <ChatContainer
            messages={messages}
            mode={mode}
            setMode={setMode}
            onSendMessage={sendMessage}
            isLoading={isLoading}
            hasHydrated={hasHydrated}
            industryInsight={industryInsight}
          />
        )}

        {activeView === 'arena' && (
          <div className="test-view-layout">
            <TestArena store={testStore} userLevel={selectedLevel} />
            {testStore.currentQuestion ? (
              <aside className="quiz-panel">
                <QuizCard
                  key={testStore.currentQuestion.id}
                  mode={mode}
                  question={testStore.currentQuestion.prompt}
                  onSubmit={async (answer) => { await testStore.submitAnswer(answer, selectedLevel); }}
                  isSubmitting={testStore.questionStatus === 'submitting'}
                  result={
                    testStore.currentFeedback
                      ? {
                          ...testStore.currentFeedback,
                          question: testStore.currentQuestion.prompt,
                          answer: testStore.draftAnswer,
                        }
                      : null
                  }
                  onCloseResult={testStore.goToNextQuestion}
                />
              </aside>
            ) : null}
          </div>
        )}
      </div>
    </main>
  );
}
