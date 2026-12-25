import './style.css';
import { lab, store, validTable } from './lab.js';
import { View, thumbs } from './scene.js';
import { PARTS, isVolt, isSpec } from './parts.js';
import { EXPERIMENTS } from './experiments.js';
import * as U from './ui.js';
import * as I from './instruments.js';
import { TABLE } from './trace.js';
import * as R from './robot.js';
import * as RU from './robotui.js';
import { ride, dropWafer, toolWorld } from './attach.js';
import { size } from './models.js';
import { clamp, deg } from './optics.js';
const { $, $$, ui, ic } = U;
document.querySelectorAll('[data-ic]').forEach(e => e.insertAdjacentHTML('afterbegin', ic(e.dataset.ic)));
let view; try { view = ui.view = new View($('#scene')); } catch (e) { $('#fatal').hidden = false; throw e; }
document.fonts?.ready.then(() => { for (const l of view.labels.values()) l.text = null; view.sync(); });

// ---------- what happens when something changes
let top = false; function frameAll(quick) {        // fit all the parts in the free part of the screen
  if (!lab.els.length) return view.look(0, 0, 1150, 640, top, quick); let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; for (const e of lab.els) { let [a, b] = size(e.type); if (e.type === 'slide') a = e.p.L + 130; const c = Math.abs(Math.cos(e.a * deg)), s = Math.abs(Math.sin(e.a * deg)), w = (a * c + b * s) / 2, h = (a * s + b * c) / 2; x0 = Math.min(x0, e.x - w); x1 = Math.max(x1, e.x + w); y0 = Math.min(y0, e.y - h - (e.type === 'robot' && !top ? 250 : 0)); y1 = Math.max(y1, e.y + h); }
  view.look((x0 + x1) / 2, (y0 + y1) / 2, Math.max(x1 - x0 + 60, 420), Math.max(y1 - y0 + 90, 200), top, quick);
}
ui.refit = () => requestAnimationFrame(() => { if (U.mobile() && !lab.touched) frameAll(true); });
const refresh = () => { lab.refresh(); view.light(lab.ev); safety(); };
function safety() { const l = lab.ev.open.lost, e = $('#safety'); e.hidden = !l.length; if (l.length) { const p = l.reduce((a, r) => a + r.P, 0); $('span', e).textContent = `${l.length > 1 ? l.length + ' beams leave' : 'A beam leaves'} the table (${I.si(p, 'W', 2)}). Stop ${l.length > 1 ? 'them' : 'it'} with a beam dump.`; } }
function room() { document.documentElement.dataset.room = lab.env.lights ? 'on' : 'off'; $('#b-light').setAttribute('aria-pressed', lab.env.lights); $$('#menu [data-env]').forEach(b => b.setAttribute('aria-checked', !!lab.env[b.dataset.env])); $('#menu [data-slow]').setAttribute('aria-checked', view.slow); $('#menu [data-names]').setAttribute('aria-checked', view.showLabels !== false); view.lights(); }
lab.on(w => {
  if (w === 'load' || w === 'experiment') { refresh(); view.sync(); room(); U.inspector(); U.dock(); $('#expname').textContent = (EXPERIMENTS.find(e => e.id === lab.exp) || {}).name; if (w === 'experiment') { I.scanner.keep.length = 0; I.stopScan(); lab.scan = lab.fit = null; lab.touched = false; ui.right = 0; I.scanner.view = 'time'; Object.assign(I.spm, { ref: null, hold: null, cur: null }); Object.assign(I.cur, { scope: null, mark: null, scan: null }); I.ph.key = ''; I.lk.hist.length = 0; U.guide(); U.setTab('guide'); frameAll(); U.dock(); } }
  if (w === 'param') { view.sync(); }
  if (w === 'select') { if (!U.mobile() && !ui.right && !lab.touched && lab.el(lab.sel)?.type === 'robot') { ui.right = 300; U.pads(); frameAll(); } view.layout(); view.need = true; U.inspector(); if (U.mobile() && lab.sel) { if (ui.sheet !== 'part') U.sheet('part'); } else if (U.mobile() && ui.sheet === 'part') U.sheet('part'); else if (!drag) U.pads(); }
  if (w === 'scan') { U.redrawRes(); }
  if (w === 'robot') { lab.dirty = true; view.sync(); }
  later();
});
let st = null; const later = () => { clearTimeout(st); st = setTimeout(() => store.save(), 600); };

