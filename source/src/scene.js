import * as T from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { build, place, H, size } from './models.js';
import { PARTS } from './parts.js';
import { TABLE } from './trace.js';
import { lab } from './lab.js';
import { lamRGB, invisible, wOf, clamp, deg } from './optics.js';
const V = T.Vector3; const SEG = 28, K = 2 * Math.tan(16 * Math.PI / 180) / 840;   // K: tangent of the angle of one pixel, the same on every screen
export class View {
  constructor(canvas) {
    this.c = canvas; const r = this.r = new T.WebGLRenderer({ canvas, antialias: true, powerPreference: 'high-performance' }); r.toneMapping = T.ACESFilmicToneMapping; r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.shadowMap.autoUpdate = false;
    this.s = new T.Scene(); this.cam = new T.PerspectiveCamera(32, 1, 20, 9000); this.pr = Math.min(devicePixelRatio || 1, 1.6); this.maxpr = this.pr;
    const pm = new T.PMREMGenerator(r); this.s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; pm.dispose();
    this.hemi = new T.HemisphereLight(0xcfe0ff, 0x1a1c22, 1); this.sun = new T.DirectionalLight(0xffffff, 1); this.sun.position.set(-520, 1100, 380); this.sun.castShadow = true; const q = this.sun.shadow; q.mapSize.set(2048, 2048); q.camera.left = -900; q.camera.right = 900; q.camera.top = 640; q.camera.bottom = -640; q.camera.far = 2600; q.bias = -0.0006; q.normalBias = 1.2; q.radius = 3; this.s.add(this.hemi, this.sun);
    this.parts = new Map(); this.group = new T.Group(); this.s.add(this.group); this.table(); this.beams(); this.spots(); this.gizmo(); this.labels = new Map();
    const o = this.orbit = new OrbitControls(this.cam, canvas); o.enableDamping = true; o.dampingFactor = 0.12; o.minDistance = 160; o.maxDistance = 4200; o.maxPolarAngle = 1.45; o.mouseButtons = { LEFT: T.MOUSE.ROTATE, MIDDLE: T.MOUSE.DOLLY, RIGHT: T.MOUSE.PAN }; o.touches = { ONE: T.TOUCH.ROTATE, TWO: T.TOUCH.DOLLY_PAN }; o.addEventListener('change', () => { this.need = true; o.target.y = clamp(o.target.y, 0, 90); o.target.x = clamp(o.target.x, -900, 900); o.target.z = clamp(o.target.z, -600, 600); });
    this.ray = new T.Raycaster(); this.plane = new T.Plane(new V(0, 1, 0), -H); this.time = 0; this.need = true; this.slow = true; this.anim = null; this.pad = { l: 0, r: 0, t: 0, b: 0 }; this.lights(); }
  table() {
    const c = document.createElement('canvas'); c.width = c.height = 128; const x = c.getContext('2d'); x.fillStyle = '#23272d'; x.fillRect(0, 0, 128, 128); for (let i = 0; i < 900; i++) { x.fillStyle = `rgba(${Math.random() < 0.5 ? '255,255,255' : '0,0,0'},${Math.random() * 0.05})`; x.fillRect(Math.random() * 128, Math.random() * 128, 1 + Math.random() * 14, 1); }
    x.fillStyle = '#4b525b'; x.beginPath(); x.arc(64, 64, 18, 0, 7); x.fill(); x.fillStyle = '#060708'; x.beginPath(); x.arc(64, 64, 14.5, 0, 7); x.fill(); const t = new T.CanvasTexture(c); t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(TABLE.w / 25, TABLE.h / 25); t.offset.set(0.5, 0.5); t.anisotropy = 8; t.colorSpace = T.SRGBColorSpace;
    const top = new T.Mesh(new T.PlaneGeometry(TABLE.w, TABLE.h), new T.MeshStandardMaterial({ map: t, metalness: 0.45, roughness: 0.62 })); top.rotation.x = -Math.PI / 2; top.receiveShadow = true; const body = new T.Mesh(new T.BoxGeometry(TABLE.w, 58, TABLE.h), new T.MeshStandardMaterial({ color: 0x15171b, metalness: 0.4, roughness: 0.6 })); body.position.y = -29.3; this.s.add(top, body);
    for (const x of [-1, 1]) for (const z of [-1, 1]) { const l = new T.Mesh(new T.CylinderGeometry(48, 48, 700, 28), new T.MeshStandardMaterial({ color: 0x2a2f36, metalness: 0.5, roughness: 0.5 })); l.position.set(x * (TABLE.w / 2 - 130), -408, z * (TABLE.h / 2 - 110)); this.s.add(l); }
    const f = this.floor = new T.Mesh(new T.CircleGeometry(4200, 48), new T.MeshBasicMaterial({ color: 0x0a0c10 })); f.rotation.x = -Math.PI / 2; f.position.y = -760; this.s.add(f);
  }
  lights() { const on = lab.env.lights; this.s.background = new T.Color(on ? 0x8d9499 : 0x10151b); this.floor.material.color.set(on ? 0x7b8287 : 0x0c1015); this.s.environmentIntensity = on ? 0.95 : 0.42; this.hemi.intensity = on ? 1.4 : 0.9; this.sun.intensity = on ? 2.4 : 1.5; this.sun.color.set(on ? 0xfff6e8 : 0xb4c8ee); this.r.toneMappingExposure = on ? 0.95 : 1; this.bm.uniforms.gain.value = on ? 0.55 : 1; this.sm.uniforms.gain.value = on ? 0.6 : 1; this.need = this.shadow = true; }
  beams() {
    const g = this.bg = new T.InstancedBufferGeometry(), p = [], ix = []; for (let i = 0; i <= SEG; i++) p.push(i / SEG, -1, 0, i / SEG, 1, 0); for (let i = 0; i < SEG; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } g.setAttribute('position', new T.Float32BufferAttribute(p, 3)); g.setIndex(ix); this.cap = 1500;
    this.ba = {}; for (const [k, n] of [['p0', 4], ['p1', 4], ['ga', 4], ['co', 4], ['pu', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(this.cap * n), n); a.setUsage(T.DynamicDrawUsage); g.setAttribute(k, a); this.ba[k] = a; } g.instanceCount = 0;
    this.bm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, side: T.DoubleSide, uniforms: { time: { value: 0 }, mag: { value: 1.6 }, px: { value: 1 }, gain: { value: 1 }, slow: { value: 1 } },
      vertexShader: `attribute vec4 p0,p1,ga,co,pu; uniform float mag,px; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk;
        void main(){ float t=position.x; vec3 a=mix(p0.xyz,p1.xyz,t); float len=p0.w; float z=ga.x+t*len; float w=ga.z*sqrt(1.+z*z/(ga.y*ga.y)); vec4 mv=viewMatrix*vec4(a,1.); vec3 d=normalize((viewMatrix*vec4(p1.xyz-p0.xyz,0.)).xyz+vec3(1e-6,0,0)); vec3 sd=normalize(cross(d,normalize(mv.xyz)));
        float hw=max(w*mag,px*-mv.z*1.25); vk=clamp(w*mag/hw,.25,1.); mv.xyz+=sd*position.y*hw*1.9; s=position.y*1.9; L=pu.x+t*len*p1.w; col=co.rgb; br=co.a*clamp(pow(1.1/max(w,.01),.55),.22,1.); wp=a; vpu=pu; gl_Position=projectionMatrix*mv; }`,
      fragmentShader: `uniform float time,gain,slow; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk; float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){ float g=exp(-2.*s*s); float I=br*g; float dust=h(floor(wp*.55+vec3(time*3.,time*1.3,-time*2.))+floor(s*3.)); I*=.86+.5*smoothstep(.93,1.,dust);
        if(vpu.y>.5){ float x=mod(L-time*900.*slow+vpu.w*.5,vpu.w)-vpu.w*.5; float pk=exp(-x*x/(2.*vpu.z*vpu.z)); I=I*(.62+0.*pk)+br*g*pk*2.6; }
        vec3 c=col*I+vec3(1.)*pow(I,3.)*.28*g; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
        }` });
    const m = this.bmesh = new T.Mesh(g, this.bm); m.frustumCulled = false; m.renderOrder = 5; this.s.add(m);
  }
  spots() {
    const g = this.sg = new T.InstancedBufferGeometry(); g.setAttribute('position', new T.Float32BufferAttribute([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0], 3)); g.setIndex([0, 1, 2, 0, 2, 3]); this.sa = {}; for (const [k, n] of [['c', 4], ['co', 4]]) { const a = new T.InstancedBufferAttribute(new Float32Array(1200 * n), n); g.setAttribute(k, a); this.sa[k] = a; } g.instanceCount = 0;
    this.sm = new T.ShaderMaterial({ transparent: true, depthWrite: false, blending: T.AdditiveBlending, uniforms: { gain: { value: 1 } }, vertexShader: `attribute vec4 c,co; varying vec2 u; varying vec4 k; void main(){ u=position.xy; k=co; vec4 m=viewMatrix*vec4(c.xyz,1.); m.xyz+=normalize(-m.xyz)*7.; m.xy+=u*c.w; gl_Position=projectionMatrix*m; }`, fragmentShader: `uniform float gain; varying vec2 u; varying vec4 k; void main(){ float r=length(u); float g=exp(-r*r*22.)*1.3+exp(-r*r*5.)*.22*(1.-r); if(r>1.) discard; vec3 c=k.rgb*g*k.a+vec3(1.)*exp(-r*r*60.)*k.a*k.a*.7; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
      }` });
    const m = new T.Mesh(g, this.sm); m.frustumCulled = false; m.renderOrder = 6; this.s.add(m);
  }
  gizmo() {
    const g = this.gz = new T.Group(); this.gm = new T.MeshBasicMaterial({ color: 0xf7c600, toneMapped: false }); this.rg = new T.Mesh(new T.TorusGeometry(1, 0.012, 8, 90), this.gm); this.rg.rotation.x = Math.PI / 2; this.hd = new T.Mesh(new T.SphereGeometry(5.5, 20, 14), this.gm); this.arm = new T.Mesh(new T.BoxGeometry(1, 0.8, 1.2), this.gm); this.hit = new T.Mesh(new T.SphereGeometry(17, 8, 6), new T.MeshBasicMaterial({ visible: false })); g.add(this.rg, this.hd, this.arm, this.hit); g.visible = false; this.s.add(g);
    this.hv = new T.Mesh(this.rg.geometry, new T.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, toneMapped: false })); this.hv.rotation.x = Math.PI / 2; this.hv.visible = false; this.s.add(this.hv);
  }
  rad(e) { const [a, b] = size(e.type); return Math.min(170, Math.max(a, b) / 2 + 16); }
  label(e) {
    let l = this.labels.get(e.id); if (l && l.text === e.label) return l.m; if (l) { l.m.material.map.dispose(); l.m.material.dispose(); l.m.removeFromParent(); }
    const c = document.createElement('canvas'), x = c.getContext('2d'), F = '700 44px "B612 Mono", monospace', s = String(e.label).slice(0, 18); x.font = F; const w = Math.ceil(x.measureText(s).width) + 44; c.width = w; c.height = 72; x.fillStyle = '#0a0b0d'; x.fillRect(0, 0, w, 72); x.fillStyle = 'rgba(255,255,255,.14)'; x.fillRect(0, 0, w, 3); x.fillRect(0, 69, w, 3); x.font = F; x.textBaseline = 'middle'; x.fillStyle = '#ece9e0'; x.fillText(s, 22, 39);
    const t = new T.CanvasTexture(c); t.colorSpace = T.SRGBColorSpace; t.anisotropy = 8; const h = 13, m = new T.Mesh(new T.PlaneGeometry(w / 72 * h, h), new T.MeshBasicMaterial({ map: t, toneMapped: false, color: 0xcfcfcf })); m.userData.w = w / 72 * h; this.s.add(m); this.labels.set(e.id, { text: e.label, m }); return m;
  }
  sync() {                                       // make the 3D parts match the state
    const seen = new Set(); for (const e of lab.els) { seen.add(e.id); let g = this.parts.get(e.id); if (g && (g.userData.type !== e.type || g.userData.stale)) { g.removeFromParent(); g = null; } if (!g) { g = build(e); g.userData.id = e.id; g.userData.hitbox.userData.id = e.id; this.parts.set(e.id, g); this.group.add(g); } place(g, e); if (g.userData.stale) { g.removeFromParent(); this.parts.delete(e.id); this.sync(); return; } this.label(e); }
    for (const [id, g] of this.parts) if (!seen.has(id)) { g.removeFromParent(); this.parts.delete(id); } for (const [id, l] of this.labels) if (!seen.has(id)) { l.m.removeFromParent(); this.labels.delete(id); }
    this.layout(); this.need = this.shadow = true;
  }
  layout() {                                     // labels turn towards the camera; the ring goes on the selected part
    const az = Math.round(this.orbit?.getAzimuthalAngle() / (Math.PI / 2) || 0) * Math.PI / 2, f = [Math.round(Math.sin(az)), Math.round(Math.cos(az))], big = this.cam.position.distanceTo(this.orbit?.target || new V()) ; const k = clamp(big / 900, 0.8, 1.7);
    for (const e of lab.els) { const l = this.labels.get(e.id); if (!l) continue; const g = this.parts.get(e.id), sx = g?.userData.slide ? g.userData.slide(e) : 0, c = Math.cos(e.a * deg), s = Math.sin(e.a * deg), [a, b] = size(e.type), hw = Math.abs(c * f[0] + s * f[1]) * a / 2 + Math.abs(-s * f[0] + c * f[1]) * b / 2; const d = hw + 5 + 6.5 * k; l.m.position.set(e.x + c * sx + f[0] * d, 1.2, e.y + s * sx + f[1] * d); l.m.scale.setScalar(k); l.m.rotation.set(-Math.PI / 2, 0, az, 'YXZ'); l.m.rotation.set(0, 0, 0); l.m.rotation.order = 'YXZ'; l.m.rotation.y = az; l.m.rotation.x = -Math.PI / 2; l.m.visible = this.showLabels !== false; }
    const e = lab.el(lab.sel); this.gz.visible = !!e; if (e) { const r = this.rad(e); this.gz.position.set(e.x, 2, e.y); this.gz.rotation.y = -e.a * deg; this.rg.scale.set(r, r, r * 0.8); this.hd.position.set(r, 2, 0); this.hit.position.set(r, 4, 0); this.arm.scale.set(r - 6, 1, 1); this.arm.position.set((r - 6) / 2, 0, 0); this.arm.visible = PARTS[e.type].emit || r < 40; }
  }
  light(ev) {                                    // rebuild the beams from the ray trace
    const bs = ev.open.beams, n = Math.min(bs.length, this.cap), { p0, p1, ga, co, pu } = this.ba; let k = 0; const faint = lab.els.some(e => e.type === 'nd' && e.p.od > 6) ? 1e-17 : 3e-10; const eyes = lab.env.eyes;
    for (let i = 0; i < n; i++) { const b = bs[i], r = b.r0; let q = clamp(0.115 * (Math.log10(r.P) + 9.2), 0.03, 1); if (r.kind === 'thz') q = 0.2; if (r.P < faint) continue; if (eyes && invisible(r.lam)) { if (r.kind === 'thz' || r.lam > 820 || r.P < 2e-3) continue; q *= 0.22; } const [cr, cg, cb] = lamRGB(r.lam), y0 = H + r.v, y1 = y0 + r.vs * b.L, w0 = Math.sqrt(r.lam * 1e-6 * r.zR / Math.PI), th = r.kind === 'thz' ? 0.62 : 1; if (r.coh.includes(':') && /:\d+$/.test(r.coh) && r.bw === 10) q *= 0.3;
      p0.setXYZW(k, r.x, y0, r.y, b.L); p1.setXYZW(k, b.x2, y1, b.y2, b.n); ga.setXYZW(k, r.z, r.zR, w0 * th, 0); co.setXYZW(k, cr, cg, cb, q); pu.setXYZW(k, r.gl, r.tau ? 1 : 0, r.kind === 'thz' ? 16 : 11, 3747); k++; }
    this.bg.instanceCount = k; for (const a of [p0, p1, ga, co, pu]) a.needsUpdate = true; const { c, co: sc } = this.sa; let m = 0;
    for (const s of ev.open.spots) { if (m >= 1180) break; if (s.lam > 20000 || s.P < 1e-8 || s.tag === 'p0') continue; if (eyes && invisible(s.lam)) continue; const q = clamp(0.12 * (Math.log10(s.P) + 8), 0.03, 0.9) * (s.el.type === 'card' ? 1.1 : s.tag === 'det' ? 0.9 : 0.55), [r, g, b] = lamRGB(s.lam); c.setXYZW(m, s.x + (s.front ? s.nx : -s.nx) * 1.2, H + s.v, s.y + (s.front ? s.ny : -s.ny) * 1.2, clamp(s.w * 5 + 7, 9, 34)); sc.setXYZW(m, r, g, b, s.lam > 414 && ev.open.spots.length > 25 && s.el.type === 'card' ? q * 0.6 : q); m++; }
    this.sg.instanceCount = m; c.needsUpdate = sc.needsUpdate = true; this.need = true; this.pulsed = lab.els.some(e => ['fs', 'amp', 'qsw'].includes(e.type) && !e.off) && this.slow; this.moving = lab.els.some(e => e.type === 'chopper');
  }
  resize() { const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h) return; this.r.setPixelRatio(this.pr); this.r.setSize(w, h, false); this.cam.aspect = w / h; this.cam.fov = 2 * Math.atan(K * h / 2) / deg; const { l, r, t, b } = this.pad, ox = (r - l) / 2, oy = (b - t) / 2; this.cam.setViewOffset(w, h, ox, oy, w, h); this.cam.updateProjectionMatrix(); this.bm.uniforms.px.value = K; this.need = true; }
  look(x, y, w, h, top = false, quick = false) { // frame an area w × h (mm) around x, y
    const cw = Math.max(200, this.c.clientWidth - this.pad.l - this.pad.r), ch = Math.max(160, this.c.clientHeight - this.pad.t - this.pad.b), el = top ? 0.001 : 0.8, d = Math.max((w + (top ? 0 : h * 0.12)) / (K * cw), (top ? h : h * 0.74 + 80) / (K * ch)) + (top ? 0 : h * 0.22), to = new V(x, top ? 0 : 34, y), pos = new V(x, Math.cos(el) * d + 34, y + Math.sin(el) * d);
    if (quick || matchMedia('(prefers-reduced-motion: reduce)').matches) { this.cam.position.copy(pos); this.orbit.target.copy(to); this.orbit.update(); this.need = true; this.layout(); return; } this.anim = { t: 0, p0: this.cam.position.clone(), p1: pos, q0: this.orbit.target.clone(), q1: to };
  }
  ndc(e) { const b = this.c.getBoundingClientRect(); return new T.Vector2((e.clientX - b.left) / b.width * 2 - 1, -(e.clientY - b.top) / b.height * 2 + 1); }
  onTable(e, h = 0) { this.ray.setFromCamera(this.ndc(e), this.cam); const p = new T.Plane(new V(0, 1, 0), -h), v = new V(); return this.ray.ray.intersectPlane(p, v) ? { x: v.x, y: v.z } : null; }
  pick(e) { this.ray.setFromCamera(this.ndc(e), this.cam); if (this.gz.visible && this.ray.intersectObject(this.hit).length) return { handle: true }; const h = this.ray.intersectObjects([...this.parts.values()].map(g => g.userData.hitbox)); return h.length ? { id: h[0].object.userData.id, p: h[0].point } : null; }
  project(x, y, h = H) { const v = new V(x, h, y).project(this.cam), b = this.c.getBoundingClientRect(); return [(v.x + 1) / 2 * b.width + b.left, (1 - v.y) / 2 * b.height + b.top, v.z]; }
  beamAt(e, tol = 9) { let best = null; for (const b of lab.ev.open.beams) { if (b.L < 1 || b.r0.P < 3e-10) continue; const [x0, y0, z0] = this.project(b.r0.x, b.r0.y, H + b.r0.v), [x1, y1, z1] = this.project(b.x2, b.y2, H + b.r0.v + b.r0.vs * b.L); if (z0 > 1 || z1 > 1) continue; const dx = x1 - x0, dy = y1 - y0, q = dx * dx + dy * dy || 1, t = clamp(((e.clientX - x0) * dx + (e.clientY - y0) * dy) / q, 0, 1), d = Math.hypot(e.clientX - x0 - t * dx, e.clientY - y0 - t * dy); if (d < tol && (!best || d < best.d - 1.5 || (Math.abs(d - best.d) <= 1.5 && b.r0.P > best.b.r0.P))) best = { b, t, d }; } return best; }
  hover(id) { if (this.hid === id) return; this.hid = id; const e = lab.el(id); this.hv.visible = !!e && id !== lab.sel; if (e) { const r = this.rad(e) - 6; this.hv.position.set(e.x, 1.5, e.y); this.hv.scale.set(r, r, r); } this.need = true; }
  frame(dt) {
    if (this.anim) { const a = this.anim; a.t = Math.min(1, a.t + dt / 0.7); const k = 1 - (1 - a.t) ** 3; this.cam.position.lerpVectors(a.p0, a.p1, k); this.orbit.target.lerpVectors(a.q0, a.q1, k); if (a.t >= 1) this.anim = null; this.need = true; }
    this.orbit.update(); const live = this.pulsed || this.moving; if (!this.need && !live) return false; if (this.need) this.layout(); this.time += dt; this.bm.uniforms.time.value = this.time; if (this.moving) for (const e of lab.els) if (e.type === 'chopper') { const g = this.parts.get(e.id); if (g?.userData.spin) g.userData.spin.rotation.x += dt * (0.5 + e.p.f / 700); }
    if (this.shadow) { this.r.shadowMap.needsUpdate = true; this.shadow = false; } this.need = false; const t0 = performance.now(); this.r.render(this.s, this.cam); this.speed(dt, performance.now() - t0); return true;
  }
  speed(dt) { if (dt > 0.2) return; this.av = (this.av ?? 0.02) * 0.95 + dt * 0.05; this.cnt = (this.cnt || 0) + 1; if (this.cnt > 90 && this.av > (this.pr > 1.2 ? 0.026 : 0.036) && this.pr > 0.75) { this.pr = Math.max(0.75, this.pr * 0.82); this.cnt = 0; this.av = 0.02; this.resize(); } }
}
// little pictures of the parts for the shelf
export function thumbs(types) {
  const c = document.createElement('canvas'); c.width = c.height = 144; const r = new T.WebGLRenderer({ canvas: c, antialias: true, alpha: true, preserveDrawingBuffer: true }), s = new T.Scene(), cam = new T.PerspectiveCamera(24, 1, 10, 3000), out = {}; r.setSize(144, 144, false); r.toneMapping = T.ACESFilmicToneMapping; const pm = new T.PMREMGenerator(r); s.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture; s.environmentIntensity = 1.1; const d = new T.DirectionalLight(0xffffff, 2.4); d.position.set(200, 500, 300); s.add(d, new T.HemisphereLight(0xffffff, 0x556070, 1.2));
  for (const t of types) { const e = { id: 't', type: t, x: 0, y: 0, a: 0, p: { ...PARTS[t].def, ...(t === 'glass' ? { d: 25 } : t === 'retro' ? { pos: 30 } : {}) } }, g = build(e); g.rotation.y = -0.62; s.add(g); const [a, b] = size(t), R = 1.0 * Math.max(a * 0.52, b * 0.5, 47); cam.position.set(R * 1.4, 60 + R * 2.1, R * 4.6); cam.lookAt(0, t === 'fs' || t === 'amp' ? 45 : 50, 0); r.render(s, cam); out[t] = c.toDataURL(); s.remove(g); }
  pm.dispose(); r.dispose(); r.forceContextLoss?.(); return out;
}
