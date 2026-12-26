import React, { useState } from 'react';
import { ArrowRight, BookOpen, ScrollText, Compass } from 'lucide-react';
import { NAV_ITEMS, SectionId } from '../data/romanianHistoryData';

import epigrafieImg from '../assets/images/origini_epigrafie_dacia_1797441493214.jpg';
import tiparituriImg from '../assets/images/tiparituri_coresi_manuscris_1797441494402.jpg';
import croniciImg from '../assets/images/cronici_dunare_pergament_1797441495393.jpg';

interface HomeLandingProps {
  onSelectSection: (sectionId: SectionId) => void;
}

interface VisualPlate {
  id: string;
  title: string;
  caption: string;
  imageSrc: string;
  targetSection: SectionId;
  fallbackIcon: 'epigraphy' | 'printing' | 'chronicle';
}

const VISUAL_PLATES: VisualPlate[] = [
  {
    id: 'plate-epigrafie',
    title: 'Epigrafia daco-romană și substratul',
    caption: 'Inscripție latină din Dacia romană și vas ceramic autohton',
    imageSrc: epigrafieImg,
    targetSection: 'sec-straturi',
    fallbackIcon: 'epigraphy',
  },
  {
    id: 'plate-tiparituri',
    title: 'Primele tipărituri și texte românești',
    caption: 'Tiparnița lui Coresi (1561) și textele vechi în alfabet latin (1593)',
    imageSrc: tiparituriImg,
    targetSection: 'sec-dialecte',
    fallbackIcon: 'printing',
  },
  {
    id: 'plate-cronici',
    title: 'Cronicile și harta spațiului carpato-dunărean',
    caption: 'Letopisețele secolelor XVII–XVIII despre originea și unitatea limbii',
    imageSrc: croniciImg,
    targetSection: 'sec-cronicari',
    fallbackIcon: 'chronicle',
  },
];

export const HomeLanding: React.FC<HomeLandingProps> = ({ onSelectSection }) => {
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  const renderFallbackIcon = (kind: VisualPlate['fallbackIcon']) => {
    if (kind === 'epigraphy') {
      return <Compass className="w-8 h-8 text-[#8B2635] dark:text-[#EDA3AE]" />;
    }
    if (kind === 'printing') {
      return <BookOpen className="w-8 h-8 text-[#1F5C63] dark:text-[#7CC4CB]" />;
    }
    return <ScrollText className="w-8 h-8 text-[#9B6B1E] dark:text-[#ECC781]" />;
  };

  return (
    <div className="space-y-8">
      {/* Main Split: 2-Column Vertical Numbered Navigation + Visual Showcase */}
      <section
        aria-label="Cuprins interactiv"
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch"
      >
        {/* Left Zone: Numbered 2-Column Vertical Buttons */}
        <div className="lg:col-span-7 bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl p-5 sm:p-7 flex flex-col justify-center transition-colors">
          <div className="grid grid-cols-1 sm:grid-cols-2 sm:grid-flow-col sm:grid-rows-5 gap-3">
            {NAV_ITEMS.map((item) => {
              const baseBtn =
                'group w-full min-w-0 min-h-[54px] px-3.5 py-3 rounded-xl border text-center grid grid-cols-[16px_1fr_16px] items-center gap-2 transition-all duration-150 cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]';

              const themeClasses = item.isUtility
                ? 'bg-[#FBF3E2] dark:bg-[#2B2317] border-[#DFC088] dark:border-[#6A5127] text-[#6B470C] dark:text-[#F0CF8E] hover:bg-[#F5E7C8] dark:hover:bg-[#382D1D] hover:border-[#B07D2B] dark:hover:border-[#B08439]'
                : 'bg-[#FBF9F5] dark:bg-[#24201D] border-stone-200 dark:border-[#3B342F] text-stone-900 dark:text-[#F5F1EA] hover:bg-[#FBF2F3] dark:hover:bg-[#331E22] hover:border-[#8B2635] dark:hover:border-[#D97A88] hover:text-[#681925] dark:hover:text-[#F7BAC3]';

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectSection(item.id)}
                  className={`${baseBtn} ${themeClasses}`}
                >
                  <span aria-hidden="true" />
                  <span className="text-sm font-semibold leading-snug tracking-normal text-center">
                    {item.shortLabel}
                  </span>
                  <ArrowRight
                    className="w-4 h-4 shrink-0 justify-self-end opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all"
                    aria-hidden="true"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Zone: Lead Visual Plate (Origins of Literature & Language) */}
        <div className="lg:col-span-5 flex flex-col">
          <button
            type="button"
            onClick={() => onSelectSection(VISUAL_PLATES[1].targetSection)}
            className="group flex-1 text-left bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl overflow-hidden hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors flex flex-col cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
          >
            <div className="relative flex-1 min-h-[220px] sm:min-h-[260px] w-full bg-[#EFE7D6] dark:bg-[#26211D] overflow-hidden">
              {brokenImages[VISUAL_PLATES[1].id] ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center gap-3">
                  {renderFallbackIcon(VISUAL_PLATES[1].fallbackIcon)}
                  <span className="font-display text-base font-semibold text-stone-800 dark:text-[#F5F1EA]">
                    {VISUAL_PLATES[1].title}
                  </span>
                </div>
              ) : (
                <img
                  src={VISUAL_PLATES[1].imageSrc}
                  alt={VISUAL_PLATES[1].caption}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [VISUAL_PLATES[1].id]: true,
                    }))
                  }
                  className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                />
              )}
            </div>
            <div className="p-4 sm:p-5 border-t border-stone-200 dark:border-[#36302B]">
              <p className="font-display text-base font-semibold text-[#681925] dark:text-[#EDA3AE]">
                {VISUAL_PLATES[1].title}
              </p>
              <p className="text-xs text-stone-600 dark:text-[#B8B0A4] italic mt-1">
                {VISUAL_PLATES[1].caption}
              </p>
            </div>
          </button>
        </div>
      </section>

      {/* Secondary Curatorial Visual Strip */}
      <section
        aria-label="Mărturii vizuale ale originii limbii și literaturii române"
        className="grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {[VISUAL_PLATES[0], VISUAL_PLATES[2]].map((plate) => (
          <button
            key={plate.id}
            type="button"
            onClick={() => onSelectSection(plate.targetSection)}
            className="group text-left bg-white dark:bg-[#1C1917] border border-stone-200 dark:border-[#36302B] rounded-xl overflow-hidden hover:border-[#8B2635] dark:hover:border-[#D97A88] transition-colors grid grid-cols-1 sm:grid-cols-12 items-stretch cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B2635]"
          >
            <div className="sm:col-span-5 min-h-[160px] bg-[#EFE7D6] dark:bg-[#26211D] overflow-hidden">
              {brokenImages[plate.id] ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-4 text-center gap-2">
                  {renderFallbackIcon(plate.fallbackIcon)}
                </div>
              ) : (
                <img
                  src={plate.imageSrc}
                  alt={plate.caption}
                  draggable={false}
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setBrokenImages((prev) => ({
                      ...prev,
                      [plate.id]: true,
                    }))
                  }
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              )}
            </div>
            <div className="sm:col-span-7 p-4 sm:p-5 flex flex-col justify-center">
              <p className="font-display text-base sm:text-lg font-semibold text-[#681925] dark:text-[#EDA3AE] leading-snug">
                {plate.title}
              </p>
              <p className="text-xs sm:text-sm text-stone-600 dark:text-[#B8B0A4] italic mt-1.5 leading-relaxed">
                {plate.caption}
              </p>
            </div>
          </button>
        ))}
      </section>
    </div>
  );
};
