/** The Tailrace orb: where its areas sit, its points and its shaders. Ported from the Tailrace project. */
export const RIPPLES = 6;
export const AREAS = 7;

/** Where each area sits on the ball, evenly spread. */
export const SPOTS = Array.from({ length: AREAS }, (_, i) => {
  const y = 0.62 - (i / (AREAS - 1)) * 1.24, a = i * 2.39996, c = Math.sqrt(1 - y * y);
  return [Math.sin(a) * c, y, Math.cos(a) * c];
});
const REACH = 0.56; // radians

export const VERT = `
attribute vec4 a; // unit position, random seed
uniform mat3 rot;
uniform float t, rough, px, body;
uniform vec4 ptr;            // direction, strength
uniform vec4 rip[${RIPPLES}];   // direction, age in seconds (negative is off)
uniform float bad[${RIPPLES}];  // 1 when the ripple marks a failure
uniform vec4 spot[${AREAS}];  // direction, failure level (negative is off)
uniform float lit[${AREAS}];  // 1 when the area is in focus
uniform vec3 tint[${AREAS}];
uniform float hush;           // how far the other areas step back
varying float alpha, heat, red, dye;
varying vec3 tone;

vec3 mod289(vec3 x){return x-floor(x/289.)*289.;} vec4 mod289(vec4 x){return x-floor(x/289.)*289.;}
vec4 permute(vec4 x){return mod289(((x*34.)+1.)*x);}
float noise(vec3 v){
  const vec2 C=vec2(1./6.,1./3.); const vec4 D=vec4(0.,.5,1.,2.);
  vec3 i=floor(v+dot(v,C.yyy)), x0=v-i+dot(i,C.xxx), g=step(x0.yzx,x0.xyz), l=1.-g;
  vec3 i1=min(g,l.zxy), i2=max(g,l.zxy), x1=x0-i1+C.xxx, x2=x0-i2+C.yyy, x3=x0-D.yyy;
  i=mod289(i);
  vec4 p=permute(permute(permute(i.z+vec4(0.,i1.z,i2.z,1.))+i.y+vec4(0.,i1.y,i2.y,1.))+i.x+vec4(0.,i1.x,i2.x,1.));
  vec3 ns=.142857142857*D.wyz-D.xzx; vec4 j=p-49.*floor(p*ns.z*ns.z), x_=floor(j*ns.z), y_=floor(j-7.*x_);
  vec4 x=x_*ns.x+ns.yyyy, y=y_*ns.x+ns.yyyy, h=1.-abs(x)-abs(y), b0=vec4(x.xy,y.xy), b1=vec4(x.zw,y.zw);
  vec4 s0=floor(b0)*2.+1., s1=floor(b1)*2.+1., sh=-step(h,vec4(0.)), a0=b0.xzyw+s0.xzyw*sh.xxyy, a1=b1.xzyw+s1.xzyw*sh.zzww;
  vec3 p0=vec3(a0.xy,h.x), p1=vec3(a0.zw,h.y), p2=vec3(a1.xy,h.z), p3=vec3(a1.zw,h.w);
  vec4 n=1.79284291400159-.85373472095314*vec4(dot(p0,p0),dot(p1,p1),dot(p2,p2),dot(p3,p3));
  p0*=n.x;p1*=n.y;p2*=n.z;p3*=n.w;
  vec4 m=max(.6-vec4(dot(x0,x0),dot(x1,x1),dot(x2,x2),dot(x3,x3)),0.); m*=m;
  return 42.*dot(m*m,vec4(dot(p0,x0),dot(p1,x1),dot(p2,x2),dot(p3,x3)));
}
void main(){
  vec3 p=a.xyz; float seed=a.w;
  float slow=noise(p*1.5+vec3(0.,t*.11,t*.07));
  float fine=noise(p*3.6+vec3(t*.16,0.,-t*.1));
  float crest=pow(max(0.,slow*.55+fine*.6),2.);
  float r=.7+slow*(.03+rough*.035)+fine*.018+crest*(.1+rough*.24)*(.25+seed);
  vec3 q=rot*p;
  float near=smoothstep(.72,1.,dot(q,ptr.xyz))*ptr.w;
  r+=near*(.05+.16*seed);
  heat=near*.8; red=0.;
  for(int i=0;i<${RIPPLES};i++){
    if(rip[i].w<0.) continue;
    float d=acos(clamp(dot(q,rip[i].xyz),-1.,1.))-rip[i].w*1.5;
    float w=exp(-d*d*42.)*exp(-rip[i].w*.95);
    r+=w*.09; heat+=w*.9; red=max(red,w*bad[i]*1.6);
  }
  float mark=0., glow=0.; dye=0.; tone=vec3(1.);
  for(int i=0;i<${AREAS};i++){
    if(spot[i].w<0.) continue;
    float ang=acos(clamp(dot(p,spot[i].xyz),-1.,1.));
    float inside=smoothstep(${REACH}+.06,${REACH}-.14,ang);
    float edge=exp(-pow((ang-${REACH})*26.,2.));
    float bad=spot[i].w;
    r+=inside*(lit[i]*(.05+.05*seed)+bad*(.05+.2*seed*(.6+.4*sin(t*2.6+seed*40.))));
    mark=max(mark,edge*(.4+lit[i]*.6));
    float d=max(inside,edge)*(1.-hush*.75*(1.-lit[i]));
    if(d>dye){dye=d; tone=tint[i];}
    glow=max(glow,inside*lit[i]);
    red=max(red,max(inside*step(seed,.25+bad),edge*step(.4,bad))*step(.02,bad));
  }
  // The outline glows because the shell is seen edge-on there.
  float rim=pow(1.-abs(q.z),2.6);
  float twinkle=step(.994,seed)*(.55+.45*sin(t*2.+seed*900.));
  alpha=mix(body,.95,rim)*mix(.55,1.,smoothstep(-1.,.3,q.z))+twinkle*.8+heat*.55+(dye*.5+mark*.5+glow*.4+red*.9)*smoothstep(-.25,.35,q.z);
  heat+=rim+crest*.6;
  float depth=1./(1.-q.z*r*.16);
  gl_Position=vec4(q.xy*r*depth*1.02,0.,1.);
  gl_PointSize=px*(.85+.4*depth-.4+twinkle*.7+near*.5+max(red*.75,dye*.5)+mark*.3);
}`;

