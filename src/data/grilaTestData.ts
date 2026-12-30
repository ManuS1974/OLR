import { SectionId } from './romanianHistoryData';

export interface GrilaQuestion {
  id: number;
  question: string;
  options: [string, string, string, string, string];
  correctIndices: number[]; // 1 or 2 indices (0..4)
  explanation: string;
}

export interface GrilaSourceLocation {
  sectionId: SectionId;
  anchorId?: string;
  matchText: string;
  optionMatchTexts?: Partial<
    Record<number, { anchorId?: string; matchText: string }>
  >;
}

const GRILA_SOURCES: Record<number, GrilaSourceLocation> = {
  1: {
    sectionId: 'sec-dialecte',
    matchText: 'în aspectul său inițial, se formase deja în',
  },
  2: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'baci',
  },
  3: {
    sectionId: 'sec-cronicari',
    matchText: 'De la Râm ne tragem și cu ale lor cuvinte ni-i amestecat graiul.',
    optionMatchTexts: {
      0: {
        matchText:
          'De la Râm ne tragem și cu ale lor cuvinte ni-i amestecat graiul.',
      },
      1: {
        matchText: 'combătând legendele defăimătoare ale unor interpolatori',
      },
    },
  },
  4: {
    sectionId: 'sec-rosetti',
    matchText: 'egalității între limba română și latină și ignoră substratul',
  },
  5: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'Limba română păstrează structura gramaticală din latină',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText: 'Limba română păstrează structura gramaticală din latină',
      },
      1: {
        anchorId: 'strat',
        matchText: 'Cuvinte panromanice (aprox.',
      },
    },
  },
  6: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'italiana, franceza și sarda',
    optionMatchTexts: {
      0: { anchorId: 'strat', matchText: 'italiana, franceza și sarda' },
      1: { anchorId: 'strat', matchText: 'ajutor' },
    },
  },
  7: {
    sectionId: 'sec-teritoriu',
    matchText: 'Dacia și Dobrogea',
    optionMatchTexts: {
      0: { matchText: 'Dacia și Dobrogea' },
      1: { matchText: 'Moesia Inferioară' },
    },
  },
  8: {
    sectionId: 'sec-parasirea',
    matchText: 'ceramică roșie romană, monede emise',
    optionMatchTexts: {
      0: { matchText: 'ceramică roșie romană, monede emise' },
      1: { matchText: 'Sucidava (azi Celei)' },
    },
  },
  9: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: '84–200 de cuvinte',
  },
  10: {
    sectionId: 'sec-cronicari',
    matchText: 'căci toți dintr-un izvor au ieșit și cură.',
  },
  11: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'lana → lână · panem → pâne → pâine',
    optionMatchTexts: {
      0: { anchorId: 'strat', matchText: 'lana → lână · panem → pâne → pâine' },
      1: { anchorId: 'strat', matchText: 'invito → învăț · tibi → ție' },
    },
  },
  12: {
    sectionId: 'sec-rosetti',
    matchText: 'proveniența românei din latina populară (vorbită)',
    optionMatchTexts: {
      0: { matchText: 'proveniența românei din latina populară (vorbită)' },
      1: { matchText: 'continuitatea poporului român și a limbii lui' },
    },
  },
  13: {
    sectionId: 'sec-straturi',
    anchorId: 'adstrat',
    matchText: 'bilingvismului slavo-român',
    optionMatchTexts: {
      0: { anchorId: 'adstrat', matchText: 'bilingvismului slavo-român' },
      1: { anchorId: 'adstrat', matchText: 'ÎMPRUMUTATE, NU MOȘTENITE!!' },
    },
  },
  14: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: '90 de cuvinte moștenite',
    optionMatchTexts: {
      0: { anchorId: 'substrat', matchText: '90 de cuvinte moștenite' },
      1: { anchorId: 'substrat', matchText: 'existența consoanei' },
    },
  },
  15: {
    sectionId: 'sec-dialecte',
    matchText: 'împart aceeași structură lexico-gramaticală',
    optionMatchTexts: {
      0: { matchText: 'împart aceeași structură lexico-gramaticală' },
      1: { matchText: 'în peninsula Istria (Croația).' },
    },
  },
  16: {
    sectionId: 'sec-teritoriu',
    matchText: 'D. Cantemir, Petru Maior, B. P. Hasdeu',
    optionMatchTexts: {
      0: { matchText: 'D. Cantemir, Petru Maior, B. P. Hasdeu' },
      1: { matchText: 'Franz Sulzer, Carol Eder, Johan Engel' },
    },
  },
  17: {
    sectionId: 'sec-straturi',
    anchorId: 'adstrat',
    matchText: 'ÎMPRUMUTATE, NU MOȘTENITE!!',
  },
  18: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'nu are sens depreciativ',
    optionMatchTexts: {
      0: { anchorId: 'strat', matchText: 'nu are sens depreciativ' },
      1: { anchorId: 'strat', matchText: 'Cea mai asemănătoare cu latina este' },
    },
  },
  19: {
    sectionId: 'sec-teritoriu',
    matchText: 'fluviul nu a constituit o frontieră etnică',
    optionMatchTexts: {
      1: { matchText: 'fluviul nu a constituit o frontieră etnică' },
      2: {
        matchText: 'favorizat și caracterul unitar de ansamblu al limbii române',
      },
    },
  },
  20: {
    sectionId: 'sec-teritoriu',
    matchText: 'teritoriile dacilor liberi',
  },
  21: {
    sectionId: 'sec-teritoriu',
    matchText: 'N. Iorga, A. D. Xenopol, Al. Rosetti',
  },
  22: {
    sectionId: 'sec-teritoriu',
    matchText: 'părăsirii Daciei prin retragerea',
    optionMatchTexts: {
      0: { matchText: 'părăsirii Daciei prin retragerea' },
      1: { matchText: 'migrat în nordul fluviului abia în' },
    },
  },
  23: {
    sectionId: 'sec-teritoriu',
    matchText: 'locul formării poporului este și cel al limbii vorbite de acesta',
  },
  24: {
    sectionId: 'sec-rosetti',
    matchText: 'strămoșii noștri nu au părăsit complet niciodată teritoriul',
    optionMatchTexts: {
      0: {
        matchText: 'strămoșii noștri nu au părăsit complet niciodată teritoriul',
      },
      1: {
        matchText:
          'din momentul pătrunderii limbii latine în aceste provincii și până în zilele noastre.',
      },
    },
  },
  25: {
    sectionId: 'sec-rosetti',
    matchText: 'Dacia, Panonia de Sud, Dardania, Moesia Superioară',
  },
  26: {
    sectionId: 'sec-straturi',
    matchText: 'idiom (cod verbal)',
  },
  27: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'baci',
  },
  28: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'barză',
  },
  29: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'a ciupi',
    optionMatchTexts: {
      0: { anchorId: 'substrat', matchText: 'a ciupi' },
      1: { anchorId: 'substrat', matchText: 'ciunt' },
    },
  },
  30: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'Argeș',
  },
  31: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'adițiune',
  },
  32: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'dezvoltarea vocalei',
  },
  33: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'Dioscoride / Discoride, Pseudo-Apuleius',
    optionMatchTexts: {
      0: {
        anchorId: 'substrat',
        matchText: 'Dioscoride / Discoride, Pseudo-Apuleius',
      },
      1: { anchorId: 'substrat', matchText: 'aniarsexe' },
    },
  },
  34: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'Decebalus per Scorilo',
    optionMatchTexts: {
      0: { anchorId: 'substrat', matchText: 'Decebalus per Scorilo' },
      1: {
        anchorId: 'substrat',
        matchText: 'interpretată de specialiști și ca inscripție latină',
      },
    },
  },
  35: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'nu prin influență directă, ci presupunând că ele au existat',
  },
  36: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: '40 fac parte din fondul principal al vocabularului',
  },
  37: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'proveneau din alte provincii romanizate anterior',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText: 'proveneau din alte provincii romanizate anterior',
      },
      1: {
        anchorId: 'strat',
        matchText: 'Era vorbită de „clasele mijlocii” în conversația curentă',
      },
    },
  },
  38: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'Reprezintă varianta riguroasă, cea mai îngrijită a latinei',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText: 'Reprezintă varianta riguroasă, cea mai îngrijită a latinei',
      },
      1: {
        anchorId: 'strat',
        matchText: 'Moștenesc varianta populară a latinei',
      },
    },
  },
  39: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'cea mai conservatoare limbă romanică, vorbită în Sardinia',
  },
  40: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'vorbită de tot mai puțini locuitori în Elveția',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText: 'vorbită de tot mai puțini locuitori în Elveția',
      },
      1: { anchorId: 'strat', matchText: 'Cea mai asemănătoare cu latina este' },
    },
  },
  41: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'se regăsesc, în forme diferite, în toate limbile neolatine',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText:
          'se regăsesc, în forme diferite, în toate limbile neolatine',
      },
      1: { anchorId: 'strat', matchText: 'apă' },
    },
  },
  42: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'Unele dintre acestea se mai folosesc doar în anumite regiuni',
    optionMatchTexts: {
      0: {
        anchorId: 'strat',
        matchText:
          'Unele dintre acestea se mai folosesc doar în anumite regiuni',
      },
      1: { anchorId: 'strat', matchText: 'ajutor' },
    },
  },
  43: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'accentuat în poziție nazală',
    optionMatchTexts: {
      0: { anchorId: 'strat', matchText: 'accentuat în poziție nazală' },
      1: {
        anchorId: 'strat',
        matchText: 'moștenite în română (nu împrumutate!!)',
      },
    },
  },
  44: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'sunetul „dz” a dispărut complet din româna literară',
  },
  45: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'invito → învăț · tibi → ție',
  },
  46: {
    sectionId: 'sec-straturi',
    anchorId: 'adstrat',
    matchText: 'bilingvismului slavo-român',
  },
  47: {
    sectionId: 'sec-straturi',
    anchorId: 'adstrat',
    matchText: 'clește',
  },
  48: {
    sectionId: 'sec-parasirea',
    matchText: '165 de ani de colonizare sistematică, oficială (106–271)',
  },
  49: {
    sectionId: 'sec-parasirea',
    matchText: 'mutând armata și administrația la sudul Dunării',
  },
  50: {
    sectionId: 'sec-parasirea',
    matchText: 'Sucidava (azi Celei)',
  },
  51: {
    sectionId: 'sec-parasirea',
    matchText: 'invaziei hunilor',
    optionMatchTexts: {
      0: { matchText: 'invaziei hunilor' },
      1: { matchText: 'ceramică roșie romană, monede emise' },
    },
  },
  52: {
    sectionId: 'sec-parasirea',
    matchText: 'o migrare în masă a băștinașilor',
    optionMatchTexts: {
      0: { matchText: 'o migrare în masă a băștinașilor' },
      1: { matchText: 'dacă o armată temporar ocupantă s-ar retrage' },
    },
  },
  53: {
    sectionId: 'sec-dialecte',
    matchText: 'ROMÂNĂ COMUNĂ / PRIMITIVĂ, PROTOROMÂNĂ sau STRĂROMÂNĂ',
  },
  54: {
    sectionId: 'sec-dialecte',
    matchText: 'stabilirea slavilor la S Dunării',
  },
  55: {
    sectionId: 'sec-dialecte',
    matchText:
      'prima formă a rugăciunii, ajunsă până la noi și scrisă în alfabet latin',
    optionMatchTexts: {
      0: {
        matchText:
          'prima formă a rugăciunii, ajunsă până la noi și scrisă în alfabet latin',
      },
      1: { matchText: 'Părintele nostru ce iesti în ceriu' },
    },
  },
  56: {
    sectionId: 'sec-dialecte',
    matchText:
      'după evangheliile lui Matei și Luca (scrisă în alfabet chirilic)',
  },
  57: {
    sectionId: 'sec-dialecte',
    matchText: 'Aromânii sunt urmașii populației romanizate',
    optionMatchTexts: {
      0: { matchText: 'Aromânii sunt urmașii populației romanizate' },
      1: { matchText: 'regiuni din Grecia, Macedonia, Albania' },
    },
  },
  58: {
    sectionId: 'sec-dialecte',
    matchText: 'Să spunim noĭ că im Romînĭ',
  },
  59: {
    sectionId: 'sec-dialecte',
    matchText: 'împart aceeași structură lexico-gramaticală',
    optionMatchTexts: {
      0: { matchText: 'împart aceeași structură lexico-gramaticală' },
      1: { matchText: 'ramificații sau prelungiri ale românei comune' },
    },
  },
  60: {
    sectionId: 'sec-teritoriu',
    matchText: 'doar prima beneficiază de argumente credibile',
    optionMatchTexts: {
      0: { matchText: 'doar prima beneficiază de argumente credibile' },
      1: { matchText: 'și-a pus bazele atât la nordul, cât și la sudul' },
    },
  },
  61: {
    sectionId: 'sec-straturi',
    anchorId: 'substrat',
    matchText: 'a ciupi',
    optionMatchTexts: {
      0: { anchorId: 'substrat', matchText: 'a ciupi' },
      1: { anchorId: 'substrat', matchText: 'baci' },
    },
  },
  62: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText:
      'Câteva au în prezent un nr. restrâns de vorbitori din cauza presiunii limbilor',
  },
  63: {
    sectionId: 'sec-straturi',
    anchorId: 'strat',
    matchText: 'barbă',
  },
  64: {
    sectionId: 'sec-straturi',
    anchorId: 'adstrat',
    matchText: 'Bogdan',
  },
  65: {
    sectionId: 'sec-parasirea',
    matchText: 'informațiile despre latinitate sunt sărace și târzii',
    optionMatchTexts: {
      0: { matchText: 'informațiile despre latinitate sunt sărace și târzii' },
      1: { matchText: 'săracă s-a instalat în edificiile mari abandonate' },
    },
  },
  66: {
    sectionId: 'sec-dialecte',
    matchText: 'Dacoromânii sunt descendenți ai populației',
    optionMatchTexts: {
      0: { matchText: 'Dacoromânii sunt descendenți ai populației' },
      1: { matchText: 'Tatã a nostru' },
    },
  },
  67: {
    sectionId: 'sec-cronicari',
    matchText: 'observând totodată că graiul a primit și cuvinte de la vecini',
    optionMatchTexts: {
      0: {
        matchText:
          'observând totodată că graiul a primit și cuvinte de la vecini',
      },
      1: {
        matchText: 'combătând legendele defăimătoare ale unor interpolatori',
      },
    },
  },
  68: {
    sectionId: 'sec-cronicari',
    matchText: 'pâine (panis), carne (caro), găină (galina)',
    optionMatchTexts: {
      0: { matchText: 'pâine (panis), carne (caro), găină (galina)' },
      1: { matchText: 'Rumânii, câți se află lăcuitori la Țara Ungurească' },
    },
  },
  69: {
    sectionId: 'sec-cronicari',
    matchText: 'Hronicul vechimei a romano-moldo-vlahilor',
    optionMatchTexts: {
      0: { matchText: 'Hronicul vechimei a romano-moldo-vlahilor' },
      1: { matchText: 'valorifică limba română vie, populară' },
    },
  },
  70: {
    sectionId: 'sec-cronicari',
    matchText: 'Școlii Ardelene',
  },
};

