import { Eye, Layers, Sparkles } from 'lucide-react';
import { TechQuestion } from '../data/questions';
import { TechVisual } from './TechVisual';

interface PuzzleStageProps {
  question: TechQuestion;
  questionNumber: number;
  revealedTiles: number[];
  isAnswered: boolean;
  onRevealTile: (tileNumber: number) => void;
  onRevealAll: () => void;
}

const TILE_NUMBERS = [1, 2, 3, 4, 5, 6, 7, 8, 9];

export function PuzzleStage({
  question,
  questionNumber,
  revealedTiles,
  isAnswered,
  onRevealTile,
  onRevealAll,
}: PuzzleStageProps) {
  const revealedCount = revealedTiles.length;
  const allRevealed = revealedCount === 9;
  const nextTile = TILE_NUMBERS.find((num) => !revealedTiles.includes(num));

  return (
    <div className="bg-white border-2 border-[#93C5FD] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F294A]">
          ภาพปริศนาข้อที่ {questionNumber}
        </h2>
        <span className="text-xs sm:text-sm font-semibold text-[#0284C7] tabular-nums whitespace-nowrap shrink-0">
          เปิดแล้ว {revealedCount} / 9 ป้าย
        </span>
      </div>

      {/* Technology Name Banner: hidden as mystery until answered */}
      <div
        className={`rounded-xl border px-4 py-2.5 flex flex-wrap items-center justify-between gap-2 ${
          isAnswered
            ? 'bg-[#ECFDF5] border-[#34D399]'
            : 'bg-[#FEF9C3] border-[#FDE047]'
        }`}
      >
        <span
          className={`text-xs sm:text-sm font-semibold ${
            isAnswered ? 'text-[#065F46]' : 'text-[#713F12]'
          }`}
        >
          ชื่อเทคโนโลยี
        </span>
        <span className="font-display font-bold text-base sm:text-lg text-[#0F294A]">
          {isAnswered ? question.techName : '??? (ปริศนา · เฉลยเมื่อตอบ)'}
        </span>
      </div>

      {/* 4:3 Puzzle Frame with 3x3 Seamless Edge-to-Edge Tile Grid */}
      <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border-2 border-[#93C5FD] bg-[#0F294A]">
        {/* Render image only once at least 1 tile is opened */}
        {revealedCount > 0 ? (
          <TechVisual question={question} className="w-full h-full" />
        ) : (
          <div className="w-full h-full bg-[#0F294A]" aria-hidden="true" />
        )}

        {/* 3x3 Tile Overlay: zero gaps so unrevealed areas are completely covered */}
        <div
          className={`absolute inset-0 grid grid-cols-3 grid-rows-3 gap-0 p-0 ${
            allRevealed ? 'pointer-events-none' : ''
          }`}
        >
          {TILE_NUMBERS.map((num) => {
            const isTileOpen = revealedTiles.includes(num);
            return (
              <button
                key={num}
                type="button"
                disabled={isTileOpen || isAnswered}
                onClick={() => onRevealTile(num)}
                aria-label={`เปิดป้ายหมายเลข ${num}`}
                className={`relative flex flex-col items-center justify-center border border-[#38BDF8]/35 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15] ${
                  isTileOpen
                    ? 'opacity-0 scale-90 pointer-events-none border-transparent'
                    : 'opacity-100 scale-100 cursor-pointer bg-gradient-to-br from-[#1D4ED8] to-[#0F294A] hover:from-[#2563EB] hover:to-[#1E3A8A] text-white'
                }`}
              >
                <span className="font-display text-xl sm:text-3xl font-bold text-[#FACC15] tabular-nums">
                  {num}
                </span>
                <span className="text-[11px] sm:text-xs font-medium text-[#BAE6FD] mt-0.5">
                  กดเปิด
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tile Controls */}
      {!allRevealed && !isAnswered ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => nextTile && onRevealTile(nextTile)}
            className="min-h-[48px] py-2.5 px-4 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-[#0F294A] font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Layers className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>เปิดป้ายถัดไป (ป้ายที่ {nextTile})</span>
          </button>

          <button
            type="button"
            onClick={onRevealAll}
            className="min-h-[48px] py-2.5 px-4 rounded-xl bg-[#0EA5E9] hover:bg-[#0284C7] text-white font-display font-bold text-sm sm:text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <Eye className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span>เปิดภาพทั้งหมด</span>
          </button>
        </div>
      ) : (
        <div className="rounded-xl bg-[#F0F7FF] border border-[#BFDBFE] px-4 py-3 flex items-center gap-2.5 text-sm text-[#1E3A8A]">
          <Sparkles className="w-4 h-4 text-[#0284C7] shrink-0" aria-hidden="true" />
          <span>
            {isAnswered
              ? 'เปิดภาพครบทุกป้ายแล้ว ดูคำอธิบายเฉลยทางด้านขวาได้เลย'
              : 'เปิดครบทั้ง 9 ป้ายแล้ว! ใช้ข้อมูลจากภาพและคำใบ้เพื่อทายยุคเทคโนโลยี'}
          </span>
        </div>
      )}
    </div>
  );
}
