import{f as e}from"./abstractEngine.pure-3KVBf3bY.js";import{o as t}from"./math.vector.pure-wE22GOJy.js";import{n,t as r}from"./math.color.pure-Cs_qmsZy.js";import{n as i}from"./paths-OYn40qD0.js";import{i as a,n as o,t as s}from"./data-C_bGNXdB.js";import{n as c}from"./courses-BNgZM1D0.js";import{t as l}from"./countryCodes-D8xp8JQH.js";import{l as u}from"./floatingOriginMatrixOverrides-CRmwaG1Z.js";import{D as d,T as f,t as p}from"./mesh.pure-CkDR0sof.js";import{t as m}from"./math.color-BCchbrLD.js";import{t as h}from"./math.vector-CKKOVnYT.js";import{i as g,n as _,r as v}from"./commonLook-D7TyOlid.js";import{t as y}from"./roster-B2xYos_v.js";import{n as b}from"./store-CfKNq3nU.js";import{t as x}from"./canvas2d-Cek63aow.js";import{t as S}from"./mesh-BPfIN_oW.js";import{n as C}from"./standardMaterial.pure-DaFzjYxf.js";import{t as ee}from"./standardMaterial-C__ow0F9.js";import{n as te,t as w}from"./constants-Da3IXr2x.js";import{n as T}from"./shaderMaterial.pure-B22Ge9w8.js";import{t as E}from"./shaderMaterial-Bzhrn7sQ.js";import{t as D}from"./sphereBuilder.pure-CzEFjIXl.js";import{n as ne,t as O}from"./planeBuilder-qdtJpWoL.js";import{t as re}from"./planeBuilder.pure-SrRK0MQx.js";import{i as ie,t as ae}from"./linesBuilder-BZ3DxGBY.js";import{t as k}from"./bakedTexture-CEJ8r63X.js";h();var A=Math.PI/180;function j(e,n,r=1,i=new t){let a=Math.cos(n*A);return i.set(r*a*Math.cos(e*A),r*Math.sin(n*A),r*a*Math.sin(e*A))}function M(e){let t=e.length()||1;return[Math.atan2(e.z,e.x)/A,Math.asin(Math.max(-1,Math.min(1,e.y/t)))/A]}function oe(e,t){let n=Math.max(...Object.values(t).map(([e,t])=>e+2*t)),r=new ArrayBuffer(n),i=0;for(let[n,a]of[[`fillVerts`,2],[`ringPts`,2],[`linePts`,2],[`fillIdx`,1]]){let o=n===`fillIdx`?new Uint16Array(r,...t[n]):new Int16Array(r,...t[n]);for(let t=0;t<o.length;t++){let n=0,r=0,s=0;do r=e[i++],n|=(r&127)<<s,s+=7;while(r>127);o[t]=(t>=a?o[t-a]:0)+(n&1?-(n+1>>1):n>>1)}}if(i!==e.length)throw Error(`world2.bin does not fit world.json`);return r}async function se(e=i(`/assets/globe`)){let t=`timeout`in AbortSignal?AbortSignal.timeout(9e4):void 0,[n,r]=await Promise.all([fetch(`${e}/world.json`,{signal:t}),fetch(`${e}/world2.bin`,{signal:t})]);if(!n.ok)throw Error(`${e}/world.json: HTTP ${n.status}`);if(!r.ok)throw Error(`${e}/world2.bin: HTTP ${r.status}`);let a=await n.json(),o=oe(new Uint8Array(await r.arrayBuffer()),a.layout),s=e=>new Int16Array(o,a.layout[e][0],a.layout[e][1]),c=s(`fillVerts`),l=s(`ringPts`),u=s(`linePts`),d=new Uint16Array(o,a.layout.fillIdx[0],a.layout.fillIdx[1]),f=1/a.quantize.lon,p=1/a.quantize.lat,m=(e,t,n)=>{let r=new Float32Array(n*2);for(let i=0;i<n;i++)r[2*i]=e[2*(t+i)]*f,r[2*i+1]=e[2*(t+i)+1]*p;return r},h=a.countries.map((e,t)=>({index:t,a2:e.a2,name:e.name,pin:e.pin,focus:e.focus,bbox:e.bbox,positions:m(c,e.v[0],e.v[1]),indices:d.subarray(e.i[0],e.i[0]+e.i[1]),rings:e.rings.map(([e,t])=>m(l,e,t))})),g=new Map;for(let e of h)e.a2&&(g.get(e.a2)?.positions.length??-1)<e.positions.length&&g.set(e.a2,e);let _=new Map;a.countries.forEach((e,t)=>{let n=e.a2?g.get(e.a2)??h[t]:h[t];for(let t of[e.name,...e.alt??[]])_.has(L(t))||_.set(L(t),n)});let v=e=>e.map(([e,t])=>m(u,e,t));return{countries:h,byCode:g,byName:_,coast:v(a.lines.coast),land:v(a.lines.land)}}var N=256,P=new WeakMap,F=(e,t)=>Math.max(0,Math.min(255,Math.floor((t-e.south)*e.perDegree)));function ce(e){let t=P.get(e);if(t)return t;let n={south:e.bbox[1],perDegree:N/Math.max(1e-6,e.bbox[3]-e.bbox[1])},r=Array.from({length:N},()=>[]);for(let t of e.rings){let e=t.length/2;for(let i=0,a=e-1;i<e;a=i++){let e=t[2*i+1],o=t[2*a+1];if(e===o)continue;let s=F(n,Math.max(e,o));for(let c=F(n,Math.min(e,o));c<=s;c++)r[c].push(t[2*i],e,t[2*a],o)}}let i={...n,edges:r.map(e=>Float32Array.from(e))};return P.set(e,i),i}function le(e,t,n){let r=ce(e),i=r.edges[F(r,n)],a=!1;for(let e=0;e<i.length;e+=4){let r=i[e+1],o=i[e+3];r>n!=o>n&&t<(i[e+2]-i[e])*(n-r)/(o-r)+i[e]&&(a=!a)}return a}function I(e,t,n){for(let r of e.countries)if(!(t<r.bbox[0]||t>r.bbox[2]||n<r.bbox[1]||n>r.bbox[3])&&le(r,t,n))return r;return null}function L(e){return e.replace(/&/g,` and `).normalize(`NFD`).replace(/[\u0300-\u036f]/g,``).toLowerCase().replace(/[^a-z0-9]/g,``)}var R=[`Legendary`,`Ultra Rare`,`Super Rare`,`Rare`,`Common`,`Unrated`],z=e=>e?.tierBase??`Unrated`,B=l,V=e=>i(`/assets/flags/${e}.svg`),H={USA:`United States`,US:`United States`,UK:`United Kingdom`,"Great Britain":`United Kingdom`,GB:`United Kingdom`,UAE:`United Arab Emirates`,Korea:`South Korea`,HK:`Hong Kong`},U=e=>e&&(B[e]??B[H[e]??``])||null;function W(e,t){let n=U(t);if(n||!t)return n;let r=e.byName.get(L(t))?.a2;return r?r.toLowerCase():null}function G(e,t,n=!1){if(n){let n=e=>t===`name`||(t===`rank`?!!e.card?.tierBase:t===`ovr`?e.card?.ovr!=null:!!b.entry(e.id));return[...G(e.filter(n),t).reverse(),...G(e.filter(e=>!n(e)),t)]}let r=e.slice();return t===`rank`?r.sort(y):t===`ovr`?r.sort((e,t)=>(t.card?.ovr??-1)-(e.card?.ovr??-1)||y(e,t)):t===`new`?r.sort((e,t)=>(b.entry(t.id)?.at??``).localeCompare(b.entry(e.id)?.at??``)||y(e,t)):t===`copies`?r.sort((e,t)=>(b.entry(t.id)?.count??0)-(b.entry(e.id)?.count??0)||y(e,t)):r.sort((e,t)=>e.horse.name.localeCompare(t.horse.name)),r}function ue(e,t){let n=new Set(t),r=new Map,i=new Set,s=[];for(let t of a){let a=W(e,t.homeCountry),c=a?e.byCode.get(a.toUpperCase()):void 0;if(!a||!c){i.add(t.homeCountry??`(no country)`);continue}let l=r.get(a);l||(l={code:a,name:t.homeCountry,map:c,girls:[],withModel:0,tiers:{Legendary:0,"Ultra Rare":0,"Super Rare":0,Rare:0,Common:0,Unrated:0}},r.set(a,l));let u=o(t),d={id:t.id,horse:t,card:u,modelUrl:_(t.id),hasModel:n.has(t.id)||g(t),overseas:!!u?.race.country&&u.race.country!==t.homeCountry,raceCode:null,nation:l};d.overseas&&(d.raceCode=W(e,u?.race.country)),l.girls.push(d),l.tiers[z(u)]++,d.hasModel&&l.withModel++,s.push(d)}i.size&&console.warn(`globe: no map country for`,[...i].join(`, `),`(see tools/refresh-game-data.mjs)`);for(let e of r.values())e.girls.sort(y);let c=[...r.values()].sort((e,t)=>t.girls.length-e.girls.length||e.name.localeCompare(t.name));return{list:c,byCode:r,byMapIndex:new Map(c.map(e=>[e.map.index,e])),girls:s.sort(y),byGirl:new Map(s.map(e=>[e.id,e]))}}var de=e=>e===`Unrated`?-1:s[e],K=!1;async function fe(){for(let e of[600,2e3,0])try{return[...await v()]}catch{e&&await new Promise(t=>window.setTimeout(t,e))}return K=!0,[]}S(),d(),ne(),O(),ae(),ee(),E(),u(),te(),m(),h();var q={space:`#04060d`,selected:`#ffd166`,coast:`#eaf6ff`,border:`#f1ead6`,rim:`#5fc8ff`},J={ocean:.998,graticule:.9991,land:1,lines:1.0016,outline:1.0032,rim:1.006,lights:1.0075,clouds:1.013,halo:1.2},pe=e=>r.FromHexString(e);function Y(e,n,r){let i=0,a=0;for(let e of r)i+=e.positions.length/2,a+=e.indices.length;let o=new Float32Array(i*3),s=i>65535?new Uint32Array(a):new Uint16Array(a),c=new t,l=0,u=0;for(let e of r){let t=l;for(let t=0;t<e.positions.length;t+=2,l++)j(e.positions[t],e.positions[t+1],J.land,c),o[3*l]=c.x,o[3*l+1]=c.y,o[3*l+2]=c.z;for(let n=0;n<e.indices.length;n++)s[u++]=t+e.indices[n]}let d=new p(n,e),m=new f;return m.positions=o,m.indices=s,m.normals=o,m.applyToMesh(d),d.isPickable=!1,d.doNotSyncBoundingInfo=!0,d.alwaysSelectAsActiveMesh=!0,d}function X(e,t,n,r,i,a){let o=n.map(e=>{let t=[];for(let n=0;n<e.length;n+=2)t.push(j(e[n],e[n+1],r));return t}),s=ie(t,{lines:o},e);return s.color=pe(i),s.alpha=a,s.isPickable=!1,s.alwaysSelectAsActiveMesh=!0,s}function me(e){let t=[];for(let e=-180;e<180;e+=15){let n=[];for(let t=-80;t<=80;t+=2.5)n.push(e,t);t.push(Float32Array.from(n))}for(let e=-75;e<=75;e+=15){let n=[];for(let t=-180;t<=180;t+=2.5)n.push(t,e);t.push(Float32Array.from(n))}return X(e,`graticule`,t,J.graticule,`#cfe6ff`,.07)}e.ShadersStore.globeShellVertexShader=`
precision highp float;
attribute vec3 position;
uniform mat4 world;
uniform mat4 viewProjection;
uniform vec3 cameraPosition;
varying vec3 vN;
varying vec3 vV;
void main() {
  vec4 wp = world * vec4(position, 1.0);
  vN = normalize(mat3(world) * position); // a sphere round the origin: the normal is the position
  vV = normalize(cameraPosition - wp.xyz);
  gl_Position = viewProjection * wp;
}`;var Z=`
float hash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float noise(vec3 x) {
  vec3 i = floor(x); vec3 f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(hash(i), hash(i + vec3(1, 0, 0)), f.x), mix(hash(i + vec3(0, 1, 0)), hash(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(hash(i + vec3(0, 0, 1)), hash(i + vec3(1, 0, 1)), f.x), mix(hash(i + vec3(0, 1, 1)), hash(i + vec3(1, 1, 1)), f.x), f.y), f.z);
}
float fbm(vec3 p) { float a = 0.5; float s = 0.0; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
`;e.ShadersStore.globeSurfaceFragmentShader=`
precision highp float;
uniform vec3 sunDir;
uniform float kind;   // 0 sea · 1 land without horse girls · 2 a country with horse girls
uniform vec4 tint;    // colour and amount: pointed at (white), opened (gold)
uniform float fade;   // 0 … 1: pushed back while another country is open
uniform float detail; // 1 full brushwork, 0 a lighter one (Low graphics)
varying vec3 vN;
varying vec3 vV;
${Z}
float fb(vec3 p) { return detail > 0.5 ? fbm(p) : noise(p * 1.6); }
float region(float lon, float lat, float l0, float l1, float b0, float b1) {
  float e = 3.0;
  return smoothstep(l0 - e, l0 + e, lon) * (1.0 - smoothstep(l1 - e, l1 + e, lon)) * smoothstep(b0 - e, b0 + e, lat) * (1.0 - smoothstep(b1 - e, b1 + e, lat));
}
void main() {
  vec3 n = normalize(vN);
  float s = dot(n, sunDir);
  float day = smoothstep(-0.10, 0.14, s);
  float lat = asin(clamp(n.y, -1.0, 1.0)) * 57.29578;
  float lon = atan(n.z, n.x) * 57.29578;
  float al = abs(lat);
  float grain = fb(n * 8.0);
  float wash = fb(n * 2.6 + 11.0);
  vec3 dayCol;
  vec3 nightCol;
  if (kind < 0.5) {
    dayCol = mix(vec3(0.10, 0.42, 0.57), vec3(0.06, 0.23, 0.46), smoothstep(6.0, 46.0, al));
    dayCol = mix(dayCol, vec3(0.50, 0.68, 0.80), smoothstep(64.0, 80.0, al));
    dayCol *= 0.80 + 0.40 * wash;
    dayCol += (grain - 0.5) * 0.07;
    float glint = pow(max(dot(reflect(-sunDir, n), normalize(vV)), 0.0), 26.0);
    dayCol += vec3(1.0, 0.93, 0.78) * glint * 0.40;
    nightCol = vec3(0.012, 0.028, 0.066);
  } else {
    float a2 = al + (fb(n * 4.0 + 3.0) - 0.5) * 16.0;
    vec3 c = vec3(0.19, 0.45, 0.22);
    c = mix(c, vec3(0.56, 0.61, 0.30), smoothstep(8.0, 19.0, a2));
    c = mix(c, vec3(0.31, 0.51, 0.27), smoothstep(29.0, 39.0, a2));
    c = mix(c, vec3(0.23, 0.39, 0.29), smoothstep(50.0, 58.0, a2));
    c = mix(c, vec3(0.60, 0.63, 0.54), smoothstep(62.0, 68.0, a2));
    c = mix(c, vec3(0.94, 0.96, 0.98), smoothstep(69.0, 75.0, a2));
    float dry = region(lon, lat, -15.0, 33.0, 17.0, 30.0) + region(lon, lat, 37.0, 58.0, 15.0, 31.0) + 0.8 * region(lon, lat, 48.0, 68.0, 31.0, 43.0)
      + 0.8 * region(lon, lat, 77.0, 108.0, 37.0, 45.0) + region(lon, lat, 118.0, 141.0, -30.0, -20.0) + 0.8 * region(lon, lat, -116.0, -102.0, 24.0, 36.0)
      + 0.8 * region(lon, lat, 14.0, 25.0, -28.0, -19.0) + 0.7 * region(lon, lat, -72.0, -66.0, -47.0, -22.0) + 0.7 * region(lon, lat, 67.0, 73.0, 24.0, 29.0);
    dry = clamp(dry * (0.6 + 0.8 * fb(n * 9.0 + 5.0)), 0.0, 1.0);
    c = mix(c, mix(vec3(0.87, 0.74, 0.49), vec3(0.70, 0.56, 0.41), wash), dry);
    c = mix(c, vec3(0.94, 0.96, 0.98), region(lon, lat, -56.0, -24.0, 63.0, 84.0));
    c = mix(c, vec3(0.76, 0.74, 0.68), 0.7 * region(lon, lat, 79.0, 99.0, 29.5, 35.5));
    c *= 0.80 + 0.40 * grain;
    vec3 pale = mix(vec3(dot(c, vec3(0.3, 0.59, 0.11))), vec3(0.38, 0.44, 0.53), 0.42);
    float back = kind < 1.5 ? 1.0 : fade;
    dayCol = mix(c, pale, back);
    nightCol = mix(vec3(0.05, 0.19, 0.25), vec3(0.052, 0.072, 0.118), back);
    dayCol = mix(dayCol, tint.rgb, tint.a);
    // at night the open country needs a stronger lift than by day to stand out from its dark neighbours
    nightCol = mix(nightCol, tint.rgb * 0.62, min(1.0, tint.a * 2.0));
  }
  vec3 col = mix(nightCol, dayCol * (0.76 + 0.24 * clamp(s * 1.6, 0.0, 1.0)), day);
  // sunrise and sunset: a warm band along the edge of the daylight
  col += vec3(0.30, 0.13, 0.04) * exp(-pow((s - 0.02) / 0.10, 2.0)) * (kind < 0.5 ? 0.50 : 0.34);
  float limb = 1.0 - max(dot(n, normalize(vV)), 0.0);
  col *= 1.0 - 0.28 * limb * limb;
  gl_FragColor = vec4(col, 1.0);
}`,e.ShadersStore.globeRimFragmentShader=`
precision highp float;
uniform vec3 sunDir;
varying vec3 vN;
varying vec3 vV;
void main() {
  vec3 n = normalize(vN);
  float f = 1.0 - max(dot(n, normalize(vV)), 0.0);
  float s = dot(n, sunDir);
  float day = smoothstep(-0.25, 0.30, s);
  vec3 air = mix(vec3(0.10, 0.17, 0.40), vec3(0.45, 0.76, 1.0), day);
  air = mix(air, vec3(1.0, 0.56, 0.26), exp(-pow(s / 0.17, 2.0)) * 0.8);
  float a = pow(f, 3.0) * mix(0.35, 0.95, day);
  float night = smoothstep(0.05, -0.20, s) * 0.34;
  float alpha = clamp(a + night * (1.0 - a), 0.0, 1.0);
  gl_FragColor = vec4((air * a + vec3(0.0, 0.006, 0.02) * night * (1.0 - a)) / max(alpha, 0.001), alpha);
}`,e.ShadersStore.globeHaloFragmentShader=`
precision highp float;
uniform vec3 sunDir;
uniform float edge;
varying vec3 vN;
varying vec3 vV;
void main() {
  vec3 n = normalize(vN);
  float x = clamp(-dot(n, normalize(vV)) / edge, 0.0, 1.0);
  float s = dot(n, sunDir);
  float day = smoothstep(-0.45, 0.35, s);
  vec3 air = mix(vec3(0.30, 0.62, 1.0), vec3(1.0, 0.58, 0.30), exp(-pow(s / 0.22, 2.0)) * 0.7);
  float a = pow(x, 5.0) * mix(0.14, 0.62, day);
  gl_FragColor = vec4(air * a, a);
}`,e.ShadersStore.globeCloudsFragmentShader=`
precision highp float;
uniform vec3 sunDir;
uniform float amount;
uniform float drift;
varying vec3 vN;
${Z}
void main() {
  vec3 n = normalize(vN);
  vec3 p = vec3(n.x, n.y * 1.9, n.z) * 3.1 + vec3(drift, 0.0, drift * 0.6);
  float c = fbm(p) * 0.68 + fbm(n * 7.5 + 5.0) * 0.32;
  float a = smoothstep(0.55, 0.72, c);
  float s = dot(n, sunDir);
  float day = smoothstep(-0.10, 0.15, s);
  vec3 col = mix(vec3(0.10, 0.13, 0.24), vec3(1.0, 0.99, 0.96), day);
  col = mix(col, vec3(1.0, 0.74, 0.52), exp(-pow((s - 0.03) / 0.10, 2.0)) * 0.6);
  gl_FragColor = vec4(col, a * amount * mix(0.30, 0.72, day));
}`,e.ShadersStore.globeLightsFragmentShader=`
precision highp float;
uniform vec3 sunDir;
uniform sampler2D lights;
varying vec3 vN;
void main() {
  vec3 n = normalize(vN);
  vec2 uv = vec2(atan(n.z, n.x) / 6.2831853 + 0.5, 0.5 + asin(clamp(n.y, -1.0, 1.0)) / 3.14159265);
  float night = smoothstep(0.06, -0.14, dot(n, sunDir));
  vec3 c = texture2D(lights, uv).rgb * night * 2.3;
  gl_FragColor = vec4(c, 1.0);
}`,e.ShadersStore.globeSpriteVertexShader=`
precision highp float;
attribute vec3 position;
attribute vec2 uv;
attribute vec4 color;
uniform mat4 world;
uniform mat4 viewProjection;
varying vec2 vUV;
varying vec4 vColor;
void main() {
  vUV = uv;
  vColor = color;
  gl_Position = viewProjection * world * vec4(position, 1.0);
}`,e.ShadersStore.globeSunFragmentShader=`
precision highp float;
varying vec2 vUV;
void main() {
  vec2 p = vUV * 2.0 - 1.0;
  float r = length(p);
  float ang = atan(p.y, p.x);
  float rays = 0.5 + 0.5 * cos(ang * 12.0) * cos(ang * 5.0 + 1.3);
  float a = smoothstep(0.06, 0.042, r) + exp(-r * r * 60.0) * 0.9 + exp(-r * 4.2) * 0.34 * (0.55 + 0.45 * rays)
    + 0.5 * exp(-abs(p.y) * 60.0) * exp(-abs(p.x) * 3.0) + 0.3 * exp(-abs(p.x) * 60.0) * exp(-abs(p.y) * 4.5);
  a *= smoothstep(1.0, 0.72, r);
  gl_FragColor = vec4(vec3(1.0, 0.93, 0.76) * a, a);
}`,e.ShadersStore.globeStarFragmentShader=`
precision highp float;
varying vec2 vUV;
varying vec4 vColor;
void main() {
  vec2 p = vUV * 2.0 - 1.0;
  float r = length(p);
  float a = exp(-r * r * 14.0) + 0.55 * exp(-abs(p.x) * 26.0) * exp(-abs(p.y) * 3.2) + 0.55 * exp(-abs(p.y) * 26.0) * exp(-abs(p.x) * 3.2);
  a *= smoothstep(1.0, 0.6, r) * vColor.a;
  gl_FragColor = vec4(vColor.rgb * a, a);
}`;function Q(e,n,r,i){let a=D(n,{diameter:r*2,segments:64},e),o=new T(n,e,{vertex:`globeShell`,fragment:i},{attributes:[`position`],uniforms:[`world`,`viewProjection`,`cameraPosition`,`sunDir`,`edge`],needAlphaBlending:!0});return o.setVector3(`sunDir`,new t(0,1,0)),o.setFloat(`edge`,Math.sqrt(1-1/(r*r))),o.disableDepthWrite=!0,i===`globeHalo`&&(o.backFaceCulling=!0,o.cullBackFaces=!1,o.alphaMode=w.ALPHA_ADD),a.material=o,a.isPickable=!1,{mesh:a,material:o}}function he(e){let t=D(`stars`,{diameter:180,segments:24,sideOrientation:p.BACKSIDE},e),n=k(e,`starsTexture`,4096,2048,(e,t,n)=>{let r=x(e);r.fillStyle=q.space,r.fillRect(0,0,t,n);let i=20261211,a=()=>(i=i*1664525+0x3c6ef35f>>>0,i/4294967296),o=r.createLinearGradient(0,n*.2,t,n*.8);o.addColorStop(0,`rgba(60,80,140,0)`),o.addColorStop(.5,`rgba(70,90,150,0.10)`),o.addColorStop(1,`rgba(60,80,140,0)`),r.fillStyle=o,r.fillRect(0,0,t,n);for(let e=0;e<5200;e++){let e=Math.asin(2*a()-1),i=a()*t,o=(.5-e/Math.PI)*n,s=a(),c=s>.99?1.7:s>.92?1.1:.7,l=a();r.fillStyle=l>.85?`rgba(255,225,190,${.5+.5*a()})`:l>.6?`rgba(190,215,255,${.4+.6*a()})`:`rgba(255,255,255,${.25+.6*a()})`,r.beginPath(),r.ellipse(i,o,c/Math.max(.2,Math.cos(e)),c,0,0,Math.PI*2),r.fill()}},{mipmaps:!1}),i=new C(`starsMat`,e);return i.disableLighting=!0,i.emissiveTexture=n,i.diffuseColor=r.Black(),i.specularColor=r.Black(),i.backFaceCulling=!0,t.material=i,t.isPickable=!1,t.infiniteDistance=!0,t}function $(e,r,i){let a=new T(r,e,{vertex:`globeShell`,fragment:`globeSurface`},{attributes:[`position`],uniforms:[`world`,`viewProjection`,`cameraPosition`,`sunDir`,`kind`,`tint`,`fade`,`detail`]});return a.setVector3(`sunDir`,new t(0,1,0)),a.setFloat(`kind`,i),a.setColor4(`tint`,new n(0,0,0,0)),a.setFloat(`fade`,0),a.setFloat(`detail`,1),a}function ge(e,t){return k(e,`globeLights`,4096,2048,(e,n,r)=>{let i=x(e);i.fillStyle=`#000`,i.fillRect(0,0,n,r),i.globalCompositeOperation=`lighter`;for(let e of t){let t=(e.lon+180)/360*n,a=(90-e.lat)/180*r,o=Math.max(1.3,(e.spread??.22)/360*n),s=1/Math.max(.3,Math.cos(e.lat*Math.PI/180)),c=i.createRadialGradient(t,a,0,t,a,o);c.addColorStop(0,`rgba(255,224,150,${e.bright})`),c.addColorStop(.4,`rgba(255,190,96,${e.bright*.45})`),c.addColorStop(1,`rgba(255,170,70,0)`),i.fillStyle=c,i.save(),i.translate(t,a),i.scale(s,1),i.beginPath(),i.arc(0,0,o,0,Math.PI*2),i.translate(-t,-a),i.fill(),i.restore()}},{mipmaps:!1})}function _e(e,t,n,r){he(e);let i=[],a=D(`ocean`,{diameter:J.ocean*2,segments:96},e);a.material=$(e,`oceanMat`,0),i.push(a.material),a.isPickable=!1,me(e);let o=t.countries.filter(e=>!n.has(e.index)),s=$(e,`landMat`,1);Y(e,`land`,o).material=s,i.push(s);let c=new Map;for(let r of t.countries){if(!n.has(r.index))continue;let t=Y(e,`nation-${r.a2}`,[r]),a=$(e,`nationMat-${r.a2}`,2);t.material=a,i.push(a),c.set(r.index,{mesh:t,material:a})}X(e,`landBorders`,t.land,J.lines,q.border,.42).alphaIndex=1,X(e,`coasts`,t.coast,J.lines,q.coast,.6).alphaIndex=1;let l=Q(e,`rim`,J.rim,`globeRim`);l.mesh.alphaIndex=3,i.push(l.material);let u=D(`nightLights`,{diameter:J.lights*2,segments:64},e),d=new T(`nightLights`,e,{vertex:`globeShell`,fragment:`globeLights`},{attributes:[`position`],uniforms:[`world`,`viewProjection`,`cameraPosition`,`sunDir`],samplers:[`lights`],needAlphaBlending:!0});d.setTexture(`lights`,ge(e,r)),d.alphaMode=w.ALPHA_ADD,d.disableDepthWrite=!0,u.material=d,u.isPickable=!1,u.alphaIndex=4,i.push(d);let f=D(`clouds`,{diameter:J.clouds*2,segments:64},e),m=new T(`clouds`,e,{vertex:`globeShell`,fragment:`globeClouds`},{attributes:[`position`],uniforms:[`world`,`viewProjection`,`cameraPosition`,`sunDir`,`amount`,`drift`],needAlphaBlending:!0});m.setFloat(`amount`,1),m.setFloat(`drift`,0),m.disableDepthWrite=!0,f.material=m,f.isPickable=!1,f.alphaIndex=5,i.push(m);let h=Q(e,`halo`,J.halo,`globeHalo`);h.mesh.alphaIndex=6,i.push(h.material);let g=re(`sun`,{size:22},e),_=new T(`sun`,e,{vertex:`globeSprite`,fragment:`globeSun`},{attributes:[`position`,`uv`],uniforms:[`world`,`viewProjection`],needAlphaBlending:!0});_.alphaMode=w.ALPHA_ADD,_.disableDepthWrite=!0,_.backFaceCulling=!1,g.material=_,g.billboardMode=p.BILLBOARDMODE_ALL,g.isPickable=!1,g.alphaIndex=0;let v=null;return{nation:c,setSun(e){for(let t of i)t.setVector3(`sunDir`,e);g.position.copyFrom(e).scaleInPlace(60)},setDetail(e){for(let t of i)(t.name.endsWith(`Mat`)||t.name.startsWith(`nationMat`))&&t.setFloat(`detail`,+!!e);f.setEnabled(e)},setClouds(e,t){m.setFloat(`amount`,e),t!==void 0&&m.setFloat(`drift`,t)},outline(t,n=q.selected){v?.dispose(),v=null,t&&(v=X(e,`outline`,t.rings.map(e=>{let t=new Float32Array(e.length+2);return t.set(e),t[e.length]=e[0],t[e.length+1]=e[1],t}),J.outline,n,1),v.alphaIndex=2)}}}function ve(e,t){let n=20261222,r=()=>(n=Math.imul(n,1664525)+0x3c6ef35f>>>0,n/4294967296),i=()=>(r()+r()+r()-1.5)/1.5,a=[];for(let[e,t,n]of c){a.push({lon:e,lat:t,bright:n?1:.85,spread:n?.62:.46}),a.push({lon:e,lat:t,bright:1,spread:.2});let o=1/Math.max(.3,Math.cos(t*Math.PI/180));for(let s=0;s<(n?16:9);s++)a.push({lon:e+i()*1.5*o,lat:t+i()*1.5,bright:.3+r()*.45,spread:.1+r()*.12})}for(let n of t.list){let[t,i,o,s]=n.map.bbox,c=0;for(let a=0;a<240;a++)I(e,t+r()*(o-t),i+r()*(s-i))===n.map&&c++;let l=(o-t)*(s-i)*c/240,u=Math.round(Math.min(40+52*Math.sqrt(n.girls.length),l*4.5)),d=0;for(let c=0;d<u&&c<u*14;c++){let c=t+r()*(o-t),l=i+r()*(s-i);I(e,c,l)===n.map&&(d++,a.push({lon:c,lat:l,bright:.22+r()*r()*.7,spread:.07+r()*.12}))}}return a}export{ue as a,fe as c,z as d,de as f,M as g,j as h,R as i,K as l,se as m,q as n,U as o,I as p,_e as r,V as s,ve as t,G as u};