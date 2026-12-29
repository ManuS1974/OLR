import React from 'react';
import {
  SUBSTRAT_WORDS,
  PANROMANICE_WORDS,
  LATINA_BAZA_WORDS,
  DOAR_ROMANA_WORDS,
  SLAVA_WORDS,
  SLAVONIC_ALPHABET_EQUIVALENCES,
  LATIN_READING_NOTES,
  DICTIONARY_ENTRIES,
  DictionaryEntry,
  sortWordsAlphaRo,
  SectionId,
} from '../data/romanianHistoryData';

interface WordIndexProps {
  words: string[];
  highlightTerm?: string;
  suffixNote?: string;
}

const WordIndex: React.FC<WordIndexProps> = ({
  words,
  highlightTerm,
  suffixNote,
}) => {
  const q = highlightTerm?.trim().toLowerCase() || '';
  const sortedWords = React.useMemo(() => sortWordsAlphaRo(words), [words]);

  return (
    <div className="flex flex-wrap gap-1.5 my-2.5">
      {sortedWords.map((word, idx) => {
        const isMatch = q.length >= 2 && word.toLowerCase().includes(q);
        return (
          <span
            key={`${word}-${idx}`}
            className={`word-chip inline-block px-2 py-0.5 font-sans text-[15px] rounded-md border transition-colors ${
              isMatch
                ? 'bg-[#FFF3CD] dark:bg-[#4B3914] border-[#B07D2B] dark:border-[#D6A85A] text-stone-900 dark:text-[#F5F1EA] font-semibold'
                : 'bg-[#FBF9F5] dark:bg-[#24201D] border-stone-200 dark:border-[#38322D] text-stone-800 dark:text-[#E5DFD5] italic'
            }`}
          >
            {word}
          </span>
        );
      })}
      {suffixNote && (
        <span className="word-chip inline-block px-2 py-0.5 font-sans text-[15px] rounded-md border border-[#D7B983] dark:border-[#6A5127] bg-[#FBF3E2] dark:bg-[#2B2317] text-[#6B470C] dark:text-[#ECC781] font-semibold">
          {suffixNote}
        </span>
      )}
    </div>
  );
};

interface HighlightTextProps {
  text: string;
  query?: string;
}

export const HighlightText: React.FC<HighlightTextProps> = ({ text, query }) => {
  const q = query?.trim() || '';
  if (q.length < 2) return <>{text}</>;
  const escaped = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const parts = text.split(new RegExp(`(${escaped})`, 'gi'));
  return (
    <>
      {parts.map((part, i) =>
        part.toLowerCase() === q.toLowerCase() ? (
          <mark key={i} className="bg-[#FFE082] dark:bg-[#B07D2B] text-stone-950 dark:text-[#FFFAF2] px-0.5 rounded-xs">
            {part}
          </mark>
        ) : (
          <React.Fragment key={i}>{part}</React.Fragment>
        )
      )}
    </>
  );
};

interface SectionProps {
  highlightTerm?: string;
  diagram?: React.ReactNode;
  searchBar?: React.ReactNode;
  onNavigateToEntry?: (entry: DictionaryEntry) => void;
}

