export type Expression = 'dere' | 'blush' | 'yandere' | 'rage' | 'love';

export type GameState = 'start' | 'playing' | 'dialogue' | 'gameover' | 'clear';

export type KnifeType = 'normal' | 'dagger' | 'cleaver' | 'tracking' | 'burst';

export interface Knife {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  angle: number;
  spinSpeed: number;
  type: KnifeType;
  warning?: boolean; // tracking warning
  warningTimer?: number;
  targetX?: number;
  targetY?: number;
  opacity?: number;
}

export interface DialogueOption {
  text: string;
  isSuccess: boolean;
  affectionChange: number;
  feedbackDialogue: string;
  feedbackExpression: Expression;
}

export interface DialogueEvent {
  id: number;
  prompt: string;
  options: DialogueOption[];
}
