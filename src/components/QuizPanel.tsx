import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS, SectionId } from '../data/romanianHistoryData';
import { SectionFooterActions } from './SectionFooterActions';

interface QuizPanelProps {
  onJumpToSection: (sectionId: SectionId) => void;
  searchBar?: React.ReactNode;
  onGoHome?: () => void;
}

export const QuizPanel: React.FC<QuizPanelProps> = ({
  onJumpToSection,
  searchBar,
  onGoHome,
}) => {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = QUIZ_QUESTIONS.reduce((acc, q) => {
    return answers[q.id] === q.correctIndex ? acc + 1 : acc;
  }, 0);

  const handleSelect = (questionId: number, optionIndex: number) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleReset = () => {
    setAnswers({});
  };

  return (
    <article
      id="sec-quiz"
      className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
    >
      <div className="pb-5 border-b border-stone-200 dark:border-[#36302B]">
        <div className="text-center">
          <h2 className="text-[clamp(1.3rem,3vw,1.875rem)] font-semibold text-[#681925] dark:text-[#EDA3AE]">
            Verifică-ți cunoștințele
          </h2>
          <p className="text-[15px] sm:text-base text-stone-600 dark:text-[#C8C0B4] mt-1 text-center">
            Selectează varianta/variantele considerate corecte
          </p>
        </div>

        {searchBar}

        <div className="mt-4 flex flex-wrap items-center justify-center gap-4">
          <div className="text-sm text-stone-700 dark:text-[#D4CCC0] tabular-nums">
            Progres:{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">
              {answeredCount}/{QUIZ_QUESTIONS.length}
            </strong>{' '}
            · Scor:{' '}
            <strong className="text-[#195E33] dark:text-[#6EE79E]">
              {correctCount}/{QUIZ_QUESTIONS.length}
            </strong>
          </div>
          {answeredCount > 0 && (
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#26221F] text-stone-800 dark:text-[#F0EAE0] hover:bg-stone-100 dark:hover:bg-[#312C28] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Resetează
            </button>
          )}
        </div>
      </div>

      <div className="mt-6 space-y-5">
        {QUIZ_QUESTIONS.map((item) => {
          const selected = answers[item.id];
          const isAnswered = selected !== undefined;
          const isCorrect = selected === item.correctIndex;

          return (
            <div
              key={item.id}
              className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]"
            >
              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <p className="font-semibold text-stone-900 dark:text-[#F5F1EA] text-[15px] leading-relaxed">
                  {item.question}
                </p>
                {isAnswered && (
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider shrink-0 ${
                      isCorrect
                        ? 'text-[#195E33] dark:text-[#6EE79E]'
                        : 'text-[#9E1C1C] dark:text-[#F28B8B]'
                    }`}
                  >
                    {isCorrect ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Corect
                      </>
                    ) : (
                      <>
                        <XCircle className="w-4 h-4" />
                        Incorect
                      </>
                    )}
                  </span>
                )}
              </div>

              <div className="flex flex-wrap gap-2.5 mt-3.5">
                {item.options.map((opt, oi) => {
                  const isThisSelected = selected === oi;
                  const isThisCorrect = oi === item.correctIndex;

                  let btnClasses =
                    'bg-white dark:bg-[#191614] border-stone-300 dark:border-[#453D37] text-stone-800 dark:text-[#E8E2D7] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:bg-[#FBF2F3] dark:hover:bg-[#2F1E22]';

                  if (isAnswered) {
                    if (isThisCorrect) {
                      btnClasses =
                        'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] dark:border-[#3FA665] text-[#144B27] dark:text-[#9CF2BA] font-semibold';
                    } else if (isThisSelected && !isThisCorrect) {
                      btnClasses =
                        'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] dark:border-[#D96565] text-[#7E1919] dark:text-[#F9B4B4]';
                    } else {
                      btnClasses =
                        'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#342F2A] text-stone-500 dark:text-[#8E867B]';
                    }
                  }

                  return (
                    <button
                      key={oi}
                      type="button"
                      onClick={() => handleSelect(item.id, oi)}
                      className={`min-h-[44px] px-3.5 py-2.5 text-sm text-left rounded-lg border transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635] ${btnClasses}`}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mt-3.5 pt-3 border-t border-stone-200 dark:border-[#38322D] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-sm text-stone-700 dark:text-[#D4CCC0]">
                  <p>{item.explanation}</p>
                  <button
                    type="button"
                    onClick={() => onJumpToSection(item.relatedSection)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#1F5C63] dark:text-[#7CC4CB] hover:text-[#154247] dark:hover:text-[#A4DDE2] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Revizuiește secțiunea
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <SectionFooterActions onGoHome={onGoHome} />
    </article>
  );
};