// ---------- pointer: choose, move, turn, look at a beam
const cv = $('#scene'); let drag = null, downAt = null; const grid = (v, e) => e.altKey ? v : Math.round(v / 12.5) * 12.5;
cv.addEventListener('pointerdown', e => {
  if (e.button > 0 || I.scanner.run || RU.busy()) return; if (document.activeElement !== document.body) document.activeElement.blur?.(); const h = view.pick(e); downAt = [e.clientX, e.clientY]; if (!h || (e.pointerType === 'touch' && drag)) { drag = null; return; } view.orbit.enabled = false; cv.setPointerCapture(e.pointerId); if (h.tool) { const rb = lab.el(lab.sel), t = toolWorld(rb), hh = t.y + 12, p = view.onTable(e, hh), y = view.onWall(e, t.x, t.z); drag = { tool: h.tool, id: rb.id, hh, dx: t.x - (p?.x ?? t.x), dy: t.z - (p?.y ?? t.z), dh: t.y - (y ?? t.y), tx: t.x, tz: t.z, moved: false }; return; } const el = lab.el(h.handle ? lab.sel : h.id); const p = view.onTable(e, h.handle ? 4 : h.p.y); drag = { turn: !!h.handle, id: el.id, dx: el.x - (p?.x ?? el.x), dy: el.y - (p?.y ?? el.y), h: h.handle ? 4 : h.p.y, moved: false, x0: el.x, y0: el.y }; $('#tip').hidden = true;
}, { capture: true });
cv.addEventListener('pointermove', e => {
  if (drag?.tool) { const rb = lab.el(drag.id); if (!rb) return; if (!drag.moved) { if (Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 3) return; drag.moved = true; lab.mark(); } if (drag.tool === 'up') { const y = view.onWall(e, drag.tx, drag.tz); if (y !== null) RU.dragTool(rb, { y: Math.max(16, y + drag.dh) }); } else { const p = view.onTable(e, drag.hh); if (p) RU.dragTool(rb, { x: p.x + drag.dx, z: p.y + drag.dy }); } bubble(e, `${toolWorld(rb).y.toFixed(0)} mm high`); return; }
  if (drag) {
    const far = Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]); if (!drag.moved && far < (e.pointerType === 'touch' ? 9 : 4)) return; const el = lab.el(drag.id), p = view.onTable(e, drag.h); if (!el || !p) return; if (!drag.moved) { drag.moved = true; lab.mark(); if (el.type === 'siwafer' && el.at && !drag.turn) { if (el.at.k !== 'holder') el.a = 90; delete el.at; } if (!drag.turn && !U.mobile()) lab.select(el.id); }
    if (drag.turn) { let a = Math.atan2(p.y - el.y, p.x - el.x) / deg; a = e.altKey ? Math.round(a * 10) / 10 : Math.round(a / 2.5) * 2.5; for (let k = -360; k <= 360; k += 45) if (Math.abs(a - k) < 3.2 && !e.altKey) a = k; a = +((a + 720) % 360).toFixed(1); if (a !== el.a) lab.set(el.id, 'a', a); bubble(e, `${+a.toFixed(1)}°`); }
    else { const x = clamp(grid(p.x + drag.dx, e), -TABLE.w / 2 + 12, TABLE.w / 2 - 12), y = clamp(grid(p.y + drag.dy, e), -TABLE.h / 2 + 12, TABLE.h / 2 - 12); if (x !== el.x || y !== el.y) { el.x = x; lab.set(el.id, 'y', y); } } return;
  }
  if (e.pointerType === 'touch' || e.buttons) return; const h = view.pick(e); view.hover(h && !h.handle ? h.id : null); cv.style.cursor = h ? h.handle ? 'grab' : 'pointer' : ''; const b = !h && lab.ev ? view.beamAt(e) : null; U.beamTip(e, b); if (b) cv.style.cursor = 'crosshair';
});
const end = e => { if (drag) { if (!drag.moved && !drag.turn) !drag.tool && lab.select(drag.id); else if (drag.moved && !drag.tool) dropped2(lab.el(drag.id)); drag = null; view.orbit.enabled = true; $('#bub').hidden = true; U.pads(); } else if (downAt && Math.hypot(e.clientX - downAt[0], e.clientY - downAt[1]) < 6) { const b = view.beamAt(e, e.pointerType === 'touch' ? 18 : 9); if (e.pointerType === 'touch') U.beamTip(e, b); if (!b) lab.select(null); } downAt = null; };
cv.addEventListener('pointerup', end); cv.addEventListener('pointercancel', () => { drag = null; view.orbit.enabled = true; $('#bub').hidden = true; }); cv.addEventListener('pointerleave', e => { if (!drag && e.pointerType === 'mouse') { $('#tip').hidden = true; view.hover(null); } });
view.orbit.addEventListener('start', () => { $('#tip').hidden = true; view.anim = null; lab.touched = true; }); cv.addEventListener('contextmenu', e => e.preventDefault());
// a wafer let go near a shelf or a holder goes in; a slide pushed under some parts takes them on
function dropped2(el) { if (el?.type === 'siwafer' && !el.at) { const o = dropWafer(lab.els, el); if (o) { lab.flags.drop = 1; lab.emit('load'); } } if (el?.type === 'slide') { for (const q of lab.els) if (!q.on) ride(lab.els, q); lab.emit('load'); } }
const bubble = (e, t) => { const b = $('#bub'); b.hidden = false; b.textContent = t; b.style.left = e.clientX + 16 + 'px'; b.style.top = e.clientY - 34 + 'px'; };