export function getGrilaQuestionSource(
  id: number,
  optionIndex?: number
): { sectionId: SectionId; anchorId?: string; matchText: string } {
  const base = GRILA_SOURCES[id] ?? {
    sectionId: 'sec-teritoriu' as SectionId,
    matchText: 'locul formării poporului',
  };
  if (
    optionIndex !== undefined &&
    base.optionMatchTexts &&
    base.optionMatchTexts[optionIndex]
  ) {
    const ov = base.optionMatchTexts[optionIndex]!;
    return {
      sectionId: base.sectionId,
      anchorId: ov.anchorId ?? base.anchorId,
      matchText: ov.matchText,
    };
  }
  return {
    sectionId: base.sectionId,
    anchorId: base.anchorId,
    matchText: base.matchText,
  };
}

export const GRILA_TEST_QUESTIONS: GrilaQuestion[] = [
  {
    id: 1,
    question:
      'Când era formată deja româna comună (protoromână / străromână) și când începe destrămarea unității ei odată cu plecarea strămoșilor aromânilor spre sud?',
    options: [
      'Formată în sec. II; destrămare în anul 271',
      'Formată în sec. VI; destrămare aproximativ în sec. X (provocată și de stabilirea slavilor la sudul Dunării)',
      'Formată în sec. XIII; destrămare în sec. XVI',
      'Formată în sec. XVIII; destrămare în sec. XIX',
      'Formată abia după apariția cronicilor din sec. XVII',
    ],
    correctIndices: [1],
    explanation:
      'Limba română comună se formase deja în sec. VI, iar unitatea primordială se destramă aproximativ în sec. X, când strămoșii aromânilor pleacă spre sud.',
  },
  {
    id: 2,
    question:
      'Care dintre următoarele serii conține exclusiv cuvinte și toponime atribuite substratului dacic?',
    options: [
      'babă, boală, muncă, drag, Prahova',
      'baci, barză, brad, viezure, Argeș, Dunăre, bucur',
      'când, ieri, nu, apă, pâine, vin',
      'panis, caro, galina, mulier, parens',
      'ajutor, a asuda, cântec, creștin, ferice',
    ],
    correctIndices: [1],
    explanation:
      'Cuvintele baci, barză, brad, viezure, bucur („frumos”) și hidronimele Argeș, Dunăre provin din substratul dacic.',
  },
  {
    id: 3,
    question:
      'Ce susțin Grigore Ureche și Miron Costin despre originea limbii și a poporului român?',
    options: [
      'Grigore Ureche afirmă „De la Râm ne tragem și cu ale lor cuvinte ni-i amestecat graiul”, dând exemple ca pâine (panis), carne (caro), găină (galina)',
      'Miron Costin combate basmele interpolatorilor în „De neamul moldovenilor” și invocă descălecatul lui Traian și numele „rumân sau romanus”',
      'Grigore Ureche neagă orice legătură de neam între moldoveni și românii din Ardeal',
      'Miron Costin respinge originea latină a numelui „rumân”',
      'Ambii cronicari scriu exclusiv în limba greacă pentru a demonstra legătura cu Bizanțul',
    ],
    correctIndices: [0, 1],
    explanation:
      'Grigore Ureche („De la Râm ne tragem...”) și Miron Costin („De neamul moldovenilor...”) au demonstrat originea romană și unitatea tuturor românilor.',
  },
  {
    id: 4,
    question:
      'Ce observație critică i se aduce definiției genealogice a limbii române formulate de Alexandru Rosetti?',
    options: [
      'Omite să menționeze Dacia printre provinciile dunărene romanizate',
      'Pune semnul egalității între limba română și latină și ignoră substratul',
      'Plasează formarea limbii române abia după secolul XIII',
      'Neglijează proveniența românei din latina populară',
      'Contestă continuitatea românilor la nordul Dunării',
    ],
    correctIndices: [1],
    explanation:
      'Observația critică vizează faptul că definiția pune semnul egalității între limba română și latină și ignoră substratul, prea puțin studiat la acel moment.',
  },
  {
    id: 5,
    question:
      'Ce elemente moștenite din latină păstrează limba română în stratul ei de bază (aprox. 2000 de cuvinte moștenite)?',
    options: [
      'Structura gramaticală latină și cuvinte fundamentale precum barbă, braț, cap, frate, munte, piatră, codru, lup, toamnă, vară',
      'Aproximativ 500 de cuvinte panromanice prezente în toate limbile neolatine (când, ieri, nu, eu, noi, apă, pâine, sare, vin, cal, zi, noapte)',
      'Exclusiv cuvinte împrumutate prin bilingvismul slavo-român',
      'Numai inscripții de plante medicinale consemnate de Dioscoride',
      'Doar termeni regionali din dialectul istroromân',
    ],
    correctIndices: [0, 1],
    explanation:
      'Stratul de bază latin păstrează structura gramaticală din latină, ~2000 de cuvinte moștenite (inclusiv ~500 panromanice) și cuvinte fundamentale ale corpului, familiei, naturii și acțiunilor de bază.',
  },
  {
    id: 6,
    question:
      'Cu ce limbi neolatine se aseamănă româna cel mai mult (în ordine) și ce cuvinte sunt moștenite DOAR de română?',
    options: [
      'În ordine: italiana, franceza și sarda (cel mai puțin apropiată fiind spaniola)',
      'Cuvinte moștenite doar de română (c. 100): ajutor, a asuda, cântec, creștin, ferice, împărat, oaie',
      'În ordine: spaniola, portugheza și catalana',
      'Cuvinte moștenite doar de română: babă, clește, iubi, veșnic, vrednic',
      'Cuvinte panromanice absente din italiană: apă, vin, sare, pâine',
    ],
    correctIndices: [0, 1],
    explanation:
      'Româna se aseamănă cel mai mult, în ordine, cu italiana, franceza și sarda (cel mai puțin cu spaniola), iar printre cele ~100 de cuvinte moștenite doar de română se numără ajutor, a asuda, cântec, creștin, ferice, împărat, oaie.',
  },
  {
    id: 7,
    question:
      'Care dintre următoarele provincii și spații geografice fac parte din teritoriul de formare a poporului și a limbii române conform teoriei nord- și sud-dunărene?',
    options: [
      'Dacia și Dobrogea',
      'Moesia Inferioară, Moesia Superioară, Dardania și sudul Panoniei',
      'Galia Cisalpina și Sardinia',
      'Peninsula Iberică și Dalmația de Nord',
      'Exclusiv Câmpia Panoniei de Nord',
    ],
    correctIndices: [0, 1],
    explanation:
      'Teoria originii nord- și sud-dunărene include Dacia și Dobrogea, sudul Panoniei, Dardania, Moesia Inferioară și Moesia Superioară (alături de teritoriile dacilor liberi).',
  },
  {
    id: 8,
    question:
      'Care dintre următoarele dovezi arheologice și istorice confirmă continuitatea populației romanizate în Dacia după retragerea aureliană (271)?',
    options: [
      'Urme de civilizație romană din sec. IV și VI (ceramică roșie, monede de după 271, inclusiv din epoca lui Valentinian) în peste 100 de așezări și cimitire romane',
      'Construirea de către Constantin cel Mare a două poduri peste Dunăre, la Sucidava (Celei) și Daphne (Oltenița)',
      'Migrarea integrală a populației autohtone din Dacia în Peninsula Iberică în anul 271',
      'Existența unor cronici scrise continuu în Dacia între 271 și 376',
      'Dispariția completă a tuturor satelor și orașelor daco-romane în anul 271',
    ],
    correctIndices: [0, 1],
    explanation:
      'Continuitatea este dovedită de urmele romane din sec. IV–VI în peste 100 de așezări, cimitirele cu înhumare romană, monedele lui Valentinian, podurile lui Constantin cel Mare și argumentul logic-istoric.',
  },
  {
    id: 9,
    question:
      'Cine a aplicat în anul 1983 metoda comparativă cu limba albaneză (substrat traco-ilir) și câte cuvinte posibile de substrat a scos în evidență această metodă?',
    options: [
      'Alexandru Rosetti (1950) — aproximativ 500 de cuvinte panromanice',
      'Bogdan Petriceicu Hasdeu (1879) — exact 40 de cuvinte',
      'Grigore Brîncuș (1983) — 84–200 de cuvinte care aparțin sau ar putea aparține substratului geto-dac',
      'Pseudo-Apuleius — 2000 de cuvinte din latina populară',
      'Dioscoride — inscripția „Decebalus per Scorilo”',
    ],
    correctIndices: [2],
    explanation:
      'Lingvistul Grigore Brîncuș a aplicat în 1983 comparația dintre română (traco-dac) și albaneză (traco-ilir), identificând 84–200 de cuvinte posibile de substrat.',
  },
  {
    id: 10,
    question:
      'Cum exprimă Stolnicul Constantin Cantacuzino ideea unității de neam și de limbă a românilor în „Istoria Țării Rumânești”?',
    options: [
      'Afirmă că deosebirile regionale de cuvinte demonstrează origini etnice complet separate',
      'Arată că rumânii de aici, cei din Ardeal și moldovenii „tot unii sunt... căci toți dintr-un izvor au ieșit și cură”',
      'Susține că unitatea limbii române a apărut abia în secolul XIX',
      'Consideră că numai locuitorii din Muntenia vorbesc limba română adevărată',
      'Atribuie originea limbii române exclusiv limbilor vorbite în Peninsula Iberică',
    ],
    correctIndices: [1],
    explanation:
      'Stolnicul Constantin Cantacuzino afirmă explicit că diferențele locale de cuvinte nu știrbesc unitatea fundamentală, deoarece toți românii „dintr-un izvor au ieșit și cură”.',
  },
  {
    id: 11,
    question:
      'Care dintre următoarele transformări ilustrează legile fonetice specifice cuvintelor moștenite din latină în română?',
    options: [
      '„a” accentuat în poziție nazală (+ n) se transformă în „â / î”: lana → lână, panem → pâne → pâine',
      '„t + i” → „ț” (invito → învăț, tibi → ție) și „d + i = dz = z” (dico → dzicu → zic, dies → dzi → zi)',
      'Cuvintele împrumutate din slavă au suferit obligatoriu aceleași legi fonetice ca fondul latin',
      'Sunetul „dz” s-a păstrat intact în româna literară contemporană',
      '„a” accentuat în poziție nazală devine „o” în toate cuvintele latine moștenite',
    ],
    correctIndices: [0, 1],
    explanation:
      'Legile fonetice succesive (a accentuat nazal → â/î; t + i → ț; d + i = dz = z) dovedesc că aceste cuvinte au fost moștenite, nu împrumutate.',
  },
  {
    id: 12,
    question:
      'Ce aspecte esențiale subliniază definiția genealogică a lui Alexandru Rosetti?',
    options: [
      'Proveniența limbii române din latina populară (vorbită)',
      'Continuitatea neîntreruptă a limbii și a poporului în teritoriile dunărene romanizate (la nord și la sud de Dunăre)',
      'Originea exclusiv cultă (clasică) a vocabularului românesc',
      'Izolarea totală a Daciei față de Moesia și Dardania',
      'Prioritatea adstratului slav asupra structurii gramaticale',
    ],
    correctIndices: [0, 1],
    explanation:
      'Definiția subliniază proveniența din latina populară, formarea atât la nord, cât și la sud de Dunăre, și continuitatea neîntreruptă în spațiul carpato-dunărean.',
  },
  {
    id: 13,
    question:
      'Ce caracterizează adstratul (suprastratul) slav în raport cu stratul latin al limbii române?',
    options: [
      'Reprezintă cele mai vechi influențe asupra limbii noastre, pătrunse prin bilingvismul slavo-român în provinciile romanizate',
      'Cuvintele slave au un impact semnificativ la nivelul vocabularului, dar sunt împrumutate, nu moștenite, nesuferind legile fonetice ale fondului latin',
      'Cuvintele slave au înlocuit integral structura gramaticală a limbii române',
      'Adstratul slav a precedat cucerirea Daciei de către romani în anul 106',
      'Toate cuvintele slave din română au suferit transformarea „a accentuat nazal → â/î”',
    ],
    correctIndices: [0, 1],
    explanation:
      'Adstratul slav cuprinde primele influențe asupra limbii noastre (cea mai importantă influență în procesul de constituire), intrate prin bilingvism slavo-român ca împrumuturi, fără aplicarea legilor fonetice latine.',
  },
  {
    id: 14,
    question:
      'Care dintre următoarele afirmații referitoare la substratul traco-dac al limbii române sunt adevărate?',
    options: [
      'Din limba dacilor sunt certe 90 de cuvinte moștenite (dintre care 40 aparțin fondului principal al vocabularului)',
      'Sunt puse pe seama substratului consoana „h”, vocala „ă”, consoana „ș” și structura numeralului prin adițiune/multiplicare',
      'Din limba dacilor au fost moștenite peste 500 de verbe certe',
      'Toponimele Ialomița, Prahova și Predeal provin din substratul dacic',
      'Limba dacilor s-a conservat în numeroase texte literare scrise integral în dacă',
    ],
    correctIndices: [0, 1],
    explanation:
      'Sunt certe 90 de cuvinte dacice (40 în fondul principal), iar trăsăturile fonetice și structurale atribuite substratului sunt h, ă, ș și structura numeralului prin adițiune (11) și multiplicare (20, 30...).',
  },
  {
    id: 15,
    question:
      'Care afirmații despre cele 4 dialecte ale limbii române și caracterul lor unitar sunt corecte?',
    options: [
      'Dacoromâna, aromâna, meglenoromâna și istroromâna împart aceeași structură lexico-gramaticală, fiind ramificații ale românei comune',
      'Istroromâna mai are câteva sute de vorbitori în peninsula Istria (Croația), iar meglenoromâna este restrânsă în Macedonia și Bulgaria',
      'Aromânii sunt urmașii coloniștilor germani aduși de regii unguri în Transilvania',
      'Dialectul dacoromân se vorbește exclusiv la sudul Dunării, în Grecia și Albania',
      'Cele 4 dialecte sunt limbi complet distincte, fără trăsături comune față de latină',
    ],
    correctIndices: [0, 1],
    explanation:
      'Toate cele 4 dialecte sunt ramificații ale românei comune și împart aceeași structură lexico-gramaticală; meglenoromâna se vorbește în Macedonia și Bulgaria, iar istroromâna în Istria (Croația).',
  },
  {
    id: 16,
    question:
      'Care dintre următoarele asocieri între autori și teoriile despre locul formării poporului român sunt corecte?',
    options: [
      'D. Cantemir, Petru Maior și B. P. Hasdeu — teoria originii exclusiv nord-dunărene',
      'Franz Sulzer, Carol Eder și Johan Engel — teoria originii sud-dunărene (migrație în sec. IX sau XIII)',
      'N. Iorga și A. D. Xenopol — teoria originii exclusiv sud-dunărene',
      'Al. Rosetti — migrația românilor la nord de Dunăre abia în sec. XIII',
      'Petru Maior — formarea poporului român exclusiv în Moesia Inferioară',
    ],
    correctIndices: [0, 1],
    explanation:
      'D. Cantemir, Petru Maior și B. P. Hasdeu au susținut originea exclusiv nord-dunăreană, iar Franz Sulzer, Carol Eder și Johan Engel au formulat ipoteza sud-dunăreană.',
  },
  {
    id: 17,
    question:
      'Care este statutul cuvintelor de origine slavă intrate prin bilingvismul slavo-român (babă, boală, muncă, citi, drag, Radu, Prahova)?',
    options: [
      'Sunt cuvinte moștenite din substratul traco-dac',
      'Sunt cuvinte împrumutate, nu moștenite, și nu au suferit legile fonetice ale fondului latin',
      'Au pătruns abia în secolul XVIII prin intermediul limbii neogrecești',
      'Fac parte din inventarul de 500 de cuvinte panromanice',
      'Au înlocuit complet structura gramaticală latină a limbii române',
    ],
    correctIndices: [1],
    explanation:
      'Cuvintele slave din adstrat sunt împrumutate, nu moștenite, și nu au suferit legile fonetice de transformare valabile pentru cuvintele moștenite din latină.',
  },
  {
    id: 18,
    question:
      'Care afirmații privind latina vulgară (populară) și gradul de asemănare în familia romanică sunt adevărate?',
    options: [
      'Termenul „vulgar” provine din lat. „vulgaris” („comun, obișnuit”, din „vulgus” = popor) și nu are sens depreciativ',
      'Dintre limbile romanice, cea mai asemănătoare cu latina este retoromana, iar cea mai modificată este franceza',
      'Româna se aseamănă cel mai mult cu spaniola și cel mai puțin cu italiana',
      'Latina vulgară era varianta strict normată folosită exclusiv de marii autori clasici',
      'Fiecare limbă romanică moștenește în total aproximativ 500 de cuvinte din latină',
    ],
    correctIndices: [0, 1],
    explanation:
      '„Vulgaris” înseamnă „comun, obișnuit” (fără sens depreciativ). Cea mai apropiată de latină este retoromana, cea mai modificată este franceza, iar fiecare limbă romanică moștenește ~2000 de cuvinte din latină (~500 fiind panromanice).',
  },
  {
    id: 19,
    question:
      'Ce rol a avut Dunărea în procesul de formare a poporului și a limbii române, potrivit teoriei cu argumente credibile?',
    options: [
      'A constituit o frontieră etnică și lingvistică impenetrabilă între nord și sud',
      'Nu a fost o frontieră etnică, lingvistică, economică sau culturală, ci axul principal al romanizării',
      'A favorizat mobilitatea populației și caracterul unitar de ansamblu al limbii române',
      'A împiedicat orice contact între Dacia și Moesia până în secolul XV',
      'A separat definitiv limba dacilor de latină până în epoca modernă',
    ],
    correctIndices: [1, 2],
    explanation:
      'Dunărea nu a fost o frontieră etnică, lingvistică, economică sau culturală, ci a favorizat mobilitatea populației și unitatea de ansamblu a limbii române.',
  },
  {
    id: 20,
    question:
      'Ce rol au avut teritoriile „dacilor liberi” în procesul de etnogeneză?',
    options: [
      'Au fost complet izolate și nu au avut nicio legătură cu civilizația romană',
      'Au participat la procesul de geneză a poporului român, fiind atrase în sfera de influență a civilizației daco-romane',
      'Au constituit singura patrie a românilor, în Peninsula Balcanică',
      'Au adoptat exclusiv limba greacă clasică în secolul II',
      'Au fost populate abia după retragerea aureliană, prin migrație din Peninsula Iberică',
    ],
    correctIndices: [1],
    explanation:
      'Teritoriile dacilor liberi, situate în zonele limitrofe Daciei romane, au fost atrase în sfera de influență a civilizației daco-romane și au participat la etnogeneză.',
  },
  {
    id: 21,
    question:
      'Care istorici și filologi români sunt menționați ca susținători ai teoriei originii nord- și sud-dunărene?',
    options: [
      'Franz Sulzer, Carol Eder și Johan Engel',
      'Nicolae Iorga, A. D. Xenopol și Alexandru Rosetti',
      'Dimitrie Cantemir și Petru Maior',
      'Grigore Ureche și Ion Neculce',
      'Simion Dascălul și Misail Călugărul',
    ],
    correctIndices: [1],
    explanation:
      'Teoria originii nord- și sud-dunărene a fost susținută de istorici și filologi precum N. Iorga, A. D. Xenopol și Al. Rosetti.',
  },
  {
    id: 22,
    question:
      'Pe ce presupunere se bazează teoria originii exclusiv sud-dunărene (formulată de Franz Sulzer, Carol Eder, Johan Engel)?',
    options: [
      'Că Dacia ar fi fost „părăsită” în totalitate în anul 271 prin retragerea aureliană',
      'Că românii s-ar fi format într-o „patrie primitivă” la sudul Dunării și ar fi migrat la nord abia în sec. IX sau XIII',
      'Că retragerea aureliană a avut loc în secolul X',
      'Că Moesia și Dardania nu au fost niciodată romanizate',
      'Că limba română nu are nicio legătură cu latina populară',
    ],
    correctIndices: [0, 1],
    explanation:
      'Teoria sud-dunăreană presupune că Dacia a fost golită la 271 și că românii s-ar fi format la sud de Dunăre, migrând spre nord abia în sec. IX sau XIII.',
  },
  {
    id: 23,
    question:
      'Ce relație există între locul formării unui popor și locul formării limbii vorbite de acesta?',
    options: [
      'Sunt două spații geografice fără nicio legătură între ele',
      'Locul formării poporului este și cel al limbii vorbite de acesta',
      'Limba se formează întotdeauna cu cinci secole înaintea poporului',
      'Poporul român s-a format exclusiv în Panonia de Nord, iar limba în Sardinia',
      'Locul formării limbii nu poate fi pus în legătură cu teritoriul romanizat',
    ],
    correctIndices: [1],
    explanation:
      'În mod evident, locul formării poporului este și cel al limbii vorbite de acesta.',
  },
  {
    id: 24,
    question:
      'Ce înseamnă afirmația lui Alexandru Rosetti că limba română este „limba latină vorbită neîntrerupt în partea orientală a Imperiului Roman”?',
    options: [
      'Strămoșii noștri nu au părăsit niciodată complet teritoriul de la nordul Dunării',
      'Latina vorbită s-a transmis din momentul pătrunderii ei în provinciile dunărene până în zilele noastre',
      'Latina clasică a înlocuit complet româna în secolul XVII',
      'Limba română a apărut după dispariția completă a populației din Dacia',
      'Imperiul Roman oriental cuprindea exclusiv Peninsula Iberică',
    ],
    correctIndices: [0, 1],
    explanation:
      'Definiția subliniază continuitatea neîntreruptă a poporului și a limbii latine vorbite în provinciile dunărene din momentul pătrunderii latinei până astăzi.',
  },
  {
    id: 25,
    question:
      'Care sunt cele cinci provincii dunărene romanizate enumerate explicit în definiția genealogică a lui Alexandru Rosetti?',
    options: [
      'Dacia, Panonia de Sud, Dardania, Moesia Superioară și Moesia Inferioară',
      'Galia, Hispania, Sardinia, Retia și Dalmația de Nord',
      'Moldova, Țara Românească, Ardealul, Crișana și Dobrogea',
      'Tracia Orientală, Grecia, Epirul, Macedonia și Asia Mică',
      'Exclusiv Dacia Traiană și Panonia de Nord',
    ],
    correctIndices: [0],
    explanation:
      'Al. Rosetti enumeră explicit: Dacia, Panonia de Sud, Dardania, Moesia Superioară și Moesia Inferioară.',
  },
  {
    id: 26,
    question:
      'Cum este definită științific o limbă în deschiderea secțiunii despre straturile limbii române?',
    options: [
      'Un simplu inventar de cuvinte împrumutate recent',
      'Un idiom (cod verbal) format în timp, în condiții sociale și istorice date și pe un anumit teritoriu',
      'Un dialect izolat al limbii slave vechi',
      'O normă artificială creată exclusiv în cancelariile medievale',
      'Un sistem fonetic fără legătură cu istoria comunității',
    ],
    correctIndices: [1],
    explanation:
      'Limba română este definită ca un idiom (cod verbal) format în timp, în condiții sociale și istorice date și pe un anumit teritoriu.',
  },
  {
    id: 27,
    question:
      'Care dintre următoarele cuvinte din substratul dacic aparțin domeniului „casă, om, ocupații”?',
    options: [
      'baci, buză, cătun, brâu, groapă, grumaz, țară, vatră, moș, gușă',
      'ajutor, a asuda, cântec, ceață, creștin, ferice',
      'babă, boală, clește, năvod, război, schit',
      'Argeș, Criș, Dunăre, Mureș, Someș',
      'barbă, braț, cumnat, cap, frate, ginere',
    ],
    correctIndices: [0],
    explanation:
      'Din domeniul casă, om, ocupații ale substratului dacic fac parte: baci, buză, cătun, brâu, groapă, grumaz, țară, vatră, moș, gușă.',
  },
  {
    id: 28,
    question:
      'Care serie conține exclusiv cuvinte dacice din domeniul „faună” și „natură”?',
    options: [
      'barză, balaur, căpușă, cioară, mânz, baltă, brad, mal, mazăre, pârâu',
      'babă, boală, bob, hrean, clește, năvod',
      'înger, lege, oaspete, păcat, preț, zeu',
      'juca, judeca, săruta, scrie, carte',
      'Bogdan, Dan, Vlaicu, Prahova, Cozia',
    ],
    correctIndices: [0],
    explanation:
      'Barză, balaur, căpușă, cioară, mânz (faună) și baltă, brad, mal, mazăre, pârâu (natură) aparțin substratului dacic.',
  },
  {
    id: 29,
    question:
      'Ce verbe și adjective certe sunt atribuite substratului traco-dac?',
    options: [
      'Verbe: a ciupi, a scăpăra',
      'Adjective: ciunt, searbăd, bucur (cu sensul originar „frumos”)',
      'Verbe: a citi, a dărui, a iubi, a trăi',
      'Adjective: drag, scump, vesel, veșnic, vrednic',
      'Verbe: a agonisi, a cheltui, a sudui',
    ],
    correctIndices: [0, 1],
    explanation:
      'Din substrat provin foarte puține verbe (a ciupi, a scăpăra) și adjective relativ puține (ciunt, searbăd, bucur).',
  },
  {
    id: 30,
    question:
      'Care serie cuprinde exclusiv hidronime / toponime atribuite substratului dacic?',
    options: [
      'Argeș, Criș, Dunăre, Motru, Mureș, Olt, Prut, Siret, Someș',
      'Comarnic, Ialomița, Prahova, Predeal, Zlatna',
      'Bogdan, Dan, Cîrstea, Vlaicu, Radu, Neagu',
      'Sucidava, Daphne, Istria, Dolomiți',
      'Dacia, Dardania, Moesia, Sardinia, Elveția',
    ],
    correctIndices: [0],
    explanation:
      'Toponimele dacice sunt: Argeș, Criș, Dunăre, Motru, Mureș, Olt, Prut, Siret, Someș (pe când Comarnic, Ialomița, Prahova, Predeal, Zlatna sunt de origine slavă).',
  },
  {
    id: 31,
    question:
      'Care dintre următoarele trăsături structurale ale numeralului românesc este pusă pe seama substratului traco-dac?',
    options: [
      'Formarea numeralului prin adițiune (11 – unsprezece, doisprezece) și prin multiplicare (20, 30...)',
      'Folosirea exclusivă a numeralelor împrumutate din limba slavă',
      'Absența totală a numeralelor compuse între 11 și 19',
      'Împrumutarea structurii numeralului din latina clasică a autorilor antici',
      'Inversarea ordinii cifrelor după modelul francez',
    ],
    correctIndices: [0],
    explanation:
      'Structura numeralului format prin adițiune (11 – unsprezece) și prin multiplicare (20, 30...) este pusă pe seama substratului.',
  },
  {
    id: 32,
    question:
      'Ce sunete ale limbii române sunt puse pe seama substratului traco-dac?',
    options: [
      'Consoana „h”, vocala „ă” și consoana „ș”',
      'Vocala „ü” și consoana „ö”',
      'Grupul „dz” păstrat intact în româna literară contemporană',
      'Numai consoana „ț” provenită din „t + i”',
      'Sunetele împrumutate din neogreacă în secolul XVIII',
    ],
    correctIndices: [0],
    explanation:
      'Pe seama substratului sunt puse existența consoanei „h” și dezvoltarea vocalei „ă” și a consoanei „ș”.',
  },
  {
    id: 33,
    question:
      'Ce informații sunt corecte despre numele dacice de plante medicinale consemnate în tratate antice?',
    options: [
      'Apar în tratate grecești și romane din sec. I și III (Dioscoride / Discoride, Pseudo-Apuleius)',
      'Printre exemple se numără: dyn („urzică”), guolete (ghindă), aniarsexe (iarbă săracă)',
      'Au fost culese în secolul XVII de Grigore Ureche',
      'Sunt scrise în alfabet chirilic de către diaconul Coresi',
      'Conțin peste 2000 de verbe dacice din zona Panoniei',
    ],
    correctIndices: [0, 1],
    explanation:
      'Tratatele lui Dioscoride și Pseudo-Apuleius (sec. I și III) păstrează nume dacice de plante medicinale precum dyn, guolete și aniarsexe.',
  },
  {
    id: 34,
    question:
      'Ce se știe despre inscripția „Decebalus per Scorilo”?',
    options: [
      'A fost descoperită ștampilată cu litere latine pe un vas de ceramică la Grădiștea Muncelului',
      'Traducerea probabilă este „Decebal, fiul lui Scorilo”, dar rămâne discutabilă (interpretată de specialiști și ca inscripție latină)',
      'A fost redactată în alfabet chirilic de diaconul Coresi în 1561',
      'Este o cronică medievală scrisă de Miron Costin',
      'Dovedește că dacii vorbeau dialectul istroromân în secolul X',
    ],
    correctIndices: [0, 1],
    explanation:
      'Inscripția „Decebalus per Scorilo” a fost ștampilată cu litere latine pe un vas descoperit la Grădiștea Muncelului și rămâne discutabilă, fiind interpretată și ca inscripție latină.',
  },
  {
    id: 35,
    question:
      'Cum se explică asemănările fonetice dintre unele cuvinte românești și albaneze prin metoda lui Grigore Brîncuș?',
    options: [
      'Prin împrumut direct al românei din albaneza modernă în secolul XIX',
      'Nu prin influență directă, ci prin substratul comun: traco-dac (română) și traco-ilir (albaneză)',
      'Prin versiunea din 1593 a rugăciunii Tatăl nostru de Luca Stroci',
      'Prin traducerea cronicilor lui Dimitrie Cantemir',
      'Prin bilingvismul slavo-român desfășurat în Sardinia',
    ],
    correctIndices: [1],
    explanation:
      'Asemănările nu se explică prin influență directă, ci prin faptul că acele cuvinte existau în vorbirea dacilor, similară cu a strămoșilor albanezilor (substrat traco-dac / traco-ilir).',
  },
  {
    id: 36,
    question:
      'Câte dintre cele 90 de cuvinte sigure atribuite substratului fac parte din fondul principal al vocabularului?',
    options: [
      'Toate cele 90, în proporție egală verbe și conjuncții',
      '40 de cuvinte, predominant substantive, viabile și cu mare forță de circulație',
      'Doar 4 cuvinte (rapăn, nasture, strănut, targă)',
      'Niciunul, toate fiind arhaisme ieșite din uz',
      'Peste 500 de cuvinte panromanice',
    ],
    correctIndices: [1],
    explanation:
      'Din cele 90 de cuvinte sigure atribuite substratului, 40 fac parte din fondul principal al vocabularului, fiind viabile și cu mare forță de circulație.',
  },
  {
    id: 37,
    question:
      'De ce cuceritorii romani din Dacia nu vorbeau latina clasică, ci latina vulgară (populară)?',
    options: [
      'Pentru că proveneau adesea din alte provincii romanizate anterior și nu aveau, în general, un grad de instrucție sporit',
      'Pentru că foloseau vorbirea curentă, spontană a „claselor mijlocii”, mai puțin atentă la normele stricte',
      'Pentru că le era interzis prin lege să folosească cuvinte latine',
      'Pentru că foloseau exclusiv latina clasică literară a marilor scriitori',
      'Pentru că latina clasică a apărut abia în secolul XVI',
    ],
    correctIndices: [0, 1],
    explanation:
      'Latina vulgară era vorbirea spontană a claselor mijlocii, iar coloniștii veniți din alte provincii romanizate nu aveau, în general, instrucție clasică superioară.',
  },
  {
    id: 38,
    question:
      'Care este deosebirea fundamentală dintre latina clasică și latina vulgară?',
    options: [
      'Latina clasică este varianta riguroasă, foarte îngrijită și atentă la reguli, transmisă prin marii autori latini',
      'Latina vulgară este varianta populară, vorbită în conversația curentă, din care au evoluat limbile romanice',
      'Limbile romanice moștenesc exclusiv latina clasică și resping latina vorbită',
      'Latina vulgară are sens depreciativ de „limbă greșită”',
      'Nu există nicio diferență între ele, fiind identice stilistic',
    ],
    correctIndices: [0, 1],
    explanation:
      'Latina clasică este varianta riguroasă, literară, în timp ce limbile neolatine/romanice moștenesc latina populară (vulgară) vorbită.',
  },
  {
    id: 39,
    question:
      'Care limbă romanică este considerată „cea mai conservatoare” și unde se vorbește ea?',
    options: [
      'Retoromana, vorbită exclusiv în Peninsula Iberică',
      'Sarda, vorbită în Sardinia (Italia)',
      'Franceza, vorbită în Monaco',
      'Spaniola (castiliana), vorbită în Elveția',
      'Occitana, vorbită în Croația',
    ],
    correctIndices: [1],
    explanation:
      'Sarda este cea mai conservatoare limbă romanică, vorbită în insula Sardinia (Italia).',
  },
  {
    id: 40,
    question:
      'Unde se vorbește limba retoromană și ce statut are ea în familia romanică?',
    options: [
      'În Elveția (fără a fi oficială, de tot mai puțini locuitori) și în Italia (zona Dolomiților)',
      'Este limba romanică cea mai asemănătoare cu latina',
      'Este cea mai îndepărtată și modificată față de latină',
      'Este vorbită în Sardinia și Corsica',
      'Este un dialect slav vorbit în Muntenia',
    ],
    correctIndices: [0, 1],
    explanation:
      'Retoromana se vorbește în Elveția (fără a fi oficială) și în zona Dolomiților (Italia) și este considerată cea mai asemănătoare cu latina.',
  },
  {
    id: 41,
    question:
      'Ce sunt „cuvintele panromanice” și aproximativ câte există în limbile neolatine?',
    options: [
      'Aprox. 500 de cuvinte moștenite din latină care se regăsesc, în forme diferite, în toate limbile neolatine',
      'Includ prepoziții, conjuncții și cuvinte fundamentale precum când, ieri, nu, eu, noi, apă, pâine, sare, vin, cal, zi, noapte',
      'Cuvinte împrumutate exclusiv din adstratul slav în secolul X',
      'Cuvinte păstrate numai în română și absente din italiană și franceză',
      'Termeni de plante medicinale consemnați de Dioscoride',
    ],
    correctIndices: [0, 1],
    explanation:
      'Există aprox. 500 de cuvinte panromanice care se regăsesc, în forme diferite, în toate limbile neolatine.',
  },
  {
    id: 42,
    question:
      'Care dintre următoarele afirmații privind cuvintele moștenite DOAR de limba română (c. 100) este corectă?',
    options: [
      'Unele se mai folosesc doar regional sau au devenit arhaice: ferice, a asuda, județ („judecată”)',
      'Printre exemple se află: ajutor, cântec, ceață, creștin, împărat, întâi, legăna, oaie, ospăț, uri, vânăt',
      'Toate provin din adstratul slav prin bilingvism',
      'Se regăsesc identic în franceză, spaniolă și portugheză',
      'Sunt toate împrumuturi cărturărești din dialectul istroromân',
    ],
    correctIndices: [0, 1],
    explanation:
      'Cuvintele moștenite doar de română (~100) includ ajutor, a asuda, cântec, ceață, creștin, ferice, împărat, județ, oaie, iar unele au devenit regionale sau arhaice.',
  },
  {
    id: 43,
    question:
      'Ce exemplifică trecerile „lana → lână” și „panem → pâne → pâine”?',
    options: [
      'Transformarea lui „a” accentuat în poziție nazală (urmat de n) în „â / î”',
      'Dovada că aceste cuvinte sunt moștenite din latină, nu împrumutate',
      'Transformarea lui „t” urmat de „i” în „ț”',
      'Influența fonetică a adstratului slav',
      'Structura numeralului prin multiplicare din substrat',
    ],
    correctIndices: [0, 1],
    explanation:
      'Trecerea lui „a” accentuat nazal (+ n) la „â/î” este o lege fonetică ce demonstrează moștenirea directă din latină.',
  },
  {
    id: 44,
    question:
      'Ce evoluție a avut sunetul „dz” rezultat din legea fonetică „d + i = dz = z” (ex. dico → dzicu → zic, dies → dzi → zi)?',
    options: [
      'A devenit vocală nazală în limba literară',
      'Sunetul „dz” a dispărut complet din româna literară, lăsând locul lui „z”',
      'S-a transformat în consoana „h” din substrat',
      'Se folosește obligatoriu în toate cuvintele împrumutate din slavă',
      'A apărut abia în secolul XIX prin influență franceză',
    ],
    correctIndices: [1],
    explanation:
      'Prin legea fonetică d + i = dz = z, sunetul intermediar „dz” a dispărut complet din româna literară actuală.',
  },
  {
    id: 45,
    question:
      'Ce cuvinte ilustrează legea fonetică „t urmat de i se transformă în ț”?',
    options: [
      'invito → învăț și tibi → ție',
      'lana → lână și panem → pâine',
      'dico → zic și dies → zi',
      'panis → pâine și caro → carne',
      'babă, boală, muncă, drag',
    ],
    correctIndices: [0],
    explanation:
      'Legea t + i → ț este ilustrată de exemplele invito → învăț și tibi → ție.',
  },
  {
    id: 46,
    question:
      'Cum se numește contactul lingvistic prelungit care a determinat pătrunderea cuvintelor slave în limba română?',
    options: [
      'Bilingvismul slavo-român (slavii trăind și vorbind alături de băștinași în provinciile romanizate)',
      'Apariția cronicilor lui Grigore Ureche în sec. XVII',
      'Construirea podurilor de la Sucidava și Daphne',
      'Metoda comparativă cu limba albaneză',
      'Retragerea aureliană din anul 271',
    ],
    correctIndices: [0],
    explanation:
      'Adstratul slav a pătruns prin bilingvismul slavo-român, perioadă în care slavii au conviețuit și au vorbit alături de băștinași.',
  },
  {
    id: 47,
    question:
      'Care serie cuprinde exclusiv cuvinte și nume proprii împrumutate din limba slavă (adstrat)?',
    options: [
      'clește, năvod, război, schit, duh, citi, iubi, veșnic, Bogdan, Vlaicu, Predeal, Cozia',
      'baci, brad, viezure, Argeș, Mureș, Olt, Prut',
      'apă, vin, sare, pâine, cal, bou, iarnă',
      'ajutor, cântec, ceață, împărat, oaie',
      'când, ieri, nu, eu, noi, sare, cal',
    ],
    correctIndices: [0],
    explanation:
      'Clește, năvod, război, schit, duh, citi, iubi, veșnic și numele Bogdan, Vlaicu, Predeal, Cozia provin din adstratul slav.',
  },
  {
    id: 48,
    question:
      'Câți ani a durat colonizarea sistematică, oficială a Daciei și în ce interval cronologic s-a desfășurat?',
    options: [
      '165 de ani (106–271)',
      '300 de ani (271–571)',
      '50 de ani (106–156)',
      '271 de ani (1–271)',
      '100 de ani (276–376)',
    ],
    correctIndices: [0],
    explanation:
      'Colonizarea sistematică, oficială a Daciei a durat 165 de ani, între 106 și 271.',
  },
  {
    id: 49,
    question:
      'Ce a retras concret împăratul Aurelian din Dacia în anul 271?',
    options: [
      'Întreaga populație daco-romană fără nicio excepție',
      'Armata și administrația romană, mutate la sudul Dunării',
      'Numai podurile de la Sucidava și Daphne',
      'Exclusiv populația săracă din orașe',
      'Toate inscripțiile și monedele emise după secolul IV',
    ],
    correctIndices: [1],
    explanation:
      'Împăratul Aurelian a retras armata și administrația la sudul Dunării, populația locală rămânând în provincie.',
  },
  {
    id: 50,
    question:
      'Care este dovada indirectă a continuității daco-romane atribuită împăratului Constantin cel Mare?',
    options: [
      'Construirea a două poduri peste Dunăre, la Sucidava (azi Celei) și Daphne (Oltenița) — fără sens dacă malul nordic era pustiu',
      'Scrierea primei versiuni românești a rugăciunii Tatăl nostru',
      'Întemeierea celor trei voievodate din Transilvania',
      'Retragerea administrației în Peninsula Istria',
      'Traducerea rugăciunii Tatăl nostru în alfabet latin în 271',
    ],
    correctIndices: [0],
    explanation:
      'Constantin cel Mare a construit două poduri peste Dunăre (Sucidava și Daphne), construcții care nu ar fi avut rost dacă Dacia era lipsită de populație.',
  },
  {
    id: 51,
    question:
      'Ce eveniment din anul 376 și ce descoperiri arheologice din sec. IV–VI atestă continuitatea vieții în Dacia?',
    options: [
      'Invazia hunilor (376), față de care populația locală adaptată în edificiile abandonate a rezistat',
      'Ceramică roșie romană și monede emise după 271 (inclusiv din epoca lui Valentinian) în peste 100 de așezări',
      'Plecarea definitivă a tuturor locuitorilor în Galia în 376',
      'Dispariția completă a cimitirelor cu înhumare romană',
      'Colonizarea maghiară a Transilvaniei în anul 376',
    ],
    correctIndices: [0, 1],
    explanation:
      'Populația a continuat să trăiască în Dacia, înfruntând invazia hunilor (376), fapt confirmat arheologic de ceramică roșie romană și monede post-271 (inclusiv Valentinian) în peste 100 de așezări.',
  },
  {
    id: 52,
    question:
      'Ce reprezintă „argumentul logic-istoric” împotriva teoriei „părăsirii” Daciei?',
    options: [
      'În niciun alt teritoriu părăsit de armata cuceritoare nu s-a produs o migrare în masă a băștinașilor',
      'Retragerea unei armate temporar ocupante nu determină niciodată plecarea integrală a populației locale',
      'Toate populațiile cucerite își părăsesc pământurile odată cu plecarea legiunilor',
      'Băștinașii nu locuiau în sate sau orașe înainte de 271',
      'Dacia nu a fost niciodată cucerită de romani',
    ],
    correctIndices: [0, 1],
    explanation:
      'Retragerea administrației și a legiunilor nu provoacă nicăieri în istorie migrarea în masă a populației autohtone.',
  },
  {
    id: 53,
    question:
      'Cum mai este denumită științific prima fază a limbii române (deja formată în sec. VI)?',
    options: [
      'Română comună / primitivă, protoromână sau străromână',
      'Latina clasică literară',
      'Slavona veche bisericească',
      'Greaca bizantină',
      'Dacoromâna modernă din sec. XIX',
    ],
    correctIndices: [0],
    explanation:
      'Prima fază istorică a limbii române (neatestate documentar, dar demonstrate științific) se numește română comună / primitivă, protoromână sau străromână.',
  },
  {
    id: 54,
    question:
      'Ce factor istoric major a provocat spargerea unității românei comune și deplasarea românilor meridionali spre sudul Balcanilor?',
    options: [
      'Stabilirea slavilor la sudul Dunării (în jurul sec. IX–X)',
      'Construirea podurilor de la Sucidava și Daphne în sec. IV',
      'Războaiele dacice din 101–106',
      'Tipărirea textelor lui Coresi în 1561',
      'Scrierea Letopisețului lui Grigore Ureche',
    ],
    correctIndices: [0],
    explanation:
      'Stabilirea slavilor la sudul Dunării îi distanțează pe românii de pe cele două maluri și îi determină pe cei meridionali să coboare spre sudul Peninsulei Balcanice (aprox. sec. X).',
  },
  {
    id: 55,
    question:
      'Ce caracterizează versiunea din 1593 a rugăciunii „Pater noster” aparținând boierului moldovean Luca Stroci?',
    options: [
      'Este prima formă a rugăciunii ajunsă până la noi scrisă în alfabet latin (după Evanghelia lui Matei, cap. VI, v. 9–13)',
      'Ilustrează dialectul dacoromân în versiune veche (ex. „Părintele nostru ce iesti în ceriu, swincaskese numele teu...”)',
      'Este scrisă în dialectul istroromân din Croația',
      'A fost redactată inițial în latină clasică de Dimitrie Cantemir',
      'Conține exclusiv toponime din substratul dacic',
    ],
    correctIndices: [0, 1],
    explanation:
      'Versiunea din 1593 a boierului moldovean Luca Stroci este prima formă ajunsă până la noi scrisă în alfabet latin și exemplifică dacoromâna veche.',
  },
  {
    id: 56,
    question:
      'În ce an și în ce alfabet a fost scrisă inițial versiunea rugăciunii „Tatăl nostru” a diaconului Coresi?',
    options: [
      'În anul 1561, în alfabet chirilic (după evangheliile lui Matei și Luca)',
      'În anul 1593, în alfabet latin',
      'În anul 1983, de Grigore Brîncuș',
      'În anul 271, la sudul Dunării',
      'În anul 1716, de Dimitrie Cantemir',
    ],
    correctIndices: [0],
    explanation:
      'Versiunea diaconului Coresi datează din 1561 și a fost scrisă în alfabet chirilic.',
  },
  {
    id: 57,
    question: 'Care este originea și răspândirea dialectului aromân?',
    options: [
      'Origine: urmașii populației romanizate în Moesia (regiune sud-est dunăreană)',
      'Răspândire: în Peninsula Balcanică (regiuni din Grecia, Macedonia, Albania), dar și în România',
      'Origine: populația romanizată din Galia și Sardinia',
      'Răspândire: exclusiv în peninsula Istria (Croația)',
      'Origine: coloniștii din Elveția și zona Dolomiților',
    ],
    correctIndices: [0, 1],
    explanation:
      'Aromânii sunt urmașii populației romanizate în Moesia (SE Dunării) și trăiesc în Grecia, Macedonia, Albania și România.',
  },
  {
    id: 58,
    question:
      'Căror dialecte le aparțin următoarele fragmente: „Să spunim noĭ că im Romînĭ, mic cu marĭ, tinirĭ, bitǫrnĭ.” și „Veselea-te, Mario, cåre nåscut-åi pre Domnu...”?',
    options: [
      'Primul: dialectul meglenoromân; al doilea: dialectul istroromân',
      'Primul: dialectul dacoromân (Coresi); al doilea: dialectul aromân',
      'Ambele sunt scrise în latină clasică',
      'Primul: istroromân; al doilea: dacoromân (Luca Stroci)',
      'Ambele aparțin dialectului retoroman din Elveția',
    ],
    correctIndices: [0],
    explanation:
      '„Să spunim noĭ că im Romînĭ...” este exemplul meglenoromân, iar „Veselea-te, Mario, cåre nåscut-åi pre Domnu...” este exemplul istroromân.',
  },
  {
    id: 59,
    question:
      'De ce sunt considerate dacoromâna, aromâna, meglenoromâna și istroromâna dialecte ale aceleiași limbi române?',
    options: [
      'Împart aceeași structură lexico-gramaticală și conțin aceleași caracteristici noi în raport cu latina',
      'Sunt ramificații ale românei comune, dezvoltate prin aceleași cauze și condiții de bază',
      'S-au format abia în secolul XIX prin traduceri din italiană',
      'Fiecare are o gramatică de origine slavă complet diferită',
      'Au evoluat din patru limbi complet neînrudite',
    ],
    correctIndices: [0, 1],
    explanation:
      'Cele 4 dialecte împart aceeași structură lexico-gramaticală și trăsăturile noi față de latină, fiind ramificații ale românei comune.',
  },
  {
    id: 60,
    question:
      'Care este concluzia științifică privind cele trei teorii despre teritoriul de formare a poporului român și a limbii române?',
    options: [
      'Doar teoria originii nord- și sud-dunărene beneficiază de argumente credibile',
      'Poporul român și-a pus bazele atât la nordul, cât și la sudul Dunării, regiuni în care s-a desfășurat romanizarea',
      'Teoria exclusiv nord-dunăreană deține toate dovezile arheologice definitive',
      'Teoria sud-dunăreană este singura confirmată de descoperirile din Dacia',
      'Dunărea a blocat definitiv orice legătură între populațiile romanizate',
    ],
    correctIndices: [0, 1],
    explanation:
      'Dintre cele trei teorii, doar prima (originea nord- și sud-dunăreană) beneficiază de argumente credibile, arătând că romanizarea și etnogeneza au avut loc pe ambele maluri ale Dunării.',
  },
  {
    id: 61,
    question:
      'Care dintre următoarele perechi de cuvinte din substratul traco-dac sunt încadrate corect în categoriile lor?',
    options: [
      'Verbe: a ciupi, a scăpăra; Adjective: ciunt, searbăd, bucur („frumos”)',
      'Casă, om, ocupații: baci, buză, cătun, brâu, groapă, grumaz, țară, vatră, moș, gușă',
      'Verbe: a iubi, a dărui, a citi, a trăi',
      'Toponime dacice: Comarnic, Ialomița, Prahova, Predeal',
      'Adjective dacice: drag, scump, vesel, veșnic, vrednic',
    ],
    correctIndices: [0, 1],
    explanation:
      'Din substratul dacic provin foarte puține verbe (a ciupi, a scăpăra), câteva adjective (ciunt, searbăd, bucur) și numeroase substantive din domeniul casă/om/ocupații (baci, buză, cătun, vatră, moș etc.).',
  },
  {
    id: 62,
    question:
      'Care dintre limbile romanice enumerate mai jos au în prezent un număr restrâns de vorbitori din cauza presiunii limbilor oficiale?',
    options: [
      'Retoromana (Elveția, fără a fi oficială; Italia – zona Dolomiților), sarda (Sardinia) și provensala / occitana (regiuni din Franța, Italia, Spania, Monaco)',
      'Portugheza și spaniola (castiliana) pe tot globul',
      'Italiana și franceza în statele lor naționale',
      'Exclusiv dialectul dacoromân în România',
      'Limba latină clasică în universitățile medievale',
    ],
    correctIndices: [0],
    explanation:
      'Retoromana, sarda și provensala/occitana sunt limbi neolatine vorbite astăzi de un număr restrâns de vorbitori din cauza presiunii limbilor oficiale.',
  },
  {
    id: 63,
    question:
      'Care serie conține exclusiv cuvinte de bază moștenite din limba latină (stratul de bază)?',
    options: [
      'barbă, braț, cumnat, cap, frate, ginere, munte, culme, piatră, arbore, lup, toamnă, vară, a asculta, a scrie, carte',
      'baci, barză, brad, viezure, pârâu, Argeș, Dunăre',
      'babă, boală, ciocan, clește, năvod, război, duh, schit',
      'Bogdan, Dan, Cîrstea, Vlaicu, Radu, Neagu, Stanciu',
      'dyn, guolete, aniarsexe',
    ],
    correctIndices: [0],
    explanation:
      'Seria barbă, braț, cumnat, cap, frate, ginere, munte, culme, piatră, arbore, lup, toamnă, vară, a asculta, a scrie, carte cuprinde exclusiv cuvinte fundamentale moștenite din latină.',
  },
  {
    id: 64,
    question:
      'Care serie cuprinde exclusiv antroponime și toponime provenite din adstratul slav?',
    options: [
      'Antroponime: Bogdan, Dan, Cîrstea, Vlaicu, Radu, Neagu, Stanciu; Toponime: Comarnic, Ialomița, Prahova, Predeal, Zlatna, Cozia',
      'Toponime: Argeș, Criș, Dunăre, Motru, Mureș, Olt, Prut, Siret, Someș',
      'Toponime: Sucidava (Celei) și Daphne (Oltenița)',
      'Nume de provincii: Dacia, Dardania, Panonia de Sud, Moesia',
      'Termeni panromanici: apă, vin, sare, pâine, cal, bou',
    ],
    correctIndices: [0],
    explanation:
      'Din adstratul slav provin nume proprii precum Bogdan, Dan, Cîrstea, Vlaicu, Radu, Neagu, Stanciu și toponime ca Comarnic, Ialomița, Prahova, Predeal, Zlatna, Cozia.',
  },
  {
    id: 65,
    question:
      'De ce a apărut ipoteza că Dacia ar fi fost „golită” în anul 271 și ce arată dovezile despre viața din provincie după retragerea aureliană?',
    options: [
      'Ipoteza a pornit de la mutarea armatei și administrației la sudul Dunării și de la lipsa mărturiilor scrise (informațiile despre latinitate fiind sărace și târzii)',
      'În realitate, populația săracă s-a instalat în edificiile mari abandonate, adaptându-le nevoilor, iar cimitirele cu înhumare romană și așezările post-271 dovedesc continuitatea',
      'Toată populația de la nord de Dunăre a fost mutată oficial în Italia',
      'Cronicile contemporane ale anului 271 descriu zi cu zi evacuarea integrală a satelor',
      'Nu a existat nicio urmă de civilizație romană în Dacia între secolele IV și VI',
    ],
    correctIndices: [0, 1],
    explanation:
      'Lipsa mărturiilor scrise și retragerea armatei/administrației au alimentat ipoteza „părăsirii”, însă dovezile arheologice (locuirea edificiilor, cimitirele romane, ceramica roșie, monedele) confirmă continuitatea.',
  },
  {
    id: 66,
    question:
      'Care este originea și răspândirea dialectului dacoromân și cui îi aparține versul „Tatã a nostru / cai eshci pi tser, s-ayisascã numa a Ta...”?',
    options: [
      'Dacoromânii sunt descendenții populației romanizate nord-dunărene (Dacia), vorbind dialectul continuat preponderent pe teritoriul actual al României',
      'Versul „Tatã a nostru / cai eshci pi tser...” este un exemplu din dialectul aromân',
      'Dacoromânii provin exclusiv din peninsula Istria',
      'Versul aparține versiunii din 1593 a boierului Luca Stroci',
      'Versul este redactat în limba latină clasică',
    ],
    correctIndices: [0, 1],
    explanation:
      'Dialectul dacoromân continuă romanitatea nord-dunăreană pe teritoriul fostei Dacii, iar fragmentul „Tatã a nostru / cai eshci pi tser...” ilustrează dialectul aromân.',
  },
  {
    id: 67,
    question:
      'Ce apreciază Grigore Ureche despre influențele lexicale ale vecinilor asupra limbii române și pe cine combate Miron Costin în „De neamul moldovenilor”?',
    options: [
      'Grigore Ureche observă că graiul a primit și cuvinte de la vecini („cu ale lor cuvinte ni-i amestecat graiul”), fără a-și pierde caracterul roman',
      'Miron Costin combate basmele și legendele defăimătoare ale interpolatorilor (Simion Dascălul, Misail Călugărul)',
      'Grigore Ureche neagă existența oricărui cuvânt latin în limba moldovenilor',
      'Miron Costin afirmă că strămoșii românilor nu au venit prin descălecatul lui Traian',
      'Ambii autori susțin că ardelenii și muntenii vorbesc limbi complet diferite de moldoveni',
    ],
    correctIndices: [0, 1],
    explanation:
      'Grigore Ureche recunoaște amestecul cu cuvinte de la vecini păstrând baza latină, iar Miron Costin combate interpolările lui Simion Dascălul și Misail Călugărul.',
  },
  {
    id: 68,
    question:
      'Ce demonstrează Grigore Ureche prin exemplele lexicale „pâine (panis), carne (caro), găină (galina), muiere (mulier), femeie (familia), părinte (parens)”?',
    options: [
      'Originea latină („de la Râm”) a limbii române, deși graiul a primit și cuvinte de la vecini',
      'Că moldovenii și românii din Țara Ungurească, Ardeal și Maramureș au aceeași origine',
      'Că limba română provine din greaca veche',
      'Că toate cuvintele românești sunt de origine slavă',
      'Că nu există nicio asemănare între graiurile românești',
    ],
    correctIndices: [0, 1],
    explanation:
      'Grigore Ureche folosește aceste paralele lexicale latino-române pentru a demonstra originea romană a limbii și unitatea tuturor românilor.',
  },
  {
    id: 69,
    question:
      'Ce lucrări și idei le aparțin lui Dimitrie Cantemir și Ion Neculce în sec. XVIII?',
    options: [
      'Dimitrie Cantemir („Hronicul vechimei a romano-moldo-vlahilor”) fundamentează erudit romanitatea unitară și continuitatea tuturor românilor',
      'Ion Neculce („Letopisețul Țării Moldovei”, „O samă de cuvinte”) valorifică expresivitatea limbii române vii, populare',
      'Dimitrie Cantemir afirmă că moldovenii și muntenii nu vorbesc aceeași limbă',
      'Ion Neculce neagă continuitatea populației romanizate în Dacia',
      'Ambii cronicari contestă originea latină a cuvintelor românești de bază',
    ],
    correctIndices: [0, 1],
    explanation:
      'Dimitrie Cantemir demonstrează erudit unitatea „romano-moldo-vlahilor”, iar Ion Neculce ilustrează literar limba română vie și populară.',
  },
  {
    id: 70,
    question:
      'Ce curent cultural și științific ulterior au pregătit cronicarii secolelor XVII–XVIII prin argumentele lor despre latinitate și unitatea de neam și limbă?',
    options: [
      'Programul Școlii Ardelene și concluziile lingvisticii românești moderne',
      'Teoria sud-dunăreană a lui Franz Sulzer și Johan Engel',
      'Ipoteza dispariției complete a latinei la nordul Dunării',
      'Teoria originii exclusiv nord-dunărene fără dovezi științifice',
      'Separarea definitivă a dialectului istroromân',
    ],
    correctIndices: [0],
    explanation:
      'Cronicarii secolelor XVII–XVIII pregătesc programul Școlii Ardelene și concluziile lingvisticii românești moderne.',
  },
];
