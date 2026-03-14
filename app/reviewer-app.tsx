"use client";

import { useEffect, useMemo, useState } from "react";
import { questionBank, topicDefinitions, type Difficulty } from "./data/reviewer-data";
import { AnalyticsSection } from "./components/reviewer/sections/AnalyticsSection";
import { DashboardSection } from "./components/reviewer/sections/DashboardSection";
import { ExamSection } from "./components/reviewer/sections/ExamSection";
import { HomeHeroStats, HomeSection } from "./components/reviewer/sections/HomeSection";
import { MockSection } from "./components/reviewer/sections/MockSection";
import { PracticeSection } from "./components/reviewer/sections/PracticeSection";
import { RoadmapSection } from "./components/reviewer/sections/RoadmapSection";
import { TopicsSection } from "./components/reviewer/sections/TopicsSection";
import { clamp, createMixedSet, percentage, viewLabels } from "./lib/reviewer/session";
import { readStoredState, storageKey } from "./lib/reviewer/storage";
import type { SavedAnswer, SessionQuestion, TopicStat, View } from "./lib/reviewer/types";

export function ReviewerApp() {
  const [hasHydrated, setHasHydrated] = useState(false);
  const [activeView, setActiveView] = useState<View>("home");
  const [answers, setAnswers] = useState<SavedAnswer[]>([]);
  const [recentScores, setRecentScores] = useState<number[]>([]);
  const [practiceTopic, setPracticeTopic] = useState<string>("all");
  const [practiceDifficulty, setPracticeDifficulty] = useState<Difficulty | "all">("all");
  const [practiceHistory, setPracticeHistory] = useState<string[]>([]);
  const [practiceQuestion, setPracticeQuestion] = useState<SessionQuestion | null>(null);
  const [practiceSelection, setPracticeSelection] = useState<number | null>(null);
  const [practiceReveal, setPracticeReveal] = useState(false);
  const [topicFocus, setTopicFocus] = useState<string>(topicDefinitions[0]?.id ?? "basic-it");
  const [examQuestions, setExamQuestions] = useState<SessionQuestion[]>([]);
  const [examAnswers, setExamAnswers] = useState<Record<string, number>>({});
  const [examSubmitted, setExamSubmitted] = useState(false);
  const [examTimerEnabled, setExamTimerEnabled] = useState(true);
  const [examSecondsLeft, setExamSecondsLeft] = useState(45 * 60);
  const [mockQuestions, setMockQuestions] = useState<SessionQuestion[]>([]);
  const [mockAnswers, setMockAnswers] = useState<Record<string, number>>({});
  const [mockSubmitted, setMockSubmitted] = useState(false);
  const [mockTimerEnabled, setMockTimerEnabled] = useState(true);
  const [mockSecondsLeft, setMockSecondsLeft] = useState(100 * 60);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      const stored = readStoredState();
      setAnswers(stored.answers);
      setRecentScores(stored.recentScores);
      setPracticeQuestion(createMixedSet(1, { difficulty: "all" })[0] ?? null);
      setHasHydrated(true);
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;

    window.localStorage.setItem(
      storageKey,
      JSON.stringify({
        answers,
        recentScores,
      }),
    );
  }, [answers, hasHydrated, recentScores]);

  useEffect(() => {
    if (!examQuestions.length || examSubmitted || !examTimerEnabled) return;

    const timer = window.setInterval(() => {
      setExamSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setExamSubmitted(true);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [examQuestions.length, examSubmitted, examTimerEnabled]);

  useEffect(() => {
    if (!mockQuestions.length || mockSubmitted || !mockTimerEnabled) return;

    const timer = window.setInterval(() => {
      setMockSecondsLeft((current) => {
        if (current <= 1) {
          window.clearInterval(timer);
          setMockSubmitted(true);
          return 0;
        }

        return current - 1;
      });
    }, 1000);

    return () => window.clearInterval(timer);
  }, [mockQuestions.length, mockSubmitted, mockTimerEnabled]);

  const topicStats = useMemo<TopicStat[]>(() => {
    return topicDefinitions.map((topic) => {
      const topicAnswers = answers.filter((answer) => answer.topicId === topic.id);
      const correct = topicAnswers.filter((answer) => answer.correct).length;
      return {
        topic,
        attempts: topicAnswers.length,
        correct,
        accuracy: percentage(correct, topicAnswers.length),
      };
    });
  }, [answers]);

  const totalAnswered = answers.length;
  const totalCorrect = answers.filter((answer) => answer.correct).length;
  const overallAccuracy = percentage(totalCorrect, totalAnswered);
  const weakTopics = [...topicStats].filter((entry) => entry.attempts > 0).sort((a, b) => a.accuracy - b.accuracy).slice(0, 3);
  const strongTopics = [...topicStats].filter((entry) => entry.attempts > 0).sort((a, b) => b.accuracy - a.accuracy).slice(0, 3);
  const untouchedTopics = topicStats.filter((entry) => entry.attempts === 0).slice(0, 3);
  const recommendedTopic = weakTopics[0]?.topic ?? untouchedTopics[0]?.topic ?? topicDefinitions[0];
  const readiness = clamp(Math.round(overallAccuracy * 0.65 + Math.min(totalAnswered, 160) * 0.2), 12, 97);

  const examScore = useMemo(() => {
    if (!examSubmitted || !examQuestions.length) return null;
    const correct = examQuestions.filter((question) => examAnswers[question.id] === question.sessionAnswerIndex).length;
    return { correct, total: examQuestions.length, percent: percentage(correct, examQuestions.length) };
  }, [examAnswers, examQuestions, examSubmitted]);

  const mockScore = useMemo(() => {
    if (!mockSubmitted || !mockQuestions.length) return null;
    const correct = mockQuestions.filter((question) => mockAnswers[question.id] === question.sessionAnswerIndex).length;
    return { correct, total: mockQuestions.length, percent: percentage(correct, mockQuestions.length) };
  }, [mockAnswers, mockQuestions, mockSubmitted]);

  const topicReview = topicDefinitions.find((topic) => topic.id === topicFocus) ?? topicDefinitions[0];
  const topicReviewQuestions = useMemo(
    () => createMixedSet(3, { topicId: topicReview.id, excludeIds: practiceHistory.slice(-10) }),
    [practiceHistory, topicReview.id],
  );

  function recordAnswer(question: SessionQuestion, selectedIndex: number, mode: SavedAnswer["mode"]) {
    setAnswers((current) => [
      ...current,
      {
        questionId: question.id,
        topicId: question.topicId,
        correct: selectedIndex === question.sessionAnswerIndex,
        difficulty: question.difficulty,
        mode,
        timestamp: Date.now(),
      },
    ]);
  }

  function generatePracticeQuestion(nextTopic = practiceTopic, nextDifficulty = practiceDifficulty) {
    return (
      createMixedSet(1, {
        topicId: nextTopic === "all" ? undefined : nextTopic,
        difficulty: nextDifficulty,
        excludeIds: practiceHistory.slice(-25),
      })[0] ?? null
    );
  }

  function loadNextPracticeQuestion() {
    if (practiceQuestion) {
      setPracticeHistory((current) => [...current, practiceQuestion.id]);
    }
    setPracticeSelection(null);
    setPracticeReveal(false);
    setPracticeQuestion(generatePracticeQuestion());
  }

  function submitPracticeAnswer() {
    if (!practiceQuestion || practiceSelection === null || practiceReveal) return;
    recordAnswer(practiceQuestion, practiceSelection, "practice");
    setPracticeReveal(true);
  }

  function startExam() {
    setExamQuestions(createMixedSet(30, { excludeIds: practiceHistory.slice(-30) }));
    setExamAnswers({});
    setExamSubmitted(false);
    setExamSecondsLeft(45 * 60);
    setActiveView("exam");
  }

  function submitExam() {
    if (!examQuestions.length || examSubmitted) return;
    const correct = examQuestions.filter((question) => examAnswers[question.id] === question.sessionAnswerIndex).length;
    const score = percentage(correct, examQuestions.length);
    setExamSubmitted(true);
    setRecentScores((current) => [score, ...current].slice(0, 10));
    setAnswers((current) => [
      ...current,
      ...examQuestions.map((question) => ({
        questionId: question.id,
        topicId: question.topicId,
        correct: examAnswers[question.id] === question.sessionAnswerIndex,
        difficulty: question.difficulty,
        mode: "exam" as const,
        timestamp: Date.now(),
      })),
    ]);
  }

  function startMock() {
    setMockQuestions(createMixedSet(100, { excludeIds: practiceHistory.slice(-100) }));
    setMockAnswers({});
    setMockSubmitted(false);
    setMockSecondsLeft(100 * 60);
    setActiveView("mock");
  }

  function submitMock() {
    if (!mockQuestions.length || mockSubmitted) return;
    const correct = mockQuestions.filter((question) => mockAnswers[question.id] === question.sessionAnswerIndex).length;
    const score = percentage(correct, mockQuestions.length);
    setMockSubmitted(true);
    setRecentScores((current) => [score, ...current].slice(0, 10));
    setAnswers((current) => [
      ...current,
      ...mockQuestions.map((question) => ({
        questionId: question.id,
        topicId: question.topicId,
        correct: mockAnswers[question.id] === question.sessionAnswerIndex,
        difficulty: question.difficulty,
        mode: "mock" as const,
        timestamp: Date.now(),
      })),
    ]);
  }

  function openTopicReview(topicId: string) {
    setTopicFocus(topicId);
    setActiveView("topics");
  }

  function renderActiveSection() {
    if (activeView === "home") {
      return (
        <HomeSection
          recentScores={recentScores}
          recommendedTopic={recommendedTopic}
          weakTopics={weakTopics}
          topicStats={topicStats}
          onOpenPractice={() => setActiveView("practice")}
          onStartExam={startExam}
          onStartMock={startMock}
          onReviewTopic={openTopicReview}
        />
      );
    }

    if (activeView === "dashboard") {
      return (
        <DashboardSection
          totalAnswered={totalAnswered}
          totalCorrect={totalCorrect}
          readiness={readiness}
          topicStats={topicStats}
          weakTopics={weakTopics}
          strongTopics={strongTopics}
          recommendedTopic={recommendedTopic}
          onOpenAnalytics={() => setActiveView("analytics")}
        />
      );
    }

    if (activeView === "practice" && practiceQuestion) {
      return (
        <PracticeSection
          practiceTopic={practiceTopic}
          practiceDifficulty={practiceDifficulty}
          practiceQuestion={practiceQuestion}
          practiceSelection={practiceSelection}
          practiceReveal={practiceReveal}
          topics={topicDefinitions}
          onChangeTopic={(nextTopic) => {
            setPracticeTopic(nextTopic);
            setPracticeSelection(null);
            setPracticeReveal(false);
            setPracticeQuestion(generatePracticeQuestion(nextTopic, practiceDifficulty));
          }}
          onChangeDifficulty={(nextDifficulty) => {
            setPracticeDifficulty(nextDifficulty);
            setPracticeSelection(null);
            setPracticeReveal(false);
            setPracticeQuestion(generatePracticeQuestion(practiceTopic, nextDifficulty));
          }}
          onSelectAnswer={setPracticeSelection}
          onSubmit={submitPracticeAnswer}
          onShowAnswer={() => setPracticeReveal(true)}
          onNext={loadNextPracticeQuestion}
        />
      );
    }

    if (activeView === "exam") {
      return (
        <ExamSection
          examQuestions={examQuestions}
          examAnswers={examAnswers}
          examSubmitted={examSubmitted}
          examTimerEnabled={examTimerEnabled}
          examSecondsLeft={examSecondsLeft}
          examScore={examScore}
          onStartExam={startExam}
          onSubmitExam={submitExam}
          onSelectAnswer={(questionId, value) => setExamAnswers((current) => ({ ...current, [questionId]: value }))}
          onToggleTimer={() => setExamTimerEnabled((current) => !current)}
        />
      );
    }

    if (activeView === "topics") {
      return (
        <TopicsSection
          topics={topicDefinitions}
          topicFocus={topicFocus}
          topicReview={topicReview}
          topicReviewQuestions={topicReviewQuestions}
          onSelectTopic={setTopicFocus}
        />
      );
    }

    if (activeView === "mock") {
      return (
        <MockSection
          mockQuestions={mockQuestions}
          mockAnswers={mockAnswers}
          mockSubmitted={mockSubmitted}
          mockTimerEnabled={mockTimerEnabled}
          mockSecondsLeft={mockSecondsLeft}
          mockScore={mockScore}
          weakTopics={weakTopics}
          onStartMock={startMock}
          onSubmitMock={submitMock}
          onSelectAnswer={(questionId, value) => setMockAnswers((current) => ({ ...current, [questionId]: value }))}
          onToggleTimer={() => setMockTimerEnabled((current) => !current)}
        />
      );
    }

    if (activeView === "roadmap") {
      return <RoadmapSection />;
    }

    return <AnalyticsSection topicStats={topicStats} recentScores={recentScores} weakTopics={weakTopics} strongTopics={strongTopics} readiness={readiness} />;
  }

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#183449_0%,#09131a_38%,#05080c_100%)] text-slate-100">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <header className="rounded-[2rem] border border-white/10 bg-white/6 p-6 backdrop-blur">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <div className="mb-3 inline-flex rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs uppercase tracking-[0.3em] text-cyan-200">
                ITPEC IT Passport Reviewer
              </div>
              <h1 className="font-serif text-4xl tracking-tight text-white sm:text-5xl">
                Recovery-focused exam training built around the local IP question archive.
              </h1>
              <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
                Practice one question at a time, run randomized 30-question sets, simulate a full
                100-question mock exam, and use topic analytics to target the weak areas that kept
                you from passing before.
              </p>
            </div>
            <HomeHeroStats
              overallAccuracy={overallAccuracy}
              readiness={readiness}
              totalAnswered={totalAnswered}
              questionBankSize={questionBank.length}
            />
          </div>
        </header>

        <nav className="mt-6 grid gap-2 rounded-[1.6rem] border border-white/10 bg-slate-950/40 p-2 sm:grid-cols-3 lg:grid-cols-8">
          {(Object.keys(viewLabels) as View[]).map((view) => (
            <button
              key={view}
              className={`rounded-2xl px-3 py-3 text-sm transition ${
                activeView === view ? "bg-cyan-300 text-slate-950" : "bg-white/4 text-slate-300 hover:bg-white/10 hover:text-white"
              }`}
              onClick={() => setActiveView(view)}
              type="button"
            >
              {viewLabels[view]}
            </button>
          ))}
        </nav>

        <main className="mt-6 space-y-6">{renderActiveSection()}</main>
      </div>
    </div>
  );
}
