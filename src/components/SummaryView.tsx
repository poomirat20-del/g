import { Award, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { ERAS, TechQuestion } from '../data/questions';

export interface QuestionResult {
  question: TechQuestion;
  selectedEraId: string;
  correctEraId: string;
  hintsUsed: number;
  scoreEarned: number;
  isCorrect: boolean;
}

interface SummaryViewProps {
  results: QuestionResult[];
  totalScore: number;
  maxScore: number;
  onRestart: () => void;
}

function getEncouragement(score: number): { title: string; message: string; accentClass: string } {
  if (score >= 45) {
    return {
      title: 'ยอดเยี่ยมระดับปรมาจารย์เทคโนโลยี!',
      message:
        'เก่งมาก! นักเรียนสังเกตภาพและเชื่อมโยงความรู้เรื่องวิวัฒนาการของเทคโนโลยีทั้ง 9 ยุคได้อย่างแม่นยำสุด ๆ',
      accentClass: 'bg-[#FEF3C7] border-[#F59E0B] text-[#78350F]',
    };
  }
  if (score >= 35) {
    return {
      title: 'เก่งมาก! นักวิเคราะห์ยุคเทคโนโลยี',
      message:
        'ทำได้ดีมาก! นักเรียนสามารถแยกแยะลักษณะเด่นและวัสดุของเทคโนโลยีในแต่ละยุคสมัยได้อย่างเข้าใจ',
      accentClass: 'bg-[#E0F2FE] border-[#0284C7] text-[#0C4A6E]',
    };
  }
  if (score >= 25) {
    return {
      title: 'ทำได้ดีมาก! ก้าวสู่ความเชี่ยวชาญ',
      message:
        'มีความเข้าใจพื้นฐานที่ดี ลองทบทวนจุดเปลี่ยนสำคัญของแต่ละยุค เช่น ยุคสำริด ยุคเหล็ก และยุคอุตสาหกรรม แล้วลองเล่นอีกครั้งนะ',
      accentClass: 'bg-[#EFF6FF] border-[#2563EB] text-[#1E3A8A]',
    };
  }
  return {
    title: 'เป็นกำลังใจให้! ฝึกสังเกตอีกนิดเก่งขึ้นแน่นอน',
    message:
      'ไม่ต้องกังวลนะ การเรียนรู้เรื่องวิวัฒนาการเทคโนโลยีต้องอาศัยการสังเกตวัสดุและวิถีชีวิต ลองทบทวนเฉลยด้านล่างแล้วเล่นใหม่อีกครั้งได้เลย!',
    accentClass: 'bg-[#FEF9C3] border-[#EAB308] text-[#713F12]',
  };
}

export function SummaryView({
  results,
  totalScore,
  maxScore,
  onRestart,
}: SummaryViewProps) {
  const correctCount = results.filter((r) => r.isCorrect).length;
  const encouragement = getEncouragement(totalScore);

  const getEraName = (id: string) => ERAS.find((e) => e.id === id)?.name ?? id;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-8 flex flex-col gap-6">
      {/* Score Summary Card */}
      <section className="bg-white border-2 border-[#93C5FD] rounded-2xl p-6 sm:p-8 shadow-sm">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-sm font-semibold text-[#0284C7]">
              <Award className="w-5 h-5 text-[#F59E0B] shrink-0" aria-hidden="true" />
              <span>สรุปผลการแข่งขัน · ครบทั้ง 10 ข้อแล้ว</span>
            </div>
            <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0F294A]">
              {encouragement.title}
            </h1>
            <p className="text-base text-[#334155] max-w-2xl leading-relaxed">
              {encouragement.message}
            </p>
          </div>

          <div className="shrink-0 rounded-2xl bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0F294A] text-white px-7 py-5 text-center min-w-[215px] shadow-sm">
            <div className="text-xs sm:text-sm text-[#BAE6FD]">คะแนนรวมทั้งหมด</div>
            <div className="font-display text-4xl sm:text-5xl font-bold text-[#FACC15] tabular-nums mt-1">
              {totalScore}
              <span className="text-xl sm:text-2xl text-[#E0F2FE] font-medium"> / {maxScore}</span>
            </div>
            <div className="text-xs sm:text-sm text-[#E0F2FE] mt-2 tabular-nums">
              ตอบถูก {correctCount} จาก {results.length} ข้อ
            </div>
          </div>
        </div>

        {/* Encouragement Banner & Play Again Button */}
        <div className="mt-6 pt-6 border-t border-[#E0F2FE] flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
          <div className={`rounded-xl border px-4 py-3 text-sm font-medium ${encouragement.accentClass}`}>
            เคล็ดลับ: ตอบถูกโดยไม่เปิดคำใบ้ได้ 5 คะแนนเต็มต่อข้อ
          </div>

          <button
            type="button"
            onClick={onRestart}
            className="min-h-[50px] px-7 py-3 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-[#0F294A] font-display font-bold text-base flex items-center justify-center gap-2 shadow-sm transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            <RotateCcw className="w-5 h-5 shrink-0" aria-hidden="true" />
            <span>เริ่มเล่นใหม่</span>
          </button>
        </div>
      </section>

      {/* Detailed 10-Question Review */}
      <section className="bg-white border-2 border-[#BFDBFE] rounded-2xl p-5 sm:p-6 shadow-sm">
        <div className="flex items-center justify-between gap-4 mb-4">
          <h2 className="font-display text-lg sm:text-xl font-bold text-[#0F294A]">
            ตารางทบทวนคำตอบรายข้อ
          </h2>
          <span className="text-xs sm:text-sm font-medium text-[#0284C7] tabular-nums">
            10 ข้อ · 9 ยุควิวัฒนาการ
          </span>
        </div>

        {/* Desktop Table */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-[#DBEAFE] bg-[#F0F7FF] text-xs font-semibold text-[#1E3A8A]">
                <th className="py-3 px-3 rounded-tl-lg">ข้อ</th>
                <th className="py-3 px-3">เทคโนโลยี</th>
                <th className="py-3 px-3">ยุคที่ถูกต้อง</th>
                <th className="py-3 px-3">คำตอบของคุณ</th>
                <th className="py-3 px-3 text-center">คำใบ้ที่ใช้</th>
                <th className="py-3 px-3 text-right rounded-tr-lg">คะแนน</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E0F2FE] text-sm">
              {results.map((item, idx) => (
                <tr key={item.question.id} className="hover:bg-[#F8FAFC]">
                  <td className="py-3 px-3 font-display font-semibold text-[#1D4ED8] tabular-nums">
                    {idx + 1}
                  </td>
                  <td className="py-3 px-3 font-medium text-[#0F294A]">
                    {item.question.techName}
                  </td>
                  <td className="py-3 px-3 text-[#0284C7] font-semibold">
                    {getEraName(item.correctEraId)}
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`inline-flex items-center gap-1.5 font-medium ${
                        item.isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
                      }`}
                    >
                      {item.isCorrect ? (
                        <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
                      ) : (
                        <XCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                      )}
                      <span>{getEraName(item.selectedEraId)}</span>
                    </span>
                  </td>
                  <td className="py-3 px-3 text-center text-[#475569] tabular-nums">
                    {item.hintsUsed} / 5
                  </td>
                  <td className="py-3 px-3 text-right font-display font-bold text-[#0F294A] tabular-nums">
                    +{item.scoreEarned}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Mobile Cards */}
        <div className="grid grid-cols-1 gap-3 md:hidden">
          {results.map((item, idx) => (
            <div
              key={item.question.id}
              className="rounded-xl border border-[#BFDBFE] p-4 flex flex-col gap-2 bg-[#F8FBFF]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-display font-semibold text-[#0F294A] tabular-nums">
                  ข้อ {idx + 1} · {item.question.techName}
                </span>
                <span
                  className={`font-display font-bold tabular-nums ${
                    item.isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'
                  }`}
                >
                  +{item.scoreEarned} คะแนน
                </span>
              </div>
              <div className="text-xs text-[#475569] flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-[#0284C7] font-medium">เฉลย: {getEraName(item.correctEraId)}</span>
                <span>·</span>
                <span className={item.isCorrect ? 'text-[#059669]' : 'text-[#DC2626]'}>
                  ตอบ: {getEraName(item.selectedEraId)}
                </span>
                <span>·</span>
                <span className="tabular-nums">คำใบ้: {item.hintsUsed}/5</span>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