// ---------- shelf: click to place, or drag onto the table
const free = () => { const [x, y] = [view.orbit.target.x, view.orbit.target.z].map(v => Math.round(v / 25) * 25); for (let r = 0; r < 14; r++) for (const [a, b] of [[0, 1], [1, 1], [-1, 1], [1, 0], [-1, 0], [0, -1], [1, -1], [-1, -1]]) { const X = clamp(x + a * r * 50, -650, 650), Y = clamp(y + b * r * 50, -375, 375); if (!lab.els.some(e => Math.hypot(e.x - X, e.y - Y) < 62)) return [X, Y]; } return [x, y]; };
let ghost = null; $('#shelf').addEventListener('pointerdown', e => { const b = e.target.closest('.part'); if (!b || e.pointerType === 'touch') return; e.preventDefault(); ghost = { t: b.dataset.t, x: e.clientX, y: e.clientY, img: null }; });
addEventListener('pointermove', e => { if (!ghost) return; if (!ghost.img && Math.hypot(e.clientX - ghost.x, e.clientY - ghost.y) > 6) { ghost.img = document.createElement('img'); ghost.img.className = 'ghost'; ghost.img.src = ui.thumbs[ghost.t] || ''; document.body.append(ghost.img); } if (ghost.img) { ghost.img.style.left = e.clientX + 'px'; ghost.img.style.top = e.clientY + 'px'; } });
addEventListener('pointerup', e => { if (!ghost) return; const g = ghost; ghost = null; if (!g.img) return; g.img.remove(); g.used = true; dropped = performance.now(); if (document.elementFromPoint(e.clientX, e.clientY) !== cv) return; const p = view.onTable(e, 30); if (p && Math.abs(p.x) < TABLE.w / 2 && Math.abs(p.y) < TABLE.h / 2) { lab.sel = null; dropped2(lab.add(g.t, grid(p.x, e), grid(p.y, e))); } });
let dropped = 0; $('#shelf').addEventListener('click', e => { const b = e.target.closest('.part'); if (!b || performance.now() - dropped < 80) return; const [x, y] = free(); lab.add(b.dataset.t, x, y); if (U.mobile()) { ui.sheet = null; U.sheet('part'); } }); $('#find').addEventListener('input', e => { U.QUERY.q = e.target.value; U.shelf(); });

