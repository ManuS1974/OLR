import React, { useState } from 'react';
import { Eye, EyeOff, Lock, Moon, Sun, ArrowRight, Presentation } from 'lucide-react';

const ACCESS_CODE_HASH =
  '43a76f80919f3d882ef32646865ff577139a5022f36a20f7df35222c9f7d693f';

export const ACCESS_SESSION_KEY = 'olr_group_access_token';

function timingSafeHexEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

async function computeSha256Hex(value: string): Promise<string> {
  const bytes = new TextEncoder().encode(value);
  const digest = await window.crypto.subtle.digest('SHA-256', bytes);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, '0'))
    .join('');
}

export function hasValidAccessSession(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    const stored = window.sessionStorage.getItem(ACCESS_SESSION_KEY);
    return typeof stored === 'string' && timingSafeHexEqual(stored, ACCESS_CODE_HASH);
  } catch {
    return false;
  }
}

interface AccessGateProps {
  isDark: boolean;
  isProjection: boolean;
  onToggleDark: () => void;
  onToggleProjection: () => void;
  onUnlock: () => void;
}

export const AccessGate: React.FC<AccessGateProps> = ({
  isDark,
  isProjection,
  onToggleDark,
  onToggleProjection,
  onUnlock,
}) => {
  const [code, setCode] = useState('');
  const [showCode, setShowCode] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isChecking, setIsChecking] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const candidate = code.trim();
    if (!candidate) {
      setError('Introdu codul de acces primit pentru clasă.');
      return;
    }

    if (!window.crypto?.subtle) {
      setError(
        'Browserul curent nu permite verificarea securizată (folosește o conexiune HTTPS).'
      );
      return;
    }

    setIsChecking(true);
    setError(null);
    try {
      const candidateHash = await computeSha256Hex(candidate);
      if (timingSafeHexEqual(candidateHash, ACCESS_CODE_HASH)) {
        try {
          window.sessionStorage.setItem(ACCESS_SESSION_KEY, candidateHash);
        } catch {
          // Session stays unlocked in memory if sessionStorage is restricted
        }
        setCode('');
        onUnlock();
      } else {
        setError('Cod de acces incorect. Verifică datele și încearcă din nou.');
      }
    } catch {
      setError('Nu s-a putut verifica codul de acces. Încearcă din nou.');
    } finally {
      setIsChecking(false);
    }
  };

  return (
    <div className="no-print min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#12100E] text-stone-900 dark:text-[#F3EFE7] overflow-x-hidden transition-colors">
      {/* Top bar with icon-only projection & theme toggles */}
      <div className="app-container w-full max-w-5xl mx-auto px-4 sm:px-6 pt-4 flex items-center justify-end gap-1.5">
        <button
          type="button"
          onClick={onToggleProjection}
          aria-pressed={isProjection}
          aria-label={isProjection ? 'Revino la dimensiunea normală' : 'Mod proiecție'}
          title={isProjection ? 'Revino la dimensiunea normală' : 'Mod proiecție'}
          className={`h-8 inline-flex items-center justify-center rounded-lg border transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635] ${
            isProjection
              ? 'px-2.5 text-xs font-semibold bg-[#B07D2B] border-[#B07D2B] text-white'
              : 'w-8 border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#1C1917] text-stone-800 dark:text-[#F3EFE7] hover:border-[#8B2635] dark:hover:border-[#D97A88]'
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
          onClick={onToggleDark}
          aria-pressed={isDark}
          aria-label={isDark ? 'Comută la modul luminos' : 'Comută la modul nocturn'}
          title={isDark ? 'Mod luminos' : 'Mod nocturn'}
          className="h-8 p-0.5 inline-flex items-center gap-0.5 rounded-full border border-stone-300 dark:border-[#4A423B] bg-stone-200/70 dark:bg-[#24201D] hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors shrink-0 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
        >
          <span
            className={`w-6.5 h-6.5 inline-flex items-center justify-center rounded-full transition-colors ${
              !isDark
                ? 'bg-white text-[#9B6B1E] shadow-xs'
                : 'text-[#9A9185]'
            }`}
            aria-hidden="true"
          >
            <Sun className="w-3.5 h-3.5" />
          </span>
          <span
            className={`w-6.5 h-6.5 inline-flex items-center justify-center rounded-full transition-colors ${
              isDark
                ? 'bg-[#141210] text-[#F3CF8A] border border-[#6A5127] shadow-xs'
                : 'text-stone-500'
            }`}
            aria-hidden="true"
          >
            <Moon className="w-3.5 h-3.5" />
          </span>
        </button>
      </div>

      {/* Centered Access Card */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 sm:px-6 py-10">
        <div className="w-full max-w-md bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl overflow-hidden shadow-xs transition-colors">
          <div className="bg-gradient-to-br from-[#2B1D22] via-[#581E28] to-[#7C2A36] dark:from-[#1A1416] dark:via-[#2B161C] dark:to-[#3E1C25] text-[#FFFAF2] border-b-2 border-[#B07D2B] px-6 py-6 text-center">
            <div className="w-11 h-11 mx-auto mb-3 rounded-lg bg-white/12 border border-white/25 flex items-center justify-center">
              <Lock className="w-5 h-5 text-[#F3CF8A]" aria-hidden="true" />
            </div>
            <h1 className="font-semibold tracking-tight text-[#FFFAF2] text-[clamp(1.35rem,3.6vw,1.75rem)] leading-snug">
              Originea și evoluția limbii române
            </h1>
            <p className="text-sm text-[#F2E6DA]/90 mt-1.5 text-center">
              Acces rezervat clasei
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 sm:p-7 space-y-4" noValidate>
            <div>
              <label
                htmlFor="access-code-input"
                className="block text-sm font-semibold text-stone-800 dark:text-[#EFE9DE] mb-1.5"
              >
                Cod de acces
              </label>
              <div className="relative flex items-center">
                <input
                  id="access-code-input"
                  type={showCode ? 'text' : 'password'}
                  value={code}
                  onChange={(e) => {
                    setCode(e.target.value);
                    if (error) setError(null);
                  }}
                  autoComplete="off"
                  autoCapitalize="characters"
                  spellCheck={false}
                  placeholder="Introdu codul de acces"
                  aria-invalid={error ? 'true' : 'false'}
                  aria-describedby={error ? 'access-code-error' : undefined}
                  className="w-full min-h-[48px] pl-3.5 pr-12 py-2.5 text-sm sm:text-base rounded-lg bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-[#4A423B] text-stone-900 dark:text-[#F5F1EA] placeholder:text-stone-400 dark:placeholder:text-[#847C72] focus:outline-none focus:ring-2 focus:ring-[#8B2635] dark:focus:ring-[#D97A88] focus:border-transparent transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowCode((prev) => !prev)}
                  aria-label={showCode ? 'Ascunde codul' : 'Afișează codul'}
                  aria-pressed={showCode}
                  className="absolute right-2 min-w-[36px] min-h-[36px] inline-flex items-center justify-center rounded-md text-stone-500 dark:text-[#A39A8E] hover:text-stone-900 dark:hover:text-[#F5F1EA] hover:bg-stone-200/70 dark:hover:bg-[#2A2521] transition-colors cursor-pointer touch-manipulation"
                >
                  {showCode ? (
                    <EyeOff className="w-4 h-4" aria-hidden="true" />
                  ) : (
                    <Eye className="w-4 h-4" aria-hidden="true" />
                  )}
                </button>
              </div>
              {error && (
                <p
                  id="access-code-error"
                  role="alert"
                  className="mt-2 text-xs sm:text-sm font-medium text-[#9E1C1C] dark:text-[#F28B8B]"
                >
                  {error}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isChecking}
              className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] dark:hover:bg-[#8E2B3A] disabled:opacity-60 transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
            >
              {isChecking ? 'Se verifică...' : 'Intră în aplicație'}
              {!isChecking && <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />}
            </button>

            <p className="text-xs text-center text-stone-500 dark:text-[#9E9588] pt-1">
              Accesul rămâne activ doar în fila curentă a browserului.
            </p>
          </form>
        </div>

        <p className="mt-6 text-xs text-center text-stone-500 dark:text-[#9A9185] max-w-md leading-relaxed">
          Material educațional cu acces rezervat clasei · Redistribuirea neautorizată este interzisă.
        </p>
      </main>
    </div>
  );
};
