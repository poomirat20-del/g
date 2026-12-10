import { Play, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { HintsAndChoices } from './components/HintsAndChoices';
import { PuzzleStage } from './components/PuzzleStage';
import { QuestionResult, SummaryView } from './components/SummaryView';
import {
  ERAS,
  EraId,
  QUESTIONS_BANK,
  TechQuestion,
  calculateScoreForQuestion,
  potentialScoreByHints,
  shuffleQuestions,
} from './data/questions';
import {
  playCorrectSound,
  playCountdownGo,
  playCountdownTick,
  playFinishSound,
  playHintSound,
  playRevealSound,
  playWrongSound,
} from './utils/sound';

type GameScreen = 'TITLE_MENU' | 'COUNTDOWN' | 'PLAYING' | 'SUMMARY';

const SCORE_TIERS = [
  { label: 'ตอบถูกโดยไม่เปิดคำใบ้ (0 คำใบ้)', points: '5 คะแนน' },
  { label: 'เปิดคำใบ้ 1 คำใบ้', points: '4 คะแนน' },
  { label: 'เปิดคำใบ้ 2 คำใบ้', points: '3 คะแนน' },
  { label: 'เปิดคำใบ้ 3 คำใบ้', points: '2 คะแนน' },
  { label: 'เปิดคำใบ้ 4–5 คำใบ้', points: '1 คะแนน' },
  { label: 'ตอบผิด', points: '0 คะแนน' },
];

const ERA_CARD_TINTS = [
  'bg-[#FEF3C7] border-[#FCD34D] text-[#78350F]',
  'bg-[#E0F2FE] border-[#7DD3FC] text-[#0C4A6E]',
  'bg-[#ECFDF5] border-[#6EE7B7] text-[#065F46]',
  'bg-[#FEF9C3] border-[#FDE047] text-[#713F12]',
  'bg-[#EFF6FF] border-[#93C5FD] text-[#1E3A8A]',
  'bg-[#FFF7ED] border-[#FDBA74] text-[#9A3412]',
  'bg-[#F0F9FF] border-[#38BDF8] text-[#0369A1]',
  'bg-[#FEF2F2] border-[#FCA5A5] text-[#991B1B]',
  'bg-[#EEF2FF] border-[#A5B4FC] text-[#312E81]',
];

export default function App() {
  const [screen, setScreen] = useState<GameScreen>('TITLE_MENU');
  const [countdown, setCountdown] = useState(3);
  const [questions, setQuestions] = useState<TechQuestion[]>(() => shuffleQuestions(QUESTIONS_BANK));
  const [currentIndex, setCurrentIndex] = useState(0);
  const [revealedTiles, setRevealedTiles] = useState<number[]>([]);
  const [openedHints, setOpenedHints] = useState<number[]>([]);
  const [selectedEraId, setSelectedEraId] = useState<EraId | null>(null);
  const [lastScoreEarned, setLastScoreEarned] = useState<number | null>(null);
  const [totalScore, setTotalScore] = useState(0);
  const [results, setResults] = useState<QuestionResult[]>([]);
  const [muted, setMuted] = useState(false);
  const mutedRef = useRef(muted);
  mutedRef.current = muted;

  const currentQuestion = questions[currentIndex];
  const maxScore = questions.length * 5;
  const hasOpenedAnyTile = revealedTiles.length > 0;

  useEffect(() => {
    if (screen !== 'COUNTDOWN') return;

    playCountdownTick(mutedRef.current);
    const timerId = window.setTimeout(() => {
      if (countdown <= 1) {
        playCountdownGo(mutedRef.current);
        setScreen('PLAYING');
      } else {
        setCountdown((prev) => prev - 1);
      }
    }, 1000);

    return () => {
      window.clearTimeout(timerId);
    };
  }, [screen, countdown]);

  const startNewGame = () => {
    setQuestions(shuffleQuestions(QUESTIONS_BANK));
    setCurrentIndex(0);
    setRevealedTiles([]);
    setOpenedHints([]);
    setSelectedEraId(null);
    setLastScoreEarned(null);
    setTotalScore(0);
    setResults([]);
    setCountdown(3);
    setScreen('COUNTDOWN');
  };

  const handleRevealTile = (tileNumber: number) => {
    if (selectedEraId !== null || revealedTiles.includes(tileNumber)) return;
    setRevealedTiles((prev) => [...prev, tileNumber]);
    playRevealSound(muted);
  };

  const handleRevealAll = () => {
    if (selectedEraId !== null || revealedTiles.length === 9) return;
    setRevealedTiles([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    playRevealSound(muted);
  };

  const handleUnlockHint = (hintIndex: number) => {
    if (selectedEraId !== null || openedHints.includes(hintIndex)) return;
    setOpenedHints((prev) => [...prev, hintIndex]);
    playHintSound(muted);
  };

  const handleSelectAnswer = (eraId: EraId) => {
    if (!hasOpenedAnyTile || selectedEraId !== null || !currentQuestion) return;
    const isCorrect = eraId === currentQuestion.eraId;
    const hintsUsed = openedHints.length;
    const earned = calculateScoreForQuestion(hintsUsed, isCorrect);

    setRevealedTiles([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    setSelectedEraId(eraId);
    setLastScoreEarned(earned);
    setTotalScore((prev) => prev + earned);
    setResults((prev) => [
      ...prev,
      {
        question: currentQuestion,
        selectedEraId: eraId,
        correctEraId: currentQuestion.eraId,
        hintsUsed,
        scoreEarned: earned,
        isCorrect,
      },
    ]);

    if (isCorrect) {
      playCorrectSound(muted);
    } else {
      playWrongSound(muted);
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < questions.length) {
      setCurrentIndex((prev) => prev + 1);
      setRevealedTiles([]);
      setOpenedHints([]);
      setSelectedEraId(null);
      setLastScoreEarned(null);
    } else {
      playFinishSound(muted);
      setScreen('SUMMARY');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-b from-[#EFF6FF] via-[#FFFBF2] to-[#FEFCE8] text-[#0F294A]">
      {/* Top Navigation Bar (3-zone contract) */}
      <header className="bg-white/95 backdrop-blur border-b-2 border-[#BFDBFE]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between gap-8">
          <button
            type="button"
            onClick={() => setScreen('TITLE_MENU')}
            className="font-display text-base sm:text-lg font-bold tracking-tight text-[#1D4ED8] hover:text-[#1E40AF] transition-colors whitespace-nowrap shrink-0 cursor-pointer text-left truncate max-w-[220px] sm:max-w-none"
          >
            นักสืบภาพปริศนา
          </button>

          {screen === 'TITLE_MENU' ? (
            <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-[#334155]">
              <a href="#rules" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
                กติกาการเล่น
              </a>
              <a href="#scoring" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
                ระบบคะแนน
              </a>
              <a href="#eras" className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0">
                ทั้ง 9 ยุคสมัย
              </a>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="inline-flex items-center gap-1.5 hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{muted ? 'ปิดเสียง' : 'เปิดเสียง'}</span>
              </button>
            </nav>
          ) : (
            <div className="hidden md:flex items-center gap-4 text-sm font-semibold text-[#1E3A8A] tabular-nums">
              {screen === 'PLAYING' && (
                <>
                  <span className="whitespace-nowrap shrink-0">
                    ข้อที่ {currentIndex + 1} / {questions.length}
                  </span>
                  <span aria-hidden="true">·</span>
                </>
              )}
              <span className="whitespace-nowrap shrink-0">
                คะแนนสะสม {totalScore} / {maxScore}
              </span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                className="inline-flex items-center gap-1.5 text-[#475569] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
                <span>{muted ? 'ปิดเสียง' : 'เปิดเสียง'}</span>
              </button>
            </div>
          )}

          <div className="flex items-center gap-3 shrink-0">
            {screen === 'TITLE_MENU' ? (
              <button
                type="button"
                onClick={startNewGame}
                className="min-h-[42px] px-5 py-2 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] text-[#0F294A] font-display font-bold text-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer shadow-sm"
              >
                เริ่มเกม
              </button>
            ) : (
              <button
                type="button"
                onClick={startNewGame}
                className="min-h-[42px] px-4 py-2 rounded-xl border border-[#93C5FD] bg-[#F0F7FF] hover:bg-[#DBEAFE] text-[#0F294A] font-display font-semibold text-sm inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <RotateCcw className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>เริ่มใหม่</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {screen === 'TITLE_MENU' && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 sm:py-10 flex flex-col gap-8">
            {/* Vibrant Hero Section */}
            <section className="bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0284C7] text-white rounded-3xl p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-7 flex flex-col gap-4">
                <p className="text-sm font-semibold text-[#FDE047]">
                  วิชาการออกแบบและเทคโนโลยี · ชั้นมัธยมศึกษาปีที่ 1 · 10 ข้อ (เต็ม 50 คะแนน)
                </p>
                <h1 className="font-display text-3xl sm:text-5xl font-bold text-white leading-tight">
                  นักสืบภาพปริศนา
                </h1>
                <p className="text-base sm:text-lg text-[#E0F2FE] leading-relaxed max-w-2xl">
                  ทายยุควิวัฒนาการของเทคโนโลยี! ฝึกสังเกต คิดวิเคราะห์ และเชื่อมโยงเบาะแสจากภาพปริศนาร่วมกับคำใบ้ 5 ข้อ
                  โดยเลือกเปิดคำใบ้ข้อไหนก่อนก็ได้ เพื่อทายว่าเทคโนโลยีนั้นอยู่ในยุคใดจากทั้งหมด 9 ยุค
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={startNewGame}
                    className="min-h-[56px] px-8 py-3.5 rounded-xl bg-[#FACC15] hover:bg-[#FDE047] active:bg-[#EAB308] text-[#0F294A] font-display font-bold text-lg inline-flex items-center justify-center gap-2.5 shadow-md transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    <Play className="w-5 h-5 fill-current shrink-0" aria-hidden="true" />
                    <span>เริ่มเกมเลย</span>
                  </button>
                </div>
              </div>

              {/* Clean Era Preview Visual Panel */}
              <div className="lg:col-span-5 bg-white/12 backdrop-blur-sm border border-white/25 rounded-2xl p-5 sm:p-6 flex flex-col gap-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="font-display text-lg font-bold text-white">
                    ภาพรวมภารกิจ 10 ข้อ
                  </h2>
                  <span className="text-sm font-bold text-[#FDE047] tabular-nums">
                    เต็ม 50 คะแนน
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-2.5">
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((tile) => (
                    <div
                      key={tile}
                      className="aspect-[4/3] rounded-xl bg-gradient-to-br from-[#FACC15] to-[#F59E0B] flex items-center justify-center font-display font-bold text-xl text-[#0F294A] tabular-nums shadow-sm"
                    >
                      {tile}
                    </div>
                  ))}
                </div>

                <p className="text-xs sm:text-sm text-[#E0F2FE] leading-relaxed">
                  กดเปิดภาพปริศนาแล้วเลือกเปิดคำใบ้ข้อที่อยากรู้ได้ตามใจ ยิ่งเปิดคำใบ้น้อยและตอบถูก ยิ่งได้คะแนนมาก!
                </p>
              </div>
            </section>

            {/* Rules & Scoring Grid */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div id="rules" className="bg-[#F0F9FF] border-2 border-[#7DD3FC] rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#0C4A6E] mb-3">
                  กติกาและขั้นตอนการเล่น
                </h2>
                <ol className="space-y-2.5 text-sm sm:text-base text-[#0F294A] list-decimal list-inside leading-relaxed">
                  <li>เมื่อกดเริ่มเกม จะนับถอยหลัง 3 วินาที แล้วเข้าสู่คำถามข้อที่ 1 ทันที</li>
                  <li>เกมมีทั้งหมด 10 ข้อ ครอบคลุมเทคโนโลยีทั้ง 9 ยุคสมัย (ไม่ซ้ำกัน)</li>
                  <li>แต่ละข้อภาพและชื่อเทคโนโลยีจะถูกปิดเป็นปริศนา ให้กด <strong className="text-[#1D4ED8]">เปิดป้ายภาพปริศนาทีละป้าย</strong> (หมายเลข 1–9)</li>
                  <li>สามารถเลือกเปิด <strong className="text-[#0284C7]">คำใบ้ข้อ 1–5 ข้อไหนก่อนก็ได้</strong></li>
                  <li>เลือกคำตอบชื่อยุคที่ถูกต้อง (เลือกแล้วไม่สามารถเปลี่ยนคำตอบได้)</li>
                </ol>
              </div>

              <div id="scoring" className="bg-[#FEFCE8] border-2 border-[#FDE047] rounded-2xl p-6 shadow-sm">
                <h2 className="font-display text-xl font-bold text-[#713F12] mb-3">
                  เกณฑ์การให้คะแนนต่อข้อ
                </h2>
                <div className="divide-y divide-[#FEF08A]">
                  {SCORE_TIERS.map((tier) => (
                    <div
                      key={tier.label}
                      className="py-2.5 flex items-center justify-between gap-4 text-sm sm:text-base"
                    >
                      <span className="text-[#422006] font-medium">{tier.label}</span>
                      <span className="font-display font-bold text-[#1D4ED8] tabular-nums whitespace-nowrap shrink-0">
                        {tier.points}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 9 Eras Reference Strip */}
            <section id="eras" className="bg-white border-2 border-[#BFDBFE] rounded-2xl p-6 shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                <h2 className="font-display text-xl font-bold text-[#0F294A]">
                  9 ยุควิวัฒนาการของเทคโนโลยีที่จะได้พบในเกม
                </h2>
                <span className="text-xs sm:text-sm font-medium text-[#0284C7]">
                  เรียงตามลำดับเวลาทางประวัติศาสตร์
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-9 gap-2.5">
                {ERAS.map((era, idx) => (
                  <div
                    key={era.id}
                    className={`rounded-xl border p-3 flex flex-col gap-1 ${ERA_CARD_TINTS[idx % ERA_CARD_TINTS.length]}`}
                  >
                    <span className="text-xs font-bold opacity-80 tabular-nums">
                      ยุคที่ {era.order}
                    </span>
                    <span className="font-display font-bold text-sm">
                      {era.name}
                    </span>
                    <span className="text-xs opacity-90 leading-snug">
                      {era.periodHint}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        )}

        {screen === 'COUNTDOWN' && (
          <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24 flex flex-col items-center justify-center text-center">
            <div className="w-full bg-gradient-to-br from-[#1D4ED8] via-[#1E40AF] to-[#0284C7] text-white rounded-3xl p-10 sm:p-14 shadow-md border-4 border-[#FACC15] flex flex-col items-center gap-5">
              <p className="font-display text-lg sm:text-2xl font-semibold text-[#FDE047]">
                เตรียมตัวให้พร้อม! กำลังเริ่มข้อที่ 1
              </p>
              <div
                key={countdown}
                className="animate-feedback-pop w-32 h-32 sm:w-40 sm:h-40 rounded-full bg-[#FACC15] text-[#0F294A] flex items-center justify-center font-display text-6xl sm:text-7xl font-bold tabular-nums shadow-lg"
              >
                {countdown}
              </div>
              <p className="text-sm sm:text-base text-[#E0F2FE]">
                สังเกตภาพปริศนาให้ดี แล้วเลือกเปิดคำใบ้เพื่อทายยุคเทคโนโลยี
              </p>
            </div>
          </div>
        )}

        {screen === 'PLAYING' && currentQuestion && (
          <div className="max-w-6xl mx-auto px-4 sm:px-6 py-5 sm:py-7 flex flex-col gap-5">
            {/* Compact Mobile/Desktop Progress Strip */}
            <div className="bg-white border-2 border-[#93C5FD] rounded-2xl px-4 py-3 flex flex-wrap items-center justify-between gap-4 shadow-sm">
              <div className="flex items-center gap-3 flex-1 min-w-[200px]">
                <span className="font-display font-bold text-sm sm:text-base text-[#0F294A] tabular-nums whitespace-nowrap">
                  ข้อที่ {currentIndex + 1} / {questions.length}
                </span>
                <div className="flex-1 h-3 rounded-full bg-[#DBEAFE] overflow-hidden max-w-xs">
                  <div
                    className="h-full bg-gradient-to-r from-[#0EA5E9] to-[#1D4ED8] transition-all duration-300"
                    style={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center gap-4 text-sm font-medium tabular-nums">
                <span className="text-[#334155]">
                  คะแนนข้อนี้:{' '}
                  <strong className="text-[#0284C7]">
                    {selectedEraId !== null
                      ? `+${lastScoreEarned ?? 0}`
                      : `+${potentialScoreByHints(openedHints.length)}`}
                  </strong>
                </span>
                <span aria-hidden="true" className="text-[#CBD5E1]">|</span>
                <span className="text-[#1D4ED8] font-display font-bold">
                  คะแนนสะสม: {totalScore} / {maxScore}
                </span>
              </div>
            </div>

            {/* Two-Zone Active Play Stage */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-6">
                <PuzzleStage
                  question={currentQuestion}
                  questionNumber={currentIndex + 1}
                  revealedTiles={revealedTiles}
                  isAnswered={selectedEraId !== null}
                  onRevealTile={handleRevealTile}
                  onRevealAll={handleRevealAll}
                />
              </div>

              <div className="lg:col-span-6">
                <HintsAndChoices
                  question={currentQuestion}
                  questionIndex={currentIndex}
                  totalQuestions={questions.length}
                  isRevealed={hasOpenedAnyTile}
                  openedHints={openedHints}
                  selectedEraId={selectedEraId}
                  scoreEarned={lastScoreEarned}
                  onUnlockHint={handleUnlockHint}
                  onSelectAnswer={handleSelectAnswer}
                  onNextQuestion={handleNextQuestion}
                />
              </div>
            </div>
          </div>
        )}

        {screen === 'SUMMARY' && (
          <SummaryView
            results={results}
            totalScore={totalScore}
            maxScore={maxScore}
            onRestart={startNewGame}
          />
        )}
      </main>
    </div>
  );
}
