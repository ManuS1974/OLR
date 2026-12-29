import {
  DICTIONARY_ENTRIES,
  DOAR_ROMANA_WORDS,
  LATINA_BAZA_WORDS,
  PANROMANICE_WORDS,
  SLAVA_WORDS,
  SUBSTRAT_WORDS,
} from './romanianHistoryData';

export type StratumOrigin = 'substrat' | 'strat' | 'adstrat';

export interface WordPassportCard {
  word: string;
  origin: StratumOrigin;
  label: string;
  clue: string;
}

function cleanDisplayWord(raw: string): string {
  return raw.replace(/\s*\([^)]*\)\s*/g, '').trim();
}

function buildFullWordPassportPool(): WordPassportCard[] {
  const seen = new Set<string>();
  const out: WordPassportCard[] = [];

  const pushUnique = (
    words: string[],
    origin: StratumOrigin,
    label: string,
    clue: string
  ) => {
    for (const raw of words) {
      const cleaned = cleanDisplayWord(raw);
      const key = cleaned.toLowerCase();
      if (!cleaned || seen.has(key)) continue;
      seen.add(key);
      out.push({ word: cleaned, origin, label, clue });
    }
  };

  pushUnique(
    [
      ...SUBSTRAT_WORDS.casaOmOcupatii,
      ...SUBSTRAT_WORDS.fauna,
      ...SUBSTRAT_WORDS.natura,
      ...SUBSTRAT_WORDS.verbe,
      ...SUBSTRAT_WORDS.adjective,
      ...SUBSTRAT_WORDS.toponime,
    ],
    'substrat',
    'Substrat (traco-dac)',
    'Rămas din limba dacilor — adesea din viața pastorală, natură sau toponimie.'
  );

  pushUnique(
    [...PANROMANICE_WORDS, ...LATINA_BAZA_WORDS, ...DOAR_ROMANA_WORDS],
    'strat',
    'Strat (latin)',
    'Moștenit din latina populară vorbită în provinciile dunărene.'
  );

  pushUnique(
    SLAVA_WORDS,
    'adstrat',
    'Adstrat (slav)',
    'Împrumutat ulterior prin bilingvismul slavo-român, nu moștenit.'
  );

  return out;
}

export const WORD_PASSPORT_POOL: WordPassportCard[] = buildFullWordPassportPool();

export interface CipherWordChallenge {
  id: string;
  cyrillicTiles: string[];
  latinTiles: string[];
  answerWord: string;
  originNote: string;
  hint: string;
}

