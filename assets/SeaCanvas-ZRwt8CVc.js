import{i as e,n as t,r as n,t as r}from"./index-BQzXv0sC.js";import{r as i}from"./motion-B1Qgz_hl.js";import{a,i as o,n as s,o as c,r as l,s as u,t as d}from"./three-2kZX8nd4.js";var f=e(),p=`// The Parasol sea: a top-down Aegean shallow seen from a sunbed.
// uDay (0..1) walks the light from late morning to after sunset.
// uVel (-1..1) is scroll velocity: fast scrolling shears the water and
// splits the caustics into red/green/blue like light through a wave.

precision highp float;

uniform float uTime;
uniform float uDay;
uniform float uVel;
uniform vec2 uRes;
uniform vec2 uPointer;

varying vec2 vUv;

#define TAU 6.28318530718

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
    mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
    u.y
  );
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 5; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(1.7, 9.2);
    a *= 0.5;
  }
  return v;
}

// Water caustics (iterated trigonometric warp). Not periodic, so no tiling seams.
float caustic(vec2 uv, float t) {
  vec2 p = uv * TAU - 250.0;
  vec2 i = p;
  float c = 1.0;
  float inten = 0.005;
  for (int n = 0; n < 5; n++) {
    float tt = t * (1.0 - (3.5 / float(n + 1)));
    i = p + vec2(cos(tt - i.x) + sin(tt + i.y), sin(tt - i.y) + cos(tt + i.x));
    c += 1.0 / length(vec2(p.x / (sin(i.x + tt) / inten), p.y / (cos(i.y + tt) / inten)));
  }
  c /= 5.0;
  c = 1.17 - pow(c, 1.4);
  return pow(abs(c), 8.0);
}

float causticLayers(vec2 q, float t) {
  const mat2 R = mat2(0.8, -0.6, 0.6, 0.8);
  return 0.7 * caustic(q * 0.55, t) + 0.5 * caustic(R * q * 0.41 + 3.1, t * 1.13);
}

void main() {
  float aspect = uRes.x / max(uRes.y, 1.0);
  vec2 uv = vUv;
  vec2 p = vec2(uv.x * aspect, uv.y);
  float t = uTime * 0.32;
  float v = clamp(uVel, -1.0, 1.0);

  // Scroll shear: the faster you scroll, the more the water bends.
  p.x += v * 0.05 * sin(p.y * 7.0 + uTime * 1.6);

  // Slow swell sets depth and warps the caustic field.
  float swell = fbm(p * 1.9 + vec2(t * 0.35, -t * 0.22));
  vec2 q = p * 1.9 + (swell - 0.5) * 0.22;

  // Pointer: a soft ring, like a finger trailing in the water.
  vec2 pp = vec2(uPointer.x * aspect, uPointer.y);
  vec2 dp = p - pp;
  float d = length(dp);
  q += (dp / max(d, 1e-4)) * 0.012 * sin(d * 38.0 - uTime * 3.5) * exp(-d * 5.0);

  float ab = abs(v) * 0.018 + 0.0015;
  vec3 caus = vec3(
    causticLayers(q + vec2(ab, 0.0), t),
    causticLayers(q, t),
    causticLayers(q - vec2(ab, 0.0), t)
  );

  // Time of day.
  float day = clamp(uDay, 0.0, 1.0);
  float dusk = smoothstep(0.28, 0.78, day);
  float night = smoothstep(0.93, 1.0, day);

  vec3 deep = mix(vec3(0.0, 0.16, 0.26), vec3(0.16, 0.07, 0.2), dusk);
  vec3 shallow = mix(vec3(0.0, 0.52, 0.6), vec3(0.62, 0.25, 0.24), dusk);
  vec3 light = mix(vec3(0.85, 1.0, 0.95), vec3(1.0, 0.7, 0.4), dusk);
  deep = mix(deep, vec3(0.025, 0.035, 0.085), night);
  shallow = mix(shallow, vec3(0.06, 0.08, 0.17), night);

  float depth = smoothstep(0.15, 1.05, swell * 0.95 + (1.0 - uv.y) * 0.4);
  vec3 col = mix(shallow, deep, depth);
  col += light * caus * mix(1.1, 0.45, depth) * (1.0 - night * 0.75);

  // Sun glints dancing on the crests.
  // Glints live only where caustic light is already bright, and twinkle.
  float g = noise(q * vec2(70.0, 46.0) + vec2(uTime * 0.6, uTime * 0.15));
  g = smoothstep(0.9, 0.995, g) * smoothstep(0.25, 0.6, caus.g);
  col += light * g * mix(0.6, 1.1, dusk) * (1.0 - night);

  // Vignette and film grain.
  vec2 c = vUv - 0.5;
  col *= 1.0 - dot(c, c) * 0.85;
  col += (hash(vUv * uRes + fract(uTime * 7.0)) - 0.5) * 0.03;

  gl_FragColor = vec4(col, 1.0);
}
`,m=`varying vec2 vUv;

void main() {
  vUv = uv;
  gl_Position = vec4(position.xy, 0.0, 1.0);
}
`,h=n(),g=.6;function _(){let e=f.useRef(null);return f.useEffect(()=>{let n=e.current;if(!n)return;let f;try{f=new d({canvas:n,antialias:!1,powerPreference:`high-performance`})}catch{n.hidden=!0;return}let h={uTime:{value:0},uDay:{value:r.progress},uVel:{value:0},uRes:{value:new u(1,1)},uPointer:{value:new u(.5,.5)}},_=new o(2,2),v=new c({vertexShader:m,fragmentShader:p,uniforms:h,depthTest:!1}),y=new a;y.add(new s(_,v));let b=new l(-1,1,1,-1,0,1),x=t(),S=new u(.5,.5),C=0,w=performance.now(),T=()=>{let e=Math.min(window.devicePixelRatio,1.5)*g;f.setPixelRatio(e),f.setSize(window.innerWidth,window.innerHeight,!1),h.uRes.value.set(window.innerWidth*e,window.innerHeight*e)},E=()=>{h.uTime.value=x?14:(performance.now()-w)/1e3,h.uDay.value+=(r.progress-h.uDay.value)*(x?1:.06),C+=(Math.max(-1,Math.min(1,r.velocity/45))-C)*.08,h.uVel.value=x?0:C,h.uPointer.value.lerp(S,.06),f.render(y,b)},D=e=>{S.set(e.clientX/window.innerWidth,1-e.clientY/window.innerHeight)};return T(),window.addEventListener(`resize`,T),x?(E(),window.addEventListener(`scroll`,E,{passive:!0})):(window.addEventListener(`pointermove`,D,{passive:!0}),i.ticker.add(E)),()=>{i.ticker.remove(E),window.removeEventListener(`resize`,T),window.removeEventListener(`scroll`,E),window.removeEventListener(`pointermove`,D),_.dispose(),v.dispose(),f.dispose()}},[]),h.jsx(`canvas`,{ref:e,className:`sea-canvas`,"aria-hidden":`true`})}export{_ as SeaCanvas};