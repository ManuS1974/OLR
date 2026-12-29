export type SectionId =
  | 'sec-teritoriu'
  | 'sec-rosetti'
  | 'sec-straturi'
  | 'sec-parasirea'
  | 'sec-dialecte'
  | 'sec-cronicari'
  | 'sec-alfabete'
  | 'sec-quiz'
  | 'sec-test-grila'
  | 'sec-dictionar'
  | 'sec-joaca';

export type CanvasMode = 'map' | 'strata' | 'timeline';

export interface NavItem {
  id: SectionId;
  shortLabel: string;
  fullTitle: string;
  canvasMode: CanvasMode;
  isUtility?: boolean;
}

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'sec-teritoriu',
    shortLabel: 'Teritoriul & Teoriile',
    fullTitle: 'Teritoriul de formare a poporului și limbii române',
    canvasMode: 'map',
  },
  {
    id: 'sec-rosetti',
    shortLabel: 'Definiția (Al. Rosetti)',
    fullTitle: 'Definiția genealogică — Alexandru Rosetti',
    canvasMode: 'timeline',
  },
  {
    id: 'sec-straturi',
    shortLabel: 'Straturile limbii române',
    fullTitle: 'Straturile lexicale (Substratul, Stratul și Adstratul)',
    canvasMode: 'strata',
  },
  {
    id: 'sec-parasirea',
    shortLabel: '„Părăsirea” Daciei',
    fullTitle: '„Părăsirea” Daciei și continuitatea românilor',
    canvasMode: 'timeline',
  },
  {
    id: 'sec-dialecte',
    shortLabel: 'Româna comună & Dialecte',
    fullTitle: 'Apariția idiomului comun și dialectele',
    canvasMode: 'timeline',
  },
  {
    id: 'sec-cronicari',
    shortLabel: 'Despre istoria limbii/poporului',
    fullTitle: 'Opiniile cronicarilor despre unitatea de limbă și neam',
    canvasMode: 'timeline',
  },
  {
    id: 'sec-alfabete',
    shortLabel: 'Alfabete',
    fullTitle: 'Sistemele latin și slavon (chirilic) — citire și echivalențe',
    canvasMode: 'timeline',
  },
  {
    id: 'sec-quiz',
    shortLabel: 'Autoverificare',
    fullTitle: 'Autoverificare rapidă',
    canvasMode: 'timeline',
    isUtility: true,
  },
  {
    id: 'sec-test-grila',
    shortLabel: 'Teste',
    fullTitle: 'Teste',
    canvasMode: 'timeline',
    isUtility: true,
  },
];

export const DICTIONAR_NAV_ITEM: NavItem = {
  id: 'sec-dictionar',
  shortLabel: 'Dicționar',
  fullTitle: 'Dicționar',
  canvasMode: 'timeline',
  isUtility: true,
};

export const JOACA_NAV_ITEM: NavItem = {
  id: 'sec-joaca',
  shortLabel: 'Joacă',
  fullTitle: 'Joacă',
  canvasMode: 'timeline',
  isUtility: true,
};

