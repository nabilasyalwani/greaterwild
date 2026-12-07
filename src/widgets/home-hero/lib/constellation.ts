/**
 * The Home sky: a drifting 3D starfield, a crescent moon, and the thirteen as a
 * slowly turning constellation that leans toward the mouse. Plain WebGL1, so
 * it needs no extra library. Returns null when WebGL is unavailable.
 */

export type PointerState = {
  /** Pointer position in canvas pixels; -9999 when outside. */
  x: number;
  y: number;
  /** Target tilt, -1..1 on each axis. */
  tx: number;
  ty: number;
};

type Options = {
  canvas: HTMLCanvasElement;
  colors: string[];
  reduce: boolean;
  pointer: PointerState;
  /** Called when the hovered star changes (-1 for none). */
  onHover: (index: number) => void;
  /** Called every frame with the hovered star's screen position. */
  onFrame: (index: number, x: number, y: number) => void;
  /** Whether the pointer is over the hover label (keeps it open). */
  isOverLabel: () => boolean;
};

const BG_VS = `attribute vec2 p;void main(){gl_Position=vec4(p,0.,1.);}`;
const BG_FS = `precision mediump float;uniform vec2 res;uniform vec2 moon;uniform float t;uniform float dpr;void main(){vec2 fc=gl_FragCoord.xy;vec2 uv=fc/res;float asp=res.x/res.y;vec3 col=mix(vec3(0.118,0.18,0.302)*0.85,vec3(0.102,0.063,0.082),smoothstep(0.0,0.85,uv.y));vec2 c1=vec2(0.28+0.03*sin(t*0.05),0.6);col+=vec3(0.153,0.314,0.6)*exp(-pow(length((uv-c1)*vec2(asp,1.))*2.0,2.))*0.38;vec2 c2=vec2(0.72,0.3+0.03*cos(t*0.07));col+=vec3(0.36,0.24,0.25)*exp(-pow(length((uv-c2)*vec2(asp,1.))*2.4,2.))*0.3;float R=64.*dpr;float d=length(fc-moon);float disc=smoothstep(R+1.5,R-1.5,d);float cut=smoothstep(R*0.9-1.5,R*0.9+1.5,length(fc-(moon+vec2(R*0.48,R*0.3))));col=mix(col,vec3(0.957,0.957,0.78),disc*cut);col+=vec3(0.7,0.95,0.95)*exp(-max(d-R,0.)/(70.*dpr))*0.22;gl_FragColor=vec4(col,1.);}`;
const STAR_VS = `attribute vec3 a;attribute vec2 b;uniform float t,f,asp,camZ,yaw,pitch,dpr;varying float vA;varying vec3 vC;void main(){vec3 p=a;p.z=mod(p.z+camZ,40.)-42.;float cy=cos(yaw),sy=sin(yaw);vec3 q=vec3(p.x*cy+p.z*sy,p.y,-p.x*sy+p.z*cy);float cp=cos(pitch),sp=sin(pitch);q=vec3(q.x,q.y*cp-q.z*sp,q.y*sp+q.z*cp);float w=max(-q.z,0.1);gl_Position=vec4(q.x*f/asp,q.y*f,0.,w);gl_PointSize=clamp(b.x*dpr*30./w,1.,9.*dpr);float tw=0.55+0.45*sin(t*(0.6+b.y*1.7)+b.y*40.);vA=tw*clamp((42.-w)/12.,0.,1.)*clamp((w-1.)/3.,0.,1.);vC=mix(vec3(0.957,0.957,0.78),vec3(0.33,0.98,0.98),step(0.82,fract(b.y*7.)));}`;
const STAR_FS = `precision mediump float;varying float vA;varying vec3 vC;void main(){float d=length(gl_PointCoord-0.5);float a=smoothstep(0.5,0.,d);a*=a;gl_FragColor=vec4(vC*a*vA,1.);}`;
const CS_VS = `attribute vec4 pos;attribute vec4 col;attribute float sz;uniform float dpr;varying vec4 vc;void main(){gl_Position=pos;gl_PointSize=sz*dpr;vc=col;}`;
const CS_FS = `precision mediump float;varying vec4 vc;uniform float isPt;void main(){float a=1.;if(isPt>0.5){float d=length(gl_PointCoord-0.5);a=exp(-d*d*30.)+smoothstep(0.1,0.04,d);}gl_FragColor=vec4(vc.rgb*vc.a*a,1.);}`;

const hex = (h: string): [number, number, number] => [
  parseInt(h.slice(1, 3), 16) / 255,
  parseInt(h.slice(3, 5), 16) / 255,
  parseInt(h.slice(5, 7), 16) / 255,
];

