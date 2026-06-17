import React, { useRef, useEffect, useState } from 'react';
import { Knife, KnifeType, GameState } from '../types';
import { sound } from './SoundManager';

interface DodgeCanvasProps {
  gameState: GameState;
  score: number; // Affection score
  madnessLevel: number; // 1 to 5
  onGameOver: () => void;
  onIncrementTime: () => void; // Triggered when player survives another second
}

export const DodgeCanvas: React.FC<DodgeCanvasProps> = ({
  gameState,
  score,
  madnessLevel,
  onGameOver,
  onIncrementTime,
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  
  // Game dimensions
  const width = 600;
  const height = 400;

  // Player position
  const playerRef = useRef({ x: width / 2, y: height * 0.75, radius: 10 });
  const [controlType, setControlType] = useState<'mouse' | 'keyboard'>('mouse');

  // Input states
  const keysPressed = useRef<{ [key: string]: boolean }>({});
  const mousePos = useRef({ x: width / 2, y: height * 0.75 });
  const isMouseInCanvas = useRef<boolean>(false);

  // Knives list
  const knivesRef = useRef<Knife[]>([]);
  const nextKnifeId = useRef<number>(1);
  const lastSpawnTime = useRef<number>(0);
  
  // High-frequency timers
  const lastSecondSurvived = useRef<number>(0);

  // Particles for effects
  const particlesRef = useRef<Array<{ x: number, y: number, vx: number, vy: number, color: string, alpha: number, size: number, decay: number }>>([]);

  // Spawn constants
  // Calculate spawn interval based on current affection & madness
  const spawnCooldown = Math.max(160, 1000 - score * 6 - madnessLevel * 60);

  // Dynamic values based on performance
  const scaleRef = useRef<number>(1);

  useEffect(() => {
    // Keep track of keys pressed
    const handleKeyDown = (e: KeyboardEvent) => {
      const keys = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'w', 'a', 's', 'd', 'W', 'A', 'S', 'D'];
      if (keys.includes(e.key)) {
        if (gameState === 'playing') {
          e.preventDefault(); // Prevent page scroll
        }
        keysPressed.current[e.key.toLowerCase()] = true;
        setControlType('keyboard');
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState]);

  // Handle canvas sizing/scaling for accurate mouse movement
  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current || gameState !== 'playing') return;

    const rect = canvasRef.current.getBoundingClientRect();
    // Translate mouse coordinate relative to canvas width/height
    const clientX = e.clientX - rect.left;
    const clientY = e.clientY - rect.top;

    // Scale back to internal canvas coordinates
    const x = (clientX / rect.width) * width;
    const y = (clientY / rect.height) * height;

    mousePos.current = { x, y };
    isMouseInCanvas.current = true;
    if (controlType !== 'mouse') {
      setControlType('mouse');
    }
  };

  const handleMouseEnter = () => {
    isMouseInCanvas.current = true;
  };

  const handleMouseLeave = () => {
    isMouseInCanvas.current = false;
  };

  // Main Canvas loop
  useEffect(() => {
    let animationId: number;
    let accumulatedTime = 0;
    let lastTime = performance.now();

    const spawnKnife = (time: number) => {
      const typeChance = Math.random();
      let type: KnifeType = 'normal';

      // Advanced knife types unlocked as madness/affection rises
      if (score > 60 || madnessLevel >= 4) {
        if (typeChance < 0.2) type = 'burst';
        else if (typeChance < 0.45) type = 'tracking';
        else if (typeChance < 0.7) type = 'cleaver';
        else if (typeChance < 0.85) type = 'dagger';
      } else if (score > 30 || madnessLevel >= 2) {
        if (typeChance < 0.3) type = 'cleaver';
        else if (typeChance < 0.55) type = 'dagger';
        else if (typeChance < 0.7) type = 'tracking';
      } else if (score > 10) {
        if (typeChance < 0.3) type = 'dagger';
      }

      // Coordinates setup - spawn from top/left/right boundaries targeting the heart
      const targetX = playerRef.current.x;
      const targetY = playerRef.current.y;
      
      let spawnX = 0;
      let spawnY = -20;
      let vx = 0;
      let vy = 0;
      let spinSpeed = 0;
      let sizeW = 20;
      let sizeH = 40;

      // Randomize spawn position (usually top edge, sometimes sides at higher madness)
      const spawnSides = madnessLevel >= 3 && Math.random() < 0.3;
      if (spawnSides) {
        const fromLeft = Math.random() < 0.5;
        spawnX = fromLeft ? -20 : width + 20;
        spawnY = Math.random() * (height * 0.6); // Spare near bottom
      } else {
        spawnX = Math.random() * width;
        spawnY = -30;
      }

      // Calculate vector towards player
      const angle = Math.atan2(targetY - spawnY, targetX - spawnX);
      
      // Knife speed increases with madness and score
      let velocityMultiplier = 2.5 + madnessLevel * 0.7 + (score / 35);
      
      switch (type) {
        case 'dagger':
          velocityMultiplier *= 1.45; // Very quick daggers
          sizeW = 12;
          sizeH = 26;
          vx = Math.cos(angle) * velocityMultiplier;
          vy = Math.sin(angle) * velocityMultiplier;
          break;
        case 'cleaver':
          velocityMultiplier *= 0.85; // Heavy cleavers, slower
          sizeW = 28;
          sizeH = 34;
          spinSpeed = 0.12 + Math.random() * 0.08;
          vx = Math.cos(angle) * velocityMultiplier;
          vy = Math.sin(angle) * velocityMultiplier;
          break;
        case 'tracking':
          sizeW = 16;
          sizeH = 45;
          // Tracking knives hover first before dive bomb
          vx = 0;
          vy = 0.5; // slow descend during warning
          break;
        case 'burst':
          sizeW = 20;
          sizeH = 20;
          // Head directly to a random spot near player, then stop and explode!
          const targetBurstX = width / 2 + (Math.random() * 200 - 100);
          const targetBurstY = height / 3 + (Math.random() * 80);
          const burstAngle = Math.atan2(targetBurstY - spawnY, targetBurstX - spawnX);
          vx = Math.cos(burstAngle) * (velocityMultiplier * 0.9);
          vy = Math.sin(burstAngle) * (velocityMultiplier * 0.9);
          break;
        default: // normal
          vx = Math.cos(angle) * velocityMultiplier;
          vy = Math.sin(angle) * velocityMultiplier;
          sizeW = 14;
          sizeH = 36;
          break;
      }

      const newKnife: Knife = {
        id: nextKnifeId.current++,
        x: spawnX,
        y: spawnY,
        vx,
        vy,
        width: sizeW,
        height: sizeH,
        angle: angle + Math.PI / 2, // oriented towards trajectory
        spinSpeed,
        type,
        warning: type === 'tracking',
        warningTimer: type === 'tracking' ? 65 : undefined, // ticks of warning
        targetX: type === 'tracking' ? targetX : undefined,
        targetY: type === 'tracking' ? targetY : undefined,
        opacity: 1,
      };

      knivesRef.current.push(newKnife);
      sound.playThrow();
      lastSpawnTime.current = time;
    };

    const updateGame = (time: number) => {
      // 1. Hand player position update based on control scheme
      const player = playerRef.current;
      const speed = 4.5 + madnessLevel * 0.3; // Speed slightly increases at higher level

      if (controlType === 'keyboard') {
        let dx = 0;
        let dy = 0;

        if (keysPressed.current['arrowup'] || keysPressed.current['w']) dy -= 1;
        if (keysPressed.current['arrowdown'] || keysPressed.current['s']) dy += 1;
        if (keysPressed.current['arrowleft'] || keysPressed.current['a']) dx -= 1;
        if (keysPressed.current['arrowright'] || keysPressed.current['d']) dx += 1;

        // Diagonal movement normalization
        if (dx !== 0 && dy !== 0) {
          dx *= 0.7071;
          dy *= 0.7071;
        }

        player.x += dx * speed;
        player.y += dy * speed;
      } else {
        // Drag towards mouse position smoothly
        const dx = mousePos.current.x - player.x;
        const dy = mousePos.current.y - player.y;
        
        // Immediate follow or damp? Very light damping creates standard modern game fluidity
        player.x += dx * 0.45;
        player.y += dy * 0.45;
      }

      // Player canvas collision boundaries
      player.x = Math.max(player.radius + 8, Math.min(width - player.radius - 8, player.x));
      player.y = Math.max(player.radius + 8, Math.min(height - player.radius - 8, player.y));

      // 2. Spawn knives
      if (time - lastSpawnTime.current > spawnCooldown) {
        spawnKnife(time);
      }

      // 3. Update knives positions & warning states
      const activeKnives: Knife[] = [];
      const knivesToBurst: Knife[] = [];

      for (let i = 0; i < knivesRef.current.length; i++) {
        const k = knivesRef.current[i];

        if (k.type === 'tracking' && k.warning) {
          // Warning countdown
          if (k.warningTimer !== undefined) {
            k.warningTimer--;
            // Follow player's target coordinates loosely during warning
            k.targetX = player.x;
            k.targetY = player.y;

            // Move slowly downward
            k.x += k.vx;
            k.y += k.vy;

            if (k.warningTimer <= 0) {
              // Lock on target and charge!
              k.warning = false;
              const angle = Math.atan2(player.y - k.y, player.x - k.x);
              const speed = 6.2 + madnessLevel * 0.8;
              k.vx = Math.cos(angle) * speed;
              k.vy = Math.sin(angle) * speed;
              k.angle = angle + Math.PI / 2;
              sound.playThrow(); // swoosh as it charges
            }
          }
          activeKnives.push(k);
        } else if (k.type === 'burst') {
          // Check if burst knife has arrived at target destination or reached lower 50%
          k.x += k.vx;
          k.y += k.vy;
          
          // Spin slightly too
          k.angle += 0.05;

          // Arrived check (if velocity slows or it reaches the Y target)
          const reachedX = Math.abs(k.vx) < 0.1 || (k.vx > 0 ? k.x >= width * 0.8 : k.x <= width * 0.2);
          const reachedY = k.y >= height * 0.45; // Trigger burst around top-midfield
          
          if (reachedY || reachedX) {
            // Explode!
            knivesToBurst.push(k);
            
            // Add particles for burst explosion
            for (let p = 0; p < 8; p++) {
              particlesRef.current.push({
                x: k.x,
                y: k.y,
                vx: (Math.random() - 0.5) * 5,
                vy: (Math.random() - 0.5) * 5,
                color: '#f43f5e',
                alpha: 1,
                size: 3 + Math.random() * 4,
                decay: 0.04 + Math.random() * 0.03,
              });
            }
          } else {
            activeKnives.push(k);
          }
        } else {
          // Move normal projectiles
          k.x += k.vx;
          k.y += k.vy;

          if (k.spinSpeed > 0) {
            k.angle += k.spinSpeed;
          }

          // Keep within bounds criteria
          const isOutOfBounds = 
            k.x < -100 || 
            k.x > width + 100 || 
            k.y < -100 || 
            k.y > height + 150;

          if (!isOutOfBounds) {
            activeKnives.push(k);
          }
        }

        // --- COLLISION DETECTION (Player vs Knife) ---
        // Knife coordinates center reference
        const kCenterX = k.x;
        const kCenterY = k.y;

        // Narrow down hit size slightly for fair gameplay (usually 60% of original visual dimensions)
        const hitWidth = k.width * 0.6;
        const hitHeight = k.height * 0.65;

        // Approximate collision check using distance from knife center to player heart
        const dist = Math.hypot(kCenterX - player.x, kCenterY - player.y);
        
        // Since knives are slender, if distance is within smaller radius of knife, trigger hit:
        // Or if distance is small. It's a precise circle check.
        // Cleavers have larger hitboxes.
        const hitLimit = player.radius + Math.min(hitWidth, hitHeight);
        
        if (dist < hitLimit) {
          // CRITICAL: Check if it's currently warning (tracking line) - no collision during tracking laser!
          if (!(k.type === 'tracking' && k.warning)) {
            sound.playHit();
            sound.stopHeartbeat();
            onGameOver();
            return; // Terminate game loop on hit!
          }
        }
      }

      // Handle exploding burst knives (generate 6 fragmented daggers)
      knivesToBurst.forEach(bk => {
        const shardCount = 6;
        for (let s = 0; s < shardCount; s++) {
          const angle = (s / shardCount) * Math.PI * 2 + Math.random() * 0.2;
          const speed = 3.6 + madnessLevel * 0.5;
          const shard: Knife = {
            id: nextKnifeId.current++,
            x: bk.x,
            y: bk.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            width: 8,
            height: 18,
            angle: angle + Math.PI / 2,
            spinSpeed: 0.1,
            type: 'dagger',
          };
          activeKnives.push(shard);
        }
      });

      knivesRef.current = activeKnives;

      // 4. Update particles
      particlesRef.current = particlesRef.current
        .map(p => {
          p.x += p.vx;
          p.y += p.vy;
          p.alpha -= p.decay;
          return p;
        })
        .filter(p => p.alpha > 0);

      // Create constant minor trail of hearts from player matching movement
      if (Math.random() < 0.22 && (keysPressed.current['arrowup'] || keysPressed.current['arrowdown'] || keysPressed.current['w'] || keysPressed.current['s'] || keysPressed.current['a'] || keysPressed.current['d'] || controlType === 'mouse')) {
        particlesRef.current.push({
          x: player.x + (Math.random() * 10 - 5),
          y: player.y + player.radius + (Math.random() * 4 - 2),
          vx: (Math.random() - 0.5) * 1.2,
          vy: Math.random() * 1.5 + 0.5,
          color: '#f43f5e',
          alpha: 0.7,
          size: 4 + Math.random() * 5,
          decay: 0.02 + Math.random() * 0.02
        });
      }

      // 5. Time increments (1 second survived = affection points)
      if (time - lastSecondSurvived.current >= 1000) {
        onIncrementTime();
        lastSecondSurvived.current = time;
      }
    };

    const drawGame = (time: number) => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      // Clear with creepy deep red/charcoal tint
      ctx.fillStyle = '#090507';
      ctx.fillRect(0, 0, width, height);

      // Draw faint cybernetic grids for yandere atmosphere
      ctx.strokeStyle = 'rgba(244, 63, 94, 0.05)';
      ctx.lineWidth = 1;
      const gridSize = 30;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw glowing heart borders for playable boundaries
      ctx.strokeStyle = `rgba(244, 63, 94, ${0.15 + madnessLevel * 0.05})`;
      ctx.lineWidth = 4;
      ctx.strokeRect(3, 3, width - 6, height - 6);

      // Draw red laser-like glitch alerts randomly in higher madness
      if (madnessLevel >= 3 && Math.random() < 0.05) {
        ctx.fillStyle = 'rgba(244, 63, 94, 0.08)';
        ctx.fillRect(0, Math.random() * height, width, Math.random() * 5 + 2);
      }

      // 2. Draw Particles
      particlesRef.current.forEach(p => {
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.fillStyle = p.color;

        // Custom particle shape - tiny squares or hearts
        if (p.size > 5) {
          // draw tiny heart
          ctx.beginPath();
          const d = p.size;
          ctx.moveTo(p.x, p.y + d / 4);
          ctx.quadraticCurveTo(p.x, p.y, p.x - d / 2, p.y);
          ctx.quadraticCurveTo(p.x - d, p.y, p.x - d, p.y + d / 2);
          ctx.quadraticCurveTo(p.x - d, p.y + d, p.x, p.y + d * 1.3);
          ctx.quadraticCurveTo(p.x + d, p.y + d, p.x + d, p.y + d / 2);
          ctx.quadraticCurveTo(p.x + d, p.y, p.x + d / 2, p.y);
          ctx.quadraticCurveTo(p.x, p.y, p.x, p.y + d / 4);
          ctx.fill();
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size / 2, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });

      // 3. Draw Player Heart (避ける側の絵: ハート)
      const p = playerRef.current;
      ctx.save();
      // Glowing aura
      ctx.shadowBlur = 15;
      ctx.shadowColor = '#f43f5e';
      ctx.fillStyle = '#ff4a7d';

      ctx.beginPath();
      const d = p.radius * 2.1; // scale factor
      const hx = p.x;
      const hy = p.y - d / 4;
      ctx.moveTo(hx, hy + d / 4);
      // Nice parametric heart design on canvas
      ctx.quadraticCurveTo(hx, hy, hx - d / 2, hy);
      ctx.quadraticCurveTo(hx - d, hy, hx - d, hy + d / 2);
      ctx.quadraticCurveTo(hx - d, hy + d, hx, hy + d * 1.3);
      ctx.quadraticCurveTo(hx + d, hy + d, hx + d, hy + d / 2);
      ctx.quadraticCurveTo(hx + d, hy, hx + d / 2, hy);
      ctx.quadraticCurveTo(hx, hy, hx, hy + d / 4);
      ctx.closePath();
      ctx.fill();
      
      // Draw inner cute white core sparkle
      ctx.shadowBlur = 0;
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(p.x - d / 4, hy + d / 4, d / 6, 0, Math.PI * 2);
      ctx.fill();

      // Show tiny shield / safety ring
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.4)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.radius + 1.5, 0, Math.PI * 2);
      ctx.stroke();

      ctx.restore();

      // 4. Draw Knives
      knivesRef.current.forEach(k => {
        ctx.save();

        // Warning lines (for tracking weapons)
        if (k.type === 'tracking' && k.warning && k.targetX !== undefined && k.targetY !== undefined) {
          ctx.strokeStyle = `rgba(239, 68, 68, ${0.4 + Math.sin(time / 40) * 0.25})`;
          ctx.lineWidth = 1.5;
          ctx.setLineDash([5, 5]);
          ctx.beginPath();
          ctx.moveTo(k.x, k.y);
          ctx.lineTo(k.targetX, k.targetY);
          ctx.stroke();
          ctx.setLineDash([]);

          // Lock on circle outline animation
          ctx.strokeStyle = 'rgba(239, 68, 68, 0.8)';
          ctx.beginPath();
          ctx.arc(k.targetX, k.targetY, 18, 0, Math.PI * 2);
          ctx.stroke();

          // Laser charge point
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.arc(k.x, k.y, 4, 0, Math.PI * 2);
          ctx.fill();
        }

        // Translate and rotate knife pivot
        ctx.translate(k.x, k.y);
        ctx.rotate(k.angle);

        // Drawing different knife assets dynamically with pure Canvas APIs
        if (k.type === 'cleaver') {
          // Heavy Kitchen Cleaver
          // Shadow
          ctx.fillStyle = 'rgba(0,0,0,0.3)';
          ctx.fillRect(-k.width / 2 + 3, -k.height / 2 + 3, k.width, k.height);
          
          // Blade (Silver/Metallic)
          ctx.fillStyle = '#94a3b8'; // Slate blade
          ctx.fillRect(-k.width / 2, -k.height / 2, k.width, k.height * 0.75);
          
          // Blade Edge Highlight
          ctx.fillStyle = '#f1f5f9';
          ctx.fillRect(-k.width / 2, -k.height / 2, 2, k.height * 0.75); // Shiny sharp left border
          
          // Handle (Wood/Brown)
          ctx.fillStyle = '#78350f';
          ctx.fillRect(-4, k.height * 0.25, 8, k.height * 0.25);
          
          // Grip Pins
          ctx.fillStyle = '#e2e8f0';
          ctx.fillRect(-1, k.height * 0.32, 2, 2);
          ctx.fillRect(-1, k.height * 0.42, 2, 2);

          // Blood spot at edge at higher difficulty
          if (madnessLevel >= 3) {
            ctx.fillStyle = '#991b1b';
            ctx.beginPath();
            ctx.arc(-k.width / 3, -k.height / 3, 3, 0, Math.PI*2);
            ctx.fill();
          }
        } 
        else if (k.type === 'dagger') {
          // Sharp glowing kunai/dagger
          ctx.shadowBlur = k.warning ? 10 : 0;
          ctx.shadowColor = '#06b6d4';
          
          // Blade head (triangle)
          ctx.fillStyle = '#e2e8f0';
          ctx.beginPath();
          ctx.moveTo(0, -k.height / 2);
          ctx.lineTo(-k.width / 2, k.height * 0.1);
          ctx.lineTo(k.width / 2, k.height * 0.1);
          ctx.closePath();
          ctx.fill();
          
          // Dark spine line
          ctx.strokeStyle = '#64748b';
          ctx.beginPath();
          ctx.moveTo(0, -k.height / 2);
          ctx.lineTo(0, k.height * 0.1);
          ctx.stroke();

          // Grip Handle (Wrapped Purple/Grip)
          ctx.fillStyle = '#4a044e';
          ctx.fillRect(-2, k.height * 0.1, 4, k.height * 0.3);

          // Dagger Pommel Circle
          ctx.strokeStyle = '#e2e8f0';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(0, k.height * 0.4, 3, 0, Math.PI * 2);
          ctx.stroke();
        } 
        else if (k.type === 'tracking') {
          // Giant Scissors / Long Pin (Glowing Red)
          ctx.fillStyle = '#1e1b4b'; // Deep dark violet blade core
          ctx.fillRect(-3, -k.height / 2, 6, k.height * 0.8);
          
          // Red scissors handles at pivot bottom
          ctx.fillStyle = '#e11d48';
          ctx.beginPath();
          ctx.arc(-6, k.height * 0.35, 6, 0, Math.PI*2);
          ctx.arc(6, k.height * 0.35, 6, 0, Math.PI*2);
          ctx.stroke();
          
          // Glowing tips
          ctx.fillStyle = '#ef4444';
          ctx.beginPath();
          ctx.moveTo(0, -k.height/2);
          ctx.lineTo(-2, -k.height/2+10);
          ctx.lineTo(2, -k.height/2+10);
          ctx.closePath();
          ctx.fill();
        }
        else if (k.type === 'burst') {
          // A crystal dark pink cluster that bursts
          ctx.fillStyle = '#ca3a60';
          ctx.strokeStyle = '#fda4af';
          ctx.lineWidth = 1.5;
          ctx.shadowBlur = 6;
          ctx.shadowColor = '#f43f5e';
          
          ctx.beginPath();
          const r = k.width / 2;
          ctx.arc(-r / 2, 0, r / 2, Math.PI, 0, false);
          ctx.arc(r / 2, 0, r / 2, Math.PI, 0, false);
          ctx.lineTo(0, r * 1.25);
          ctx.closePath();
          ctx.fill();
          ctx.stroke();

          // Black crack lines representing collapse loading
          ctx.strokeStyle = '#18181b';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(0, -r/2);
          ctx.lineTo(0, r);
          ctx.moveTo(-r/2, r/3);
          ctx.lineTo(r/2, r/4);
          ctx.stroke();
        }
        else {
          // Standard Kitchen Chef Knife
          // Silver metallic blade
          ctx.fillStyle = '#cbd5e1';
          ctx.beginPath();
          ctx.moveTo(0, -k.height / 2); // tip
          ctx.lineTo(-k.width / 2, k.height * 0.15); // left edge heel
          ctx.lineTo(k.width / 2, k.height * 0.15); // spine flat
          ctx.closePath();
          ctx.fill();

          // Dark spine highlight
          ctx.fillStyle = '#475569';
          ctx.beginPath();
          ctx.moveTo(0, -k.height / 2 + 3);
          ctx.lineTo(k.width / 2, k.height * 0.15);
          ctx.lineTo(1, k.height * 0.15);
          ctx.closePath();
          ctx.fill();

          // Wood hilt
          ctx.fillStyle = '#1e1b4b'; // Violet metal hilt
          ctx.fillRect(-k.width / 2 - 1, k.height * 0.15, k.width + 2, 3);
          
          // Handle
          ctx.fillStyle = '#5c2d17'; // brown handle
          ctx.fillRect(-3, k.height * 0.15 + 3, 6, k.height * 0.35);

          // Pommel spike
          ctx.fillStyle = '#cbd5e1';
          ctx.fillRect(-1, k.height * 0.15 + 3 + k.height * 0.35, 2, 2);
        }

        ctx.restore();
      });

      // Overlay a creeping blood vignette on borders based on madness
      if (madnessLevel >= 4) {
        const bloodGrad = ctx.createRadialGradient(width/2, height/2, width/3, width/2, height/2, width*0.6);
        bloodGrad.addColorStop(0, 'rgba(0,0,0,0)');
        bloodGrad.addColorStop(0.7, 'rgba(127, 29, 29, 0.05)');
        bloodGrad.addColorStop(1, `rgba(127, 29, 29, ${0.12 * (madnessLevel - 3)})`);
        ctx.fillStyle = bloodGrad;
        ctx.fillRect(0,0,width,height);
      }
    };

    const loop = (timestamp: number) => {
      if (gameState !== 'playing') {
        accumulatedTime = 0;
        return;
      }

      const elapsed = timestamp - lastTime;
      lastTime = timestamp;
      accumulatedTime += elapsed;

      // Safe limit delta to prevent massive jumps when switching tabs
      const cappedDelta = Math.min(elapsed, 100);

      // Simple stable fixed update pattern
      updateGame(timestamp);
      drawGame(timestamp);

      animationId = requestAnimationFrame(loop);
    };

    if (gameState === 'playing') {
      // Clear game elements & reset to fresh/safe state
      knivesRef.current = [];
      particlesRef.current = [];
      playerRef.current = { x: width / 2, y: height * 0.75, radius: 10 };
      mousePos.current = { x: width / 2, y: height * 0.75 };
      lastSpawnTime.current = performance.now();
      lastSecondSurvived.current = performance.now();

      lastTime = performance.now();
      animationId = requestAnimationFrame(loop);
      
      // Start heartbeat synthesizer
      sound.startHeartbeat(madnessLevel);
    } else {
      sound.stopHeartbeat();
    }

    return () => {
      cancelAnimationFrame(animationId);
      sound.stopHeartbeat();
    };
  }, [gameState, score, madnessLevel, controlType]);

  return (
    <div className="flex flex-col items-center bg-zinc-950/90 rounded-2xl p-4 border border-rose-950/60 shadow-2xl overflow-hidden max-w-full">
      {/* HUD Header */}
      <div className="flex items-center justify-between w-full mb-3 px-1 text-sm">
        <div className="flex items-center gap-3">
          <span className="text-zinc-500 font-mono text-xs">CONTROL:</span>
          <div className="flex bg-zinc-900 border border-zinc-800 rounded-lg p-0.5">
            <button
              onClick={() => { sound.playClick(); setControlType('mouse'); }}
              className={`px-2.5 py-1 text-xs rounded-md transition-all font-sans font-medium ${
                controlType === 'mouse'
                  ? 'bg-rose-950/70 border border-rose-900/60 text-rose-300 shadow-md'
                  : 'text-zinc-400 hover:text-rose-400'
              }`}
            >
              マウス / タッチ
            </button>
            <button
              onClick={() => { sound.playClick(); setControlType('keyboard'); }}
              className={`px-2.5 py-1 text-xs rounded-md transition-all font-sans font-medium ${
                controlType === 'keyboard'
                  ? 'bg-rose-950/70 border border-rose-900/60 text-rose-300 shadow-md'
                  : 'text-zinc-400 hover:text-rose-400'
              }`}
            >
              キーボード (WASD)
            </button>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-rose-400 font-mono text-xs animate-pulse">● PLAYFIELD INGRESS</span>
        </div>
      </div>

      {/* Main Board Stage wrapper */}
      <div className="relative border border-pink-950/30 rounded-xl overflow-hidden cursor-crosshair max-w-full bg-zinc-950/60 flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={width}
          height={height}
          onMouseMove={handleMouseMove}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="w-full max-w-[600px] h-auto aspect-[1.5] block border border-transparent shadow-[0_10px_30px_rgba(0,0,0,0.85)]"
        />

        {/* Interactive Mouse Entry Helper Overlay */}
        {gameState === 'playing' && controlType === 'mouse' && !isMouseInCanvas.current && (
          <div className="absolute inset-0 bg-black/85 backdrop-blur-[2px] flex flex-col items-center justify-center text-center p-6 select-none pointer-events-none border border-rose-950/40 rounded-xl">
            <div className="text-rose-500 text-3xl mb-3 animate-ping">♥</div>
            <p className="text-sm text-zinc-100 font-sans tracking-tight font-medium mb-1">
              この画面内にカーソルを入れてください
            </p>
            <p className="text-xs text-zinc-400 font-sans">
              (入れると自動でハートがあなたの手元へ吸い付きます。)
            </p>
          </div>
        )}
      </div>

      {/* Tips / Instructions bar */}
      <div className="w-full text-center mt-3 text-xs text-zinc-400 font-mono tracking-tight select-none">
        {controlType === 'mouse' ? (
          <span>🖱️ マウス/タッチ移動で、飛んでくるすべての刃物を回避せよ！</span>
        ) : (
          <span>⌨️ 【W,A,S,D】 or 【↑,↓,←,→】 キーでハートを動かそう！</span>
        )}
        <span className="text-rose-500 font-bold ml-2">※当たると即即死</span>
      </div>
    </div>
  );
};
