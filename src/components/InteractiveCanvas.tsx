import React, { useEffect, useRef, useState, useCallback } from 'react';
import { CanvasMode, SectionId } from '../data/romanianHistoryData';

interface HitRegion {
  idx: number;
  x: number;
  y: number;
  w: number;
  h: number;
  target: SectionId;
  subAnchor?: string;
  info: string;
}

interface InteractiveCanvasProps {
  mode: CanvasMode;
  allowMapMode: boolean;
  allowStrataMode: boolean;
  allowTimelineMode: boolean;
  isDark?: boolean;
  onModeChange: (mode: CanvasMode) => void;
  onSelectSection: (sectionId: SectionId, subAnchor?: string) => void;
}

const MODE_LABELS: Record<CanvasMode, { tab: string; title: string }> = {
  map: {
    tab: 'Harta teritoriului & dialectelor',
    title: 'Harta teritoriului de formare, a continuității și a dialectelor',
  },
  strata: {
    tab: 'Straturile limbii române',
    title: 'Arhitectura straturilor limbii române',
  },
  timeline: {
    tab: 'Axa cronologică',
    title: 'Axa cronologică a etnogenezei și influențelor',
  },
};

const DEFAULT_HINT =
  'Atingeți sau puneți cursorul peste elementele de pe schemă pentru detalii și dați clic pentru a deschide secțiunea.';

