import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  ArrowUp,
  BookOpen,
  CheckCircle2,
  Clock,
  Gamepad2,
  Heart,
  HelpCircle,
  Link2,
  RotateCcw,
  ShieldCheck,
  Shuffle,
  Sparkles,
  Trophy,
  XCircle,
} from 'lucide-react';
import {
  SectionId,
  SLAVONIC_ALPHABET_EQUIVALENCES,
} from '../data/romanianHistoryData';
import {
  CIPHER_CHALLENGES,
  CipherWordChallenge,
  MATCHING_DECKS,
  MatchingPair,
  StratumOrigin,
  TIMELINE_EVENTS_POOL,
  TimelineEventCard,
  WORD_PASSPORT_POOL,
  WordPassportCard,
} from '../data/gamesData';

type GameId = 'vama' | 'coresi' | 'timp' | 'gura';

export interface GamesPanelProps {
  onJumpToPassage?: (
    targetSection: SectionId,
    subAnchor: string | undefined,
    matchText: string
  ) => void;
  onExitToApp?: () => void;
}

interface GameMeta {
  id: GameId;
  shortTitle: string;
  title: string;
  subtitle: string;
  howToPlay: string;
  scoring: string;
  accentBg: string;
  accentBorder: string;
  accentText: string;
  buttonBg: string;
  icon: React.FC<{ className?: string }>;
}

const GAMES_META: GameMeta[] = [
  {
    id: 'vama',
    shortTitle: 'Vama Cuvintelor',
    title: 'Vama Cuvintelor: „Pașaportul, vă rog!”',
    subtitle: 'Grănicerul etimologic la porțile limbii române',
    howToPlay:
      'Îți apar pe rând 12 cuvinte din aplicație (bază extinsă, mereu alte cuvinte!). Apasă ștampila potrivită — Substrat (dac), Strat (latin) sau Adstrat (slav) — înainte să pierzi cele 3 vieți. Următorul cuvânt intră automat după feedback, iar la finalul rundei primești lista completă cu linkuri directe către pasajele din aplicație.',
    scoring:
      '+10 puncte pentru un răspuns corect și +15 puncte (+5 bonus) pentru fiecare răspuns corect consecutiv (serie ×2, ×3…). Răspunsul greșit aduce 0 puncte, scade o viață și resetează seria (nu există punctaj parțial). Recordul personal se salvează.',
    accentBg: 'bg-[#FBF2F3] dark:bg-[#2F1B1F]',
    accentBorder: 'border-[#E0B8BF] dark:border-[#6B333D]',
    accentText: 'text-[#8B2635] dark:text-[#F4A7B2]',
    buttonBg: 'bg-[#8B2635] dark:bg-[#A63344] hover:bg-[#681925] dark:hover:bg-[#8E2B3A]',
    icon: ShieldCheck,
  },
  {
    id: 'coresi',
    shortTitle: 'Criptograma lui Coresi',
    title: 'Criptograma lui Coresi: Cine a scris asta?',
    subtitle: 'Spargem codul literelor slavone și chirilice',
    howToPlay:
      'Vei primi un cuvânt vechi scris cu litere chirilice (precum С, Х, Щ, Ѱ, Ъ, Ꙋ, Ѫ). Alege piesele latine de jos în ordinea corectă pentru a umple căsuțele. Ai buton de indiciu și butonul „Spionaj” cu tabelul alfabetului; după ce descifrezi corect, treci automat la cuvântul următor.',
    scoring:
      '+20 de puncte pentru un cuvânt descifrat fără ajutor; dacă folosești „Indiciu” sau „Spionaj: tabel”, primești punctaj parțial: +10 puncte (maxim 120 p pe set). Încercările greșite nu se penalizează, iar recordul se salvează.',
    accentBg: 'bg-[#EAF4F5] dark:bg-[#17292B]',
    accentBorder: 'border-[#B3D2D6] dark:border-[#2E595F]',
    accentText: 'text-[#1F5C63] dark:text-[#7CC4CB]',
    buttonBg: 'bg-[#1F5C63] dark:bg-[#27757E] hover:bg-[#17464C] dark:hover:bg-[#1E5C63]',
    icon: BookOpen,
  },
  {
    id: 'timp',
    shortTitle: 'Mașina Timpului',
    title: 'Mașina Timpului Scârțâie: Pune Istoria la Loc!',
    subtitle: 'Un ucenic distrat a amestecat secolele',
    howToPlay:
      'Primești 5 evenimente din istoria limbii române, fără ani (din 18 evenimente mereu recombinate). Așază-le în ordine cronologică (de la cel mai vechi sus la cel mai nou jos) folosind săgețile ↑/↓ sau apăsând pe două cartonașe pentru a le schimba locul. Apoi apasă „Verifică cronologia!”.',
    scoring:
      '5/5 din prima încercare aduce 100 de puncte. Fiecare verificare suplimentară nereușită scade 15 puncte (minim 20 p dacă rezolvi singur). Dacă folosești „Arată răspunsul”, primești punctaj parțial: +15 puncte pentru fiecare eveniment deja așezat corect la ultima verificare. Recordul se salvează.',
    accentBg: 'bg-[#FBF3E2] dark:bg-[#2B2317]',
    accentBorder: 'border-[#DFC088] dark:border-[#6A5127]',
    accentText: 'text-[#7A510D] dark:text-[#F0CF8E]',
    buttonBg: 'bg-[#9B6B1E] dark:bg-[#B07D2B] hover:bg-[#7A510D] dark:hover:bg-[#9B6B1E]',
    icon: Clock,
  },
  {
    id: 'gura',
    shortTitle: 'Gura Târgului',
    title: 'Gura Târgului: „Cine-a zis-o, măi frate?”',
    subtitle: 'Potrivește citate, teorii și cuvinte din Dicționar',
    howToPlay:
      'Alege unul dintre cele 3 seturi tematice regenerabile. Apasă pe un cartonaș din coloana din stânga, apoi pe perechea lui din dreapta. Potrivirile corecte rămân blocate pe verde până când rezolvi toate cele 6 perechi.',
    scoring:
      '+20 de puncte pentru fiecare pereche potrivită corect (maxim 120 p pe set). Fiecare împerechere greșită scade 5 puncte (scorul nu coboară sub 0). Nu există punctaj parțial pe pereche, iar recordul personal se salvează.',
    accentBg: 'bg-[#EEF6F0] dark:bg-[#16291D]',
    accentBorder: 'border-[#B4D8BF] dark:border-[#2E5D3D]',
    accentText: 'text-[#1D5E36] dark:text-[#7CE0A0]',
    buttonBg: 'bg-[#1D5E36] dark:bg-[#267845] hover:bg-[#144426] dark:hover:bg-[#1D5E36]',
    icon: Link2,
  },
];

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function drawNonRepeating<T>(
  pool: T[],
  count: number,
  getKey: (item: T) => string,
  usedKeys: Set<string>
): T[] {
  const unseen = shuffle(pool.filter((item) => !usedKeys.has(getKey(item))));
  if (unseen.length >= count) {
    const picked = unseen.slice(0, count);
    picked.forEach((item) => usedKeys.add(getKey(item)));
    return picked;
  }
  const pickedKeys = new Set(unseen.map(getKey));
  const refill = shuffle(pool.filter((item) => !pickedKeys.has(getKey(item)))).slice(
    0,
    Math.max(0, count - unseen.length)
  );
  const combined = shuffle([...unseen, ...refill]);
  usedKeys.clear();
  combined.forEach((item) => usedKeys.add(getKey(item)));
  return combined;
}

