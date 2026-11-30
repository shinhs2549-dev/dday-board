// 할 일 목록으로 알림 문구를 만든다. (파이어베이스와 상관없는 순수 함수라 따로 시험할 수 있음)
const WD = '일월화수목금토';

export function kstToday(now = new Date()) {
  return new Date(now.getTime() + 9 * 3600e3).toISOString().slice(0, 10);
}
const utc = s => { const [y, m, d] = s.split('-').map(Number); return Date.UTC(y, m - 1, d); };
export const diff = (due, today) => Math.round((utc(due) - utc(today)) / 864e5);
const fmt = s => { const d = new Date(utc(s)); return `${d.getUTCMonth() + 1}/${d.getUTCDate()}(${WD[d.getUTCDay()]})`; };
const short = (t, n = 16) => (t.length > n ? t.slice(0, n - 1) + '…' : t);
const names = (list, n = 2) =>
  list.slice(0, n).map(t => short(t.title)).join(', ') + (list.length > n ? ` 외 ${list.length - n}개` : '');

const valid = t => t && typeof t.title === 'string' && t.title.trim() && /^\d{4}-\d{2}-\d{2}$/.test(String(t.due || ''));

// mode: 'morning'(08:20) | 'evening'(15:30). 보낼 게 없으면 null.
export function buildMessage(tasks, mode, today) {
  const open = tasks.filter(t => valid(t) && !t.done)
    .map(t => ({ ...t, d: diff(t.due, today) }))
    .sort((a, b) => a.d - b.d || String(a.title).localeCompare(String(b.title), 'ko'));
  const late = open.filter(t => t.d < 0);
  const d0 = open.filter(t => t.d === 0);
  const d1 = open.filter(t => t.d === 1);
  const d3 = open.filter(t => t.d === 2 || t.d === 3);
  const lines = [];

  if (mode === 'morning') {
    if (late.length) lines.push(`지난 마감 ${late.length}개: ${names(late)}`);
    if (d0.length) lines.push(`오늘 마감: ${names(d0)}`);
    if (d1.length) lines.push(`내일 마감: ${names(d1)}`);
    if (d3.length) lines.push(`3일 안: ${names(d3)}`);
    if (!lines.length) {
      const next = open[0];
      lines.push(next ? `급한 일 없음 · 다음 마감 ${short(next.title)} D-${next.d}` : '남은 일이 없어요');
    }
    return { title: `오늘 할 일 · 남은 일 ${open.length}개`, body: lines.join('\n') };
  }

  // 퇴근 전: 오늘·밀린 일·내일 마감만. 없으면 보내지 않음.
  if (d0.length) lines.push(`오늘 마감 아직 남음: ${names(d0)}`);
  if (late.length) lines.push(`밀린 일 ${late.length}개: ${names(late)}`);
  if (d1.length) lines.push(`내일 마감: ${names(d1)}`);
  if (!lines.length) return null;
  return { title: '퇴근 전 체크', body: lines.join('\n') + '\n끝낸 일은 보드에서 체크해 주세요.' };
}

export { fmt };