// ---------- panels and menus
$('#left').addEventListener('click', e => { const t = e.target.closest('[data-tab],[data-go]'); if (t) U.setTab(t.dataset.tab || t.dataset.go); const n = e.target.closest('[data-next]'); if (n) lab.load(n.dataset.next); if (e.target.closest('[data-again]')) { lab.load(lab.exp); U.toast('The table is as at the start. Undo brings yours back.'); } });
$('#guide').addEventListener('submit', e => { e.preventDefault(); U.answer(e.target); });
$('#insp').addEventListener('click', e => { const s = q => e.target.closest(q), el = lab.el(lab.sel); if (!el) return; if (s('[data-x]')) lab.select(null); if (s('[data-r]')) { lab.mark(); lab.set(el.id, 'a', (el.a + 45) % 360); } if (s('[data-out]')) { lab.mark(); const k = el.at; delete el.at; el.a = 90; const o = lab.el(k?.id); if (o) { el.x = clamp(o.x + 130, -700, 700); el.y = clamp(o.y + 130, -360, 360); } lab.dirty = true; lab.emit('load'); } if (s('[data-dup]')) lab.copy(el.id); if (s('[data-del]')) del(); if (s('[data-off]')) { lab.mark(); el.off = !el.off; lab.emit('load'); } });
$('#insp').addEventListener('change', e => { if (e.target.matches('[data-aim]') && e.target.value) { if (!lab.aim(lab.sel, e.target.value)) U.toast('No beam arrives on this part yet.'); e.target.value = ''; } });
const del = () => { const n = lab.el(lab.sel)?.label; if (!n) return; lab.remove(lab.sel); U.toast(`${n} removed. Undo brings it back.`); if (U.mobile() && ui.sheet === 'part') U.sheet('part'); };
$('#dockbar').addEventListener('click', e => { const b = e.target.closest('[data-i]'); if (!b) return; const o = lab.inst.open, k = b.dataset.i; lab.inst.open = o.includes(k) ? o.filter(x => x !== k) : [...o, k]; if (!o.includes(k)) first(k); U.dock(); later(); });
function first(k) { const q = lab.inst[k], f = (...t) => lab.els.find(e => t.includes(e.type) || (t.includes('pd') && isVolt(e)) || (t.includes('spec') && isSpec(e)))?.id || ''; if (k === 'sa' && !lab.el(q.a)) q.a = f('pd'); if (k === 'scope' && !lab.el(q.a)) q.a = f('pd'); if (k === 'lock') { if (!lab.el(q.a)) q.a = f('pd'); if (!lab.el(q.ref)) q.ref = f('chopper'); } if (k === 'cam' && !lab.el(q.d)) q.d = f('cam'); if (k === 'spec' && !lab.el(q.d)) q.d = f('spec'); if (k === 'meter' && !lab.el(q.d)) q.d = f('meter', 'pd'); if (k === 'scan' && !lab.ev.det[q.d]) { q.d = f('pd', 'meter', 'cam'); } }
const toggleView = () => { top = !top; $('#b-view').setAttribute('aria-pressed', top); view.orbit.enableRotate = !top; frameAll(); }, light = () => { lab.env.lights = !lab.env.lights; room(); lab.dirty = true; later(); };
$('#b-undo').onclick = () => { if (!lab.back()) U.toast('Nothing to undo.'); }; $('#b-redo').onclick = () => { if (!lab.forward()) U.toast('Nothing to redo.'); }; $('#b-view').onclick = toggleView; $('#b-light').onclick = light; $('#b-exp').onclick = () => U.picker(); $('#b-menu').onclick = e => { const m = $('#menu'); m.hidden = !m.hidden; $('#b-menu').setAttribute('aria-expanded', !m.hidden); }; addEventListener('pointerdown', e => { if (!e.target.closest('#menu,#b-menu')) { $('#menu').hidden = true; $('#b-menu').setAttribute('aria-expanded', false); } }, true);
$('#menu').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.env) { lab.env[b.dataset.env] = !lab.env[b.dataset.env]; room(); lab.dirty = true; later(); return; } if ('slow' in b.dataset) { view.slow = !view.slow; view.bm.uniforms.slow.value = view.slow ? 1 : 0; room(); refresh(); return; } if ('names' in b.dataset) { view.showLabels = view.showLabels === false; view.sync(); room(); return; } $('#menu').hidden = true; const a = b.dataset.a;
  if (a === 'frame') frameAll(); if (a === 'bump') { lab.mark(); let n = 0; for (const m of lab.els) if ('fine' in m.p) { m.p.fine = +clamp(m.p.fine + (Math.random() - 0.5) * 6, -20, 20).toFixed(2); m.p.tip = +clamp(m.p.tip + (Math.random() - 0.5) * 6, -20, 20).toFixed(2); n++; } lab.flags.bump = 1; lab.dirty = true; lab.emit('param'); U.toast(n ? 'Somebody bumped into the table. Bring the mirrors back with their knobs.' : 'No mirrors on the table to misalign.'); }
  if (a === 'save') { const d = $('#ask'); $('#askn').value = lab.exp === 'empty' ? 'My table' : 'My ' + $('#expname').textContent.toLowerCase(); d.showModal(); $('#askn').select(); } if (a === 'export') U.save('laser-lab-table.json', JSON.stringify(lab.snap(), null, 1)); if (a === 'import') $('#file').click(); if (a === 'link') { const u = location.href.split('#')[0] + '#t=' + store.pack(lab.snap()); (navigator.clipboard?.writeText(u) || Promise.reject()).then(() => U.toast('Link copied.'), () => prompt('Copy this link', u)); } if (a === 'pic') { view.r.render(view.s, view.cam); $('#scene').toBlob(q => { const l = document.createElement('a'); l.href = URL.createObjectURL(q); l.download = 'laser-lab.png'; l.click(); }); } if (a === 'keys') $('#keys').showModal(); });