export interface QuizQuestion {
  id: number;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  relatedSection: SectionId;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question:
      '1. Care dintre teoriile despre teritoriul de formare a poporului român și a limbii române beneficiază de argumente credibile?',
    options: [
      'Teoria originii nord- și sud-dunărene',
      'Teoria originii exclusiv nord-dunărene',
      'Teoria originii exclusiv sud-dunărene',
    ],
    correctIndex: 0,
    explanation:
      'Susținută de N. Iorga, A. D. Xenopol și Al. Rosetti, teoria nord- și sud-dunăreană include Dacia, Dobrogea, sudul Panoniei, Dardania, Moesia Inferioară și Superioară, precum și teritoriile dacilor liberi.',
    relatedSection: 'sec-teritoriu',
  },
  {
    id: 2,
    question:
      '2. Ce rol a avut Dunărea în procesul de formare a poporului român și a limbii române?',
    options: [
      'A fost o frontieră etnică și lingvistică impenetrabilă între nord și sud',
      'Nu a fost o frontieră etnică, lingvistică, economică sau culturală, ci a favorizat mobilitatea și unitatea limbii',
      'A separat complet populația din Dacia de cea din Moesia până în secolul XVII',
    ],
    correctIndex: 1,
    explanation:
      'Dunărea a funcționat ca ax principal al romanizării, asigurând mobilitatea populației și caracterul unitar de ansamblu al limbii române.',
    relatedSection: 'sec-teritoriu',
  },
  {
    id: 3,
    question:
      '3. Cine sunt reprezentanții teoriei originii exclusiv nord-dunărene și ce susține teoria sud-dunăreană (Sulzer, Eder, Engel)?',
    options: [
      'Nord-dunăreană: D. Cantemir, P. Maior, B. P. Hasdeu; sud-dunăreană: migrație la nord abia în sec. IX sau XIII după părăsirea Daciei la 271',
      'Nord-dunăreană: Franz Sulzer și Johan Engel; sud-dunăreană: N. Iorga și Al. Rosetti',
      'Ambele teorii afirmă că Dacia a fost cucerită în secolul X',
    ],
    correctIndex: 0,
    explanation:
      'Teoria exclusiv nord-dunăreană a fost susținută de D. Cantemir, P. Maior și B. P. Hasdeu (fără dovezi științifice convingătoare), iar teoria sud-dunăreană (F. Sulzer, C. Eder, J. Engel) presupune o migrație târzie în sec. IX sau XIII.',
    relatedSection: 'sec-teritoriu',
  },
  {
    id: 4,
    question:
      '4. Ce aspecte esențiale subliniază definiția genealogică a limbii române formulată de Alexandru Rosetti?',
    options: [
      'Proveniența din latina clasică și formarea exclusiv în sudul Panoniei',
      'Proveniența din latina populară, formarea la nord și la sud de Dunăre și continuitatea neîntreruptă în spațiul carpato-dunărean',
      'Apariția limbii române abia după secolul XVI',
    ],
    correctIndex: 1,
    explanation:
      'Definiția lui Al. Rosetti subliniază originea din latina populară vorbită, cele cinci provincii dunărene romanizate și continuitatea neîntreruptă a poporului și a limbii.',
    relatedSection: 'sec-rosetti',
  },
  {
    id: 5,
    question:
      '5. Ce reproș critic i se aduce definiției genealogice formulate de Alexandru Rosetti?',
    options: [
      'Că nu menționează provinciile sud-dunărene',
      'Că pune semnul egalității între limba română și latină și ignoră substratul',
      'Că plasează formarea limbii în secolul XIII',
    ],
    correctIndex: 1,
    explanation:
      'Definiția pune semnul egalității între limba română și latină și ignoră substratul traco-dac, prea puțin studiat și delimitat științific la acel moment.',
    relatedSection: 'sec-rosetti',
  },
  {
    id: 6,
    question:
      '6. Câte cuvinte sigure provin din substratul traco-dac (și câte aparțin fondului principal), și ce trăsături structurale îi sunt atribuite?',
    options: [
      '90 de cuvinte certe (40 în fondul principal); sunetele h, ă, ș și numeralul prin adițiune și multiplicare',
      '500 de cuvinte certe; exclusiv legile fonetice a+n → â și d+i → z',
      '2000 de cuvinte certe, majoritatea verbe și conjuncții',
    ],
    correctIndex: 0,
    explanation:
      'Din limba dacilor sunt certe 90 de cuvinte (40 în fondul principal: baci, barză, brad, viezure, Dunăre etc.), alături de sunetele h, ă, ș și structura numeralului prin adițiune (11) și multiplicare (20, 30...).',
    relatedSection: 'sec-straturi',
  },
  {
    id: 7,
    question:
      '7. Cine a aplicat în 1983 metoda comparativă cu limba albaneză pentru identificarea substratului traco-dac?',
    options: ['A. D. Xenopol', 'Grigore Brîncuș', 'Alexandru Rosetti'],
    correctIndex: 1,
    explanation:
      'Lingvistul Grigore Brîncuș a aplicat în 1983 comparația dintre română (substrat traco-dac) și albaneză (substrat traco-ilir), identificând 84–200 de cuvinte posibile de substrat.',
    relatedSection: 'sec-straturi',
  },
  {
    id: 8,
    question:
      '8. Ce desemnează termenul „latina vulgară” și cu ce limbi neolatine se aseamănă cel mai mult limba română?',
    options: [
      'Latina clasică literară; româna se aseamănă cel mai mult cu spaniola',
      'Latina populară, comună/obișnuită („vulgus” = popor); româna se aseamănă în ordine cu italiana, franceza și sarda',
      'Un dialect slav; româna nu face parte din familia romanică',
    ],
    correctIndex: 1,
    explanation:
      '„Vulgaris” înseamnă „comun, obișnuit”, fără sens depreciativ. Româna se aseamănă cel mai mult, în ordine, cu italiana, franceza și sarda (cel mai puțin cu spaniola).',
    relatedSection: 'sec-straturi',
  },
  {
    id: 9,
    question:
      '9. Ce dovedesc legile fonetice succesive (a accentuat nazal → â/î; t + i → ț; d + i = dz = z) în cazul cuvintelor lână, pâine, învăț, zi?',
    options: [
      'Că aceste cuvinte au fost moștenite direct din latină, nu împrumutate',
      'Că sunt cuvinte împrumutate din slavă după secolul X',
      'Că provin din tratatele botanice ale lui Dioscoride',
    ],
    correctIndex: 0,
    explanation:
      'Legile fonetice intervenite succesiv (lana → lână, panem → pâine, invito → învăț, dies → dzi → zi) demonstrează că aceste cuvinte aparțin fondului moștenit din latină.',
    relatedSection: 'sec-straturi',
  },
  {
    id: 10,
    question:
      '10. Cuvintele de origine slavă (babă, boală, muncă, drag, Radu, Prahova) sunt:',
    options: [
      'Moștenite din latină',
      'Împrumutate prin bilingvismul slavo-român, nu moștenite',
      'Puse pe seama substratului dacic',
    ],
    correctIndex: 1,
    explanation:
      'Cuvintele slave din adstrat sunt împrumutate (prin bilingvism slavo-român), nu moștenite, motiv pentru care nu au suferit legile fonetice specifice fondului latin moștenit.',
    relatedSection: 'sec-straturi',
  },
  {
    id: 11,
    question:
      '11. Câți ani a durat colonizarea oficială a Daciei și ce a retras concret împăratul Aurelian în anul 271?',
    options: [
      '165 de ani (106–271); a retras armata și administrația romană la sudul Dunării',
      '50 de ani (106–156); a mutat întreaga populație dacică în Italia',
      '300 de ani (106–406); a distrus toate orașele și cimitirele romane',
    ],
    correctIndex: 0,
    explanation:
      'Colonizarea sistematică a durat 165 de ani (106–271), iar Aurelian a retras armata și administrația, populația autohtonă rămânând în provincie.',
    relatedSection: 'sec-parasirea',
  },
  {
    id: 12,
    question:
      '12. Ce dovezi arheologice din secolele IV–VI confirmă continuitatea populației romanizate în Dacia?',
    options: [
      'Absența completă a oricăror monede și așezări după anul 271',
      'Ceramică roșie romană, cimitire cu înhumare romană și monede post-271 (inclusiv din epoca lui Valentinian) în peste 100 de așezări',
      'Inscripții exclusive ale boierilor moldoveni din secolul IV',
    ],
    correctIndex: 1,
    explanation:
      'Viața a continuat inclusiv după invazia hunilor (376), fiind atestată în peste 100 de așezări prin ceramică roșie romană, cimitire cu înhumare romană și monede de după 271 (Valentinian).',
    relatedSection: 'sec-parasirea',
  },
  {
    id: 13,
    question:
      '13. Ce dovadă indirectă a continuității este atribuită împăratului Constantin cel Mare și ce arată argumentul logic-istoric?',
    options: [
      'Podurile de peste Dunăre de la Sucidava (Celei) și Daphne (Oltenița) și faptul că retragerea unei armate nu duce nicăieri la migrarea în masă a băștinașilor',
      'Construirea unei singure cetăți în Peninsula Istria',
      'Plecarea definitivă a legiunilor în Hispania',
    ],
    correctIndex: 0,
    explanation:
      'Podurile construite de Constantin cel Mare la Sucidava și Daphne nu ar fi avut rost dacă malul nordic era pustiu, iar istoric nicio populație autohtonă nu părăsește în masă teritoriul odată cu armata.',
    relatedSection: 'sec-parasirea',
  },
  {
    id: 14,
    question:
      '14. În ce secol era formată deja româna comună (protoromâna / străromâna) și când începe destrămarea unității ei?',
    options: [
      'Formată în sec. VI; destrămare aprox. în sec. X (odată cu stabilirea slavilor la S Dunării și plecarea strămoșilor aromânilor)',
      'Formată în sec. XIII; destrămare în sec. XVI',
      'Formată în sec. II; destrămare în anul 271',
    ],
    correctIndex: 0,
    explanation:
      'Româna comună era formată deja în sec. VI, iar unitatea primordială se destramă aproximativ în sec. X, dând naștere celor 4 dialecte ale limbii române.',
    relatedSection: 'sec-dialecte',
  },
  {
    id: 15,
    question:
      '15. Prin ce se remarcă versiunile vechi ale rugăciunii „Tatăl nostru” datorate lui Luca Stroci (1593) și diaconului Coresi (1561)?',
    options: [
      'Ambele sunt scrise în dialectul meglenoromân',
      'Luca Stroci (1593) este prima formă ajunsă până la noi în alfabet latin, iar Coresi (1561) este scrisă în alfabet chirilic (ambele în dacoromână)',
      'Coresi a tradus textul direct din albaneză în 1983',
    ],
    correctIndex: 1,
    explanation:
      'Versiunea lui Luca Stroci (1593) este cea mai veche formă păstrată în alfabet latin, iar versiunea lui Coresi (1561) a fost tipărită în alfabet chirilic.',
    relatedSection: 'sec-dialecte',
  },
  {
    id: 16,
    question:
      '16. De ce sunt considerate dacoromâna, aromâna, meglenoromâna și istroromâna dialecte ale aceleiași limbi române?',
    options: [
      'Pentru că se vorbesc exclusiv pe teritoriul României actuale',
      'Pentru că împart aceeași structură lexico-gramaticală, au aceleași inovații față de latină și sunt ramificații ale românei comune',
      'Pentru că au apărut independent în secolul XVIII',
    ],
    correctIndex: 1,
    explanation:
      'Toate cele 4 dialecte au aceeași structură lexico-gramaticală și aceleași trăsături noi față de latină, fiind ramificații ale românei comune.',
    relatedSection: 'sec-dialecte',
  },
  {
    id: 17,
    question:
      '17. Ce demonstrează Grigore Ureche („De la Râm ne tragem...”) și Miron Costin („De neamul moldovenilor”)?',
    options: [
      'Originea romană a limbii (ex. pâine/panis, carne/caro) și faptul că moldovenii, muntenii și ardelenii au același neam („rumân sau romanus”)',
      'Că graiurile din Moldova și Transilvania nu au nicio legătură istorică',
      'Că limba română nu conține niciun cuvânt moștenit din latină',
    ],
    correctIndex: 0,
    explanation:
      'Grigore Ureche aduce exemple lexicale latinești și subliniază unitatea tuturor românilor, iar Miron Costin combate basmele interpolatorilor invocând descălecatul lui Traian.',
    relatedSection: 'sec-cronicari',
  },
  {
    id: 18,
    question:
      '18. Ce idei formulează Stolnicul Constantin Cantacuzino și Dimitrie Cantemir despre limba și poporul român?',
    options: [
      'Că deosebirile locale de cuvinte anulează originea comună a românilor',
      'Că toți românii „dintr-un izvor au ieșit și cură” (Cantacuzino) și alcătuiesc un singur popor cu limbă latină („romano-moldo-vlahi”, Cantemir)',
      'Că unitatea limbii române a început abia după secolul XIX',
    ],
    correctIndex: 1,
    explanation:
      'Stolnicul Constantin Cantacuzino susține continuitatea și unitatea de izvor, Dimitrie Cantemir fundamentează erudit romanitatea unitară în „Hronicul vechimei a romano-moldo-vlahilor”, pregătind Școala Ardeleană.',
    relatedSection: 'sec-cronicari',
  },
];

