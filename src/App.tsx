import React, { useState, useEffect, useRef, useMemo } from 'react';
import { GameState, Expression, DialogueEvent, DialogueOption } from './types';
import { DIALOGU_EVENTS } from './data';
import { YandereGirl } from './components/YandereGirl';
import { DodgeCanvas } from './components/DodgeCanvas';
import { sound } from './components/SoundManager';
import { 
  Heart, 
  Volume2, 
  VolumeX, 
  RotateCcw, 
  Clock, 
  Flame, 
  ShieldAlert, 
  CheckCircle2, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function App() {
  // Game states
  const [gameState, setGameState] = useState<GameState>('start');
  const [score, setScore] = useState<number>(0); // Affection / 好感度 (0 to 100)
  const [survivalTime, setSurvivalTime] = useState<number>(0);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  
  // Dialogue state variables
  const [dialogueIndex, setDialogueIndex] = useState<number>(0);
  const [activeDialogue, setActiveDialogue] = useState<DialogueEvent | null>(null);
  const [selectedOption, setSelectedOption] = useState<DialogueOption | null>(null);
  const [showFeedback, setShowFeedback] = useState<boolean>(false);

  // Dynamic thoughts showing while playing
  const [currentThought, setCurrentThought] = useState<string>("ふふっ、私だけを見つめていてね…？");

  // Keep track of maximum stats reached
  const [maxAffectionReached, setMaxAffectionReached] = useState<number>(0);
  const [maxSurvivalReached, setMaxSurvivalReached] = useState<number>(0);

  // Sound muting synchronization
  useEffect(() => {
    sound.setMuted(isMuted);
  }, [isMuted]);

  // Handle high-score recording
  useEffect(() => {
    if (score > maxAffectionReached) {
      setMaxAffectionReached(score);
    }
    if (survivalTime > maxSurvivalReached) {
      setMaxSurvivalReached(survivalTime);
    }
  }, [score, survivalTime]);

  // Reaching 100 affection signals game clear!
  useEffect(() => {
    if (score >= 100 && gameState !== 'clear') {
      sound.stopHeartbeat();
      sound.playClearMusic();
      setGameState('clear');
    }
  }, [score, gameState]);

  // Calculated madness level (1 to 5)
  const madnessLevel = useMemo(() => {
    if (score >= 80) return 5;
    if (score >= 60) return 4;
    if (score >= 40) return 3;
    if (score >= 20) return 2;
    return 1;
  }, [score]);

  // Current main visual expression of Aika
  const currentExpression = useMemo<Expression>(() => {
    if (gameState === 'clear') return 'love';
    if (gameState === 'gameover') return 'rage';
    
    if (gameState === 'dialogue') {
      if (showFeedback && selectedOption) {
        return selectedOption.feedbackExpression;
      }
      return madnessLevel >= 4 ? 'yandere' : 'dere';
    }

    // In playing state - fluctuates organic based on madness level
    if (madnessLevel === 5) return 'rage';
    if (madnessLevel >= 3) return 'yandere';
    if (score > 10 && score % 15 === 0) return 'blush';
    return 'dere';
  }, [gameState, score, madnessLevel, showFeedback, selectedOption]);

  // Dynamic thoughts list updated regularly in-game
  const thoughts = useMemo(() => [
    "私の投げたもの、ちゃんと全部目で追ってね…？",
    "逃げるあなたも可愛くて、ゾクゾクしちゃう…♥",
    "痛っ…刺さってくれたら、今すぐ一つになれるのに！",
    "他の誰にも、あなたのハートは触れさせないから。",
    "愛華の刃物、ちゃんとキャッチ…じゃなくて、避けてね！",
    "逃げ足が速いのね…でも永遠には逃がさないから。",
    "ねえ、疲れた？愛華に抱きしめられてお休みしよ？",
    "ふふっ、心拍数が上がってるね…もっと近くにきて！",
    "刃物は、私たちの愛のスパイスだよ？うふふ♥"
  ], []);

  // Update dynamic thoughts when surviving
  useEffect(() => {
    if (gameState !== 'playing') return;
    const interval = setInterval(() => {
      const idx = Math.floor(Math.random() * thoughts.length);
      setCurrentThought(thoughts[idx]);
    }, 4500);
    return () => clearInterval(interval);
  }, [gameState, thoughts]);

  // Handle 1 second of survival
  const handleIncrementTime = () => {
    setSurvivalTime((prev) => {
      const nextTime = prev + 1;
      
      // Automatic affection increase: 10 seconds survived = +1 point
      if (nextTime % 10 === 0) {
        setScore((prevScore) => Math.min(100, prevScore + 1));
        
        // Trigger Conversation Event every 10 seconds!
        // Prevent triggering if affection is already 100 which triggers Clear
        triggerDialogueEvent();
      }
      
      return nextTime;
    });
  };

  // Setup and spawn dialog popups
  const triggerDialogueEvent = () => {
    sound.stopHeartbeat();
    sound.playClick(); // dramatic alert
    
    // Pick sequential dialogues from DIALOGU_EVENTS
    const nextEvent = DIALOGU_EVENTS[dialogueIndex % DIALOGU_EVENTS.length];
    
    setActiveDialogue(nextEvent);
    setDialogueIndex((prev) => prev + 1);
    setSelectedOption(null);
    setShowFeedback(false);
    setGameState('dialogue');
  };

  // Handle Dialogue option selection
  const handleSelectOption = (opt: DialogueOption) => {
    setSelectedOption(opt);
    setShowFeedback(true);
    
    // Apply score modifiers (ensure boundary 0-100)
    setScore((prev) => Math.max(0, Math.min(100, prev + opt.affectionChange)));

    if (opt.isSuccess) {
      sound.playChime();
    } else {
      sound.playBuzzer();
    }
  };

  // Resume game after dialogue
  const handleResumeGame = () => {
    sound.playClick();
    setGameState('playing');
    setActiveDialogue(null);
    setSelectedOption(null);
    setShowFeedback(false);
  };

  // Trigger game over on hit
  const handleGameOver = () => {
    sound.playGameOverEnd();
    setGameState('gameover');
  };

  // Reset/Restart game from fresh state
  const handleRestart = () => {
    sound.playClick();
    setScore(0);
    setSurvivalTime(0);
    setDialogueIndex(0);
    setActiveDialogue(null);
    setSelectedOption(null);
    setShowFeedback(false);
    setGameState('playing');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 flex flex-col justify-between selection:bg-rose-950 selection:text-rose-300 font-sans antialiased overflow-x-hidden md:py-6">
      
      {/* Top Banner & Audio toggle */}
      <header className="max-w-5xl w-full mx-auto px-4 py-3 flex items-center justify-between border-b border-zinc-900 md:border-b-0 md:mb-2">
        <div className="flex items-center gap-2.5">
          <motion.div 
            animate={{ scale: [1, 1.2, 1] }} 
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="text-rose-500 fill-rose-500"
          >
            <Heart size={22} className="fill-rose-600 stroke-rose-400" />
          </motion.div>
          <h1 className="text-sm md:text-base font-bold font-sans tracking-widest text-zinc-200 uppercase bg-clip-text">
            ヤンデレ回避: <span className="text-rose-500 font-extrabold">LOVE OR DEATH</span>
          </h1>
        </div>

        <button
          onClick={() => {
            sound.playClick();
            setIsMuted(!isMuted);
          }}
          className="p-2 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-rose-900/60 hover:text-rose-400 transition-all text-zinc-400"
          title={isMuted ? "ミュート解除" : "ミュート"}
        >
          {isMuted ? <VolumeX size={18} /> : <Volume2 size={18} />}
        </button>
      </header>

      {/* Main Container Stage */}
      <main className="flex-grow flex items-center justify-center py-4 px-4 max-w-5xl w-full mx-auto">
        <AnimatePresence mode="wait">
          
          {/* 1. START SCREEN */}
          {gameState === 'start' && (
            <motion.div
              key="start"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.4 }}
              className="w-full max-w-xl bg-zinc-950 border border-rose-950/40 rounded-3xl p-6 md:p-8 text-center shadow-2xl relative overflow-hidden"
            >
              {/* background atmospheric grid */}
              <div className="absolute inset-0 bg-radial-gradient from-rose-950/20 via-transparent to-transparent pointer-events-none" />
              
              <div className="relative z-10">
                {/* Character preview */}
                <div className="mb-4">
                  <YandereGirl expression="dere" madnessLevel={1} />
                </div>

                <div className="space-y-2 mb-6">
                  <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans">
                    愛華の刃物回避
                  </h2>
                  <p className="text-xs text-rose-500 font-mono tracking-widest uppercase animate-pulse">
                    ★ 彼女の狂気、あなたは耐えられる？ ★
                  </p>
                </div>

                {/* Brief description */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-left text-sm text-zinc-300 mb-6 space-y-3 leading-relaxed">
                  <p>
                    あなたの熱愛する恋人「<strong>愛華（あいか）</strong>」は、極度のヤンデレ。
                    愛が昂るあまり、あなたに向かって鋭い<strong>ハサミや包丁を連続で投げつけてきます！</strong>
                  </p>
                  <p className="text-xs text-rose-400">
                    💖 <strong>ルール：</strong><br />
                    - 飛んでくる刃物を回避し続けましょう。<strong>被弾＝即ゲームオーバー</strong>！<br />
                    - 10秒生き延びるごとに<strong>好感度が1</strong>上がります。100に達すればクリア！<br />
                    - さらに、<strong>10秒ごとに危険な会話イベントが発生。</strong>愛華を喜ばせる完璧な回答を選んで好感度を＋10、失敗すると激怒してー5！
                  </p>
                </div>

                <button
                  onClick={() => {
                    sound.playClick();
                    setGameState('playing');
                  }}
                  className="w-full py-4 rounded-xl font-bold bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white shadow-lg shadow-rose-900/30 font-sans tracking-wider transition-all border border-rose-400/20 uppercase"
                >
                  誓約を交わして始める (START)
                </button>
              </div>
            </motion.div>
          )}

          {/* 2. PLAYING SCREEN */}
          {gameState === 'playing' && (
            <motion.div
              key="playing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch"
            >
              {/* Left Side: Aika Portrait & Stats Bento (5 cols on mid, full on small) */}
              <div className="col-span-1 md:col-span-5 flex flex-col justify-between gap-4">
                
                {/* Character Block */}
                <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-4 flex flex-col items-center justify-center relative shadow-lg">
                  <YandereGirl expression={currentExpression} madnessLevel={madnessLevel} />
                  
                  {/* Speech balloon / Thoughts */}
                  <div className="relative mt-3 w-full bg-zinc-950 border border-rose-900/30 rounded-xl px-4 py-2.5 text-center shadow-inner">
                    <p className="text-rose-300 text-xs font-sans tracking-tight leading-relaxed">
                      {currentThought}
                    </p>
                    {/* speech arrow tip */}
                    <div className="absolute left-1/2 -top-1.5 -translate-x-1/2 w-3 h-3 bg-zinc-950 border-t border-l border-rose-900/30 rotate-45" />
                  </div>
                </div>

                {/* Status Bar Container */}
                <div className="bg-zinc-900/80 border border-zinc-800 rounded-2xl p-5 space-y-4 shadow-lg flex-grow flex flex-col justify-center">
                  
                  {/* Affection bar (Score) */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between items-end text-xs font-mono">
                      <span className="text-zinc-400 flex items-center gap-1">
                        <Heart size={14} className="fill-rose-500 stroke-rose-400" />
                        愛華の好感度 (AFFINITY)
                      </span>
                      <span className={`font-bold transition-colors ${score >= 80 ? 'text-rose-400 animate-pulse' : 'text-zinc-200'}`}>
                        {score} <span className="text-zinc-500 font-normal">/ 100</span>
                      </span>
                    </div>
                    {/* Track tube */}
                    <div className="h-4 w-full bg-zinc-950 border border-zinc-800 rounded-full overflow-hidden p-0.5 relative">
                      {/* Crimson Bar fill */}
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-rose-700 via-rose-500 to-pink-500 shadow-[0_0_12px_rgba(244,63,94,0.6)]"
                        initial={{ width: '0%' }}
                        animate={{ width: `${score}%` }}
                        transition={{ duration: 0.3 }}
                      />
                      {/* Grid lines */}
                      <div className="absolute inset-0 flex justify-between pointer-events-none px-4 opacity-15">
                        {[...Array(9)].map((_, i) => (
                          <div key={i} className="h-full w-px bg-white" />
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Seconds Surviving / Timer */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                      <span className="text-[10px] text-zinc-500 font-mono tracking-wider flex items-center gap-1 uppercase mb-0.5">
                        <Clock size={11} className="text-zinc-500" />
                        回避時間
                      </span>
                      <span className="text-lg font-mono font-bold text-rose-300">
                        {survivalTime} <span className="text-[10px] font-normal text-zinc-500">秒</span>
                      </span>
                    </div>

                    <div className="bg-zinc-950 border border-zinc-800/80 rounded-xl p-3 flex flex-col items-center justify-center text-center">
                      <span className="text-[10px] text-zinc-500 font-mono tracking-wider flex items-center gap-1 uppercase mb-0.5">
                        <Flame size={11} className="text-rose-500" />
                        狂気度
                      </span>
                      <span className="text-lg font-mono font-bold text-red-500 flex items-center gap-1">
                        LEVEL {madnessLevel}
                      </span>
                    </div>
                  </div>

                  {/* Danger Warning Alert if high level */}
                  {madnessLevel >= 4 && (
                    <div className="bg-red-950/30 border border-red-900/40 p-2.5 rounded-xl flex items-center gap-2 text-[10px] text-red-300 leading-normal animate-pulse">
                      <ShieldAlert size={14} className="text-red-500 shrink-0" />
                      <span>【激震の狂気】ハサミ(追尾式)とクリスタル(分裂型)が追加。回避力と判断力を極限まで研ぎ澄ませ！</span>
                    </div>
                  )}

                </div>
              </div>

              {/* Right Side: Interactive Dodging Area (7 cols on mid) */}
              <div className="col-span-1 md:col-span-7 flex flex-col justify-center">
                <DodgeCanvas
                  gameState={gameState}
                  score={score}
                  madnessLevel={madnessLevel}
                  onGameOver={handleGameOver}
                  onIncrementTime={handleIncrementTime}
                />
              </div>

            </motion.div>
          )}

          {/* 3. CONVERSATION DUPLEX STATE */}
          {gameState === 'dialogue' && activeDialogue && (
            <motion.div
              key="dialogue"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-2xl bg-zinc-950 border-2 border-rose-900/60 rounded-3xl p-6 md:p-8 shadow-[0_0_50px_rgba(159,18,57,0.3)] relative overflow-hidden text-center"
            >
              {/* Pulsing visual grid background */}
              <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-rose-950/20 via-transparent to-transparent pointer-events-none" />

              {/* Flash Alert Banner */}
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-950/70 border border-rose-900/60 text-rose-300 text-[10px] font-mono tracking-widest uppercase mb-4 animate-bounce">
                <AlertCircle size={12} className="text-rose-400" />
                CONVERSATION TRIGGER (会話イベント発生)
              </div>

              {/* Dynamic Expression close preview */}
              <div className="mb-4">
                <YandereGirl expression={currentExpression} madnessLevel={madnessLevel} />
              </div>

              {/* Question from Aika */}
              <div className="mb-6 px-1">
                <p className="text-zinc-400 font-mono text-[10px] uppercase mb-1 tracking-wider">
                  ―― 愛華 Aika の問いかけ
                </p>
                <div className="text-zinc-100 font-sans font-bold text-base md:text-lg bg-zinc-900 border border-zinc-800 rounded-2xl px-5 py-4 leading-relaxed tracking-wide shadow-inner">
                  {activeDialogue.prompt}
                </div>
              </div>

              {/* Dialogue Selection options or Selection Reaction Feedback */}
              {!showFeedback ? (
                <div className="space-y-3 text-left">
                  {activeDialogue.options.map((opt, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(opt)}
                      className="w-full text-left p-4 rounded-xl border border-zinc-800 bg-zinc-900/50 hover:bg-rose-950/20 hover:border-rose-900/40 text-sm font-medium text-zinc-300 hover:text-rose-200 transition-all font-sans flex items-center justify-between group active:scale-[0.99] shadow-sm cursor-pointer"
                    >
                      <span>{opt.text}</span>
                      <span className="text-zinc-600 group-hover:text-rose-400 text-xs font-mono shrink-0 ml-2 transition-colors">
                        選択する →
                      </span>
                    </button>
                  ))}
                </div>
              ) : (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="space-y-5"
                >
                  {/* Choice selection outcome analysis */}
                  <div className="rounded-2xl border bg-zinc-900 border-zinc-800 p-5 shadow-lg">
                    
                    {/* Score offset marker bubble */}
                    <div className="flex items-center justify-center gap-1.5 mb-3 font-mono text-xs font-bold font-sans">
                      {selectedOption?.isSuccess ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-emerald-950/50 border border-emerald-900/60 rounded-full text-emerald-400">
                          <CheckCircle2 size={13} />
                          大成功！ 好感度 +10
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 bg-red-950/50 border border-red-900/60 rounded-full text-red-400 animate-shake">
                          <AlertCircle size={13} />
                          失敗… 好感度 -5
                        </span>
                      )}
                    </div>

                    {/* Aika's spoken feedback reaction */}
                    <p className="text-zinc-200 font-sans text-sm md:text-base leading-relaxed tracking-wide italic select-none">
                      {selectedOption?.feedbackDialogue}
                    </p>
                  </div>

                  {/* Continue Button */}
                  <button
                    onClick={handleResumeGame}
                    className="px-8 py-3.5 rounded-xl font-bold font-sans tracking-wide bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white shadow-lg shadow-rose-950 border border-rose-400/20 transition-all uppercase w-full sm:w-auto"
                  >
                    次の刃物回避を再開する (NEXT)
                  </button>
                </motion.div>
              )}

            </motion.div>
          )}

          {/* 4. GAME OVER STATE */}
          {gameState === 'gameover' && (
            <motion.div
              key="gameover"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="w-full max-w-md bg-zinc-950 border border-red-900/50 rounded-3xl p-6 md:p-8 text-center shadow-2xl relative overflow-hidden"
            >
              {/* glitched red tint wrapper */}
              <div className="absolute inset-0 bg-gradient-to-b from-red-950/15 via-transparent to-transparent" />
              
              <div className="relative z-10">
                
                {/* Blood stained dynamic portrait */}
                <div className="mb-3 animate-pulse">
                  <YandereGirl expression="yandere" madnessLevel={5} />
                </div>
                
                <h2 className="text-4xl font-extrabold font-sans tracking-tighter text-red-600 mb-2 glitch uppercase">
                  CAPTURED
                </h2>
                
                <p className="text-xs text-zinc-400 font-mono select-none uppercase tracking-wider mb-5">
                  ―― 愛華に捕まりました
                </p>

                {/* Final dialogue message */}
                <div className="px-4 py-3 bg-red-950/20 border border-red-900/30 rounded-xl mb-6 text-sm italic text-red-300 font-sans leading-relaxed">
                  「あははっ、捕まえちゃった…！ほらみろ、逃げようとするから痛い目に遭うんでしょ？これからは、永遠に私のカゴの中にいようね…♥」
                </div>

                {/* Results table statistics block */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 mb-6 text-left space-y-2 text-sm font-mono text-zinc-300">
                  <div className="flex justify-between">
                    <span className="text-zinc-500">今回の生き延びた時間:</span>
                    <span className="font-bold text-rose-400">{survivalTime} 秒</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-zinc-500">今回の最終好感度:</span>
                    <span className="font-bold text-rose-400">{score} pt</span>
                  </div>
                  <div className="h-px bg-zinc-800/80 my-2" />
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>自己最高生存時間:</span>
                    <span className="font-semibold text-zinc-300">{maxSurvivalReached} 秒</span>
                  </div>
                  <div className="flex justify-between text-xs text-zinc-400">
                    <span>自己最高好感度:</span>
                    <span className="font-semibold text-zinc-300">{maxAffectionReached} pt</span>
                  </div>
                </div>

                <button
                  onClick={handleRestart}
                  className="w-full py-4 rounded-xl font-bold bg-zinc-900 hover:bg-zinc-800 hover:border-red-900 border border-zinc-800 active:scale-[0.98] text-red-400 font-sans shadow-md hover:shadow-red-950/20 transition-all flex items-center justify-center gap-2 tracking-wide text-sm cursor-pointer"
                >
                  <RotateCcw size={16} />
                  愛をやり直す (RETRY GAME)
                </button>
              </div>
            </motion.div>
          )}

          {/* 5. GAME CLEAR STATE */}
          {gameState === 'clear' && (
            <motion.div
              key="clear"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-xl bg-zinc-950 border border-rose-500/50 rounded-3xl p-6 md:p-8 text-center shadow-[0_0_50px_rgba(244,63,94,0.35)] relative overflow-hidden"
            >
              {/* Loving particles overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-rose-950/20 via-transparent to-transparent" />
              
              <div className="relative z-10 space-y-6">
                
                {/* Ultimate blushing Portrait */}
                <div>
                  <YandereGirl expression="love" madnessLevel={1} />
                </div>

                <div className="space-y-1.5">
                  <span className="inline-flex font-mono text-[10px] tracking-widest px-3 py-1 bg-rose-950 text-rose-300 rounded-full border border-rose-900 font-bold uppercase animate-pulse">
                    🏆 HAPPY ENDING (永遠の融合)
                  </span>
                  <h2 className="text-3xl font-extrabold tracking-tight text-white font-sans bg-clip-text">
                    愛の誓約：完全統合
                  </h2>
                </div>

                {/* Clear Narrative Block */}
                <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5 text-left text-sm leading-relaxed text-zinc-300 space-y-3.5">
                  <p className="font-semibold text-rose-400 text-center font-sans tracking-tight text-base mb-1">
                    「好感度が100に達しました！」
                  </p>
                  <p>
                    あなたは、愛華の激しい恋心のすべてを受け入れることに成功しました。
                    逃げることをやめ、彼女の圧倒的な束縛と独占欲を「究極の幸福」と感じるようになったのです。
                  </p>
                  <p className="text-xs text-rose-300">
                    「うふふ、もう刃物なんて投げないよ。だって、あなたの心も、体も、魂も、全部が私の愛の一部になれたんだもん。私たちは２人で１つの存在…宇宙が滅びるまで、永遠にいっしょだよ♥」
                  </p>
                </div>

                {/* Final Victory Stats */}
                <div className="bg-zinc-950 border border-zinc-800 rounded-xl p-3 grid grid-cols-2 gap-4 text-center text-xs font-mono text-zinc-400">
                  <div>
                    <span>生存回避時間:</span>
                    <p className="text-lg font-bold text-rose-400">{survivalTime} 秒</p>
                  </div>
                  <div>
                    <span>最終親好度:</span>
                    <p className="text-lg font-bold text-rose-400">MAX 100 pt</p>
                  </div>
                </div>

                {/* Reset button */}
                <button
                  onClick={handleRestart}
                  className="w-full py-4 rounded-xl font-bold bg-rose-600 hover:bg-rose-500 active:scale-[0.98] text-white shadow-lg shadow-rose-900/30 font-sans tracking-wider transition-all border border-rose-400/20 inline-flex items-center justify-center gap-2"
                >
                  <RotateCcw size={16} />
                  別の並行世界で再び愛し合う
                </button>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* Footer copyright */}
      <footer className="py-4 text-center text-[10px] text-zinc-600 font-mono tracking-tight select-none border-t border-zinc-950">
        <span>© 2026 AI CO_STUDIO BUILD APPS • EXTREME LOVE ESCAPE ENGINE</span>
      </footer>
    </div>
  );
}
