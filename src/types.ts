export type Lane = 0 | 1 | 2 | 3;
export type NoteType = 'tap' | 'hold';
export interface ChartNote { time: number; lane: Lane; type: NoteType; duration?: number }
export interface Chart { name: string; artist?: string; coverUrl: string; musicUrl: string; duration: number; difficulty: 1|2|3|4|5; notes: ChartNote[] }
export type Screen = 'library'|'countdown'|'playing'|'paused'|'transitioning'|'results';
export interface HitResult { score:number; combo:number; maxCombo:number; perfect:number; great:number; miss:number }