export const CIPHER_CHALLENGES: CipherWordChallenge[] = [
  {
    id: 'brad',
    cyrillicTiles: ['Б', 'Р', 'А', 'Д'],
    latinTiles: ['B', 'R', 'A', 'D'],
    answerWord: 'BRAD',
    originNote: 'Cuvânt sigur din substratul traco-dac (din fondul principal).',
    hint: 'Atenție: litera „Р” (Rîți) se citește [r], nu [p]!',
  },
  {
    id: 'sfat',
    cyrillicTiles: ['С', 'Ф', 'А', 'Т'],
    latinTiles: ['S', 'F', 'A', 'T'],
    answerWord: 'SFAT',
    originNote: 'Împrumut slav din adstrat.',
    hint: 'Capcană clasică: „С” (Slovo) se citește [s], nu [c]!',
  },
  {
    id: 'hora',
    cyrillicTiles: ['Х', 'О', 'Р', 'Ъ'],
    latinTiles: ['H', 'O', 'R', 'Ă'],
    answerWord: 'HORĂ',
    originNote: 'Împrumut slav din adstrat.',
    hint: 'Litera „Х” (Her) se citește [h], nu [x], iar „Ъ” notează [ă].',
  },
  {
    id: 'tara',
    cyrillicTiles: ['Ц', 'А', 'Р', 'Ъ'],
    latinTiles: ['Ț', 'A', 'R', 'Ă'],
    answerWord: 'ȚARĂ',
    originNote: 'Cuvânt din substratul traco-dac.',
    hint: '„Ц” (Țî) redă sunetul [ț], iar „Ъ” (Ier mare) redă vocala [ă].',
  },
  {
    id: 'oras',
    cyrillicTiles: ['О', 'Р', 'А', 'Ш'],
    latinTiles: ['O', 'R', 'A', 'Ș'],
    answerWord: 'ORAȘ',
    originNote: 'Cuvânt scris cu „Ш” (Șa) în textele vechi.',
    hint: 'Ultima literă, „Ш”, seamănă cu un pieptene și se citește [ș].',
  },
  {
    id: 'judet',
    cyrillicTiles: ['Ж', 'Ꙋ', 'Д', 'Е', 'Ц'],
    latinTiles: ['J', 'U', 'D', 'E', 'Ț'],
    answerWord: 'JUDEȚ',
    originNote: 'Exemplu chiar din tabelul chirilic al aplicației (sens arhaic: „judecată”).',
    hint: '„Ж” (Jivete) = [j], iar ligatura „Ꙋ” (Uc) = [u].',
  },
  {
    id: 'esti',
    cyrillicTiles: ['Е', 'Щ', 'И'],
    latinTiles: ['E', 'ȘT', 'I'],
    answerWord: 'EȘTI',
    originNote: 'Exemplu din tabelul chirilic pentru litera compusă Щ (Ștea).',
    hint: 'Litera „Щ” ascunde două sunete într-unul: [șt]!',
  },
  {
    id: 'psalm',
    cyrillicTiles: ['Ѱ', 'А', 'Л', 'М'],
    latinTiles: ['PS', 'A', 'L', 'M'],
    answerWord: 'PSALM',
    originNote: 'Exemplu din tabelul chirilic pentru litera grecească Ѱ (Psi).',
    hint: 'Tridentul „Ѱ” se citește dintr-o suflare: [ps]!',
  },
  {
    id: 'legea',
    cyrillicTiles: ['Л', 'Ѣ', 'Џ', 'Ѣ'],
    latinTiles: ['L', 'E', 'G', 'EA'],
    answerWord: 'LEGEA',
    originNote: 'Exemplu din tabelul chirilic: Ѣ (Iati) = [e]/[ea], Џ (Gea) = [ge/gi].',
    hint: '„Џ” (Gea) e [g], iar „Ѣ” (Iati) apare întâi ca [e], apoi ca [ea].',
  },
  {
    id: 'vorba',
    cyrillicTiles: ['В', 'О', 'Р', 'Б', 'Ъ'],
    latinTiles: ['V', 'O', 'R', 'B', 'Ă'],
    answerWord: 'VORBĂ',
    originNote: 'Exersează falsele prietene chirilice: В = [v], Р = [r], Б = [b].',
    hint: '„В” (Vede) se citește [v], iar „Б” (Buche) se citește [b]!',
  },
  {
    id: 'sora',
    cyrillicTiles: ['С', 'О', 'Р', 'Ъ'],
    latinTiles: ['S', 'O', 'R', 'Ă'],
    answerWord: 'SORĂ',
    originNote: 'Cuvânt latin de bază, mascat în litere slavone.',
    hint: 'Nu te lăsa păcălit: „С” = [s], „Р” = [r], „Ъ” = [ă].',
  },
  {
    id: 'dunare',
    cyrillicTiles: ['Д', 'Ꙋ', 'Н', 'Ъ', 'Р', 'Е'],
    latinTiles: ['D', 'U', 'N', 'Ă', 'R', 'E'],
    answerWord: 'DUNĂRE',
    originNote: 'Hidronim celebru păstrat din substratul traco-dac.',
    hint: '„Д” = [d], ligatura „Ꙋ” = [u], „Н” (Naș) = [n].',
  },
  {
    id: 'barza',
    cyrillicTiles: ['Б', 'А', 'Р', 'З', 'Ъ'],
    latinTiles: ['B', 'A', 'R', 'Z', 'Ă'],
    answerWord: 'BARZĂ',
    originNote: 'Cuvânt din substratul traco-dac (faună).',
    hint: '„З” (Zemle) se citește [z] — nu este cifra 3!',
  },
  {
    id: 'zapada',
    cyrillicTiles: ['З', 'Ъ', 'П', 'А', 'Д', 'Ъ'],
    latinTiles: ['Z', 'Ă', 'P', 'A', 'D', 'Ă'],
    answerWord: 'ZĂPADĂ',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„П” (Pocoi) = [p], iar „Д” (Dobro) = [d].',
  },
  {
    id: 'vreme',
    cyrillicTiles: ['В', 'Р', 'Е', 'М', 'Е'],
    latinTiles: ['V', 'R', 'E', 'M', 'E'],
    answerWord: 'VREME',
    originNote: 'Împrumut slav din adstrat.',
    hint: 'Două false prietene chiar la început: „В” = [v] și „Р” = [r]!',
  },
  {
    id: 'vatra',
    cyrillicTiles: ['В', 'А', 'Т', 'Р', 'Ъ'],
    latinTiles: ['V', 'A', 'T', 'R', 'Ă'],
    answerWord: 'VATRĂ',
    originNote: 'Cuvânt vechi din substratul traco-dac (gospodărie).',
    hint: '„В” = [v], „Р” = [r], „Ъ” = [ă].',
  },
  {
    id: 'gard',
    cyrillicTiles: ['Г', 'А', 'Р', 'Д'],
    latinTiles: ['G', 'A', 'R', 'D'],
    answerWord: 'GARD',
    originNote: 'Cuvânt din substratul traco-dac.',
    hint: 'Colțul „Г” (Glagol) se citește [g], nu [r]!',
  },
  {
    id: 'branza',
    cyrillicTiles: ['Б', 'Р', 'Ѫ', 'Н', 'З', 'Ъ'],
    latinTiles: ['B', 'R', 'Â', 'N', 'Z', 'Ă'],
    answerWord: 'BRÂNZĂ',
    originNote: 'Cuvânt celebru din substratul traco-dac.',
    hint: 'Ius mare („Ѫ”) notează [â/î], iar „Н” (Naș) = [n].',
  },
  {
    id: 'magura',
    cyrillicTiles: ['М', 'Ъ', 'Г', 'Ꙋ', 'Р', 'Ъ'],
    latinTiles: ['M', 'Ă', 'G', 'U', 'R', 'Ă'],
    answerWord: 'MĂGURĂ',
    originNote: 'Cuvânt din substratul traco-dac (natură/relief).',
    hint: '„Г” = [g], ligatura „Ꙋ” = [u], „Ъ” = [ă].',
  },
  {
    id: 'slava',
    cyrillicTiles: ['С', 'Л', 'А', 'В', 'Ъ'],
    latinTiles: ['S', 'L', 'A', 'V', 'Ă'],
    answerWord: 'SLAVĂ',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„С” = [s], „Л” (Liude) = [l], „В” = [v].',
  },
  {
    id: 'clopot',
    cyrillicTiles: ['К', 'Л', 'О', 'П', 'О', 'Т'],
    latinTiles: ['C', 'L', 'O', 'P', 'O', 'T'],
    answerWord: 'CLOPOT',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„К” (Caco) = [c], iar „П” (Pocoi) = [p].',
  },
  {
    id: 'drag',
    cyrillicTiles: ['Д', 'Р', 'А', 'Г'],
    latinTiles: ['D', 'R', 'A', 'G'],
    answerWord: 'DRAG',
    originNote: 'Împrumut slav din adstrat (întâlnit și în Autoverificare).',
    hint: '„Д” = [d], „Р” = [r], „Г” = [g].',
  },
  {
    id: 'glas',
    cyrillicTiles: ['Г', 'Л', 'А', 'С'],
    latinTiles: ['G', 'L', 'A', 'S'],
    answerWord: 'GLAS',
    originNote: 'Împrumut slav din adstrat.',
    hint: 'Se termină cu „С” (Slovo), care se citește [s]!',
  },
  {
    id: 'izvor',
    cyrillicTiles: ['И', 'З', 'В', 'О', 'Р'],
    latinTiles: ['I', 'Z', 'V', 'O', 'R'],
    answerWord: 'IZVOR',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„И” (Ije) = [i], „З” = [z], „В” = [v], „Р” = [r].',
  },
  {
    id: 'crai',
    cyrillicTiles: ['К', 'Р', 'А', 'И'],
    latinTiles: ['C', 'R', 'A', 'I'],
    answerWord: 'CRAI',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„К” = [c], „Р” = [r], „И” = [i].',
  },
  {
    id: 'mos',
    cyrillicTiles: ['М', 'О', 'Ш'],
    latinTiles: ['M', 'O', 'Ș'],
    answerWord: 'MOȘ',
    originNote: 'Cuvânt din substratul traco-dac.',
    hint: 'Se termină cu „Ш” (Șa) = [ș].',
  },
  {
    id: 'fata',
    cyrillicTiles: ['Ф', 'А', 'Ц', 'Ъ'],
    latinTiles: ['F', 'A', 'Ț', 'Ă'],
    answerWord: 'FAȚĂ',
    originNote: 'Cuvânt latin de bază, scris cu caractere chirilice.',
    hint: '„Ф” (Fîrtă) = [f], „Ц” (Țî) = [ț].',
  },
  {
    id: 'frate',
    cyrillicTiles: ['Ф', 'Р', 'А', 'Т', 'Е'],
    latinTiles: ['F', 'R', 'A', 'T', 'E'],
    answerWord: 'FRATE',
    originNote: 'Cuvânt moștenit din latină.',
    hint: 'Cercul tăiat „Ф” se citește [f], urmat de „Р” = [r].',
  },
  {
    id: 'punte',
    cyrillicTiles: ['П', 'Ꙋ', 'Н', 'Т', 'Е'],
    latinTiles: ['P', 'U', 'N', 'T', 'E'],
    answerWord: 'PUNTE',
    originNote: 'Cuvânt moștenit din latină.',
    hint: '„П” = [p], ligatura „Ꙋ” = [u], „Н” = [n].',
  },
  {
    id: 'munte',
    cyrillicTiles: ['М', 'Ꙋ', 'Н', 'Т', 'Е'],
    latinTiles: ['M', 'U', 'N', 'T', 'E'],
    answerWord: 'MUNTE',
    originNote: 'Cuvânt moștenit din latină.',
    hint: '„Ꙋ” = [u], iar „Н” (Naș) nu e [h], ci [n]!',
  },
  {
    id: 'noroc',
    cyrillicTiles: ['Н', 'О', 'Р', 'О', 'К'],
    latinTiles: ['N', 'O', 'R', 'O', 'C'],
    answerWord: 'NOROC',
    originNote: 'Împrumut slav din adstrat.',
    hint: '„Н” = [n], „Р” = [r], „К” = [c].',
  },
  {
    id: 'scoala',
    cyrillicTiles: ['Ш', 'К', 'О', 'А', 'Л', 'Ъ'],
    latinTiles: ['Ș', 'C', 'O', 'A', 'L', 'Ă'],
    answerWord: 'ȘCOALĂ',
    originNote: 'Cuvânt familiar, redat în vechea grafie chirilică.',
    hint: 'Începe cu „Ш” = [ș] și se termină cu „Ъ” = [ă].',
  },
];

