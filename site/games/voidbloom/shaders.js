"use strict";
V.shaders=(()=>{
const common=`
uniform highp sampler2DShadow sunMap;
uniform highp sampler3D radiance;
uniform sampler2D grain;
uniform vec3 climate;
uniform int quality;
const vec3 L=vec3(.5235,.7178,-.4596);
vec3 shadowUV(vec3 p){
 vec3 u=normalize(cross(vec3(0.,1.,0.),L)),v=cross(L,u);
 return vec3(dot(p,u),dot(p,v),-dot(p,L))/vec3(410.,370.,540.)+.5;
}
vec3 local(vec3 p){return texture(radiance,(p+vec3(240.,60.,240.))/vec3(480.,180.,480.)).rgb;}
float sunAt(vec3 uv){
 if(max(abs(uv.x-.5),abs(uv.y-.5))>.497)return 1.;
 return texture(sunMap,uv);
}
float fb(vec2 p){return texture(grain,p).r;}
vec3 fogColor(vec3 dir){
 float glare=pow(max(dot(dir,L),0.),5.);
 vec3 col=mix(vec3(.73,.47,.72),vec3(.34,.32,.69),smoothstep(-.21,.31,dir.y));
 col=mix(col,vec3(.27,.61,.78),climate.x*.66);
 col=mix(col,vec3(1.,.60,.41),climate.y*.68);
 col=mix(col,vec3(.49,.57,.84),climate.z*.57);
 return col+glare*vec3(.24,.138,.077)+dawn*vec3(.08,.07,.015);
}
`;
const sky=`
in vec3 ray;
uniform sampler2D sky;
out vec4 frag;
void main(){
 vec3 n=normalize(ray);
 vec2 uv=vec2(atan(n.x,-n.z)*.15915494,asin(n.y)*.31830989)+.5;
 vec3 c=texture(sky,uv).rgb;
 vec3 day=mix(vec3(.13,.40,.65),vec3(1.,.72,.45),smoothstep(.38,-.18,n.y));
 c=mix(c,c*vec3(.65,1.12,1.16)+vec3(.0,.11,.115),climate.x);
 c=mix(c,c*vec3(1.16,1.1,.91)+vec3(.18,.052,.0),climate.y);
 c=mix(c,c*vec3(.64,.99,1.17)+vec3(.01,.048,.09),climate.z);
 c+=dawn*day*.19;
 float sun=max(0.,dot(n,L));
 c+=vec3(1.,.7,.37)*(.16*pow(sun,4.)+.32*pow(sun,26.)+1.14*pow(sun,670.));
 // Ring-plane intersection in the planet's local tangent space.
 vec3 planet=normalize(vec3(.434,.325,-1.));
 vec3 east=normalize(cross(planet,vec3(0.,1.,0.))),north=cross(east,planet);
 if(dot(n,planet)>.824){
   vec2 p=vec2(dot(n,east),dot(n,north))/dot(n,planet)/.151;
   p=mat2(.958,-.287,.287,.958)*p;
   float r=length(p),ring=length(vec2(p.x,p.y*5.9));
   c+=vec3(1.,.38,.22)*(.235*exp(-abs(r-1.)*7.)+.115*exp(-r*.74));
   if(r<1.){
     float z=sqrt(1.-r*r);
     float band=p.y+z*.164;
     float w=fb(vec2(.007*p.x,.018*band))*.063+fb(p*.025)*.03;
     float stripe=fb(vec2(.26,(band+w)*.066))*.50+fb(vec2(.122,(band+w)*.27))*.29+fb(vec2(.32,band*.51))*.21;
     float l=dot(vec3(p,z),normalize(vec3(-.73,.74,.25)));
     vec3 albedo=mix(vec3(.62,.18,.27),vec3(1.,.84,.56),stripe);
     c=mix(vec3(.145,.119,.275)+albedo*.18,albedo*1.22,smoothstep(-.52,.88,l));
     c+=vec3(.99,.48,.25)*pow(1.-z,3.)+.082*vec3(1.,.4,.14)*smoothstep(.05,.45,l);
     c+=vec3(.39,.25,.12)*(1.-smoothstep(.0,.035,abs(r-1.)));
     c*=1.-.21*smoothstep(.21,.3,band)*(1.-smoothstep(.34,.46,band))*smoothstep(-.56,.6,p.x);
   }
   if(ring>1.22&&ring<2.49&&(p.y<0.||r>1.)){
     float stripes=.29+.28*fb(vec2(.42,ring*.42))+.12*sin(217.*ring);
     stripes*=smoothstep(1.22,1.39,ring)*(1.-smoothstep(1.7,2.53,ring));
     if(ring>1.81&&ring<1.9||ring>2.16&&ring<2.23)stripes*=.09;
     float shade=smoothstep(.62,1.26,abs(p.x)+max(0.,-p.y*6.));
     c=mix(c,mix(vec3(.55,.32,.52),vec3(1.,.794,.56),shade),stripes);
     c+=.2*stripes;
   }
   float moon=length(p-vec2(-1.73,.83));
   if(moon<.094)c=mix(vec3(.86,.68,.6),vec3(.25,.17,.41),smoothstep(-.07,.045,p.x+1.73));
 }
 frag=vec4(c,max(0.,max(c.r,c.g)-.87));
}`.replace('smoothstep(.38,-.18,n.y)','1.-smoothstep(-.18,.38,n.y)');
const shadowVS=`layout(location=0)in vec3 pos;
layout(location=1)in vec4 attr;
out vec3 uv;
void main(){
 uv=attr.xyz;gl_Position=vec4(shadowUV(pos/64.)*2.-1.,1.);
}`;
const shadowFS=`in vec3 uv;uniform highp sampler2DArray atlas;
void main(){if(texture(atlas,uv).a<.48)discard;}`;
const worldVS=`layout(location=0)in vec3 pos;
layout(location=1)in vec4 attr;
layout(location=2)in vec3 lit;
out vec3 uv,wp;
out float ao;
flat out vec3 props;
void main(){
 bool fauna=lit.y<0.;
 wp=fauna?pos:pos/64.;uv=attr.xyz;ao=fauna?lit.x:lit.x/200.;props=vec3(attr.w,lit.y,fauna?lit.z:lit.z/255.);
 if(attr.w==14.||attr.w==15.||attr.w==18.||attr.w==19.||attr.w==24.)
  wp.x+=.085*attr.y*sin(time*1.7+wp.x*.63+wp.z*.85);
 if(attr.w==29.||attr.w==30.||attr.w==39.)
  wp.xz+=vec2(.075,.05)*sin(time*1.27+wp.x*.76+wp.y*.49+wp.z*.54);
 gl_Position=project(wp);
}`;
const worldFS=`uniform highp sampler2DArray atlas;
uniform sampler2D pool;
uniform float waterLevel;
uniform bool mirrored;
uniform vec2 viewport;
in vec3 uv,wp;
in float ao;
flat in vec3 props;
out vec4 frag;
const vec3 normals[7]=vec3[7](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,1,0));
float shadow(vec3 pos,float incidence){
 vec3 st=shadowUV(pos);
 st.z-=(.06+.105*(1.-abs(incidence)))/540.;
 if(quality<=1)return sunAt(st);
 vec2 o=vec2(.114,.059)/vec2(410.,370.);
 float a=sunAt(st+vec3(o,0.))+sunAt(st-vec3(o,0.));
 o=vec2(o.y,-o.x);
 a+=sunAt(st+vec3(o,0.))+sunAt(st-vec3(o,0.));
 if(quality<3)return .25*a;
 o*=1.61;
 a+=sunAt(st+vec3(o,0.))+sunAt(st-vec3(o,0.));
 o=vec2(o.y,-o.x);
 return .125*(a+sunAt(st+vec3(o,0.))+sunAt(st-vec3(o,0.)));
}
void main(){
 if(mirrored&&wp.y<=waterLevel+.005)discard;
 float id=props.x;
 vec3 tex=uv;
 if(id==27.)tex.y+=time*1.47+sin(wp.x*4.)*.38;
 vec4 s=texture(atlas,tex);
 if(s.a<.49)discard;
 bool animal=props.y<0.,cut=props.y>5.5;
 vec3 normal=normals[int(clamp(props.y,0.,6.))];
 float incidence=dot(normal,L);
 vec3 dir=normalize(wp-eye);
 float dist=length(wp-eye);
 float lit=animal?1.:shadow(wp+normal*.077,incidence);
 float ndl=max(.0,incidence);
 vec3 fill=mix(vec3(.39,.405,.55),vec3(.59,.62,.78),.5+.5*normal.y);
 fill+=vec3(.08,.068,.106)*max(0.,dot(normal,-L));
 vec3 sunTint=mix(vec3(1.,.847,.66),vec3(.64,.95,1.),climate.x*.74);
 vec3 spill=local(wp+normal*.37);
 float lum=props.z;
 if(id==18.||id==19.)lum*=smoothstep(.4,.84,max(s.r,s.b));
 if(id==22.)lum*=smoothstep(.42,.71,s.b);
 if(id==25.||id==21.)lum*=smoothstep(.47,.76,max(s.r,s.g));
 if(id==29.||id==30.)lum*=.43+.58*max(s.r,s.g);
 float pulse=.885+.045*sin(time*2.+wp.y*.55+wp.x*.5);
 vec3 base=s.rgb;
 if(id==4.||id==9.||id==13.||id==23.||id==35.||id==36.){
    float warmth=fb(wp.xz*.0013+wp.y*.0006);
    base*=mix(vec3(.66,.69,.92),vec3(1.38,1.13,.96),warmth);
    ndl=max(ndl,.24);
 }
 if(id==17.||id==16.)base*=vec3(.92,.77,.73);
 vec3 c=base*(fill+sunTint*lit*(ndl*.93+.062))*ao;
 c+=spill*(.23+base*.67)*(.62+.38*ao);
 c=mix(c,base*vec3(1.11,1.09,1.12)*pulse,lum*.88);
 if(id==5.||id==34.||id==12.||id==28.||id==7.){
    c*=.77+.22*normal.y+.17*normal.x;
    c+=vec3(.22,.21,.18)*pow(max(0.,sin(wp.y*1.3+wp.x*.63-time*1.28)),32.);
 }
 if(id==27.){
    float ripple=sin(wp.y*1.71+time*4.+wp.x*3.);
    c=mix(c,vec3(.49,.9,1.),.25+.11*ripple);
    c*=.67+.23*clamp((wp.y+15.)*.04,0.,1.);
    vec2 stream=vec2(wp.x+wp.z,wp.y+time*4.);
    float froth=fb(stream*vec2(.031,.003));
    c+=.24*(froth-.45);
    if(normal.y<.5){
      c+=vec3(.19,.17,.13)*smoothstep(.63,.91,fb(stream*vec2(.023,.002)));
      c*=.83+.2*fb(stream*vec2(.007,.001));
      float spray=1.-smoothstep(7.,9.3,wp.y);
      if(wp.x>84.&&wp.z< -92.)c=mix(c,vec3(.77,.94,1.),spray*.57);
    }
    if(normal.y>.9){
      vec2 pos=floor(wp.xz*16.)/16.;
      float w=fb(pos*vec2(.004,.016)+time*.0019);
      float w2=fb(pos*vec2(.007,.026)-time*.0011);
      vec3 ref=vec3(.23,.57,.73);
      if(abs(wp.y-waterLevel)<.01&&!mirrored){
        vec2 st=gl_FragCoord.xy/viewport+vec2((w-.5)*.009,(w2-.5)*.026);
        ref=texture(pool,st).rgb;
      }
      c=mix(vec3(.03,.265,.36),ref,.42+.46*pow(1.-abs(dir.y),2.));
      c+=vec3(.12,.45,.5)*max(0.,w+w2-1.22)*.67+spill*.26;
      c+=vec3(.24,.55,.64)*smoothstep(.82,.97,w)*.38;
      lum=.17;
    }
 }
 if(id==26.){
   vec2 p=floor(wp.xy*14.)/14.-(wp.z>50.?vec2(6.5,39.5):vec2(25.5,17.5));
   float r=length(p),angle=atan(p.y,p.x);
   float v=fb(vec2(cos(angle+r*.74-time*.24),sin(angle+r*.74-time*.24))*r*.009);
   float filaments=pow(abs(sin(r*3.-angle+v*6.-time*.8)),6.);
   c=mix(vec3(.075,.024,.23),vec3(.64,.22,.99),v*.6+filaments*.32+.25*r/4.);
   c+=vec3(1.,.55,.39)*(smoothstep(3.38,4.65,r)+exp(-r*3.)+smoothstep(.85,.98,fb(p*1.3))*.6);
   lum=.46+.5*filaments;
 }
 float haze=1.-exp(-.0019*dist-.000039*dist*dist);
 float sink=smoothstep(13.,50.,-wp.y);
 haze=1.-(1.-haze)*(1.-sink*.95);
 vec3 mist=fogColor(dir);
 if(id==27.&&wp.y<0.&&normal.y<.8)haze=max(haze,smoothstep(-3.,36.,-wp.y));
 c=mix(c,mist,min(.99,haze));
 frag=vec4(c,lum*(1.-haze)*smoothstep(.28,.82,max(c.r,max(c.g,c.b))));
}`;
return {common,sky,worldVS,worldFS,shadowVS,shadowFS};
})();
