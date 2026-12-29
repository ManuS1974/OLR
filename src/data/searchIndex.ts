import {
  SectionId,
  SUBSTRAT_WORDS,
  PANROMANICE_WORDS,
  LATINA_BAZA_WORDS,
  DOAR_ROMANA_WORDS,
  SLAVA_WORDS,
  DICTIONARY_ENTRIES,
} from './romanianHistoryData';

export interface SearchDocument {
  id: SectionId;
  anchorId?: string;
  title: string;
  body: string;
}

export const SEARCH_DOCUMENTS: SearchDocument[] = [
  {
    id: 'sec-teritoriu',
    title: 'Teritoriul de formare a poporului român și a limbii române',
    body: [
      'locul formării poporului este și cel al limbii vorbite de acesta.',
      'Teoria originii nord- și sud-dunărene: Dacia și Dobrogea; sudul Panoniei; Dardania; Moesia Inferioară și Moesia Superioară; teritoriile dacilor liberi; N. Iorga, A. D. Xenopol, Al. Rosetti; argumente credibile.',
      'Teoria originii nord-dunărene: exclusiv la nordul Dunării; D. Cantemir, Petru Maior, B. P. Hasdeu; fără dovezi științifice convingătoare.',
      'Teoria originii sud-dunărene: retragerea aureliană de la 271; Franz Sulzer, Carol Eder, Johan Engel; patria primitivă; migrație sec. IX sau XIII; contrazisă arheologic.',
    ].join(' '),
  },
  {
    id: 'sec-rosetti',
    title: 'Definiția genealogică a limbii române — Alexandru Rosetti',
    body: [
      'Alexandru Rosetti: Limba română este limba latină vorbită neîntrerupt în partea orientală a Imperiului Roman, cuprinzând teritoriile dunărene romanizate (Dacia, Panonia de Sud, Dardania, Moesia Superioară și Moesia Inferioară), din momentul pătrunderii limbii latine în aceste provincii și până în zilele noastre.',
      'latina populară vorbită, continuitatea poporului român și a limbii lui în spațiul istoric carpato-dunărean.',
      'Observație critică: pune semnul egalității între limba română și latină și ignoră substratul.',
    ].join(' '),
  },
  {
    id: 'sec-straturi',
    anchorId: 'substrat',
    title: 'Straturile limbii române: 1. Substratul (Limba dacilor)',
    body: [
      'idiom cod verbal substratul limbii dacilor traco-dac 90 de cuvinte moștenite 40 fondul principal al vocabularului.',
      ...SUBSTRAT_WORDS.casaOmOcupatii,
      ...SUBSTRAT_WORDS.fauna,
      ...SUBSTRAT_WORDS.natura,
      ...SUBSTRAT_WORDS.verbe,
      ...SUBSTRAT_WORDS.adjective,
      ...SUBSTRAT_WORDS.toponime,
      'consoana h vocala ă consoana ș numeral adițiune 11 unsprezece doisprezece multiplicare 20 30.',
      'Dioscoride Discoride Pseudo-Apuleius dyn urzică guolete ghindă aniarsexe iarbă săracă.',
      'Decebalus per Scorilo Grădiștea Muncelului inscripții monede greco-latine.',
      'comparația cu limba albaneză Grigore Brîncuș 1983 traco-dac traco-ilir 84–200 de cuvinte.',
    ].join(' '),
  },
  {
    id: 'sec-straturi',
    anchorId: 'strat',
    title: 'Straturile limbii române: 2. Stratul (Limba latină populară / vulgară)',
    body: [
      'latina vulgară populară vulgaris vulgus popor clasele mijlocii latina clasică.',
      'limbile neolatine romanice: română, portugheză, franceză, spaniolă castiliană, italiană, catalană, retoromană Elveția Dolomiți, sardă Sardinia, provensală occitană Monaco.',
      'retoromana cea mai asemănătoare franceza cea mai modificată româna italiana franceza sarda spaniola ~2000 cuvinte moștenite ~500 panromanice c. 100 doar de română.',
      ...PANROMANICE_WORDS,
      ...LATINA_BAZA_WORDS,
      ...DOAR_ROMANA_WORDS,
      'legile fonetice: a accentuat în poziție nazală urmat de n â î lana lână panem pâne pâine; t urmat de i ț invito invitio învăț tibi ție; d + i = dz = z dico dzicu zic dies dzi zi.',
    ].join(' '),
  },
  {
    id: 'sec-straturi',
    anchorId: 'adstrat',
    title: 'Straturile limbii române: 3. Adstratul (Limba slavă)',
    body: [
      'adstrat suprastrat primele influențe limba slavă bilingvism slavo-român cuvinte împrumutate nu moștenite fără legile fonetice.',
      ...SLAVA_WORDS,
    ].join(' '),
  },
  {
    id: 'sec-parasirea',
    title: '„Părăsirea” Daciei și continuitatea românilor',
    body: [
      '165 de ani de colonizare sistematică oficială 106–271 Aurelian retragerea aureliană Traian.',
      'invazia hunilor 376 așezări cimitire înhumare obicei roman sec. IV și VI ceramică roșie romană monede Valentinian peste 100 de așezări.',
      'Constantin cel Mare două poduri peste Dunăre Sucidava Celei Daphne Oltenița argument logic-istoric legiunile romane.',
    ].join(' '),
  },
  {
    id: 'sec-dialecte',
    title: 'Apariția limbii române. Româna comună și dialectele',
    body: [
      'sinteza lingvistică daco-latină contactul cu limba slavă sec. VI română comună primitivă protoromână străromână.',
      'stabilirea slavilor la S Dunării Peninsula Balcanică sec. X plecarea strămoșilor aromânilor.',
      '4 dialecte: dialectul dacoromân Dacia, dialectul aromân Moesia Grecia Macedonia Albania România, dialectul meglenoromân Macedonia Bulgaria, dialectul istroromân N-V Peninsulei Balcanice Istria Croația.',
      'structură lexico-gramaticală ramificații ale românei comune.',
      'Pater noster Oratio dominica Luca Stroci 1593 swincaskese Coresi 1561 Tatã a nostru Amirãrilja Să spunim noĭ că im Romînĭ mic cu marĭ tinirĭ bitǫrnĭ Veselea-te Mario cåre nåscut-åi.',
    ].join(' '),
  },
  {
    id: 'sec-cronicari',
    title: 'Opiniile cronicarilor despre limba română, unitatea de limbă și neam',
    body: [
      'cronicari moldoveni munteni sec. XVII XVIII Grigore Ureche Letopisețul Țării Moldovei Pentru limba noastră moldovenească De la Râm ne tragem și cu ale lor cuvinte ni-i amestecat graiul.',
      'pâine panis carne caro găină galina muiere mulier femeie familia părinte parens Rumânii Țara Ungurească Ardeal Maramureș.',
      'Miron Costin De neamul moldovenilor descălecatul lui Traian Dacia rumân romanus italiană.',
      'Stolnicul Constantin Cantacuzino Istoria Țării Rumânești continuitatea daco-romană toți dintr-un izvor au ieșit și cură Ardeal Moldova Țara Românească.',
      'Dimitrie Cantemir Hronicul vechimei a romano-moldo-vlahilor Ion Neculce O samă de cuvinte Școala Ardeleană unitatea de limbă și de neam.',
    ].join(' '),
  },
  {
    id: 'sec-alfabete',
    title: 'Sistemele latin și slavon (chirilic)',
    body: [
      'alfabetul latin alfabetul slavon chirilic glagolitic Chiril și Metodiu Primul Țarat Bulgar 23 de litere clasice diacritice ă â î ș ț.',
      'Scrisoarea lui Neacșu din Câmpulung 1521 Coresi 1561 Luca Stroci 1593 Școala Ardeleană alfabet de tranziție 1860 1862.',
      'Az Buche Vede Glagol Dobro Est Jivete Dzelo Zemle Ije Caco Liude Mislete Naș On Pocoi Rîți Slovo Tverdo Uc Fîrtă Her Omega Țî Cerv Gea Șa Ștea Ier mare ă Ier mic Iati ea Iu Ia Ius mic Ius mare În Ꙟ Csi Psi Fita Ijița.',
      'echivalențe citire latină clasică C citit k V citit u I citit i AE OE QU GU.',
    ].join(' '),
  },
  {
    id: 'sec-dictionar',
    title: 'Dicționar',
    body: DICTIONARY_ENTRIES.map((e) => `${e.term}: ${e.definition}`).join(' '),
  },
];