function normalizeForAlphaSort(word: string): string {
  return word.replace(/^a\s+(se\s+)?/i, '').trim();
}

export function sortWordsAlphaRo(words: string[]): string[] {
  const unique = Array.from(
    new Set(words.filter((w) => w.trim().toLowerCase() !== 'etc.'))
  );
  return unique.sort((a, b) =>
    normalizeForAlphaSort(a).localeCompare(normalizeForAlphaSort(b), 'ro', {
      sensitivity: 'base',
    })
  );
}

export const SUBSTRAT_WORDS = {
  casaOmOcupatii: sortWordsAlphaRo([
    'abur',
    'argea',
    'baci',
    'bordei',
    'brânză',
    'brâu',
    'buză',
    'căciulă',
    'cătun',
    'ciomag',
    'droaie',
    'gard',
    'groapă',
    'grumaz',
    'gușă',
    'leagăn',
    'moș',
    'prunc',
    'strungă',
    'țară',
    'țarină',
    'urdă',
    'vatră',
    'zară',
    'zgardă',
  ]),
  fauna: sortWordsAlphaRo([
    'balaur',
    'barză',
    'căpușă',
    'cioară',
    'ghionoaie',
    'mânz',
    'năpârcă',
    'pupăză',
    'rață',
    'rânză',
    'șopârlă',
    'țap',
    'viezure',
  ]),
  natura: sortWordsAlphaRo([
    'baltă',
    'brad',
    'brusture',
    'bunget',
    'coacăză',
    'copac',
    'curpen',
    'gorun',
    'leurdă',
    'mal',
    'mazăre',
    'măgură',
    'mărar',
    'mugure',
    'pârâu',
    'spânz',
    'strugure',
  ]),
  verbe: sortWordsAlphaRo([
    'a ciupi',
    'a curma',
    'a scăpăra',
    'a scurma',
    'a se bucura',
    'a zgâria',
  ]),
  adjective: sortWordsAlphaRo([
    'bucur (sens originar: „frumos”)',
    'ciunt',
    'creț',
    'gata',
    'mare',
    'murg',
    'searbăd',
    'țapăn',
  ]),
  toponime: sortWordsAlphaRo([
    'Argeș',
    'Buzău',
    'Carpați',
    'Criș',
    'Dunăre',
    'Motru',
    'Mureș',
    'Olt',
    'Prut',
    'Siret',
    'Someș',
    'Timiș',
  ]),
};

