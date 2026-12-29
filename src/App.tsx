import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUp, Download, Moon, Sun, Presentation } from 'lucide-react';
import {
  CanvasMode,
  NAV_ITEMS,
  SectionId,
} from './data/romanianHistoryData';
import { SEARCH_DOCUMENTS } from './data/searchIndex';
import { InteractiveCanvas } from './components/InteractiveCanvas';
import { renderSectionById } from './components/SectionPanels';
import { QuizPanel } from './components/QuizPanel';
import { GrilaTestPanel } from './components/GrilaTestPanel';
import { HomeLanding } from './components/HomeLanding';
import { AccessGate, hasValidAccessSession } from './components/AccessGate';
import { SectionSearchBar } from './components/SectionSearchBar';
import { SectionFooterActions } from './components/SectionFooterActions';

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

const ALL_CONTENT_SECTIONS: SectionId[] = [
  'sec-teritoriu',
  'sec-rosetti',
  'sec-straturi',
  'sec-parasirea',
  'sec-dialecte',
  'sec-cronicari',
  'sec-alfabete',
];

const THEME_STORAGE_KEY = 'limba-romana-theme';
const PROJECTION_STORAGE_KEY = 'limba-romana-projection';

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
  if (candidate && NAV_ITEMS.some((n) => n.id === candidate)) {
    return candidate as SectionId;
  }
  return null;
}

function getInitialTheme(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(THEME_STORAGE_KEY) === 'dark';
  } catch {
    return false;
  }
}

