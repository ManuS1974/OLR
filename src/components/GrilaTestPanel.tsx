import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  Award,
  Shuffle,
  Square,
  Play,
  AlertTriangle,
} from 'lucide-react';
import {
  GRILA_TEST_QUESTIONS,
  GrilaQuestion,
  getGrilaQuestionSource,
} from '../data/grilaTestData';
import { SectionId } from '../data/romanianHistoryData';

export interface SubmittedGrilaSnapshot {
  questionIds: number[];
  selections: Record<number, number[]>;
  endReason: 'normal' | 'stop' | 'timeout';
  usedIds?: number[];
}

interface GrilaTestPanelProps {
  onJumpToPassage?: (
    targetSection: SectionId,
    subAnchor: string | undefined,
    matchText: string,
    fromQuestionId?: number
  ) => void;
  onTestInProgressChange?: (inProgress: boolean) => void;
  resetNonce?: number;
  savedSnapshot?: SubmittedGrilaSnapshot | null;
  onPersistSubmittedSnapshot?: (
    snapshot: SubmittedGrilaSnapshot | null
  ) => void;
  returnToQuestionId?: number | null;
  onReturnScrollHandled?: () => void;
}

const OPTION_LETTERS = ['a', 'b', 'c', 'd', 'e'] as const;
const TEST_SIZE = 18;

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawTestFromBank(
  bank: GrilaQuestion[],
  usedIds: Set<number>
): { selected: GrilaQuestion[]; nextUsedIds: Set<number> } {
  const unseen = shuffleArray(bank.filter((q) => !usedIds.has(q.id)));

  if (unseen.length >= TEST_SIZE) {
    const chosen = unseen.slice(0, TEST_SIZE);
    const updated = new Set(usedIds);
    chosen.forEach((q) => updated.add(q.id));
    return { selected: chosen, nextUsedIds: updated };
  }

  const chosenIds = new Set(unseen.map((q) => q.id));
  const poolRest = shuffleArray(bank.filter((q) => !chosenIds.has(q.id)));
  const needed = TEST_SIZE - unseen.length;
  const topUp = poolRest.slice(0, needed);
  const combined = shuffleArray([...unseen, ...topUp]);

  const freshUsed = new Set<number>();
  combined.forEach((q) => freshUsed.add(q.id));
  return { selected: combined, nextUsedIds: freshUsed };
}

export function estimateTestMinutes(questions: GrilaQuestion[]): number {
  let totalSeconds = 0;
  for (const q of questions) {
    const allText = [q.question, ...q.options].join(' ');
    const wordCount = allText.trim().split(/\s+/).filter(Boolean).length;
    const readingSec = wordCount / 2.2;
    const thinkingSec = q.correctIndices.length === 2 ? 24 : 18;
    const tickAndReviewSec = q.correctIndices.length === 2 ? 16 : 12;
    totalSeconds += readingSec + thinkingSec + tickAndReviewSec;
  }
  return Math.max(15, Math.min(35, Math.ceil(totalSeconds / 60)));
}

export function calculateQuestionScore(
  question: GrilaQuestion,
  selected: number[]
): number {
  const uniqueSelected = Array.from(new Set(selected));
  if (uniqueSelected.length === 0) return 0;

  const hasWrong = uniqueSelected.some(
    (idx) => !question.correctIndices.includes(idx)
  );
  if (hasWrong) return 0;

  if (question.correctIndices.length === 1) {
    return uniqueSelected.length === 1 &&
      uniqueSelected[0] === question.correctIndices[0]
      ? 5
      : 0;
  }

  const correctHits = uniqueSelected.filter((idx) =>
    question.correctIndices.includes(idx)
  ).length;
  return correctHits * 2.5;
}