export const PANROMANICE_WORDS = sortWordsAlphaRo([
  'alb',
  'alt',
  'an',
  'apă',
  'argint',
  'aspru',
  'a avea',
  'ăst',
  'bine',
  'bou',
  'cal',
  'cald',
  'câine',
  'câmp',
  'când',
  'care',
  'carne',
  'cămașă',
  'cer',
  'cerb',
  'cină',
  'a coace',
  'a coase',
  'corb',
  'a crede',
  'a culege',
  'cunună',
  'a da',
  'dinte',
  'doi',
  'domn',
  'a dormi',
  'eu',
  'a face',
  'făină',
  'a fi',
  'fier',
  'floare',
  'foc',
  'frunte',
  'gură',
  'iarnă',
  'ieri',
  'înger',
  'lac',
  'lapte',
  'lână',
  'lege',
  'limbă',
  'lună',
  'mai',
  'mână',
  'meu',
  'mie',
  'mort',
  'a muri',
  'must',
  'nas',
  'negru',
  'noapte',
  'noi',
  'nostru',
  'nou',
  'nu',
  'oaspete',
  'ochi',
  'om',
  'opt',
  'os',
  'păcat',
  'pâine',
  'păr',
  'piele',
  'plăcintă',
  'a plânge',
  'plin',
  'preț',
  'a roade',
  'sare',
  'săgeată',
  'sânge',
  'a sta',
  'stea',
  'a tăia',
  'timp',
  'trei',
  'unde',
  'unu',
  'ureche',
  'a vedea',
  'a veni',
  'verde',
  'vie',
  'vin',
  'zece',
  'zeu',
  'zi',
]);

export const LATINA_BAZA_WORDS = sortWordsAlphaRo([
  'a aduce',
  'a afla',
  'albastru',
  'a alerga',
  'a ara',
  'arbore',
  'a arde',
  'aripă',
  'a asculta',
  'aur',
  'a auzi',
  'barbă',
  'a bate',
  'bătrân',
  'braț',
  'cap',
  'carte',
  'cânepă',
  'ceapă',
  'ceară',
  'ceartă',
  'cireș',
  'codru',
  'culme',
  'cumnat',
  'cumnată',
  'duminică',
  'față',
  'femeie',
  'fiică',
  'fiu',
  'frate',
  'frunză',
  'ginere',
  'grâu',
  'iarbă',
  'inimă',
  'joi',
  'a juca',
  'a judeca',
  'lemn',
  'lumină',
  'lup',
  'marți',
  'măr',
  'miercuri',
  'mire',
  'munte',
  'nor',
  'nucă',
  'oțet',
  'pădure',
  'pământ',
  'părinte',
  'păstor',
  'piatră',
  'piept',
  'ploaie',
  'pom',
  'punte',
  'rădăcină',
  'râu',
  'a săruta',
  'a scrie',
  'seară',
  'socru',
  'soră',
  'a spăla',
  'spin',
  'toamnă',
  'umăr',
  'unghie',
  'urs',
  'vacă',
  'vale',
  'vară',
  'vânt',
  'vineri',
]);

export const DOAR_ROMANA_WORDS = sortWordsAlphaRo([
  'ajutor',
  'a alina',
  'a asuda',
  'cântec',
  'ceață',
  'creștin',
  'a cununa',
  'a cuteza',
  'a deschide',
  'a dori',
  'durere',
  'ferice',
  'a fremăta',
  'a ierta',
  'împărat',
  'întâi',
  'a înțelege',
  'județ (sens arhaic: „judecată”)',
  'a legăna',
  'a mărita',
  'mișel',
  'a mustra',
  'oaie',
  'ospăț',
  'a păsa',
  'a scăpa',
  'sânt (arhaic)',
  'a ura',
  'a uri',
  'vânăt',
  'a zbura',
]);

export const SLAVA_WORDS = sortWordsAlphaRo([
  'babă',
  'Bistrița',
  'bivol',
  'boală',
  'bob',
  'bogat',
  'Bogdan',
  'bolnav',
  'brazdă',
  'cârn',
  'ceată',
  'cinste',
  'ciocan',
  'a citi',
  'Cîrstea',
  'clește',
  'clopot',
  'coajă',
  'Comarnic',
  'corabie',
  'Cozia',
  'crai',
  'Dan',
  'a dărui',
  'Dâmbovița',
  'deal',
  'a dobândi',
  'drag',
  'duh',
  'dumbravă',
  'gâscă',
  'gât',
  'glas',
  'gleznă',
  'grădină',
  'a greși',
  'grijă',
  'horă',
  'a hrăni',
  'hrean',
  'Ialomița',
  'a isprăvi',
  'a iubi',
  'izvor',
  'jale',
  'lapoviță',
  'lebădă',
  'liniște',
  'lopată',
  'luncă',
  'milă',
  'muncă',
  'nădejde',
  'năvod',
  'Neagu',
  'neam',
  'nevastă',
  'nevoie',
  'nisip',
  'noroc',
  'obraz',
  'ogor',
  'ogradă',
  'a osteni',
  'ovăz',
  'pagubă',
  'peșteră',
  'plug',
  'poftă',
  'poiană',
  'poveste',
  'praf',
  'prag',
  'Prahova',
  'Predeal',
  'prieten',
  'primăvară',
  'prost',
  'Radu',
  'rai',
  'rană',
  'rând',
  'război',
  'rob',
  'rudă',
  'sărac',
  'schit',
  'scump',
  'sfat',
  'sfânt',
  'slab',
  'slavă',
  'smântână',
  'Stanciu',
  'stăpân',
  'strașnic',
  'Târgoviște',
  'a trăi',
  'a trebui',
  'trup',
  'ucenic',
  'uliță',
  'vesel',
  'veșnic',
  'vină',
  'Vlaicu',
  'a voi',
  'voievod',
  'vrednic',
  'vreme',
  'zăpadă',
  'zăvor',
  'a zâmbi',
  'Zlatna',
]);

export interface AlphabetCorrespondence {
  cyrillic: string;
  slavonicName: string;
  reading: string;
  latinEquivalent: string;
  notes?: string;
}