function getInitialProjection(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return window.localStorage.getItem(PROJECTION_STORAGE_KEY) === 'on';
  } catch {
    return false;
  }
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
  const [isDark, setIsDark] = useState<boolean>(() => getInitialTheme());
  const [isProjection, setIsProjection] = useState<boolean>(() =>
    getInitialProjection()
  );
  const [isUnlocked, setIsUnlocked] = useState<boolean>(() =>
    hasValidAccessSession()
  );
  const [isZipping, setIsZipping] = useState<boolean>(false);
  const [zipMessage, setZipMessage] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, isDark ? 'dark' : 'light');
    } catch {
      // Ignore storage errors in restricted environments
    }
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

  const handleGoHome = () => {
    setActiveSection(null);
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
    options?: { scrollToContent?: boolean; subAnchor?: string }
  ) => {
    setActiveSection(sectionId);
    if (sectionId === 'sec-test-grila') {
      setSearchQuery('');
    }
    const navMeta = NAV_ITEMS.find((n) => n.id === sectionId);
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

  const inlineSearchBar = (
    <SectionSearchBar
      query={searchQuery}
      onChange={setSearchQuery}
      results={searchResults}
      onSelectResult={(secId, anchorId) =>
        handleSelectSection(secId, {
          scrollToContent: true,
          subAnchor: anchorId,
        })
      }
    />
  );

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
    const next = !isProjection;
    setIsProjection(next);
    try {
      if (next) {
        if (!document.fullscreenElement && document.documentElement.requestFullscreen) {
          document.documentElement.requestFullscreen().catch(() => {});
        }
      } else if (document.fullscreenElement && document.exitFullscreen) {
        document.exitFullscreen().catch(() => {});
      }
    } catch {
      // Fullscreen API may be restricted in embedded iframes; CSS full-screen projection mode still applies
    }
  };

  const handleDownloadGithubZip = async () => {
    if (!import.meta.env.DEV || isZipping) return;
    setIsZipping(true);
    setZipMessage(null);
    try {
      const response = await fetch('/__editor/github-pages.zip', {
        cache: 'no-store',
      });
      if (!response.ok) {
        throw new Error('Nu s-a putut genera arhiva ZIP.');
      }
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = 'github-pages-update.zip';
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setZipMessage('Arhiva ZIP a fost descărcată.');
    } catch {
      setZipMessage('Eroare la generarea arhivei ZIP.');
    } finally {
      setIsZipping(false);
    }
  };

  const editorZipHeaderControl = import.meta.env.DEV ? (
    <button
      type="button"
      onClick={handleDownloadGithubZip}
      disabled={isZipping}
      title={zipMessage ?? 'Descarcă index.html și assets/ pentru GitHub Pages'}
      className="no-print h-9 inline-flex items-center gap-1.5 px-2.5 text-xs font-semibold rounded-lg border border-[#E8D5B5]/60 bg-[#B07D2B]/85 text-[#FFFAF2] hover:bg-[#B07D2B] disabled:opacity-60 transition-colors shrink-0 whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
    >
      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>
        {isZipping ? 'ZIP...' : zipMessage === 'Arhiva ZIP a fost descărcată.' ? 'ZIP descărcat' : 'Actualizare GitHub (ZIP)'}
      </span>
    </button>
  ) : null;

  const editorZipGateControl = import.meta.env.DEV ? (
    <button
      type="button"
      onClick={handleDownloadGithubZip}
      disabled={isZipping}
      title={zipMessage ?? 'Descarcă index.html și assets/ pentru GitHub Pages'}
      className="no-print min-h-[44px] inline-flex items-center gap-1.5 px-3 text-xs font-semibold rounded-lg border border-[#B07D2B] bg-[#FBF3E2] dark:bg-[#2B2317] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D] disabled:opacity-60 transition-colors shrink-0 whitespace-nowrap cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
    >
      <Download className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
      <span>
        {isZipping ? 'ZIP...' : zipMessage === 'Arhiva ZIP a fost descărcată.' ? 'ZIP descărcat' : 'Actualizare GitHub (ZIP)'}
      </span>
    </button>
  ) : null;

  if (!isUnlocked) {
    return (
      <>
        <AccessGate
          isDark={isDark}
          isProjection={isProjection}
          onToggleDark={() => setIsDark((prev) => !prev)}
          onToggleProjection={handleToggleProjection}
          onUnlock={() => setIsUnlocked(true)}
          editorAction={editorZipGateControl}
        />
        {printNotice}
      </>
    );
  }

  return (
    <>
    <div className="no-print min-h-screen w-full flex flex-col bg-[#FBF9F5] dark:bg-[#12100E] text-stone-900 dark:text-[#F3EFE7] overflow-x-hidden transition-colors">
      {/* Editorial Header (Single-line centered Title + icon-only Projection & Theme toggles + compact Search Bar) */}
      <header className="bg-gradient-to-br from-[#2B1D22] via-[#581E28] to-[#7C2A36] dark:from-[#1A1416] dark:via-[#2B161C] dark:to-[#3E1C25] text-[#FFFAF2] border-b-2 border-[#B07D2B] dark:border-[#9A6F28]">
        <div className="app-container max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 pt-3.5 pb-5 sm:pt-5 sm:pb-6">
          <div className="flex items-center justify-end gap-1.5 mb-2 sm:mb-1">
            {editorZipHeaderControl}
            <button
              type="button"
              onClick={handleToggleProjection}
              aria-pressed={isProjection}
              aria-label={
                isProjection
                  ? 'Dezactivează modul proiecție (ecran mare / distanță)'
                  : 'Activează modul proiecție (ecran mare / distanță)'
              }
              title={
                isProjection
                  ? 'Dezactivează modul proiecție (tot ecranul)'
                  : 'Mod proiecție (tot ecranul / distanță)'
              }
              className={`w-9 h-9 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5] ${
                isProjection
                  ? 'bg-[#B07D2B] border-[#E8D5B5] text-white'
                  : 'bg-white/12 border-white/25 text-[#FFFAF2] hover:bg-white/20'
              }`}
            >
              <Presentation className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-pressed={isDark}
              aria-label={isDark ? 'Mod luminos' : 'Mod nocturn'}
              title={isDark ? 'Mod luminos' : 'Mod nocturn'}
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-white/12 border border-white/25 text-[#FFFAF2] hover:bg-white/20 transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8D5B5]"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-[#F3CF8A]" aria-hidden="true" />
              ) : (
                <Moon className="w-4 h-4 text-[#E8D5B5]" aria-hidden="true" />
              )}
            </button>
          </div>

          <h1 className="w-full text-center whitespace-nowrap text-[clamp(0.95rem,3.6vw,2.25rem)] font-semibold tracking-tight text-[#FFFAF2] leading-tight">
            {activeSection ? (
              <button
                type="button"
                onClick={handleGoHome}
                className="whitespace-nowrap text-center hover:text-[#F5E1BE] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8D5B5] rounded"
              >
                Originea și evoluția limbii române
              </button>
            ) : (
              'Originea și evoluția limbii române'
            )}
          </h1>

          {activeSection !== 'sec-test-grila' && inlineSearchBar}
        </div>
      </header>

      {/* Compact Section Navigation Toolbar (2 equal columns, no arrows) */}
      {activeSection !== null && (
        <nav
          aria-label="Secțiuni tematice"
          className="bg-white dark:bg-[#1A1715] border-b border-stone-200 dark:border-[#36302B] transition-colors"
        >
          <div className="app-container max-w-7xl mx-auto px-3.5 sm:px-6 lg:px-8 py-2.5">
            <div className="grid grid-cols-2 grid-flow-col grid-rows-5 gap-1.5 sm:gap-2">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const baseBtn =
                  'w-full min-w-0 px-2.5 py-1.5 text-center flex items-center justify-center text-xs sm:text-[13px] font-semibold rounded-lg border transition-colors whitespace-normal leading-snug cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]';

                let stateClasses = '';
                if (item.isUtility) {
                  stateClasses = isActive
                    ? 'bg-[#9B6B1E] dark:bg-[#B07D2B] border-[#9B6B1E] dark:border-[#B07D2B] text-white'
                    : 'bg-[#FBF3E2] dark:bg-[#2B2317] border-[#DFC088] dark:border-[#6A5127] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D]';
                } else {
                  stateClasses = isActive
                    ? 'bg-[#8B2635] dark:bg-[#A63344] border-[#8B2635] dark:border-[#A63344] text-white'
                    : 'bg-[#FBF9F5] dark:bg-[#24201D] border-stone-200 dark:border-[#3A332E] text-stone-800 dark:text-[#EDE7DC] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:bg-[#FBF2F3] dark:hover:bg-[#331E22] hover:text-[#681925] dark:hover:text-[#EDA3AE]';
                }

                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      handleSelectSection(item.id, { scrollToContent: true })
                    }
                    className={`${baseBtn} ${stateClasses}`}
                  >
                    {item.shortLabel}
                  </button>
                );
              })}
            </div>
          </div>
        </nav>
      )}

      {/* Main Workspace */}
      <main className="app-container flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6">
        {/* Home Landing Screen OR Selected Button Content */}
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
                onGoHome={handleGoHome}
                onJumpToSection={(secId) =>
                  handleSelectSection(secId, { scrollToContent: true })
                }
              />
            ) : activeSection === 'sec-test-grila' ? (
              <GrilaTestPanel
                onGoHome={handleGoHome}
                onJumpToSection={(secId, subAnchor) =>
                  handleSelectSection(secId, {
                    scrollToContent: true,
                    subAnchor,
                  })
                }
              />
            ) : activeSection === 'sec-all' ? (
              <div className="space-y-6">
                <section className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs text-center transition-colors">
                  <h2 className="text-[clamp(1.3rem,3vw,1.875rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
                    Recapitulare integrală
                  </h2>
                </section>
                {ALL_CONTENT_SECTIONS.map((id) => (
                  <React.Fragment key={id}>
                    {renderSectionById(
                      id,
                      searchQuery,
                      undefined,
                      undefined,
                      handleGoHome
                    )}
                  </React.Fragment>
                ))}
                <SectionFooterActions onGoHome={handleGoHome} />
              </div>
            ) : (
              renderSectionById(
                activeSection,
                searchQuery,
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
                handleGoHome
              )
            )}
          </div>
        )}
      </main>

      {/* Floating Sus Arrow Button (visible in every section & scroll position) */}
      {activeSection !== null && (
        <div
          aria-label="Navigare rapidă"
          className="no-print fixed bottom-4 right-3.5 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end"
        >
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            aria-label="Sus"
            title="Mergi sus"
            className="floating-nav-btn inline-flex items-center gap-1 px-3 py-1.5 text-xs font-semibold rounded-full bg-[#8B2635] dark:bg-[#A63344] text-white border border-[#B07D2B]/40 shadow-md hover:bg-[#681925] dark:hover:bg-[#8E2B3A] transition-colors cursor-pointer touch-manipulation"
          >
            <ArrowUp className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>Sus</span>
          </button>
        </div>
      )}

      <footer
        className={`app-container max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 text-center ${
          activeSection !== null ? 'pb-20 sm:pb-10' : 'pb-6'
        }`}
      >
        <p className="text-[11px] sm:text-xs text-stone-500 dark:text-[#9A9185] leading-relaxed text-center">
          Material educațional cu acces rezervat clasei · Redistribuirea neautorizată este interzisă.
        </p>
      </footer>
    </div>
    {printNotice}
    </>
  );
}
