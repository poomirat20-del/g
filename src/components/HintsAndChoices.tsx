import { ArrowRight, CheckCircle2, Eye, Lightbulb, XCircle } from 'lucide-react';
import {
  ERAS,
  EraId,
  HINT_LEVEL_LABELS,
  TechQuestion,
  potentialScoreByHints,
} from '../data/questions';

interface HintsAndChoicesProps {
  question: TechQuestion;
  questionIndex: number;
  totalQuestions: number;
  isRevealed: boolean;
  openedHints: number[];
  selectedEraId: EraId | null;
  scoreEarned: number | null;
  onUnlockHint: (hintIndex: number) => void;
  onSelectAnswer: (eraId: EraId) => void;
  onNextQuestion: () => void;
}

const HINT_ACCENTS = [
  { unlockedBg: 'bg-[#EFF6FF] border-[#93C5FD]', labelColor: 'text-[#1D4ED8]', btnBg: 'bg-[#2563EB] hover:bg-[#1D4ED8] text-white' },
  { unlockedBg: 'bg-[#ECFEFF] border-[#67E8F9]', labelColor: 'text-[#0369A1]', btnBg: 'bg-[#0284C7] hover:bg-[#0369A1] text-white' },
  { unlockedBg: 'bg-[#FEFCE8] border-[#FDE047]', labelColor: 'text-[#A16207]', btnBg: 'bg-[#FACC15] hover:bg-[#EAB308] text-[#0F294A]' },
  { unlockedBg: 'bg-[#FFF7ED] border-[#FDBA74]', labelColor: 'text-[#C2410C]', btnBg: 'bg-[#F59E0B] hover:bg-[#D97706] text-[#0F294A]' },
  { unlockedBg: 'bg-[#F0F9FF] border-[#38BDF8]', labelColor: 'text-[#0C4A6E]', btnBg: 'bg-[#0EA5E9] hover:bg-[#0284C7] text-white' },
];