export const SLAVONIC_ALPHABET_EQUIVALENCES: AlphabetCorrespondence[] = [
  { cyrillic: 'А а', slavonicName: 'Az', reading: '[a]', latinEquivalent: 'A a', notes: 'vocală deschisă' },
  { cyrillic: 'Б б', slavonicName: 'Buche', reading: '[b]', latinEquivalent: 'B b', notes: 'consoană oclusivă' },
  { cyrillic: 'В в', slavonicName: 'Vede', reading: '[v]', latinEquivalent: 'V v', notes: 'în textele vechi grafiat uneori u/v' },
  { cyrillic: 'Г г', slavonicName: 'Glagol', reading: '[g]', latinEquivalent: 'G g / Gh', notes: 'g dur; înainte de e, i → gh' },
  { cyrillic: 'Д д', slavonicName: 'Dobro', reading: '[d]', latinEquivalent: 'D d' },
  { cyrillic: 'Є є / Е е', slavonicName: 'Est', reading: '[e] / [ie]', latinEquivalent: 'E e', notes: 'la inițială de silabă se citea frecvent [ie]' },
  { cyrillic: 'Ж ж', slavonicName: 'Jivete', reading: '[j]', latinEquivalent: 'J j', notes: 'ex.: жꙋдец = județ' },
  { cyrillic: 'Ѕ ѕ', slavonicName: 'Dzelo', reading: '[dz]', latinEquivalent: 'Z z (arhaic dz)', notes: 'păstrat în graiuri vechi / aromână (ex.: ѕи = dzi/zi)' },
  { cyrillic: 'З з', slavonicName: 'Zemle', reading: '[z]', latinEquivalent: 'Z z' },
  { cyrillic: 'И и', slavonicName: 'Ije', reading: '[i]', latinEquivalent: 'I i' },
  { cyrillic: 'І і / Ї ї', slavonicName: 'I (deciat / zece)', reading: '[i]', latinEquivalent: 'I i', notes: 'folosit mai ales înainte de vocale' },
  { cyrillic: 'К к', slavonicName: 'Caco', reading: '[k]', latinEquivalent: 'C c / Ch', notes: 'c velar; înainte de e, i → ch' },
  { cyrillic: 'Л л', slavonicName: 'Liude', reading: '[l]', latinEquivalent: 'L l' },
  { cyrillic: 'М м', slavonicName: 'Mislete', reading: '[m]', latinEquivalent: 'M m' },
  { cyrillic: 'Н н', slavonicName: 'Naș', reading: '[n]', latinEquivalent: 'N n' },
  { cyrillic: 'О о / Ѻ ѻ', slavonicName: 'On', reading: '[o]', latinEquivalent: 'O o' },
  { cyrillic: 'П п', slavonicName: 'Pocoi', reading: '[p]', latinEquivalent: 'P p' },
  { cyrillic: 'Р р', slavonicName: 'Rîți', reading: '[r]', latinEquivalent: 'R r' },
  { cyrillic: 'С с', slavonicName: 'Slovo', reading: '[s]', latinEquivalent: 'S s', notes: 'atenție: nu se citește „c”!' },
  { cyrillic: 'Т т', slavonicName: 'Tverdo', reading: '[t]', latinEquivalent: 'T t' },
  { cyrillic: 'Оу оу / Ꙋ ꙋ', slavonicName: 'Uc', reading: '[u]', latinEquivalent: 'U u', notes: 'ligatura ꙋ redă vocala u' },
  { cyrillic: 'Ф ф', slavonicName: 'Fîrtă', reading: '[f]', latinEquivalent: 'F f' },
  { cyrillic: 'Х х', slavonicName: 'Her', reading: '[h]', latinEquivalent: 'H h', notes: 'atenție: nu se citește „x”!' },
  { cyrillic: 'Ѡ ѡ', slavonicName: 'Omega / Ot', reading: '[o]', latinEquivalent: 'O o', notes: 'preluată din greacă (exclamative, împrumuturi)' },
  { cyrillic: 'Ц ц', slavonicName: 'Țî', reading: '[ț]', latinEquivalent: 'Ț ț', notes: 'în ortografii vechi latine: cz / c' },
  { cyrillic: 'Ч ч', slavonicName: 'Cerv', reading: '[č]', latinEquivalent: 'C (ce / ci)', notes: 'africata palato-alveolară „ce/ci”' },
  { cyrillic: 'Џ џ', slavonicName: 'Gea', reading: '[ǧ]', latinEquivalent: 'G (ge / gi)', notes: 'literă specifică textelor românești (împrumut sârbesc)' },
  { cyrillic: 'Ш ш', slavonicName: 'Șa', reading: '[ș]', latinEquivalent: 'Ș ș', notes: 'în textul lui Luca Stroci (1593) era redat prin „ss”' },
  { cyrillic: 'Щ щ', slavonicName: 'Ștea', reading: '[șt]', latinEquivalent: 'Șt', notes: 'redă grupul consonantic „șt” (ex.: єщй = ești)' },
  { cyrillic: 'Ъ ъ', slavonicName: 'Ier mare (tare)', reading: '[ă] / mut final', latinEquivalent: 'Ă ă', notes: 'în română notează vocala „ă”; la final de cuvânt slav era adesea mut' },
  { cyrillic: 'Ь ь', slavonicName: 'Ier mic (moale)', reading: '[i] șoptit / palatalizare', latinEquivalent: '-i final / mut', notes: 'înmoaie consoana precedentă (ex.: ceri / lupi)' },
  { cyrillic: 'Ѣ ѣ', slavonicName: 'Iati', reading: '[ea] / [e]', latinEquivalent: 'Ea / E', notes: 'în română notează diftongul „ea” (ex.: лѣџѣ = legea)' },
  { cyrillic: 'Ю ю', slavonicName: 'Iu', reading: '[iu]', latinEquivalent: 'Iu' },
  { cyrillic: 'Я я / Ꙗ ꙗ', slavonicName: 'Ia / A iotat', reading: '[ia]', latinEquivalent: 'Ia / Ea' },
  { cyrillic: 'Ѧ ѧ', slavonicName: 'Ius mic', reading: '[ia] / [ea] / [e]', latinEquivalent: 'Ia / Ea', notes: 'inițial nazală în slavonă; în română notează „ia/ea”' },
  { cyrillic: 'Ѫ ѫ / Ꙟ ꙟ', slavonicName: 'Ius mare / În', reading: '[î] / [în]', latinEquivalent: 'Î î / Â â / În', notes: 'semnul Ꙟ (în) este creație pur românească (ex.: ꙟпъръцїѧ)' },
  { cyrillic: 'Ѯ ѯ', slavonicName: 'Csi', reading: '[ks]', latinEquivalent: 'X x (cs)', notes: 'folosit în neologisme/nume grecești (ex.: Алеѯандрꙋ)' },
  { cyrillic: 'Ѱ ѱ', slavonicName: 'Psi', reading: '[ps]', latinEquivalent: 'Ps', notes: 'ex.: ѱалм = psalm' },
  { cyrillic: 'Ѳ ѳ', slavonicName: 'Fita / Tita', reading: '[t] / [f]', latinEquivalent: 'T t / Th', notes: 'din grecescul θ (ex.: Маѳей = Matei)' },
  { cyrillic: 'Ѵ ѵ', slavonicName: 'Ijița', reading: '[i] / [v]', latinEquivalent: 'I / V / Y', notes: 'din grecescul υ (ex.: Єѵангелїє = Evanghelie)' },
];