const VAMA_BEST_KEY = 'olr-joc-vama-best';
const CORESI_BEST_KEY = 'olr-joc-coresi-best';
const TIMP_BEST_KEY = 'olr-joc-timp-best';
const GURA_BEST_KEY = 'olr-joc-gura-best';

function getSavedBest(key: string): number {
  try {
    const val = Number(window.localStorage.getItem(key) || '0');
    return Number.isFinite(val) && val > 0 ? val : 0;
  } catch {
    return 0;
  }
}

function saveBest(key: string, score: number) {
  try {
    const prev = getSavedBest(key);
    if (score > prev) {
      window.localStorage.setItem(key, String(score));
    }
  } catch {
    // Ignore storage errors
  }
}

/* =========================================================================
 * GAME 1: Vama Cuvintelor (uppercase big term, no „Pașaport lexical”, passage link)
 * ========================================================================= */
function drawPassportRound(usedWords: Set<string>): WordPassportCard[] {
  const sub = drawNonRepeating(
    WORD_PASSPORT_POOL.filter((w) => w.origin === 'substrat'),
    4,
    (w) => w.word.toLowerCase(),
    usedWords
  );
  const str = drawNonRepeating(
    WORD_PASSPORT_POOL.filter((w) => w.origin === 'strat'),
    4,
    (w) => w.word.toLowerCase(),
    usedWords
  );
  const ads = drawNonRepeating(
    WORD_PASSPORT_POOL.filter((w) => w.origin === 'adstrat'),
    4,
    (w) => w.word.toLowerCase(),
    usedWords
  );
  return shuffle([...sub, ...str, ...ads]);
}

function getSectionLabelForOrigin(origin: StratumOrigin): string {
  if (origin === 'substrat') return 'Substratul traco-dac';
  if (origin === 'strat') return 'Stratul latin';
  return 'Adstratul slav';
}

function getMatchTermForWord(word: string): string {
  const stripped = word.replace(/^a\s+(se\s+)?/i, '').trim();
  return stripped || word;
}

