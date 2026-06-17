import React, { useMemo } from 'react';
import { Expression } from '../types';
import { motion } from 'motion/react';

interface YandereGirlProps {
  expression: Expression;
  madnessLevel: number; // 1 to 5
}

export const YandereGirl: React.FC<YandereGirlProps> = ({ expression, madnessLevel }) => {
  // Rich premium dark chocolate/cocoa base with gorgeous neon pink mesh highlights (Livertine Age colab style)
  const hairColor = useMemo(() => {
    switch (expression) {
      case 'love': return '#2f1f23'; // Warm affectionate dark cocoa brown
      case 'rage': return '#1a0d0f'; // Dark charcoal crimson fuming black
      case 'yandere': return '#1d0b13'; // Intense deep cherry plum-black
      case 'blush': return '#302125'; // Soft lovely cocoa mocha
      default: return '#251b1e'; // Elegant dark cocoa chocolate brown (Japanese Jirai-Kei)
    }
  }, [expression]);

  const hairShadowColor = useMemo(() => {
    switch (expression) {
      case 'rage': return '#050102'; // Pure pitch black
      case 'yandere': return '#080004'; // Deep obsidian cherry shadow
      default: return '#100a0d'; // Deepest midnight shadow
    }
  }, [expression]);

  const hairHighlightColor = useMemo(() => {
    switch (expression) {
      case 'love': return '#ff509b'; // Lovingly bright bubblegum pink mesh
      case 'rage': return '#f43f5e'; // Warning alarm crimson-pink mesh
      case 'yandere': return '#e825a0'; // Psycho electric hot fuchsia mesh
      default: return '#ff2d7e'; // Premium vivid neon magenta-pink (Iconic Jirai Mesh)
    }
  }, [expression]);

  const eyeColor = useMemo(() => {
    switch (expression) {
      case 'rage': return '#ff1a40'; // Burning electric red
      case 'yandere': return '#ff40b0'; // Psycho glowing hot pink
      default: return '#ff5294'; // Gorgeous deep rose gemstone pink
    }
  }, [expression]);

  // Is shaking based on mental status
  const isShaking = expression === 'rage' || (expression === 'yandere' && madnessLevel >= 4);

  return (
    <div className="relative w-64 h-64 mx-auto flex items-center justify-center select-none">
      
      {/* Volumetric ambient background fog / glow */}
      <div 
        className={`absolute inset-0 rounded-full blur-3xl transition-all duration-1000 ease-in-out ${
          expression === 'rage' 
            ? 'bg-red-900/60 scale-125' 
            : expression === 'yandere' 
              ? 'bg-fuchsia-950/70 scale-115' 
              : 'bg-rose-500/10'
        }`} 
      />

      {/* Floating particles (Real-time cinematic depth) */}
      {expression === 'love' && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {[...Array(9)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-rose-400 text-lg select-none filter drop-shadow-[0_2px_4px_rgba(244,63,94,0.4)]"
              initial={{ 
                x: 100 + Math.sin(i) * 50,
                y: 130,
                scale: 0.2, 
                opacity: 0 
              }}
              animate={{ 
                y: [-20, -75 - Math.random() * 45],
                x: [100 + Math.sin(i) * 50, 100 + Math.sin(i) * 65 + (Math.random() * 40 - 20)],
                scale: [0.3, 1.25, 0.5], 
                opacity: [0, 0.95, 0] 
              }}
              transition={{ 
                duration: 2.5 + Math.random() * 1.5, 
                repeat: Infinity, 
                delay: i * 0.25,
                ease: "easeOut"
              }}
            >
              ♥
            </motion.div>
          ))}
        </div>
      )}

      {/* Reality Glitches / Purple Dark Mist for Yandere */}
      {expression === 'yandere' && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-fuchsia-500 font-bold text-xl filter drop-shadow-[0_0_8px_rgba(168,85,247,0.5)]"
              initial={{ 
                x: 110 + (Math.random() * 140 - 70), 
                y: 110 + (Math.random() * 80 - 40),
                opacity: 0,
                scale: 0.4
              }}
              animate={{ 
                y: [110, 5 + Math.random() * 15],
                x: [110 + (Math.random() * 140 - 70), 110 + (Math.random() * 160 - 80)],
                opacity: [0, 0.85, 0],
                scale: [0.4, 1.35, 0.4],
                rotate: [0, 360]
              }}
              transition={{ 
                duration: 3 + Math.random() * 2, 
                repeat: Infinity, 
                delay: i * 0.35 
              }}
            >
              🌀
            </motion.div>
          ))}
        </div>
      )}

      {/* Real-time lightning / rage veins when she is furious */}
      {expression === 'rage' && (
        <div className="absolute inset-0 pointer-events-none overflow-visible">
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-red-500 font-extrabold text-2xl filter drop-shadow-[0_2px_10px_rgba(239,68,68,0.7)]"
              style={{
                top: `${40 + Math.random() * 110}px`,
                left: `${30 + Math.random() * 170}px`,
              }}
              initial={{ opacity: 0, scale: 0.3 }}
              animate={{ 
                opacity: [0, 1, 0],
                scale: [0.3, 1.5, 0.5],
                rotate: [-25, 25]
              }}
              transition={{ 
                duration: 0.2 + Math.random() * 0.25, 
                repeat: Infinity, 
                delay: i * 0.1 
              }}
            >
              ⚡
            </motion.div>
          ))}
        </div>
      )}

      {/* High-Fidelity SVG Portrait */}
      <motion.svg
        viewBox="0 0 200 200"
        className="w-full h-full drop-shadow-[0_16px_32px_rgba(0,0,0,0.65)]"
        animate={
          isShaking 
            ? { 
                x: [-1.2, 1.2, -1.8, 1.8, -0.8, 0.8, 0],
                y: [0.8, -0.8, 1.2, -1.2, 0.4, -0.4, 0],
              } 
            : { 
                y: [0, -3, 0] 
              }
        }
        transition={
          isShaking
            ? { 
                duration: 0.16, 
                repeat: Infinity, 
                ease: 'easeInOut' 
              }
            : { 
                duration: 4.2, 
                repeat: Infinity, 
                ease: 'easeInOut' 
              }
        }
      >
        <defs>
          {/* 3D Realistic Soft Skin Gradient with subtle peach and rose undertones */}
          <linearGradient id="realisticSkin" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#fffcfd" />
            <stop offset="45%" stopColor="#fff2f5" />
            <stop offset="85%" stopColor="#ffe6ea" />
            <stop offset="100%" stopColor="#fecdd3" />
          </linearGradient>

          {/* Chin volumetric shading (translucent peach shadow) */}
          <linearGradient id="3dChinShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe4e9" stopOpacity="0" />
            <stop offset="60%" stopColor="#fecdd3" stopOpacity="0.3" />
            <stop offset="85%" stopColor="#fda4af" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#fb7185" stopOpacity="0.8" />
          </linearGradient>

          {/* Sclera Eyeball Shading - The absolute secret to professional anime depth */}
          <linearGradient id="scleraShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#cbd5e1" stopOpacity="0.85" />
            <stop offset="30%" stopColor="#e2e8f0" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#f8fafc" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Hair back 3D shade map */}
          <linearGradient id="hairGrad3D" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={hairColor} />
            <stop offset="40%" stopColor={hairShadowColor} />
            <stop offset="100%" stopColor="#080205" />
          </linearGradient>

          {/* Translucent Hair Tips Blending to prevent harsh vector cutoffs */}
          <linearGradient id="hairTipBlend" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={hairColor} stopOpacity="1" />
            <stop offset="70%" stopColor={hairColor} stopOpacity="0.95" />
            <stop offset="100%" stopColor="#fff2f5" stopOpacity="0.5" />
          </linearGradient>

          {/* Glassy realistic gemstone iris gradients */}
          <linearGradient id="gemEyeGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0a0305" />
            <stop offset="25%" stopColor="#2e0510" />
            <stop offset="55%" stopColor="#5c001e" />
            <stop offset="80%" stopColor={eyeColor} />
            <stop offset="100%" stopColor="#fff1f2" />
          </linearGradient>

          <linearGradient id="gemEyePsycho" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a000d" />
            <stop offset="35%" stopColor="#4c0021" />
            <stop offset="65%" stopColor={eyeColor} />
            <stop offset="85%" stopColor="#ffb3d1" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.9" />
          </linearGradient>

          {/* Translucent shadows for realistic eyelashes and volumetric upper eye depth */}
          <linearGradient id="upperEyeShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f070e" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#5c0032" stopOpacity="0" />
          </linearGradient>

          {/* High-contrast shadow mask for horror/ominous look */}
          <linearGradient id="yandereRealShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#13010a" stopOpacity="0.92" />
            <stop offset="45%" stopColor="#3b0121" stopOpacity="0.75" />
            <stop offset="75%" stopColor="#700641" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9d174d" stopOpacity="0" />
          </linearGradient>

          {/* Fury lighting shadow mask */}
          <linearGradient id="furyRealShadow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#130103" stopOpacity="0.95" />
            <stop offset="45%" stopColor="#45010c" stopOpacity="0.8" />
            <stop offset="75%" stopColor="#881337" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9f1239" stopOpacity="0" />
          </linearGradient>

          {/* Soft volumetric cheek blush - airbrushed style */}
          <radialGradient id="3dBlushGrad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fda4af" stopOpacity="0.85" />
            <stop offset="50%" stopColor="#fecdd3" stopOpacity="0.5" />
            <stop offset="85%" stopColor="#ffe4e6" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffe4e6" stopOpacity="0" />
          </radialGradient>

          {/* Nose soft contour grad */}
          <linearGradient id="noseShadowGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fecdd3" stopOpacity="0.75" />
            <stop offset="100%" stopColor="#fecdd3" stopOpacity="0" />
          </linearGradient>

          {/* Lip gloss gradient (soft 3D volume lips) */}
          <linearGradient id="lipGlossGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffe4e6" />
            <stop offset="35%" stopColor="#ff4d7d" />
            <stop offset="75%" stopColor="#e11d48" />
            <stop offset="100%" stopColor="#881337" />
          </linearGradient>

          {/* Hair Soft Silk Highlight (Angel Ring) */}
          <linearGradient id="angelSilk" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="15%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="35%" stopColor={hairHighlightColor} stopOpacity="0.85" />
            <stop offset="50%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="65%" stopColor={hairHighlightColor} stopOpacity="0.85" />
            <stop offset="85%" stopColor="#ffffff" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Sailor/grommet shadow */}
          <radialGradient id="knotShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#450107" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#450107" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* ======================================================== */}
        {/* 1. BACK HAIR (ELEGANT LONG CASING BLACK HAIR) */}
        {/* ======================================================== */}
        {/* Deep luxurious black back hair flowing behind her shoulders all the way to bottom of the canvas */}
        <path d="M 50,75 Q 15,90 10,211 L 190,211 Q 185,90 150,75 Z" fill="url(#hairGrad3D)" stroke="#0a050c" strokeWidth="0.8" />
        
        {/* Underhair shadow locks to create realism / spacing / strand separation */}
        <path d="M 32,132 C 12,152 14,183 24,211 M 168,132 C 188,152 186,183 176,211" fill="none" stroke="#05010a" strokeWidth="2.5" opacity="0.95" />
        <path d="M 40,110 Q 20,150 22,211" fill="none" stroke="#1d1521" strokeWidth="1.5" />
        <path d="M 160,110 Q 180,150 178,211" fill="none" stroke="#1d1521" strokeWidth="1.5" />

        {/* ======================================================== */}
        {/* 2. SILK STRAIGHT SIDELOCKS & CHIC WAVY TWINTAILS WITH PINK MESH HIGHLIGHTS */}
        {/* ======================================================== */}
        {/* Left Wavy Twintail Group */}
        <motion.g
          animate={{ rotate: isShaking ? [-3.0, 3.0] : [-1.5, 2.5], x: isShaking ? [-0.5, 0.5] : [0, 0] }}
          transition={{ duration: isShaking ? 0.14 : 3.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ originX: "44px", originY: "74px" }}
        >
          {/* Behind Shadow strands */}
          <path d="M 44,74 C 20,80 -10,120 -5,165 C -2,185 10,205 18,211 C 12,190 8,160 18,125 C 25,100 35,85 44,74 Z" fill={hairShadowColor} />
          {/* Main dark chocolate pigtail body */}
          <path d="M 42,74 C 18,80 -12,120 -7,165 C -4,185 8,205 16,211 C 10,190 6,160 16,125 C 23,100 33,85 42,74 Z" fill="url(#hairGrad3D)" stroke="#1a0b0e" strokeWidth="0.8" />
          
          {/* Secondary lock for realistic organic separation */}
          <path d="M 35,80 C 15,100 -2,140 -4,175 C -5,190 -1,202 5,211 C 2,195 2,165 14,135 Z" fill="url(#hairGrad3D)" stroke="#1a0b0e" strokeWidth="0.6" />

          {/* Gorgeous Vibrant Pink Collab Highlights Mesh in Left Pigtail */}
          <path d="M 38,85 C 18,105 2,145 1,180 C 0,190 2,198 8,206 C 5,190 5,168 15,140 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.5" />
          <path d="M 28,110 C 12,130 5,158 5,185" fill="none" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        </motion.g>

        {/* Right Wavy Twintail Group */}
        <motion.g
          animate={{ rotate: isShaking ? [3.0, -3.0] : [1.5, -2.5], x: isShaking ? [0.5, -0.5] : [0, 0] }}
          transition={{ duration: isShaking ? 0.14 : 4.1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ originX: "156px", originY: "74px" }}
        >
          {/* Behind Shadow strands */}
          <path d="M 156,74 C 180,80 210,120 205,165 C 202,185 190,205 182,211 C 188,190 192,160 182,125 C 175,100 165,85 156,74 Z" fill={hairShadowColor} />
          {/* Main dark chocolate pigtail body */}
          <path d="M 158,74 C 182,80 212,120 207,165 C 204,185 192,205 184,211 C 190,190 194,160 184,125 C 177,100 167,85 158,74 Z" fill="url(#hairGrad3D)" stroke="#1a0b0e" strokeWidth="0.8" />
          
          {/* Secondary lock for realistic organic separation */}
          <path d="M 165,80 C 185,100 202,140 204,175 C 205,190 201,202 195,211 C 198,195 198,165 186,135 Z" fill="url(#hairGrad3D)" stroke="#1a0b0e" strokeWidth="0.6" />

          {/* Gorgeous Vibrant Pink Collab Highlights Mesh in Right Pigtail */}
          <path d="M 162,85 C 182,105 198,145 199,180 C 200,190 198,198 192,206 C 195,190 195,168 185,140 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.5" />
          <path d="M 172,110 C 188,130 195,158 195,185" fill="none" stroke="#ffffff" strokeWidth="1" strokeLinecap="round" opacity="0.3" />
        </motion.g>

        {/* Elegant Matching Pink Ribbons tying the pigtails with reactive sway animations */}
        <motion.g
          animate={{ rotate: isShaking ? [-4, 4] : [-2, 2] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse" }}
          style={{ originX: "44px", originY: "74px" }}
        >
          <g transform="translate(44, 74)">
            <ellipse cx="0" cy="1" rx="8" ry="4.5" fill="#120205" opacity="0.3" />
            <path d="M 0,0 C -11,-7 -11,7 0,0" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.8" />
            <path d="M -1,-1 C -7,-4 -7,4 -1,-1" fill="#ffa2c5" opacity="0.5" />
            <path d="M 0,0 C 11,-7 11,7 0,0" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.8" />
            <path d="M 1,-1 C 7,-4 7,4 1,-1" fill="#ffa2c5" opacity="0.5" />
            <circle cx="0" cy="0" r="2.8" fill="#ffffff" stroke="#6f0326" strokeWidth="0.6" />
            <circle cx="0" cy="0" r="2" fill={hairHighlightColor} />
            <path d="M -1,1.5 L -6,13 L -2,12.5 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.4" />
            <path d="M 1,1.5 L 4,13.5 L 1,12.5 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.4" />
          </g>
        </motion.g>

        <motion.g
          animate={{ rotate: isShaking ? [4, -4] : [2, -2] }}
          transition={{ duration: 2.1, repeat: Infinity, repeatType: "reverse" }}
          style={{ originX: "156px", originY: "74px" }}
        >
          <g transform="translate(156, 74)">
            <ellipse cx="0" cy="1" rx="8" ry="4.5" fill="#120205" opacity="0.3" />
            <path d="M 0,0 C -11,-7 -11,7 0,0" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.8" />
            <path d="M -1,-1 C -7,-4 -7,4 -1,-1" fill="#ffa2c5" opacity="0.5" />
            <path d="M 0,0 C 11,-7 11,7 0,0" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.8" />
            <path d="M 1,-1 C 7,-4 7,4 1,-1" fill="#ffa2c5" opacity="0.5" />
            <circle cx="0" cy="0" r="2.8" fill="#ffffff" stroke="#6f0326" strokeWidth="0.6" />
            <circle cx="0" cy="0" r="2" fill={hairHighlightColor} />
            <path d="M -1,1.5 L -4,13.5 L -1,12.5 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.4" />
            <path d="M 1,1.5 L 6,13 L 2,12.5 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.4" />
          </g>
        </motion.g>

        {/* Left Long Sidelock draping over schoolgirl shoulder with subtle sway animation */}
        <motion.g
          animate={{ rotate: isShaking ? [-1.5, 1.5] : [-0.8, 1.2] }}
          transition={{ duration: isShaking ? 0.15 : 4.0, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ originX: "40px", originY: "72px" }}
        >
          {/* Shadow layer */}
          <path d="M 40,73 C 33,96 43,141 47,211 L 57,211 C 53,141 41,96 43,73 Z" fill={hairShadowColor} />
          {/* Main strand */}
          <path d="M 39,72 C 32,95 42,140 46,211 L 56,211 C 52,140 40,95 42,72 Z" fill="url(#hairGrad3D)" stroke="#0e0e11" strokeWidth="0.8" />
          {/* Shine highlight */}
          <path d="M 41,85 Q 40,140 48,195" fill="none" stroke={hairHighlightColor} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

        {/* Right Long Sidelock draping over schoolgirl shoulder with subtle sway animation */}
        <motion.g
          animate={{ rotate: isShaking ? [1.5, -1.5] : [0.8, -1.2] }}
          transition={{ duration: isShaking ? 0.15 : 4.3, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
          style={{ originX: "160px", originY: "72px" }}
        >
          {/* Shadow layer */}
          <path d="M 160,73 C 167,96 157,141 153,211 L 143,211 C 147,141 159,96 157,73 Z" fill={hairShadowColor} />
          {/* Main strand */}
          <path d="M 161,72 C 168,95 158,140 154,211 L 144,211 C 148,140 160,95 158,72 Z" fill="url(#hairGrad3D)" stroke="#0e0e11" strokeWidth="0.8" />
          {/* Shine highlight */}
          <path d="M 159,85 Q 160,140 152,195" fill="none" stroke={hairHighlightColor} strokeOpacity="0.4" strokeWidth="2.5" strokeLinecap="round" />
        </motion.g>

        {/* ======================================================== */}
        {/* 3. STREETWEAR PINK PULLOVER PARKA (LIVERTINE AGE COLLAB) */}
        {/* ======================================================== */}
        {/* Neck */}
        <path d="M 87,142 L 87,172 L 113,172 L 113,142 Z" fill="#ffe2e7" />
        {/* Dynamic 3D Neck shadow under Chin */}
        <path d="M 87,142 Q 100,155 113,142 L 113,156 Q 100,166 87,156 Z" fill="#fbbfca" opacity="0.8" />
        <path d="M 87,156 Q 100,165 113,156" fill="none" stroke="#f43f5e" strokeWidth="1" opacity="0.3" />

        {/* Hoodie Base - Cozy Oversized Street-style Vibrant Pink */}
        <path d="M 52,172 L 148,172 L 178,211 L 22,211 Z" fill="#ff4d85" stroke="#cc2055" strokeWidth="0.8" />
        
        {/* Hoodie Draped Folds on Shoulders to create three-dimensional realism */}
        <path d="M 52,172 C 34,172 26,192 22,211 L 55,211 C 58,198 52,185 52,172 Z" fill="#e5336d" stroke="#bd1750" strokeWidth="0.6" opacity="0.9" />
        <path d="M 148,172 C 166,172 174,192 178,211 L 145,211 C 142,198 148,185 148,172 Z" fill="#e5336d" stroke="#bd1750" strokeWidth="0.6" opacity="0.9" />
        
        {/* Soft fabric crease shadows inside the pink parka */}
        <path d="M 58,176 Q 75,198 72,211" fill="none" stroke="#d6245f" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
        <path d="M 142,176 Q 125,198 128,211" fill="none" stroke="#d6245f" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />

        {/* Inner shadow/lining of the neck opening */}
        <path d="M 80,172 Q 100,192 120,172 Z" fill="#2d2226" />
        {/* Under-throat natural shadow */}
        <path d="M 86,172 L 114,172 L 100,185 Z" fill="#1c0f13" opacity="0.5" />

        {/* Fashionable dark high-collar accent peeking from the neck slot */}
        <path d="M 82,171 Q 100,180 118,171 Q 100,190 82,171" fill="#1c1619" stroke="#0f090b" strokeWidth="0.5" />

        {/* Hood Drawstring Metal Eyelets (Grommets) */}
        <circle cx="88" cy="183" r="2" fill="#d1d5db" stroke="#374151" strokeWidth="0.5" />
        <circle cx="88" cy="183" r="1.1" fill="#111827" />

        <circle cx="112" cy="183" r="2" fill="#d1d5db" stroke="#374151" strokeWidth="0.5" />
        <circle cx="112" cy="183" r="1.1" fill="#111827" />

        {/* Cute White Hoodie Drawstrings hanging down elegantly with motion sways */}
        <motion.path 
          d="M 88,184 Q 83,196 85,209" 
          fill="none" 
          stroke="#ffffff" 
          strokeWidth="1.8" 
          strokeLinecap="round"
          animate={{ d: isShaking ? ["M 88,184 Q 85,196 87,209", "M 88,184 Q 81,196 83,209"] : ["M 88,184 Q 83,196 85,209", "M 88,184 Q 85,196 84,209"] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        {/* Silver metal drawstring tip */}
        <motion.circle 
          cx="85" cy="210" r="1.5" 
          fill="url(#gemEyeGrad)" 
          stroke="#d1d5db" 
          strokeWidth="0.5"
          animate={{ cx: isShaking ? [87, 83] : [85, 84], cy: isShaking ? [209, 209] : [210, 210] }}
          transition={{ duration: 1.8, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />

        <motion.path 
          d="M 112,184 Q 117,196 115,209" 
          fill="none" 
          stroke="#ffffff" 
          strokeWidth="1.8" 
          strokeLinecap="round"
          animate={{ d: isShaking ? ["M 112,184 Q 119,196 117,209", "M 112,184 Q 113,196 115,209"] : ["M 112,184 Q 117,196 115,209", "M 112,184 Q 115,196 116,209"] }}
          transition={{ duration: 2.1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />
        {/* Silver metal drawstring tip */}
        <motion.circle 
          cx="115" cy="210" r="1.5" 
          fill="url(#gemEyeGrad)" 
          stroke="#d1d5db" 
          strokeWidth="0.5"
          animate={{ cx: isShaking ? [117, 115] : [115, 116], cy: isShaking ? [209, 209] : [210, 210] }}
          transition={{ duration: 2.1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
        />


        {/* ======================================================== */}
        {/* 4. BASE HEAD & DELICATE 3D SKIN SHADING */}
        {/* ======================================================== */}
        {/* Ears with realistic helix and earlobe folds */}
        <g>
          {/* Left Ear */}
          <path d="M 46,106 C 39,105 32,112 33,121 C 34,127 41,128 46,123 Z" fill="#ffe6ea" stroke="#fb7185" strokeWidth="0.8" />
          <path d="M 43,110 C 39,111 38,116 41,119 M 42,115 L 37,116" fill="none" stroke="#fb7185" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
          
          {/* Right Ear */}
          <path d="M 154,106 C 161,105 168,112 167,121 C 166,127 159,128 154,123 Z" fill="#ffe6ea" stroke="#fb7185" strokeWidth="0.8" />
          <path d="M 157,110 C 161,111 162,116 159,119 M 158,115 L 163,116" fill="none" stroke="#fb7185" strokeWidth="0.8" opacity="0.6" strokeLinecap="round" />
        </g>

        {/* Head Base using Realistic Skin Depth & Jaw Contour */}
        <path d="M 48,90 Q 48,144 100,162 Q 152,144 152,90 Z" fill="url(#realisticSkin)" stroke="#fb7185" strokeWidth="1" />
        
        {/* Volumetric shadow emphasizing three-dimensional chin and jaw line */}
        <path d="M 48,90 Q 48,144 100,162 Q 152,144 152,90 Z" fill="url(#3dChinShadow)" />


        {/* ======================================================== */}
        {/* 5. VOLUMETRIC SOFT CHEEK BLUSH */}
        {/* ======================================================== */}
        {(expression === 'blush' || expression === 'love' || expression === 'dere' || expression === 'yandere') && (
          <g opacity={expression === 'yandere' ? 0.75 : 0.95}>
            {/* Soft airbrushed cheek blush */}
            <circle cx="68" cy="129" r={expression === 'blush' ? "22" : "16"} fill="url(#3dBlushGrad)" />
            <circle cx="132" cy="129" r={expression === 'blush' ? "22" : "16"} fill="url(#3dBlushGrad)" />
            
            {/* Styled hand-drawn anime diagonal blush lines */}
            {(expression === 'blush' || expression === 'dere') && (
              <g stroke="#f43f5e" strokeWidth="1.2" strokeLinecap="round" opacity="0.85">
                <line x1="62" y1="125" x2="66" y2="131" />
                <line x1="67" y1="125" x2="71" y2="131" />
                <line x1="72" y1="125" x2="76" y2="131" />
                <line x1="124" y1="125" x2="128" y2="131" />
                <line x1="129" y1="125" x2="133" y2="131" />
                <line x1="134" y1="125" x2="138" y2="131" />
              </g>
            )}
          </g>
        )}


        {/* ======================================================== */}
        {/* 6. GLOSSY SPECULAR EYE LAYERS / EXCESSIVE HORROR SHADOWS */}
        {/* ======================================================== */}
        {expression === 'love' ? (
          // Sweetly-closed laughing anime eyes with delicate double vector lashes
          <>
            {/* Top lash lines */}
            <path d="M 58,112 Q 74,96 90,112" fill="none" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 55,113 L 61,117 M 87,113 L 83,117 M 74,101 Q 75,98 78,100" fill="none" stroke="#1c1917" strokeWidth="2.2" />
            <path d="M 59,114 Q 74,100 89,114" fill="none" stroke="#1c1917" strokeWidth="1.5" opacity="0.5" />
            
            <path d="M 110,112 Q 126,96 142,112" fill="none" stroke="#1c1917" strokeWidth="4.5" strokeLinecap="round" />
            <path d="M 113,113 L 117,117 M 145,113 L 139,117 M 126,101 Q 125,98 122,100" fill="none" stroke="#1c1917" strokeWidth="2.2" />
            <path d="M 111,114 Q 126,100 141,114" fill="none" stroke="#1c1917" strokeWidth="1.5" opacity="0.5" />

            {/* Glowing floating cheek hearts */}
            <path d="M 64,136 Q 68,133 72,136 Q 76,133 80,136 Q 80,140 72,145 Q 64,140 64,136" fill="#f43f5e" opacity="0.95" />
            <path d="M 120,136 Q 124,133 128,136 Q 132,133 136,136 Q 136,140 128,145 Q 120,140 120,136" fill="#f43f5e" opacity="0.95" />
          </>
        ) : expression === 'blush' ? (
          // Sweet downcast bashful gaze
          <>
            {/* Sclera and upper shadow */}
            <ellipse cx="74" cy="116" rx="13" ry="14" fill="#ffffff" />
            <ellipse cx="74" cy="116" rx="13" ry="14" fill="url(#scleraShadow)" />
            
            <ellipse cx="126" cy="116" rx="13" ry="14" fill="#ffffff" />
            <ellipse cx="126" cy="116" rx="13" ry="14" fill="url(#scleraShadow)" />

            {/* Double eyelid crease lines */}
            <path d="M 60,101 Q 74,96 88,101" fill="none" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />
            <path d="M 112,101 Q 126,96 140,101" fill="none" stroke="#fda4af" strokeWidth="2" strokeLinecap="round" />

            {/* Downcast styled lashes */}
            <path d="M 57,114 Q 74,103 91,114" fill="none" stroke="#25131b" strokeWidth="4.8" strokeLinecap="round" />
            <path d="M 109,114 Q 126,103 143,114" fill="none" stroke="#25131b" strokeWidth="4.8" strokeLinecap="round" />
            
            {/* Highly shaded, reflective gemstone irises */}
            <ellipse cx="74" cy="120" rx="11" ry="12.5" fill="url(#gemEyeGrad)" stroke="#110c0e" strokeWidth="1.2" />
            <ellipse cx="126" cy="120" rx="11" ry="12.5" fill="url(#gemEyeGrad)" stroke="#110c0e" strokeWidth="1.2" />
            
            {/* Lens top shade overlay */}
            <path d="M 63,112 M 63,114 C 63,116 85,116 85,114 Z" fill="url(#upperEyeShadow)" opacity="0.8" />
            <path d="M 115,112 M 115,114 C 115,116 137,116 137,114 Z" fill="url(#upperEyeShadow)" opacity="0.8" />

            {/* Glint highlights */}
            <circle cx="70.5" cy="115.5" r="3.6" fill="#ffffff" />
            <circle cx="122.5" cy="115.5" r="3.6" fill="#ffffff" />
            <circle cx="78" cy="123" r="1.8" fill="#ffffff" opacity="0.85" />
            <circle cx="130" cy="123" r="1.8" fill="#ffffff" opacity="0.85" />
          </>
        ) : expression === 'yandere' ? (
          // EERIE OBSESSIVE PSYCHO LOOK WITH SHADOWCASTING & DILATION
          <>
            {/* Sclera & realistic shading */}
            <ellipse cx="74" cy="113" rx="16.5" ry="16.5" fill="#fefefe" stroke="#1c1917" strokeWidth="2.5" />
            <ellipse cx="74" cy="113" rx="16.2" ry="16.2" fill="url(#scleraShadow)" />

            <ellipse cx="126" cy="113" rx="16.5" ry="16.5" fill="#fefefe" stroke="#1c1917" strokeWidth="2.5" />
            <ellipse cx="126" cy="113" rx="16.2" ry="16.2" fill="url(#scleraShadow)" />

            {/* Creepy Dilated spirals inside irises */}
            <circle cx="74" cy="113" r="12" fill="url(#gemEyePsycho)" />
            <circle cx="126" cy="113" r="12" fill="url(#gemEyePsycho)" />

            {/* Concentric insanity ringing lines reflecting manic state */}
            <circle cx="74" cy="113" r="8" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,2" opacity="0.9" />
            <circle cx="126" cy="113" r="8" fill="none" stroke="#f43f5e" strokeWidth="1" strokeDasharray="3,2" opacity="0.9" />

            <circle cx="74" cy="113" r="5" fill="none" stroke="#e825a0" strokeWidth="0.8" opacity="0.75" />
            <circle cx="126" cy="113" r="5" fill="none" stroke="#e825a0" strokeWidth="0.8" opacity="0.75" />

            {/* Unfocused fine pinpoint pupil */}
            <circle cx="74" cy="113" r="1.8" fill="#000000" />
            <circle cx="126" cy="113" r="1.8" fill="#000000" />

            {/* Floating obsession glints */}
            <path d="M 74,109 L 76.2,112.5 L 71.8,112.5 Z" fill="#ffffff" opacity="0.9" />
            <path d="M 126,109 L 128.2,112.5 L 123.8,112.5 Z" fill="#ffffff" opacity="0.9" />

            {/* Upper eyelash framing with slanting menacing thickness */}
            <path d="M 52,103 Q 74,97 94,103" fill="none" stroke="#150a11" strokeWidth="4.8" strokeLinecap="round" />
            <path d="M 106,103 Q 126,97 148,103" fill="none" stroke="#150a11" strokeWidth="4.8" strokeLinecap="round" />

            <path d="M 52,103 L 49,106" stroke="#150a11" strokeWidth="2.5" />
            <path d="M 148,103 L 151,106" stroke="#150a11" strokeWidth="2.5" />

            {/* Cast shadow mask from upper bangs (deep horror) */}
            <path d="M 48,90 L 152,90 L 152,126 L 48,126 Z" fill="url(#yandereRealShadow)" opacity="0.9" pointerEvents="none" />
          </>
        ) : expression === 'rage' ? (
          // THERMONUCLEAR GLOWING RAGE (RED SLIT CAT-PUPILS AND AGITATED CAPILLARIES)
          <>
            {/* Sclera & Capillaries */}
            <ellipse cx="73" cy="116" rx="14" ry="12" fill="#fff5f5" stroke="#1c0205" strokeWidth="2.8" />
            <path d="M 60,110 L 68,115 M 59,114 Q 65,115 67,118" stroke="#ef4444" strokeWidth="0.8" opacity="0.95" />
            <ellipse cx="127" cy="116" rx="14" ry="12" fill="#fff5f5" stroke="#1c0205" strokeWidth="2.8" />
            <path d="M 140,110 L 132,115 M 141,114 Q 135,115 133,118" stroke="#ef4444" strokeWidth="0.8" opacity="0.95" />

            {/* Sharp slanted fuming eyelashes */}
            <path d="M 53,101 L 91,112" stroke="#0f0103" strokeWidth="5.5" strokeLinecap="round" />
            <path d="M 147,101 L 109,112" stroke="#0f0103" strokeWidth="5.5" strokeLinecap="round" />

            {/* Radioactive demonic gemstone pupil */}
            <ellipse cx="72" cy="116" rx="6.5" ry="10" fill="#dc2626" />
            <ellipse cx="128" cy="116" rx="6.5" ry="10" fill="#dc2626" />
            
            {/* Razor-sharp white slit pupil */}
            <line x1="72" y1="108" x2="72" y2="124" stroke="#ffffff" strokeWidth="1.8" />
            <line x1="128" y1="108" x2="128" y2="124" stroke="#ffffff" strokeWidth="1.8" />

            {/* Face anger veins */}
            <path d="M 91,92 L 96,92 M 93.5,89.5 L 93.5,94.5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />
            <path d="M 104.5,90 L 109.5,90 M 107,87.5 L 107,92.5" stroke="#dc2626" strokeWidth="2" strokeLinecap="round" />

            {/* Heavy fury shroud cast shadow */}
            <path d="M 48,90 L 152,90 L 152,126 Q 100,118 48,126 Z" fill="url(#furyRealShadow)" opacity="0.95" pointerEvents="none" />
          </>
        ) : (
          // PREMIUM GEMSTONE "DERE" IRIS (COMPLEX SPARKLES & HEART SPECULARS)
          <>
            {/* Eyelid deep crease detail */}
            <path d="M 59,101 Q 74,95 87,100" fill="none" stroke="#fda4af" strokeWidth="2.2" opacity="0.85" />
            <path d="M 113,100 Q 126,95 141,101" fill="none" stroke="#fda4af" strokeWidth="2.2" opacity="0.85" />

            {/* Ultra-thick, soft feathered eyelashes */}
            <path d="M 54,107 Q 75,94 94,107" fill="none" stroke="#161214" strokeWidth="5" strokeLinecap="round" />
            {/* Top eyeliner volume shadow */}
            <path d="M 54,107 Q 75,95 94,107 L 94,110 Q 75,98 54,110 Z" fill="#2d1c25" opacity="0.3" />
            
            {/* Eyelash secondary flick endpoints */}
            <path d="M 92,104 Q 97,99 100,104" fill="none" stroke="#161214" strokeWidth="2.6" />
            <path d="M 56,105 Q 50,100 48,105" fill="none" stroke="#161214" strokeWidth="2.6" />

            <path d="M 106,107 Q 125,94 146,107" fill="none" stroke="#161214" strokeWidth="5" strokeLinecap="round" />
            <path d="M 108,104 Q 103,99 100,104" fill="none" stroke="#161214" strokeWidth="2.6" />
            <path d="M 144,105 Q 150,100 152,105" fill="none" stroke="#161214" strokeWidth="2.6" />

            {/* Glowing gemstone multidimensional irises */}
            <ellipse cx="74" cy="112" rx="12.5" ry="14.5" fill="url(#gemEyeGrad)" stroke="#110d10" strokeWidth="1.8" />
            <ellipse cx="126" cy="112" rx="12.5" ry="14.5" fill="url(#gemEyeGrad)" stroke="#110d10" strokeWidth="1.8" />

            {/* Translucent lens shadow from eyelashes overlay */}
            <path d="M 61.5,108 Q 74,102 86.5,108 C 86.5,103 61.5,103 61.5,108 Z" fill="url(#upperEyeShadow)" opacity="0.8" />
            <path d="M 113.5,108 Q 126,102 138.5,108 C 138.5,103 113.5,103 113.5,108 Z" fill="url(#upperEyeShadow)" opacity="0.8" />

            {/* Sparkling glossy glass reflections */}
            {/* Big diamond highlight */}
            <circle cx="69.2" cy="105.2" r="4.2" fill="#ffffff" />
            <circle cx="121.2" cy="105.2" r="4.2" fill="#ffffff" />
            <circle cx="69.2" cy="105.2" r="2.2" fill="#ffffff" />
            {/* Soft medium highlight */}
            <circle cx="78.5" cy="118.5" r="2.5" fill="#ffffff" opacity="0.85" />
            <circle cx="130.5" cy="118.5" r="2.5" fill="#ffffff" opacity="0.85" />
            {/* Little sub highlight spark */}
            <circle cx="70" cy="118" r="1.1" fill="#ffffff" opacity="0.7" />
            <circle cx="122" cy="118" r="1.1" fill="#ffffff" opacity="0.7" />

            {/* Glinting cute pink heart embedded in pupils */}
            <path d="M 72,114.5 Q 74,112.5 76,114.5 Q 76,116.5 74,118.5 Q 72,116.5 72,114.5 Z" fill="#ffe4e6" opacity="0.9" />
            <path d="M 124,114.5 Q 126,112.5 128,114.5 Q 128,116.5 126,118.5 Q 124,116.5 124,114.5 Z" fill="#ffe4e6" opacity="0.9" />
          </>
        )}


        {/* ======================================================== */}
        {/* 7. RE-SCULPTED DELICATE EYEBROWS */}
        {/* ======================================================== */}
        {expression === 'rage' ? (
          <>
            <path d="M 50,92 L 88,103" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
            <path d="M 50,92 L 88,103" stroke="#251216" strokeWidth="4.2" strokeLinecap="round" />
            <path d="M 150,92 L 112,103" stroke="#000000" strokeWidth="6" strokeLinecap="round" />
            <path d="M 150,92 L 112,103" stroke="#251216" strokeWidth="4.2" strokeLinecap="round" />
          </>
        ) : expression === 'yandere' ? (
          <>
            {/* Worried, raised slanting eyebrows (absolute tragic look) */}
            <path d="M 57,94 Q 74,77 88,95" fill="none" stroke="#161214" strokeWidth="3" strokeLinecap="round" />
            <path d="M 143,94 Q 126,77 112,95" fill="none" stroke="#161214" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : expression === 'blush' ? (
          <>
            {/* Bashful soft curved eyebrows */}
            <path d="M 55,94 Q 72,83 86,97" fill="none" stroke="#1a1417" strokeWidth="3" strokeLinecap="round" />
            <path d="M 145,94 Q 128,83 114,97" fill="none" stroke="#1a1417" strokeWidth="3" strokeLinecap="round" />
          </>
        ) : (
          <>
            {/* Soft, beautiful, flowing vector anime eyebrows */}
            <path d="M 55,89 Q 74,77 90,90" fill="none" stroke="#1c1318" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M 145,89 Q 126,77 110,90" fill="none" stroke="#1c1318" strokeWidth="3.2" strokeLinecap="round" />
          </>
        )}


        {/* ======================================================== */}
        {/* 8. 3D DEFINED NOSE (SOFT SHADOW AND HIGHLIGHT PRESET) */}
        {/* ======================================================== */}
        {/* Soft realistic light cast shadow for nose */}
        <polygon points="98,124 103,124 100,128 97,126" fill="url(#noseShadowGrad)" />
        {/* Nose contour line */}
        <path d="M 98,125 Q 100,128 101,125" fill="none" stroke="#cca2ad" strokeWidth="1.8" strokeLinecap="round" opacity="0.6" />
        <path d="M 99,126 Q 100,127 101,126" fill="none" stroke="#110709" strokeWidth="1" strokeLinecap="round" />
        {/* Specular highlight on nose tip */}
        <ellipse cx="102" cy="126" rx="1.5" ry="1.2" fill="#ffffff" opacity="0.7" />


        {/* ======================================================== */}
        {/* 9. REALISTIC GLOSSY ANIME LIPS (NATURAL DEPTH SHEENS) */}
        {/* ======================================================== */}
        {expression === 'rage' ? (
          // Fearsome open screaming mouth with teeth, fangs & tongue shading
          <g>
            {/* Base shadow recess */}
            <path d="M 81,141 Q 100,167 119,141 Q 100,134 81,141 Z" fill="#600216" stroke="#000000" strokeWidth="2.8" />
            {/* Sharp, realistic anime fangs */}
            <polygon points="85,140 89.5,145.5 91.5,140" fill="#ffffff" stroke="#31020a" strokeWidth="0.5" />
            <polygon points="115,140 110.5,145.5 108.5,140" fill="#ffffff" stroke="#31020a" strokeWidth="0.5" />
            {/* Bottom teeth row */}
            <path d="M 91,159 Q 100,154 109,159" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
            {/* Volumetric pink tongue */}
            <ellipse cx="100" cy="155" rx="7.5" ry="5.5" fill="#f43f5e" />
            <ellipse cx="100" cy="153" rx="5" ry="3" fill="#fda4af" opacity="0.6" />
          </g>
        ) : expression === 'yandere' ? (
          // Eerie, volumetric psychotic grin (3D lip gloss added to show manic composure)
          <g>
            {/* Creepy mouth line with minor fangs hint */}
            <path d="M 80,140 Q 100,158 120,140" fill="none" stroke="#1a0410" strokeWidth="4.8" strokeLinecap="round" strokeLinejoin="round" />
            
            {/* Soft pink bottom lip shine overlay */}
            <path d="M 84,144 Q 100,154 116,144" fill="none" stroke="url(#lipGlossGrad)" strokeWidth="3.2" strokeLinecap="round" opacity="0.72" />
            {/* Tiny spec highlights on wet grin corners */}
            <circle cx="85" cy="144" r="1.1" fill="#ffffff" />
            <circle cx="115" cy="144" r="1.1" fill="#ffffff" />
            
            {/* Corner Dimples */}
            <path d="M 77,142 Q 76.5,138 78.5,139 M 123,142 Q 123.5,138 121.5,139" fill="none" stroke="#1a0410" strokeWidth="2.5" />
          </g>
        ) : expression === 'blush' ? (
          // Bashful lip-bite wiggly line (Very cute and organic)
          <g>
            <path d="M 89,142 Q 95,145.5 100,141.5 Q 105,137.5 111,142" fill="none" stroke="#251219" strokeWidth="3.5" strokeLinecap="round" />
            <ellipse cx="100" cy="144" rx="5" ry="2" fill="#f43f5e" opacity="0.5" />
            <circle cx="101" cy="143" r="0.8" fill="#ffffff" opacity="0.8" />
          </g>
        ) : expression === 'love' ? (
          // Radiant wide-open toothy smile with rich wet gloss reflections
          <g>
            {/* Mouth Base */}
            <path d="M 82,138 Q 100,161 118,138 Z" fill="url(#gemEyeGrad)" stroke="#11050a" strokeWidth="2" />
            {/* Top pearly white teeth line */}
            <path d="M 83.5,139 Q 100,144.5 116.5,139" fill="none" stroke="#ffffff" strokeWidth="3" />
            {/* Gloss shine on the lower lip bulge */}
            <path d="M 88,143 Q 100,155 112,143" fill="none" stroke="url(#lipGlossGrad)" strokeWidth="3.5" opacity="0.85" />
            <ellipse cx="100" cy="151" rx="4" ry="2.5" fill="#ffffff" opacity="0.85" /> {/* Wet specular gloss dot */}
          </g>
        ) : (
          // ELEGANT DEFAULT CHIC SMILE WITH 3D LIP GLOSS
          <g>
            {/* Sweet main curved mouth line */}
            <path d="M 85,140 Q 100,149.5 115,140" fill="none" stroke="#25101a" strokeWidth="3.8" strokeLinecap="round" />
            {/* Soft pink bottom lip flesh fold */}
            <path d="M 89,143 Q 100,149 111,143" fill="none" stroke="url(#lipGlossGrad)" strokeWidth="3" opacity="0.7" />
            {/* Gloss Sparkle highlight on bottom gloss lip */}
            <ellipse cx="102" cy="145" rx="1.8" ry="0.9" fill="#ffffff" opacity="0.9" />
          </g>
        )}


        {/* ======================================================== */}
        {/* 10. FRONT BANGS (3D MULTI-LAYER LOCKS & DELICATE HIGHLIGHTS) */}
        {/* ======================================================== */}
        {/* Translucent ambient shadows cast by hair on the eyes/face */}
        <path d="M 45,60 Q 100,111 58,119 Q 47,106 45,60" fill={hairShadowColor} opacity="0.45" />
        <path d="M 155,60 Q 100,111 142,119 Q 153,106 155,60" fill={hairShadowColor} opacity="0.45" />

        {/* Outer Hair frame block */}
        {/* Left thick lock framing cheek */}
        <path d="M 45,74 C 43,104 50,135 54,160 C 57,135 56,104 56,74 Z" fill="url(#hairGrad3D)" stroke="#200105" strokeWidth="0.8" />
        <path d="M 52,90 Q 42,115 48,135" fill="none" stroke={hairHighlightColor} strokeWidth="1" opacity="0.3" />

        {/* Right thick lock framing cheek */}
        <path d="M 155,74 C 157,104 150,135 146,160 C 143,135 144,104 144,74 Z" fill="url(#hairGrad3D)" stroke="#200105" strokeWidth="0.8" />
        <path d="M 148,90 Q 158,115 152,135" fill="none" stroke={hairHighlightColor} strokeWidth="1" opacity="0.3" />
        
        {/* Center Sweeping Realistic Bangs with Chunky Pink Mesh Highlights */}
        <path d="M 64,52 Q 80,95 86,104 Q 85,82 92,52" fill="url(#hairGrad3D)" stroke="#1a0003" strokeWidth="0.8" />
        {/* Pink highlight mesh matching reference style */}
        <path d="M 70,52 Q 81,91 85,100 L 88,100 Q 84,81 88,52 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.5" />
        
        {/* Fine sub strand to create realistic depth gaps */}
        <path d="M 75,54 Q 84,86 87,95" fill="url(#hairGrad3D)" opacity="0.85" />

        <path d="M 136,52 Q 120,95 114,104 Q 115,82 108,52" fill="url(#hairGrad3D)" stroke="#1a0003" strokeWidth="0.8" />
        {/* Pink highlight mesh matching reference style */}
        <path d="M 130,52 Q 119,91 115,100 L 112,100 Q 116,81 112,52 Z" fill={hairHighlightColor} stroke="#6f0326" strokeWidth="0.5" />

        <path d="M 125,54 Q 116,86 113,95" fill="url(#hairGrad3D)" opacity="0.85" />

        {/* Centermost delicate strand */}
        <path d="M 91,50 Q 101,98 103,101 Q 103,85 109,50" fill="url(#hairGrad3D)" stroke="#1a0003" strokeWidth="0.6" />
        {/* Dense pink streak inside the center hair wisps */}
        <path d="M 94,50 Q 100,94 101,98 Q 101,84 104,50" fill={hairHighlightColor} />
        
        {/* Side cute wisps */}
        <path d="M 48,90 Q 37,105 43,120 T 48,90" fill="url(#hairGrad3D)" opacity="0.95" />
        <path d="M 152,90 Q 163,105 157,120 T 152,90" fill="url(#hairGrad3D)" opacity="0.95" />

        {/* Tiny stray hair fibers to give it organic anime realism */}
        <path d="M 83,100 Q 86,108 88,103" fill="none" stroke={hairColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 117,100 Q 114,108 112,103" fill="none" stroke={hairColor} strokeWidth="1.2" strokeLinecap="round" />
        <path d="M 102,98 Q 104,105 105,101" fill="none" stroke={hairColor} strokeWidth="1" strokeLinecap="round" />

        {/* Elegant Red schoolgirl hairpin on left hair lock */}
        <path d="M 52,78 L 64,81" stroke="#e11d48" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M 53,79 L 63,81" stroke="#ffe4e6" strokeWidth="0.8" strokeLinecap="round" />


        {/* ======================================================== */}
        {/* 11. PREMIUM GLOWING HAIR "ANGEL SILK" HIGHLIGHTS */}
        {/* ======================================================== */}
        <g opacity="0.9">
          {/* Beautiful silk reflection band wrapping the upper crown */}
          <ellipse cx="100" cy="58" rx="36" ry="4.5" fill="url(#angelSilk)" transform="rotate(-4 100 58)" />
          
          {/* Long back hair spec highlights */}
          <path d="M 23,116 Q 18,145 25,180" fill="none" stroke="#fff5f6" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
          <path d="M 177,116 Q 182,145 175,180" fill="none" stroke="#fff5f6" strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </g>
      </motion.svg>
    </div>
  );
};
