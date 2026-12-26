import React, { useState, useRef } from 'react';
import {
  CheckCircle2,
  XCircle,
  MinusCircle,
  RotateCcw,
  Award,
  Shuffle,
  ArrowRight,
} from 'lucide-react';
import {
  GRILA_TEST_QUESTIONS,
  GrilaQuestion,
  getGrilaQuestionSource,
} from '../data/grilaTestData';
import { NAV_ITEMS, SectionId } from '../data/romanianHistoryData';
import { SectionFooterActions } from './SectionFooterActions';

interface GrilaTestPanelProps {
  onGoHome?: () => void;
  onJumpToSection?: (sectionId: SectionId, subAnchor?: string) => void;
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

export const GrilaTestPanel: React.FC<GrilaTestPanelProps> = ({
  onGoHome,
  onJumpToSection,
}) => {
  const usedIdsRef = useRef<Set<number>>(new Set());
  const [questions, setQuestions] = useState<GrilaQuestion[]>(() => {
    const { selected, nextUsedIds } = drawTestFromBank(
      GRILA_TEST_QUESTIONS,
      new Set()
    );
    usedIdsRef.current = nextUsedIds;
    return selected;
  });
  const [selections, setSelections] = useState<Record<number, number[]>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [limitWarningId, setLimitWarningId] = useState<number | null>(null);

  const answeredItemsCount = questions.filter(
    (q) => (selections[q.id]?.length ?? 0) > 0
  ).length;

  const handleToggleOption = (questionId: number, optionIndex: number) => {
    if (submitted) return;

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

  const handleSubmit = () => {
    setSubmitted(true);
    window.requestAnimationFrame(() => {
      const summaryEl = document.getElementById('grila-score-summary');
      if (summaryEl) {
        summaryEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const handleReplaySameTest = () => {
    setQuestions((prev) => shuffleArray(prev));
    setSelections({});
    setSubmitted(false);
    setLimitWarningId(null);
  };

  const handleGenerateNewTest = () => {
    const { selected, nextUsedIds } = drawTestFromBank(
      GRILA_TEST_QUESTIONS,
      usedIdsRef.current
    );
    usedIdsRef.current = nextUsedIds;
    setQuestions(selected);
    setSelections({});
    setSubmitted(false);
    setLimitWarningId(null);
    window.requestAnimationFrame(() => {
      const topEl = document.getElementById('sec-test-grila');
      if (topEl) {
        topEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  };

  const totalScore = questions.reduce((sum, q) => {
    return sum + calculateQuestionScore(q, selections[q.id] ?? []);
  }, 0);

  const maxScore = questions.length * 5;
  const fullCorrectCount = questions.filter(
    (q) => calculateQuestionScore(q, selections[q.id] ?? []) === 5
  ).length;
  const partialCount = questions.filter(
    (q) => calculateQuestionScore(q, selections[q.id] ?? []) === 2.5
  ).length;
  const zeroCount = questions.length - fullCorrectCount - partialCount;

  const formatPoints = (val: number) =>
    Number.isInteger(val) ? `${val}` : val.toFixed(1).replace('.', ',');

  return (
    <article
      id="sec-test-grila"
      className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
    >
      {/* Centered Title (fără antet suplimentar și fără bară de căutare) */}
      <div className="pb-5 border-b border-stone-200 dark:border-[#36302B] text-center">
        <h2 className="text-[clamp(1.3rem,3vw,1.875rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
          Teste-grilă de verificare
        </h2>

        {/* Caseta cu cerința */}
        <div className="box-text mt-4 max-w-2xl mx-auto p-3.5 sm:p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-300 dark:border-[#4A423B] text-[14.5px] sm:text-[15px] font-medium text-stone-900 dark:text-[#F5F1EA] text-center">
          Bifează răsp corect (max 2) la fiecare item de mai jos
        </div>

        {/* Caseta doar cu baremul */}
        <div className="box-text mt-3 max-w-2xl mx-auto p-3.5 sm:p-4 rounded-lg bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127] text-[14.5px] sm:text-[15px] font-medium text-[#6B470C] dark:text-[#ECC781] text-center">
          La fiecare răspuns unic: 5p, 1 răsp corect din 2 - 2,5p.
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
          <button
            type="button"
            onClick={handleGenerateNewTest}
            className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Generează test nou
          </button>

          {(answeredItemsCount > 0 || submitted) && (
            <button
              type="button"
              onClick={handleReplaySameTest}
              className="min-h-[44px] inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#26221F] text-stone-800 dark:text-[#F0EAE0] hover:bg-stone-100 dark:hover:bg-[#312C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reia acest test
            </button>
          )}
        </div>
      </div>

      {/* Questions List */}
      <div className="mt-6 space-y-5">
        {questions.map((item, idx) => {
          const selected = selections[item.id] ?? [];
          const score = submitted ? calculateQuestionScore(item, selected) : 0;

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
              className="p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <p className="font-semibold text-stone-900 dark:text-[#F5F1EA] text-base leading-snug">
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
                  const isActuallyCorrect = item.correctIndices.includes(oi);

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

                  return (
                    <label
                      key={oi}
                      className={`min-h-[44px] flex items-start gap-3 p-3.5 rounded-lg border text-sm transition-colors touch-manipulation ${
                        submitted ? 'cursor-default' : 'cursor-pointer'
                      } ${rowStyle}`}
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        disabled={submitted}
                        onChange={() => handleToggleOption(item.id, oi)}
                        className="mt-0.5 h-5 w-5 accent-[#8B2635] dark:accent-[#D97A88] rounded border-stone-300 dark:border-[#574E47] shrink-0"
                      />
                      <span className="flex-1 leading-snug">
                        <strong className="font-mono mr-1.5">
                          {OPTION_LETTERS[oi]})
                        </strong>
                        {opt}
                      </span>
                      {submitted && isActuallyCorrect && (
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#195E33] dark:text-[#6EE79E] whitespace-nowrap shrink-0">
                          {isChecked ? 'Bifat corect' : 'Variantă corectă'}
                        </span>
                      )}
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
                  Sunt permise maximum 2 variante selectate la un item. Debifați
                  o opțiune pentru a alege alta.
                </p>
              )}

              {submitted &&
                (() => {
                  const source = getGrilaQuestionSource(item.id);
                  const sourceLabel =
                    NAV_ITEMS.find((n) => n.id === source.sectionId)
                      ?.shortLabel ?? 'Secțiune';
                  return (
                    <div className="mt-3.5 pt-3 border-t border-stone-200 dark:border-[#38322D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 text-xs sm:text-sm text-stone-700 dark:text-[#D4CCC0]">
                      <p>
                        <strong className="text-stone-900 dark:text-[#F5F1EA]">
                          Explicație:
                        </strong>{' '}
                        {item.explanation}
                      </p>
                      {onJumpToSection && (
                        <button
                          type="button"
                          onClick={() =>
                            onJumpToSection(source.sectionId, source.anchorId)
                          }
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F5C63] dark:text-[#7CC4CB] hover:text-[#154247] dark:hover:text-[#A4DDE2] hover:underline whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer touch-manipulation"
                        >
                          Vezi sursa: {sourceLabel}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  );
                })()}
            </div>
          );
        })}
      </div>

      {/* Bottom Submit Action OR Final Score Summary */}
      {!submitted ? (
        <div className="mt-8 pt-6 border-t border-stone-200 dark:border-[#36302B] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm text-stone-600 dark:text-[#C8C0B4] tabular-nums">
            Ați răspuns la{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">
              {answeredItemsCount} din {questions.length}
            </strong>{' '}
            itemi. Puteți finaliza testul oricând pentru a vedea punctajul.
          </p>
          <button
            type="button"
            onClick={handleSubmit}
            className="min-h-[44px] px-5 py-3 text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8B2635] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
          >
            Finalizează testul și calculează punctajul
          </button>
        </div>
      ) : (
        <div
          id="grila-score-summary"
          className="mt-8 p-6 rounded-xl bg-[#EAF4F5] dark:bg-[#17292B] border border-[#9EC3C8] dark:border-[#2E595F]"
        >
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1F5C63] dark:text-[#7CC4CB]">
                <Award className="w-4 h-4" />
                Rezultat final
              </div>
              <h3 className="text-[clamp(1.25rem,3vw,1.875rem)] font-semibold text-stone-900 dark:text-[#F5F1EA] mt-1 tabular-nums">
                Punctaj obținut:{' '}
                <span className="text-[#681925] dark:text-[#EDA3AE]">
                  {formatPoints(totalScore)} / {maxScore} p
                </span>
              </h3>
              <p className="text-sm text-stone-700 dark:text-[#D4CCC0] mt-1 tabular-nums">
                Echivalent cu 10 puncte din oficiu:{' '}
                <strong className="text-stone-900 dark:text-[#F5F1EA]">
                  {formatPoints(totalScore + 10)} / 100 p
                </strong>{' '}
                (nota{' '}
                <strong className="text-stone-900 dark:text-[#F5F1EA]">
                  {((totalScore + 10) / 10).toFixed(2).replace('.', ',')}
                </strong>
                )
              </p>
            </div>

            <div className="grid grid-cols-3 gap-3 text-center shrink-0">
              <div className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5">
                <div className="text-lg font-bold text-[#195E33] dark:text-[#6EE79E] tabular-nums">
                  {fullCorrectCount}
                </div>
                <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                  Itemi · 5 p
                </div>
              </div>
              <div className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5">
                <div className="text-lg font-bold text-[#9B6B1E] dark:text-[#ECC781] tabular-nums">
                  {partialCount}
                </div>
                <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                  Parțial · 2,5 p
                </div>
              </div>
              <div className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-lg px-3.5 py-2.5">
                <div className="text-lg font-bold text-[#9E1C1C] dark:text-[#F28B8B] tabular-nums">
                  {zeroCount}
                </div>
                <div className="text-[11px] font-medium text-stone-600 dark:text-[#B8B0A4]">
                  Itemi · 0 p
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 pt-4 border-t border-[#BDD7DB] dark:border-[#2E595F] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs sm:text-sm text-stone-700 dark:text-[#D4CCC0]">
              Verificați mai sus explicațiile și linkurile către sursa fiecărui
              răspuns corect sau generați un nou test.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={handleReplaySameTest}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#26221F] text-stone-800 dark:text-[#F0EAE0] hover:bg-stone-100 dark:hover:bg-[#312C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
              >
                <RotateCcw className="w-4 h-4" />
                Reia acest test
              </button>
              <button
                type="button"
                onClick={handleGenerateNewTest}
                className="min-h-[44px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 cursor-pointer touch-manipulation"
              >
                <Shuffle className="w-4 h-4" />
                Generează alt test
              </button>
            </div>
          </div>
        </div>
      )}

      <SectionFooterActions onGoHome={onGoHome} />
    </article>
  );
};