export interface TimelineEventCard {
  id: string;
  orderKey: number;
  yearLabel: string;
  title: string;
  shortNote: string;
}

export const TIMELINE_EVENTS_POOL: TimelineEventCard[] = [
  {
    id: 'ev-sec1',
    orderKey: 50,
    yearLabel: 'sec. I',
    title: 'Apar primele tratate botanice cu nume dacice de plante (Dioscoride)',
    shortNote: 'Păstrează termeni precum dyn, guolete și aniarsexe.',
  },
  {
    id: 'ev-106',
    orderKey: 106,
    yearLabel: '106 d.Hr.',
    title: 'Începe colonizarea oficială a Daciei de către romani',
    shortNote: 'Punctul de pornire al celor 165 de ani de administrație romană.',
  },
  {
    id: 'ev-sec3',
    orderKey: 230,
    yearLabel: 'sec. III',
    title: 'Pseudo-Apuleius notează alte denumiri dacice de plante medicinale',
    shortNote: 'Mărturie antică prețioasă despre limba autohtonilor.',
  },
  {
    id: 'ev-271',
    orderKey: 271,
    yearLabel: '271 d.Hr.',
    title: 'Împăratul Aurelian retrage armata și administrația din Dacia',
    shortNote: 'Populația autohtonă daco-romană rămâne însă pe loc.',
  },
  {
    id: 'ev-328',
    orderKey: 328,
    yearLabel: 'sec. IV (Constantin cel Mare)',
    title: 'Podurile de la Sucidava și Daphne leagă malurile Dunării',
    shortNote: 'Dovadă indirectă că malul nordic era populat.',
  },
  {
    id: 'ev-364',
    orderKey: 364,
    yearLabel: 'epoca lui Valentinian (sec. IV)',
    title: 'Monedele romane post-271 circulă activ la nord de Dunăre',
    shortNote: 'Confirmă arheologic continuitatea schimburilor economice.',
  },
  {
    id: 'ev-376',
    orderKey: 376,
    yearLabel: '376 d.Hr.',
    title: 'Invazia hunilor — viața continuă în peste 100 de așezări',
    shortNote: 'Dovedită prin ceramică roșie și cimitire romane.',
  },
  {
    id: 'ev-600',
    orderKey: 600,
    yearLabel: 'sec. VI',
    title: 'Româna comună (protoromâna / străromâna) este deja formată',
    shortNote: 'Idiomul unitar dinaintea separării celor patru dialecte.',
  },
  {
    id: 'ev-900',
    orderKey: 865,
    yearLabel: 'sec. IX',
    title: 'Frații Chiril și Metodiu creează alfabetul glagolitic',
    shortNote: 'Cel mai vechi alfabet slav, urmat de cel chirilic.',
  },
  {
    id: 'ev-1000',
    orderKey: 1000,
    yearLabel: 'sec. X',
    title: 'Începe destrămarea românei comune și apariția celor 4 dialecte',
    shortNote: 'Dacoromâna, aromâna, meglenoromâna și istroromâna.',
  },
  {
    id: 'ev-1561',
    orderKey: 1561,
    yearLabel: '1561',
    title: 'Diaconul Coresi tipărește „Tatăl nostru” în alfabet chirilic',
    shortNote: 'Text păstrat în dialectul dacoromân.',
  },
  {
    id: 'ev-1593',
    orderKey: 1593,
    yearLabel: '1593',
    title: 'Luca Stroci redactează „Tatăl nostru” în alfabet latin',
    shortNote: 'Cea mai veche formă păstrată cu litere latine.',
  },
  {
    id: 'ev-1647',
    orderKey: 1647,
    yearLabel: 'sec. XVII (Ureche)',
    title: 'Grigore Ureche scrie „De la Râm ne tragem…”',
    shortNote: 'Dovedește originea latină cu exemple precum pâine/panis.',
  },
  {
    id: 'ev-1687',
    orderKey: 1687,
    yearLabel: 'sec. XVII (Costin)',
    title: 'Miron Costin combate basmele interpolatorilor în „De neamul moldovenilor”',
    shortNote: 'Subliniază numele comun „rumân sau romanus”.',
  },
  {
    id: 'ev-1717',
    orderKey: 1717,
    yearLabel: 'sec. XVII–XVIII (Cantacuzino / Cantemir)',
    title: 'Cantemir fundamentează erudit unitatea „romano-moldo-vlahilor”',
    shortNote: 'Pregătește ideile Școlii Ardelene.',
  },
  {
    id: 'ev-1780',
    orderKey: 1780,
    yearLabel: 'sec. XVIII–XIX',
    title: 'Școala Ardeleană și alfabetul de tranziție spre litere latine',
    shortNote: 'Combină treptat semne chirilice și latine în tipărituri.',
  },
  {
    id: 'ev-1860',
    orderKey: 1860,
    yearLabel: '1860–1862',
    title: 'Adoptarea oficială a alfabetului latin în cultura română',
    shortNote: 'Încheie epoca scrierii chirilice și de tranziție.',
  },
  {
    id: 'ev-1983',
    orderKey: 1983,
    yearLabel: '1983',
    title: 'Grigore Brîncuș compară româna cu albaneza pentru substrat',
    shortNote: 'Identifică 84–200 de cuvinte posibile de origine traco-dacă.',
  },
];

