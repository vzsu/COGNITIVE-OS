// Small shared pieces: icons, file saving, fonts.
const I = { sel: 'M5 3l6 16 2.2-6.8L20 10z', dist: 'M3 16L16 3l5 5L8 21zM8 11l2 2M11 8l2 2M14 5l2 2', area: 'M4 7l9-4 7 7-3 10H6z', roof: 'M3 9l9-6 9 6M6 13v7h12v-7M6 13h12', sun: 'M12 8a4 4 0 100 8 4 4 0 000-8zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2', layers: 'M12 3l9 5-9 5-9-5zM3 12.5l9 5 9-5M3 17l9 5 9-5', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM16 16l5 5', lib: 'M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z', save: 'M12 3v12M7 11l5 5 5-5M4 20h16', x: 'M6 6l12 12M18 6L6 18', walk: 'M13 3.5a1.5 1.5 0 100 .1M9 21l3-7-2-3 1-5 4 3 3 1M12 14l3 3 1 4M10 7l-3 2v3', tree: 'M12 22v-8M12 14a6 6 0 01-5-9 6 6 0 0110 0 6 6 0 01-5 9z', home: 'M4 11l8-7 8 7v9H4z', minus: 'M5 12h14', plus: 'M5 12h14M12 5v14', back: 'M15 5l-7 7 7 7', valve: 'M3 7l9 5-9 5zM21 7l-9 5 9 5zM12 12V5M8 5h8', board: 'M3 4h18v13H3zM9 21l3-4 3 4' };
export const icon = (k, s = 20) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${I[k]}"/></svg>`;
export const fonts = () => Promise.all([...['Yatra One', 'Rozha One', 'Khand', 'Tiro Devanagari Sanskrit'].map(f => document.fonts.load(`20px "${f}"`, 'अ')), document.fonts.load('500 20px Mukta', 'अ'), document.fonts.load('700 20px Mukta', 'अ')]);
let dl; export const ready = (async () => { try { dl = await globalThis.claude?.use?.('downloads'); } catch { dl = null; } })();
/** Saves a canvas (PNG) or text. Uses the viewer's download service where there is one. */
export async function save(data, filename) {
  const blob = data instanceof Blob ? data : data instanceof HTMLCanvasElement ? await new Promise(r => data.toBlob(r, 'image/png')) : new Blob([data], { type: 'text/plain' }); await ready;
  if (dl) { await dl.save({ filename, data: blob }); return; } const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = filename; document.body.append(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(a.href), 4e4);
}
export const cv = (w, h, f) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); f?.(c.getContext('2d'), c.width, c.height); return c; };
export const slug = s => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
