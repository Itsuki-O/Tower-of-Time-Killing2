// 強化ツリーの配置(工場系のゲームの研究ツリーのように): 左の始まりから右へ、親の右に子。
// 始まりにつながる各「道」をひとかたまりにして上から積み、道の中では本筋をまっすぐ右へ、
// 分かれ道などほかの子は親のすぐ下の行へ(同じ列でぶつかるときだけ下へずらす)。線は直角に折れる。
export interface LNode { id: string; req: string[]; x: number; y: number; ord?: number }
export const COLW = 150, ROWH = 96;
export function treeLayout<T extends LNode>(nodes: T[], rootId: string, order: (a: T, b: T) => number) {
  const map = new Map(nodes.map(n => [n.id, n])); const kids = new Map<string, T[]>();
  for (const n of nodes) { if (n.id === rootId) continue; const p = n.req.find(r => map.has(r)) || rootId; if (!kids.has(p)) kids.set(p, []); kids.get(p)!.push(n); }
  for (const [, l] of kids) l.sort(order);
  const pos = new Map<string, [number, number]>();
  // 道ひとつぶん: 列ごとの空き行を見ながら置く
  const block = (top: T) => { const free = new Map<number, number>(); const put = (n: T, col: number, want: number) => { const row = Math.max(want, free.get(col) ?? 0); pos.set(n.id, [col, row]); free.set(col, row + 1); const ks = kids.get(n.id) || []; ks.forEach((k, i) => put(k, col + 1, i === 0 ? row : row + i)); };
    put(top, 1, 0); return Math.max(...[...free.values()]); };
  pos.set(rootId, [0, 0]); let base = 0; const blocks: { ids: string[]; base: number; h: number }[] = [];
  for (const top of kids.get(rootId) || []) { const before = new Set(pos.keys()); const h = block(top); const ids = [...pos.keys()].filter(k => !before.has(k)); for (const id of ids) { const p = pos.get(id)!; pos.set(id, [p[0], p[1] + base]); } blocks.push({ ids, base, h }); base += h + .5; }
  for (const n of nodes) { const p = pos.get(n.id); if (p) { n.x = p[0] * COLW; n.y = p[1] * ROWH; } }
  const root = map.get(rootId)!; root.y = (base - 1.5) * ROWH / 2;
  const ys = nodes.map(n => n.y); const mid = (Math.min(...ys) + Math.max(...ys)) / 2; for (const n of nodes) n.y -= mid;
  return { blocks: blocks.map(b => ({ y0: b.base * ROWH - mid, y1: (b.base + b.h - 1) * ROWH - mid, first: b.ids[0] })) };
}