export interface MatchingPair {
  id: string;
  left: string;
  right: string;
}

export interface MatchingDeck {
  id: string;
  label: string;
  leftHeader: string;
  rightHeader: string;
  pairs: MatchingPair[];
}

export const MATCHING_DECKS: MatchingDeck[] = [
  {
    id: 'cronicari',
    label: 'Cronicari & Lingviști',
    leftHeader: 'Autorul',
    rightHeader: 'Ideea sau replica celebră',
    pairs: [
      {
        id: 'cr-ureche',
        left: 'Grigore Ureche',
        right: '„De la Râm ne tragem…” — exemple lexicale latinești (pâine/panis).',
      },
      {
        id: 'cr-costin',
        left: 'Miron Costin',
        right: 'Combate basmele interpolatorilor în „De neamul moldovenilor”.',
      },
      {
        id: 'cr-cantacuzino',
        left: 'Stolnicul Constantin Cantacuzino',
        right: 'Toți românii „dintr-un izvor au ieșit și cură”.',
      },
      {
        id: 'cr-cantemir',
        left: 'Dimitrie Cantemir',
        right: 'Scrie despre unitatea „romano-moldo-vlahilor”.',
      },
      {
        id: 'cr-rosetti',
        left: 'Alexandru Rosetti',
        right: 'Definiția genealogică din latina populară vorbită.',
      },
      {
        id: 'cr-brincus',
        left: 'Grigore Brîncuș',
        right: 'Compară româna cu albaneza pentru substrat (1983).',
      },
      {
        id: 'cr-iorga',
        left: 'N. Iorga și A. D. Xenopol',
        right: 'Susțin formarea nord- și sud-dunăreană alături de Al. Rosetti.',
      },
      {
        id: 'cr-hasdeu',
        left: 'P. Maior și B. P. Hasdeu',
        right: 'Adepți ai teoriei exclusiv nord-dunărene.',
      },
      {
        id: 'cr-sulzer',
        left: 'F. Sulzer, C. Eder, J. Engel',
        right: 'Teoria exclusiv sud-dunăreană (migrație în sec. IX sau XIII).',
      },
      {
        id: 'cr-coresi',
        left: 'Diaconul Coresi',
        right: 'Tipărește „Tatăl nostru” în alfabet chirilic (1561).',
      },
      {
        id: 'cr-stroci',
        left: 'Luca Stroci',
        right: 'Redactează prima formă păstrată în alfabet latin (1593).',
      },
      {
        id: 'cr-dioscoride',
        left: 'Dioscoride și Pseudo-Apuleius',
        right: 'Păstrează nume dacice de plante (dyn, guolete, aniarsexe).',
      },
    ],
  },
  {
    id: 'teorii',
    label: 'Teorii & Dovezi',
    leftHeader: 'Concept / Teorie',
    rightHeader: 'Explicația corectă',
    pairs: [
      {
        id: 't-nord-sud',
        left: 'Originea nord- și sud-dunăreană',
        right: 'Include Dacia, Dobrogea, sudul Panoniei, Dardania și Moesiile.',
      },
      {
        id: 't-sud',
        left: 'Teoria exclusiv sud-dunăreană',
        right: 'Presupune migrație târzie la nord abia în sec. IX sau XIII.',
      },
      {
        id: 't-dunarea',
        left: 'Rolul Dunării',
        right: 'Ax al romanizării, nu graniță etnică ori lingvistică.',
      },
      {
        id: 't-poduri',
        left: 'Sucidava și Daphne',
        right: 'Podurile ridicate de Constantin cel Mare peste Dunăre.',
      },
      {
        id: 't-165',
        left: 'Colonizarea oficială (106–271)',
        right: 'A durat 165 de ani până la retragerea aureliană.',
      },
      {
        id: 't-90',
        left: 'Substratul traco-dac',
        right: '90 de cuvinte certe (40 în fondul principal) și sunetele h, ă, ș.',
      },
      {
        id: 't-vulgara',
        left: 'Latina vulgară',
        right: 'Latina populară, vorbită obișnuit — fără sens depreciativ.',
      },
      {
        id: 't-legifon',
        left: 'Legile fonetice (lână, zi)',
        right: 'Dovedesc moștenirea directă din latină, nu împrumutul.',
      },
      {
        id: 't-adstrat',
        left: 'Bilingvismul slavo-român',
        right: 'A adus cuvinte împrumutate (babă, muncă, drag), nu moștenite.',
      },
      {
        id: 't-protoromana',
        left: 'Româna comună',
        right: 'Formată în sec. VI; se destramă aproximativ în sec. X.',
      },
      {
        id: 't-dialecte',
        left: 'Cele 4 dialecte',
        right: 'Dacoromâna, aromâna, meglenoromâna și istroromâna.',
      },
      {
        id: 't-rosetti-critica',
        left: 'Reproșul adus lui Al. Rosetti',
        right: 'Pune egal între română și latină și ignoră substratul.',
      },
    ],
  },
  {
    id: 'dictionar',
    label: 'Cuvinte din Dicționar',
    leftHeader: 'Termenul din Dicționar',
    rightHeader: 'Ce înseamnă, de fapt?',
    pairs: DICTIONARY_ENTRIES.map((e) => ({
      id: `dict-${e.term}`,
      left: e.term,
      right:
        e.definition.length > 98
          ? e.definition.slice(0, 95).replace(/\s+\S*$/, '') + '…'
          : e.definition,
    })),
  },
];
