import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowUp,
  Moon,
  Sun,
  Presentation,
  Lock,
  AlertTriangle,
} from 'lucide-react';
import {
  CanvasMode,
  DICTIONAR_NAV_ITEM,
  DictionaryEntry,
  JOACA_NAV_ITEM,
  NAV_ITEMS,
  SectionId,
} from './data/romanianHistoryData';
import { SEARCH_DOCUMENTS } from './data/searchIndex';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { renderSectionById } from './components/SectionPanels';
import { QuizPanel } from './components/QuizPanel';
import {
  GrilaTestPanel,
  SubmittedGrilaSnapshot,
} from './components/GrilaTestPanel';
import { GamesPanel } from './components/GamesPanel';
import { HomeLanding } from './components/HomeLanding';
import { AccessGate, hasValidAccessSession } from './components/AccessGate';
import {
  SectionSearchBar,
  SearchResultsPanel,
} from './components/SectionSearchBar';

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof Element)) return false;
  if (target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement) {
    return true;
  }
  if (target instanceof HTMLElement && target.isContentEditable) {
    return true;
  }
  return Boolean(target.closest('input, textarea, [contenteditable="true"]'));
}

const PROJECTION_STORAGE_KEY = 'limba-romana-projection';
const GRILA_SUBMITTED_STORAGE_KEY = 'olr-submitted-grila-state';
const GRILA_RETURN_ITEM_STORAGE_KEY = 'olr-grila-return-item';

function readSubmittedGrilaFromStorage(): SubmittedGrilaSnapshot | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(GRILA_SUBMITTED_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<SubmittedGrilaSnapshot>;
    if (
      !parsed ||
      !Array.isArray(parsed.questionIds) ||
      parsed.questionIds.length === 0 ||
      typeof parsed.selections !== 'object' ||
      parsed.selections === null
    ) {
      return null;
    }
    const endReason =
      parsed.endReason === 'stop' || parsed.endReason === 'timeout'
        ? parsed.endReason
        : 'normal';
    return {
      questionIds: parsed.questionIds.filter((id) => typeof id === 'number'),
      selections: parsed.selections,
      endReason,
      usedIds: Array.isArray(parsed.usedIds)
        ? parsed.usedIds.filter((id) => typeof id === 'number')
        : undefined,
    };
  } catch {
    return null;
  }
}

function writeSubmittedGrilaToStorage(
  snapshot: SubmittedGrilaSnapshot | null
): void {
  if (typeof window === 'undefined') return;
  try {
    if (!snapshot) {
      window.sessionStorage.removeItem(GRILA_SUBMITTED_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(
        GRILA_SUBMITTED_STORAGE_KEY,
        JSON.stringify(snapshot)
      );
    }
  } catch {
    // Ignore storage errors
  }
}

function readTestReturnItemFromStorage(): number | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(GRILA_RETURN_ITEM_STORAGE_KEY);
    if (!raw) return null;
    const parsed = Number.parseInt(raw, 10);
    return Number.isFinite(parsed) && parsed > 0 ? parsed : null;
  } catch {
    return null;
  }
}

function writeTestReturnItemToStorage(itemId: number | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (itemId == null) {
      window.sessionStorage.removeItem(GRILA_RETURN_ITEM_STORAGE_KEY);
    } else {
      window.sessionStorage.setItem(
        GRILA_RETURN_ITEM_STORAGE_KEY,
        String(itemId)
      );
    }
  } catch {
    // Ignore storage errors
  }
}