export function startConstellation(opts: Options): (() => void) | null {
  const { canvas: cv, pointer: m } = opts;
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = cv.getContext("webgl", { antialias: true, alpha: false });
  } catch {
    gl = null;
  }
  if (!gl) return null;
  const g = gl;

  const shader = (type: number, src: string) => {
    const s = g.createShader(type)!;
    g.shaderSource(s, src);
    g.compileShader(s);
    return s;
  };
  const program = (vs: string, fs: string) => {
    const p = g.createProgram()!;
    g.attachShader(p, shader(g.VERTEX_SHADER, vs));
    g.attachShader(p, shader(g.FRAGMENT_SHADER, fs));
    g.linkProgram(p);
    if (!g.getProgramParameter(p, g.LINK_STATUS)) throw new Error("link");
    return p;
  };

  let P: { bg: WebGLProgram; st: WebGLProgram; cs: WebGLProgram };
  try {
    P = {
      bg: program(BG_VS, BG_FS),
      st: program(STAR_VS, STAR_FS),
      cs: program(CS_VS, CS_FS),
    };
  } catch {
    return null;
  }

  const quad = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, quad);
  g.bufferData(
    g.ARRAY_BUFFER,
    new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]),
    g.STATIC_DRAW,
  );

  const N = 2600;
  const sa = new Float32Array(N * 3);
  const sb = new Float32Array(N * 2);
  let seed = 7;
  const rnd = () => {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
  for (let i = 0; i < N; i++) {
    sa[i * 3] = (rnd() - 0.5) * 60;
    sa[i * 3 + 1] = (rnd() - 0.5) * 36;
    sa[i * 3 + 2] = -rnd() * 40;
    sb[i * 2] = 0.4 + rnd() * rnd() * 1.6;
    sb[i * 2 + 1] = rnd();
  }
  const bA = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, bA);
  g.bufferData(g.ARRAY_BUFFER, sa, g.STATIC_DRAW);
  const bB = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, bB);
  g.bufferData(g.ARRAY_BUFFER, sb, g.STATIC_DRAW);
  const cBuf = g.createBuffer();

  const count = opts.colors.length;
  const jitter = opts.colors.map(() => {
    const r = rnd();
    const r2 = rnd();
    return { r: 4.3 * (0.82 + r * 0.36), y: (r2 - 0.5) * 0.9 };
  });
  const cols = opts.colors.map(hex);
  const edges: [number, number][] = [];
  for (let i = 0; i < count; i++) edges.push([i, (i + 1) % count]);
  if (count >= 13) edges.push([0, 5], [3, 9], [7, 12], [2, 10]);

  const start = performance.now();
  const loc = (p: WebGLProgram, n: string) => g.getAttribLocation(p, n);
  const uni = (p: WebGLProgram, n: string) => g.getUniformLocation(p, n);
  const smooth = { x: 0, y: 0 };
  let hover = -1;
  let raf = 0;
  let dead = false;

  const frame = () => {
    if (dead) return;
    raf = requestAnimationFrame(frame);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const W = cv.clientWidth;
    const H = cv.clientHeight;
    if (!W || !H) return;
    if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) {
      cv.width = Math.round(W * dpr);
      cv.height = Math.round(H * dpr);
    }
    g.viewport(0, 0, cv.width, cv.height);
    const t = ((performance.now() - start) / 1000) * (opts.reduce ? 0 : 1);
    smooth.x += (m.tx - smooth.x) * 0.05;
    smooth.y += (m.ty - smooth.y) * 0.05;
    const yaw = smooth.x * 0.22;
    const pitch = smooth.y * 0.14;
    const camZ = t * 0.5 + window.scrollY * 0.03;
    const f = 1.732;
    const asp = W / H;

    g.disable(g.DEPTH_TEST);
    g.disable(g.BLEND);
    g.useProgram(P.bg);
    g.bindBuffer(g.ARRAY_BUFFER, quad);
    const lq = loc(P.bg, "p");
    g.enableVertexAttribArray(lq);
    g.vertexAttribPointer(lq, 2, g.FLOAT, false, 0, 0);
    g.uniform2f(uni(P.bg, "res"), cv.width, cv.height);
    g.uniform2f(
      uni(P.bg, "moon"),
      cv.width * (0.78 - yaw * 0.08),
      cv.height * (0.8 + pitch * 0.06),
    );
    g.uniform1f(uni(P.bg, "t"), t);
    g.uniform1f(uni(P.bg, "dpr"), dpr);
    g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    g.disableVertexAttribArray(lq);

    g.enable(g.BLEND);
    g.blendFunc(g.ONE, g.ONE);
    g.useProgram(P.st);
    g.bindBuffer(g.ARRAY_BUFFER, bA);
    const la = loc(P.st, "a");
    g.enableVertexAttribArray(la);
    g.vertexAttribPointer(la, 3, g.FLOAT, false, 0, 0);
    g.bindBuffer(g.ARRAY_BUFFER, bB);
    const lb = loc(P.st, "b");
    g.enableVertexAttribArray(lb);
    g.vertexAttribPointer(lb, 2, g.FLOAT, false, 0, 0);
    for (const [name, v] of [
      ["t", t],
      ["f", f],
      ["asp", asp],
      ["camZ", camZ],
      ["yaw", yaw],
      ["pitch", pitch],
      ["dpr", dpr],
    ] as const) {
      g.uniform1f(uni(P.st, name), v);
    }
    g.drawArrays(g.POINTS, 0, N);
    g.disableVertexAttribArray(la);
    g.disableVertexAttribArray(lb);

    const cyw = Math.cos(yaw),
      syw = Math.sin(yaw);
    const cpt = Math.cos(pitch),
      spt = Math.sin(pitch);
    const tilt = 0.3;
    const pts = jitter.map((j, i) => {
      const a = (i / count) * Math.PI * 2 + t * 0.05;
      const px = Math.cos(a) * j.r;
      const pz0 = Math.sin(a) * j.r;
      const py0 = j.y + Math.sin(t * 0.6 + i) * 0.05;
      const x = px;
      const y = py0 * Math.cos(tilt) - pz0 * Math.sin(tilt) + 0.35;
      const z = py0 * Math.sin(tilt) + pz0 * Math.cos(tilt) - 9;
      const x1 = x * cyw + z * syw;
      const z1 = -x * syw + z * cyw;
      const y1 = y * cpt - z1 * spt;
      const z2 = y * spt + z1 * cpt;
      const w = -z2;
      const nx = (x1 * f) / asp / w;
      const ny = (y1 * f) / w;
      return {
        cx: (x1 * f) / asp,
        cy: y1 * f,
        w,
        sx: (nx * 0.5 + 0.5) * W,
        sy: (1 - (ny * 0.5 + 0.5)) * H,
        depth: 9 / w,
      };
    });

    let hv = -1;
    let best = 30;
    pts.forEach((p, i) => {
      const d = Math.hypot(p.sx - m.x, p.sy - m.y);
      if (d < best) {
        best = d;
        hv = i;
      }
    });
    if (hv < 0 && hover >= 0 && opts.isOverLabel()) hv = hover;
    if (hv !== hover) {
      hover = hv;
      opts.onHover(hv);
    }
    if (hv >= 0) opts.onFrame(hv, pts[hv].sx, pts[hv].sy);
    else opts.onFrame(-1, 0, 0);

    const data: number[] = [];
    for (const [a, b] of edges) {
      const on = a === hv || b === hv;
      const c = on ? cols[hv] : [0.957, 0.957, 0.78];
      const al = on ? 0.85 : 0.22;
      for (const p of [pts[a], pts[b]])
        data.push(p.cx, p.cy, 0, p.w, c[0], c[1], c[2], al, 1);
    }
    const lineCount = edges.length * 2;
    pts.forEach((p, i) => {
      const on = i === hv;
      const c = cols[i];
      data.push(
        p.cx,
        p.cy,
        0,
        p.w,
        c[0],
        c[1],
        c[2],
        on ? 1 : 0.8,
        (on ? 46 : 26) * p.depth,
      );
    });
    pts.forEach((p, i) => {
      data.push(
        p.cx,
        p.cy,
        0,
        p.w,
        1,
        1,
        0.95,
        0.9,
        (i === hv ? 12 : 7) * p.depth,
      );
    });
    g.useProgram(P.cs);
    g.bindBuffer(g.ARRAY_BUFFER, cBuf);
    g.bufferData(g.ARRAY_BUFFER, new Float32Array(data), g.DYNAMIC_DRAW);
    const lp = loc(P.cs, "pos");
    const lc = loc(P.cs, "col");
    const ls = loc(P.cs, "sz");
    g.enableVertexAttribArray(lp);
    g.vertexAttribPointer(lp, 4, g.FLOAT, false, 36, 0);
    g.enableVertexAttribArray(lc);
    g.vertexAttribPointer(lc, 4, g.FLOAT, false, 36, 16);
    g.enableVertexAttribArray(ls);
    g.vertexAttribPointer(ls, 1, g.FLOAT, false, 36, 32);
    g.uniform1f(uni(P.cs, "dpr"), dpr);
    g.uniform1f(uni(P.cs, "isPt"), 0);
    g.drawArrays(g.LINES, 0, lineCount);
    g.uniform1f(uni(P.cs, "isPt"), 1);
    g.drawArrays(g.POINTS, lineCount, count * 2);
    g.disableVertexAttribArray(lp);
    g.disableVertexAttribArray(lc);
    g.disableVertexAttribArray(ls);
  };
  frame();

  return () => {
    dead = true;
    cancelAnimationFrame(raf);
  };
}