export const FRAG = `
precision mediump float;
uniform vec3 cool, hot, alarm;
varying float alpha, heat, red, dye;
varying vec3 tone;
void main(){
  float d=length(gl_PointCoord-.5);
  float k=smoothstep(.5,.34,d)*clamp(alpha,0.,1.);
  vec3 c=mix(cool,hot,clamp(heat,0.,1.));
  c=mix(c,mix(tone,vec3(1.),clamp(heat-.75,0.,.5)),clamp(dye*1.3,0.,1.));
  c=mix(c,alarm,clamp(red,0.,1.));
  gl_FragColor=vec4(c*k,k);
}`;

/** Points on rings of latitude, so the calm middle reads as a woven grid. */
export function shell(count: number) {
  const rings = Math.round(Math.sqrt((count * Math.PI) / 4));
  const out: number[] = [];
  let s = 7;
  for (let i = 0; i < rings; i++) {
    const lat = Math.PI * ((i + 0.5) / rings - 0.5);
    const n = Math.max(4, Math.round(2 * rings * Math.cos(lat)));
    for (let j = 0; j < n; j++) {
      const lon = (j / n) * Math.PI * 2;
      s = (s * 16807) % 2147483647;
      out.push(Math.cos(lat) * Math.sin(lon), Math.sin(lat), Math.cos(lat) * Math.cos(lon), s / 2147483647);
    }
  }
  // Shuffled, so drawing only the first part still covers the whole ball.
  for (let i = out.length / 4 - 1; i > 0; i--) {
    s = (s * 16807) % 2147483647;
    const j = s % (i + 1);
    for (let k = 0; k < 4; k++) [out[i * 4 + k], out[j * 4 + k]] = [out[j * 4 + k], out[i * 4 + k]];
  }
  return new Float32Array(out);
}
