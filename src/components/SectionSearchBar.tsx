import React, { useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { SectionId } from '../data/romanianHistoryData';

export interface SearchResultItem {
  id: SectionId;
  anchorId?: string;
  title: string;
  snippet: string;
}

interface SectionSearchBarProps {
  query: string;
  onChange: (value: string) => void;
  results: SearchResultItem[] | null;
  onSelectResult: (sectionId: SectionId, anchorId?: string) => void;
}

function renderHighlighted(text: string, query: string) {
  const q = query.trim();
  if (q.length < 2) return text;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return parts.map((part, i) =>
    part.toLowerCase() === q.toLowerCase() ? (
      <mark
        key={i}
        className="bg-[#FFE082] dark:bg-[#B07D2B] text-stone-950 dark:text-[#FFFAF2] px-0.5 rounded-xs"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={i}>{part}</React.Fragment>
    )
  );
}

export const SectionSearchBar: React.FC<SectionSearchBarProps> = ({
  query,
  onChange,
  results,
  onSelectResult,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div className="no-print mt-4 max-w-xl mx-auto">
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => inputRef.current?.focus()}
          aria-label="Caută"
          title="Caută"
          className="min-w-[44px] min-h-[44px] shrink-0 inline-flex items-center justify-center rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-[#681925] dark:text-[#EDA3AE] hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors cursor-pointer touch-manipulation"
        >
          <Search className="w-4 h-4" aria-hidden="true" />
        </button>

        <div className="relative flex-1 min-w-0">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => onChange(e.target.value)}
            placeholder="Caută"
            aria-label="Caută"
            className="w-full min-h-[44px] pl-3.5 pr-9 py-2 text-[15px] rounded-lg bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-[#4A423B] text-stone-900 dark:text-[#F5F1EA] placeholder:text-stone-500 dark:placeholder:text-[#9C9387] focus:outline-none focus:ring-2 focus:ring-[#8B2635] dark:focus:ring-[#D97A88] focus:border-transparent transition-colors"
          />
          {query && (
            <button
              type="button"
              onClick={() => onChange('')}
              aria-label="Șterge căutarea"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1 text-stone-500 dark:text-[#A39A8E] hover:text-stone-900 dark:hover:text-[#F5F1EA] cursor-pointer"
            >
              <X className="w-4 h-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {results !== null && (
        <section
          aria-label="Rezultatele căutării"
          className="mt-3 bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127] rounded-xl p-4 text-left"
        >
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA] text-left">
              {results.length === 0 ? (
                <>Nicio potrivire pentru „{query.trim()}”.</>
              ) : (
                <>
                  Rezultate ({results.length}{' '}
                  {results.length === 1 ? 'secțiune' : 'secțiuni'})
                </>
              )}
            </p>
            <button
              type="button"
              onClick={() => onChange('')}
              className="text-xs font-semibold text-[#6B470C] dark:text-[#ECC781] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Închide
            </button>
          </div>

          {results.length > 0 && (
            <ul className="mt-2.5 space-y-2">
              {results.map((res) => (
                <li
                  key={`${res.id}-${res.anchorId || res.title}`}
                  className="flex flex-col sm:flex-row sm:items-center gap-2 bg-white/90 dark:bg-[#1C1917] border border-[#E5CF9F] dark:border-[#5C4825] rounded-lg p-2.5"
                >
                  <button
                    type="button"
                    onClick={() => onSelectResult(res.id, res.anchorId)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 text-xs font-semibold rounded-md bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
                  >
                    Deschide
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </button>
                  <div className="text-sm text-stone-700 dark:text-[#D4CCC0] leading-snug text-justify">
                    <strong className="text-stone-900 dark:text-[#F5F1EA]">
                      {res.title}:
                    </strong>{' '}
                    {renderHighlighted(res.snippet, query)}
                  </div>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
};