export function HintsAndChoices({
  question,
  questionIndex,
  totalQuestions,
  isRevealed,
  openedHints,
  selectedEraId,
  scoreEarned,
  onUnlockHint,
  onSelectAnswer,
  onNextQuestion,
}: HintsAndChoicesProps) {
  const isAnswered = selectedEraId !== null;
  const isCorrect = selectedEraId === question.eraId;
  const hintsUsed = openedHints.length;
  const currentPotential = potentialScoreByHints(hintsUsed);
  const nextPotential = potentialScoreByHints(Math.min(5, hintsUsed + 1));
  const correctEraObj = ERAS.find((e) => e.id === question.eraId);

  return (
    <div className="flex flex-col gap-5">
      {/* 5-Level Free-Choice Hint Box */}
      <section className="bg-white border-2 border-[#93C5FD] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-3.5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-lg font-bold text-[#0F294A] flex items-center gap-2">
              <Lightbulb className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>คำใบ้ 5 ข้อ (เลือกเปิดข้อไหนก็ได้)</span>
            </h2>
            <p className="text-xs text-[#475569] mt-0.5 tabular-nums">
              เปิดแล้ว {hintsUsed} / 5 คำใบ้ · ตอบถูกตอนนี้ได้{' '}
              <strong className="text-[#1D4ED8]">{currentPotential} คะแนน</strong>
            </p>
          </div>
        </div>

        {hintsUsed < 5 && !isAnswered && (
          <div className="text-xs sm:text-sm text-[#1E3A8A] bg-[#EFF6FF] border border-[#BFDBFE] rounded-xl px-3.5 py-2 tabular-nums">
            กดเลือกเปิดคำใบ้ข้อที่สนใจได้ทันที (เปิดเพิ่ม 1 ข้อ คะแนนข้อนี้จะเป็น{' '}
            <strong>{nextPotential} คะแนน</strong>)
          </div>
        )}

        {/* Hint Cards List - Click any hint to open */}
        <div className="flex flex-col gap-2.5">
          {question.hints.map((hintText, idx) => {
            const isUnlocked = openedHints.includes(idx);
            const accent = HINT_ACCENTS[idx];

            return isUnlocked ? (
              <div
                key={idx}
                className={`animate-hint-reveal rounded-xl border-2 px-3.5 py-3 ${accent.unlockedBg}`}
              >
                <div className={`text-xs font-bold mb-1 ${accent.labelColor}`}>
                  {HINT_LEVEL_LABELS[idx]}
                </div>
                <p className="text-sm text-[#0F294A] leading-relaxed font-medium">{hintText}</p>
              </div>
            ) : (
              <button
                key={idx}
                type="button"
                disabled={isAnswered}
                onClick={() => onUnlockHint(idx)}
                className="w-full min-h-[46px] rounded-xl border border-[#BFDBFE] bg-[#F8FBFF] hover:bg-[#EFF6FF] hover:border-[#3B82F6] disabled:opacity-60 disabled:cursor-not-allowed px-3.5 py-2.5 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
              >
                <span className="text-xs sm:text-sm font-semibold text-[#1E3A8A]">
                  {HINT_LEVEL_LABELS[idx]}
                </span>
                <span
                  className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-display font-semibold whitespace-nowrap shrink-0 ${accent.btnBg}`}
                >
                  <Eye className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                  <span>เปิดคำใบ้</span>
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* 9-Era Answer Choices */}
      <section className="bg-white border-2 border-[#93C5FD] rounded-2xl p-4 sm:p-5 shadow-sm flex flex-col gap-3.5">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-display text-lg font-bold text-[#0F294A]">
            ทายยุคของเทคโนโลยีนี้
          </h2>
          <span className="text-xs font-medium text-[#0284C7] whitespace-nowrap shrink-0">
            เลือกได้ 1 ครั้ง
          </span>
        </div>

        {!isRevealed && !isAnswered && (
          <div className="rounded-xl bg-[#FEF08A] border border-[#EAB308] px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-[#713F12]">
            กรุณากดเปิดป้ายภาพปริศนาด้านซ้ายอย่างน้อย 1 ป้ายก่อน จึงจะสามารถเลือกคำตอบได้
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {ERAS.map((era) => {
            const isSelected = selectedEraId === era.id;
            const isCorrectEra = era.id === question.eraId;

            let buttonStyle =
              'bg-[#F0F7FF] hover:bg-[#DBEAFE] border-[#93C5FD] hover:border-[#2563EB] text-[#0F294A]';
            let statusBadge: 'correct' | 'wrong' | null = null;

            if (isAnswered) {
              if (isCorrectEra) {
                buttonStyle = 'bg-[#ECFDF5] border-[#059669] text-[#065F46] ring-2 ring-[#10B981]';
                statusBadge = 'correct';
              } else if (isSelected && !isCorrectEra) {
                buttonStyle = 'bg-[#FEF2F2] border-[#DC2626] text-[#991B1B] ring-2 ring-[#EF4444]';
                statusBadge = 'wrong';
              } else {
                buttonStyle = 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8] opacity-75';
              }
            } else if (!isRevealed) {
              buttonStyle = 'bg-[#F1F5F9] border-[#E2E8F0] text-[#94A3B8] opacity-75';
            }

            return (
              <button
                key={era.id}
                type="button"
                disabled={!isRevealed || isAnswered}
                onClick={() => onSelectAnswer(era.id)}
                className={`min-h-[52px] px-3.5 py-2.5 rounded-xl border-2 text-left transition-all flex items-center justify-between gap-2 cursor-pointer disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8] ${buttonStyle}`}
              >
                <span className="font-display font-semibold text-sm sm:text-[15px] leading-snug">
                  <span className="tabular-nums text-[#1D4ED8] mr-1">{era.order}.</span>
                  {era.name}
                </span>

                {statusBadge === 'correct' && (
                  <CheckCircle2 className="w-4 h-4 text-[#059669] shrink-0" aria-label="คำตอบที่ถูกต้อง" />
                )}
                {statusBadge === 'wrong' && (
                  <XCircle className="w-4 h-4 text-[#DC2626] shrink-0" aria-label="คำตอบที่เลือกผิด" />
                )}
              </button>
            );
          })}
        </div>

        {/* Immediate Answer Explanation + Next Button */}
        {isAnswered && (
          <div
            className={`animate-feedback-pop mt-1 rounded-xl border-2 p-4 flex flex-col gap-3 ${
              isCorrect
                ? 'bg-[#ECFDF5] border-[#34D399] text-[#064E3B]'
                : 'bg-[#FEF2F2] border-[#F87171] text-[#7F1D1D]'
            }`}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2 font-display font-bold text-base sm:text-lg">
                {isCorrect ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" aria-hidden="true" />
                    <span>ตอบถูกต้อง!</span>
                  </>
                ) : (
                  <>
                    <XCircle className="w-5 h-5 text-[#DC2626] shrink-0" aria-hidden="true" />
                    <span>ยังไม่ถูกต้อง</span>
                  </>
                )}
              </div>

              <span className="font-display font-bold text-base tabular-nums">
                +{scoreEarned ?? 0} คะแนน
              </span>
            </div>

            <div className="text-sm leading-relaxed space-y-1">
              <p className="font-semibold">
                เฉลย: {question.techName} · อยู่ใน {correctEraObj?.name}
              </p>
              <p className="opacity-95">{question.explanation}</p>
            </div>

            <button
              type="button"
              onClick={onNextQuestion}
              className="w-full min-h-[50px] mt-1 py-2.5 px-5 rounded-xl bg-[#1D4ED8] hover:bg-[#1E40AF] text-white font-display font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FACC15]"
            >
              <span>
                {questionIndex + 1 < totalQuestions ? 'ข้อถัดไป' : 'ดูสรุปคะแนนทั้งหมด'}
              </span>
              <ArrowRight className="w-5 h-5 shrink-0" aria-hidden="true" />
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