export const SectionTeritoriu: React.FC<SectionProps> = ({
  highlightTerm,
  diagram,
  searchBar,
}) => (
  <article
    id="sec-teritoriu"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Teritoriul de formare a poporului și limbii române
      </h2>
      {searchBar}
    </div>

    {diagram}

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Este problema cea mai grea din istoria limbii noastre (disputată de către
      specialiști), discuția rămânând încă deschisă. În mod evident,{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA] font-semibold">
        locul formării poporului este și cel al limbii vorbite de acesta
      </strong>
      . Astfel, există trei mari teorii despre locul formării:
    </p>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-6">
      <div className="box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741]">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#195E33] dark:text-[#6EE79E] mb-2">
          ✓ Argumente credibile
        </div>
        <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-3">
          1. Teoria originii nord- și sud-dunărene
        </h3>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Constituirea poporului român a avut loc pe un întins teritoriu
          romanizat, care înglobează provincii situate la N și S de Dunăre:{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">
            Dacia și Dobrogea; sudul Panoniei; Dardania; Moesia Inferioară și
            Moesia Superioară
          </strong>
          .
        </p>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64] mt-3">
          Așadar, fluviul nu a constituit o frontieră etnică, lingvistică,
          economică sau culturală, existând o mobilitate a populației, care a
          favorizat și caracterul unitar de ansamblu al limbii române. La
          provinciile enumerate trebuie să adăugăm și{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">teritoriile dacilor liberi</strong>
          , care au participat la procesul de geneză, locuind în zonele
          limitrofe Daciei romane, atrase și ele în sfera de influență a
          civilizației daco-romane.
        </p>
        <p className="text-sm text-stone-800 dark:text-[#E5DFD5] mt-3 pt-3 border-t border-[#DFB9BF] dark:border-[#6B3741]">
          <strong>Susținători:</strong> istorici și filologi precum{' '}
          <em>
            <HighlightText
              text="N. Iorga, A. D. Xenopol, Al. Rosetti"
              query={highlightTerm}
            />
          </em>
          .
        </p>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#8C4012] dark:text-[#F0AE78] mb-2">
          ▲ Fără dovezi convingătoare
        </div>
        <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-3">
          2. Teoria originii nord-dunărene
        </h3>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Poporul nostru s-ar fi format{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">exclusiv la nordul Dunării</strong>,
          idee împărtășită de personalități istorice și culturale precum:{' '}
          <em>
            <HighlightText
              text="D. Cantemir, Petru Maior, B. P. Hasdeu"
              query={highlightTerm}
            />
          </em>
          .
        </p>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64] mt-3">
          Cu toate acestea, nu există dovezi științifice convingătoare care să
          sprijine această ipoteză.
        </p>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <div className="text-xs font-semibold uppercase tracking-wider text-[#8C4012] dark:text-[#F0AE78] mb-2">
          ▲ Contrazisă arheologic
        </div>
        <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-3">
          3. Teoria originii sud-dunărene
        </h3>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Poporul român s-ar fi format la{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">sudul Dunării</strong> ca urmare a
          părăsirii Daciei prin retragerea „aureliană” de la{' '}
          <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">271</strong>, teză
          susținută mai ales de autori străini. Această teorie, bazată pe
          presupunerea că Dacia a fost părăsită, pune sub semnul îndoielii
          continuitatea românității carpato-dunărene.
        </p>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64] mt-3">
          La sf. secolului XVII, istoriografi străini precum{' '}
          <em>
            <HighlightText
              text="Franz Sulzer, Carol Eder, Johan Engel"
              query={highlightTerm}
            />
          </em>{' '}
          prezintă ipoteza etnogenezei românești sud-dunărene. Pe scurt, ideea
          comună ar fi că, din patria lor „primitivă”, de la sudul Dunării, deci
          după formare, românii ar fi migrat în nordul fluviului abia în{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">sec. IX sau XIII</strong>.
        </p>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F]">
      <h3 className="text-base font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-1.5">
        Concluzie
      </h3>
      <p className="text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
        Dintre aceste teorii,{' '}
        <strong>doar prima beneficiază de argumente credibile</strong>. În
        concluzie, deși realitatea actuală nu pare să confirme, adevărul istoric
        este că poporul român și-a pus bazele atât la nordul, cât și la sudul
        fluviului ce astăzi reprezintă o graniță clară, Dunărea. În aceste
        regiuni se desfășoară deci romanizarea.
      </p>
    </div>
  </article>
);

export const SectionRosetti: React.FC<SectionProps> = ({
  highlightTerm,
  searchBar,
}) => (
  <article
    id="sec-rosetti"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Definiția genealogică (Alexandru Rosetti)
      </h2>
      {searchBar}
    </div>

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Ca urmare a concluziilor privind teritoriul de formare, trebuie să reținem
      definiția genealogică a limbii române, aparținând filologului{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">
        <HighlightText text="Alexandru Rosetti" query={highlightTerm} />
      </strong>
      :
    </p>

    <blockquote className="my-6 py-5 px-6 bg-[#FAF6ED] dark:bg-[#26211A] border-y border-stone-300 dark:border-[#4A423B] font-display text-lg sm:text-xl italic text-stone-900 dark:text-[#F5F1EA] leading-relaxed">
      „Limba română este{' '}
      <span className="underline decoration-[#8B2635] dark:decoration-[#EDA3AE] decoration-2 underline-offset-4">
        limba latină vorbită neîntrerupt
      </span>{' '}
      în partea orientală a Imperiului Roman, cuprinzând teritoriile dunărene
      romanizate (Dacia, Panonia de Sud, Dardania, Moesia Superioară și Moesia
      Inferioară), din momentul pătrunderii limbii latine în aceste provincii și
      până în zilele noastre.”
    </blockquote>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-3">
      Ce subliniază foarte categoric definiția genealogică (origine și
      dezvoltare):
    </h3>

    <ul className="space-y-2.5 text-stone-700 dark:text-[#D2C9BC] list-disc pl-5 max-w-4xl">
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          proveniența românei din latina populară (vorbită)
        </strong>{' '}
        folosită de cuceritorii romani;
      </li>
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          provinciile care atestă că limba noastră s-a format în regiuni aflate
          și la nord, dar și la sud de Dunăre
        </strong>{' '}
        (Dacia, Panonia de Sud, Dardania, Moesia Superioară și Moesia
        Inferioară);
      </li>
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          continuitatea poporului român și a limbii lui
        </strong>{' '}
        în acest spațiu istoric carpato-dunărean (strămoșii nu au părăsit
        complet niciodată teritoriul de la nordul Dunării!) — adevăr
        incontestabil care justifică dreptul nostru asupra teritoriului actual și
        respinge alte încercări de a îl nega.
      </li>
    </ul>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#FDF2F2] dark:bg-[#311A1B] border border-[#E6B8B8] dark:border-[#78383A]">
      <p className="text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
        <strong className="text-[#9E1C1C] dark:text-[#F28B8B] uppercase tracking-wide text-xs font-semibold mr-2">
          Observație critică
        </strong>
        <strong className="text-[#9E1C1C] dark:text-[#F28B8B]">Totuși,</strong> definiția pune semnul
        egalității între limba română și latină și ignoră substratul, prea puțin
        studiat și delimitat științific la acel moment.
      </p>
    </div>
  </article>
);

export const SectionStraturi: React.FC<SectionProps> = ({
  highlightTerm,
  diagram,
  searchBar,
}) => (
  <article
    id="sec-straturi"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Straturile lexicale
      </h2>
      {searchBar}
    </div>

    {diagram}

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Limba română este un{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">idiom (cod verbal)</strong> format în
      timp, în condiții sociale și istorice date și pe un anumit teritoriu. Se
      poate afirma că limba noastră are două puncte de bază din care s-a
      dezvoltat prin contactul cu alte comunități sau limbi vorbite de acestea.
      Astfel, putem spune că există mai multe „straturi” în dezvoltarea limbii
      noastre, așa cum o cunoaștem astăzi.
    </p>

    <div className="mt-5 flex flex-wrap items-center gap-1.5 text-xs font-semibold">
      <span className="text-stone-500 dark:text-[#A39A8E] uppercase tracking-wider mr-1">
        Salt rapid:
      </span>
      <a
        href="#substrat"
        className="px-2.5 py-1 rounded-md bg-[#EFE7D6] dark:bg-[#2D2519] border border-[#C6B38B] dark:border-[#6E5C3A] text-[#523E1B] dark:text-[#EFE0BD] hover:bg-[#E7DBC1] dark:hover:bg-[#3A3021] transition-colors whitespace-nowrap shrink-0"
      >
        1. Substratul (Limba dacilor)
      </a>
      <a
        href="#strat"
        className="px-2.5 py-1 rounded-md bg-[#F9ECEE] dark:bg-[#2E1A1E] border border-[#DFB9BF] dark:border-[#6B3741] text-[#681925] dark:text-[#EDA3AE] hover:bg-[#F3DDE1] dark:hover:bg-[#3B2126] transition-colors whitespace-nowrap shrink-0"
      >
        2. Stratul (Latina populară)
      </a>
      <a
        href="#adstrat"
        className="px-2.5 py-1 rounded-md bg-[#E8F3F4] dark:bg-[#16292B] border border-[#B3D2D6] dark:border-[#2E595F] text-[#1F5C63] dark:text-[#7CC4CB] hover:bg-[#DAECEE] dark:hover:bg-[#1D3538] transition-colors whitespace-nowrap shrink-0"
      >
        3. Adstratul (Limba slavă)
      </a>
    </div>

    {/* 1. SUBSTRATUL */}
    <section id="substrat" className="scroll-mt-24 pt-6 mt-6 border-t border-stone-200 dark:border-[#36302B]">
      <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-[#A39A8E] font-medium">
        Stratul 01 · Componenta autohtonă
      </p>
      <h3 className="text-xl sm:text-2xl font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-1 mb-2">
        1. Substratul — Limba dacilor (numită științific „substratul limbii”)
      </h3>
    <p className="text-stone-700 dark:text-[#D2C9BC]">
      Din limba dacilor sunt certe{' '}
      <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">
        90 de cuvinte moștenite
      </strong>
      , grupate pe domenii:
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-4">
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Domeniul casă, om, ocupații:
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.casaOmOcupatii}
            highlightTerm={highlightTerm}
          />
        </div>
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Faună:
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.fauna}
            highlightTerm={highlightTerm}
          />
        </div>
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Natură:
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.natura}
            highlightTerm={highlightTerm}
          />
        </div>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-4">
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Verbe (f. puține):
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.verbe}
            highlightTerm={highlightTerm}
          />
        </div>
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Adjective (relativ puține):
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.adjective}
            highlightTerm={highlightTerm}
          />
        </div>
        <div>
          <strong className="text-sm font-semibold text-stone-900 dark:text-[#F5F1EA]">
            Toponime (denumiri):
          </strong>
          <WordIndex
            words={SUBSTRAT_WORDS.toponime}
            highlightTerm={highlightTerm}
          />
        </div>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#FBF3E2] dark:bg-[#2B2317] border border-[#DFC088] dark:border-[#6A5127]">
      <strong className="text-sm font-semibold text-[#6B470C] dark:text-[#ECC781] block mb-2">
        Trăsături fonetice și structurale puse pe seama substratului:
      </strong>
      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-stone-800 dark:text-[#E5DFD5]">
        <li>
          existența consoanei <strong className="font-mono">„h”</strong>;
        </li>
        <li>
          dezvoltarea vocalei <strong className="font-mono">„ă”</strong> și a
          consoanei <strong className="font-mono">„ș”</strong>;
        </li>
        <li>
          structura numeralului format prin <strong>adițiune</strong> (
          <span className="tabular-nums">11</span> – <em>unsprezece</em>,{' '}
          <em>doisprezece</em>) sau prin <strong>multiplicare</strong> (
          <em className="tabular-nums">20, 30...</em>).
        </li>
      </ul>
    </div>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-2">
      Sursele externe rare ale limbii traco-dace
    </h3>
    <p className="text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Limba traco-dacilor alcătuiește componenta autohtonă sau substratul limbii
      române, idiom vechi, dispărut de multă vreme, puțin conservat din cauza
      inexistenței textelor scrise care ar fi ușurat păstrarea și transmiterea
      fondului lingvistic autohton. Sursele externe sunt rare:
    </p>
    <ul className="list-disc pl-5 mt-3 space-y-2.5 text-stone-700 dark:text-[#D2C9BC] max-w-4xl">
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          Câteva nume dacice de plante medicinale
        </strong>{' '}
        incluse în tratate de botanică și medicină de proveniență greacă și
        romană din sec. I și III (<em>Dioscoride / Discoride, Pseudo-Apuleius</em>
        ): <em>dyn</em> („urzică”), <em>guolete</em> (ghindă),{' '}
        <em>aniarsexe</em> (iarbă săracă);
      </li>
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          Inscripții și monede greco-latine
        </strong>{' '}
        de unde s-au extras nume proprii (onomastică bogată);
      </li>
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          Inscripții traco-dace gravate pe diferite obiecte:
        </strong>{' '}
        inscripția mai cunoscută <em>„Decebalus per Scorilo”</em> (traducere
        probabilă: „Decebal, fiul lui Scorilo”) a fost ștampilată cu litere
        latine pe un vas de ceramică descoperit la Grădiștea Muncelului și
        rămâne încă discutabilă, ea fiind interpretată de specialiști și ca
        inscripție latină;
      </li>
      <li>
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          Comparația cu limba albaneză
        </strong>{' '}
        (metodă comparativă descoperită și aplicată de lingvistul{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          <HighlightText text="Grigore Brîncuș" query={highlightTerm} />
        </strong>
        , în anul <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">1983</strong>
        ), datorită faptului că româna și albaneza au substrat (origine parțial
        comună): <em>traco-dac</em> (pentru română) și <em>traco-ilir</em>{' '}
        (pentru albaneză). Această metodă a condus la descoperirea a{' '}
        <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">
          84–200 de cuvinte
        </strong>{' '}
        care aparțin sau ar putea aparține substratului geto-dac al limbii
        noastre. Cuvintele asemănătoare fonetic în română și albaneză s-ar
        explica nu prin influență directă, ci presupunând că ele au existat în
        vorbirea dacilor, similară cu a strămoșilor albanezilor.
      </li>
    </ul>

    <div className="mt-6 box-text p-4 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F] text-sm sm:text-base text-stone-800 dark:text-[#E5DFD5]">
      <strong className="text-[#1F5C63] dark:text-[#7CC4CB]">De reținut:</strong> Din cele{' '}
      <span className="tabular-nums font-semibold">90</span> de cuvinte sigure
      atribuite substratului, predominant substantive,{' '}
      <strong className="tabular-nums">
        40 fac parte din fondul principal al vocabularului
      </strong>
      , deci sunt viabile și cu mare forță de circulație (v. inventarul de mai
      sus).
    </div>
    </section>

    {/* 2. STRATUL */}
    <section id="strat" className="scroll-mt-24 pt-8 mt-8 border-t border-stone-200 dark:border-[#36302B]">
      <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-[#A39A8E] font-medium">
        Stratul 02 · Stratul de bază
      </p>
      <h3 className="text-xl sm:text-2xl font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-1 pb-2">
        2. Stratul (Limba latină populară / vulgară)
      </h3>

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Reprezintă{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">
        limba vorbită de ocupanții romani
      </strong>{' '}
      ai provinciilor dunărene cucerite, devenite teritorii romanizate treptat.
      Ea s-a impus ca limbă necesară în administrație și politică (ex. documente
      oficiale, corespondența cu alte state).
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741]">
        <h3 className="text-lg font-semibold text-[#681925] dark:text-[#EDA3AE] mb-2">
          Latina vulgară (populară)
        </h3>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Era vorbită de „clasele mijlocii” în conversația curentă, spontană și
          era mai puțin atentă la norme. Cuceritorii romani din Dacia nu
          utilizau o limbă latină clasică, mai ales că ei înșiși proveneau din
          alte provincii romanizate anterior și nu aveau, în general, un grad de
          instrucție sporit. Latina se suprapune substratului, adică limbii
          populației autohtone, pe care o absoarbe și căreia i se impune clar.
        </p>
        <p className="text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] mt-3 pt-3 border-t border-[#DFB9BF] dark:border-[#6B3741]">
          <strong>Sensul termenului:</strong> Denumirea „limbă vulgară”{' '}
          <span className="underline">nu are sens depreciativ</span>, ci
          cuvântul „vulgar” provine din adj. lat. <em>„vulgaris”</em> însemnând
          „comun, obișnuit”, la rândul său provenind din subst. <em>„vulgus”</em>{' '}
          („popor”).
        </p>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-4">
        <div>
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-1.5">
            Latina clasică
          </h3>
          <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
            Reprezintă varianta riguroasă, cea mai îngrijită a latinei, foarte
            atentă la regulile gramaticale și transmisă prin textele scrise de
            marii autori latini sau folosită în administrație.
          </p>
        </div>

        <div className="pt-3 border-t border-stone-200 dark:border-[#36302B]">
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-1.5">
            Limbile neolatine / romanice
          </h3>
          <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
            Moștenesc varianta populară a latinei (latina vorbită) și se apropie
            în grade diferite de aceasta:{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">
              română, portugheză, franceză, spaniolă (castiliană), italiană,
              catalană, retoromană
            </strong>{' '}
            (vorbită de tot mai puțini locuitori în Elveția, fără a fi oficială,
            sau în Italia – zona Dolomiților),{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">sardă</strong> (cea mai
            conservatoare limbă romanică, vorbită în Sardinia, Italia),{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">provensală / occitană</strong>{' '}
            (în regiuni din Franța, Italia, Spania, Monaco). Câteva au în
            prezent un nr. restrâns de vorbitori din cauza presiunii limbilor
            oficiale.
          </p>
        </div>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F]">
      <strong className="text-sm font-semibold text-[#1F5C63] dark:text-[#7CC4CB] block mb-2">
        Gradul de asemănare în familia romanică:
      </strong>
      <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-stone-800 dark:text-[#E5DFD5]">
        <li>
          Cea mai asemănătoare cu latina este <strong>retoromana</strong>, iar
          cea mai modificată în raport cu ea este <strong>franceza</strong>.
        </li>
        <li>
          Româna se aseamănă cel mai mult, în ordine, cu:{' '}
          <strong>italiana, franceza și sarda</strong>, conform studiilor făcute.
          Cel mai puțin apropiată de română este <strong>spaniola</strong>.
        </li>
        <li>
          În cazul tuturor acestor limbi, se consideră că un nr. aprox. egal de
          cuvinte (<strong className="tabular-nums">~2000</strong>) sunt
          moștenite din latină.
        </li>
      </ul>
    </div>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-1.5">
      Cuvinte panromanice (aprox. <span className="tabular-nums">500</span> — se
      regăsesc, în forme diferite, în toate limbile neolatine)
    </h3>
    <div className="mt-1">
      <span className="inline-block px-2.5 py-0.5 text-xs font-semibold rounded-md border border-[#DFC088] dark:border-[#6A5127] bg-[#FBF3E2] dark:bg-[#2B2317] text-[#6B470C] dark:text-[#ECC781] mb-1">
        prepoziții și conjuncții
      </span>
      <WordIndex words={PANROMANICE_WORDS} highlightTerm={highlightTerm} />
    </div>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-1.5">
      Structura gramaticală și alte cuvinte de bază moștenite din latină
    </h3>
    <p className="text-sm text-stone-700 dark:text-[#D2C9BC]">
      Limba română păstrează structura gramaticală din latină și foarte multe
      cuvinte de bază moștenite din limba romanilor:
    </p>
    <WordIndex words={LATINA_BAZA_WORDS} highlightTerm={highlightTerm} />

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-1.5">
      Cuvinte moștenite DOAR de română (c. <span className="tabular-nums">100</span>)
    </h3>
    <WordIndex words={DOAR_ROMANA_WORDS} highlightTerm={highlightTerm} />
    <p className="text-sm text-stone-600 dark:text-[#B8B0A4] italic">
      Unele dintre acestea se mai folosesc doar în anumite regiuni sau au
      devenit arhaice: ferice, a asuda, județ („judecată”).
    </p>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-2">
      Cum deosebim cuvintele moștenite de cele împrumutate? Legile fonetice
    </h3>
    <p className="text-sm sm:text-base text-stone-700 dark:text-[#D2C9BC] mb-3">
      Ne dăm seama că anumite cuvinte au fost{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">
        moștenite în română (nu împrumutate!!)
      </strong>{' '}
      prin forma apropiată și diferențele date de{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">legile fonetice</strong> care au
      intervenit succesiv în procesul de trecere de la latină la română:
    </p>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
      <div className="box-text p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <span className="font-mono text-xs font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          Legea 01
        </span>
        <p className="text-sm text-stone-800 dark:text-[#E5DFD5] mt-1">
          <strong>
            <em>a</em> accentuat în poziție nazală
          </strong>{' '}
          (urmat de <em>n</em>) se transformă, în cuvintele provenind din
          latină, în <strong className="font-mono">â / î</strong>:{' '}
          <span className="block mt-1.5 font-mono text-xs text-stone-700 dark:text-[#D2C9BC]">
            lana → lână · panem → pâne → pâine
          </span>
        </p>
      </div>
      <div className="box-text p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <span className="font-mono text-xs font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          Legea 02
        </span>
        <p className="text-sm text-stone-800 dark:text-[#E5DFD5] mt-1">
          <strong>
            <em>t</em> urmat de <em>i</em>
          </strong>{' '}
          se transformă în <strong className="font-mono">ț</strong>:{' '}
          <span className="block mt-1.5 font-mono text-xs text-stone-700 dark:text-[#D2C9BC]">
            invito → învăț · tibi → ție
          </span>
        </p>
      </div>
      <div className="box-text p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <span className="font-mono text-xs font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          Legea 03
        </span>
        <p className="text-sm text-stone-800 dark:text-[#E5DFD5] mt-1">
          <strong className="font-mono">d + i = dz = z</strong>:
          <span className="block mt-1.5 font-mono text-xs text-stone-700 dark:text-[#D2C9BC]">
            dico → dzicu → zic · dies → dzi → zi
          </span>
          <span className="block mt-1 text-xs text-stone-500 dark:text-[#A39A8E]">
            (sunetul „dz” a dispărut complet din româna literară)
          </span>
        </p>
      </div>
    </div>
    </section>

    {/* 3. ADSTRATUL */}
    <section id="adstrat" className="scroll-mt-24 pt-8 mt-8 border-t border-stone-200 dark:border-[#36302B]">
      <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-[#A39A8E] font-medium">
        Stratul 03 · Cele mai vechi influențe
      </p>
      <h3 className="text-xl sm:text-2xl font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-1 pb-2">
        3. Adstratul / Suprastratul (Limba slavă)
      </h3>

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Adstratul (suprastratul) limbii române cuprinde{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">
        primele influențe asupra limbii noastre
      </strong>
      , adică cele mai vechi.{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">Limba slavă</strong> (cea mai
      importantă influență exercitată asupra limbii române în procesul ei de
      constituire) are un impact semnificativ la nivelul vocabularului datorită{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">bilingvismului slavo-român</strong>,
      adică perioadei semnificative în care slavii s-au îndreptat spre
      provinciile anterior romanizate, trăind și vorbind alături de băștinași.
    </p>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-2">
      Inventar de cuvinte și nume proprii din slavă
    </h3>
    <WordIndex words={SLAVA_WORDS} highlightTerm={highlightTerm} />

    <div className="mt-6 box-text p-5 rounded-lg bg-[#FDF2F2] dark:bg-[#311A1B] border border-[#E6B8B8] dark:border-[#78383A]">
      <p className="text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
        <strong className="text-[#9E1C1C] dark:text-[#F28B8B] uppercase tracking-wide text-xs font-semibold mr-2">
          Precizare esențială
        </strong>
        Aceste cuvinte sunt <strong>ÎMPRUMUTATE, NU MOȘTENITE!!</strong> Ele nu
        au suferit legile fonetice de transformare valabile pentru cuvintele
        moștenite din latină.
      </p>
    </div>
    </section>
  </article>
);

export const SectionParasirea: React.FC<SectionProps> = ({
  highlightTerm,
  diagram,
  searchBar,
}) => (
  <article
    id="sec-parasirea"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        „Părăsirea” Daciei (teorie care contrazice continuitatea românilor)
      </h2>
      {searchBar}
    </div>

    {diagram}

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      Reprezintă o presupunere care a condus la ideea că nu se susține
      continuitatea poporului și nici a limbii latine în Dacia, existând adepți
      și adversari ai ei. Nu există mărturii scrise despre ceea ce s-a petrecut
      în Dacia, iar informațiile despre latinitate sunt sărace și târzii.
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-2">
          Contextul retragerii aureliene (<span className="tabular-nums">271</span>)
        </h3>
        <p className="text-[15px] sm:text-base text-stone-700 dark:text-[#D2C9BC] leading-[1.7]">
          După o intensă schimbare și dezvoltare a așezărilor și a organizării
          dacice sub influență romană, anume în cei{' '}
          <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">
            165 de ani de colonizare sistematică, oficială (106–271)
          </strong>
          , împăratul roman{' '}
          <strong className="text-stone-900 dark:text-[#F5F1EA]">
            <HighlightText text="Aurelian" query={highlightTerm} />
          </strong>{' '}
          părăsește Dacia, mutând armata și administrația la sudul Dunării. De
          aici a apărut ipoteza că s-ar fi „golit” Dacia creată de Traian
          dincolo de Dunăre.
        </p>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F]">
        <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mb-2">
          Dovezile arheologice și istorice ale continuității
        </h3>
        <ul className="list-disc pl-5 space-y-2 text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
          <li>
            Viața în orașele și satele din Dacia a continuat firesc; populația
            săracă s-a instalat în edificiile mari abandonate, adaptându-le
            propriilor nevoi și încercând să facă față{' '}
            <strong>
              invaziei hunilor (<span className="tabular-nums">376</span>)
            </strong>
            .
          </li>
          <li>
            Descoperirea unor așezări constituite după{' '}
            <span className="tabular-nums">271</span> sau a unor cimitire în
            care trupurile erau înhumate după obiceiul roman;
          </li>
          <li>
            Găsirea urmelor de civilizație romană cu forme noi, de{' '}
            <strong>sec. IV și VI</strong>: ceramică roșie romană, monede emise
            după <span className="tabular-nums">271</span>, chiar din epoca
            împăratului{' '}
            <strong>
              <HighlightText text="Valentinian" query={highlightTerm} />
            </strong>
            , identificate în{' '}
            <strong className="tabular-nums">peste 100 de așezări</strong>.
          </li>
          <li>
            <strong>Dovadă indirectă:</strong> construirea, de către împăratul{' '}
            <strong>
              <HighlightText text="Constantin cel Mare" query={highlightTerm} />
            </strong>
            , a două poduri peste Dunăre, la{' '}
            <strong>Sucidava (azi Celei)</strong> și la{' '}
            <strong>Daphne (Oltenița)</strong> — construcții care nu ar fi avut
            sens dacă regiunea era lipsită de populație.
          </li>
          <li>
            <strong>Argument logic-istoric:</strong> în niciun alt teritoriu
            părăsit de cuceritori (legiunile romane colonizatoare) nu s-a produs
            o migrare în masă a băștinașilor, fapt care nu s-ar produce în
            nicio epocă dacă o armată temporar ocupantă s-ar retrage dintr-o
            regiune oarecare.
          </li>
        </ul>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741] text-sm sm:text-base text-stone-800 dark:text-[#E5DFD5]">
      <strong>Concluzie:</strong> „Părăsirea” Daciei rămâne o opinie a unor
      istoriografi, este lipsită de fundament științific, iar{' '}
      <strong>
        continuitatea românilor ca popor și a limbii lor nu poate fi contestată
      </strong>
      .
    </div>
  </article>
);

export const SectionDialecte: React.FC<SectionProps> = ({
  highlightTerm,
  searchBar,
}) => (
  <article
    id="sec-dialecte"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Apariția idiomului comun și dialectele
      </h2>
      {searchBar}
    </div>

    <div className="mt-4 space-y-3 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      <p>
        Acceptând teoria conform căreia teritoriul de formare a poporului român
        a fost întins, având Dunărea ca ax principal al său, afirmăm că în
        aceste regiuni romanizate a luat naștere limba română, după{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          sinteza lingvistică daco-latină
        </strong>{' '}
        și după{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">contactul cu limba slavă</strong>{' '}
        (cuvintele împrumutate din aceasta nu au suferit legile fonetice de
        transformare valabile pentru cuvintele moștenite din latină).
      </p>
      <p>
        Limba română, în aspectul său inițial, se formase deja în{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">sec. VI</strong>. Privită istoric,
        prima fază a limbii românilor din acest teritoriu se numește{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          <HighlightText
            text="ROMÂNĂ COMUNĂ / PRIMITIVĂ, PROTOROMÂNĂ sau STRĂROMÂNĂ"
            query={highlightTerm}
          />
        </strong>
        . Ea a fost demonstrată prin studii de istorie a limbii și reprezinta
        idiomul utilizat de ambele părți ale fluviului, dar fără a fi atestată
        documentar. Între românii separați de Dunăre exista o legătură
        continuă, ei formând la început o comunitate teritorială și de
        civilizație pastorală și agricolă, reflectată în unitatea limbii lor.
      </p>
      <p>
        Unitatea de limbă și de civilizație dintre români se va sparge,
        provocată și de{' '}
        <strong className="text-stone-900 dark:text-[#F5F1EA]">
          stabilirea slavilor la S Dunării
        </strong>{' '}
        (care distanțează românii de pe ambele maluri ale fluviului, obligându-i
        pe românii meridionali să se deplaseze în zone mai sudice ale Peninsulei
        Balcanice, păstrându-și însă limba și cultura), rezultatul fiind
        constituirea celor{' '}
        <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">4 dialecte</strong> ale
        românilor scindați în ramuri izolate ce vor evolua independent ulterior
        sub raport social, cultural și lingvistic. Această unitate primordială
        se destramă începând cu momentul plecării strămoșilor aromânilor spre
        sud, aprox. în <strong className="text-stone-900 dark:text-[#F5F1EA]">sec. X</strong>.
      </p>
    </div>

    <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-6 mb-3">
      Cele 4 dialecte ale limbii române — origine, răspândire și exemple
    </h3>

    <div className="mb-5 box-text p-5 rounded-lg bg-[#FAF6ED] dark:bg-[#26211A] border border-stone-200 dark:border-[#38322D]">
      <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-[#A39A8E] font-semibold">
        Text de referință · Latină
      </p>
      <h4 className="font-display text-base font-semibold text-stone-900 dark:text-[#F5F1EA] mt-0.5">
        Pater noster (Tatăl nostru / Rugăciunea domnească / Oratio dominica)
      </h4>
      <pre className="mt-2.5 whitespace-pre-line break-words font-sans text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
{`Pater noster, qui es in caelis
Sanctificetur nomen tuum;
Adveniat regnum tuum.
Fiat voluntas tua sicut in caelo et in terra
Panem nostrum quotidianum da nobis hodie.
Et dimitte nobis debita nostra,
Sicut et nos dimittimus debitoribus nostris.
Et ne nos inducas in temptationem;
Sed libera nos a malo.
Amen.`}
      </pre>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
      <div className="box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741]">
        <h4 className="font-display text-lg font-semibold text-[#681925] dark:text-[#EDA3AE]">
          1. Dialectul dacoromân
        </h4>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-2">
          <strong>Origine:</strong> Dacoromânii sunt descendenți ai populației
          romanizate nord-dunărene, provenind din Dacia.
        </p>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-1.5">
          <strong>Răspândire:</strong> Vorbit în N Dunării, pe teritoriul fostei
          Dacii, pe care îl continuăm astăzi preponderent pe teritoriul actual al
          țării.
        </p>

        <div className="mt-4 pt-4 border-t border-[#DFB9BF] dark:border-[#6B3741] space-y-4">
          <p className="text-xs uppercase tracking-wider text-[#681925] dark:text-[#EDA3AE] font-semibold">
            Exemplu (Dacoromână în versiuni vechi)
          </p>

          <div>
            <p className="text-xs font-semibold text-stone-900 dark:text-[#F5F1EA] leading-snug">
              A. Versiunea din{' '}
              <span className="tabular-nums">1593</span>, după Evanghelia lui
              Matei, cap. VI, v. 9–13, a boierului moldovean{' '}
              <HighlightText text="Luca Stroci" query={highlightTerm} /> (prima
              formă a rugăciunii, ajunsă până la noi și scrisă în alfabet latin)
            </p>
            <pre className="mt-2 whitespace-pre-line break-words font-sans text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] bg-white/75 dark:bg-[#191614] p-3.5 rounded-md border border-[#E5C8CD] dark:border-[#5D333B]">
{`Părintele nostru ce iesti în ceriu,
swincaskese numele teu
se vie inperecia ta
se fie voia ta
komu ie în ceru
assa ssi pre pemint.
Penia noastre secioase de noai astedei.
Ssi iarte noae detoriile noastre
cum ssi lesem detorniczilor noștri.
Și nu aducze pre noi în ispite,
ce ne mentuiaste de fitlanul.
Ke ie a ta inperecia ssi putara ssi cinstia în veczij vecilor.
Amen.`}
            </pre>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-900 dark:text-[#F5F1EA] leading-snug">
              B. Versiunea din{' '}
              <span className="tabular-nums">1561</span> a diaconului{' '}
              <HighlightText text="Coresi" query={highlightTerm} />, după
              evangheliile lui Matei și Luca (scrisă în alfabet chirilic) —
              transcrisă mai jos în alfabet latin
            </p>
            <pre className="mt-2 whitespace-pre-line break-words font-sans text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] bg-white/75 dark:bg-[#191614] p-3.5 rounded-md border border-[#E5C8CD] dark:border-[#5D333B]">
{`Tatăl nostru ce ești în ceriure,
sfințească-se numele tău,
să vie împărăția,
să fie voia ta
cum în ceri așa și pre pământ
pâinea noastră sățioasă
dă-ne noau astăzi
și iartă noau greșalele noastre,
cum iertăm și noi greșiților noștri
și nu ne duce în năpaste,
ce ne izbăvește pre noi de hitleanul
că a ta iaste înpărăția și putearea și slava în veac.
Amin.`}
            </pre>
          </div>
        </div>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <h4 className="font-display text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          2. Dialectul aromân
        </h4>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-2">
          <strong>Origine:</strong> Aromânii sunt urmașii populației romanizate
          în Moesia (regiune sud-est dunăreană).
        </p>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-1.5">
          <strong>Răspândire:</strong> Folosit acum în Peninsula Balcanică, în
          regiuni din Grecia, Macedonia, Albania, dar și în România.
        </p>

        <div className="mt-4 pt-4 border-t border-stone-200 dark:border-[#36302B] space-y-4">
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Exemplu (Aromână)
          </p>

          <div>
            <p className="text-xs font-semibold text-stone-900 dark:text-[#F5F1EA]">
              Varianta I
            </p>
            <pre className="mt-2 whitespace-pre-line break-words font-sans text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] bg-white dark:bg-[#191614] p-3.5 rounded-md border border-stone-200 dark:border-[#38322D]">
{`Tatã a nostru
cai eshci pi tser,
s-ayisascã numa a Ta,
s-yinã Amirãrilja a Ta,
s-facã vreare-a Ta,
cum pi tserlu,
ashi sh-pisti loc.
Pãne-a nostrã atsea di cathi dzuã dã-nã-u sh-azã
shi ljartã-nã amãrtiile-a noastre
ashi cum lji-ljirtãm sh-a amãrtoshlor a noshci.
Shi nu nã-du la pirazmo,
ala aveaglji-nã di atsel arãulu.
Cã a Ta easte Amirãrilja shi puteare
a Tatãlui shi Hiljlui shi a Ayului Spirit,
torã, totãna shi tu eta-a etilor.`}
            </pre>
          </div>

          <div>
            <p className="text-xs font-semibold text-stone-900 dark:text-[#F5F1EA]">
              SAU — Varianta II
            </p>
            <pre className="mt-2 whitespace-pre-line break-words font-sans text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] bg-white dark:bg-[#191614] p-3.5 rounded-md border border-stone-200 dark:border-[#38322D]">
{`Tatâl a nostru
Cari eşti-n tseru,
S-al’iseascâ numa a Ta,
S-l’inâ amirâril’ea a Ta,
S-facâ vrearea a Ta,
Aşi cum în tseru
Aşi şi pisti locu.
Pânea a noastrâ
Aţea di tute dzâlele,
Dâ-nâ-u a nao adzâ,
Ş-nâ l’eartâ amârtiili a noastre,
Aşâ cum l’irtâmu şi noi,
Unu a altui.
Ş-nu nâ du pri noi la cârtire,
Ma nâ aveagl’i di atselu arâu.
Câ a Ta easte amirâril’ea
Şi putearea a Tatâlui,
A Hil’ilui şi a Spiritului Sântu,
Tora, totâna şi tu eta a etelor.
Amin`}
            </pre>
          </div>
        </div>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <h4 className="font-display text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          3. Dialectul meglenoromân
        </h4>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-2">
          <strong>Origine:</strong> Românii sud-dunăreni provenind din aceleași
          locuri cu aromânii; există și ipoteza originii nord-dunărene a
          megleniților.
        </p>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-1.5">
          <strong>Răspândire:</strong> Dialect foarte restrâns, cu puțini
          vorbitori rămași, în Macedonia și Bulgaria.
        </p>

        <div className="mt-4 pt-4 border-t border-stone-200 dark:border-[#36302B] space-y-2">
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Exemplu (Meglenoromână)
          </p>
          <p className="text-xs text-stone-500 dark:text-[#A39A8E] break-all">
            Sursă: https://meglenoromanii.wordpress.com
          </p>
          <blockquote className="p-3.5 rounded-md bg-white dark:bg-[#191614] border border-stone-200 dark:border-[#38322D] font-display italic text-base text-stone-900 dark:text-[#F5F1EA]">
            <HighlightText
              text="„Să spunim noĭ că im Romînĭ, mic cu marĭ, tinirĭ, bitǫrnĭ.”"
              query={highlightTerm}
            />
          </blockquote>
        </div>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]">
        <h4 className="font-display text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
          4. Dialectul istroromân
        </h4>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-2">
          <strong>Origine:</strong> Continuatori ai populației romanizate
          sud-dunărene din N-V Peninsulei Balcanice; de aici s-ar fi deplasat în
          peninsula Istria după expansiunea turcilor în Peninsula Balcanică.
        </p>
        <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-1.5">
          <strong>Răspândire:</strong> Cu și mai puțini vorbitori (câteva sute
          acum), a circulat în peninsula Istria (Croația).
        </p>

        <div className="mt-4 pt-4 border-t border-stone-200 dark:border-[#36302B] space-y-2">
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Exemplu (Istroromână)
          </p>
          <p className="text-xs text-stone-500 dark:text-[#A39A8E] break-all">
            Sursă: https://cersipamantromanesc.wordpress.com
          </p>
          <pre className="whitespace-pre-line break-words font-sans text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64] bg-white dark:bg-[#191614] p-3.5 rounded-md border border-stone-200 dark:border-[#38322D]">
{`Veselea-te, Mario, cåre nåscut-åi pre Domnu, cea pl’irea de grație, Domnu cu tire! Blagoslovitea ști între mul’er și blagoslovit îi fructu de la utroba tea, Isus.
Mario, Måia lu Domnu, roghea Domnu za noi åcmoce și în timpu de morta nostrea. Amen!`}
          </pre>
        </div>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F]">
      <strong className="text-sm font-semibold text-[#1F5C63] dark:text-[#7CC4CB] block mb-1.5">
        De ce sunt toate patru dialecte ale aceleiași limbi române?
      </strong>
      <p className="text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
        Deoarece toate patru împart aceeași structură lexico-gramaticală, conțin
        aceleași caracteristici noi în raport cu latina și distincte față de
        limbile neoromanice, ce au fost dezvoltate prin aceleași cauze și
        condiții de bază. Ele sunt ramificații sau prelungiri ale românei comune
        — dovadă a faptului că în epoca de formare a limbii, strămoșii noștri
        încă nu erau despărțiți.
      </p>
    </div>
  </article>
);

export const SectionCronicari: React.FC<SectionProps> = ({
  highlightTerm,
  searchBar,
}) => (
  <article
    id="sec-cronicari"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Opiniile cronicarilor despre unitatea de limbă și neam
      </h2>
      {searchBar}
    </div>

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      În secolele XVII–XVIII, cronicarii moldoveni și munteni formulează primele
      mărturii sistematice în limba română despre{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">originea romană a limbii</strong>,{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">continuitatea în Dacia</strong> și{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">
        unitatea de neam și de limbă a tuturor românilor
      </strong>{' '}
      (din Moldova, Țara Românească, Transilvania și Maramureș).
    </p>

    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
      <div className="box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#8B2635] dark:text-[#E8919E] font-semibold">
            Sec. XVII · Letopisețul Țării Moldovei
          </p>
          <h3 className="text-lg font-semibold text-[#681925] dark:text-[#EDA3AE] mt-0.5">
            <HighlightText text="Grigore Ureche" query={highlightTerm} />
          </h3>
        </div>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Este primul cronicar român care afirmă explicit, în capitolul{' '}
          <em>„Pentru limba noastră moldovenească”</em>, originea latină a
          limbii și unitatea de neam a românilor din toate provinciile istorice.
        </p>
        <blockquote className="py-3 px-4 bg-white/85 dark:bg-[#191614] border-y border-[#DFB9BF] dark:border-[#6B3741] font-display italic text-stone-900 dark:text-[#F5F1EA] text-sm sm:text-base">
          „De la Râm ne tragem și cu ale lor cuvinte ni-i amestecat graiul.”
        </blockquote>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Pentru a demonstra latinitatea, oferă exemple lexicale concrete:{' '}
          <em>
            pâine (panis), carne (caro), găină (galina), muiere (mulier),
            femeie (familia), părinte (parens)
          </em>
          , observând totodată că graiul a primit și cuvinte de la vecini, fără
          a-și pierde caracterul roman.
        </p>
        <blockquote className="py-3 px-4 bg-white/85 dark:bg-[#191614] border-y border-[#DFB9BF] dark:border-[#6B3741] font-display italic text-stone-900 dark:text-[#F5F1EA] text-sm">
          „Rumânii, câți se află lăcuitori la Țara Ungurească și la Ardeal și
          la Maramureș, de la un loc suntu cu moldovenii și toți de la Râm se
          trag.”
        </blockquote>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Sec. XVII · De neamul moldovenilor
          </p>
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-0.5">
            <HighlightText text="Miron Costin" query={highlightTerm} />
          </h3>
        </div>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Consacră o lucrare specială originii și unității poporului român (
          <em>
            „De neamul moldovenilor, din ce țară au ieșit strămoșii lor”
          </em>
          ), combătând legendele defăimătoare ale unor interpolatori (Simion
          Dascălul, Misail Călugărul).
        </p>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-700 dark:text-[#D2C9BC]">
          <li>
            Invocă <strong>descălecatul lui Traian</strong> în Dacia ca moment
            fondator al etnogenezei.
          </li>
          <li>
            Aduce dovezi lingvistice (apropierea de latină și italiană),
            arheologice și etnografice (obiceiuri, port, numele generic de{' '}
            <em>rumân / romanus</em>).
          </li>
        </ul>
        <blockquote className="py-3 px-4 bg-white dark:bg-[#191614] border-y border-stone-300 dark:border-[#4A423B] font-display italic text-stone-900 dark:text-[#F5F1EA] text-sm sm:text-base">
          „Numele cel mai adevărat, autentic, de la primul descălecat prin
          Traian, este rumân sau romanus…”
        </blockquote>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Subliniază că locuitorii din Moldova, Țara Românească și Ardeal sunt
          același neam și vorbesc aceeași limbă.
        </p>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Sf. sec. XVII – înc. sec. XVIII · Istoria Țării Rumânești
          </p>
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-0.5">
            <HighlightText
              text="Stolnicul Constantin Cantacuzino"
              query={highlightTerm}
            />
          </h3>
        </div>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          Reprezentant de seamă al umanismului muntenesc, susține{' '}
          <strong>originea daco-romană</strong> și{' '}
          <strong>continuitatea neîntreruptă</strong> a populației romanizate în
          Dacia, arătând că diferențele regionale de vocabular nu știrbesc
          unitatea limbii.
        </p>
        <blockquote className="py-3 px-4 bg-white dark:bg-[#191614] border-y border-stone-300 dark:border-[#4A423B] font-display italic text-stone-900 dark:text-[#F5F1EA] text-sm">
          „Însă rumânii înțeleg nu numai ceștia de aici, ce și din Ardeal, carii
          încă și mai neași sunt, și moldovenii, și toți câți și într-altă
          parte se află și au această limbă, măcară că cevași mai osebită în
          niște cuvinte... iar tot unii sunt... căci toți dintr-un izvor au
          ieșit și cură.”
        </blockquote>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Sec. XVIII · Sinteză erudită și expresivitate populară
          </p>
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-0.5">
            <HighlightText
              text="Dimitrie Cantemir și Ion Neculce"
              query={highlightTerm}
            />
          </h3>
        </div>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          <strong>Dimitrie Cantemir</strong> (
          <em>Hronicul vechimei a romano-moldo-vlahilor</em>) fundamentează
          erudit, la nivel european, romanitatea unitară și continuitatea
          neîntreruptă a tuturor românilor (numiți de el{' '}
          <em>„romano-moldo-vlahi”</em>), demonstrând că moldovenii, muntenii și
          ardelenii alcătuiesc un singur popor cu o singură limbă latină.
        </p>
        <p className="text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          <strong>Ion Neculce</strong> (<em>Letopisețul Țării Moldovei</em>,{' '}
          <em>O samă de cuvinte</em>) valorifică limba română vie, populară,
          confirmând în plan literar unitatea și expresivitatea graiului vorbit.
        </p>
      </div>
    </div>

    <div className="mt-6 box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F] text-[14.5px] text-stone-800 dark:text-[#E5DFD5] leading-[1.64]">
      <strong className="text-[#1F5C63] dark:text-[#7CC4CB]">Importanță istorică:</strong> Prin
      argumentele lor despre latinitatea limbii, continuitatea în vechiul
      spațiu dacic și unitatea de neam și limbă a românilor din toate
      provinciile, cronicarii secolelor XVII–XVIII pregătesc programul{' '}
      <strong>Școlii Ardelene</strong> și concluziile lingvisticii românești
      moderne.
    </div>
  </article>
);

export const SectionAlfabete: React.FC<SectionProps> = ({
  highlightTerm,
  searchBar,
}) => (
  <article
    id="sec-alfabete"
    className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
  >
    <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
      <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
        Sistemele latin și slavon (chirilic)
      </h2>
      {searchBar}
    </div>

    <p className="mt-4 text-stone-700 dark:text-[#D2C9BC] leading-[1.7] text-[15px] sm:text-base">
      În evoluția scrisului românesc au coexistat și s-au succedat două mari
      sisteme grafice: <strong className="text-stone-900 dark:text-[#F5F1EA]">alfabetul latin</strong>{' '}
      (moștenit din lumea romană și utilizat sporadic încă din sec. XVI, apoi
      generalizat modern) și{' '}
      <strong className="text-stone-900 dark:text-[#F5F1EA]">alfabetul slavon / chirilic</strong>{' '}
      (folosit în cancelarii, biserică și în primele tipărituri și cronici românești
      din sec. XVI–XIX).
    </p>

    {/* Date generale comparate */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-6">
      <div className="box-text p-5 rounded-lg bg-[#FBF2F3] dark:bg-[#2A1A1D] border border-[#DFB9BF] dark:border-[#6B3741] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#8B2635] dark:text-[#E8919E] font-semibold">
            Sistemul occidental și romanic
          </p>
          <h3 className="text-lg font-semibold text-[#681925] dark:text-[#EDA3AE] mt-0.5">
            1. Alfabetul latin — date generale
          </h3>
        </div>
        <ul className="list-disc pl-5 space-y-2 text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">Origine:</strong>{' '}
            derivat din alfabetul grecesc apusean (colonia Cumae) prin intermediul
            alfabetului etrusc; s-a răspândit în întregul Imperiu Roman, inclusiv
            în provinciile dunărene (Dacia și Moesia).
          </li>
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">Inventar:</strong>{' '}
            alfabetul latin clasic avea{' '}
            <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">23 de litere</strong>{' '}
            (fără distincția grafică între <em>I/J</em> și <em>U/V</em> și fără{' '}
            <em>W</em>). Alfabetul românesc actual are{' '}
            <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">31 de litere</strong>{' '}
            (26 de bază + 5 diacritice: <em>ă, â, î, ș, ț</em>).
          </li>
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">În cultura română:</strong>{' '}
            primele texte românești cu litere latine apar în sec. XVI (ex.{' '}
            <em>Tatăl nostru</em> al lui{' '}
            <HighlightText text="Luca Stroci" query={highlightTerm} />, 1593, în
            ortografie polono-latină; <em>Carte de cântece</em>, cca 1570). Reluat
            programatic de <strong className="text-stone-900 dark:text-[#F5F1EA]">Școala Ardeleană</strong>{' '}
            (sec. XVIII–XIX), trece prin <em>alfabetul de tranziție</em> și este
            adoptat oficial în{' '}
            <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">1860–1862</strong>.
          </li>
        </ul>
      </div>

      <div className="box-text p-5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-3">
        <div>
          <p className="text-xs uppercase tracking-wider text-[#1F5C63] dark:text-[#7CC4CB] font-semibold">
            Sistemul slavon de cult și cancelarie
          </p>
          <h3 className="text-lg font-semibold text-[#1F5C63] dark:text-[#7CC4CB] mt-0.5">
            2. Alfabetul slavon (chirilic) — date generale
          </h3>
        </div>
        <ul className="list-disc pl-5 space-y-2 text-[14.5px] text-stone-700 dark:text-[#D2C9BC] leading-[1.64]">
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">Origine:</strong>{' '}
            în sec. IX, frații{' '}
            <strong className="text-stone-900 dark:text-[#F5F1EA]">
              <HighlightText text="Chiril și Metodiu" query={highlightTerm} />
            </strong>{' '}
            creează alfabetul <strong className="text-stone-900 dark:text-[#F5F1EA]">glagolitic</strong>{' '}
            pentru traducerea textelor sfinte în slavonă; ucenicii lor (în Primul
            Țarat Bulgar) alcătuiesc <strong className="text-stone-900 dark:text-[#F5F1EA]">alfabetul chirilic</strong>{' '}
            pe baza majusculelor grecești (unciala greacă), completate cu semne
            pentru sunetele slave specifice.
          </li>
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">Inventar:</strong>{' '}
            alfabetul chirilic vechi cuprindea aprox.{' '}
            <strong className="tabular-nums text-stone-900 dark:text-[#F5F1EA]">43–44 de litere</strong>{' '}
            (fiecare literă avea o denumire proprie — <em>Az, Buche, Vede...</em>{' '}
            — și o valoare numerică).
          </li>
          <li>
            <strong className="text-stone-900 dark:text-[#F5F1EA]">Adaptarea românească:</strong>{' '}
            folosit din sec. X în slavonă și din sec. XVI pentru limba română (
            <em>Scrisoarea lui Neacșu</em>,{' '}
            <span className="tabular-nums">1521</span>; tipăriturile lui{' '}
            <HighlightText text="Coresi" query={highlightTerm} />,{' '}
            <span className="tabular-nums">1561</span>), a fost completat cu semne
            necesare foneticii românești: <strong className="font-mono">џ</strong>{' '}
            (<em>ge/gi</em>), <strong className="font-mono">ꙟ / ѫ</strong> (<em>în/î</em>),{' '}
            <strong className="font-mono">ъ</strong> (<em>ă</em>).
          </li>
        </ul>
      </div>
    </div>

    {/* Alfabetul latin: literele si citirea */}
    <section className="mt-8 pt-6 border-t border-stone-200 dark:border-[#36302B]">
      <h3 className="text-lg sm:text-xl font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
        Alfabetul latin — inventarul literelor și reguli de citire
      </h3>
      <div className="mt-3 box-text p-4 rounded-lg bg-[#FAF6ED] dark:bg-[#26211A] border border-stone-200 dark:border-[#38322D]">
        <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-[#A39A8E] font-semibold">
          Literele alfabetului latin clasic (23) + completări moderne
        </p>
        <p className="mt-1.5 font-display text-base sm:text-lg tracking-wide text-stone-900 dark:text-[#F5F1EA] leading-relaxed">
          A · B · C · D · E · F · G · H · I · K · L · M · N · O · P · Q · R · S · T · V · X · Y · Z
        </p>
        <p className="mt-1.5 text-xs sm:text-sm text-stone-600 dark:text-[#B8B0A4]">
          Completate ulterior cu <strong>J</strong>, <strong>U</strong>,{' '}
          <strong>W</strong> (26 de litere latine internaționale) și cu
          diacriticele românești <strong>Ă, Â, Î, Ș, Ț</strong> (31 de litere).
        </p>
      </div>

      <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-3.5">
        {LATIN_READING_NOTES.map((item) => (
          <div
            key={item.grapheme}
            className="box-text p-4 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] space-y-1"
          >
            <div className="font-display text-base font-semibold text-[#681925] dark:text-[#EDA3AE]">
              <HighlightText text={item.grapheme} query={highlightTerm} />
            </div>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-[#D2C9BC]">
              <strong className="text-stone-900 dark:text-[#F5F1EA]">Citire clasică:</strong>{' '}
              {item.classicalReading}
            </p>
            <p className="text-xs sm:text-sm text-stone-700 dark:text-[#D2C9BC]">
              <strong className="text-stone-900 dark:text-[#F5F1EA]">În română:</strong>{' '}
              {item.romanianEvolution}
            </p>
            <p className="text-xs font-mono text-[#1F5C63] dark:text-[#7CC4CB] pt-1">
              Ex.: {item.example}
            </p>
          </div>
        ))}
      </div>
    </section>

    {/* Alfabetul slavon/chirilic: tabel complet cu citire si echivalente */}
    <section className="mt-8 pt-6 border-t border-stone-200 dark:border-[#36302B]">
      <h3 className="text-lg sm:text-xl font-semibold text-[#1F5C63] dark:text-[#7CC4CB]">
        Literele alfabetului slavon (chirilic) — cum se citesc și echivalențele
        cu alfabetul latin
      </h3>
      <p className="text-sm text-stone-700 dark:text-[#D2C9BC] mt-1.5 max-w-4xl">
        Tabelul de mai jos reunește literele principale ale alfabetului chirilic
        slavon și românesc vechi, denumirea tradițională, citirea fonetică și
        corespondentul lor în alfabetul latin:
      </p>

      <div className="mt-4 overflow-x-auto rounded-lg border border-stone-200 dark:border-[#38322D]">
        <table className="w-full text-left border-collapse text-xs sm:text-sm">
          <thead>
            <tr className="bg-[#EFE7D6] dark:bg-[#2A231B] text-stone-900 dark:text-[#F5F1EA] border-b border-stone-300 dark:border-[#4A423B]">
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Literă chirilică
              </th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Denumire slavonă
              </th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Cum se citește
              </th>
              <th className="py-2.5 px-3 font-semibold whitespace-nowrap">
                Echivalent latin
              </th>
              <th className="py-2.5 px-3 font-semibold">
                Observații și exemple
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-200 dark:divide-[#36302B]">
            {SLAVONIC_ALPHABET_EQUIVALENCES.map((row) => (
              <tr
                key={`${row.slavonicName}-${row.cyrillic}`}
                className="bg-white dark:bg-[#1C1917] odd:bg-[#FBF9F5] dark:odd:bg-[#221E1B]"
              >
                <td className="py-2 px-3 font-serif text-base sm:text-lg font-semibold text-[#681925] dark:text-[#EDA3AE] whitespace-nowrap">
                  {row.cyrillic}
                </td>
                <td className="py-2 px-3 font-medium text-stone-900 dark:text-[#F5F1EA] whitespace-nowrap">
                  <HighlightText text={row.slavonicName} query={highlightTerm} />
                </td>
                <td className="py-2 px-3 font-mono text-stone-800 dark:text-[#E5DFD5] whitespace-nowrap">
                  {row.reading}
                </td>
                <td className="py-2 px-3 font-semibold text-[#1F5C63] dark:text-[#7CC4CB] whitespace-nowrap">
                  {row.latinEquivalent}
                </td>
                <td className="py-2 px-3 text-stone-600 dark:text-[#B8B0A4]">
                  {row.notes || '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>

    {/* Echivalente practice intre grafii */}
    <div className="mt-6 box-text p-5 rounded-lg bg-[#EAF4F5] dark:bg-[#17292B] border border-[#B3D2D6] dark:border-[#2E595F] space-y-2.5">
      <strong className="text-sm font-semibold text-[#1F5C63] dark:text-[#7CC4CB] block">
        Echivalențe rapide în textele românești vechi (Coresi 1561 vs. Luca Stroci 1593 vs. azi):
      </strong>
      <ul className="list-disc pl-5 space-y-1.5 text-sm text-stone-800 dark:text-[#E5DFD5]">
        <li>
          Sunetul <strong>[ș]</strong>: chirilic <strong className="font-mono">ш</strong> (<em>ещи</em>) =
          latin timpuriu <strong className="font-mono">ss</strong> (<em>assa</em>) = modern{' '}
          <strong className="font-mono">ș</strong> (<em>așa</em>).
        </li>
        <li>
          Sunetul <strong>[č] (ce/ci)</strong>: chirilic <strong className="font-mono">ч</strong> (<em>че</em>) =
          latin timpuriu <strong className="font-mono">cz</strong> (<em>aducze, veczij</em>) = modern{' '}
          <strong className="font-mono">c + e/i</strong> (<em>aduce, vecii</em>).
        </li>
        <li>
          Sunetul <strong>[ț]</strong>: chirilic <strong className="font-mono">ц</strong> (<em>ꙟпъръцїѧ</em>) =
          latin timpuriu <strong className="font-mono">c / ci</strong> (<em>inperecia, secioase</em>) = modern{' '}
          <strong className="font-mono">ț</strong> (<em>împărăția, sățioase</em>).
        </li>
        <li>
          Sunetul <strong>[î/â]</strong>: chirilic <strong className="font-mono">ꙟ / ѫ / ъ</strong> =
          latin timpuriu <strong className="font-mono">i / e / â</strong> (<em>pemint</em>) = modern{' '}
          <strong className="font-mono">î / â</strong> (<em>pământ</em>).
        </li>
      </ul>
    </div>
  </article>
);

export const SectionDictionar: React.FC<SectionProps> = ({
  highlightTerm,
  searchBar,
  onNavigateToEntry,
}) => {
  const half = Math.ceil(DICTIONARY_ENTRIES.length / 2);
  const col1 = DICTIONARY_ENTRIES.slice(0, half);
  const col2 = DICTIONARY_ENTRIES.slice(half);

  const renderColumn = (entries: typeof DICTIONARY_ENTRIES) => (
    <div className="space-y-3">
      {entries.map((entry) => (
        <div
          key={entry.term}
          className="box-text p-3.5 rounded-lg bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D]"
        >
          <p className="no-indent text-[15px] text-stone-800 dark:text-[#E5DFD5] leading-[1.66] text-left">
            <button
              type="button"
              onClick={() => onNavigateToEntry?.(entry)}
              className="font-semibold text-[#681925] dark:text-[#EDA3AE] underline decoration-[#681925]/40 dark:decoration-[#EDA3AE]/40 underline-offset-2 hover:decoration-[#681925] dark:hover:decoration-[#EDA3AE] hover:text-[#4E111B] dark:hover:text-[#F9C6CE] transition-colors cursor-pointer text-left"
            >
              <HighlightText text={entry.term} query={highlightTerm} />
            </button>
            {' — '}
            <HighlightText text={entry.definition} query={highlightTerm} />
          </p>
        </div>
      ))}
    </div>
  );

  return (
    <article
      id="sec-dictionar"
      className="bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-4 sm:p-8 shadow-xs transition-colors"
    >
      <div className="pb-4 border-b border-stone-200 dark:border-[#36302B] text-center">
        <h2 className="text-[clamp(1.2rem,2.6vw,1.65rem)] font-semibold text-[#681925] dark:text-[#EDA3AE] text-center">
          Dicționar
        </h2>
        {searchBar}
      </div>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {renderColumn(col1)}
        {renderColumn(col2)}
      </div>
    </article>
  );
};

export const renderSectionById = (
  id: SectionId,
  highlightTerm?: string,
  diagram?: React.ReactNode,
  searchBar?: React.ReactNode,
  onNavigateToEntry?: (entry: DictionaryEntry) => void
): React.ReactNode => {
  switch (id) {
    case 'sec-teritoriu':
      return (
        <SectionTeritoriu
          highlightTerm={highlightTerm}
          diagram={diagram}
          searchBar={searchBar}
        />
      );
    case 'sec-rosetti':
      return (
        <SectionRosetti
          highlightTerm={highlightTerm}
          searchBar={searchBar}
        />
      );
    case 'sec-straturi':
      return (
        <SectionStraturi
          highlightTerm={highlightTerm}
          diagram={diagram}
          searchBar={searchBar}
        />
      );
    case 'sec-parasirea':
      return (
        <SectionParasirea
          highlightTerm={highlightTerm}
          diagram={diagram}
          searchBar={searchBar}
        />
      );
    case 'sec-dialecte':
      return (
        <SectionDialecte
          highlightTerm={highlightTerm}
          searchBar={searchBar}
        />
      );
    case 'sec-cronicari':
      return (
        <SectionCronicari
          highlightTerm={highlightTerm}
          searchBar={searchBar}
        />
      );
    case 'sec-alfabete':
      return (
        <SectionAlfabete
          highlightTerm={highlightTerm}
          searchBar={searchBar}
        />
      );
    case 'sec-dictionar':
      return (
        <SectionDictionar
          highlightTerm={highlightTerm}
          searchBar={searchBar}
          onNavigateToEntry={onNavigateToEntry}
        />
      );
    default:
      return null;
  }
};
