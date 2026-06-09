import { useState, useEffect } from 'react';
import { Message } from '../components/chat/MessageBubble';

// ─────────────────────────────────────────────
// Types
// ─────────────────────────────────────────────

interface IndustryInsight {
  topic: string;
  tip: string;
}

export type ChatMode = 'overview' | 'deepdive';
export type UserLevel = 'Beginner' | 'Intermediate' | 'Senior';

// ─────────────────────────────────────────────
// Store
// ─────────────────────────────────────────────

export const useChatStore = () => {
  // Overview and Deep Dive maintain completely separate message histories.
  const [overviewMessages, setOverviewMessages] = useState<Message[]>([]);
  const [deepDiveMessages, setDeepDiveMessages] = useState<Message[]>([]);

  const [mode, setMode] = useState<ChatMode>('overview');
  const [selectedLevel, setSelectedLevel] = useState<UserLevel>('Beginner');
  const [isLoading, setIsLoading] = useState(false);

  // Industry insight is mode-scoped so the sidebar reflects the active lesson.
  const [overviewIndustryInsight, setOverviewIndustryInsight] = useState<IndustryInsight | null>(null);
  const [deepDiveIndustryInsight, setDeepDiveIndustryInsight] = useState<IndustryInsight | null>(null);

  // Hydration guard — prevents flash of stale/empty state on first render.
  const [hasHydrated, setHasHydrated] = useState(false);

  // ── Persistence: restore from localStorage ──────────────────────────────
  useEffect(() => {
    const timer = window.setTimeout(() => {
      try {
        const savedOverview = localStorage.getItem('echo_mind_overview_messages');
        const savedDeepDive = localStorage.getItem('echo_mind_deepdive_messages');
        const savedMode = localStorage.getItem('echo_mind_mode');
        const savedLevel = localStorage.getItem('echo_mind_selected_level');
        const savedOverviewInsight = localStorage.getItem('echo_mind_overview_industry_insight');
        const savedDeepDiveInsight = localStorage.getItem('echo_mind_deepdive_industry_insight');

        if (savedOverview) setOverviewMessages(JSON.parse(savedOverview) as Message[]);
        if (savedDeepDive) setDeepDiveMessages(JSON.parse(savedDeepDive) as Message[]);
        if (savedMode === 'overview' || savedMode === 'deepdive') setMode(savedMode);
        if (savedLevel === 'Beginner' || savedLevel === 'Intermediate' || savedLevel === 'Senior') {
          setSelectedLevel(savedLevel);
        }
        if (savedOverviewInsight) setOverviewIndustryInsight(JSON.parse(savedOverviewInsight) as IndustryInsight);
        if (savedDeepDiveInsight) setDeepDiveIndustryInsight(JSON.parse(savedDeepDiveInsight) as IndustryInsight);
      } catch (err) {
        console.error('[useChatStore] Failed to restore from localStorage:', err);
      } finally {
        setHasHydrated(true);
      }
    }, 0);

    return () => window.clearTimeout(timer);
  }, []);

  // ── Persistence: save to localStorage ───────────────────────────────────
  useEffect(() => {
    if (!hasHydrated) return;

    localStorage.setItem('echo_mind_overview_messages', JSON.stringify(overviewMessages));
    localStorage.setItem('echo_mind_deepdive_messages', JSON.stringify(deepDiveMessages));
    localStorage.setItem('echo_mind_mode', mode);
    localStorage.setItem('echo_mind_selected_level', selectedLevel);

    if (overviewIndustryInsight) {
      localStorage.setItem('echo_mind_overview_industry_insight', JSON.stringify(overviewIndustryInsight));
    } else {
      localStorage.removeItem('echo_mind_overview_industry_insight');
    }

    if (deepDiveIndustryInsight) {
      localStorage.setItem('echo_mind_deepdive_industry_insight', JSON.stringify(deepDiveIndustryInsight));
    } else {
      localStorage.removeItem('echo_mind_deepdive_industry_insight');
    }
  }, [
    hasHydrated,
    overviewMessages,
    deepDiveMessages,
    mode,
    selectedLevel,
    overviewIndustryInsight,
    deepDiveIndustryInsight,
  ]);

  // ── Derived active-mode helpers ──────────────────────────────────────────
  const activeMessages = mode === 'overview' ? overviewMessages : deepDiveMessages;
  const activeIndustryInsight = mode === 'overview' ? overviewIndustryInsight : deepDiveIndustryInsight;

  const setMessagesForMode = (
    targetMode: ChatMode,
    updater: (prev: Message[]) => Message[],
  ) => {
    if (targetMode === 'overview') {
      setOverviewMessages(updater);
    } else {
      setDeepDiveMessages(updater);
    }
  };

  const setInsightForMode = (targetMode: ChatMode, value: IndustryInsight | null) => {
    if (targetMode === 'overview') {
      setOverviewIndustryInsight(value);
    } else {
      setDeepDiveIndustryInsight(value);
    }
  };

  // ── sendMessage ──────────────────────────────────────────────────────────
  /**
   * Sends the user message to /api/chat, appends both the user message and the
   * AI reply into the correct mode-scoped history, and updates the industry insight.
   * Quiz/mastery evaluation is handled separately by useTestStore — not here.
   */
  const sendMessage = async (content: string) => {
    const activeMode = mode;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: 'user',
      content,
    };

    setMessagesForMode(activeMode, (prev) => [...prev, userMsg]);
    setIsLoading(true);

    try {
      const requestMessages = [...activeMessages, userMsg].map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: requestMessages,
          mode: activeMode,
          userLevel: selectedLevel,
        }),
      });

      if (!response.ok) throw new Error(`Chat API error: ${response.status}`);

      const data = await response.json() as {
        response?: string;
        progress_update?: number;
        quiz_question?: string;
        topic_title?: string;
        industry_insight?: string;
      };

      // ── Append AI reply to the correct history ──
      const aiMsg: Message = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.response ?? 'I could not generate a response just now.',
      };
      setMessagesForMode(activeMode, (prev) => [...prev, aiMsg]);

      // ── Update industry insight (mode-scoped) ──
      if (typeof data.industry_insight === 'string' && data.industry_insight.trim()) {
        setInsightForMode(activeMode, {
          topic: typeof data.topic_title === 'string' && data.topic_title.trim()
            ? data.topic_title.trim()
            : 'Current Topic',
          tip: data.industry_insight.trim(),
        });
      }

    } catch (err) {
      console.error('[useChatStore] sendMessage failed:', err);
      setMessagesForMode(activeMode, (prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'There was an error communicating with the AI mentor. Please check your API key and connection.',
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  // ── clearHistory ─────────────────────────────────────────────────────────
  const clearHistory = () => {
    setOverviewMessages([]);
    setDeepDiveMessages([]);
    setOverviewIndustryInsight(null);
    setDeepDiveIndustryInsight(null);
  };

  // ─────────────────────────────────────────────
  // Public API
  // ─────────────────────────────────────────────
  return {
    // Chat state
    messages: activeMessages,
    overviewMessages,
    deepDiveMessages,
    mode,
    setMode,

    // User preferences
    selectedLevel,
    setSelectedLevel,

    // Async status
    isLoading,
    hasHydrated,

    // Enrichment data (view-agnostic; UI can choose how to render)
    industryInsight: activeIndustryInsight,

    // Actions
    sendMessage,
    clearHistory,
  };
};