export interface LatinReadingNote {
  grapheme: string;
  classicalReading: string;
  romanianEvolution: string;
  example: string;
}

export const LATIN_READING_NOTES: LatinReadingNote[] = [
  {
    grapheme: 'C c',
    classicalReading: 'Se citea întotdeauna [k], inclusiv înainte de e și i',
    romanianEvolution: 'În latina târzie și română: c + e/i devine [č] (ce, ci)',
    example: 'lat. caelum [kailum] → rom. cer',
  },
  {
    grapheme: 'G g',
    classicalReading: 'Se citea întotdeauna [g] dur (ca în gară)',
    romanianEvolution: 'g + e/i devine [ǧ] (ge, gi) în limbile romanice',
    example: 'lat. legem [legem] → rom. lege',
  },
  {
    grapheme: 'V v / U u',
    classicalReading: 'Inițial un singur semn (V majusculă / u minusculă) pentru [u] și [w]',
    romanianEvolution: 'Diferențiate în U (vocală) și V (consoană) în Renaștere',
    example: 'SENATVS = Senatus · vinum → vin',
  },
  {
    grapheme: 'I i / J j',
    classicalReading: 'Semnul I reda atât vocala [i], cât și semivocala [j]/[i̯]',
    romanianEvolution: 'J s-a desprins din I; în română j notează [ʒ] (joc)',
    example: 'lat. iocus [i̯okus] → rom. joc',
  },
  {
    grapheme: 'AE / OE',
    classicalReading: 'Diftongi citiți [ai], [oi] în latina clasică, apoi [e] în latina populară',
    romanianEvolution: 'Trec în [e] (sau diftong [ie]) în română',
    example: 'caelum → cer · poena → (în) pănă / pedeapsă',
  },
  {
    grapheme: 'QU / GU',
    classicalReading: 'Labializate [kw], [gw]',
    romanianEvolution: 'În română devin adesea p / b înainte de a/ă sau c/g',
    example: 'aqua → apă · lingua → limbă · quid → ce',
  },
  {
    grapheme: 'Diacriticele românești',
    classicalReading: 'Nu existau în alfabetul latin clasic (23 de litere fără diacritice)',
    romanianEvolution: 'Adoptate treptat (sec. XIX–XX) pentru sunetele specifice: ă, â, î, ș, ț',
    example: 'pământ, țară, școală, înțelegere',
  },
];

export interface DictionaryEntry {
  term: string;
  definition: string;
  targetSection: SectionId;
  subAnchor?: string;
  matchText: string;
}