function getInitialSectionFromUrl(): SectionId | null {
  if (typeof window === 'undefined') return null;
  const params = new URLSearchParams(window.location.search);
  const querySec = params.get('sectiune');
  const hashSec = window.location.hash.replace(/^#/, '');

  const candidate =
    querySec || (hashSec === 'test-grila' ? 'sec-test-grila' : hashSec);
  if (
    candidate === 'sec-substrat' ||
    candidate === 'sec-strat' ||
    candidate === 'sec-adstrat'
  ) {
    return 'sec-straturi';
  }
  if (candidate === DICTIONAR_NAV_ITEM.id) {
    return DICTIONAR_NAV_ITEM.id;
  }
  if (candidate === JOACA_NAV_ITEM.id) {
    return JOACA_NAV_ITEM.id;
  }
  if (candidate && NAV_ITEMS.some((n) => n.id === candidate)) {
    return candidate as SectionId;
  }
  return null;
}

function getInitialProjection(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PROJECTION_STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
}

function findAndFlashContextNode(
  matchText: string,
  subAnchor?: string
): boolean {
  const scope =
    (subAnchor ? document.getElementById(subAnchor) : null) ||
    document.getElementById('content-stage');
  if (!scope) return false;

  const needle = matchText.trim().toLowerCase();
  if (!needle) return false;

  const walker = document.createTreeWalker(scope, NodeFilter.SHOW_TEXT);
  let node: Node | null = walker.nextNode();
  while (node) {
    const val = node.nodeValue;
    if (val && val.toLowerCase().includes(needle)) {
      const parentEl = node.parentElement;
      if (parentEl) {
        const container =
          parentEl.closest('mark, li, p, td, blockquote, pre, .word-chip, h3, h4') ||
          parentEl;
        container.scrollIntoView({ behavior: 'smooth', block: 'center' });
        container.classList.remove('dict-context-flash');
        void (container as HTMLElement).offsetWidth;
        container.classList.add('dict-context-flash');
        window.setTimeout(() => {
          container.classList.remove('dict-context-flash');
        }, 2300);
        return true;
      }
    }
    node = walker.nextNode();
  }
  return false;
}

export default function App() {
  const [activeSection, setActiveSection] = useState<SectionId | null>(() =>
    getInitialSectionFromUrl()
  );
  const [canvasMode, setCanvasMode] = useState<CanvasMode>(() => {
    const initial = getInitialSectionFromUrl();
    return initial
      ? (NAV_ITEMS.find((n) => n.id === initial)?.canvasMode ?? 'map')
      : 'map';
  });
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [dictHighlight, setDictHighlight] = useState<string>('');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [isProjection, setIsProjection] = useState<boolean>(() =>
    getInitialProjection()
  );
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() =>
    hasValidAccessSession()
  );

  // Stare pentru blocarea butoanelor de sus în timpul testului
  const [isTestInProgress, setIsTestInProgress] = useState<boolean>(false);
  const [pendingTestNavAction, setPendingTestNavAction] = useState<
    (() => void) | null
  >(null);
  const [testResetNonce, setTestResetNonce] = useState<number>(0);

  // Stare salvată pentru testul predat + itemul sursă pentru revenirea din lecție
  const [submittedGrilaSnapshot, setSubmittedGrilaSnapshot] =
    useState<SubmittedGrilaSnapshot | null>(() =>
      readSubmittedGrilaFromStorage()
    );
  const [testReturnQuestionId, setTestReturnQuestionId] = useState<
    number | null
  >(() => readTestReturnItemFromStorage());
  const [pendingReturnToQuestionId, setPendingReturnToQuestionId] = useState<
    number | null
  >(null);

  // Stare pentru confirmarea ieșirii din pagina Joacă
  const [isJoacaMidRound, setIsJoacaMidRound] = useState<boolean>(false);
  const [confirmJoacaExitOpen, setConfirmJoacaExitOpen] =
    useState<boolean>(false);

  const pendingDictJumpRef = useRef<DictionaryEntry | null>(null);

  const handlePersistSubmittedGrila = useCallback(
    (snapshot: SubmittedGrilaSnapshot | null) => {
      setSubmittedGrilaSnapshot(snapshot);
      writeSubmittedGrilaToStorage(snapshot);
    },
    []
  );

  const handleReturnScrollHandled = useCallback(() => {
    setPendingReturnToQuestionId(null);
  }, []);

  const topNavLocked = activeSection === 'sec-test-grila' && isTestInProgress;

  const exitProjectionImmediately = () => {
    document.documentElement.classList.remove('projection-mode');
    setIsProjection(false);
    try {
      window.localStorage.setItem(PROJECTION_STORAGE_KEY, 'off');
    } catch {
      // Ignore storage errors
    }
    try {
      if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen restrictions
    }
  };

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
  }, [isDark]);

  useEffect(() => {
    document.documentElement.classList.toggle('projection-mode', isProjection);
    try {
      window.localStorage.setItem(
        PROJECTION_STORAGE_KEY,
        isProjection ? 'on' : 'off'
      );
    } catch {
      // Ignore storage errors in restricted environments
    }
  }, [isProjection]);

  useEffect(() => {
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        document.documentElement.classList.remove('projection-mode');
        setIsProjection(false);
        try {
          window.localStorage.setItem(PROJECTION_STORAGE_KEY, 'off');
        } catch {
          // Ignore storage errors
        }
      }
    };

    const handleEscapeKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        exitProjectionImmediately();
      }
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
    window.addEventListener('keydown', handleEscapeKey, true);

    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
      document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
      window.removeEventListener('keydown', handleEscapeKey, true);
    };
  }, []);

  useEffect(() => {
    const handleContextMenu = (e: MouseEvent) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleCopyOrCut = (e: ClipboardEvent) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleSelectStart = (e: Event) => {
      if (!isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleDragStart = (e: DragEvent) => {
      if (e.target instanceof HTMLImageElement || !isEditableTarget(e.target)) {
        e.preventDefault();
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (!(e.ctrlKey || e.metaKey)) return;
      const key = e.key.toLowerCase();
      if (key === 's' || key === 'p' || key === 'u') {
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if ((key === 'c' || key === 'x') && !isEditableTarget(e.target)) {
        e.preventDefault();
        e.stopPropagation();
      }
    };

    document.addEventListener('contextmenu', handleContextMenu, true);
    document.addEventListener('copy', handleCopyOrCut, true);
    document.addEventListener('cut', handleCopyOrCut, true);
    document.addEventListener('selectstart', handleSelectStart, true);
    document.addEventListener('dragstart', handleDragStart, true);
    document.addEventListener('keydown', handleKeyDown, true);

    return () => {
      document.removeEventListener('contextmenu', handleContextMenu, true);
      document.removeEventListener('copy', handleCopyOrCut, true);
      document.removeEventListener('cut', handleCopyOrCut, true);
      document.removeEventListener('selectstart', handleSelectStart, true);
      document.removeEventListener('dragstart', handleDragStart, true);
      document.removeEventListener('keydown', handleKeyDown, true);
    };
  }, []);

  useEffect(() => {
    const pending = pendingDictJumpRef.current;
    if (!pending || activeSection !== pending.targetSection) return;
    pendingDictJumpRef.current = null;

    const timerId = window.setTimeout(() => {
      window.requestAnimationFrame(() => {
        const matched = findAndFlashContextNode(
          pending.matchText,
          pending.subAnchor
        );
        if (!matched) {
          const fallbackEl = document.getElementById(
            pending.subAnchor || 'content-stage'
          );
          if (fallbackEl) {
            fallbackEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }
      });
    }, 60);

    return () => window.clearTimeout(timerId);
  }, [activeSection, dictHighlight]);

  const handleGoHome = () => {
    setActiveSection(null);
    setDictHighlight('');
    setIsTestInProgress(false);
    setIsJoacaMidRound(false);
    setConfirmJoacaExitOpen(false);
    setTestReturnQuestionId(null);
    writeTestReturnItemToStorage(null);
    try {
      const url = new URL(window.location.href);
      url.searchParams.delete('sectiune');
      url.hash = '';
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history errors
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectSection = (
    sectionId: SectionId,
    options?: {
      scrollToContent?: boolean;
      subAnchor?: string;
      keepDictHighlight?: boolean;
      keepTestReturn?: boolean;
    }
  ) => {
    setActiveSection(sectionId);
    if (sectionId !== 'sec-test-grila') {
      setIsTestInProgress(false);
    }
    if (sectionId !== 'sec-joaca') {
      setIsJoacaMidRound(false);
      setConfirmJoacaExitOpen(false);
    }
    if (!options?.keepDictHighlight) {
      setDictHighlight('');
    }
    if (!options?.keepTestReturn) {
      setTestReturnQuestionId(null);
      writeTestReturnItemToStorage(null);
    }
    if (sectionId === 'sec-test-grila') {
      setSearchQuery('');
    }
    const navMeta =
      sectionId === DICTIONAR_NAV_ITEM.id
        ? DICTIONAR_NAV_ITEM
        : sectionId === JOACA_NAV_ITEM.id
          ? JOACA_NAV_ITEM
          : NAV_ITEMS.find((n) => n.id === sectionId);
    if (navMeta) {
      setCanvasMode(navMeta.canvasMode);
    }
    try {
      const url = new URL(window.location.href);
      url.searchParams.set('sectiune', sectionId);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // Ignore history errors in restricted environments
    }
    if (options?.scrollToContent || options?.subAnchor) {
      window.requestAnimationFrame(() => {
        window.requestAnimationFrame(() => {
          const targetId = options?.subAnchor || 'content-stage';
          const el = document.getElementById(targetId);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
    }
  };

  const guardTopNav = (action: () => void) => {
    if (topNavLocked) {
      setPendingTestNavAction(() => action);
      return;
    }
    action();
  };

  const handleConfirmLeaveTest = () => {
    const action = pendingTestNavAction;
    setPendingTestNavAction(null);
    setIsTestInProgress(false);
    setTestResetNonce((n) => n + 1);
    handlePersistSubmittedGrila(null);
    setTestReturnQuestionId(null);
    writeTestReturnItemToStorage(null);
    action?.();
  };

  const handleRequestExitJoaca = () => {
    if (isJoacaMidRound) {
      setConfirmJoacaExitOpen(true);
      return;
    }
    handleGoHome();
  };

  const handleNavigateFromDictionary = (entry: DictionaryEntry) => {
    pendingDictJumpRef.current = entry;
    setSearchQuery('');
    setDictHighlight(entry.matchText);
    handleSelectSection(entry.targetSection, {
      keepDictHighlight: true,
    });
  };

  const handleJumpToPassage = (
    targetSection: SectionId,
    subAnchor: string | undefined,
    matchText: string,
    fromQuestionId?: number
  ) => {
    if (fromQuestionId !== undefined) {
      setTestReturnQuestionId(fromQuestionId);
      writeTestReturnItemToStorage(fromQuestionId);
    } else {
      setTestReturnQuestionId(null);
      writeTestReturnItemToStorage(null);
    }
    pendingDictJumpRef.current = {
      term: matchText,
      definition: '',
      targetSection,
      subAnchor,
      matchText,
    };
    setSearchQuery('');
    setDictHighlight(matchText);
    handleSelectSection(targetSection, {
      keepDictHighlight: true,
      keepTestReturn: fromQuestionId !== undefined,
    });
  };

  const handleReturnToTest = () => {
    const returnId = testReturnQuestionId;
    setTestReturnQuestionId(null);
    writeTestReturnItemToStorage(null);
    setPendingReturnToQuestionId(returnId);
    setSearchQuery('');
    setDictHighlight('');
    handleSelectSection('sec-test-grila');
  };

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (q.length < 2) return null;

    return SEARCH_DOCUMENTS.reduce<
      Array<{
        id: SectionId;
        anchorId?: string;
        title: string;
        snippet: string;
      }>
    >((acc, doc) => {
      const idx = doc.body.toLowerCase().indexOf(q);
      if (idx !== -1) {
        const start = Math.max(0, idx - 55);
        const end = Math.min(doc.body.length, idx + q.length + 80);
        const snippet =
          (start > 0 ? '...' : '') +
          doc.body.slice(start, end).replace(/\s+/g, ' ') +
          (end < doc.body.length ? '...' : '');
        acc.push({
          id: doc.id,
          anchorId: doc.anchorId,
          title: doc.title,
          snippet,
        });
      }
      return acc;
    }, []);
  }, [searchQuery]);

  const effectiveHighlight =
    searchQuery.trim().length >= 2 ? searchQuery : dictHighlight;

  const printNotice = (
    <div className="print-only-notice" role="alert">
      <div>
        <p className="font-semibold">
          Material educațional cu acces rezervat clasei
        </p>
        <p className="mt-2 text-base">
          Tipărirea și redistribuirea neautorizată a acestui conținut sunt
          interzise.
        </p>
      </div>
    </div>
  );

  const handleToggleProjection = () => {
    if (isProjection) {
      exitProjectionImmediately();
      return;
    }
    document.documentElement.classList.add('projection-mode');
    setIsProjection(true);
    try {
      window.localStorage.setItem(PROJECTION_STORAGE_KEY, 'on');
    } catch {
      // Ignore storage errors
    }
    try {
      if (
        !document.fullscreenElement &&
        document.documentElement.requestFullscreen
      ) {
        document.documentElement.requestFullscreen().catch(() => {});
      }
    } catch {
      // Ignore fullscreen restrictions
    }
  };

  const headerRightIcons = (
    <div className="flex items-center gap-1.5 shrink-0">
      <button
        type="button"
        onClick={handleToggleProjection}
        aria-pressed={isProjection}
        aria-label={
          isProjection ? 'Revino la dimensiunea normală' : 'Mod proiecție'
        }
        title={isProjection ? 'Revino la dimensiunea normală' : 'Mod proiecție'}
        className={`h-8 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5] ${
          isProjection
            ? 'px-2.5 text-xs font-semibold bg-[#B07D2B] border-[#E8D5B5] text-white'
            : 'w-8 bg-white/12 border-white/25 text-[#FFFAF2] hover:bg-white/20'
        }`}
      >
        {isProjection ? (
          <span>Esc</span>
        ) : (
          <Presentation className="w-4 h-4" aria-hidden="true" />
        )}
      </button>

      <button
        type="button"
        onClick={() => setIsDark((prev) => !prev)}
        aria-pressed={isDark}
        aria-label={
          isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'
        }
        title={isDark ? 'Mod luminos' : 'Mod nocturn'}
        className="h-8 p-0.5 inline-flex items-center gap-0.5 rounded-full bg-white/15 border border-white/30 hover:bg-white/22 transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
      >
        <span
          className={`w-6.5 h-6.5 inline-flex items-center justify-center rounded-full transition-colors ${
            !isDark
              ? 'bg-[#FFFAF2] text-[#9B6B1E] shadow-xs'
              : 'text-[#F2E6DA]/60'
          }`}
          aria-hidden="true"
        >
          <Sun className="w-3.5 h-3.5" />
        </span>
        <span
          className={`w-6.5 h-6.5 inline-flex items-center justify-center rounded-full transition-colors ${
            isDark
              ? 'bg-[#1C1917] text-[#F3CF8A] border border-[#B07D2B]/50 shadow-xs'
              : 'text-[#F2E6DA]/75'
          }`}
          aria-hidden="true"
        >
          <Moon className="w-3.5 h-3.5" />
        </span>
      </button>
    </div>
  );

  if (!isUnlocked) {
    return (
      <>
        <AccessGate
          isDark={isDark}
          isProjection={isProjection}
          onToggleDark={() => setIsDark((prev) => !prev)}
          onToggleProjection={handleToggleProjection}
          onUnlock={() => setIsUnlocked(true)}
        />
        {printNotice}
      </>
    );
  }

  const showTestReturnFloating =
    activeSection !== null &&
    activeSection !== 'sec-joaca' &&
    activeSection !== 'sec-test-grila' &&
    testReturnQuestionId !== null &&
    submittedGrilaSnapshot !== null;

  return (
    <>
      <div className="no-print min-h-screen w-full flex flex-col bg-[#FBF9F5] dark:bg-[#12100E] text-stone-900 dark:text-[#F3EFE7] overflow-x-hidden transition-colors">
        <header className="bg-gradient-to-br from-[#2B1D22] via-[#581E28] to-[#7C2A36] dark:from-[#1A1416] dark:via-[#2B161C] dark:to-[#3E1C25] text-[#FFFAF2] border-b-2 border-[#B07D2B] dark:border-[#9A6F28]">
          <div className="app-container max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-3 sm:py-3.5">
            {activeSection === null ? (
              <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[6.25rem_1fr_6.25rem] items-center gap-x-2 gap-y-2.5">
                <div className="hidden sm:block" aria-hidden="true" />
                <h1 className="min-w-0 text-center whitespace-nowrap text-[clamp(0.72rem,2.95vw,1.9rem)] font-semibold tracking-tight text-[#FFFAF2] leading-tight">
                  Originea și evoluția limbii române (OLR)
                </h1>
                <div className="flex justify-end">{headerRightIcons}</div>

                <div className="hidden sm:block" aria-hidden="true" />
                <div className="min-w-0 flex justify-center">
                  <SectionSearchBar
                    query={searchQuery}
                    onChange={(val) => {
                      setSearchQuery(val);
                      if (val) setDictHighlight('');
                    }}
                  />
                </div>
                <div className="hidden sm:block" aria-hidden="true" />
              </div>
            ) : activeSection === 'sec-joaca' ? (
              <div className="grid grid-cols-[1fr_auto] sm:grid-cols-[6.25rem_1fr_6.25rem] items-center gap-x-2">
                <div className="hidden sm:block" aria-hidden="true" />
                <h1 className="min-w-0 text-center whitespace-normal [text-wrap:balance] text-[clamp(0.95rem,3vw,1.55rem)] font-semibold tracking-tight text-[#F5E1BE] leading-tight">
                  Petrecerea cuvintelor: hai la joacă, nu la ascultare!
                </h1>
                <div className="flex justify-end">{headerRightIcons}</div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => guardTopNav(handleGoHome)}
                  aria-disabled={topNavLocked}
                  aria-label="Originea și evoluția limbii române — Acasă"
                  title={
                    topNavLocked
                      ? 'Blocat în timpul testului'
                      : 'Înapoi la pagina principală'
                  }
                  className={`inline-flex items-center gap-1 text-base sm:text-lg font-semibold tracking-wide text-[#FFFAF2] hover:text-[#F5E1BE] whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5] rounded px-1 ${
                    topNavLocked
                      ? 'opacity-65 cursor-not-allowed'
                      : 'cursor-pointer'
                  }`}
                >
                  {topNavLocked && (
                    <Lock className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  )}
                  <span>OLR</span>
                </button>

                {activeSection !== 'sec-test-grila' && (
                  <SectionSearchBar
                    query={searchQuery}
                    onChange={(val) => {
                      setSearchQuery(val);
                      if (val) setDictHighlight('');
                    }}
                    compact
                  />
                )}

                {headerRightIcons}
              </div>
            )}

            {activeSection !== 'sec-test-grila' &&
              activeSection !== 'sec-joaca' &&
              searchResults !== null && (
                <SearchResultsPanel
                  query={searchQuery}
                  results={searchResults}
                  onClear={() => setSearchQuery('')}
                  onSelectResult={(secId, anchorId) =>
                    handleSelectSection(secId, {
                      scrollToContent: true,
                      subAnchor: anchorId,
                    })
                  }
                />
              )}
          </div>
        </header>

        {activeSection !== null && activeSection !== 'sec-joaca' && (
          <nav
            aria-label="Secțiuni tematice"
            className="bg-white dark:bg-[#1A1715] border-b border-stone-200 dark:border-[#36302B] transition-colors"
          >
            <div className="app-container max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2">
              <div className="mb-1.5 flex items-center justify-center">
                <button
                  type="button"
                  aria-disabled={topNavLocked}
                  onClick={() =>
                    guardTopNav(() =>
                      handleSelectSection(DICTIONAR_NAV_ITEM.id, {
                        scrollToContent: true,
                      })
                    )
                  }
                  className={`nav-section-btn inline-flex items-center gap-1.5 px-5 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg border transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C63] ${
                    topNavLocked
                      ? 'opacity-60 cursor-not-allowed'
                      : 'cursor-pointer'
                  } ${
                    activeSection === DICTIONAR_NAV_ITEM.id
                      ? 'bg-[#1F5C63] dark:bg-[#27757E] border-[#1F5C63] dark:border-[#27757E] text-white'
                      : 'bg-[#EAF4F5] dark:bg-[#17292B] border-[#B3D2D6] dark:border-[#2E595F] text-[#1F5C63] dark:text-[#7CC4CB] hover:bg-[#DAECEE] dark:hover:bg-[#1D3538]'
                  }`}
                >
                  {topNavLocked && (
                    <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  )}
                  <span>{DICTIONAR_NAV_ITEM.shortLabel}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 grid-flow-col grid-rows-4 gap-1.5">
                {NAV_ITEMS.slice(0, 8).map((item) => {
                  const isActive = activeSection === item.id;
                  const baseBtn = `nav-section-btn w-full min-w-0 px-2.5 py-1.5 text-center flex items-center justify-center gap-1 text-[13px] sm:text-sm font-semibold rounded-lg border transition-colors whitespace-normal leading-snug touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635] ${
                    topNavLocked
                      ? 'opacity-60 cursor-not-allowed'
                      : 'cursor-pointer'
                  }`;

                  const stateClasses = item.isUtility
                    ? isActive
                      ? 'bg-[#9B6B1E] dark:bg-[#B07D2B] border-[#9B6B1E] dark:border-[#B07D2B] text-white'
                      : 'bg-[#FBF3E2] dark:bg-[#2B2317] border-[#DFC088] dark:border-[#6A5127] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D]'
                    : isActive
                      ? 'bg-[#8B2635] dark:bg-[#A63344] border-[#8B2635] dark:border-[#A63344] text-white'
                      : 'bg-[#FBF9F5] dark:bg-[#24201D] border-stone-200 dark:border-[#3A332E] text-stone-800 dark:text-[#EDE7DC] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:bg-[#FBF2F3] dark:hover:bg-[#331E22] hover:text-[#681925] dark:hover:text-[#EDA3AE]';

                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-disabled={topNavLocked}
                      onClick={() =>
                        guardTopNav(() =>
                          handleSelectSection(item.id, { scrollToContent: true })
                        )
                      }
                      className={`${baseBtn} ${stateClasses}`}
                    >
                      {topNavLocked && (
                        <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      )}
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-1.5 flex flex-wrap items-center justify-center gap-2">
                {NAV_ITEMS.slice(8).map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-disabled={topNavLocked}
                      onClick={() =>
                        guardTopNav(() =>
                          handleSelectSection(item.id, { scrollToContent: true })
                        )
                      }
                      className={`nav-section-btn inline-flex items-center gap-1.5 px-5 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg border transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B07D2B] ${
                        topNavLocked
                          ? 'opacity-65 cursor-not-allowed'
                          : 'cursor-pointer'
                      } ${
                        isActive
                          ? 'bg-[#9B6B1E] dark:bg-[#B07D2B] border-[#9B6B1E] dark:border-[#B07D2B] text-white'
                          : 'bg-[#FBF3E2] dark:bg-[#2B2317] border-[#DFC088] dark:border-[#6A5127] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D]'
                      }`}
                    >
                      {topNavLocked && (
                        <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                      )}
                      <span>{item.shortLabel}</span>
                    </button>
                  );
                })}
                <button
                  type="button"
                  aria-disabled={topNavLocked}
                  onClick={() =>
                    guardTopNav(() =>
                      handleSelectSection(JOACA_NAV_ITEM.id, {
                        scrollToContent: true,
                      })
                    )
                  }
                  className={`nav-section-btn inline-flex items-center gap-1.5 px-5 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg border transition-colors touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D5E36] ${
                    topNavLocked
                      ? 'opacity-60 cursor-not-allowed'
                      : 'cursor-pointer'
                  } ${
                    activeSection === JOACA_NAV_ITEM.id
                      ? 'bg-[#1D5E36] dark:bg-[#267845] border-[#1D5E36] dark:border-[#267845] text-white'
                      : 'bg-[#EEF6F0] dark:bg-[#16291D] border-[#A8D1B5] dark:border-[#2E5D3D] text-[#1D5E36] dark:text-[#7CE0A0] hover:bg-[#DCF0E2] dark:hover:bg-[#1D3626]'
                  }`}
                >
                  {topNavLocked && (
                    <Lock className="w-3 h-3 shrink-0" aria-hidden="true" />
                  )}
                  <span>{JOACA_NAV_ITEM.shortLabel}</span>
                </button>
              </div>
            </div>
          </nav>
        )}

        <main
          className={`app-container flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 ${
            activeSection === 'sec-joaca' || showTestReturnFloating
              ? 'joaca-main'
              : ''
          }`}
        >
          {activeSection === null ? (
            <HomeLanding
              onSelectSection={(secId) =>
                handleSelectSection(secId, { scrollToContent: true })
              }
            />
          ) : (
            <div id="content-stage" className="scroll-mt-8">
              {activeSection === 'sec-quiz' ? (
                <QuizPanel
                  onJumpToSection={(secId) =>
                    handleSelectSection(secId, { scrollToContent: true })
                  }
                />
              ) : activeSection === 'sec-test-grila' ? (
                <GrilaTestPanel
                  onJumpToPassage={handleJumpToPassage}
                  onTestInProgressChange={setIsTestInProgress}
                  resetNonce={testResetNonce}
                  savedSnapshot={submittedGrilaSnapshot}
                  onPersistSubmittedSnapshot={handlePersistSubmittedGrila}
                  returnToQuestionId={pendingReturnToQuestionId}
                  onReturnScrollHandled={handleReturnScrollHandled}
                />
              ) : activeSection === 'sec-joaca' ? (
                <GamesPanel
                  onJumpToPassage={handleJumpToPassage}
                  onMidRoundChange={setIsJoacaMidRound}
                />
              ) : (
                renderSectionById(
                  activeSection,
                  effectiveHighlight,
                  activeSection === 'sec-teritoriu' ||
                    activeSection === 'sec-straturi' ||
                    activeSection === 'sec-parasirea' ? (
                    <InteractiveCanvas
                      mode={canvasMode}
                      allowMapMode={activeSection === 'sec-teritoriu'}
                      allowStrataMode={activeSection === 'sec-straturi'}
                      allowTimelineMode={
                        activeSection === 'sec-teritoriu' ||
                        activeSection === 'sec-parasirea'
                      }
                      isDark={isDark}
                      onModeChange={setCanvasMode}
                      onSelectSection={(secId, subAnchor) =>
                        handleSelectSection(secId, {
                          scrollToContent: true,
                          subAnchor,
                        })
                      }
                    />
                  ) : undefined,
                  undefined,
                  handleNavigateFromDictionary
                )
              )}
            </div>
          )}
        </main>

        {/* Modal avertizare părăsire/restartare test din butoanele de sus */}
        {pendingTestNavAction && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="test-lock-warn-title"
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4"
          >
            <div className="w-full max-w-md rounded-xl bg-white dark:bg-[#1C1917] border border-[#DFC088] dark:border-[#6A5127] p-5 sm:p-6 shadow-xl space-y-4 text-center">
              <AlertTriangle
                className="w-9 h-9 mx-auto text-[#B07D2B] dark:text-[#ECC781]"
                aria-hidden="true"
              />
              <h3
                id="test-lock-warn-title"
                className="text-lg font-semibold text-stone-900 dark:text-[#F5F1EA]"
              >
                Atenție — test în desfășurare
              </h3>
              <p className="text-[15px] text-stone-700 dark:text-[#D4CCC0] leading-relaxed">
                Butoanele de sus nu sunt accesibile în timpul testului. Dacă
                continui, punctajul obținut până acum se va pierde, iar testul
                se va restarta.
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setPendingTestNavAction(null)}
                  className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:border-[#1F5C63] transition-colors cursor-pointer"
                >
                  Rămân în test
                </button>
                <button
                  type="button"
                  onClick={handleConfirmLeaveTest}
                  className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
                >
                  Resetează testul și continuă
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Modal confirmare ieșire din pagina Joacă în timpul unei runde active */}
        {confirmJoacaExitOpen && isJoacaMidRound && (
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="joaca-exit-warn-title"
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/55 px-4"
          >
            <div className="w-full max-w-md rounded-xl bg-white dark:bg-[#1C1917] border border-[#DFC088] dark:border-[#6A5127] p-5 sm:p-6 shadow-xl space-y-4 text-center">
              <AlertTriangle
                className="w-9 h-9 mx-auto text-[#B07D2B] dark:text-[#ECC781]"
                aria-hidden="true"
              />
              <h3
                id="joaca-exit-warn-title"
                className="text-lg font-semibold text-stone-900 dark:text-[#F5F1EA]"
              >
                Ieșire din rundă
              </h3>
              <p className="text-[15px] text-stone-700 dark:text-[#D4CCC0] leading-relaxed">
                Dacă ieși acum, runda începută se pierde și se resetează.
                Continui?
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => setConfirmJoacaExitOpen(false)}
                  className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:border-[#1F5C63] transition-colors cursor-pointer"
                >
                  Rămân în joc
                </button>
                <button
                  type="button"
                  onClick={handleGoHome}
                  className="nav-section-btn px-4 py-2 text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
                >
                  Spre lecții
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Butoane flotante: pe pagina Joacă sau la revenirea din feedback-ul testului sunt verticale în extreme (nu acoperă textul) pe același rând */}
        {activeSection === 'sec-joaca' ? (
          <>
            <div
              aria-label="Înapoi la lecții"
              className="no-print fixed bottom-4 left-1.5 sm:bottom-6 sm:left-2.5 z-40"
            >
              <button
                type="button"
                onClick={handleRequestExitJoaca}
                aria-label="Spre lecții"
                title="Spre lecții"
                className="floating-nav-btn w-8 py-2.5 px-1 flex flex-col items-center justify-center gap-1.5 rounded-full bg-[#1D5E36] dark:bg-[#267845] text-white border border-[#A8D1B5]/50 shadow-md hover:bg-[#144426] dark:hover:bg-[#1D5E36] transition-colors cursor-pointer touch-manipulation"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="joaca-vertical-text text-[12px] font-semibold leading-none whitespace-nowrap">
                  Spre lecții
                </span>
              </button>
            </div>

            <div
              aria-label="Navigare rapidă"
              className="no-print fixed bottom-4 right-1.5 sm:bottom-6 sm:right-2.5 z-40"
            >
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: 'instant' as ScrollBehavior,
                  });
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                aria-label="Sus"
                title="Mergi sus"
                className="floating-nav-btn w-8 py-2.5 px-1 flex flex-col items-center justify-center gap-1.5 rounded-full bg-[#8B2635] dark:bg-[#A63344] text-white border border-[#B07D2B]/40 shadow-md hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
              >
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="joaca-vertical-text text-[12px] font-semibold leading-none whitespace-nowrap">
                  Sus
                </span>
              </button>
            </div>
          </>
        ) : showTestReturnFloating ? (
          <>
            <div
              aria-label="Înapoi la test"
              className="no-print fixed bottom-4 left-1.5 sm:bottom-6 sm:left-2.5 z-40"
            >
              <button
                type="button"
                onClick={handleReturnToTest}
                aria-label="Înapoi la test"
                title="Înapoi la itemul din test"
                className="floating-nav-btn w-8 py-2.5 px-1 flex flex-col items-center justify-center gap-1.5 rounded-full bg-[#1F5C63] dark:bg-[#27757E] text-white border border-[#9EC3C8]/50 shadow-md hover:bg-[#17464C] dark:hover:bg-[#1E5C63] transition-colors cursor-pointer touch-manipulation"
              >
                <ArrowLeft className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="joaca-vertical-text text-[12px] font-semibold leading-none whitespace-nowrap">
                  Înapoi
                </span>
              </button>
            </div>

            <div
              aria-label="Navigare rapidă"
              className="no-print fixed bottom-4 right-1.5 sm:bottom-6 sm:right-2.5 z-40"
            >
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: 'instant' as ScrollBehavior,
                  });
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                aria-label="Sus"
                title="Mergi sus"
                className="floating-nav-btn w-8 py-2.5 px-1 flex flex-col items-center justify-center gap-1.5 rounded-full bg-[#8B2635] dark:bg-[#A63344] text-white border border-[#B07D2B]/40 shadow-md hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
              >
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span className="joaca-vertical-text text-[12px] font-semibold leading-none whitespace-nowrap">
                  Sus
                </span>
              </button>
            </div>
          </>
        ) : (
          activeSection !== null && (
            <div
              aria-label="Navigare rapidă"
              className="no-print fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end"
            >
              <button
                type="button"
                onClick={() => {
                  window.scrollTo({
                    top: 0,
                    behavior: 'instant' as ScrollBehavior,
                  });
                  document.documentElement.scrollTop = 0;
                  document.body.scrollTop = 0;
                }}
                aria-label="Sus"
                title="Mergi sus"
                className="floating-nav-btn inline-flex items-center gap-1.5 px-3.5 py-1.5 text-[13px] font-semibold rounded-full bg-[#8B2635] dark:bg-[#A63344] text-white border border-[#B07D2B]/40 shadow-md hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
              >
                <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>Sus</span>
              </button>
            </div>
          )
        )}

        <footer
          className={`app-container max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 text-center ${
            activeSection !== null ? 'pb-20' : 'pb-6'
          }`}
        >
          <p className="text-[11px] sm:text-xs text-stone-500 dark:text-[#9A9185] leading-relaxed text-center">
            Material educațional cu acces rezervat clasei · Redistribuirea
            neautorizată este interzisă.
          </p>
        </footer>
      </div>
      {printNotice}
    </>
  );
}