$('#ask form').onsubmit = () => { const m = store.get('-mine', []); m.unshift({ name: $('#askn').value.trim() || 'My table', ...lab.snap(), exp: 'empty' }); store.set('-mine', m.slice(0, 40)); U.toast('Saved. You find it in the list of experiments.'); };
$('#file').onchange = async e => { try { const s = JSON.parse(await e.target.files[0].text()); if (!validTable(s)) throw 0; lab.mark(); lab.done = new Set(); lab.restore(s); U.guide(); frameAll(); } catch { U.toast('This file is not a table of the laser lab.'); } e.target.value = ''; };
$('#picker').addEventListener('click', e => { if (e.target === $('#picker') || e.target.closest('[data-shut]')) return U.picker(false); const x = e.target.closest('[data-e]'), m = e.target.closest('[data-m]'), d = e.target.closest('[data-mx]'), mine = store.get('-mine', []); if (x) { U.picker(false); lab.load(x.dataset.e); } if (m) { U.picker(false); lab.mark(); lab.done = new Set(); lab.restore(mine[+m.dataset.m]); lab.preset = []; U.guide(); frameAll(); } if (d) { mine.splice(+d.dataset.mx, 1); store.set('-mine', mine); $('#picker').close(); U.picker(); } });
$$('dialog [data-shut]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close())); $('#tabs').addEventListener('click', e => { const b = e.target.closest('[data-sh]'); if (b) U.sheet(b.dataset.sh); });

// ---------- keys
addEventListener('keydown', e => {
  if (/^(INPUT|SELECT|TEXTAREA)$/.test(e.target.tagName) || document.querySelector('dialog[open]')) return; const c = e.metaKey || e.ctrlKey, el = lab.el(lab.sel), k = e.key.toLowerCase(); if (c && k === 'z') { e.preventDefault(); e.shiftKey ? lab.forward() : lab.back(); return; } if (c && k === 'd' && el) { e.preventDefault(); lab.copy(el.id); return; } if (c) return;
  const mv = { arrowleft: [-1, 0], arrowright: [1, 0], arrowup: [0, -1], arrowdown: [0, 1] }[k]; if (mv && el) { e.preventDefault(); if (!e.repeat) lab.mark(); const s = e.altKey ? 0.1 : e.shiftKey ? 1 : 12.5; el.x = clamp(+(el.x + mv[0] * s).toFixed(3), -740, 740); lab.set(el.id, 'y', clamp(+(el.y + mv[1] * s).toFixed(3), -440, 440)); return; }
  if (k === 'r' && el) { lab.mark(); lab.set(el.id, 'a', (el.a + (e.shiftKey ? 315 : 45)) % 360); } if ((k === 'delete' || k === 'backspace') && el) { e.preventDefault(); del(); } if (k === 'escape') lab.select(null); if (k === 't') toggleView(); if (k === 'l') light(); if (k === 'f') frameAll(); if (k === 'e') U.picker(); if (k === 'p') U.setTab('parts'); if (k === 'g') U.setTab('guide'); if (k === '?') $('#keys').showModal();
});
addEventListener('resize', () => { U.pads(); }); new ResizeObserver(() => U.pads()).observe($('#scene'));

// ---------- the clock of the lab
let last = performance.now(), ti = 0, tc = 0; function tick(now) {
  requestAnimationFrame(tick); if (document.hidden) { last = now; return; } const dt = Math.min(0.25, (now - last) / 1000); last = now; if (R.runs.size) { if (R.step(lab.els, dt)) { lab.dirty = true; view.sync(); } } if (I.scanner.run) I.stepScan(dt); if (lab.env.vib) lab.dirty = true; if (lab.dirty) { refresh(); if (I.scanner.run) view.sync(); } view.frame(dt); ti += dt; tc += dt; if (ti > 0.066) { U.draw(ti); ti = 0; } if (tc > 0.25) { tc = 0; U.live(); U.checkSteps(); }
}
// ---------- start: a shared link, the table of last time, or the first experiment
(() => {
  U.setTab('guide'); let s = null; const m = location.hash.match(/#t=(.+)/); if (m) { try { s = store.unpack(m[1]); } catch { } history.replaceState(null, '', location.pathname + location.search); } const x = location.hash.match(/#e=(\w+)/); s = s || (!x && store.get('-table', null));
  if (s && validTable(s) && (s.els.length || s.exp === 'empty')) { lab.t0 = performance.now(); lab.done = new Set(s.done || []); lab.preset = s.preset || []; lab.results = Array.isArray(s.results) ? s.results.filter(r => Array.isArray(r?.x) && Array.isArray(r?.y)) : []; lab.restore(s); U.guide(); U.mark(); } else lab.load(x ? x[1] : 'first'); U.pads(); frameAll(true); requestAnimationFrame(tick);
  setTimeout(() => { ui.thumbs = thumbs(Object.keys(PARTS)); U.shelf(); }, 250); if (U.mobile()) U.sheet('guide');
})();
Object.assign(window, { LAB: { lab, view, ui, I, U, TABLE, R, RU } });