function formatTimer(totalSec: number): string {
  const safe = Math.max(0, totalSec);
  const mins = Math.floor(safe / 60);
  const secs = safe % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

type TestPhase = 'ready' | 'running' | 'submitted';
type ScoreBucket = 'full' | 'partial' | 'zero';

function restoreQuestionsFromSnapshot(
  snapshot: SubmittedGrilaSnapshot | null | undefined
): GrilaQuestion[] | null {
  if (
    !snapshot ||
    !Array.isArray(snapshot.questionIds) ||
    snapshot.questionIds.length === 0
  ) {
    return null;
  }
  const byId = new Map(GRILA_TEST_QUESTIONS.map((q) => [q.id, q]));
  const restored = snapshot.questionIds
    .map((id) => byId.get(id))
    .filter((q): q is GrilaQuestion => Boolean(q));
  return restored.length > 0 ? restored : null;
}

export const GrilaTestPanel: React.FC<GrilaTestPanelProps> = ({
  onJumpToPassage,
  onTestInProgressChange,
  resetNonce = 0,
  savedSnapshot = null,
  onPersistSubmittedSnapshot,
  returnToQuestionId = null,
  onReturnScrollHandled,
}) => {
  const restoredOnMountRef = useRef<
    | {
        questions: GrilaQuestion[];
        selections: Record<number, number[]>;
        endReason: 'normal' | 'stop' | 'timeout';
        usedIds: Set<number>;
      }
    | null
    | undefined
  >(undefined);

  if (restoredOnMountRef.current === undefined) {
    const restoredQuestions = restoreQuestionsFromSnapshot(savedSnapshot);
    if (restoredQuestions && savedSnapshot) {
      restoredOnMountRef.current = {
        questions: restoredQuestions,
        selections: savedSnapshot.selections ?? {},
        endReason: savedSnapshot.endReason ?? 'normal',
        usedIds: new Set(
          savedSnapshot.usedIds && savedSnapshot.usedIds.length > 0
            ? savedSnapshot.usedIds
            : restoredQuestions.map((q) => q.id)
        ),
      };
    } else {
      restoredOnMountRef.current = null;
    }
  }

  const usedIdsRef = useRef<Set<number>>(
    restoredOnMountRef.current?.usedIds ?? new Set()
  );
  const [questions, setQuestions] = useState<GrilaQuestion[]>(() => {
    if (restoredOnMountRef.current) {
      return restoredOnMountRef.current.questions;
    }
    const { selected, nextUsedIds } = drawTestFromBank(
      GRILA_TEST_QUESTIONS,
      new Set()
    );
    usedIdsRef.current = nextUsedIds;
    return selected;
  });

  const estimatedMinutes = useMemo(
    () => estimateTestMinutes(questions),
    [questions]
  );

  const questionsRef = useRef<GrilaQuestion[]>(questions);
  questionsRef.current = questions;

  const [phase, setPhase] = useState<TestPhase>(() =>
    restoredOnMountRef.current ? 'submitted' : 'ready'
  );
  const [secondsLeft, setSecondsLeft] = useState<number>(() =>
    restoredOnMountRef.current ? 0 : estimateTestMinutes(questions) * 60
  );
  const [endReason, setEndReason] = useState<'normal' | 'stop' | 'timeout'>(
    () => restoredOnMountRef.current?.endReason ?? 'normal'
  );
  const [selections, setSelections] = useState<Record<number, number[]>>(
    () => restoredOnMountRef.current?.selections ?? {}
  );
  const selectionsRef = useRef<Record<number, number[]>>(selections);
  selectionsRef.current = selections;

  const [limitWarningId, setLimitWarningId] = useState<number | null>(null);
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<
    number | null
  >(null);
  const [pendingInternalAction, setPendingInternalAction] = useState<
    (() => void) | null
  >(null);

  const bucketCursorRef = useRef<Record<ScoreBucket, number>>({
    full: 0,
    partial: 0,
    zero: 0,
  });

  const submitted = phase === 'submitted';

  useEffect(() => {
    onTestInProgressChange?.(phase === 'running');
  }, [phase, onTestInProgressChange]);

  useEffect(() => {
    return () => {
      onTestInProgressChange?.(false);
    };
  }, [onTestInProgressChange]);

  const prevResetNonceRef = useRef<number>(resetNonce);
  useEffect(() => {
    if (resetNonce === prevResetNonceRef.current) return;
    prevResetNonceRef.current = resetNonce;
    const reshuffled = shuffleArray(questionsRef.current);
    const mins = estimateTestMinutes(reshuffled);
    setQuestions(reshuffled);
    setSelections({});
    setPhase('ready');
    setSecondsLeft(mins * 60);
    setEndReason('normal');
    setLimitWarningId(null);
    setPendingInternalAction(null);
    bucketCursorRef.current = { full: 0, partial: 0, zero: 0 };
    onPersistSubmittedSnapshot?.(null);
  }, [resetNonce, onPersistSubmittedSnapshot]);

  useEffect(() => {
    if (highlightedQuestionId === null) return;
    const timerId = window.setTimeout(() => {
      setHighlightedQuestionId(null);
    }, 2200);
    return () => window.clearTimeout(timerId);
  }, [highlightedQuestionId]);

  useEffect(() => {
    if (returnToQuestionId == null || phase !== 'submitted') return;
    let cancelled = false;
    const timerId = window.setTimeout(() => {
      if (cancelled) return;
      window.requestAnimationFrame(() => {
        if (cancelled) return;
        const el = document.getElementById(`grila-item-${returnToQuestionId}`);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'center' });
          setHighlightedQuestionId(returnToQuestionId);
        }
        onReturnScrollHandled?.();
      });
    }, 80);

    return () => {
      cancelled = true;
      window.clearTimeout(timerId);
    };
  }, [returnToQuestionId, phase, onReturnScrollHandled]);

  useEffect(() => {
    if (phase !== 'running') return;
    const timerId = window.setInterval(() => {
      setSecondsLeft((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(timerId);
  }, [phase]);

  useEffect(() => {
    if (phase === 'running' && secondsLeft === 0) {
      finishTest('timeout');
    }
  }, [phase, secondsLeft]);

  const answeredItemsCount = questions.filter(
    (q) => (selections[q.id]?.length ?? 0) > 0
  ).length;

  const finishTest = (reason: 'normal' | 'stop' | 'timeout') => {
    setEndReason(reason);
    setPhase('submitted');
    setPendingInternalAction(null);
    bucketCursorRef.current = { full: 0, partial: 0, zero: 0 };
    onPersistSubmittedSnapshot?.({
      questionIds: questionsRef.current.map((q) => q.id),
      selections: selectionsRef.current,
      endReason: reason,
      usedIds: Array.from(usedIdsRef.current),
    });
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        const summaryEl = document.getElementById('grila-score-summary');
        if (summaryEl) {
          summaryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      });
    });
  };

  const handleStartTest = () => {
    setSelections({});
    setLimitWarningId(null);
    setEndReason('normal');
    setSecondsLeft(estimatedMinutes * 60);
    setPhase('running');
    onPersistSubmittedSnapshot?.(null);
  };

  const handleToggleOption = (questionId: number, optionIndex: number) => {
    if (phase !== 'running') return;

    setSelections((prev) => {
      const current = prev[questionId] ?? [];
      if (current.includes(optionIndex)) {
        setLimitWarningId(null);
        return {
          ...prev,
          [questionId]: current.filter((i) => i !== optionIndex),
        };
      }

      if (current.length >= 2) {
        setLimitWarningId(questionId);
        return prev;
      }

      setLimitWarningId(null);
      return {
        ...prev,
        [questionId]: [...current, optionIndex].sort((a, b) => a - b),
      };
    });
  };

  const executeGenerateNewTest = () => {
    const { selected, nextUsedIds } = drawTestFromBank(
      GRILA_TEST_QUESTIONS,
      usedIdsRef.current
    );
    usedIdsRef.current = nextUsedIds;
    const mins = estimateTestMinutes(selected);
    setQuestions(selected);
    setSelections({});
    setPhase('ready');
    setSecondsLeft(mins * 60);
    setEndReason('normal');
    setLimitWarningId(null);
    setPendingInternalAction(null);
    bucketCursorRef.current = { full: 0, partial: 0, zero: 0 };
    onPersistSubmittedSnapshot?.(null);
    window.requestAnimationFrame(() => {
      const topEl = document.getElementById('sec-test-grila');
      if (topEl) {
        topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleRequestNewTest = () => {
    if (phase === 'running') {
      setPendingInternalAction(() => executeGenerateNewTest);
      return;
    }
    executeGenerateNewTest();
  };

  const totalScore = questions.reduce((sum, q) => {
    return sum + calculateQuestionScore(q, selections[q.id] ?? []);
  }, 0);

  const maxScore = questions.length * 5;
  const fullIds = questions
    .filter((q) => calculateQuestionScore(q, selections[q.id] ?? []) === 5)
    .map((q) => q.id);
  const partialIds = questions
    .filter((q) => calculateQuestionScore(q, selections[q.id] ?? []) === 2.5)
    .map((q) => q.id);
  const zeroIds = questions
    .filter((q) => calculateQuestionScore(q, selections[q.id] ?? []) === 0)
    .map((q) => q.id);

  const fullCorrectCount = fullIds.length;
  const partialCount = partialIds.length;
  const zeroCount = zeroIds.length;

  const maxFullTotal = questions.length;
  const maxPartialTotal = questions.filter(
    (q) => q.correctIndices.length === 2
  ).length;
  const maxZeroTotal = questions.length;

  const formatPoints = (val: number) =>
    Number.isInteger(val) ? `${val}` : val.toFixed(1).replace('.', ',');

  const finalPointsWithOficiu = 10 + totalScore;
  const finalGradeFormatted = (finalPointsWithOficiu / 10)
    .toFixed(2)
    .replace('.', ',');

  const isLastFiveMinutes = secondsLeft <= 300;

  const jumpToBucket = (bucket: ScoreBucket) => {
    const ids =
      bucket === 'full'
        ? fullIds
        : bucket === 'partial'
          ? partialIds
          : zeroIds;
    if (ids.length === 0) return;

    const cursor = bucketCursorRef.current[bucket] % ids.length;
    const targetId = ids[cursor];
    bucketCursorRef.current[bucket] = (cursor + 1) % ids.length;

    const el = document.getElementById(`grila-item-${targetId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setHighlightedQuestionId(targetId);
    }
  };

  return (
    <article
      id="sec-test-grila"
      className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
    >
      {phase === 'running' && (
        <div
          aria-label="Cronometru test"
          className={`no-print fixed top-14 sm:top-16 right-3 sm:right-6 z-40 inline-flex items-center gap-2 px-3 py-1.5 rounded-full border shadow-md transition-colors ${
            isLastFiveMinutes
              ? 'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] dark:border-[#E06C6C] text-[#B91C1C] dark:text-[#FCA5A5]'
              : 'bg-white/95 dark:bg-[#1C1917]/95 border-[#9EC3C8] dark:border-[#2E595F] text-stone-900 dark:text-[#F5F1EA]'
          }`}
        >
          <span
            className={`tabular-nums font-bold text-sm sm:text-base ${
              isLastFiveMinutes
                ? 'text-[#B91C1C] dark:text-[#FCA5A5] animate-pulse'
                : 'text-stone-900 dark:text-[#F5F1EA]'
            }`}
          >
            {formatTimer(secondsLeft)}
          </span>
          <button
            type="button"
            onClick={() => finishTest('stop')}
            aria-label="Oprește testul și calculează punctajul și nota"
            title="Stop — calculează punctajul și nota acum"
            className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-semibold rounded-full bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
          >
            <Square className="w-3 h-3 fill-current shrink-0" aria-hidden="true" />
            <span>Stop</span>
          </button>
        </div>
      )}

      {pendingInternalAction && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="grila-internal-warn-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4"
        >
          <div className="w-full max-w-md rounded-xl bg-white dark:bg-[#1C1917] border border-[#DFC088] dark:border-[#6A5127] p-5 sm:p-6 shadow-xl space-y-4 text-center">
            <AlertTriangle
              className="w-9 h-9 mx-auto text-[#B07D2B] dark:text-[#ECC781]"
              aria-hidden="true"
            />
            <h3
              id="grila-internal-warn-title"
              className="text-lg font-semibold text-stone-900 dark:text-[#F5F1EA]"
            >
              Test în desfășurare
            </h3>
            <p className="no-indent text-center text-[15px] text-stone-700 dark:text-[#D4CCC0]">
              Ești în timpul testului. Dacă continui această acțiune, punctajul
              curent se pierde, iar testul se va restarta.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setPendingInternalAction(null)}
                className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:border-[#1F5C63] transition-colors cursor-pointer"
              >
                Rămân în test
              </button>
              <button
                type="button"
                onClick={() => pendingInternalAction()}
                className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
              >
                Resetează testul
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
        <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
          <div aria-hidden="true" />
          <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
            Teste
          </h2>
          <div className="flex justify-end">
            <button
              type="button"
              onClick={handleRequestNewTest}
              className="nav-section-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Test nou
            </button>
          </div>
        </div>
      </div>

      {phase === 'ready' ? (
        <div className="mt-4 max-w-2xl mx-auto box-text p-4 sm:p-5 rounded-xl bg-[#EAF4F5] dark:bg-[#17292B] border border-[#9EC3C8] dark:border-[#2E595F] text-center space-y-2.5">
          <div className="space-y-0.5 text-stone-900 dark:text-[#F5F1EA]">
            <p className="no-indent text-center font-semibold">
              Bifează răsp corect (max 2) la fiecare item ({questions.length} itemi)
            </p>
            <p className="no-indent text-center text-[#6B470C] dark:text-[#ECC781] font-medium">
              La fiecare răspuns unic: 5p · 1 răsp corect din 2: 2,5p · +10p din oficiu
            </p>
          </div>

          <p className="no-indent text-center text-stone-800 dark:text-[#E5DFD5] pt-2 border-t border-[#BDD7DB] dark:border-[#2E595F]">
            Timp maxim estimat:{' '}
            <strong className="text-[#681925] dark:text-[#EDA3AE] tabular-nums">
              {estimatedMinutes} minute
            </strong>{' '}
            (lectură, gândire, bifare și răzgândire). Ultimele{' '}
            <strong className="text-[#B91C1C] dark:text-[#FCA5A5]">
              5 minute
            </strong>{' '}
            apar cu roșu; simbolul <strong>Stop</strong> calculează punctajul și nota.
          </p>

          <p className="no-indent text-center text-stone-700 dark:text-[#D4CCC0]">
            În timpul testului, butoanele de sus sunt blocate (accesarea lor
            avertizează asupra pierderii punctajului și restartării testului).
          </p>

          <div className="pt-1">
            <button
              type="button"
              onClick={handleStartTest}
              className="nav-section-btn inline-flex items-center gap-2 px-5 py-2 text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
            >
              <Play className="w-4 h-4 fill-current" aria-hidden="true" />
              Începe testul
            </button>
          </div>
        </div>
      ) : (
        <>
          <div className="mt-6 space-y-5">
            {questions.map((item, idx) => {
              const selected = selections[item.id] ?? [];
              const score = submitted
                ? calculateQuestionScore(item, selected)
                : 0;
              const isFlashing = highlightedQuestionId === item.id;

              let statusText = '';
              let statusColor = '';
              let StatusIcon = MinusCircle;

              if (submitted) {
                if (score === 5) {
                  statusText = 'Corect · 5 p';
                  statusColor = 'text-[#195E33] dark:text-[#6EE79E]';
                  StatusIcon = CheckCircle2;
                } else if (score === 2.5) {
                  statusText = 'Parțial corect · 2,5 p';
                  statusColor = 'text-[#9B6B1E] dark:text-[#ECC781]';
                  StatusIcon = MinusCircle;
                } else {
                  statusText = 'Incorect · 0 p';
                  statusColor = 'text-[#9E1C1C] dark:text-[#F28B8B]';
                  StatusIcon = XCircle;
                }
              }

              return (
                <div
                  key={item.id}
                  id={`grila-item-${item.id}`}
                  className={`box-text scroll-mt-24 p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] transition-all ${
                    isFlashing
                      ? 'ring-2 ring-[#1F5C63] dark:ring-[#7CC4CB] dict-context-flash'
                      : ''
                  }`}
                >
                  <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                    <p className="font-semibold text-stone-900 dark:text-[#F5F1EA] text-[15px] leading-relaxed">
                      <span className="tabular-nums mr-1.5">{idx + 1}.</span>
                      {item.question}
                    </p>

                    {submitted && (
                      <span
                        className={`inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider whitespace-nowrap shrink-0 tabular-nums ${statusColor}`}
                      >
                        <StatusIcon className="w-4 h-4" />
                        {statusText}
                      </span>
                    )}
                  </div>

                  <div className="mt-3.5 space-y-2">
                    {item.options.map((opt, oi) => {
                      const isChecked = selected.includes(oi);
                      const isActuallyCorrect =
                        item.correctIndices.includes(oi);

                      let rowStyle =
                        'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#3D3631] text-stone-800 dark:text-[#E8E2D7] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:bg-[#FBF2F3] dark:hover:bg-[#2F1E22]';

                      if (!submitted && isChecked) {
                        rowStyle =
                          'bg-[#FBF2F3] dark:bg-[#351D22] border-[#8B2635] dark:border-[#D97A88] text-stone-900 dark:text-[#FFFAF2] font-medium';
                      } else if (submitted) {
                        if (isActuallyCorrect && isChecked) {
                          rowStyle =
                            'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] dark:border-[#3FA665] text-[#144B27] dark:text-[#9CF2BA] font-medium';
                        } else if (isActuallyCorrect && !isChecked) {
                          rowStyle =
                            'bg-[#F2FBF5] dark:bg-[#14291C] border-[#2B8A4B] dark:border-[#3FA665] border-dashed text-[#144B27] dark:text-[#9CF2BA]';
                        } else if (!isActuallyCorrect && isChecked) {
                          rowStyle =
                            'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] dark:border-[#D96565] text-[#7E1919] dark:text-[#F9B4B4]';
                        } else {
                          rowStyle =
                            'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#342F2A] text-stone-500 dark:text-[#8E867B]';
                        }
                      }

                      if (submitted && isActuallyCorrect) {
                        const source = getGrilaQuestionSource(item.id, oi);
                        return (
                          <button
                            key={oi}
                            type="button"
                            onClick={() => {
                              onPersistSubmittedSnapshot?.({
                                questionIds: questionsRef.current.map(
                                  (q) => q.id
                                ),
                                selections: selectionsRef.current,
                                endReason,
                                usedIds: Array.from(usedIdsRef.current),
                              });
                              onJumpToPassage?.(
                                source.sectionId,
                                source.anchorId,
                                source.matchText,
                                item.id
                              );
                            }}
                            className={`group w-full min-h-[42px] flex items-start gap-3 p-3 rounded-lg border text-[15px] text-left transition-colors touch-manipulation cursor-pointer hover:brightness-95 dark:hover:brightness-110 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B8A4B] ${rowStyle}`}
                          >
                            <input
                              type="checkbox"
                              checked={isChecked}
                              readOnly
                              tabIndex={-1}
                              aria-hidden="true"
                              className="mt-1 h-4 w-4 accent-[#2B8A4B] rounded border-stone-300 dark:border-[#574E47] shrink-0 pointer-events-none"
                            />
                            <span className="flex-1 leading-relaxed text-left underline decoration-[#2B8A4B]/50 dark:decoration-[#6EE79E]/50 underline-offset-2 group-hover:decoration-[#144B27] dark:group-hover:decoration-[#9CF2BA]">
                              <strong className="mr-1.5">
                                {OPTION_LETTERS[oi]})
                              </strong>
                              {opt}
                            </span>
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#195E33] dark:text-[#6EE79E] whitespace-nowrap shrink-0">
                              {isChecked ? 'Bifat corect' : 'Variantă corectă'}
                            </span>
                          </button>
                        );
                      }

                      return (
                        <label
                          key={oi}
                          className={`min-h-[42px] flex items-start gap-3 p-3 rounded-lg border text-[15px] transition-colors touch-manipulation ${
                            submitted ? 'cursor-default' : 'cursor-pointer'
                          } ${rowStyle}`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            disabled={submitted}
                            onChange={() => handleToggleOption(item.id, oi)}
                            className="mt-1 h-4 w-4 accent-[#8B2635] dark:accent-[#D97A88] rounded border-stone-300 dark:border-[#574E47] shrink-0"
                          />
                          <span className="flex-1 leading-relaxed text-left">
                            <strong className="mr-1.5">
                              {OPTION_LETTERS[oi]})
                            </strong>
                            {opt}
                          </span>
                          {submitted && !isActuallyCorrect && isChecked && (
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#9E1C1C] dark:text-[#F28B8B] whitespace-nowrap shrink-0">
                              Greșit
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>

                  {limitWarningId === item.id && !submitted && (
                    <p className="mt-2 text-xs font-medium text-[#9E1C1C] dark:text-[#F28B8B]">
                      Sunt permise maximum 2 variante selectate la un item.
                      Debifați o opțiune pentru a alege alta.
                    </p>
                  )}

                  {submitted && (
                    <div className="mt-3.5 pt-3 border-t border-stone-200 dark:border-[#38322D] text-[15px] text-stone-700 dark:text-[#D4CCC0]">
                      <p>
                        <strong className="text-stone-900 dark:text-[#F5F1EA]">
                          Explicație:
                        </strong>{' '}
                        {item.explanation}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {!submitted ? (
            <div className="mt-8 pt-6 border-t border-stone-200 dark:border-[#36302B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <p className="text-[15px] text-stone-600 dark:text-[#C8C0B4] tabular-nums">
                Completate:{' '}
                <strong className="text-stone-900 dark:text-[#F5F1EA]">
                  {answeredItemsCount} / {questions.length}
                </strong>
              </p>
              <button
                type="button"
                onClick={() => finishTest('normal')}
                className="nav-section-btn self-end sm:self-auto px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8B2635] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
              >
                Punctaj și explicații
              </button>
            </div>
          ) : (
            <div
              id="grila-score-summary"
              className="mt-8 p-6 rounded-xl bg-[#EAF4F5] dark:bg-[#17292B] border border-[#9EC3C8] dark:border-[#2E595F] scroll-mt-20"
            >
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1F5C63] dark:text-[#7CC4CB]">
                    <Award className="w-4 h-4" />
                    Rezultat final
                    {endReason === 'timeout' && ' · Timp expirat'}
                    {endReason === 'stop' && ' · Oprit din cronometru'}
                  </div>
                  <h3 className="text-[clamp(1.25rem,3vw,1.875rem)] font-semibold text-stone-900 dark:text-[#F5F1EA] mt-1 tabular-nums">
                    Punctaj obținut:{' '}
                    <span className="text-[#681925] dark:text-[#EDA3AE]">
                      {formatPoints(totalScore)} / {maxScore} p
                    </span>
                  </h3>
                  <p className="text-sm text-stone-700 dark:text-[#D4CCC0] mt-1.5 tabular-nums">
                    Cu 10 puncte din oficiu:{' '}
                    <strong className="text-stone-900 dark:text-[#F5F1EA]">
                      {formatPoints(finalPointsWithOficiu)} / 100 p
                    </strong>{' '}
                    · Nota:{' '}
                    <strong className="text-[#B91C1C] dark:text-[#F87171] font-bold text-base sm:text-lg">
                      {finalGradeFormatted}
                    </strong>
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-3 text-center shrink-0">
                  <button
                    type="button"
                    disabled={fullCorrectCount === 0}
                    onClick={() => jumpToBucket('full')}
                    title={
                      fullCorrectCount > 0
                        ? 'Vezi itemii cu 5 p și explicațiile lor'
                        : 'Niciun item cu 5 p'
                    }
                    className={`bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5 transition-all ${
                      fullCorrectCount > 0
                        ? 'cursor-pointer hover:border-[#2B8A4B] hover:shadow-xs'
                        : 'opacity-70 cursor-default'
                    }`}
                  >
                    <div className="text-lg font-bold text-[#195E33] dark:text-[#6EE79E] tabular-nums">
                      {fullCorrectCount}/{maxFullTotal}
                    </div>
                    <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                      Itemi · 5 p
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={partialCount === 0}
                    onClick={() => jumpToBucket('partial')}
                    title={
                      partialCount > 0
                        ? 'Vezi itemii parțiali (2,5 p) și explicațiile lor'
                        : 'Niciun item parțial (2,5 p)'
                    }
                    className={`bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5 transition-all ${
                      partialCount > 0
                        ? 'cursor-pointer hover:border-[#B07D2B] hover:shadow-xs'
                        : 'opacity-70 cursor-default'
                    }`}
                  >
                    <div className="text-lg font-bold text-[#9B6B1E] dark:text-[#ECC781] tabular-nums">
                      {partialCount}/{maxPartialTotal}
                    </div>
                    <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                      Parțial · 2,5 p
                    </div>
                  </button>

                  <button
                    type="button"
                    disabled={zeroCount === 0}
                    onClick={() => jumpToBucket('zero')}
                    title={
                      zeroCount > 0
                        ? 'Vezi itemii greșiți (0 p) și explicațiile lor'
                        : 'Niciun item greșit'
                    }
                    className={`bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5 transition-all ${
                      zeroCount > 0
                        ? 'cursor-pointer hover:border-[#C43C3C] hover:shadow-xs'
                        : 'opacity-70 cursor-default'
                    }`}
                  >
                    <div className="text-lg font-bold text-[#9E1C1C] dark:text-[#F28B8B] tabular-nums">
                      {zeroCount}/{maxZeroTotal}
                    </div>
                    <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                      Itemi · 0 p
                    </div>
                  </button>
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#BDD7DB] dark:border-[#2E595F] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                <p className="text-[15px] text-stone-700 dark:text-[#D4CCC0]">
                  Apasă pe casetele de scor pentru a sări la itemi sau pe
                  variantele verzi pentru pasajul demonstrativ din lecție.
                </p>
                <div className="flex flex-wrap items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleRequestNewTest}
                    className="nav-section-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
                  >
                    <Shuffle className="w-3.5 h-3.5" />
                    Test nou
                  </button>
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </article>
  );
};