function wrapTextLines(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number
): string[] {
  const words = text.split(' ');
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const test = current ? `${current} ${word}` : word;
    if (ctx.measureText(test).width <= maxWidth) {
      current = test;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export const InteractiveCanvas: React.FC<InteractiveCanvasProps> = ({
  mode,
  allowMapMode,
  allowStrataMode,
  allowTimelineMode,
  isDark = false,
  onModeChange,
  onSelectSection,
}) => {
  const availableModes: CanvasMode[] = [
    ...(allowMapMode ? (['map'] as CanvasMode[]) : []),
    ...(allowStrataMode ? (['strata'] as CanvasMode[]) : []),
    ...(allowTimelineMode ? (['timeline'] as CanvasMode[]) : []),
  ];
  const effectiveMode: CanvasMode = availableModes.includes(mode)
    ? mode
    : (availableModes[0] ?? 'timeline');

  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const hitRegionsRef = useRef<HitRegion[]>([]);
  const hoveredIdxRef = useRef<number | null>(null);
  const [hoverInfo, setHoverInfo] = useState<string>(DEFAULT_HINT);
  const [isHoveringNode, setIsHoveringNode] = useState<boolean>(false);

  const getDesiredHeight = useCallback(
    (width: number): number => {
      const isCompact = width < 600;
      if (!isCompact) return 370;
      if (effectiveMode === 'map') return 530;
      if (effectiveMode === 'strata') return 336;
      return 500;
    },
    [effectiveMode]
  );

  const drawRoundedRect = (
    ctx: CanvasRenderingContext2D,
    x: number,
    y: number,
    w: number,
    h: number,
    r: number,
    fill: string,
    stroke: string,
    lineWidth = 1.5
  ) => {
    ctx.beginPath();
    if (typeof ctx.roundRect === 'function') {
      ctx.roundRect(x, y, w, h, r);
    } else {
      ctx.rect(x, y, w, h);
    }
    if (fill) {
      ctx.fillStyle = fill;
      ctx.fill();
    }
    if (stroke) {
      ctx.lineWidth = lineWidth;
      ctx.strokeStyle = stroke;
      ctx.stroke();
    }
  };

  const drawScene = useCallback(
    (wOpt?: number, hOpt?: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const w = wOpt || canvas.clientWidth || 320;
      const h = hOpt || canvas.clientHeight || getDesiredHeight(w);
      const isCompact = w < 600;
      const regions: HitRegion[] = [];
      const hoveredIdx = hoveredIdxRef.current;

      const palette = isDark
        ? {
            backdrop: '#181512',
            grid: 'rgba(215, 185, 131, 0.08)',
            titleText: '#F5F1EA',
            subText: '#C9C0B4',
            riverOuter: '#22455C',
            riverInner: '#5BA3C9',
            riverLabel: '#99D1EC',
            bridgeFill: '#D97A88',
            spine: '#D97A88',
            stem: '#D6A85A',
            dotIdle: '#D97A88',
            dotHover: '#ECC781',
            dotRing: '#181512',
            cardIdleFill: '#24201D',
            cardIdleStroke: '#453D37',
            cardHoverFill: '#351E22',
            cardHoverStroke: '#D97A88',
            yearText: '#EDA3AE',
            roseFill: '#331D21',
            roseStroke: '#D97A88',
            amberFill: '#2E2518',
            amberStroke: '#D6A85A',
            tealFill: '#172A2C',
            tealStroke: '#66B7BF',
            substratFill: '#2B241A',
            substratStroke: '#C69D53',
          }
        : {
            backdrop: '#FCF9F2',
            grid: 'rgba(176, 125, 43, 0.08)',
            titleText: '#1C1917',
            subText: '#57534E',
            riverOuter: '#CBE2EE',
            riverInner: '#2B6CB0',
            riverLabel: '#1B4965',
            bridgeFill: '#8B2635',
            spine: '#8B2635',
            stem: '#B07D2B',
            dotIdle: '#8B2635',
            dotHover: '#B07D2B',
            dotRing: '#FFFFFF',
            cardIdleFill: '#FFFFFF',
            cardIdleStroke: '#D6CEBE',
            cardHoverFill: '#F9ECEE',
            cardHoverStroke: '#8B2635',
            yearText: '#8B2635',
            roseFill: '#F9ECEE',
            roseStroke: '#8B2635',
            amberFill: '#FBF3E2',
            amberStroke: '#9B6B1E',
            tealFill: '#E8F3F4',
            tealStroke: '#1F5C63',
            substratFill: '#EFE7D6',
            substratStroke: '#6C5328',
          };

      ctx.clearRect(0, 0, w, h);

      // Archival backdrop + subtle blueprint grid
      ctx.fillStyle = palette.backdrop;
      ctx.fillRect(0, 0, w, h);
      ctx.strokeStyle = palette.grid;
      ctx.lineWidth = 1;
      for (let x = 0; x < w; x += 40) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += 40) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      if (effectiveMode === 'map') {
        const mapBoxesDesktop = [
          {
            x: w * 0.21,
            y: 22,
            w: w * 0.34,
            h: 88,
            title: 'Dacia Romană & Dobrogea (N)',
            sub: 'Colonizare 106–271 · Dialectul dacoromân',
            fill: palette.roseFill,
            stroke: palette.roseStroke,
            target: 'sec-teritoriu' as SectionId,
            info: 'Dacia (106–271) și Dobrogea: nucleul nord-dunărean, unde s-a format dialectul dacoromân.',
          },
          {
            x: w * 0.59,
            y: 26,
            w: w * 0.32,
            h: 76,
            title: 'Teritoriile dacilor liberi',
            sub: 'Zone limitrofe atrase în sfera daco-romană',
            fill: palette.amberFill,
            stroke: palette.amberStroke,
            target: 'sec-teritoriu' as SectionId,
            info: 'Dacii liberi din zonele limitrofe au participat la procesul de geneză a poporului și limbii române.',
          },
          {
            x: w * 0.04,
            y: h * 0.48 + 42,
            w: w * 0.25,
            h: 84,
            title: 'Panonia de Sud & NV Balcani',
            sub: 'Istroromâni → Istria (Croația)',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-dialecte' as SectionId,
            info: 'Din N-V Peninsulei Balcanice, istroromânii au migrat spre peninsula Istria după expansiunea turcilor.',
          },
          {
            x: w * 0.32,
            y: h * 0.48 + 42,
            w: w * 0.3,
            h: 84,
            title: 'Dardania & Moesia Superioară',
            sub: 'Sinteza daco-latină sud-dunăreană',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-rosetti' as SectionId,
            info: 'Provincii dunărene romanizate incluse în definiția genealogică a lui Al. Rosetti.',
          },
          {
            x: w * 0.65,
            y: h * 0.48 + 42,
            w: w * 0.31,
            h: 84,
            title: 'Moesia Inferioară (SE)',
            sub: 'Aromâni & Meglenoromâni (sec. X → sud)',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-dialecte' as SectionId,
            info: 'Aromânii și meglenoromânii coboară spre sudul Peninsulei Balcanice (Grecia, Macedonia, Albania, Bulgaria).',
          },
        ];

        const pad = 12;
        const fullW = w - pad * 2;
        const mapBoxesMobile = [
          {
            x: pad,
            y: 14,
            w: fullW,
            h: 72,
            title: 'Dacia Romană & Dobrogea (N)',
            sub: 'Colonizare 106–271 · Dialectul dacoromân',
            fill: palette.roseFill,
            stroke: palette.roseStroke,
            target: 'sec-teritoriu' as SectionId,
            info: 'Dacia (106–271) și Dobrogea: nucleul nord-dunărean, unde s-a format dialectul dacoromân.',
          },
          {
            x: pad,
            y: 96,
            w: fullW,
            h: 68,
            title: 'Teritoriile dacilor liberi',
            sub: 'Zone limitrofe atrase în sfera daco-romană',
            fill: palette.amberFill,
            stroke: palette.amberStroke,
            target: 'sec-teritoriu' as SectionId,
            info: 'Dacii liberi din zonele limitrofe au participat la procesul de geneză a poporului și limbii române.',
          },
          {
            x: pad,
            y: 244,
            w: fullW,
            h: 72,
            title: 'Panonia de Sud & NV Balcani',
            sub: 'Istroromâni → Istria (Croația)',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-dialecte' as SectionId,
            info: 'Din N-V Peninsulei Balcanice, istroromânii au migrat spre peninsula Istria după expansiunea turcilor.',
          },
          {
            x: pad,
            y: 326,
            w: fullW,
            h: 72,
            title: 'Dardania & Moesia Superioară',
            sub: 'Sinteza daco-latină sud-dunăreană',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-rosetti' as SectionId,
            info: 'Provincii dunărene romanizate incluse în definiția genealogică a lui Al. Rosetti.',
          },
          {
            x: pad,
            y: 408,
            w: fullW,
            h: 72,
            title: 'Moesia Inferioară (SE)',
            sub: 'Aromâni & Meglenoromâni (sec. X → sud)',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-dialecte' as SectionId,
            info: 'Aromânii și meglenoromânii coboară spre sudul Peninsulei Balcanice (Grecia, Macedonia, Albania, Bulgaria).',
          },
        ];

        const midY = isCompact ? 202 : h * 0.48;

        ctx.beginPath();
        ctx.moveTo(w * 0.04, midY - 8);
        ctx.bezierCurveTo(
          w * 0.35,
          midY + 12,
          w * 0.65,
          midY - 14,
          w * 0.96,
          midY + 6
        );
        ctx.lineWidth = isCompact ? 10 : 14;
        ctx.strokeStyle = palette.riverOuter;
        ctx.stroke();

        ctx.lineWidth = 2;
        ctx.strokeStyle = palette.riverInner;
        ctx.stroke();

        ctx.fillStyle = palette.riverLabel;
        ctx.font = isCompact
          ? '600 11px "Fraunces", Georgia, serif'
          : '600 12px "Fraunces", Georgia, serif';
        ctx.fillText(
          isCompact
            ? 'DUNĂREA — ax al romanizării (nu frontieră)'
            : 'DUNĂREA — ax principal al romanizării (NU frontieră etnică sau lingvistică)',
          isCompact ? pad : Math.max(16, w * 0.22),
          midY - 14,
          w - 24
        );

        const bridges = [
          { x: w * (isCompact ? 0.3 : 0.41), label: 'Pod Sucidava' },
          { x: w * (isCompact ? 0.72 : 0.61), label: 'Pod Daphne' },
        ];
        bridges.forEach((b) => {
          ctx.fillStyle = palette.bridgeFill;
          ctx.fillRect(b.x - 4, midY - 9, 8, 18);
          ctx.font = '500 10.5px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(b.label, b.x - 30, midY + 21);
        });

        const boxes = isCompact ? mapBoxesMobile : mapBoxesDesktop;
        boxes.forEach((b, idx) => {
          const isHover = hoveredIdx === idx;
          drawRoundedRect(
            ctx,
            b.x,
            b.y,
            b.w,
            b.h,
            8,
            b.fill,
            b.stroke,
            isHover ? 2.5 : 1.25
          );
          ctx.fillStyle = palette.titleText;
          ctx.font = isCompact
            ? '600 12.5px "Fraunces", Georgia, serif'
            : '600 13px "Fraunces", Georgia, serif';
          ctx.fillText(b.title, b.x + 12, b.y + 24, b.w - 24);
          ctx.fillStyle = palette.subText;
          ctx.font = isCompact
            ? '400 11.5px "Plus Jakarta Sans", system-ui, sans-serif'
            : '400 12px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText(b.sub, b.x + 12, b.y + 44, b.w - 24);
          ctx.fillStyle = b.stroke;
          ctx.font = '600 11px "Plus Jakarta Sans", system-ui, sans-serif';
          ctx.fillText('Deschide secțiunea →', b.x + 12, b.y + b.h - 10);

          regions.push({
            idx,
            x: b.x,
            y: b.y,
            w: b.w,
            h: b.h,
            target: b.target,
            info: b.info,
          });
        });
      } else if (effectiveMode === 'strata') {
        const layers = [
          {
            title: '3. Adstratul / Suprastratul: Limba slavă',
            sub: 'Bilingvism slavo-român · Cuvinte ÎMPRUMUTATE (nu moștenite): babă, boală, drag, muncă...',
            fill: palette.tealFill,
            stroke: palette.tealStroke,
            target: 'sec-straturi' as SectionId,
            subAnchor: 'adstrat',
            info: 'Cea mai importantă influență în constituirea limbii române; cuvinte împrumutate, fără legile fonetice ale latinei.',
          },
          {
            title: '2. Stratul de bază: Limba latină populară (vulgară)',
            sub: 'Structura gramaticală + ~2000 cuvinte moștenite (~500 panromanice, ~100 doar în română)',
            fill: palette.roseFill,
            stroke: palette.roseStroke,
            target: 'sec-straturi' as SectionId,
            subAnchor: 'strat',
            info: 'Latina vorbită de ocupanții romani se suprapune substratului și îl absoarbe; legi fonetice: a+n→â/î, t+i→ț, d+i→dz→z.',
          },
          {
            title: '1. Substratul (componenta autohtonă): Limba traco-dacilor',
            sub: '90 cuvinte certe (40 în fondul principal) · h, ă, ș · comparația cu albaneza (Grigore Brîncuș, 1983)',
            fill: palette.substratFill,
            stroke: palette.substratStroke,
            target: 'sec-straturi' as SectionId,
            subAnchor: 'substrat',
            info: '90 cuvinte certe (baci, barză, brad, Dunăre, bucur), 84–200 propuse prin comparația cu albaneza.',
          },
        ];

        const padX = isCompact ? 12 : Math.max(20, w * 0.05);
        const boxW = w - padX * 2;
        const boxH = isCompact ? 92 : 88;
        const gap = isCompact ? 14 : 18;
        const startY = isCompact ? 16 : 34;

        layers.forEach((l, idx) => {
          const y = startY + idx * (boxH + gap);
          const isHover = hoveredIdx === idx;
          drawRoundedRect(
            ctx,
            padX,
            y,
            boxW,
            boxH,
            10,
            l.fill,
            l.stroke,
            isHover ? 2.5 : 1.25
          );

          if (isCompact) {
            ctx.fillStyle = palette.titleText;
            ctx.font = '600 12.5px "Fraunces", Georgia, serif';
            const titleLines = wrapTextLines(ctx, l.title, boxW - 24).slice(0, 2);
            titleLines.forEach((line, li) => {
              ctx.fillText(line, padX + 12, y + 21 + li * 15);
            });

            ctx.fillStyle = palette.subText;
            ctx.font = '400 11px "Plus Jakarta Sans", system-ui, sans-serif';
            const subOffset = titleLines.length > 1 ? 52 : 39;
            const subLines = wrapTextLines(ctx, l.sub, boxW - 24).slice(0, 2);
            subLines.forEach((line, li) => {
              ctx.fillText(line, padX + 12, y + subOffset + li * 14);
            });
          } else {
            ctx.fillStyle = palette.titleText;
            ctx.font = '600 14.5px "Fraunces", Georgia, serif';
            ctx.fillText(l.title, padX + 18, y + 32, boxW - 36);

            ctx.fillStyle = palette.subText;
            ctx.font = '400 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(l.sub, padX + 18, y + 58, boxW - 36);
          }

          regions.push({
            idx,
            x: padX,
            y,
            w: boxW,
            h: boxH,
            target: l.target,
            subAnchor: 'subAnchor' in l ? l.subAnchor : undefined,
            info: l.info,
          });
        });
      } else {
        const events = [
          {
            year: '106–271',
            label: 'Colonizarea Daciei',
            sub: '165 ani oficiali',
            target: 'sec-parasirea' as SectionId,
            info: '165 de ani de colonizare sistematică oficială în Dacia.',
          },
          {
            year: '271',
            label: 'Retragerea aureliană',
            sub: 'Continuitate dovedită',
            target: 'sec-parasirea' as SectionId,
            info: 'Aurelian retrage armata și administrația; populația rămâne (ceramica, monede Valentinian, poduri).',
          },
          {
            year: '376 / IV–VI',
            label: 'Hunii & Continuitatea',
            sub: 'Peste 100 așezări',
            target: 'sec-parasirea' as SectionId,
            info: 'Invazia hunilor (376) și urme romane din sec. IV–VI.',
          },
          {
            year: 'Sec. VI',
            label: 'Româna comună',
            sub: 'Protoromână / Străromână',
            target: 'sec-dialecte' as SectionId,
            info: 'Limba română era formată în aspectul ei inițial în sec. VI.',
          },
          {
            year: 'Sec. IX–X',
            label: 'Slavi S & Dialecte',
            sub: '4 dialecte (sec. X)',
            target: 'sec-dialecte' as SectionId,
            info: 'Stabilirea slavilor la S și plecarea strămoșilor aromânilor sparg unitatea românei comune.',
          },
          {
            year: 'Sec. XVII–XVIII',
            label: 'Cronicarii români',
            sub: 'Latinitate & unitate',
            target: 'sec-cronicari' as SectionId,
            info: 'Grigore Ureche, Miron Costin, Constantin Cantacuzino și Dimitrie Cantemir afirmă latinitatea și unitatea de limbă și neam.',
          },
        ];

        if (isCompact) {
          const spineX = 24;
          const topY = 26;
          const bottomY = h - 30;

          ctx.beginPath();
          ctx.moveTo(spineX, topY);
          ctx.lineTo(spineX, bottomY);
          ctx.lineWidth = 3;
          ctx.strokeStyle = palette.spine;
          ctx.stroke();

          const cardX = 46;
          const cardW = w - cardX - 12;
          const cardH = 64;
          const stepY = (bottomY - topY) / (events.length - 1);

          events.forEach((ev, idx) => {
            const cy = topY + idx * stepY;
            const cardY = Math.max(8, Math.min(h - cardH - 8, cy - cardH / 2));
            const isHover = hoveredIdx === idx;

            ctx.beginPath();
            ctx.moveTo(spineX, cy);
            ctx.lineTo(cardX, cy);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = palette.stem;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(spineX, cy, isHover ? 7.5 : 5.5, 0, Math.PI * 2);
            ctx.fillStyle = isHover ? palette.dotHover : palette.dotIdle;
            ctx.fill();
            ctx.strokeStyle = palette.dotRing;
            ctx.lineWidth = 2;
            ctx.stroke();

            drawRoundedRect(
              ctx,
              cardX,
              cardY,
              cardW,
              cardH,
              8,
              isHover ? palette.cardHoverFill : palette.cardIdleFill,
              isHover ? palette.cardHoverStroke : palette.cardIdleStroke,
              isHover ? 2 : 1.1
            );

            ctx.fillStyle = palette.yearText;
            ctx.font = '600 11px "IBM Plex Mono", monospace';
            ctx.fillText(ev.year, cardX + 10, cardY + 20, cardW - 20);

            ctx.fillStyle = palette.titleText;
            ctx.font = '600 12.5px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(ev.label, cardX + 10, cardY + 38, cardW - 20);

            ctx.fillStyle = palette.subText;
            ctx.font = '400 11px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(ev.sub, cardX + 10, cardY + 54, cardW - 20);

            regions.push({
              idx,
              x: cardX,
              y: cardY,
              w: cardW,
              h: cardH,
              target: ev.target,
              info: ev.info,
            });
          });
        } else {
          const lineY = h * 0.48;
          const left = 56;
          const right = w - 56;

          ctx.beginPath();
          ctx.moveTo(left, lineY);
          ctx.lineTo(right, lineY);
          ctx.lineWidth = 3;
          ctx.strokeStyle = palette.spine;
          ctx.stroke();

          const step = (right - left) / (events.length - 1);
          events.forEach((ev, idx) => {
            const cx = left + idx * step;
            const isUp = idx % 2 === 0;
            const cardW = Math.min(182, step + 34);
            const cardH = 78;
            const cardX = Math.max(8, Math.min(w - cardW - 8, cx - cardW / 2));
            const cardY = isUp ? lineY - cardH - 28 : lineY + 28;
            const isHover = hoveredIdx === idx;

            ctx.beginPath();
            ctx.moveTo(cx, lineY);
            ctx.lineTo(cx, isUp ? cardY + cardH : cardY);
            ctx.lineWidth = 1.5;
            ctx.strokeStyle = palette.stem;
            ctx.stroke();

            ctx.beginPath();
            ctx.arc(cx, lineY, isHover ? 8.5 : 6.5, 0, Math.PI * 2);
            ctx.fillStyle = isHover ? palette.dotHover : palette.dotIdle;
            ctx.fill();
            ctx.strokeStyle = palette.dotRing;
            ctx.lineWidth = 2;
            ctx.stroke();

            drawRoundedRect(
              ctx,
              cardX,
              cardY,
              cardW,
              cardH,
              8,
              isHover ? palette.cardHoverFill : palette.cardIdleFill,
              isHover ? palette.cardHoverStroke : palette.cardIdleStroke,
              isHover ? 2.2 : 1.1
            );

            ctx.fillStyle = palette.yearText;
            ctx.font = '600 12px "IBM Plex Mono", monospace';
            ctx.fillText(ev.year, cardX + 10, cardY + 22, cardW - 20);

            ctx.fillStyle = palette.titleText;
            ctx.font = '600 12px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(ev.label, cardX + 10, cardY + 42, cardW - 20);

            ctx.fillStyle = palette.subText;
            ctx.font = '400 11px "Plus Jakarta Sans", system-ui, sans-serif';
            ctx.fillText(ev.sub, cardX + 10, cardY + 60, cardW - 20);

            regions.push({
              idx,
              x: cardX,
              y: cardY,
              w: cardW,
              h: cardH,
              target: ev.target,
              info: ev.info,
            });
          });
        }
      }

      hitRegionsRef.current = regions;
    },
    [effectiveMode, getDesiredHeight, isDark]
  );

  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    const w = Math.max(220, Math.floor(rect.width));
    const h = getDesiredHeight(w);

    canvas.width = w * dpr;
    canvas.height = h * dpr;
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;

    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    drawScene(w, h);
  }, [drawScene, getDesiredHeight]);

  useEffect(() => {
    resizeCanvas();
    const observer = new ResizeObserver(() => resizeCanvas());
    if (containerRef.current) {
      observer.observe(containerRef.current);
    }
    window.addEventListener('resize', resizeCanvas);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [resizeCanvas]);

  useEffect(() => {
    hoveredIdxRef.current = null;
    setHoverInfo(DEFAULT_HINT);
    setIsHoveringNode(false);
    resizeCanvas();
  }, [effectiveMode, isDark, resizeCanvas]);

  const findHit = (mx: number, my: number): HitRegion | null => {
    return (
      hitRegionsRef.current.find(
        (r) => mx >= r.x && mx <= r.x + r.w && my >= r.y && my <= r.y + r.h
      ) || null
    );
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const hit = findHit(e.clientX - rect.left, e.clientY - rect.top);
    const nextIdx = hit ? hit.idx : null;

    if (nextIdx !== hoveredIdxRef.current) {
      hoveredIdxRef.current = nextIdx;
      setIsHoveringNode(Boolean(hit));
      setHoverInfo(hit ? hit.info : DEFAULT_HINT);
      drawScene();
    }
  };

  const handleMouseLeave = () => {
    if (hoveredIdxRef.current !== null) {
      hoveredIdxRef.current = null;
      setIsHoveringNode(false);
      setHoverInfo(DEFAULT_HINT);
      drawScene();
    }
  };

  const handleClick = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const hit = findHit(e.clientX - rect.left, e.clientY - rect.top);
    if (hit) {
      setHoverInfo(hit.info);
      onSelectSection(hit.target, hit.subAnchor);
    }
  };

  if (availableModes.length === 0) {
    return null;
  }

  return (
    <section
      aria-label="Schemă vizuală interactivă"
      className="mt-5 bg-[#FBF9F5] dark:bg-[#24201D] border border-stone-200 dark:border-[#38322D] rounded-xl p-3.5 sm:p-5 transition-colors"
    >
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-3 sm:gap-4 pb-3.5 sm:pb-4 border-b border-stone-200 dark:border-[#38322D]">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-[#A39A8E] font-medium">
            Diagramă interactivă sincronizată
          </p>
          <h2 className="text-base sm:text-xl font-semibold text-[#681925] dark:text-[#EDA3AE] mt-0.5 leading-snug">
            {MODE_LABELS[effectiveMode].title}
          </h2>
        </div>

        <div
          className="flex flex-wrap items-center gap-1.5 p-1.5 bg-[#F4EFE6] dark:bg-[#181512] rounded-lg border border-stone-200 dark:border-[#38322D]"
          role="tablist"
          aria-label="Moduri schemă vizuală"
        >
          {availableModes.map((m) => {
            const active = effectiveMode === m;
            return (
              <button
                key={m}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onModeChange(m)}
                className={`min-h-[40px] px-3 py-2 text-xs font-semibold rounded-md transition-colors cursor-pointer touch-manipulation focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1F5C63] ${
                  active
                    ? 'bg-[#1F5C63] dark:bg-[#27757E] text-white shadow-xs'
                    : 'text-stone-700 dark:text-[#D4CCC0] hover:text-stone-900 dark:hover:text-white hover:bg-white/60 dark:hover:bg-[#2A2521]'
                }`}
              >
                {MODE_LABELS[m].tab}
              </button>
            );
          })}
        </div>
      </div>

      <div
        ref={containerRef}
        className="mt-4 w-full max-w-full border border-stone-200 dark:border-[#38322D] rounded-lg overflow-hidden bg-[#FCF9F2] dark:bg-[#181512]"
      >
        <canvas
          ref={canvasRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onClick={handleClick}
          className={`block w-full touch-manipulation ${
            isHoveringNode ? 'cursor-pointer' : 'cursor-default'
          }`}
        />
      </div>

      <div className="mt-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-stone-600 dark:text-[#B8B0A4]">
        <p className="font-medium text-stone-700 dark:text-[#D4CCC0] leading-relaxed">
          {hoverInfo}
        </p>
      </div>
    </section>
  );
};
