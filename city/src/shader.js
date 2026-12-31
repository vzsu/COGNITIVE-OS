// One surface shader for the whole town. Every texture except print artwork is procedural from a single noise tile.
import { H_GLSL } from './town.js';
export const PRE = `precision highp float;precision highp int;precision highp sampler3D;precision highp sampler2DShadow;
#define PI 3.14159265
#define sat(x) clamp(x,0.,1.)
uniform float uT,uNight,uFog;uniform vec3 uSun,uSunC,uZen,uHor,uGlow,uCam;uniform sampler3D uL0,uL1,uSV;uniform sampler2D uNoise;uniform sampler2DShadow uS0,uS1;uniform mat4 uM0,uM1;uniform vec4 uGI,uSB;
${H_GLSL}
float h1(vec2 p){p=fract(p*vec2(.1031,.1030));p+=dot(p,p.yx+33.33);return fract((p.x+p.y)*p.x);}
float ign(vec2 p){return fract(52.9829189*fract(dot(p,vec2(.06711056,.00583715))));}
vec3 sky(vec3 d){float k=sqrt(max(d.y,0.)),g=max(dot(d,uSun),0.);g*=g;g*=g;g*=g;return uHor+(uZen-uHor)*k+uGlow*g;}
float dom(vec2 p){vec2 e=384.-abs(p);return uGI.x*smoothstep(2.,30.,min(e.x,e.y));}
vec3 hemi(vec3 n){vec3 s=(uHor+uZen)*.5;return mix(.2*(uSunC*max(uSun.y,0.)/PI+s),s,n.y*.5+.5);}
vec3 amb(vec3 p,float h,vec3 n){float f=dom(p.xz)*smoothstep(31.,26.,h);vec3 o=hemi(n);if(f<=0.)return o;vec3 q=vec3((p.xz+n.xz*1.7+384.)/768.,(max(h,.4)+n.y*1.5)/32.),d=texture(uL1,q).xyz*2.-1.;vec3 g=texture(uL0,q).rgb*max(1.+2.*dot(n,d),.06);return mix(o,g,f);}
`;
const PF = PRE + `float s4(sampler2DShadow s,vec3 c,float r,float px){float a=ign(gl_FragCoord.xy)*6.283,o=0.;for(int i=0;i<5;i++){float t=a+float(i)*2.3999,w=r*sqrt((float(i)+.5)/5.);o+=texture(s,vec3(c.xy+vec2(cos(t),sin(t))*w*px,c.z));}return o*.2;}
float shadow(vec3 p,vec3 n){vec3 a=(uM0*vec4(p+n*uSB.x,1.)).xyz;if(max(abs(a.x-.5),abs(a.y-.5))<.485&&a.z<1.&&a.z>0.)return s4(uS0,a,1.7,uSB.z);a=(uM1*vec4(p+n*uSB.y,1.)).xyz;if(max(abs(a.x-.5),abs(a.y-.5))<.49&&a.z<1.&&a.z>0.)return s4(uS1,a,1.3,uSB.z);return 1.;}
`;
export const VERT = `${PRE}
uniform mat4 modelMatrix,viewMatrix,projectionMatrix;
in vec3 position;in vec4 normal;in vec4 color;in vec2 uv;in vec2 data;
#ifdef INST
in vec4 iP,iC,iE;
#endif
out vec3 vP,vN,vC;out vec2 vU;out float vH,vA;flat out int vM;flat out vec2 vD;uniform float uGone[8];
void main(){vec3 p=(modelMatrix*vec4(position,1.)).xyz,n=normal.xyz;vec4 k=color;vM=int(normal.w*127.+.5);vD=data;vU=uv;
#ifdef INST
p=position*iE.w*8.;
#ifdef FIG
p=position*(.9+.16*fract(iC.w*37.));float pt=floor(uv.x),pv=fract(uv.x)*4.,ph=iC.w*6.283+uT*FREQ,am=iE.w;if(pt>.5&&pt<4.5){float s=(pt<1.5||pt>3.5?1.:-1.)*sin(ph)*am*(pt<2.5?.55:.42);float y=p.y-pv,c=cos(s),q=sin(s);p.y=pv+y*c-p.z*q;p.z=y*q+p.z*c;}else if(pt>4.5){p.z+=sin(ph)*am*.10*(pv-p.y);p.x+=sin(ph*.5+p.y*4.)*.012*am;}p.y+=abs(cos(ph))*.022*am;
vec3 w=vec3(1.);int sl=int(uv.y+.5);if(sl==1)k.rgb=iC.rgb;else if(sl==3)k.rgb=iE.rgb;else if(sl==2)k.rgb=mix(vec3(.36,.22,.14),vec3(.62,.42,.29),fract(iC.w*91.));
#else
#ifdef TREE
float wv=smoothstep(1.,7.,p.y)*.05;p.xz+=wv*vec2(sin(uT*1.1+iP.x*.3+p.y*.4),cos(uT*.9+iP.z*.3+p.x*.6));if(normal.w>.06&&normal.w<.075)p+=.03*sin(uT*3.+p*5.);k.rgb*=.86+.3*fract(iC.w*7.3);
#else
if(iC.w>.5)k.rgb=mix(k.rgb,iC.rgb,step(.93,min(k.r,min(k.g,k.b))));
#endif
#endif
float c=cos(iP.w),s=sin(iP.w);p=vec3(p.x*c+p.z*s,p.y,-p.x*s+p.z*c)+vec3(iP.x,iP.y,iP.z);n=vec3(n.x*c+n.z*s,n.y,-n.x*s+n.z*c);
vH=p.y;p.y+=H(iP.xz);
#else
for(int i=0;i<8;i++)if(uGone[i]>0.&&data.x==uGone[i])p=vec3(0.,-900.,0.);
vH=p.y;
#ifndef FLAT
p.y+=H(p.xz)*smoothstep(6800.,3800.,length(p.xz));
#endif
#endif
vP=p;vN=n;vC=k.rgb*k.rgb*(k.rgb*.305+.695);vA=k.a;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
#ifdef SKYLAST
gl_Position.z=gl_Position.w;
#endif
}`;
export const DEPTH = `precision highp float;uniform sampler2D uLeaf;in vec2 vU;flat in int vM;uniform float uSel,uCut;flat in vec2 vD;in float vH;void main(){if(vM==9&&texture(uLeaf,vU).a<.42)discard;
#ifndef INST
if(uCut>0.&&vD.x==uSel&&vH>uCut)discard;
#endif
}`;
export const FRAG = `${PF}
uniform mat4 viewMatrix;uniform sampler2D uSign,uPost,uProd,uLeaf;uniform float uSel,uCut,uMode,uAge,uHi;
in vec3 vP,vN,vC;in vec2 vU;in float vH,vA;flat in int vM;flat in vec2 vD;out vec4 o;
vec4 N(vec2 p){return texture(uNoise,p);}
float aa(float d,float w){float f=fwidth(d);return smoothstep(w+f,w-f,abs(d))*sat(1.6-f*1.2/max(w,.001)*.25);}
vec3 crop(float c,float r){return c<.5?vec3(.115,.235,.03):c<1.5?vec3(.50,.33,.075):c<2.5?vec3(.42,.30,.14):c<3.5?vec3(.075,.11,.075):c<4.5?vec3(.52,.42,.03):c<5.5?vec3(.07,.18,.035):vec3(.15,.23,.06);}
uniform vec2 uWorn;void main(){vec3 n=normalize(vN),V=uCam-vP;float dist=length(V);V/=dist;int m=vM;bool nf=m==9||(m>4&&m<9);if(!gl_FrontFacing&&!nf)n=-n;
#ifndef INST
if(uCut>0.&&vD.x==uSel&&vH>uCut&&m!=5&&m!=7)discard;
#endif
vec3 a=vC;float ro=.85,me=0.,ao=vA,tr=0.,b=0.;vec3 em=vec3(0.);
bool fl=abs(n.y)>.62;vec2 q=fl?vP.xz:(abs(n.x)>abs(n.z)?vec2(vP.z,vH):vec2(vP.x,vH));vec4 n1=N(q*.083),n2=N(q*.61);float nr=smoothstep(90.,12.,dist);
if(m==0||m==21){float st=N(vec2(q.x*.21,q.y*.014)).r;a*=.82+.34*n1.r+.12*(n2.g-.5);if(!fl){a*=1.-.38*smoothstep(.52,.85,st)*uAge;float sp=smoothstep(1.15,.05,vH-.32+n2.r*.55-.2)*.62;
if(m==21){float bd=smoothstep(.02,-.02,vH-.92);a=mix(a,vec3(.33,.10,.045)*(.8+.4*n2.r),bd);float z=abs(fract(q.x*2.2)-.5)*2.;a=mix(a,vec3(.78,.73,.62),(aa(vH-1.02,.018)+aa(vH-1.12-.10*z,.014))*nr*bd*0.+(aa(vH-.98,.02))*.9);a=mix(a,vec3(.33,.10,.045),aa(vH-1.1-.09*z,.013)*nr);b=n1.r*.02;sp*=.4;}
a=mix(a,vec3(.25,.15,.085),sp*uAge);float pe=smoothstep(.70,.92,n1.b*.75+n2.g*.25+.1*smoothstep(2.,0.,vH))*uAge;a=mix(a,vec3(.36,.31,.26)*(.7+.5*n2.g),pe*.7);b+=-.003*pe;}else a*=.72+.4*n1.g;b+=n2.g*.004;}
else if(m==1){a*=.72+.42*n1.r+.18*(n2.g-.5);if(fl)a*=1.-.35*smoothstep(.5,.8,n1.g)*uAge;else a*=1.-.3*smoothstep(.5,.8,N(vec2(q.x*.17,q.y*.012)).r)*uAge;b=n2.r*.0025;}
else if(m==2){vec2 t=vU*vec2(5.4,3.4);t.x+=.5*mod(floor(t.y),2.)*0.;vec2 id=floor(t),f=fract(t);float r=h1(id),c=sin(f.x*PI);a*=(.6+.6*r)*(.6+.5*c)*mix(.55,1.05,smoothstep(0.,.18,f.y));a=mix(a,vec3(dot(a,vec3(.4,.5,.1))),.16+.2*n1.g);a=mix(a,vec3(.07,.065,.05),.55*smoothstep(.55,.8,n1.r)*uAge);b=c*.05+f.y*.02;}
else if(m==3){float g=N(vec2(vU.x*1.7,vU.y*.13)+.37*n1.r).g;a*=.62+.7*g;ro=.6;}
else if(m==4){float w=sin(vU.x*41.);a*=.78+.25*n1.r+.10*w*nr;a=mix(a,vec3(.19,.075,.03),smoothstep(.5,.72,n1.g*.6+n2.r*.4)*.9*uAge);b=w*.012;ro=.5;me=.35;}
else if(m==5){float k=floor(vD.y/1000.),w=mod(vD.y,1000.)*.1,x=vU.x,s=vU.y,ed=w*.5-abs(x);a=mix(a,vec3(.155,.13,.105),.38+.3*n1.g);a*=.75+.45*n1.r+.2*(n2.g-.5);if(k<.5){float j=abs(fract(s/3.)-.5)*3.;a*=1.-.45*aa(j-1.5,.02)*nr;a=mix(a,vec3(.2,.13,.08),smoothstep(.55,.0,ed+n2.r*.4-.2)*.8);}else if(k>4.5){a=mix(a,vec3(.2,.2,.06),smoothstep(.35,.0,abs(x)-.0+n2.r*.35)*.55);}else{a=mix(a,vec3(.05),smoothstep(.62,.72,n1.b)*.45);float ty=exp(-pow((abs(x)-w*.23)*1.4,2.));a*=1.-.16*ty;if(w>8.)a=mix(a,vec3(.62,.6,.55),aa(x,.07)*step(fract(s/9.),.38)*(.5+.5*n2.r));if(w>11.)a=mix(a,vec3(.6,.58,.53),aa(ed-1.9,.06)*.75*(.4+.6*n2.r));a=mix(a,vec3(.30,.205,.12),smoothstep(1.7,.0,ed+n1.r*1.8-1.1)*.85);}b=n2.g*.006;}
else if(m==6){float g=smoothstep(.46,.62,n1.r*.7+n2.r*.3+.12*smoothstep(300.,460.,length(vP.xz)));a*=.7+.42*n1.g+.35*(n2.g-.4);a=mix(a,vec3(.12,.15,.04)*(.7+.6*n2.g),g*.75*step(.97,vA));b=n2.r*.012;}
else if(m==7){vec2 sz=vec2(vD.x,floor(vD.y/8.))/16.,u=vU;float c=mod(vD.y,8.),sd=h1(floor(vD.xy));if(vD.x<1.){vec2 r=mat2(.985,.174,-.174,.985)*vP.xz,ce=vec2(44.,29.);float rw=floor(r.y/ce.y);r.x+=ce.x*h1(vec2(rw,7.));vec2 id=vec2(floor(r.x/ce.x),rw);sz=ce;u=vec2(mod(r.x,ce.x),mod(r.y,ce.y));sd=h1(id);c=floor(sd*6.99);}float fw=length(fwidth(vP.xz)),e=min(min(u.x,sz.x-u.x),min(u.y,sz.y-u.y)),pd=smoothstep(300.,30.,dist);a=crop(c,sd)*(.78+.44*sd)*(.72+.5*n1.r+.25*(n2.g-.5));float rw=sin(u.x*(c<4.?25.:9.));a*=1.+.28*rw*pd*step(.4,abs(c-3.));if(c>1.5&&c<2.5)a=mix(a,vec3(.24,.17,.09),.45+.3*n2.r);if(c>2.5&&c<3.5){float we=smoothstep(.62,.4,n1.g);ro=mix(.6,.04,we);a=mix(vec3(.13,.095,.055),a*.5,we);a=mix(a,vec3(.12,.26,.04),.35*smoothstep(.3,.8,n2.r));}float bu=smoothstep(.62,.3,e+(n2.r-.5)*.25)*sat(1.3-fw*.5);ro=mix(ro,.95,smoothstep(1.5,9.,fw));if(vD.x<1.)a=mix(a,vec3(.17,.2,.075)*(.85+.3*n1.r),smoothstep(3.,22.,fw)*.8);a=mix(a,mix(vec3(.23,.155,.085),vec3(.13,.17,.045),smoothstep(.4,.65,n1.g)),bu);ro=mix(ro,.9,bu);b=(-bu*.0+n2.r*.03);}
else if(m==8){vec2 w=vP.xz;vec2 g=(N(w*.05+uT*.006).rg+N(w*.13-uT*.011).gr-1.)*.16;n=normalize(vec3(g.x,1.,g.y));ro=.05;a*=.55;}
else if(m==9){vec4 l=texture(uLeaf,vU);float da=sat(dist/160.);if(l.a<mix(.42,.2,da)||(dist<4.&&ign(gl_FragCoord.xy)>dist*.4-.6))discard;a*=l.rgb*1.6*(.75+.5*n1.r);a=mix(a,vec3(dot(a,vec3(.3,.6,.1))),.12);tr=.32;ro=.8;n=normalize(n+vec3(0.,.35,0.));}
else if(m==10){a*=.55+.8*N(vec2(vU.x*1.3,vU.y*.5)).g;b=n2.g*.02;}
else if(m==11){tr=.25;a*=.88+.2*n2.r;
#ifdef FIG
if(uint(vU.y+.5)==1u||uint(vU.y+.5)==3u){float r=fract(vH*9.);}
#endif
}
else if(m==12){vec2 t=vec2(q.x*.9,q.y*2.1);t.x+=.5*mod(floor(t.y),2.);vec2 f=fract(t);float r=h1(floor(t)+3.);a*=.74+.3*r+.3*(n1.r-.5)+.14*(n2.g-.5);float j=min(min(f.x,1.-f.x)/.9,min(f.y,1.-f.y)/2.1);if(!fl)a*=mix(1.,.62,smoothstep(.022,.006,j)*nr);a=mix(a,vec3(.10,.095,.075),.5*smoothstep(.52,.78,n1.g)*uAge*(fl?1.:.8));b=n2.g*.008;}
else if(m==13||m==14){a=(m==13?texture(uSign,vU):texture(uPost,vU)).rgb;a*=.93-.16*uAge*smoothstep(.5,.8,n1.r);a=mix(a,vec3(.28,.2,.13),.14*uAge*n2.r);ro=.5;}
else if(m==15){a=texture(uProd,vU).rgb*vC;ro=.38;}
else if(m==16){em=vC*mix(.9,9.,uNight);a=vC;}
else if(m==17){ro=.06;a*=.5;float on=step(.52,h1(vec2(vD.x+3.,floor(vP.y*.31)+floor((vP.x+vP.z)*.4))));em=vec3(1.,.62,.28)*.42*uNight*on*step(.5,vD.x);}
else if(m==18){a*=.9+.16*n2.r;a=mix(a,vec3(.22,.14,.08),.3*uAge*smoothstep(.55,.8,n1.r));ro=.32;}
else if(m==19){vec2 t=vec2(q.x*4.2,q.y*12.);t.x+=.5*mod(floor(t.y),2.);vec2 f=fract(t);float r=h1(floor(t));a*=.7+.55*r;float mo=max(smoothstep(.06,.02,min(f.x,1.-f.x)),smoothstep(.16,.06,min(f.y,1.-f.y)));a=mix(a,vec3(.36,.32,.27),mo*.8*nr);a*=.8+.4*n1.r;b=-mo*.006;}
else if(m==20){me=1.;ro=.32;a*=.85+.2*n2.r;a=mix(a,vec3(.16,.07,.03),.4*uAge*smoothstep(.62,.8,n1.g));}
else if(m==23){float g=N(vU*3.+vP.xz*2.7+vP.y*1.9).g;a*=.45+1.0*g;a=mix(a,vec3(dot(a,vec3(.33))),.12);b=g*.003;}
#ifndef FIG
if(uWorn.x>0.&&vD.x==1.){vec2 k=(vP.xy+vP.zy*vec2(.7,.3))*uWorn.y;float w=uWorn.x,f1=N(k*.5).r,f2=N(k*1.7+.3).g,cr=smoothstep(.05,.0,abs(N(k*.33+.2).r-.5))+.7*smoothstep(.04,.0,abs(N(k*.6+.6).b-.5)),st=smoothstep(.45,.75,N(k*.21+.7).b);a=mix(a,vec3(dot(a,vec3(.3,.6,.1)))*.95+.05,.38*w);if(m==20||m==18||m==4)a=mix(a,vec3(.17,.065,.028)*(.6+.9*f2),smoothstep(.42,.6,f1*.7+f2*.3)*w);else a=mix(a,vec3(.60,.53,.41),sat(cr)*.5*w);a*=mix(vec3(1.),vec3(.60,.46,.31),st*.75*w);a=mix(a,vec3(.36,.27,.17),(.18+.5*max(n.y,0.))*(.4+.9*f2)*w);if(m==15){float ed=min(min(vU.x,1.-vU.x),min(vU.y,1.-vU.y));a=mix(a,vec3(.60,.53,.42),smoothstep(.045,.0,ed+(f2-.5)*.09)*.85*w);}b=-(cr*.12+f1*.2)*.03/uWorn.y;ro=max(ro,.62);me*=.5;nr=1.;}
if(b!=0.&&nr>0.){vec3 dx=dFdx(vP),dy=dFdy(vP);float hx=dFdx(b),hy=dFdy(b);vec3 r1=cross(dy,n),r2=cross(n,dx);float dt=dot(dx,r1);vec3 g=sign(dt)*(hx*r1+hy*r2);n=normalize(mix(n,normalize(abs(dt)*n-g),nr*.9));}
#endif
float nl=dot(n,uSun),sh=0.;vec3 gn=normalize(vN)*(gl_FrontFacing||nf?1.:-1.);if(nl>0.||tr>0.)sh=shadow(vP,gn);if(m==8)sh=mix(sh,1.,.68);vec3 sc=uSunC*sh;
vec3 E=amb(vP,vH,n);if(tr>0.)E=mix(E,amb(vP,vH,-n),tr*.5);
vec3 c=a*(1.-me)*(sc*(max(nl,0.)*(1.-tr*.4)+tr*.55*sat(-nl*.8+.2))/PI+E*ao);
vec3 F0=mix(vec3(.04),a,me),R=reflect(-V,n);float nv=max(dot(n,V),.02);vec3 F=F0+(max(vec3(1.-ro),F0)-F0)*pow(1.-nv,5.);
if(ro<.7){vec3 h=normalize(V+uSun);float al=ro*ro,nh=max(dot(n,h),0.),d=nh*nh*(al*al-1.)+1.,D=al*al/(PI*d*d),k=(ro+1.)*(ro+1.)/8.,G=1./((nv*(1.-k)+k)*(max(nl,.0)*(1.-k)+k)*4.);c+=sc*max(nl,0.)*F*min(D*G,40.);vec3 rf=R;rf.y=max(rf.y,.02);vec3 sr=mix(sky(rf),E,sat(ro*1.25));float oc=sat(dot(E,vec3(.4))/max(dot(hemi(n),vec3(.4)),1e-3));c+=sr*F*ao*mix(oc,1.,m==8?1.:.25);}
c+=em;if(uMode>.5){c=(sc*max(nl,0.)/PI+E*ao)*.55+em;}
#ifndef INST
if(uHi>0.&&vD.x==uSel&&vD.x>0.&&m!=5&&m!=7)c=mix(c,vec3(.10,.42,1.)*(dot(uHor,vec3(.35))+.02),uHi*(.10+.5*pow(1.-nv,3.)));
#endif
#ifdef HIN
c=mix(c,vec3(.1,.42,1.),uHi*.3);
#endif
o=vec4(max(c,0.),1.);}`;
export const SKY_F = `${PRE}in vec3 vP;out vec4 o;void main(){vec3 d=normalize(vP);vec3 c=sky(d);float s=dot(d,uSun);
c+=uSunC*(smoothstep(.99985,.99996,s)*mix(12.,60.,1.-uNight)+.05*pow(max(s,0.),420.));
if(d.y>.015){vec2 p=d.xz/(d.y+.09);vec2 w=p*.045+uT*.0004;float f=texture(uNoise,w).r*.6+texture(uNoise,w*3.1+.3).r*.28+texture(uNoise,w*9.).g*.12,k=smoothstep(.55,.74,f)*smoothstep(.015,.16,d.y);float l=texture(uNoise,w+uSun.xz*.012).r;vec3 cc=(uHor*.8+uZen*.2)*1.25+uSunC*(.22+.6*sat(f-l+.12))/PI*(.55+.6*pow(max(s,0.),6.));c=mix(c,cc,k*.78);
if(uNight>.2){vec2 g=floor(d.xz/(d.y+.35)*230.);float r=h1(g+17.);c+=vec3(.9,.95,1.)*step(.9975,r)*uNight*.16*(1.-k)*(.62+.38*sin(uT*2.+r*900.));}}
o=vec4(c,1.);}`;
const FS = `in vec2 uv;out vec4 o;`;
export const QUAD_V = `in vec3 position;out vec2 uv;void main(){uv=position.xy*.5+.5;gl_Position=vec4(position.xy,1.,1.);}`;
const REC = `uniform mat4 uIP;uniform highp sampler2D uDepth;uniform vec2 uNF;float lin(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}vec3 wp(vec2 u,float z){vec4 p=uIP*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}`;
// Ambient occlusion in r, linear depth in g.
export const AO_F = `precision highp float;precision highp int;out vec4 o;uniform mat4 uIP;uniform highp sampler2D uDepth;uniform vec2 uNF,uPx;uniform float uR;float lin(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}vec3 wp(vec2 u,float z){vec4 p=uIP*vec4(u*2.-1.,z*2.-1.,1.);return p.xyz/p.w;}
void main(){vec2 uv=(floor(gl_FragCoord.xy)*2.+.5)*uPx;float z=texture(uDepth,uv).r,l=lin(z);if(z>=1.){o=vec4(1.,l,0.,1.);return;}vec3 p=wp(uv,z);vec3 dx=wp(uv+vec2(uPx.x,0.),texture(uDepth,uv+vec2(uPx.x,0.)).r)-p,ex=p-wp(uv-vec2(uPx.x,0.),texture(uDepth,uv-vec2(uPx.x,0.)).r),dy=wp(uv+vec2(0.,uPx.y),texture(uDepth,uv+vec2(0.,uPx.y)).r)-p,ey=p-wp(uv-vec2(0.,uPx.y),texture(uDepth,uv-vec2(0.,uPx.y)).r);dx=dot(dx,dx)<dot(ex,ex)?dx:ex;dy=dot(dy,dy)<dot(ey,ey)?dy:ey;vec3 n=normalize(cross(dx,dy));vec2 fc=mod(floor(gl_FragCoord.xy),3.);float a=(fc.x+fc.y*3.)*.6981*1.0+.2,s=0.,rr=clamp(uR/l,.004,.12),as=uPx.y/uPx.x;for(int i=0;i<9;i++){float t=a+float(i)*2.3999,r=rr*(float(i)+.6)/9.;vec2 q=uv+vec2(cos(t)/as,sin(t))*r;vec3 d=wp(q,texture(uDepth,q).r)-p;float dd=dot(d,d);s+=max(dot(d,n)-.02*l*.05-.03,0.)/(dd+.05)*step(dd,6.);}o=vec4(exp(-s*.42),l,0.,1.);}`;
export const BLUR_F = `precision highp float;in vec2 uv;out vec4 o;uniform sampler2D uAO;void main(){ivec2 p=ivec2(gl_FragCoord.xy),m=textureSize(uAO,0)-1;float l=texelFetch(uAO,p,0).g,s=0.,w=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 a=texelFetch(uAO,clamp(p+ivec2(x,y),ivec2(0),m),0).rg;float k=1./(.02+abs(a.g-l)/l);s+=a.r*k;w+=k;}o=vec4(s/w,l,0.,1.);}`;
// Volumetric fog: marches from the eye, lit by the sun volume, the shadow map near by, and the bounced light probes.
export const FOG_F = `${PRE}${REC}${FS}uniform float uFr;uniform vec4 uFq;
float den(vec3 p,float h){float a=exp(-max(h,0.)/uFq.y),w=texture(uNoise,p.xz*.006+vec2(uT*.0022,p.y*.012)).r*.65+texture(uNoise,p.xz*.021-vec2(uT*.004,-p.y*.03)).g*.35;return uFog*(a*smoothstep(.28,.72,w)*1.7+.045*exp(-max(h,0.)/140.));}
void main(){float z=texture(uDepth,uv).r;vec3 P=wp(uv,min(z,.9999995)),d=P-uCam;float L=length(d);d/=L;float D=z>=1.?9000.:L,mx=min(D,uFq.w),T=1.;vec3 S=vec3(0.);float g=.72,ct=dot(d,uSun),ph=mix(1./(4.*PI),(1.-g*g)/(4.*PI*pow(1.+g*g-2.*g*ct,1.5)),.55);
float j=fract(52.9829189*fract(dot(gl_FragCoord.xy+uFr*5.588238,vec2(.06711056,.00583715))));const int NS=STEPS;float t0=0.;for(int i=0;i<NS;i++){float a=(float(i)+1.)/float(NS),t1=mx*a*a,t=mix(t0,t1,j),dt=t1-t0;t0=t1;vec3 p=uCam+d*t;float h=p.y-H(p.xz);if(h>150.&&d.y>0.)break;float s=den(p,h)*dt;if(s<1e-5)continue;float f=dom(p.xz)*step(h,30.),v=1.;vec3 am=(uHor+uZen)*.5;if(f>0.){vec3 q=vec3((p.xz+384.)/768.,max(h,.5)/32.);v=mix(1.,texture(uSV,q).r,f);am=mix(am,texture(uL0,q).rgb,f);}if(t<uFq.z){vec3 e=(uM0*vec4(p,1.)).xyz;if(max(abs(e.x-.5),abs(e.y-.5))<.49)v*=texture(uS0,e);}vec3 li=uSunC*v*ph+am*.9;float tr=exp(-s);S+=T*(1.-tr)*li;T*=tr;}
if(D>mx){float h0=uCam.y+d.y*mx-H(uCam.xz+d.xz*mx),k=d.y/uFq.y,far=D-mx,od=uFog*.5*exp(-max(h0,0.)/uFq.y)*(abs(k)>1e-4?(1.-exp(-min(k*far,60.)))/k:far)+uFog*.045*exp(-max(h0,0.)/140.)*(d.y>1e-3?min(far,140./d.y):far);float tr=exp(-max(od,0.));S+=T*(1.-tr)*(uSunC*ph+(uHor*.75+uZen*.25));T*=tr;}
o=vec4(S,T);}`;
export const DOWN_F = `precision highp float;${FS}uniform sampler2D uA;uniform vec2 uPx;uniform float uTh;void main(){vec3 c=texture(uA,uv).rgb*4.;c+=texture(uA,uv+uPx*vec2(1.,1.)).rgb+texture(uA,uv+uPx*vec2(-1.,1.)).rgb+texture(uA,uv+uPx*vec2(1.,-1.)).rgb+texture(uA,uv-uPx).rgb;c/=8.;if(uTh>0.){float l=max(c.r,max(c.g,c.b));c*=max(l-uTh,0.)/max(l,1e-4);c=min(c,vec3(uTh*30.));}o=vec4(c,1.);}`;
export const UP_F = `precision highp float;${FS}uniform sampler2D uA,uB;uniform vec2 uPx;void main(){vec3 c=vec3(0.);for(int i=0;i<8;i++){float a=float(i)*.7854;c+=texture(uA,uv+uPx*1.6*vec2(cos(a),sin(a))).rgb*(i%2==0?1.:2.);}o=vec4(c/12.*.85+texture(uB,uv).rgb,1.);}`;
export const COMP_F = `precision highp float;precision highp int;${FS}uniform sampler2D uA,uAO,uFg,uBl;uniform highp sampler2D uDepth;uniform vec2 uHp,uNF;uniform float uExp,uNight,uFx;float lin(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}
vec3 agx(vec3 v){v=mat3(.842479062253094,.0423282422610123,.0423756549057051,.0784335999999992,.878468636469772,.0784336,.0792237451477643,.0791661274605434,.879142973793104)*v;v=(clamp(log2(max(v,1e-10)),-12.47393,4.026069)+12.47393)/16.5;vec3 x=v*v,y=x*x;v=15.5*y*x-40.14*y*v+31.96*y-6.868*x*v+.4298*x+.1191*v-.00232;v=pow(max(v,0.),vec3(1.34));float l=dot(v,vec3(.2126,.7152,.0722));v=l+(v-l)*1.24;return mat3(1.19687900512017,-.0528968517574562,-.0529716355144438,-.0980208811401368,1.15190312990417,-.0980434501171241,-.0990297440797205,-.0989611768448433,1.15107367264116)*v;}
void main(){float z=texture(uDepth,uv).r,l=lin(z);vec3 c=texture(uA,uv).rgb;if(uFx>.5){vec2 p=uv/uHp-.5,f=fract(p);p=floor(p)+.5;vec4 fg=vec4(0.);float ao=0.,w=0.;for(int i=0;i<4;i++){vec2 k=vec2(i&1,i>>1),u=(p+k)*uHp;vec2 a=textureLod(uAO,u,0.).rg;vec2 b=mix(1.-f,f,k);float e=(b.x*b.y+.02)/(1e-3+abs(a.g-l)/l);w+=e;fg+=textureLod(uFg,u,0.)*e;ao+=a.r*e;}fg/=w;ao/=w;c=c*ao*fg.a+fg.rgb;c+=texture(uBl,uv).rgb*mix(.05,.13,uNight);}{float lu=dot(c,vec3(.25,.65,.1));c=mix(c,lu*vec3(.62,.86,1.5),uNight*.78*(1.-smoothstep(.05,.55,lu*uExp)));}c=agx(c*uExp);float g=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));c+=(g-.5)/255.;vec2 vq=uv-.5;c*=1.-.28*dot(vq,vq);o=vec4(c,dot(c,vec3(.299,.587,.114)));}`;
export const FXAA_F = `precision highp float;${FS}uniform sampler2D uA;uniform vec2 uPx;uniform float uSharp;void main(){vec4 m=texture(uA,uv);float a=texture(uA,uv+vec2(-1.,-1.)*uPx).a,b=texture(uA,uv+vec2(1.,-1.)*uPx).a,c=texture(uA,uv+vec2(-1.,1.)*uPx).a,d=texture(uA,uv+vec2(1.,1.)*uPx).a,lo=min(m.a,min(min(a,b),min(c,d))),hi=max(m.a,max(max(a,b),max(c,d)));vec3 r=m.rgb;if(hi-lo>max(.035,hi*.1)){vec2 g=vec2(-((a+b)-(c+d)),(a+c)-(b+d));float k=max((a+b+c+d)*.03125,.0078);g=clamp(g/(min(abs(g.x),abs(g.y))+k),-8.,8.)*uPx;vec3 A=.5*(texture(uA,uv+g*(1./3.-.5)).rgb+texture(uA,uv+g*(2./3.-.5)).rgb),B=A*.5+.25*(texture(uA,uv-g*.5).rgb+texture(uA,uv+g*.5).rgb);float lb=dot(B,vec3(.299,.587,.114));r=lb<lo||lb>hi?A:B;}o=vec4(r,1.);}`;
// CAD lines: each segment is a screen-facing ribbon. Hidden parts stay visible but faint.
export const LINE_V = `precision highp float;in vec3 position;in vec3 iA;in vec3 iB;in vec4 iC;in vec4 iD;uniform mat4 viewMatrix,projectionMatrix;uniform vec2 uRes;uniform float uW,uT;${H_GLSL}out vec4 vC;out vec2 vQ;out float vL,vS,vZ,vR;flat out vec4 vI;
void main(){vec3 a=iA,b=iB;a.y+=H(a.xz);b.y+=H(b.xz);vec4 A=projectionMatrix*viewMatrix*vec4(a,1.),B=projectionMatrix*viewMatrix*vec4(b,1.);float n=.05;if(A.w<n&&B.w<n){gl_Position=vec4(2.,2.,2.,1.);return;}if(A.w<n)A=mix(A,B,(n-A.w)/(B.w-A.w));else if(B.w<n)B=mix(B,A,(n-B.w)/(A.w-B.w));vec2 p=A.xy/A.w*uRes*.5,q=B.xy/B.w*uRes*.5,d=q-p;float l=length(d);d=l>1e-3?d/l:vec2(1.,0.);vec2 e=vec2(-d.y,d.x);float w=max(iD.x*uW,1.)+1.;vec4 C=position.x<.5?A:B;vec2 o=(e*position.y+d*(position.x*2.-1.))*w;C.xy+=o/uRes*2.*C.w;gl_Position=C;vC=iC;vQ=vec2(position.x<.5?-w:l+w,position.y*w);vL=l;vR=w-1.;vS=length(iB-iA);vI=iD;vZ=C.w;}`;
export const LINE_F = `precision highp float;in vec4 vC;in vec2 vQ;in float vL,vS,vZ,vR;flat in vec4 vI;uniform highp sampler2D uDepth;uniform vec2 uRes,uNF;uniform float uT,uPick;out vec4 o;float lin(float z){return uNF.x*uNF.y/(uNF.y-z*(uNF.y-uNF.x));}
void main(){float x=clamp(vQ.x,0.,vL),d=length(vec2(vQ.x-x,vQ.y));float a=smoothstep(vR+1.,vR-.2,d);if(a<=0.)discard;float s=vL>0.?x/vL*vS:0.;vec3 c=vC.rgb;if(vI.y>0.&&fract(s/vI.y)>.6)discard;if(vI.z!=0.){float k=fract((s-uT*vI.z)/9.);c=mix(c,vec3(1.),smoothstep(.12,.0,abs(k-.5))*.85);}float z=lin(texture(uDepth,gl_FragCoord.xy/uRes).r);a*=vC.a*(vZ>z+.25+z*.004?uPick:1.);if(vR>5.&&d>vR-1.6)c*=.25;o=vec4(c,a);}`;
