import React, { useRef } from 'react';
import { Search, X, ArrowUpRight } from 'lucide-react';
import { SectionId } from '../data/romanianHistoryData';

export interface SearchResultItem {
  id: SectionId;
  anchorId?: string;
  title: string;
  snippet: string;
}

interface SearchResultsPanelProps {
  query: string;
  results: SearchResultItem[];
  onClear: () => void;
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

export const SearchResultsPanel: React.FC<SearchResultsPanelProps> = ({
  query,
  results,
  onClear,
  onSelectResult,
}) => (
  <section
    aria-label="Rezultatele căutării"
    className="no-print mt-3 bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127] rounded-xl p-3.5 text-left"
  >
    <div className="flex items-center justify-between gap-3">
      <p className="text-[15px] font-semibold text-stone-900 dark:text-[#F5F1EA] text-left">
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
        onClick={onClear}
        className="px-2 py-0.5 text-[11px] font-semibold text-[#6B470C] dark:text-[#ECC781] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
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
              className="inline-flex items-center gap-1 px-2 py-1 text-[11px] font-semibold rounded-md bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors whitespace-nowrap shrink-0 self-start cursor-pointer"
            >
              Deschide
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </button>
            <div className="text-[15px] text-stone-700 dark:text-[#D4CCC0] leading-snug text-left">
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
);

interface SectionSearchBarProps {
  query: string;
  onChange: (value: string) => void;
  compact?: boolean;
}

export const SectionSearchBar: React.FC<SectionSearchBarProps> = ({
  query,
  onChange,
  compact = false,
}) => {
  const inputRef = useRef<HTMLInputElement>(null);

  return (
    <div
      className={
        compact
          ? 'no-print relative flex-1 min-w-0 max-w-md sm:max-w-lg mx-1 sm:mx-3'
          : 'no-print w-full max-w-xs sm:max-w-md relative'
      }
    >
      <Search
        className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-[#681925] dark:text-[#EDA3AE]"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="search"
        value={query}
        onChange={(e) => onChange(e.target.value)}
        placeholder=""
        aria-label="Caută"
        title="Caută în conținut"
        className="w-full h-8 pl-7 pr-6 py-1 text-sm rounded-lg bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-[#4A423B] text-stone-900 dark:text-[#F5F1EA] focus:outline-none focus:ring-2 focus:ring-[#8B2635] dark:focus:ring-[#D97A88] focus:border-transparent transition-colors"
      />
      {query && (
        <button
          type="button"
          onClick={() => onChange('')}
          aria-label="Șterge căutarea"
          className="absolute right-1.5 top-1/2 -translate-y-1/2 p-0.5 text-stone-500 dark:text-[#A39A8E] hover:text-stone-900 dark:hover:text-[#F5F1EA] cursor-pointer"
        >
          <X className="w-3 h-3" aria-hidden="true" />
        </button>
      )}
    </div>
  );
};
