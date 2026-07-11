import type { Chart } from './types';

export function parseChart(value: unknown): Chart {
  if (!value || typeof value !== 'object') throw new Error('谱面必须是 JSON 对象');
  const c = value as Record<string, unknown>;
  if (typeof c.name !== 'string' || !c.name.trim()) throw new Error('缺少有效的 name');
  if (typeof c.coverUrl !== 'string' || typeof c.musicUrl !== 'string') throw new Error('coverUrl 与 musicUrl 必须是字符串');
  if (typeof c.duration !== 'number' || c.duration <= 0) throw new Error('duration 必须为正数（秒）');
  if (![1,2,3,4,5].includes(c.difficulty as number)) throw new Error('difficulty 必须为 1–5');
  if (!Array.isArray(c.notes)) throw new Error('notes 必须是数组');
  const notes = c.notes.map((raw, index) => {
    const n = raw as Record<string, unknown>;
    if (typeof n.time !== 'number' || n.time < 0 || n.time > (c.duration as number)) throw new Error(`第 ${index + 1} 个音符 time 无效`);
    if (![0,1,2,3].includes(n.lane as number)) throw new Error(`第 ${index + 1} 个音符 lane 必须为 0–3`);
    if (n.type !== 'tap' && n.type !== 'hold') throw new Error(`第 ${index + 1} 个音符 type 无效`);
    if (n.type === 'hold' && (typeof n.duration !== 'number' || n.duration <= 0)) throw new Error(`第 ${index + 1} 个长按音符缺少 duration`);
    return { time:n.time, lane:n.lane, type:n.type, ...(n.type === 'hold' ? {duration:n.duration} : {}) };
  });
  return {...c, notes:notes.sort((a,b)=>a.time-b.time)} as Chart;
}

export function formatTime(seconds:number) { const s=Math.max(0,Math.floor(seconds)); return `${String(Math.floor(s/60)).padStart(2,'0')}:${String(s%60).padStart(2,'0')}`; }
