import React from 'react';
import { ArrowUp } from 'lucide-react';

interface SectionFooterActionsProps {
  onGoHome?: () => void;
  compact?: boolean;
}

export const SectionFooterActions: React.FC<SectionFooterActionsProps> = ({
  compact = false,
}) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (compact) {
    return (
      <div className="no-print mt-5 flex justify-end">
        <button
          type="button"
          onClick={scrollToTop}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-700 dark:text-[#E5DFD5] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:text-[#681925] dark:hover:text-[#EDA3AE] transition-colors cursor-pointer touch-manipulation"
        >
          <ArrowUp className="w-3.5 h-3.5" aria-hidden="true" />
          Sus
        </button>
      </div>
    );
  }

  return (
    <div className="no-print mt-8 pt-5 border-t border-stone-200 dark:border-[#36302B] flex justify-end">
      <button
        type="button"
        onClick={scrollToTop}
        className="min-h-[42px] inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
      >
        <ArrowUp className="w-4 h-4" aria-hidden="true" />
        Sus
      </button>
    </div>
  );
};