const VamaCuvintelorGame: React.FC<{
  onJumpToPassage?: GamesPanelProps['onJumpToPassage'];
  onRoundCompleteChange?: (isComplete: boolean) => void;
}> = ({ onJumpToPassage, onRoundCompleteChange }) => {
  const usedWordsRef = useRef<Set<string>>(new Set());
  const advanceTimerRef = useRef<number | null>(null);
  const [deck, setDeck] = useState<WordPassportCard[]>(() =>
    drawPassportRound(usedWordsRef.current)
  );
  const [index, setIndex] = useState(0);
  const [lives, setLives] = useState(3);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [best, setBest] = useState<number>(() => getSavedBest(VAMA_BEST_KEY));
  const [history, setHistory] = useState<
    Array<{ card: WordPassportCard; chosen: StratumOrigin; correct: boolean }>
  >([]);
  const [feedback, setFeedback] = useState<{
    correct: boolean;
    chosen: StratumOrigin;
    card: WordPassportCard;
    nextLives: number;
    nextIndex: number;
  } | null>(null);
  const [finished, setFinished] = useState(false);

  const current = deck[index];

  useEffect(() => {
    onRoundCompleteChange?.(finished);
  }, [finished, onRoundCompleteChange]);

  const clearTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const commitAdvance = (nextLives: number, nextIndex: number) => {
    clearTimer();
    if (nextLives <= 0 || nextIndex >= deck.length) {
      setFinished(true);
      setFeedback(null);
      return;
    }
    setIndex(nextIndex);
    setFeedback(null);
  };

  const scheduleAutoAdvance = (
    nextLives: number,
    nextIndex: number,
    delayMs: number
  ) => {
    clearTimer();
    advanceTimerRef.current = window.setTimeout(() => {
      commitAdvance(nextLives, nextIndex);
    }, delayMs);
  };

  const restart = () => {
    clearTimer();
    setDeck(drawPassportRound(usedWordsRef.current));
    setIndex(0);
    setLives(3);
    setScore(0);
    setStreak(0);
    setHistory([]);
    setFeedback(null);
    setFinished(false);
  };

  const handleStamp = (choice: StratumOrigin) => {
    if (feedback || finished || !current) return;
    const isCorrect = choice === current.origin;
    const nextIndex = index + 1;
    let nextLives = lives;

    if (isCorrect) {
      const nextStreak = streak + 1;
      const gained = 10 + (nextStreak >= 2 ? 5 : 0);
      const nextScore = score + gained;
      setStreak(nextStreak);
      setScore(nextScore);
      saveBest(VAMA_BEST_KEY, nextScore);
      setBest((prev) => Math.max(prev, nextScore));
    } else {
      nextLives = lives - 1;
      setStreak(0);
      setLives(nextLives);
    }

    setHistory((prev) => [...prev, { card: current, chosen: choice, correct: isCorrect }]);
    setFeedback({
      correct: isCorrect,
      chosen: choice,
      card: current,
      nextLives,
      nextIndex,
    });

    scheduleAutoAdvance(nextLives, nextIndex, isCorrect ? 1500 : 2300);
  };

  const originButtons: Array<{
    id: StratumOrigin;
    title: string;
    sub: string;
    style: string;
  }> = [
    {
      id: 'substrat',
      title: 'Substrat',
      sub: 'traco-dac',
      style:
        'border-[#B07D2B] dark:border-[#9A6F28] bg-[#FBF3E2] dark:bg-[#2B2317] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D]',
    },
    {
      id: 'strat',
      title: 'Strat',
      sub: 'latin',
      style:
        'border-[#8B2635] dark:border-[#A63344] bg-[#FBF2F3] dark:bg-[#331E22] text-[#681925] dark:text-[#F4A7B2] hover:bg-[#F4DFE2] dark:hover:bg-[#41242A]',
    },
    {
      id: 'adstrat',
      title: 'Adstrat',
      sub: 'slav',
      style:
        'border-[#1F5C63] dark:border-[#2E595F] bg-[#EAF4F5] dark:bg-[#17292B] text-[#17464C] dark:text-[#8DD3DA] hover:bg-[#DAECEE] dark:hover:bg-[#1D3538]',
    },
  ];

  if (finished) {
    const wonAll = lives > 0;
    return (
      <div className="box-text p-5 sm:p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-5">
        <div className="text-center space-y-3">
          <Trophy className="w-10 h-10 mx-auto text-[#B07D2B] dark:text-[#ECC781]" />
          <h3 className="text-xl font-semibold text-stone-900 dark:text-[#F5F1EA]">
            {wonAll
              ? 'Vamă trecută cu brio! Niciun cuvânt nu te-a păcălit.'
              : 'S-a epuizat cerneala la ștampilă!'}
          </h3>
          <p className="no-indent text-center text-stone-700 dark:text-[#D4CCC0] tabular-nums">
            Scor final: <strong>{score} puncte</strong> · Recordul tău:{' '}
            <strong>{best} puncte</strong>
          </p>
          <button
            type="button"
            onClick={restart}
            className="nav-section-btn inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Set nou la vamă
          </button>
        </div>

        {history.length > 0 && (
          <div className="pt-4 border-t border-stone-200 dark:border-[#36302B] space-y-2.5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-[#9E9588] text-center">
              Verifică în lecție cuvintele din această rundă
            </h4>
            <div className="space-y-2">
              {history.map((item, idx) => (
                <div
                  key={`${item.card.word}-${idx}`}
                  className={`p-3 rounded-lg border flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 ${
                    item.correct
                      ? 'bg-[#F2FBF5] dark:bg-[#14291C] border-[#2B8A4B]/40'
                      : 'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C]/50'
                  }`}
                >
                  <div className="flex items-start gap-2 min-w-0">
                    {item.correct ? (
                      <CheckCircle2 className="w-4 h-4 text-[#195E33] dark:text-[#6EE79E] shrink-0 mt-1" />
                    ) : (
                      <XCircle className="w-4 h-4 text-[#9E1C1C] dark:text-[#F28B8B] shrink-0 mt-1" />
                    )}
                    <p className="no-indent text-stone-900 dark:text-[#F5F1EA]">
                      <strong className="uppercase">{item.card.word}</strong> —{' '}
                      <strong>{item.card.label}</strong>
                      {!item.correct && (
                        <span className="text-[#9E1C1C] dark:text-[#F9B4B4]">
                          {' '}
                          (ai ales {item.chosen === 'substrat' ? 'Substrat' : item.chosen === 'strat' ? 'Strat' : 'Adstrat'})
                        </span>
                      )}
                    </p>
                  </div>
                  {onJumpToPassage && (
                    <button
                      type="button"
                      onClick={() =>
                        onJumpToPassage(
                          'sec-straturi',
                          item.card.origin,
                          getMatchTermForWord(item.card.word)
                        )
                      }
                      className="nav-section-btn inline-flex items-center gap-1 px-2.5 py-1 text-[12.5px] font-semibold rounded-md border border-[#1F5C63]/40 bg-white dark:bg-[#1C1917] text-[#1F5C63] dark:text-[#7CC4CB] hover:border-[#1F5C63] whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                    >
                      Vezi: {getSectionLabelForOrigin(item.card.origin)}
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {/* HUD */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] text-sm">
        <div className="flex items-center gap-1" aria-label={`Vieți rămase: ${lives}`}>
          {[0, 1, 2].map((i) => (
            <Heart
              key={i}
              className={`w-4 h-4 ${
                i < lives
                  ? 'fill-[#C43C3C] text-[#C43C3C]'
                  : 'text-stone-300 dark:text-[#4D453E]'
              }`}
            />
          ))}
        </div>
        <div className="tabular-nums font-semibold text-stone-800 dark:text-[#EDE7DC]">
          Cuvântul {index + 1} / {deck.length}
        </div>
        <div className="tabular-nums font-semibold text-[#681925] dark:text-[#F4A7B2]">
          Scor: {score}{' '}
          {streak >= 2 && (
            <span className="text-[#9B6B1E] dark:text-[#ECC781]">· Serie ×{streak}</span>
          )}
        </div>
      </div>

      {/* Term Card (large uppercase Romanian word, no „Pașaport lexical”) */}
      <div className="box-text p-6 sm:p-9 rounded-xl bg-white dark:bg-[#191614] border-2 border-dashed border-[#B07D2B]/60 dark:border-[#6A5127] text-center space-y-2.5">
        <div className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-wide text-stone-900 dark:text-[#FFFAF2] py-2 uppercase">
          {current?.word.toLocaleUpperCase('ro-RO')}
        </div>
        <p className="no-indent text-center text-stone-600 dark:text-[#B8B0A4]">
          Ce ștampilă pui pe acest cuvânt?
        </p>
      </div>

      {/* Stamp Buttons */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        {originButtons.map((btn) => {
          const isLocked = Boolean(feedback);
          const isCorrectChoice = feedback && btn.id === feedback.card.origin;
          const isWrongChoice =
            feedback && btn.id === feedback.chosen && !feedback.correct;
          let extra = '';
          if (isCorrectChoice) {
            extra =
              'ring-2 ring-[#2B8A4B] !bg-[#E1F3E7] dark:!bg-[#163321] !border-[#2B8A4B]';
          } else if (isWrongChoice) {
            extra =
              'ring-2 ring-[#C43C3C] !bg-[#FCE8E8] dark:!bg-[#3A191A] !border-[#C43C3C]';
          } else if (isLocked) {
            extra = 'opacity-60';
          }

          return (
            <button
              key={btn.id}
              type="button"
              disabled={isLocked}
              onClick={() => handleStamp(btn.id)}
              className={`nav-section-btn px-4 py-3 rounded-lg border-2 text-center transition-all cursor-pointer disabled:cursor-default ${btn.style} ${extra}`}
            >
              <span className="block font-bold text-sm sm:text-base">{btn.title}</span>
              <span className="block text-xs opacity-85">({btn.sub})</span>
            </button>
          );
        })}
      </div>

      {/* Auto-advancing Feedback Banner (passage links moved to final summary to prevent peeking) */}
      {feedback && (
        <div
          role="status"
          onClick={() => commitAdvance(feedback.nextLives, feedback.nextIndex)}
          className={`box-text p-4 rounded-lg border flex items-start gap-2.5 cursor-pointer ${
            feedback.correct
              ? 'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] dark:border-[#3FA665]'
              : 'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] dark:border-[#D96565]'
          }`}
        >
          {feedback.correct ? (
            <CheckCircle2 className="w-5 h-5 text-[#195E33] dark:text-[#6EE79E] shrink-0 mt-0.5" />
          ) : (
            <XCircle className="w-5 h-5 text-[#9E1C1C] dark:text-[#F28B8B] shrink-0 mt-0.5" />
          )}
          <p className="no-indent text-stone-900 dark:text-[#F5F1EA]">
            <strong>
              {feedback.correct
                ? streak >= 2
                  ? 'Aprobat! Serie fierbinte (+15 p).'
                  : 'Aprobat! (+10 p).'
                : 'Ups, a trecut granița greșită!'}
            </strong>{' '}
            „{feedback.card.word}” provine din <strong>{feedback.card.label}</strong>.{' '}
            {feedback.card.clue}
          </p>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * GAME 2: Criptograma lui Coresi (32-word bank, regenerable, auto-advance)
 * ========================================================================= */
const DISTRACTOR_LATIN_POOL = [
  'C',
  'X',
  'P',
  'B',
  'S',
  'H',
  'R',
  'Ă',
  'Â',
  'Ș',
  'Ț',
  'Z',
  'U',
  'G',
  'E',
  'D',
  'O',
  'A',
  'I',
];

function buildTileBank(
  challenge: CipherWordChallenge
): Array<{ id: string; char: string }> {
  const needed = [...challenge.latinTiles];
  const extras = shuffle(
    DISTRACTOR_LATIN_POOL.filter((ch) => !needed.includes(ch))
  ).slice(0, 3);
  return shuffle([...needed, ...extras]).map((char, idx) => ({
    id: `${challenge.id}-${idx}-${char}`,
    char,
  }));
}

const CoresiCipherGame: React.FC<{
  onRoundCompleteChange?: (isComplete: boolean) => void;
}> = ({ onRoundCompleteChange }) => {
  const usedIdsRef = useRef<Set<string>>(new Set());
  const advanceTimerRef = useRef<number | null>(null);
  const [challenges, setChallenges] = useState<CipherWordChallenge[]>(() =>
    drawNonRepeating(CIPHER_CHALLENGES, 6, (c) => c.id, usedIdsRef.current)
  );
  const [roundIdx, setRoundIdx] = useState(0);
  const [bank, setBank] = useState<Array<{ id: string; char: string }>>(() =>
    buildTileBank(challenges[0])
  );
  const [slots, setSlots] = useState<Array<{ id: string; char: string } | null>>(
    () => Array(challenges[0].latinTiles.length).fill(null)
  );
  const [showHint, setShowHint] = useState(false);
  const [showTable, setShowTable] = useState(false);
  const [solved, setSolved] = useState(false);
  const [checkedWrong, setCheckedWrong] = useState<boolean[]>([]);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => getSavedBest(CORESI_BEST_KEY));
  const [finished, setFinished] = useState(false);

  const current = challenges[roundIdx];

  useEffect(() => {
    onRoundCompleteChange?.(finished);
  }, [finished, onRoundCompleteChange]);

  const clearTimer = () => {
    if (advanceTimerRef.current !== null) {
      window.clearTimeout(advanceTimerRef.current);
      advanceTimerRef.current = null;
    }
  };

  useEffect(() => {
    return () => clearTimer();
  }, []);

  const loadWord = (list: CipherWordChallenge[], idx: number) => {
    const ch = list[idx];
    setRoundIdx(idx);
    setBank(buildTileBank(ch));
    setSlots(Array(ch.latinTiles.length).fill(null));
    setShowHint(false);
    setSolved(false);
    setCheckedWrong([]);
  };

  const advanceToNextWord = () => {
    clearTimer();
    if (roundIdx + 1 >= challenges.length) {
      setFinished(true);
      return;
    }
    loadWord(challenges, roundIdx + 1);
  };

  const restartAll = () => {
    clearTimer();
    const nextList = drawNonRepeating(
      CIPHER_CHALLENGES,
      6,
      (c) => c.id,
      usedIdsRef.current
    );
    setChallenges(nextList);
    setScore(0);
    setFinished(false);
    setShowTable(false);
    loadWord(nextList, 0);
  };

  const handlePickTile = (tile: { id: string; char: string }) => {
    if (solved || finished) return;
    const emptyIdx = slots.findIndex((s) => s === null);
    if (emptyIdx === -1) return;

    const nextSlots = [...slots];
    nextSlots[emptyIdx] = tile;
    setSlots(nextSlots);
    setBank((prev) => prev.filter((t) => t.id !== tile.id));
    setCheckedWrong([]);

    if (nextSlots.every((s) => s !== null)) {
      const wrongFlags = nextSlots.map(
        (s, i) => (s?.char ?? '') !== current.latinTiles[i]
      );
      if (wrongFlags.every((w) => !w)) {
        setSolved(true);
        const bonus = showHint || showTable ? 10 : 20;
        const nextScore = score + bonus;
        setScore(nextScore);
        saveBest(CORESI_BEST_KEY, nextScore);
        setBest((prev) => Math.max(prev, nextScore));
        clearTimer();
        advanceTimerRef.current = window.setTimeout(() => {
          if (roundIdx + 1 >= challenges.length) {
            setFinished(true);
          } else {
            loadWord(challenges, roundIdx + 1);
          }
        }, 1900);
      } else {
        setCheckedWrong(wrongFlags);
      }
    }
  };

  const handleReturnSlot = (slotIdx: number) => {
    if (solved || finished) return;
    const tile = slots[slotIdx];
    if (!tile) return;
    const nextSlots = [...slots];
    nextSlots[slotIdx] = null;
    setSlots(nextSlots);
    setBank((prev) => [...prev, tile]);
    setCheckedWrong([]);
  };

  if (finished) {
    return (
      <div className="box-text p-6 rounded-xl bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] text-center space-y-4">
        <Trophy className="w-10 h-10 mx-auto text-[#1F5C63] dark:text-[#7CC4CB]" />
        <h3 className="text-xl font-semibold text-stone-900 dark:text-[#F5F1EA]">
          Bravo! Diaconul Coresi te-ar angaja ucenic-șef!
        </h3>
        <p className="no-indent text-center text-stone-700 dark:text-[#D4CCC0] tabular-nums">
          Ai descifrat toate cele {challenges.length} cuvinte chirilice · Scor:{' '}
          <strong>{score} / {challenges.length * 20} p</strong> · Record:{' '}
          <strong>{best} p</strong>
        </p>
        <button
          type="button"
          onClick={restartAll}
          className="nav-section-btn inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#1F5C63] dark:bg-[#27757E] text-white hover:bg-[#17464C] transition-colors cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Set nou de criptograme
        </button>
      </div>
    );
  }

  const hasWrongFeedback = checkedWrong.some(Boolean);

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] text-sm">
        <span className="font-semibold text-stone-800 dark:text-[#EDE7DC] tabular-nums">
          Criptograma {roundIdx + 1} / {challenges.length}
        </span>
        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => setShowHint(true)}
            className="nav-section-btn inline-flex items-center gap-1 px-2.5 py-1 text-[13px] font-semibold rounded-md border border-[#DFC088] dark:border-[#6A5127] bg-[#FBF3E2] dark:bg-[#2B2317] text-[#6B470C] dark:text-[#F0CF8E] cursor-pointer"
          >
            <HelpCircle className="w-3.5 h-3.5" />
            Indiciu
          </button>
          <button
            type="button"
            onClick={() => setShowTable((v) => !v)}
            className="nav-section-btn inline-flex items-center gap-1 px-2.5 py-1 text-[13px] font-semibold rounded-md border border-[#B3D2D6] dark:border-[#2E595F] bg-[#EAF4F5] dark:bg-[#17292B] text-[#1F5C63] dark:text-[#7CC4CB] cursor-pointer"
          >
            <BookOpen className="w-3.5 h-3.5" />
            {showTable ? 'Ascunde tabelul' : 'Spionaj: tabel'}
          </button>
          <span className="font-semibold text-[#1F5C63] dark:text-[#7CC4CB] tabular-nums">
            Scor: {score}
          </span>
        </div>
      </div>

      {showHint && (
        <div className="box-text p-3 rounded-lg bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127] text-stone-800 dark:text-[#F0CF8E]">
          <p className="no-indent">
            <strong>Indiciu:</strong> {current.hint}
          </p>
        </div>
      )}

      {showTable && (
        <div className="p-3 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F] max-h-48 overflow-y-auto">
          <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-1.5 text-center">
            {SLAVONIC_ALPHABET_EQUIVALENCES.slice(0, 36).map((item) => (
              <div
                key={item.cyrillic}
                className="px-1.5 py-1 rounded bg-white/85 dark:bg-[#1C1917] border border-[#CFE0E2] dark:border-[#2E595F] text-xs"
              >
                <div className="font-bold text-[#1F5C63] dark:text-[#7CC4CB]">
                  {item.cyrillic.split(' ')[0]}
                </div>
                <div className="text-stone-700 dark:text-[#D4CCC0]">
                  {item.latinEquivalent.split(' ')[0]}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="p-5 sm:p-7 rounded-xl bg-white dark:bg-[#191614] border border-stone-200 dark:border-[#38322D]">
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-3">
          {current.cyrillicTiles.map((glyph, idx) => {
            const filled = slots[idx];
            const isWrong = checkedWrong[idx];
            return (
              <div key={idx} className="flex flex-col items-center gap-2">
                <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-[#2B1D22] dark:bg-[#2F1B20] border border-[#B07D2B]/70 text-[#FFFAF2] flex items-center justify-center text-2xl sm:text-3xl font-bold select-none">
                  {glyph}
                </div>
                <button
                  type="button"
                  onClick={() => handleReturnSlot(idx)}
                  disabled={!filled || solved}
                  aria-label={filled ? `Scoate litera ${filled.char}` : 'Căsuță goală'}
                  className={`w-12 h-12 sm:w-14 sm:h-14 rounded-lg border-2 font-bold text-lg sm:text-xl flex items-center justify-center transition-colors ${
                    solved
                      ? 'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] text-[#144B27] dark:text-[#9CF2BA]'
                      : isWrong
                        ? 'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] text-[#9E1C1C] dark:text-[#F9B4B4] cursor-pointer'
                        : filled
                          ? 'bg-[#EAF4F5] dark:bg-[#17292B] border-[#1F5C63] dark:border-[#7CC4CB] text-[#17464C] dark:text-[#FFFAF2] cursor-pointer hover:opacity-85'
                          : 'bg-[#FBF9F5] dark:bg-[#24201D] border-dashed border-stone-300 dark:border-[#4A423B] text-stone-400'
                  }`}
                >
                  {filled ? filled.char : '?'}
                </button>
              </div>
            );
          })}
        </div>

        {hasWrongFeedback && !solved && (
          <p className="no-indent text-center mt-4 text-[#9E1C1C] dark:text-[#F28B8B] font-medium">
            Aproape! Apasă pe căsuțele roșii ca să le scoți și să pui litera corectă.
          </p>
        )}

        {!solved && (
          <div className="mt-6 pt-4 border-t border-stone-200 dark:border-[#36302B]">
            <p className="no-indent text-center text-stone-500 dark:text-[#9E9588] mb-3">
              Alege piesele latine de mai jos (click pe o căsuță umplută pentru a o schimba):
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              {bank.map((tile) => (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => handlePickTile(tile)}
                  className="nav-section-btn min-w-[2.75rem] h-11 px-3 rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-900 dark:text-[#F5F1EA] font-bold text-base hover:border-[#1F5C63] hover:bg-[#EAF4F5] dark:hover:bg-[#17292B] transition-colors cursor-pointer"
                >
                  {tile.char}
                </button>
              ))}
            </div>
          </div>
        )}

        {solved && (
          <div
            role="status"
            onClick={advanceToNextWord}
            className="mt-5 p-4 rounded-lg bg-[#E1F3E7] dark:bg-[#163321] border border-[#2B8A4B] dark:border-[#3FA665] flex items-start gap-2.5 cursor-pointer"
          >
            <CheckCircle2 className="w-5 h-5 text-[#195E33] dark:text-[#6EE79E] shrink-0 mt-0.5" />
            <p className="no-indent text-stone-900 dark:text-[#F5F1EA]">
              <strong>Descifrat: {current.answerWord}!</strong> {current.originNote}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
 * GAME 3: Mașina Timpului Scârțâie (18-event regenerable bank)
 * ========================================================================= */
function drawTimelineRound(usedIds: Set<string>): TimelineEventCard[] {
  const picked = drawNonRepeating(
    TIMELINE_EVENTS_POOL,
    5,
    (e) => e.id,
    usedIds
  );
  let scrambled = shuffle(picked);
  const sortedIds = [...picked]
    .sort((a, b) => a.orderKey - b.orderKey)
    .map((e) => e.id)
    .join(',');
  if (scrambled.map((e) => e.id).join(',') === sortedIds) {
    scrambled = [scrambled[1], scrambled[0], ...scrambled.slice(2)];
  }
  return scrambled;
}

const TimeMachineGame: React.FC<{
  onRoundCompleteChange?: (isComplete: boolean) => void;
}> = ({ onRoundCompleteChange }) => {
  const usedIdsRef = useRef<Set<string>>(new Set());
  const [items, setItems] = useState<TimelineEventCard[]>(() =>
    drawTimelineRound(usedIdsRef.current)
  );
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);
  const [checked, setChecked] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [attempts, setAttempts] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => getSavedBest(TIMP_BEST_KEY));

  const sortedReference = useMemo(
    () => [...items].sort((a, b) => a.orderKey - b.orderKey),
    [items]
  );

  const exactMatchesCount = items.filter(
    (ev, idx) => ev.id === sortedReference[idx].id
  ).length;
  const allCorrect = exactMatchesCount === items.length;

  useEffect(() => {
    onRoundCompleteChange?.(checked && allCorrect);
  }, [checked, allCorrect, onRoundCompleteChange]);

  const swapPositions = (a: number, b: number) => {
    if (a === b || b < 0 || b >= items.length) return;
    setItems((prev) => {
      const next = [...prev];
      [next[a], next[b]] = [next[b], next[a]];
      return next;
    });
    setChecked(false);
    setSelectedIdx(null);
  };

  const handleCardClick = (idx: number) => {
    if (revealed || (checked && allCorrect)) return;
    if (selectedIdx === null) {
      setSelectedIdx(idx);
    } else if (selectedIdx === idx) {
      setSelectedIdx(null);
    } else {
      swapPositions(selectedIdx, idx);
    }
  };

  const handleCheck = () => {
    const nextAttempts = attempts + 1;
    setChecked(true);
    setSelectedIdx(null);
    setAttempts(nextAttempts);

    if (allCorrect) {
      const finalScore = Math.max(20, 100 - (nextAttempts - 1) * 15);
      setScore(finalScore);
      saveBest(TIMP_BEST_KEY, finalScore);
      setBest((prev) => Math.max(prev, finalScore));
    } else {
      // Partial progress score for events already placed correctly
      setScore(exactMatchesCount * 15);
    }
  };

  const handleRevealSolution = () => {
    const partial = checked ? exactMatchesCount * 15 : 0;
    setScore(partial);
    if (partial > 0) {
      saveBest(TIMP_BEST_KEY, partial);
      setBest((prev) => Math.max(prev, partial));
    }
    setItems(sortedReference);
    setChecked(true);
    setRevealed(true);
    setSelectedIdx(null);
  };

  const handleNewRound = () => {
    setItems(drawTimelineRound(usedIdsRef.current));
    setSelectedIdx(null);
    setChecked(false);
    setRevealed(false);
    setAttempts(0);
    setScore(0);
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] text-sm">
        <span className="font-semibold text-stone-800 dark:text-[#EDE7DC]">
          De la cel mai vechi (1) la cel mai nou (5)
        </span>
        <div className="flex flex-wrap items-center gap-3 tabular-nums font-semibold text-[#7A510D] dark:text-[#F0CF8E]">
          <span>Încercări: {attempts}</span>
          <span>Scor: {score} / 100</span>
          {best > 0 && <span className="opacity-85">Record: {best}</span>}
        </div>
      </div>

      <div className="space-y-2.5">
        {items.map((ev, idx) => {
          const correctPos = sortedReference.findIndex((s) => s.id === ev.id);
          const isExact = checked && idx === correctPos;
          const needsUp = checked && idx > correctPos;
          const needsDown = checked && idx < correctPos;
          const isSelected = selectedIdx === idx;

          let cardStyle =
            'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#38322D] hover:border-[#B07D2B]';
          if (isSelected) {
            cardStyle =
              'bg-[#FBF3E2] dark:bg-[#2E2414] border-[#B07D2B] ring-2 ring-[#B07D2B]/40';
          } else if (isExact) {
            cardStyle =
              'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] dark:border-[#3FA665]';
          } else if (needsUp || needsDown) {
            cardStyle =
              'bg-[#FCE8E8] dark:bg-[#3A191A] border-[#C43C3C] dark:border-[#D96565]';
          }

          return (
            <div
              key={ev.id}
              onClick={() => handleCardClick(idx)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleCardClick(idx);
                }
              }}
              className={`box-text p-3.5 sm:p-4 rounded-xl border flex items-center gap-3 transition-all cursor-pointer ${cardStyle}`}
            >
              <span className="w-7 h-7 rounded-full bg-stone-100 dark:bg-[#2B2622] border border-stone-300 dark:border-[#4A423B] text-stone-800 dark:text-[#F5F1EA] font-bold text-sm inline-flex items-center justify-center shrink-0 tabular-nums">
                {idx + 1}
              </span>

              <div className="flex-1 min-w-0">
                <p className="no-indent font-semibold text-stone-900 dark:text-[#F5F1EA]">
                  {ev.title}
                </p>
                {(isExact || revealed) && (
                  <p className="no-indent text-xs text-[#195E33] dark:text-[#6EE79E] mt-0.5 font-semibold">
                    {ev.yearLabel} — {ev.shortNote}
                  </p>
                )}
                {needsUp && (
                  <p className="no-indent text-xs text-[#9E1C1C] dark:text-[#F28B8B] mt-0.5 font-medium">
                    A fost mai devreme! Mută cartonașul mai sus ↑
                  </p>
                )}
                {needsDown && (
                  <p className="no-indent text-xs text-[#9E1C1C] dark:text-[#F28B8B] mt-0.5 font-medium">
                    A fost mai târziu! Mută cartonașul mai jos ↓
                  </p>
                )}
              </div>

              {!revealed && !(checked && allCorrect) && (
                <div
                  className="flex flex-col gap-1 shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => swapPositions(idx, idx - 1)}
                    aria-label="Mută mai sus"
                    className="w-7 h-7 rounded border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-700 dark:text-[#EDE7DC] disabled:opacity-35 inline-flex items-center justify-center hover:border-[#B07D2B] cursor-pointer"
                  >
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === items.length - 1}
                    onClick={() => swapPositions(idx, idx + 1)}
                    aria-label="Mută mai jos"
                    className="w-7 h-7 rounded border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-700 dark:text-[#EDE7DC] disabled:opacity-35 inline-flex items-center justify-center hover:border-[#B07D2B] cursor-pointer"
                  >
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {checked && allCorrect && (
        <div className="box-text p-4 rounded-lg bg-[#E1F3E7] dark:bg-[#163321] border border-[#2B8A4B] dark:border-[#3FA665] text-center">
          <p className="no-indent text-center font-semibold text-[#144B27] dark:text-[#9CF2BA] tabular-nums">
            {revealed
              ? `Ordinea corectă afișată · Punctaj parțial obținut: ${score} / 100 p · Record: ${best} p.`
              : `Mașina timpului toarce perfect! 5/5 în ${attempts} ${
                  attempts === 1 ? 'încercare' : 'încercări'
                } · Scor: ${score} / 100 p · Record: ${best} p.`}
          </p>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-center gap-2.5 pt-1">
        {!(checked && allCorrect) && (
          <>
            <button
              type="button"
              onClick={handleCheck}
              className="nav-section-btn px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#9B6B1E] dark:bg-[#B07D2B] text-white hover:bg-[#7A510D] transition-colors cursor-pointer"
            >
              Verifică cronologia!
            </button>
            <button
              type="button"
              onClick={handleRevealSolution}
              className="nav-section-btn px-3.5 py-2 text-[13px] sm:text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:bg-stone-100 dark:hover:bg-[#312C28] transition-colors cursor-pointer"
            >
              Arată răspunsul
            </button>
          </>
        )}
        <button
          type="button"
          onClick={handleNewRound}
          className="nav-section-btn inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Set nou (5 evenimente)
        </button>
      </div>
    </div>
  );
};

/* =========================================================================
 * GAME 4: Gura Târgului (enlarged regenerable pools across all 3 decks)
 * ========================================================================= */
const GuraTarguluiGame: React.FC<{
  onRoundCompleteChange?: (isComplete: boolean) => void;
}> = ({ onRoundCompleteChange }) => {
  const usedPerDeckRef = useRef<Record<string, Set<string>>>({});

  const drawDeckPairs = (id: string): MatchingPair[] => {
    if (!usedPerDeckRef.current[id]) {
      usedPerDeckRef.current[id] = new Set<string>();
    }
    const deck = MATCHING_DECKS.find((d) => d.id === id) ?? MATCHING_DECKS[0];
    return drawNonRepeating(deck.pairs, 6, (p) => p.id, usedPerDeckRef.current[id]);
  };

  const [deckId, setDeckId] = useState<string>(MATCHING_DECKS[0].id);
  const [pairs, setPairs] = useState<MatchingPair[]>(() =>
    drawDeckPairs(MATCHING_DECKS[0].id)
  );
  const [leftOrder, setLeftOrder] = useState<MatchingPair[]>(() => shuffle(pairs));
  const [rightOrder, setRightOrder] = useState<MatchingPair[]>(() => shuffle(pairs));
  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>([]);
  const [wrongMsg, setWrongMsg] = useState<string | null>(null);
  const [mistakes, setMistakes] = useState(0);
  const [score, setScore] = useState(0);
  const [best, setBest] = useState<number>(() => getSavedBest(GURA_BEST_KEY));

  const deckMeta = MATCHING_DECKS.find((d) => d.id === deckId) ?? MATCHING_DECKS[0];
  const allMatched = matchedIds.length === pairs.length && pairs.length > 0;

  useEffect(() => {
    onRoundCompleteChange?.(allMatched);
  }, [allMatched, onRoundCompleteChange]);

  const startDeck = (nextId: string) => {
    const nextPairs = drawDeckPairs(nextId);
    setDeckId(nextId);
    setPairs(nextPairs);
    setLeftOrder(shuffle(nextPairs));
    setRightOrder(shuffle(nextPairs));
    setSelectedLeft(null);
    setMatchedIds([]);
    setWrongMsg(null);
    setMistakes(0);
    setScore(0);
  };

  const handleRightClick = (rightId: string) => {
    if (matchedIds.includes(rightId)) return;
    if (!selectedLeft) {
      setWrongMsg('Alege întâi un cartonaș din coloana din stânga.');
      return;
    }
    if (selectedLeft === rightId) {
      const nextMatched = [...matchedIds, rightId];
      const nextScore = score + 20;
      setMatchedIds(nextMatched);
      setScore(nextScore);
      setSelectedLeft(null);
      setWrongMsg(null);
      if (nextMatched.length === pairs.length) {
        saveBest(GURA_BEST_KEY, nextScore);
        setBest((prev) => Math.max(prev, nextScore));
      }
    } else {
      setMistakes((m) => m + 1);
      setScore((prev) => Math.max(0, prev - 5));
      setWrongMsg('Nu se potrivesc (−5 p) — mai încearcă, nu se supără nimeni!');
      setSelectedLeft(null);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-center gap-2">
        {MATCHING_DECKS.map((d) => (
          <button
            key={d.id}
            type="button"
            onClick={() => startDeck(d.id)}
            className={`nav-section-btn px-3.5 py-1.5 text-[13px] sm:text-sm font-semibold rounded-lg border transition-colors cursor-pointer ${
              deckId === d.id
                ? 'bg-[#1D5E36] dark:bg-[#267845] border-[#1D5E36] text-white'
                : 'bg-[#FBF9F5] dark:bg-[#24201D] border-stone-300 dark:border-[#4A423B] text-stone-800 dark:text-[#EDE7DC] hover:border-[#1D5E36]'
            }`}
          >
            {d.label}
          </button>
        ))}
        <button
          type="button"
          onClick={() => startDeck(deckId)}
          className="nav-section-btn inline-flex items-center gap-1 px-3 py-1.5 text-[13px] font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#191614] text-stone-700 dark:text-[#EDE7DC] hover:border-[#1D5E36] cursor-pointer"
        >
          <Shuffle className="w-3.5 h-3.5" />
          Set nou
        </button>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] text-sm">
        <span className="font-semibold text-[#1D5E36] dark:text-[#7CE0A0] tabular-nums">
          Perechi: {matchedIds.length} / {pairs.length}
        </span>
        <div className="flex flex-wrap items-center gap-3 tabular-nums font-semibold text-stone-700 dark:text-[#D4CCC0]">
          <span>Greșeli: {mistakes}</span>
          <span className="text-[#1D5E36] dark:text-[#7CE0A0]">Scor: {score} / {pairs.length * 20}</span>
          {best > 0 && <span className="opacity-85">Record: {best}</span>}
        </div>
      </div>

      {wrongMsg && !allMatched && (
        <div className="box-text px-4 py-2.5 rounded-lg bg-[#FCE8E8] dark:bg-[#3A191A] border border-[#C43C3C] text-center">
          <p className="no-indent text-center font-medium text-[#9E1C1C] dark:text-[#F9B4B4]">
            {wrongMsg}
          </p>
        </div>
      )}

      {allMatched ? (
        <div className="box-text p-6 rounded-xl bg-[#E1F3E7] dark:bg-[#163321] border border-[#2B8A4B] dark:border-[#3FA665] text-center space-y-3">
          <Trophy className="w-10 h-10 mx-auto text-[#195E33] dark:text-[#6EE79E]" />
          <h3 className="text-xl font-semibold text-[#144B27] dark:text-[#9CF2BA]">
            Gura târgului a fost pusă la punct!
          </h3>
          <p className="no-indent text-center text-stone-800 dark:text-[#E8E2D7] tabular-nums">
            Toate cele {pairs.length} perechi găsite cu{' '}
            <strong>
              {mistakes} {mistakes === 1 ? 'greșeală' : 'greșeli'}
            </strong>{' '}
            · Scor: <strong>{score} / {pairs.length * 20} p</strong> · Record:{' '}
            <strong>{best} p</strong>.
          </p>
          <button
            type="button"
            onClick={() => startDeck(deckId)}
            className="nav-section-btn inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg bg-[#1D5E36] dark:bg-[#267845] text-white hover:bg-[#144426] transition-colors cursor-pointer"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Set nou de perechi
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-[#9E9588] px-1">
              {deckMeta.leftHeader}
            </h4>
            {leftOrder.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              const isSelected = selectedLeft === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => {
                    setSelectedLeft(item.id);
                    setWrongMsg(null);
                  }}
                  className={`nav-section-btn w-full min-h-[52px] px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2 transition-all ${
                    isMatched
                      ? 'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] text-[#144B27] dark:text-[#9CF2BA] cursor-default'
                      : isSelected
                        ? 'bg-[#FBF3E2] dark:bg-[#2E2414] border-[#B07D2B] ring-2 ring-[#B07D2B]/40 text-stone-900 dark:text-[#FFFAF2] font-semibold cursor-pointer'
                        : 'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#38322D] text-stone-900 dark:text-[#F5F1EA] hover:border-[#1D5E36] cursor-pointer'
                  }`}
                >
                  <span>{item.left}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          <div className="space-y-2">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-500 dark:text-[#9E9588] px-1">
              {deckMeta.rightHeader}
            </h4>
            {rightOrder.map((item) => {
              const isMatched = matchedIds.includes(item.id);
              return (
                <button
                  key={item.id}
                  type="button"
                  disabled={isMatched}
                  onClick={() => handleRightClick(item.id)}
                  className={`nav-section-btn w-full min-h-[52px] px-3.5 py-2.5 rounded-lg border text-left flex items-center justify-between gap-2 transition-all ${
                    isMatched
                      ? 'bg-[#E1F3E7] dark:bg-[#163321] border-[#2B8A4B] text-[#144B27] dark:text-[#9CF2BA] cursor-default'
                      : selectedLeft
                        ? 'bg-white dark:bg-[#191614] border-[#1D5E36]/60 text-stone-800 dark:text-[#EDE7DC] hover:bg-[#EEF6F0] dark:hover:bg-[#16291D] cursor-pointer'
                        : 'bg-white dark:bg-[#191614] border-stone-200 dark:border-[#38322D] text-stone-800 dark:text-[#EDE7DC] hover:border-stone-400 cursor-pointer'
                  }`}
                >
                  <span className="leading-snug">{item.right}</span>
                  {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

/* =========================================================================
 * MAIN HUB: GamesPanel
 * ========================================================================= */
export const GamesPanel: React.FC<GamesPanelProps> = ({
  onJumpToPassage,
  onExitToApp,
}) => {
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);
  const [gameStarted, setGameStarted] = useState(false);
  const [hasStartedRound, setHasStartedRound] = useState(false);
  const [roundFinished, setRoundFinished] = useState(false);
  const [confirmExitOpen, setConfirmExitOpen] = useState(false);

  const activeMeta = GAMES_META.find((g) => g.id === activeGameId) ?? null;
  const otherGames = activeMeta
    ? GAMES_META.filter((g) => g.id !== activeMeta.id)
    : [];

  const isActiveMidRound = Boolean(activeMeta && hasStartedRound && !roundFinished);

  const handleOpenGame = (id: GameId) => {
    setActiveGameId(id);
    setGameStarted(false);
    setHasStartedRound(false);
    setRoundFinished(false);
    setConfirmExitOpen(false);
  };

  const handleStartActiveGame = () => {
    setGameStarted(true);
    setHasStartedRound(true);
    setConfirmExitOpen(false);
  };

  const handleRequestExit = () => {
    if (!onExitToApp) return;
    if (isActiveMidRound) {
      setConfirmExitOpen(true);
      return;
    }
    onExitToApp();
  };

  return (
    <article
      id="sec-joaca"
      className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
    >
      <div className="pb-5 border-b border-stone-200 dark:border-[#36302B] text-center">
        <div className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#1F5C63] dark:text-[#7CC4CB] mb-1">
          <Gamepad2 className="w-4 h-4" />
          Pauza mare a limbii române
        </div>
        <h2 className="text-[clamp(1.25rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
          {activeMeta ? activeMeta.title : 'Bâlciul Vesel al Cuvintelor'}
        </h2>
        <p className="no-indent text-center text-stone-600 dark:text-[#B8B0A4] mt-1">
          {activeMeta
            ? activeMeta.subtitle
            : 'Patru jocuri cu haz și zero emoții la tablă — aici cuvintele dau petrecere!'}
        </p>
      </div>

      {!activeMeta ? (
        <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4">
          {GAMES_META.map((game) => {
            const Icon = game.icon;
            return (
              <div
                key={game.id}
                className={`box-text p-5 rounded-xl border flex flex-col justify-between gap-4 transition-colors ${game.accentBg} ${game.accentBorder}`}
              >
                <div className="flex items-start gap-2.5">
                  <div
                    className={`w-9 h-9 rounded-lg bg-white/80 dark:bg-[#1C1917] border ${game.accentBorder} flex items-center justify-center shrink-0`}
                  >
                    <Icon className={`w-5 h-5 ${game.accentText}`} />
                  </div>
                  <div>
                    <h3 className={`font-semibold text-base leading-snug ${game.accentText}`}>
                      {game.title}
                    </h3>
                    <p className="no-indent text-xs text-stone-600 dark:text-[#C8C0B4] mt-0.5">
                      {game.subtitle}
                    </p>
                  </div>
                </div>

                <div className="flex justify-center pt-1">
                  <button
                    type="button"
                    onClick={() => handleOpenGame(game.id)}
                    className={`nav-section-btn inline-flex items-center gap-1.5 px-5 py-2 text-[13px] sm:text-sm font-semibold rounded-lg text-white transition-colors cursor-pointer touch-manipulation ${game.buttonBg}`}
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    Începe
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="mt-5 space-y-5">
          {/* Compact bar with the OTHER 3 games — each shows its name + „Începe” */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {otherGames.map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleOpenGame(g.id)}
                className="nav-section-btn inline-flex items-center gap-1.5 px-3 py-1.5 text-[12.5px] sm:text-[13px] font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors cursor-pointer touch-manipulation"
              >
                <span>{g.shortTitle}</span>
                <span className={`px-1.5 py-0.5 rounded text-[11px] font-semibold text-white ${g.buttonBg}`}>
                  Începe
                </span>
              </button>
            ))}
          </div>

          {/* Always show clear instructions when opening or switching to any game, with its „Începe” button right below */}
          {!gameStarted ? (
            <div className="space-y-4">
              <div
                className={`box-text p-4 sm:p-5 rounded-xl border space-y-2 ${activeMeta.accentBg} ${activeMeta.accentBorder}`}
              >
                <p className="no-indent text-stone-900 dark:text-[#F5F1EA] leading-relaxed">
                  <strong>Cum se joacă:</strong> {activeMeta.howToPlay}
                </p>
                <p className="no-indent text-stone-900 dark:text-[#F5F1EA] leading-relaxed pt-2 border-t border-black/10 dark:border-white/10">
                  <strong>Punctaj:</strong> {activeMeta.scoring}
                </p>
              </div>
              <div className="flex justify-center">
                <button
                  type="button"
                  onClick={handleStartActiveGame}
                  className={`nav-section-btn inline-flex items-center gap-1.5 px-6 py-2.5 text-sm font-semibold rounded-lg text-white transition-colors cursor-pointer touch-manipulation ${activeMeta.buttonBg}`}
                >
                  <Sparkles className="w-4 h-4" />
                  Începe
                </button>
              </div>
            </div>
          ) : (
            <div className="flex justify-center">
              <button
                type="button"
                onClick={() => setGameStarted(false)}
                className="nav-section-btn inline-flex items-center gap-1.5 px-3 py-1 text-[12.5px] font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#24201D] text-stone-700 dark:text-[#EDE7DC] hover:border-[#8B2635] transition-colors cursor-pointer"
              >
                <HelpCircle className="w-3.5 h-3.5" />
                Cum se joacă
              </button>
            </div>
          )}

          <div key={activeMeta.id} className={gameStarted ? 'block' : 'hidden'}>
            {activeMeta.id === 'vama' && (
              <VamaCuvintelorGame
                onJumpToPassage={onJumpToPassage}
                onRoundCompleteChange={setRoundFinished}
              />
            )}
            {activeMeta.id === 'coresi' && (
              <CoresiCipherGame onRoundCompleteChange={setRoundFinished} />
            )}
            {activeMeta.id === 'timp' && (
              <TimeMachineGame onRoundCompleteChange={setRoundFinished} />
            )}
            {activeMeta.id === 'gura' && (
              <GuraTarguluiGame onRoundCompleteChange={setRoundFinished} />
            )}
          </div>
        </div>
      )}

      {/* Anti-cheat Return to OLR Footer (instant when between games / finished; warns & resets round if mid-game) */}
      {onExitToApp && (
        <div className="mt-6 pt-5 border-t border-stone-200 dark:border-[#36302B] flex flex-col items-center gap-3">
          {confirmExitOpen && isActiveMidRound ? (
            <div className="box-text w-full max-w-lg p-4 rounded-xl bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127] text-center space-y-3">
              <p className="no-indent text-center font-medium text-stone-900 dark:text-[#F5F1EA]">
                Dacă ieși acum, runda începută se pierde și se resetează. Continui?
              </p>
              <div className="flex flex-wrap items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={onExitToApp}
                  className="nav-section-btn px-4 py-1.5 text-[13px] font-semibold rounded-lg bg-[#8B2635] dark:bg-[#A63344] text-white hover:bg-[#681925] transition-colors cursor-pointer"
                >
                  Da, ieși la lecții
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmExitOpen(false)}
                  className="nav-section-btn px-4 py-1.5 text-[13px] font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-white dark:bg-[#1C1917] text-stone-800 dark:text-[#EDE7DC] hover:border-[#1F5C63] transition-colors cursor-pointer"
                >
                  Rămân în joc
                </button>
              </div>
            </div>
          ) : (
            <button
              type="button"
              onClick={handleRequestExit}
              className="nav-section-btn inline-flex items-center gap-1.5 px-4 py-2 text-[13px] sm:text-sm font-semibold rounded-lg border border-stone-300 dark:border-[#4A423B] bg-[#FBF9F5] dark:bg-[#24201D] text-stone-800 dark:text-[#EDE7DC] hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors cursor-pointer touch-manipulation"
            >
              {isActiveMidRound ? 'Ieși la lecții (OLR)' : 'Înapoi la lecții (OLR)'}
            </button>
          )}
        </div>
      )}
    </article>
  );
};