const RAW_DICTIONARY_ENTRIES: DictionaryEntry[] = [
  { term: 'adițiune', definition: 'procedeu de formare a numeralelor compuse prin adăugarea unităților la zece (ex.: unsprezece, doisprezece), atribuit substratului.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'adițiune' },
  { term: 'adstrat', definition: 'totalitatea influențelor lingvistice exercitate asupra unei limbi deja constituite, prin contact și bilingvism (în cazul românei, mai întâi influența slavă).', targetSection: 'sec-straturi', subAnchor: 'adstrat', matchText: 'Adstratul' },
  { term: 'africată', definition: 'consoană articulată prin combinarea unei ocluzii cu o fricațiune (ex.: sunetele [ț], [č] din „ce/ci” și [ǧ] din „ge/gi”).', targetSection: 'sec-alfabete', matchText: 'africata' },
  { term: 'alfabet de tranziție', definition: 'sistem grafic intermediar folosit în secolul al XIX-lea, care îmbina treptat litere chirilice cu litere latine înainte de adoptarea oficială a alfabetului latin.', targetSection: 'sec-alfabete', matchText: 'tranziție' },
  { term: 'aniarsexe', definition: 'termen dacic pentru o plantă medicinală („iarbă săracă”), păstrat în tratatele antice de botanică.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'aniarsexe' },
  { term: 'argea', definition: 'încăpere subterană sau construcție rudimentară cu acoperișul lipit de pământ, folosită odinioară și pentru țesut; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'argea' },
  { term: 'arhaism', definition: 'cuvânt, formă gramaticală sau sens ieșit din uzul curent al limbii (ex.: „ferice”, „județ” cu sensul de judecată).', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'arhaice' },
  { term: 'arheologie', definition: 'știință istorică ce studiază trecutul oamenilor pe baza urmelor materiale descoperite în pământ (ceramică, monede, cimitire, așezări).', targetSection: 'sec-parasirea', matchText: 'arheologic' },
  { term: 'a asuda', definition: 'a transpira; verb moștenit din latină numai în limba română, astăzi simțit adesea ca regional sau arhaic.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'asuda' },
  { term: 'autohton', definition: 'băștinaș, originar chiar din teritoriul pe care îl locuiește.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'autohton' },
  { term: 'baci', definition: 'ciobanul mai mare care conduce stâna și pregătește brânza; cuvânt moștenit din substratul traco-dac.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'baci' },
  { term: 'bilingvism', definition: 'situație în care o comunitate vorbește concomitent două limbi aflate în contact prelungit (ex.: bilingvismul slavo-român).', targetSection: 'sec-straturi', subAnchor: 'adstrat', matchText: 'bilingvism' },
  { term: 'bordei', definition: 'locuință țărănească săpată parțial în pământ și acoperită cu pământ, paie sau stuf.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'bordei' },
  { term: 'botanică', definition: 'ramură a biologiei care studiază plantele; termenii dacici de plante provin din vechi tratate botanice și medicale.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'botanică' },
  { term: 'brusture', definition: 'plantă erbacee înaltă, cu frunze foarte mari și fructe cu ghimpi; cuvânt din substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'brusture' },
  { term: 'bunget', definition: 'pădure deasă, întunecoasă și greu de străbătut; cuvânt din substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'bunget' },
  { term: 'cancelarie', definition: 'birou domnesc sau instituție administrativă în care se redactau actele oficiale ale statului.', targetSection: 'sec-alfabete', matchText: 'cancelarie' },
  { term: 'castiliană', definition: 'varianta istorică și literară a limbii spaniole, vorbită inițial în regiunea Castilia.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'castiliană' },
  { term: 'cătun', definition: 'așezare rurală foarte mică, cu câteva gospodării, dependentă de un sat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'cătun' },
  { term: 'chirilic', definition: 'alfabet creat în spațiul slav pe baza majusculelor grecești și folosit în cultura română până la mijlocul secolului al XIX-lea.', targetSection: 'sec-dialecte', matchText: 'chirilic' },
  { term: 'ciunt', definition: 'lipsit de o parte a unui membru sau cu un fragment tăiat/rupt; adjectiv de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'ciunt' },
  { term: 'cronicar', definition: 'cărturar din secolele XVII–XVIII care a consemnat în scris evenimentele istorice ale vremii sale în letopisețe.', targetSection: 'sec-cronicari', matchText: 'cronicar' },
  { term: 'curpen', definition: 'tulpină lungă, subțire și flexibilă a unor plante agățătoare (precum vița-de-vie sau vița sălbatică).', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'curpen' },
  { term: 'a curma', definition: 'a întrerupe brusc, a pune capăt unui lucru; verb atribuit substratului.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'curma' },
  { term: 'daco-roman', definition: 'rezultat din sinteza etnică, culturală și lingvistică dintre populația autohtonă dacică și coloniștii romani.', targetSection: 'sec-teritoriu', matchText: 'daco-roman' },
  { term: 'depreciativ', definition: 'care exprimă dispreț, o apreciere nefavorabilă sau peiorativă.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'depreciativ' },
  { term: 'descălecat', definition: 'întemeiere legendară sau istorică a unei țări ori venirea coloniștilor pe un teritoriu (ex.: „descălecatul lui Traian”).', targetSection: 'sec-cronicari', matchText: 'descălecat' },
  { term: 'diacon', definition: 'slujitor bisericesc de rang inferior preotului (ex.: diaconul Coresi, tipograf al primelor cărți românești).', targetSection: 'sec-dialecte', matchText: 'diacon' },
  { term: 'diacritic', definition: 'semn grafic adăugat unei litere pentru a indica o anumită pronunție (în română: ă, â, î, ș, ț).', targetSection: 'sec-alfabete', matchText: 'diacritic' },
  { term: 'dialect', definition: 'ramificație teritorială a aceleiași limbi, cu trăsături fonetice și lexicale proprii, dar cu aceeași structură gramaticală de bază.', targetSection: 'sec-dialecte', matchText: 'dialect' },
  { term: 'diftong', definition: 'grup de două sunete (o vocală și o semivocală) pronunțate într-o singură silabă (ex.: „ea”, „ie”, „iu”).', targetSection: 'sec-alfabete', matchText: 'diftong' },
  { term: 'dyn', definition: 'cuvânt dacic păstrat în tratatele antice, cu sensul de „urzică”.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'dyn' },
  { term: 'epigrafie', definition: 'disciplină istorică ce descifrează și studiază inscripțiile săpate în piatră, metal sau ceramică.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'inscripții' },
  { term: 'etnogeneză', definition: 'proces istoric îndelungat de formare a unui popor și a limbii sale.', targetSection: 'sec-teritoriu', matchText: 'etnogenez' },
  { term: 'etnografic', definition: 'referitor la obiceiurile, portul, tradițiile și modul de viață al unui popor.', targetSection: 'sec-cronicari', matchText: 'etnografic' },
  { term: 'filolog', definition: 'specialist care studiază istoria limbii, a textelor vechi și a literaturii.', targetSection: 'sec-teritoriu', matchText: 'filolog' },
  { term: 'fonetic', definition: 'care privește sunetele vorbirii și regulile de transformare a acestora de-a lungul timpului.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'fonetic' },
  { term: 'genealogic', definition: 'care arată originea, înrudirea și evoluția istorică (ex.: definiția genealogică a limbii române).', targetSection: 'sec-rosetti', matchText: 'genealogic' },
  { term: 'glagolitic', definition: 'cel mai vechi alfabet slav, creat în secolul al IX-lea de frații Chiril și Metodiu.', targetSection: 'sec-alfabete', matchText: 'glagolitic' },
  { term: 'gorun', definition: 'specie de stejar care crește în regiunile de deal și munte; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'gorun' },
  { term: 'grafie', definition: 'modul de scriere sau sistemul de litere folosit pentru a reda sunetele unei limbi.', targetSection: 'sec-alfabete', matchText: 'grafie' },
  { term: 'grumaz', definition: 'ceafa sau partea din față a gâtului (la om și la animale); cuvânt din substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'grumaz' },
  { term: 'guolete', definition: 'cuvânt dacic atestat în sursele antice, desemnând ghinda.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'guolete' },
  { term: 'idiom', definition: 'cod verbal folosit de o comunitate (termen neutru care desemnează o limbă sau un dialect).', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'idiom' },
  { term: 'interpolator', definition: 'copist sau cărturar care introduce adăugiri proprii în textul scris de alt autor.', targetSection: 'sec-cronicari', matchText: 'interpolator' },
  { term: 'înhumare', definition: 'înmormântare a trupului în pământ (rit funerar cercetat arheologic pentru datarea așezărilor).', targetSection: 'sec-parasirea', matchText: 'înhumate' },
  { term: 'județ (sens arhaic)', definition: 'în limba veche, termenul însemna „judecată” sau „instanță de judecată”, nu unitate administrativă.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'județ' },
  { term: 'latina vulgară', definition: 'latina populară, vorbită în viața de zi cu zi de cetățenii obișnuiți ai Imperiului Roman (fără sens peiorativ).', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'Latina vulgară' },
  { term: 'letopiseț', definition: 'scriere istorică veche (cronică) în care faptele sunt așezate cronologic, pe ani.', targetSection: 'sec-cronicari', matchText: 'Letopisețul' },
  { term: 'leurdă', definition: 'plantă erbacee de pădure, cu gust și miros de usturoi; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'leurdă' },
  { term: 'lexic', definition: 'totalitatea cuvintelor care alcătuiesc vocabularul unei limbi.', targetSection: 'sec-dialecte', matchText: 'lexico-gramaticală' },
  { term: 'ligatură', definition: 'semn grafic obținut prin îmbinarea a două litere alăturate (ex.: chirilicul ꙋ).', targetSection: 'sec-alfabete', matchText: 'ligatura' },
  { term: 'limitrof', definition: 'situat în imediata vecinătate, la marginea sau la granița unui teritoriu.', targetSection: 'sec-teritoriu', matchText: 'limitrofe' },
  { term: 'lingvist', definition: 'specialist în știința limbii (lingvistică).', targetSection: 'sec-teritoriu', matchText: 'lingvistic' },
  { term: 'măgură', definition: 'deal sau înălțime izolată, de obicei împădurită; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'măgură' },
  { term: 'mărturie', definition: 'dovadă documentară, scrisă sau materială care confirmă un fapt istoric.', targetSection: 'sec-parasirea', matchText: 'mărturii' },
  { term: 'meglenoromân', definition: 'dialect al limbii române vorbit de o comunitate restrânsă din sudul Dunării (Macedonia și Bulgaria).', targetSection: 'sec-dialecte', matchText: 'meglenoromân' },
  { term: 'multiplicare', definition: 'procedeu de formare a numeralelor zecilor prin înmulțire (ex.: „douăzeci” = două × zece).', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'multiplicare' },
  { term: 'murg', definition: 'despre cai: de culoare brun-roșcată cu coama și coada negre; adjectiv de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'murg' },
  { term: 'năpaste', definition: 'nenorocire, necaz mare sau ispită (formă veche întâlnită în textul lui Coresi).', targetSection: 'sec-dialecte', matchText: 'năpaste' },
  { term: 'nazal', definition: 'sunet rostit cu rezonanță în cavitatea nazală (ex.: consoanele „m”, „n”, sau vocale în poziție nazală).', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'nazal' },
  { term: 'neolatin', definition: 'format din limba latină populară; sinonim cu „romanic”.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'neolatin' },
  { term: 'occitană', definition: 'limbă romanică (numită și provensală) vorbită istoric în sudul Franței și în regiuni învecinate.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'occitană' },
  { term: 'oclusivă', definition: 'consoană produsă prin blocarea completă și eliberarea bruscă a aerului (ex.: [b], [p], [d], [t], [g], [k]).', targetSection: 'sec-alfabete', matchText: 'oclusivă' },
  { term: 'onomastică', definition: 'ramură a lingvisticii care studiază numele proprii de persoane și de locuri.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'onomastică' },
  { term: 'palatalizare', definition: 'înmuiere a unei consoane prin ridicarea limbii spre cerul gurii (palat).', targetSection: 'sec-alfabete', matchText: 'palatalizare' },
  { term: 'panromanic', definition: 'cuvânt moștenit din latină care se regăsește, sub forme diferite, în toate limbile romanice.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'panromanice' },
  { term: 'protoromână', definition: 'prima fază unitară a limbii române (numită și română comună sau străromână), constituită înainte de destrămarea dialectală.', targetSection: 'sec-dialecte', matchText: 'PROTOROMÂNĂ' },
  { term: 'retoromană', definition: 'limbă romanică vorbită în zone alpine din Elveția și nordul Italiei (Dolomiți), foarte apropiată de latină.', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'retoromană' },
  { term: 'romanitate', definition: 'originea romană și apartenența istorică, culturală și lingvistică la lumea latină.', targetSection: 'sec-cronicari', matchText: 'romanitate' },
  { term: 'romanizare', definition: 'proces istoric prin care populațiile autohtone din provinciile Imperiului Roman au adoptat limba latină și civilizația romană.', targetSection: 'sec-teritoriu', matchText: 'romanizare' },
  { term: 'sardă', definition: 'cea mai conservatoare limbă romanică, vorbită în insula Sardinia (Italia).', targetSection: 'sec-straturi', subAnchor: 'strat', matchText: 'sardă' },
  { term: 'a scăpăra', definition: 'a scoate scântei lovind amnarul de cremene ori a fulgera scurt; verb din substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'scăpăra' },
  { term: 'a scurma', definition: 'a scobi sau a răscoli pământul; verb de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'scurma' },
  { term: 'searbăd', definition: 'fără gust, fad, lipsit de savoare sau de expresivitate; adjectiv de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'searbăd' },
  { term: 'slavon', definition: 'varianta veche, bisericească și de cancelarie a limbii slave, folosită în Evul Mediu la români.', targetSection: 'sec-alfabete', matchText: 'slavon' },
  { term: 'spânz', definition: 'plantă erbacee toxică de pădure, folosită și în medicina veche; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'spânz' },
  { term: 'stolnic', definition: 'dregător domnesc însărcinat cu îngrijirea mesei domnești (ex.: Stolnicul Constantin Cantacuzino).', targetSection: 'sec-cronicari', matchText: 'Stolnicul' },
  { term: 'strungă', definition: 'trecătoare îngustă între munți sau deschidere în gardul stânii pe unde trec oile la muls.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'strungă' },
  { term: 'substrat', definition: 'limba populației autohtone peste care s-a suprapus limba cuceritorilor (pentru română, limba traco-dacilor).', targetSection: 'sec-rosetti', matchText: 'substrat' },
  { term: 'suprastrat', definition: 'sinonim utilizat uneori pentru adstrat: influențele ulterioare exercitate asupra unei limbi de populații venite mai târziu.', targetSection: 'sec-straturi', subAnchor: 'adstrat', matchText: 'Suprastratul' },
  { term: 'toponim', definition: 'nume propriu al unui loc, al unei ape, al unui munte sau al unei așezări.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'Toponime' },
  { term: 'traco-dac', definition: 'referitor la substratul etnic și lingvistic al ramurii nordice a tracilor, din care descind dacii.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'traco-dac' },
  { term: 'traco-ilir', definition: 'substrat balcanic antic înrudit cu traco-daca, aflat la baza limbii albaneze.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'traco-ilir' },
  { term: 'uncială', definition: 'tip de scriere medievală cu litere mari, rotunjite, care a stat la baza alfabetului chirilic.', targetSection: 'sec-alfabete', matchText: 'uncial' },
  { term: 'urdă', definition: 'brânză moale și dulceagă obținută din fierberea zerului; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'urdă' },
  { term: 'vatră', definition: 'locul amenajat pentru foc în casă sau în gospodărie; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'vatră' },
  { term: 'viezure', definition: 'bursuc (mamifer sălbatic omnivor); cuvânt moștenit din substratul traco-dac.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'viezure' },
  { term: 'voievod', definition: 'conducător militar și politic medieval al unei formațiuni statale românești; cuvânt de origine slavă.', targetSection: 'sec-straturi', subAnchor: 'adstrat', matchText: 'voievod' },
  { term: 'vrednic', definition: 'harnic, capabil, demn de laudă; cuvânt de origine slavă.', targetSection: 'sec-straturi', subAnchor: 'adstrat', matchText: 'vrednic' },
  { term: 'zară', definition: 'lichidul rămas după baterea smântânii pentru a obține untul; cuvânt de substrat.', targetSection: 'sec-straturi', subAnchor: 'substrat', matchText: 'zară' },
];

export const DICTIONARY_ENTRIES: DictionaryEntry[] = [...RAW_DICTIONARY_ENTRIES].sort(
  (a, b) =>
    a.term.replace(/^a\s+/i, '').localeCompare(
      b.term.replace(/^a\s+/i, ''),
      'ro',
      { sensitivity: 'base' }
    )
);
