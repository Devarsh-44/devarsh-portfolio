import { AREAS, FRAG, RIPPLES, SPOTS, VERT, shell } from "./orbShader";

/** `tone` dyes the whole orb one colour; leave it out for the normal colours. */
export type OrbState = { focus: number | null; failing: number | null; rough: number; tone?: string | null };
export type OrbOptions = {
  agents: readonly { name: string; tint: string }[];
  colours: { calm: string; bright: string; failing: string };
  /** True when the areas have no names, so pointing at one or tapping it only makes ripples. */
  nameless?: boolean;
  onPick: (area: number) => void;
  onLost: () => void;
};

const hex = (v: string) => { const n = parseInt(v.trim().slice(1), 16); return [(n >> 16) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]; };

/**
 * Draws the orb on a canvas and handles the pointer. Stops when off screen or
 * in a hidden tab, drops points on a slow GPU, and under reduced motion draws
 * a still ball. Returns null when WebGL is missing.
 */
export function createOrb(el: HTMLCanvasElement, label: HTMLElement, options: OrbOptions) {
  const gl = el.getContext("webgl", { alpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  let state: OrbState = { focus: null, failing: null, rough: 0.3 };

  const prog = gl.createProgram()!;
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s); gl.deleteShader(s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    return null;
  }
  gl.useProgram(prog);
  const u = (n: string) => gl.getUniformLocation(prog, n);
  const U = { rot: u("rot"), t: u("t"), rough: u("rough"), px: u("px"), ptr: u("ptr"), rip: u("rip"), bad: u("bad"), spot: u("spot"), lit: u("lit"), hush: u("hush") };
  const COOL = u("cool"), HOT = u("hot"), calm = hex(options.colours.calm), bright = hex(options.colours.bright);
  gl.uniform3fv(COOL, calm);
  gl.uniform3fv(HOT, bright);
  gl.uniform3fv(u("alarm"), hex(options.colours.failing));
  gl.uniform1f(u("body"), 0.4);
  const TINT = u("tint"), tints = options.agents.map((a) => hex(a.tint));
  gl.uniform3fv(TINT, tints.flat());
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  const loc = gl.getAttribLocation(prog, "a");
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 4, gl.FLOAT, false, 0, 0);

  const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let points = 0, want = 0, frame = 0, last = 0, time = 4, visible = true;
  let yaw = 0.4, pitch = 0.18, vy = 0, vp = 0, soft = state.rough, beat = 1;
  const ptr = { x: 0, y: 0, z: 1, w: 0, goal: 0 };
  let drag: { x: number; y: number; moved: number } | null = null;
  const rip = new Float32Array(RIPPLES * 4).fill(-1), bad = new Float32Array(RIPPLES);
  let slot = 0;
  let detail = 1, slow = 0;
  const spot = new Float32Array(AREAS * 4), lit = new Float32Array(AREAS);
  SPOTS.forEach((d, i) => spot.set([...d, -1], i * 4));
  let dye = 0, tone = calm;
  let hush = 0, over: number | null = null, held: number | null = null, free = false;

  /** From the ball to the screen, and back. */
  const face = (v: number[]) => {
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch), h = cy * v[2] - sy * v[0];
    return [cy * v[0] + sy * v[2], cp * v[1] - sp * h, sp * v[1] + cp * h];
  };
  const areaAt = (dir: number[]) => {
    let best = -1, at = Math.cos(0.8);
    SPOTS.forEach((v, i) => { const f = face(v), k = f[0] * dir[0] + f[1] * dir[1] + f[2] * dir[2]; if (k > at) { at = k; best = i; } });
    return best < 0 ? null : best;
  };

  const draw = () => {
    if (!points) return;
    const cy = Math.cos(yaw), sy = Math.sin(yaw), cp = Math.cos(pitch), sp = Math.sin(pitch);
    gl.uniformMatrix3fv(U.rot, false, [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]);
    gl.uniform1f(U.t, time);
    gl.uniform1f(U.rough, soft);
    if (state.tone || dye > 0.01) {
      const goal = state.tone ? hex(state.tone) : tone, k = still ? 1 : 0.06;
      tone = tone.map((v, i) => v + (goal[i] - v) * k);
      dye += ((state.tone ? 1 : 0) - dye) * k;
      gl.uniform3fv(COOL, calm.map((v, i) => v + (tone[i] - v) * dye * 0.9));
      gl.uniform3fv(HOT, bright.map((v, i) => v + (tone[i] - v) * dye * 0.92));
      // The chosen area keeps its own colour, so it stands out from the rest.
      gl.uniform3fv(TINT, tints.flatMap((c, a) => (a === state.focus ? c : c.map((v, i) => v + (tone[i] - v) * dye))));
    }
    gl.uniform4f(U.ptr, ptr.x, ptr.y, ptr.z, ptr.w);
    gl.uniform4fv(U.rip, rip);
    gl.uniform1fv(U.bad, bad);
    const { failing: named, focus: chosen } = state;
    for (let i = 0; i < AREAS; i++) {
      const goal = i === named ? 1 : 0;
      spot[i * 4 + 3] = goal < 0 || spot[i * 4 + 3] < 0 || still ? goal : spot[i * 4 + 3] + (goal - spot[i * 4 + 3]) * 0.05;
      const on = i === chosen || i === over || (named === i && over === null) ? 1 : 0;
      lit[i] = still ? on : lit[i] + (on - lit[i]) * 0.12;
    }
    gl.uniform4fv(U.spot, spot);
    gl.uniform1fv(U.lit, lit);
    const quiet = chosen !== null || over !== null ? 1 : 0;
    hush = still ? quiet : hush + (quiet - hush) * 0.1;
    gl.uniform1f(U.hush, hush);
    {
      const shown = over ?? chosen ?? named;
      const f = shown === null ? null : face(SPOTS[shown]);
      label.style.opacity = f && f[2] > 0.05 && !options.nameless ? "1" : "0";
      if (f) label.style.transform = `translate(-50%, -50%) translate(${(f[0] * 0.4 * el.clientWidth).toFixed(1)}px, ${((-f[1] * 0.4 - 0.2) * el.clientHeight).toFixed(1)}px)`;
      const name = shown === null ? "" : options.agents[shown].name;
      if (label.textContent !== name) label.textContent = name;
    }
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.drawArrays(gl.POINTS, 0, Math.round(points * detail));
  };
  const loop = (now: number) => {
    // On a weak GPU, drop points until frames are on time again.
    slow = slow * 0.95 + (now - last) * 0.05;
    if (slow > 24 && detail > 0.35) { detail -= 0.15; slow = 16; }
    const dt = Math.min(0.05, (now - last) / 1000); last = now; time += dt;
    const ease = 1 - Math.exp(-dt * 6);
    soft += (state.rough - soft) * (1 - Math.exp(-dt * 2));
    ptr.w += (ptr.goal - ptr.w) * ease;
    const { focus: chosen, failing: named } = state;
    if (chosen !== held) { held = chosen; free = false; }
    // Turn the chosen area to the front, or sway around the one in trouble.
    const lead = free ? null : chosen ?? named;
    if (!drag && over !== null && over !== chosen) {
      // Hold still while someone is pointing at an area.
      vy *= Math.exp(-dt * 6); vp = 0; yaw += vy * dt;
    } else if (!drag && lead !== null && Math.abs(vy) < 0.4) {
      const v = SPOTS[lead], k = 1 - Math.exp(-dt * (chosen !== null ? 4 : 0.8));
      const goal = -Math.atan2(v[0], v[2]) + Math.sin(time * 0.35) * (chosen !== null ? 0.08 : 0.45);
      const turn = goal - yaw;
      yaw += Math.atan2(Math.sin(turn), Math.cos(turn)) * k;
      pitch += (Math.atan2(v[1], Math.hypot(v[0], v[2])) * (chosen !== null ? 1 : 0.6) - pitch) * k;
      vy = vp = 0;
    } else if (!drag) { yaw += (0.09 + vy) * dt; pitch += vp * dt + (0.18 - pitch) * dt * 0.5; vy *= Math.exp(-dt * 1.8); vp *= Math.exp(-dt * 3); }
    for (let i = 0; i < RIPPLES; i++) if (rip[i * 4 + 3] >= 0) { rip[i * 4 + 3] += dt; if (rip[i * 4 + 3] > 3.5) rip[i * 4 + 3] = -1; }
    // A run finishes somewhere every second or so.
    if ((beat -= dt) < 0) { beat = 0.9 + Math.random(); const at = named !== null && Math.random() < 0.5 ? named : Math.floor(Math.random() * AREAS); ripple(at === named, face(SPOTS[at])); }
    draw();
    frame = requestAnimationFrame(loop);
  };
  const run = () => {
    cancelAnimationFrame(frame);
    if (still) draw();
    else if (visible && !document.hidden) { last = performance.now(); frame = requestAnimationFrame(loop); }
  };

  const size = new ResizeObserver(([e]) => {
    const box = Math.min(e.contentRect.width, e.contentRect.height);
    if (!box) return;
    const dpr = Math.min(1.5, devicePixelRatio || 1);
    el.width = el.height = Math.round(box * dpr);
    gl.viewport(0, 0, el.width, el.height);
    // Fewer points when small, so the weave never clogs.
    const next = Math.round(Math.max(1400, Math.min(14000, box * 30)) / 400) * 400;
    if (next !== want) { want = next; const data = shell(next); points = data.length / 4; gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); }
    gl.uniform1f(U.px, Math.max(1.3, Math.min(2.9, box * 0.0062)) * dpr);
    draw();
  });
  size.observe(el);
  const seen = new IntersectionObserver(([e]) => { visible = e.isIntersecting; run(); });
  seen.observe(el);
  document.addEventListener("visibilitychange", run);

  /** Where the pointer touches the ball, in view space. */
  const aim = (e: PointerEvent) => {
    const b = el.getBoundingClientRect();
    let x = (((e.clientX - b.left) / b.width) * 2 - 1) / 0.74, y = (1 - ((e.clientY - b.top) / b.height) * 2) / 0.74;
    const l = Math.hypot(x, y);
    if (l > 1) { x /= l; y /= l; }
    return [x, y, Math.sqrt(Math.max(0, 1 - x * x - y * y))];
  };
  const ripple = (isBad: boolean, dir?: number[]) => {
    if (still) return;
    const a = Math.random() * Math.PI * 2, z = Math.random() * 0.9;
    const d = dir ?? [Math.cos(a) * Math.sqrt(1 - z * z), Math.sin(a) * Math.sqrt(1 - z * z), z];
    rip.set([d[0], d[1], d[2], 0], slot * 4); bad[slot] = isBad ? 1 : 0;
    slot = (slot + 1) % RIPPLES;
  };
  const move = (e: PointerEvent) => {
    [ptr.x, ptr.y, ptr.z] = aim(e); ptr.goal = 1;
    if (!drag) {
      const next = options.nameless ? null : areaAt([ptr.x, ptr.y, ptr.z]);
      if (next !== over) { over = next; el.style.cursor = next === null ? "" : "pointer"; }
    }
    if (drag) {
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y, k = 3.2 / el.clientWidth;
      yaw += dx * k; pitch = Math.max(-1.2, Math.min(1.2, pitch + dy * k));
      vy = Math.max(-5, Math.min(5, dx * k * 40)); vp = Math.max(-3, Math.min(3, dy * k * 40));
      drag = { x: e.clientX, y: e.clientY, moved: drag.moved + Math.abs(dx) + Math.abs(dy) };
    }
    if (still) { ptr.w = 1; draw(); }
  };
  const down = (e: PointerEvent) => { el.setPointerCapture(e.pointerId); drag = { x: e.clientX, y: e.clientY, moved: 0 }; vy = vp = 0; };
  const up = (e: PointerEvent) => { if (drag && drag.moved < 6) {
      const dir = aim(e), area = areaAt(dir);
      ripple(false, dir);
      if (area !== null && !options.nameless) options.onPick(area);
    } else if (drag && state.focus === null) free = true;
    drag = null; if (e.pointerType !== "mouse") ptr.goal = 0; };
  const leave = () => { ptr.goal = 0; if (over !== null) { over = null; } if (still) { ptr.w = 0; draw(); } };
  const cancel = () => { drag = null; ptr.goal = 0; };
  const lost = (e: Event) => { e.preventDefault(); cancelAnimationFrame(frame); options.onLost(); };
  el.addEventListener("pointermove", move); el.addEventListener("pointerdown", down); el.addEventListener("pointerup", up);
  el.addEventListener("pointerleave", leave); el.addEventListener("pointercancel", cancel); el.addEventListener("webglcontextlost", lost);
  return {
    set(next: OrbState) {
      const broke = next.failing !== null && next.failing !== state.failing;
      state = next;
      if (still) {
        const lead = next.focus ?? next.failing;
        if (lead !== null) { const v = SPOTS[lead]; yaw = -Math.atan2(v[0], v[2]); pitch = Math.atan2(v[1], Math.hypot(v[0], v[2])); }
        draw();
      } else if (broke) ripple(true, face(SPOTS[next.failing!]));
    },
    destroy() {
    cancelAnimationFrame(frame); size.disconnect(); seen.disconnect();
    document.removeEventListener("visibilitychange", run);
    el.removeEventListener("pointermove", move); el.removeEventListener("pointerdown", down); el.removeEventListener("pointerup", up);
    el.removeEventListener("pointerleave", leave); el.removeEventListener("pointercancel", cancel); el.removeEventListener("webglcontextlost", lost);
    gl.deleteBuffer(buf); gl.deleteProgram(prog);
    },
  };
}
