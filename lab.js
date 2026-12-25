(()=>{var g0=Object.defineProperty;var nf=(n,t)=>{for(var e in t)g0(n,e,{get:t[e],enumerable:!0})};var Qe=.000299792458,te=Math.PI/180,Kt=(n,t,e)=>Math.min(e,Math.max(t,n));function Go(n){let t=n<0?-1:1;if(n=Math.abs(n),n>6)return t;let e=1/(1+.3275911*n);return t*(1-((((1.061405429*e-1.453152027)*e+1.421413741)*e-.284496736)*e+.254829592)*e*Math.exp(-n*n))}var yt={add:(n,t)=>[n[0]+t[0],n[1]+t[1]],sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],mul:(n,t)=>[n[0]*t[0]-n[1]*t[1],n[0]*t[1]+n[1]*t[0]],div:(n,t)=>{let e=t[0]*t[0]+t[1]*t[1];return[(n[0]*t[0]+n[1]*t[1])/e,(n[1]*t[0]-n[0]*t[1])/e]},conj:n=>[n[0],-n[1]],sc:(n,t)=>[n[0]*t,n[1]*t],abs:n=>Math.hypot(n[0],n[1]),exp:n=>{let t=Math.exp(n[0]);return[t*Math.cos(n[1]),t*Math.sin(n[1])]},sqrt:n=>{let t=Math.hypot(n[0],n[1]),e=Math.sqrt(Math.max(0,(t+n[0])/2)),i=Math.sqrt(Math.max(0,(t-n[0])/2));return[e,n[1]<0?-i:i]}},sf={"Fused silica":[.6961663,.4079426,.8974794,.0684043**2,.1162414**2,9.896161**2],BK7:[1.03961212,.231792344,1.01046945,.00600069867,.0200179144,103.560653],SF11:[1.73759695,.313747346,1.89878101,.013188707,.0623068142,155.23629],SF10:[1.62153902,.256287842,1.64447552,.0122241457,.0595736775,147.468793],CaF2:[.5675888,.4710914,3.8484723,.050263605**2,.1003909**2,34.64904**2],Sapphire:[1.4313493,.65054713,5.3414021,.0726631**2,.1193242**2,18.028251**2]},gh=Object.keys(sf);function ai(n,t){let e=sf[n],i=Kt(t/1e3,.33,2.4)**2;return Math.sqrt(1+e[0]*i/(i-e[3])+e[1]*i/(i-e[4])+e[2]*i/(i-e[5]))}function rf(n,t){return ai(n,t)-t*(ai(n,t+1)-ai(n,t-1))/2}function xh(n,t){let i=(ai(n,t+4)-2*ai(n,t)+ai(n,t-4))/16;return(t*1e-6)**3/(2*Math.PI*Qe*Qe)*i*1e12}var ln=n=>n*1e-6,de=n=>Math.sqrt(ln(n.lam)*(n.z*n.z+n.zR*n.zR)/(Math.PI*n.zR)),xa=n=>Math.sqrt(ln(n.lam)*n.zR/Math.PI),xr=n=>Math.abs(n.z)<1e-9?1/0:(n.z*n.z+n.zR*n.zR)/n.z;function af(n,t){let e=n.z*n.z+n.zR*n.zR,i=n.z/e-1/t,s=n.zR/e,r=i*i+s*s;n.z=i/r,n.zR=s/r}function _a(n,t){n.gouy+=Math.atan((n.z+t)/n.zR)-Math.atan(n.z/n.zR),n.x+=n.dx*t,n.y+=n.dy*t,n.v+=n.vs*t,n.z+=t;let e=t*(1+n.vs*n.vs/2);n.opl+=e,n.gl+=e}var Pi=n=>n.tau?n.tau*Math.sqrt(1+(4*Math.LN2*n.gdd/(n.tau*n.tau))**2):0;function _r(n,t,e,i,s,r){let a=2*Math.PI/ln(n.lam),o=n.z*n.z+n.zR*n.zR,l=i.z*i.z+i.zR*i.zR,c=[n.z/o,n.zR/o],h=[i.z/l,i.zR/l],u=[-a*c[1]/2,a*c[0]/2],d=[-a*h[1]/2,-a*h[0]/2],f=s-t,g=yt.add(u,d),_=yt.add([0,a*(e-r)],yt.sc(d,-2*f)),p=yt.add(yt.sc(d,f*f),[0,a*r*f]),m=de(n),y=de(i),M=Math.sqrt(2/(Math.PI*m*y)),v=yt.sqrt(yt.div([Math.PI,0],yt.sc(g,-1))),S=yt.exp(yt.sub(p,yt.div(yt.mul(_,_),yt.sc(g,4))));return yt.sc(yt.mul(v,S),M)}var Hs=n=>2*Math.PI/ln(n.lam)*n.opl-n.gouy;function _h(n,t){if(n.coh!==t.coh||Math.abs(n.lam-t.lam)>1e-6)return[0,0];let e=n.gl-t.gl;if(!n.tau)return[Math.exp(-((e/n.lc)**2)),0];let i=e/Qe,s=[n.tau*n.tau/(4*Math.LN2),-(n.gdd-t.gdd)/2],r=n.tau*n.tau/(4*Math.LN2);return yt.mul(yt.sqrt(yt.div([r,0],s)),yt.exp(yt.div([-i*i/4,0],s)))}var yh=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3],n[1]*t[0]-n[0]*t[1]+n[3]*t[2]-n[2]*t[3]],vh=(n,t)=>{let e=[n[0],n[1]],i=[n[2],n[3]],s=yt.add(yt.mul(t[0][0],e),yt.mul(t[0][1],i)),r=yt.add(yt.mul(t[1][0],e),yt.mul(t[1][1],i));return[s[0],s[1],r[0],r[1]]},bh=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[e*n[0]-i*n[2],e*n[1]-i*n[3],i*n[0]+e*n[2],i*n[1]+e*n[3]]},ya=(n,t,e)=>{let i=Math.cos(t),s=Math.sin(t),r=[Math.cos(e/2),-Math.sin(e/2)],a=yt.conj(r);return vh(n,[[yt.add(yt.sc(r,i*i),yt.sc(a,s*s)),yt.sc(yt.sub(r,a),i*s)],[yt.sc(yt.sub(r,a),i*s),yt.add(yt.sc(r,s*s),yt.sc(a,i*i))]])},Mh=n=>Math.hypot(n[0],n[1],n[2],n[3]),Sh=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[n[0]*e-n[1]*i,n[0]*i+n[1]*e,n[2]*e-n[3]*i,n[2]*i+n[3]*e]};function Ji(n,t,e,i){let s=n*.886,r=Math.SQRT2/i;return .25*(Go(r*(s-t))+Go(r*(s+t)))*(Go(r*(s-e))+Go(r*(s+e)))}function fs(n){if(n>2e4)return[.28,.85,.8];if(n>760)return n>1e3?[.62,.1,.22]:[.92,.1,.1];if(n<385)return[.52,.28,1];let t=0,e=0,i=0;return n<440?(t=(440-n)/60*.75,i=1,e=.05):n<490?(e=(n-440)/50,i=1):n<510?(e=1,i=(510-n)/20):n<580?(t=(n-510)/70,e=1):n<632?(t=1,e=((632-n)/52)**1.2*.95):t=1,t===1&&e<.06&&(e=.05,i=.03),[t,e,i]}var wh=n=>n>760||n<385;function Ho(n,t,e){let i=n.length;for(let s=1,r=0;s<i;s++){let a=i>>1;for(;r&a;a>>=1)r^=a;r^=a,s<r&&([n[s],n[r]]=[n[r],n[s]],[t[s],t[r]]=[t[r],t[s]])}for(let s=2;s<=i;s<<=1){let r=(e?1:-1)*2*Math.PI/s,a=s>>1;for(let o=0;o<a;o++){let l=Math.cos(r*o),c=Math.sin(r*o);for(let h=o;h<i;h+=s){let u=h+a,d=n[u]*l-t[u]*c,f=n[u]*c+t[u]*l;n[u]=n[h]-d,t[u]=t[h]-f,n[h]+=d,t[h]+=f}}}if(e)for(let s=0;s<i;s++)n[s]/=i,t[s]/=i}var Ki=4096,Th=.05,x0=1/(Ki*Th),va={Silicon:{n:3.418,a:0},"Doped silicon":{n:3.418,a:0,drude:1},Quartz:{n:2.11,a:.1},Teflon:{n:1.43,a:.4},Paper:{n:1.45,a:6},"Metal film":{n:1,a:0,sheet:1},"Gallium arsenide":{n:3.6,a:.5},"Plain plastic":{n:1.5,a:.6,soft:1},Lactose:{n:1.6,a:2,lines:[[.53,.022,1],[1.19,.04,.45],[1.37,.045,1.1]]},Glucose:{n:1.6,a:2,lines:[[1.43,.05,1.2],[2.08,.09,1.2]]},"Mystery powder":{n:1.6,a:2,lines:[[.53,.022,1],[1.19,.04,.45],[1.37,.045,1.1]]},"Mystery plate":{n:2.42,a:.05}},_0=[[.557,1],[.752,.75],[.988,.55],[1.097,.9],[1.113,.8],[1.163,.9],[1.208,.45],[1.229,.4],[1.411,.8],[1.602,.6],[1.661,.8],[1.67,.9],[1.717,.8],[1.762,.7],[1.797,.5],[1.868,.6],[1.92,.6],[2.164,.8],[2.197,.6],[2.264,.6],[2.344,.4],[2.392,.4],[2.463,.6],[2.64,.8],[2.774,.8]];function y0(n,t){let e=va[n];if(!e.drude)return[e.n,e.a*.01*t*.3/(4*Math.PI)*4.77];let i=2*Math.PI*Math.max(t,.02),s=2*Math.PI*1.6,r=2*Math.PI*1.1,a=yt.sub([e.n*e.n,0],yt.div([s*s*1,0],[i*i,r*i]));return yt.sqrt(a)}var v0=(n,t,e)=>{if(va[n].sheet)return[.12,0];let i=va[n];if(i.lines||i.soft){let d=2*Math.PI*e/(Qe*1e3),f=i.a*e*e*t*.02,g=(i.n-1)*d*t;for(let[_,p,m]of i.lines||[]){let y=(e-_)/p,M=m*t*.45/(1+y*y);f+=M,g-=M*y}return yt.exp([-f-.06,g])}let s=y0(n,e),r=2*Math.PI*e/(Qe*1e3),a=[1,0],o=yt.div(yt.sc(s,4),yt.mul(yt.add(s,a),yt.add(s,a))),l=yt.div(yt.sub(s,a),yt.add(s,a)),c=d=>[-d[1],d[0]],h=yt.exp(c(yt.sc(yt.sub(s,a),r*t))),u=yt.mul(yt.mul(l,l),yt.exp(c(yt.sc(s,2*r*t))));return yt.div(yt.mul(o,h),yt.sub(a,u))},b0=(n,t)=>{let e=0,i=0;for(let[s,r]of _0){let o=(t-s)/.0045,l=r*n*.0035/(1+o*o);e+=l,i+=l*o}return yt.exp([-e,-i])},yr=new Map;function M0(n){let t=n.map(a=>a.join(":")).join("|");if(yr.has(t))return yr.get(t);let e=new Float64Array(Ki),i=new Float64Array(Ki),s=20;for(let a=0;a<Ki;a++){let o=a*Th-s,l=.2;e[a]=(1-(o/l)**2*.95)*Math.exp(-(o*o)/(2*l*l))-.16*Math.exp(-(((o-.75)/.42)**2))}Ho(e,i,!1);for(let a=0;a<=Ki/2;a++){let o=a*x0,l=[1,0],c=Math.exp(-((o/2.6)**4))*(1-Math.exp(-((o/.22)**2)));for(let u of n)l=yt.mul(l,u[0]==="slab"?v0(u[1],u[2],o):u[0]==="air"?b0(u[1],o):[1,0]);l=yt.conj(yt.sc(l,c));let h=yt.mul([e[a],i[a]],l);e[a]=h[0],i[a]=h[1],a&&a<Ki/2&&(e[Ki-a]=h[0],i[Ki-a]=-h[1])}Ho(e,i,!0);let r={E:e,t0:s};return yr.size>60&&yr.delete(yr.keys().next().value),yr.set(t,r),r}function of(n,t){let e=M0(n),i=(t+e.t0)/Th,s=Math.floor(i);return s<0||s>=Ki-1?0:e.E[s]+(e.E[s+1]-e.E[s])*(i-s)}function lf(n,t){let i=new Float64Array(4096),s=new Float64Array(4096),r=Math.abs(n[1]-n[0]),a=t.reduce((h,u)=>h+u,0)/t.length;t.forEach((h,u)=>{let d=Math.min(u,t.length-1-u)/(t.length*.04);i[u]=(h-a)*Math.min(1,d)}),Ho(i,s,!1);let o=[],l=[],c=[];for(let h=0;h<4096/2;h++)o.push(h/(4096*r)),l.push(Math.hypot(i[h],s[h])),c.push(Math.atan2(s[h],i[h]));return{f:o,A:l,ph:c}}var se=n=>n.kind==="thz",Zt=n=>({...n,J:n.J.slice(),thz:n.thz?n.thz.slice():null}),Pn=(n,t)=>(n.P*=t,t<.01&&(n.cut*=t),n);function Gn(n,t,e=1){let i=(t.a+(t.p.fine||0)*.0572958)*te,s=Math.cos(i),r=Math.sin(i),a=Zt(n),o=a.dx*s+a.dy*r;return a.dx-=2*o*s,a.dy-=2*o*r,a.vs+=2*(t.p.tip||0)*.001*Math.abs(o),a.J[0]*=-1,a.J[1]*=-1,a.P*=e,a}function ba(n,t,e){let i=-n.dy,s=n.dx;n.dx-=i*t/e,n.dy-=s*t/e;let r=Math.hypot(n.dx,n.dy);n.dx/=r,n.dy/=r;let a=-(t*t+n.v*n.v)/(2*e);n.opl+=a,n.gl+=a,n.vs-=n.v/e,n.mask&&(n.mask={...n.mask,D:n.mask.D-n.mask.B/e}),af(n,e)}var Ah=(n,t)=>t.s*(t.ux*-n.dy+t.uy*n.dx);var Pt=(n,t,e,i,s,r,a)=>({k:n,label:t,unit:e,min:i,max:s,step:r,...a}),ps=[Pt("fine","Left-right knob","mrad",-20,20,.02,{fine:1}),Pt("tip","Up-down knob","mrad",-20,20,.02,{fine:1})],ms=(n,t)=>{let e=n.a*te;return{x:n.x+Math.cos(e)*t.out,y:n.y+Math.sin(e)*t.out,dx:Math.cos(e),dy:Math.sin(e),v:0,vs:0,z:0,zR:Math.PI*t.w0*t.w0/ln(t.lam),lam:t.lam,P:t.P,J:[Math.cos((n.p.pol||0)*te),0,Math.sin((n.p.pol||0)*te),0],opl:0,gl:0,gouy:0,tau:t.tau||0,gdd:t.gdd||0,coh:n.id+":"+(t.tag||0),lc:t.lc||1e9,bw:t.bw||0,rep:t.rep||8e7,modes:t.modes||null,mask:null,cut:t.P*1e-12,kind:"opt",thz:null,depth:0}},Ma=(n,t,e)=>{let i=ai(t,n.lam),s=rf(t,n.lam);n.opl+=(i-1)*e,n.gl+=(s-1)*e,n.z-=e*(1-1/i),n.gdd+=xh(t,n.lam)*e},Cn=(n,t,e,i)=>[{x:(n+t)/2,y:e,a:90,h:(t-n)/2,tag:"body"},{x:(n+t)/2,y:i,a:90,h:(t-n)/2,tag:"body"},{x:n,y:(e+i)/2,a:0,h:(i-e)/2,tag:"body"},{x:t,y:(e+i)/2,a:0,h:(i-e)/2,tag:"body"}],fe=(n,t=0)=>()=>[{x:t,y:0,a:0,h:n,tag:"face"}],tn=12.7,Ci=25.4;function S0(n){let t=[];for(let e of n){let i=t.find(s=>{let r=s[0],a=Math.max(de(r.r),de(e.r));return r.r.coh===e.r.coh&&Math.abs(r.r.lam-e.r.lam)<1e-6&&Math.hypot(r.r.dx-e.r.dx,r.r.dy-e.r.dy)<.003&&Math.abs(r.h.s-e.h.s)<a});i?i.push(e):t.push([e])}return t}function w0(n,t){let e=n[0].r.gl/Qe,i=n.map(({r:u})=>{let d=Sh(u.J,Hs(u)),f=t(d),g=Pi(u),_=u.tau*u.tau,p=4*Math.LN2*u.gdd/_;return{t:u.gl/Qe-e,a:yt.sc(f,Math.sqrt(u.P/(g*1.064467))),k:[-2*Math.LN2/(g*g),2*Math.LN2*p/(g*g)],w:g}}),s=Math.min(...i.map(u=>u.t-1.6*u.w)),r=Math.max(...i.map(u=>u.t+1.6*u.w)),a=Math.min(...i.map(u=>u.w)),o=Kt(Math.ceil((r-s)/a*14),48,700),l=(r-s)/o,c=0,h=0;for(let u=0;u<=o;u++){let d=s+u*l,f=0,g=0;for(let p of i){let m=(d-p.t)**2;if(m*-p.k[0]>30)continue;let y=Math.exp(p.k[0]*m),M=Math.cos(p.k[1]*m),v=Math.sin(p.k[1]*m);f+=y*(p.a[0]*M-p.a[1]*v),g+=y*(p.a[0]*v+p.a[1]*M)}let _=f*f+g*g;c+=_*l,h+=_*_*l}return[c,h]}var cf=12,Eh={GaAs:{amp:.0022,f:n=>.55*Math.exp(-n/1.6)+.45*Math.exp(-n/90),note:"Electrons are lifted to the conduction band: they cool in a few ps and recombine much later."},Gold:{amp:6e-4,f:n=>(1-Math.exp(-n/.18))*(.85*Math.exp(-n/1.1)+.15),note:"Hot electrons give their energy to the lattice in about 1 ps."},Graphene:{amp:.0011,f:n=>.75*Math.exp(-n/.15)+.25*Math.exp(-n/1.9),note:"Everything is over in two picoseconds: electrons first, then hot phonons."},Perovskite:{amp:.003,f:n=>.25*Math.exp(-n/.7)+.75*Math.exp(-n/2500),note:"After a short cooling the carriers live for nanoseconds: good for a solar cell."},Nickel:{amp:8e-4,f:n=>(1-Math.exp(-n/.12))*(.55*Math.exp(-n/.9)+.45*Math.exp(-n/120)),note:"The magnetisation breaks down in 200 fs and comes back in a picosecond."},"Tungsten with echo":{amp:7e-4,f:n=>.6*Math.exp(-n/.8)+.3*Math.exp(-n/40)-.13*Math.exp(-(((n-5.8)/.55)**2))-.055*Math.exp(-(((n-11.6)/.6)**2)),note:"The pulse starts a sound wave. It bounces on the other side of the film and comes back: the time gives the thickness."},"Mystery film":{amp:.0017,f:n=>.45*Math.exp(-n/3.1)+.12-.3*Math.cos(2*Math.PI*1.55*n)*Math.exp(-n/3.4),note:"Nobody wrote the name on the box."},Bismuth:{amp:.0014,f:n=>.35*Math.exp(-n/6)+.12-.42*Math.cos(2*Math.PI*2.93*n)*Math.exp(-n/2.6),note:"The pulse makes all the atoms swing together: a coherent phonon at 2.93 THz."}};function T0(n,t,e){let i=Eh[n].f,s=e/2.3548,r=24,a=0,o=0;for(let l=-r;l<=r;l++){let c=l/r*3.2,h=Math.exp(-c*c/2),u=t+c*s;o+=h,u>0&&(a+=h*i(u))}return a/o}var Rh={Permalloy:{Hc:2,Hs:1.6,th:.045},CoFeB:{Hc:6,Hs:2.4,th:.03},"Co/Pt":{Hc:28,Hs:3,th:.09},Nickel:{Hc:11,Hs:6,th:.018},Garnet:{Hc:.5,Hs:9,th:.12}};function hf(n){let t=Rh[n.p.film],e=n.p.H,i=Math.tanh((e-t.Hc)/t.Hs),s=Math.tanh((e+t.Hc)/t.Hs);n.M=Math.max(i,Math.min(s,n.M??0))}var Sa=[{k:"G",label:"Voltage amplifier",opts:[1,10,100,1e3],fmt:n=>"\xD7 "+n},{k:"lp",label:"Low-pass filter",opts:[0,1e5,1e4,1e3,100],fmt:n=>n?n>=1e3?n/1e3+" kHz":n+" Hz":"none"}],uf={k:"R",label:"Feedback resistor",opts:[1e3,1e4,1e5,1e6,1e7],fmt:n=>n>=1e6?n/1e6+" M\u03A9":n/1e3+" k\u03A9"},wa=n=>function(t,e,i,s){i.tag==="det"&&i.front&&(n||!se(t))&&s.detect(e,t,i)},Vo=(n,t,e,i)=>()=>[{x:n,y:0,a:0,h:t,tag:"det"},...Cn(-e,n-.5,-i,i)],A0=687e6,ji=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),df={"Blue dye":n=>.8*(ji(n,664,26)+.45*ji(n,612,28)),"Red dye":n=>.55*(ji(n,505,40)+.3*ji(n,440,40)),Fluorescein:n=>.76*(ji(n,490,20)+.3*ji(n,465,24)),"Gold nanoparticles":n=>.5*ji(n,525,32)+.42/(1+Math.exp((n-530)/24)),"Mystery bottle":n=>.62*.8*(ji(n,664,26)+.45*ji(n,612,28))},E0=n=>{let t=(n/1e3)**2;return 3.42+.08/t+.035/(t*t)};function ff(n,t,e,i){let s=[1,ai("Fused silica",n),E0(n)],r=Math.sqrt(1-e*e),a=s.map(d=>Math.sqrt(1-(r/d)**2)),o=(d,f)=>i==="s"?(s[d]*a[d]-s[f]*a[f])/(s[d]*a[d]+s[f]*a[f]):(s[f]*a[d]-s[d]*a[f])/(s[f]*a[d]+s[d]*a[f]),l=4*Math.PI*s[1]*t*a[1]/n,c=[Math.cos(l),Math.sin(l)],h=o(0,1),u=o(1,2);return yt.div([h+u*c[0],u*c[1]],[1+h*u*c[0],h*u*c[1]])}var pf={k:"ch",label:"Fibre",opts:["Yellow","Blue","Orange"]},xe={hene:{name:"HeNe laser",group:"Light",info:"Red, 632.8 nm, continuous. Its light stays in step with itself over a long distance, so it is the easy choice for interference.",out:118,params:[Pt("P","Power","mW",0,10,.1),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:2,pol:90},segs:()=>Cn(-118,116,-20,20),emit:n=>[ms(n,{out:118,w0:.4,lam:632.8,P:n.p.P*.001,lc:180,modes:[[-1,.2],[0,.55],[1,.25]]})]},diode:{name:"Laser diode",group:"Light",info:"Small, cheap, any colour. Its light keeps in step only over a couple of millimetres.",out:36,params:[Pt("lam","Wavelength","nm",405,1100,1),Pt("P","Power","mW",0,100,.1),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{lam:520,P:5,pol:90},segs:()=>Cn(-34,34,-16,16),emit:n=>[ms(n,{out:36,w0:.6,lam:n.p.lam,P:n.p.P*.001,lc:1.5})]},fs:{name:"Femtosecond laser",group:"Light",info:"Ti:sapphire oscillator: 80 million pulses per second, each one tens of femtoseconds long.",out:142,params:[Pt("P","Average power","mW",0,1e3,5),Pt("tau","Pulse length","fs",20,400,1),Pt("lam","Wavelength","nm",740,880,1),Pt("gdd","Chirp at the exit","fs\xB2",-4e3,4e3,20),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:400,tau:100,lam:800,gdd:0,pol:0},segs:()=>Cn(-140,140,-55,55),emit:n=>[ms(n,{out:142,w0:1,lam:n.p.lam,P:n.p.P*.001,tau:n.p.tau,gdd:n.p.gdd})]},white:{name:"White laser",group:"Light",info:"Supercontinuum source: all the visible colours in one thin beam.",out:62,params:[Pt("P","Power","mW",0,100,1),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:30,pol:0},segs:()=>Cn(-60,60,-28,28),emit:n=>Array.from({length:29},(t,e)=>ms(n,{out:62,w0:.7,lam:415+e*10,P:n.p.P*.001/29,lc:.004,bw:10,tag:e}))},green:{name:"Green laser",group:"Light",info:"Solid-state laser at 532 nm, up to 6 W. It is what pumps titanium-sapphire. One single mode: it stays in step for hundreds of metres.",out:92,params:[Pt("P","Power","mW",0,6e3,10),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:100,pol:0},segs:()=>Cn(-90,90,-30,30),emit:n=>[ms(n,{out:92,w0:.9,lam:532,P:n.p.P*.001,lc:1e6})]},led:{name:"LED",group:"Light",info:"A lamp of one colour, with a lens in front. Its light covers tens of nanometres, so it stays in step only for a few micrometres.",out:24,params:[Pt("lam","Centre","nm",400,950,1),Pt("dl","Width","nm",5,80,1),Pt("P","Power","mW",0,20,.1)],def:{lam:520,dl:30,P:3,pol:90},segs:()=>Cn(-22,22,-18,18),emit:n=>[ms(n,{out:24,w0:1.2,lam:n.p.lam,P:n.p.P*.001,lc:.53*n.p.lam**2/n.p.dl*1e-6,bw:n.p.dl})]},amp:{name:"Amplified fs laser",group:"Light",info:"One thousand pulses per second, each one with millions of times the energy of an oscillator pulse. Do not put anything in its focus that you like.",out:172,params:[Pt("P","Average power","mW",0,6e3,10),Pt("tau","Pulse length","fs",30,400,1),Pt("lam","Wavelength","nm",780,820,1),Pt("gdd","Chirp at the exit","fs\xB2",-4e3,4e3,20),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:1e3,tau:50,lam:800,gdd:0,pol:0},segs:()=>Cn(-170,170,-70,70),emit:n=>[ms(n,{out:172,w0:3,lam:n.p.lam,P:n.p.P*.001,tau:n.p.tau,gdd:n.p.gdd,rep:1e3})]},qsw:{name:"Q-switched laser",group:"Light",info:"Nd:YAG at 1064 nm. It stores energy in the crystal and lets it go in 6 nanoseconds, ten times per second.",out:112,params:[Pt("P","Average power","mW",0,2e3,10),Pt("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:300,pol:0},segs:()=>Cn(-110,110,-36,36),emit:n=>[ms(n,{out:112,w0:2,lam:1064,P:n.p.P*.001,tau:6e6,rep:10})]},mirror:{name:"Mirror",group:"Steer",info:"Silver mirror. The two knobs on the back tilt it by thousandths of a radian.",params:ps,def:{fine:0,tip:0},segs:fe(tn),hit(n,t,e,i){e.front&&i.emit(Gn(n,t,.985))}},bs:{name:"Beam splitter",group:"Steer",info:"A half-transparent mirror: part of the light is reflected, the rest goes through.",params:[Pt("R","Reflected","%",1,99,1),...ps],def:{R:50,fine:0,tip:0},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=t.p.R/100,r=Gn(n,t,s);r.J=Sh(r.J,Math.PI/2),i.emit(r),i.emit(Pn(Zt(n),1-s))}},dich:{name:"Dichroic mirror",group:"Steer",info:"Reflects the short wavelengths and lets the long ones through.",params:[Pt("cut","Edge","nm",400,1e3,5),...ps],def:{cut:600,fine:0,tip:0},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=1/(1+Math.exp(-(n.lam-t.p.cut)/4));i.emit(Gn(n,t,1-s)),i.emit(Pn(Zt(n),s))}},ito:{name:"ITO glass",group:"Steer",info:"Glass with a transparent metal layer: THz is reflected, visible and near-infrared light goes through. It puts a THz beam and a probe beam on the same line.",params:ps,def:{fine:0,tip:0},segs:fe(Ci),hit(n,t,e,i){se(n)?i.emit(Gn(n,t,.9)):i.emit(Pn(Zt(n),.85))}},retro:{name:"Delay stage",group:"Steer",info:"Two mirrors at 90\xB0 on a motorised slide. The beam comes back parallel, and moving the slide makes its path longer. 1 mm of travel is 6.67 ps.",params:[Pt("pos","Position","mm",0,100,.001,{stage:1})],def:{pos:50},move:1,segs:n=>[{x:-n.p.pos,y:0,a:0,h:25,tag:"face"}],hit(n,t,e,i){if(!e.front)return;let s=Zt(n),r=2*e.s;s.x-=e.ux*r,s.y-=e.uy*r,s.dx*=-1,s.dy*=-1,s.v*=-1,s.vs*=-1;let a=0;s.opl+=a,s.P*=.97,i.jump(n,s),i.emit(s)}},piezo:{name:"Mirror on a stage",group:"Steer",info:"A mirror that slides along its own normal: millimetres with the motor, nanometres with the piezo.",params:[Pt("pos","Motor","mm",-10,10,.001,{stage:1}),Pt("pz","Piezo","\xB5m",-50,50,.005,{stage:1}),...ps],def:{pos:0,pz:0,fine:0,tip:0},move:1,segs:n=>[{x:-(n.p.pos+n.p.pz*.001),y:0,a:0,h:tn,tag:"face"}],hit(n,t,e,i){e.front&&i.emit(Gn(n,t,.985))}},chirped:{name:"Chirped mirror",group:"Steer",info:"Its layers send back the red later than the blue... and so cancel the stretching that glass gives to a short pulse.",params:[Pt("gdd","Chirp per bounce","fs\xB2",-1e3,0,10),...ps],def:{gdd:-100,fine:0,tip:0},segs:fe(tn),hit(n,t,e,i){if(e.front&&!se(n)){let s=Gn(n,t,.995);s.gdd+=t.p.gdd,i.emit(s)}}},concave:{name:"Curved mirror",group:"Steer",info:"A mirror that focuses (positive) or spreads (negative). Unlike a lens it adds no glass, so it leaves short pulses short.",params:[Pt("f","Focal length","mm",-500,1e3,5),...ps],def:{f:200,fine:0,tip:0},segs:fe(tn),hit(n,t,e,i){if(!e.front)return;let s=Gn(n,t,.985),r=-s.dy,a=s.dx;ba(s,e.s*(e.ux*r+e.uy*a),Math.abs(t.p.f)<1?1e9:t.p.f),i.emit(s)}},fibin:{name:"Fibre input",group:"Steer",info:"The bare end of an optical fibre, on a slide. The light must arrive in a spot of a few micrometres, straight and centred. What enters comes out of the output with the same colour.",params:[{k:"type",label:"Core",opts:["Single mode","Multimode"]},pf,Pt("pos","Slide","mm",-3,3,.002,{stage:1})],def:{type:"Single mode",ch:"Yellow",pos:0},move:1,segs:n=>[{x:-n.p.pos,y:0,a:0,h:3,tag:"face"}],hit(n,t,e,i){if(t.info={eta:0},!e.front||se(n))return;let s=.0026*n.lam/633,r=-(n.dx*e.ux+n.dy*e.uy),a={z:0,zR:Math.PI*s*s/ln(n.lam),lam:n.lam},o;if(t.p.type==="Multimode"){let g=xa(n)>0?ln(n.lam)/Math.PI/xa(n):1;o=Ji(.025,e.s,n.v,de(n))*Math.min(1,(.22/Math.hypot(g,r,n.vs))**2)}else{let g=_r(n,e.s,r,a,0,0),_=_r(n,n.v,n.vs,a,0,0);o=(g[0]**2+g[1]**2)*(_[0]**2+_[1]**2)}o*=.92,t.info={eta:o};let l=i.els.find(g=>g.type==="fibout"&&g.p.ch===t.p.ch);if(!l)return;let c=Zt(n),h=l.a*te,u=2e3;c.x=l.x+Math.cos(h)*14,c.y=l.y+Math.sin(h)*14,c.dx=Math.cos(h),c.dy=Math.sin(h),c.v=c.vs=0,c.P*=o,c.cut*=Math.max(.001,o),n.tau&&(c.gdd+=xh("Fused silica",n.lam)*u),c.opl+=1.457*u,c.gl+=1.467*u;let d=l.p.f,f=t.p.type==="Multimode"?.12*d/3:ln(n.lam)*d/(Math.PI*s);c.z=0,c.zR=Math.PI*f*f/ln(n.lam)*(t.p.type==="Multimode"?.12:1),i.emit(c)}},fibout:{name:"Fibre output",group:"Steer",info:"The other end of the fibre, with a small lens that makes the light parallel again.",params:[pf,Pt("f","Lens","mm",4,30,1)],def:{ch:"Yellow",f:11},segs:()=>Cn(-13,12,-9,9),hit(){}},lens:{name:"Lens",group:"Shape",info:"Positive focal length focuses, negative spreads.",params:[Pt("f","Focal length","mm",-300,500,5)],def:{f:100},segs:fe(Ci),hit(n,t,e,i){if(se(n))return;let s=Zt(n),r=Math.abs(t.p.f)<1?1e9:t.p.f;s.P*=Ji(Ci,e.s,n.v,de(n)),ba(s,Ah(n,e),r),i.emit(s)}},oap:{name:"Parabolic mirror",group:"Shape",info:"Off-axis parabola: it turns the beam and focuses it at the same time. For THz light, which glass would stop.",params:[Pt("f","Focal length","mm",25,300,5),...ps],def:{f:100,fine:0,tip:0},segs:fe(Ci),hit(n,t,e,i){if(!e.front)return;let s=Math.abs(e.cos),r=Gn(n,t,.98*Ji(Ci*1,e.s*s,n.v,de(n))),a=-r.dy,o=r.dx;ba(r,e.s*(e.ux*a+e.uy*o),t.p.f),i.emit(r)}},iris:{name:"Iris",group:"Shape",info:"A hole you can open and close. Two of them mark the line where the beam must go.",params:[Pt("d","Opening","mm",.2,20,.1)],def:{d:5},segs:fe(Ci),hit(n,t,e,i){i.emit(Pn(Zt(n),Ji(t.p.d/2,e.s,n.v,de(n))))}},knife:{name:"Knife edge",group:"Shape",info:"A razor blade on a slide. Cut the beam little by little and you measure how wide it is.",params:[Pt("pos","Blade position","mm",-5,5,.005,{stage:1})],def:{pos:-5},segs:fe(tn),hit(n,t,e,i){let s=de(n);i.emit(Pn(Zt(n),.5*(1-Ta((t.p.pos-e.s)*Math.SQRT2/s))))}},prism:{name:"Prism",group:"Shape",info:"SF11 glass, equilateral. Each colour is bent by its own angle.",params:[],def:{},segs:()=>mf(18).map((n,t)=>({...n,tag:"p"+t})),hit(n,t,e,i){se(n)||P0(n,t,e,i)}},grating:{name:"Grating",group:"Shape",info:"Thousands of parallel grooves. Each colour leaves at its own angle.",params:[Pt("g","Grooves","/mm",150,1800,50)],def:{g:600},segs:fe(tn),hit(n,t,e,i){if(!e.front||se(n))return;let s=n.dx*e.ux+n.dy*e.uy,r=ln(n.lam)*t.p.g,a=Gn(n,{a:t.a,p:{}},.12);i.emit(a);for(let[o,l]of[[-1,.6],[1,.12]]){let c=s+o*r;if(Math.abs(c)>=.999)continue;let h=Math.sqrt(1-c*c),u=Zt(n);u.dx=e.ux*c+e.nx*h,u.dy=e.uy*c+e.ny*h,u.P*=l,u.coh+="g"+o,i.emit(u)}}},objective:{name:"Microscope objective",group:"Shape",info:"A strong lens with a very short focal length: 20\xD7 is 9 mm, 40\xD7 is 4.5 mm. The way to a spot of one or two micrometres.",params:[{k:"m",label:"Magnification",opts:[4,10,20,40],fmt:n=>n+"\xD7"}],def:{m:10},segs:fe(6),hit(n,t,e,i){if(se(n))return;let s=Zt(n),r=180/t.p.m;s.P*=.85*Ji([6,5,4,3][[4,10,20,40].indexOf(t.p.m)],e.s,n.v,de(n)),n.tau&&(s.gdd+=1200),ba(s,Ah(n,e),r),i.emit(s)}},singlet:{name:"Simple glass lens",group:"Shape",info:"One piece of real glass. Blue is focused before red, and short pulses become a little longer. Compare it with the ideal lens.",params:[Pt("f","Focal length (at 588 nm)","mm",20,500,5),{k:"g",label:"Glass",opts:gh},Pt("d","Thickness","mm",1,12,.5)],def:{f:100,g:"BK7",d:5},segs:fe(Ci),hit(n,t,e,i){if(se(n))return;let s=Zt(n),r=t.p.f*(ai(t.p.g,588)-1)/(ai(t.p.g,n.lam)-1);s.P*=.92*Ji(Ci,e.s,n.v,de(n)),Ma(s,t.p.g,t.p.d),ba(s,Ah(n,e),r),i.emit(s)}},slits:{name:"Slits",group:"Shape",info:"Narrow openings cut in a metal foil. Behind them light spreads and makes bands. Look with the camera far away.",params:[{k:"n",label:"Slits",opts:[1,2,3,6]},Pt("a","Width of each","\xB5m",10,200,1),Pt("d","Distance between them","\xB5m",40,600,1)],def:{n:2,a:40,d:200},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Zt(n),r=de(n),a=t.p.a*.001,o=t.p.d*.001,l=Math.SQRT2/r,c=0;for(let u=0;u<t.p.n;u++){let d=(u-(t.p.n-1)/2)*o-e.s;c+=.5*(Ta((d+a/2)*l)-Ta((d-a/2)*l))}let h=.075;c*=.5*(Ta((h-n.v)*l)+Ta((h+n.v)*l)),s.P*=Math.max(0,c),s.cut*=Math.max(.001,c),s.mask={n:t.p.n,a,d:Math.max(o,a),h,B:0,D:1},i.emit(s)}},nd:{name:"Grey filter",group:"Filter",info:"Takes away light. OD 1 lets through 1/10, OD 2 lets through 1/100.",params:[Pt("od","Optical density","",0,12,.1)],def:{od:1},segs:fe(tn),hit(n,t,e,i){se(n)||i.emit(Pn(Zt(n),10**-t.p.od))}},band:{name:"Colour filter",group:"Filter",info:"Lets through a band of wavelengths and stops the rest.",params:[Pt("c","Centre","nm",380,1100,5),Pt("bw","Width","nm",2,200,2)],def:{c:400,bw:40},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Math.abs(n.lam-t.p.c)/(t.p.bw/2);i.emit(Pn(Zt(n),Math.max(1e-7,.92/(1+s**12))))}},pol:{name:"Polariser",group:"Filter",info:"Lets through one direction of vibration of the light.",params:[Pt("t","Axis (0 = horizontal)","\xB0",-180,180,.5)],def:{t:0},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=(e.front?-1:1)*t.p.t*te,r=Math.cos(s),a=Math.sin(s),o=.003,l=Zt(n),c=vh(n.J,[[[r*r+o*a*a,0],[r*a*(1-o),0]],[[r*a*(1-o),0],[a*a+o*r*r,0]]]),h=Mh(c);h<1e-9||(l.J=c.map(u=>u/h),l.P*=h*h*.92,i.emit(l))}},hwp:{name:"Half-wave plate",group:"Filter",info:"Turns the polarisation by twice the angle of the plate.",params:[Pt("t","Axis","\xB0",-180,180,.5)],def:{t:0},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Zt(n);s.J=ya(n.J,(e.front?-1:1)*t.p.t*te,Math.PI),i.emit(s)}},qwp:{name:"Quarter-wave plate",group:"Filter",info:"At 45\xB0 it turns linear polarisation into circular, and back.",params:[Pt("t","Axis","\xB0",-180,180,.5)],def:{t:45},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Zt(n);s.J=ya(n.J,(e.front?-1:1)*t.p.t*te,Math.PI/2),i.emit(s)}},pbs:{name:"Polarising cube",group:"Filter",info:"Horizontal polarisation goes through, vertical is reflected.",params:[],def:{},segs:fe(tn*1.4),hit(n,t,e,i){if(se(n))return;let s=n.J[0]**2+n.J[1]**2,r=n.J[2]**2+n.J[3]**2,a=.001,o=Gn(n,{a:t.a,p:{}}),l=Zt(n),c=(h,u,d)=>{let f=[h.J[0]*u,h.J[1]*u,h.J[2]*d,h.J[3]*d],g=Mh(f);g<1e-9||(h.J=f.map(_=>_/g),h.P*=g*g,i.emit(h))};c(l,Math.sqrt(1-a),Math.sqrt(a)),c(o,Math.sqrt(a),Math.sqrt(1-a))}},chopper:{name:"Chopper",group:"Filter",info:"A spinning wheel that cuts the beam on and off. It gives the lock-in its rhythm.",params:[Pt("f","Frequency","Hz",20,4e3,1)],def:{f:1370},segs:fe(Ci),hit(n,t,e,i){i.closed(t)||i.emit(Zt(n))}},block:{name:"Beam dump",group:"Filter",info:"A black hole for light. Every beam should end in one.",params:[],def:{},segs:()=>Cn(-14,14,-17,17),hit(){}},card:{name:"White card",group:"Filter",info:"A piece of paper to see where the light goes.",params:[],def:{},segs:fe(60),hit(){}},edge:{name:"Edge filter",group:"Filter",info:"Lets through everything above a wavelength, or everything below it.",params:[{k:"m",label:"Lets through",opts:["Longer waves","Shorter waves"]},Pt("c","Edge","nm",380,1100,5)],def:{m:"Longer waves",c:550},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=(n.lam-t.p.c)/1.5*(t.p.m==="Longer waves"?1:-1);i.emit(Pn(Zt(n),Math.max(1e-6,.95/(1+Math.exp(-s)))))}},notch:{name:"Notch filter",group:"Filter",info:"Takes away one narrow line and leaves the rest. It removes the laser and keeps what the sample has emitted.",params:[Pt("c","Centre","nm",380,1100,1),Pt("bw","Width","nm",4,60,1)],def:{c:532,bw:18},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Math.abs(n.lam-t.p.c)/(t.p.bw/2);i.emit(Pn(Zt(n),Math.max(1e-6,.95*(1-1/(1+s**12)))))}},mono:{name:"Monochromator",group:"Filter",info:"A grating and a slit in a box: white light goes in, one colour comes out. Turn the wavelength and record a spectrum with a photodiode.",params:[Pt("c","Wavelength","nm",380,1e3,1),Pt("bw","Bandwidth","nm",1,40,1)],def:{c:550,bw:10},segs:()=>[{x:0,y:0,a:0,h:5,tag:"face"},{x:0,y:16,a:0,h:11,tag:"body"},{x:0,y:-16,a:0,h:11,tag:"body"}],hit(n,t,e,i){if(se(n))return;let s=Math.hypot(t.p.bw,n.bw||0),r=.5*t.p.bw/s*Math.exp(-2.77*((n.lam-t.p.c)/s)**2);i.emit(Pn(Zt(n),r))}},etalon:{name:"Fabry-Perot cavity",group:"Filter",info:"Two very good mirrors face to face. Light goes through only when a whole number of half waves fits between them. A piezo changes the distance.",params:[Pt("d","Distance","mm",1,100,1),Pt("R","Mirrors reflect","%",50,99.5,.1),Pt("pz","Piezo","\xB5m",0,3,.001,{stage:1})],def:{d:50,R:98.5,pz:0},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=t.p.R/100,r=4*s/(1-s)**2,a=t.p.d+t.p.pz*.001,o=2*Math.PI/ln(n.lam),l=n.tau||!n.modes&&n.lc<5*a?null:n.modes||[[0,1]],c=.96*(l?l.reduce((h,[u,d])=>h+d/(1+r*Math.sin((o+2*Math.PI*u*A0/(Qe*1e15))*a)**2),0):(1-s)/(1+s));i.emit(Pn(Zt(n),c)),i.emit(Gn(n,{a:t.a,p:{}},.98*(1-c)))}},faraday:{name:"Faraday rotator",group:"Filter",info:"A special crystal inside a magnet turns the polarisation. Going back, the light is turned again in the same sense, and not brought back: this is what makes it special.",params:[Pt("t","Rotation","\xB0",-90,90,.5)],def:{t:45},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Zt(n);s.J=bh(s.J,(e.front?-1:1)*t.p.t*te),i.emit(s)}},pockels:{name:"Pockels cell",group:"Filter",info:"A crystal that becomes a wave plate when you give it kilovolts, in a few nanoseconds. Between two polarisers it is the fastest door for light.",params:[Pt("V","Voltage","kV",0,8,.05),Pt("t","Axis","\xB0",-90,90,1)],def:{V:0,t:45},segs:fe(6),hit(n,t,e,i){if(se(n))return;let s=Zt(n);s.J=ya(n.J,(e.front?-1:1)*t.p.t*te,Math.PI*t.p.V/6.4*800/n.lam*1),i.emit(s)}},glass:{name:"Glass block",group:"Matter",info:"Light is slower in glass, and red is faster than blue: a short pulse comes out longer.",params:[{k:"g",label:"Glass",opts:gh},Pt("d","Thickness","mm",0,100,1)],def:{g:"BK7",d:20},segs:fe(tn),hit(n,t,e,i){if(se(n))return;let s=Zt(n);Ma(s,t.p.g,t.p.d),i.emit(s)}},bbo:{name:"BBO crystal",group:"Matter",info:"Two red photons become one blue photon. It only works where the light is very intense: in the focus of a short pulse.",params:[Pt("cut","Cut for","nm",740,1100,1),Pt("t","Rotation","\xB0",-90,90,1)],def:{cut:800,t:0},segs:fe(8),defer:1,join(n,t,e){for(let c of n)(!c.r.tau||se(c.r))&&(se(c.r)||e.emit(Zt(c.r)));let i=S0(n.filter(c=>c.r.tau&&c.r.lam>700)),s=t.p.t*te,r=Math.cos(s),a=Math.sin(s),o=c=>Math.exp(-(((c-t.p.cut)/14)**2)),l=[];for(let c of i){let h=c[0].r,u=Math.min(...c.map(m=>de(m.r))),[d,f]=w0(c,m=>yt.add(yt.sc([m[0],m[1]],r),yt.sc([m[2],m[3]],a))),g=d>1e-15?cf*f/d/(u*u)*o(h.lam)*.001*8e7/h.rep:0,_=.6*Math.tanh(Math.sqrt(g/.6))**2,p=d*_;l.push(p);for(let m of c){let y=Zt(m.r);y.P*=1-_*Math.min(1,d/c.reduce((M,v)=>M+v.r.P,0)),e.emit(y)}if(p>1e-14){let m=Zt(h);m.lam/=2,m.P=p,m.tau=h.tau/Math.SQRT2,m.gdd=h.gdd/2,m.J=[-a,0,r,0],m.coh=h.coh+"2",m.opl*=1,e.emit(m)}}for(let c=0;c<i.length;c++)for(let h=c+1;h<i.length;h++){let u=i[c][0],d=i[h][0];if(u.r.coh!==d.r.coh)continue;let f=de(u.r),g=de(d.r),_=(u.h.s-d.h.s)**2+(u.r.v-d.r.v)**2,p=Pi(u.r),m=Pi(d.r),y=p*p+m*m,M=(u.r.gl-d.r.gl)/Qe,v=Math.exp(-2*_/(f*f+g*g))*Math.exp(-4*Math.LN2*M*M/y)*.94/Math.sqrt(y),S=I=>(I[0]*r+I[2]*a)**2+(I[1]*r+I[3]*a)**2,b=4*cf*.001*u.r.P*d.r.P*S(u.r.J)*S(d.r.J)*v*2/(f*f+g*g)*o(u.r.lam)*8e7/u.r.rep;if(b<1e-14)continue;let x=Zt(u.r);x.dx+=d.r.dx,x.dy+=d.r.dy;let w=Math.hypot(x.dx,x.dy);x.dx/=w,x.dy/=w,x.lam/=2,x.P=Math.min(b,.4*Math.min(u.r.P,d.r.P)),x.tau/=Math.SQRT2,x.J=[-a,0,r,0],x.coh=u.r.coh+"x",e.emit(x),l.push(x.P)}t.info={shg:l.reduce((c,h)=>c+h,0)}}},film:{name:"Thin film",group:"Matter",info:"The sample of a pump-probe experiment. The strong pulse (pump) changes it, the weak one (probe) sees the change.",params:[{k:"film",label:"Material",opts:Object.keys(Eh)}],def:{film:"GaAs"},segs:fe(8),defer:1,join(n,t,e){let i=n.filter(a=>a.r.tau&&!se(a.r)),s=a=>2*a.r.P/a.r.rep/(Math.PI*de(a.r)**2)*1e8;if(t.info=null,i.some(a=>s(a)>6e4)){t.info={burn:1};for(let a of i)e.emit(Pn(Zt(a.r),.05));return}let r=i.length>1?i.reduce((a,o)=>s(a)>s(o)?a:o):null;for(let a of n){if(se(a.r))continue;let o=0;if(r&&a!==r){let l=de(r.r)**2,c=de(a.r)**2,h=(r.h.s-a.h.s)**2+(r.r.v-a.r.v)**2,u=s(r)*l/(l+c)*Math.exp(-2*h/(l+c)),d=(a.r.gl-r.r.gl)/Qe/1e3,f=Math.hypot(Pi(r.r),Pi(a.r))/1e3;o=Eh[t.p.film].amp*u/100/(1+u/900)*T0(t.p.film,d,f),t.info={dt:d,F:s(r),over:l/(l+c)*Math.exp(-2*h/(l+c)),k:o}}e.emit(Pn(Zt(a.r),.35*(1+o))),e.emit(Gn(a.r,R0(t,a.h),.3*(1-o)))}}},magnet:{name:"Magnetic film",group:"Matter",info:"A magnetic film between the poles of an electromagnet. Reflection turns the polarisation a little (Kerr effect), in one sense or the other.",params:[{k:"film",label:"Material",opts:Object.keys(Rh)},Pt("H","Magnetic field","mT",-60,60,.1,{stage:1})],def:{film:"Permalloy",H:0},change:hf,segs:fe(tn),hit(n,t,e,i){if(!e.front||se(n))return;t.M==null&&hf(t);let s=Gn(n,t,.6);s.J=bh(s.J,Rh[t.p.film].th*te*t.M),i.emit(s)}},emitter:{name:"THz emitter",group:"Matter",info:"ZnTe crystal. A femtosecond pulse makes it radiate a single wave of THz light. A black plastic behind it stops the laser.",params:[],def:{},segs:fe(8),hit(n,t,e,i){if(!n.tau||se(n)||n.lam<700)return;let s=Zt(n);s.P=Math.min(2e-4*n.P,11e-5*n.P*n.P*Math.min(20,8e7/n.rep)/Math.max(1,Pi(n)/120)),s.lam=3e5,s.zR=Math.PI*Math.max(.5,de(n))**2/ln(3e5),s.z=0,s.kind="thz",s.thz=[],s.tau=200,s.gdd=0,s.coh=n.coh+"T",i.emit(s)}},wafer:{name:"THz sample",group:"Matter",info:"A plate you put in the THz beam. It delays the pulse, absorbs part of it, and makes echoes between its faces.",params:[{k:"m",label:"Material",opts:Object.keys(va)},Pt("d","Thickness","mm",0,5,.05)],def:{m:"Silicon",d:.5},segs:fe(Ci),hit(n,t,e,i){if(!se(n))return;let s=Zt(n);t.p.d>0&&s.thz.push(["slab",t.p.m,t.p.d]),i.emit(s)}},eo:{name:"THz detector crystal",group:"Matter",info:"ZnTe again, used backwards: where the THz field passes, it turns a little the polarisation of the probe pulse.",params:[],def:{},segs:fe(8),defer:1,join(n,t,e){let i=n.find(s=>se(s.r));t.info=null;for(let s of n){if(se(s.r))continue;let r=Zt(s.r);if(i&&s.r.tau){let a=(s.r.gl-i.r.gl)/Qe/1e3,o=de(i.r),l=(i.h.s-s.h.s)**2+(i.r.v-s.r.v)**2,c=i.r.thz.slice();e.env.humid&&c.push(["air",Math.round(i.r.airL)]);let u=.02*(Math.sqrt(i.r.P/1e-5)/Math.max(o,.4)*Math.exp(-l/(o*o))*of(c,a));r.J=ya(r.J,Math.PI/4,u),t.info={dt:a,G:u}}e.emit(r)}}},cuvette:{name:"Bottle of solution",group:"Matter",info:"One centimetre of coloured liquid between glass walls. It absorbs its own colours; some dyes give light back.",params:[{k:"dye",label:"Inside",opts:Object.keys(df)},Pt("c","Concentration","\xB5M",0,50,.1)],def:{dye:"Blue dye",c:10},segs:fe(8),hit(n,t,e,i){if(se(n))return;let s=t.p.dye==="Mystery bottle",r=df[t.p.dye](n.lam)*(s?1:t.p.c/10),a=10**-r,o=Zt(n);if(Ma(o,"Fused silica",2),i.emit(Pn(o,.92*a)),t.p.dye==="Fluorescein"&&n.lam<512&&n.P*(1-a)>1e-9)for(let[l,c]of[[0,.004],[1,.02],[-1,.02]]){let h=Zt(n);h.lam=520,h.bw=34,h.lc=.004,h.tau=0,h.P=n.P*(1-a)*c,h.coh+="F"+l+n.lam,h.modes=null,l&&(h.dx=e.ux*l,h.dy=e.uy*l),h.z=0,h.zR=900,i.emit(h)}}},oxide:{name:"Oxide on silicon",group:"Matter",info:"A silicon chip with a thin transparent layer. The light reflected by the two faces interferes: the colour tells the thickness.",params:[{k:"s",label:"Sample",opts:["Known thickness","Mystery chip"]},Pt("d","Thickness","nm",0,1500,1)],def:{s:"Known thickness",d:0},segs:fe(tn),hit(n,t,e,i){if(!e.front||se(n))return;let s=t.p.s==="Mystery chip"?412:t.p.d,r=Gn(n,{a:t.a,p:{}}),a=Math.abs(e.cos),o=ff(n.lam,s,a,"p"),l=ff(n.lam,s,a,"s"),c=yt.mul([r.J[0],r.J[1]],o),h=yt.mul([r.J[2],r.J[3]],l),u=Math.hypot(...c,...h);u<1e-6||(r.J=[...c,...h].map(d=>d/u),r.P*=u*u,i.emit(r))}},tisa:{name:"Titanium-sapphire crystal",group:"Matter",info:"The amplifier of the fs world. A green laser fills it with energy; a red pulse that goes through takes that energy away and comes out stronger.",params:[],def:{},segs:fe(8),defer:1,join(n,t,e){let i=e.mem[t.id]||={A:0,left:0,w:1,in:0,out:0};for(let s of n)!se(s.r)&&s.r.lam>440&&s.r.lam<610&&(i.A+=s.r.P*.88,i.left+=s.r.P*.88*.42,i.w=de(s.r),i.s=s.h.s,e.emit(Pn(Zt(s.r),1-.88)));for(let s of n){if(se(s.r)||s.r.lam>440&&s.r.lam<610)continue;let r=Zt(s.r),a=Math.exp(-(((s.r.lam-800)/60)**2)),o=Math.exp(-2*(s.h.s-(i.s||0))**2/(i.w**2+de(s.r)**2))*Math.min(1,(i.w/Math.max(de(s.r),.001))**2),l=.32*i.A*o*a*Math.min(1,(1/i.w)**2),c=i.left>0?i.left/(i.A*.42):0,h=s.r.P*(Math.exp(l*c)-1),u=i.left>0?i.left*(1-Math.exp(-h/i.left)):0;i.left-=u,i.in||(i.in=s.r.P),r.P+=u,i.out=r.P,e.emit(r)}t.info={pump:i.A,gain:i.in?i.out/i.in:0}}},wlg:{name:"Sapphire plate",group:"Matter",info:"In the focus of an amplified pulse sapphire does something incredible: it turns red light into white light, still in a pulse shorter than a picosecond.",params:[],def:{},segs:fe(6),hit(n,t,e,i){if(se(n))return;t.info=null;let s=n.tau?n.P/n.rep*1e6:0,r=de(n),a=n.tau?.94*s*1e-6/(Pi(n)*1e-15)*2/(Math.PI*r*r*.01):0;if(t.info={E:s,I:a,state:s>4&&a>1e13?"burn":a>15e11&&s>.3?"white":"none"},t.info.state==="burn"){i.emit(Pn(Zt(n),.05));return}let o=Zt(n);if(Ma(o,"Sapphire",3),t.info.state==="white"){for(let l=0;l<31;l++){let c=Zt(n);c.lam=440+l*10,c.P=n.P*6e-4*Math.exp((c.lam-740)/260),c.lc=.004,c.bw=10,c.tau=50,c.gdd=200,c.coh+="w"+l,Ma(c,"Sapphire",1.5),c.zR=Math.PI*xa(n)**2/ln(c.lam),i.emit(c)}o.P*=.85}i.emit(o)}},opa:{name:"Parametric crystal",group:"Matter",info:"A BBO cut to break photons: one blue photon (400 nm) becomes two of other colours. If white light arrives with it, the colour you choose is amplified thousands of times.",params:[Pt("lam","Colour to amplify","nm",460,740,1)],def:{lam:600},segs:fe(8),defer:1,join(n,t,e){let i=n.filter(o=>o.r.tau&&o.r.lam>380&&o.r.lam<420).sort((o,l)=>l.r.P-o.r.P)[0],s=n.filter(o=>o!==i&&!se(o.r));if(t.info=i?{dt:null,out:0}:null,!i){for(let o of s)e.emit(Zt(o.r));return}let r=null;for(let o of s){if(!o.r.tau||o.r.lam<430||o.r.lam>780){e.emit(Zt(o.r));continue}let l=(o.r.gl-i.r.gl)/Qe,c=(o.h.s-i.h.s)**2+(o.r.v-i.r.v)**2,h=Math.exp(-2*c/(de(o.r)**2+de(i.r)**2))*Math.exp(-((l/110)**2))*Math.exp(-(((o.r.lam-t.p.lam)/9)**2));(!r||Math.abs(o.r.lam-t.p.lam)<Math.abs(r.lam-t.p.lam))&&(r={lam:o.r.lam,dt:l});let u=.94*i.r.P/i.r.rep/(i.r.tau*1e-15)*2/(Math.PI*de(i.r)**2*.01),d=Math.exp(Math.min(11,2.2*Math.sqrt(u/1e9))*h)-1,f=.11*i.r.P*h,g=f>0?f*(1-Math.exp(-o.r.P*d/f)):0,_=Zt(o.r);if(_.P+=g,t.info.out+=g,e.emit(_),g>1e-9){let p=1/(1/i.r.lam-1/o.r.lam);if(p<2600){let m=Zt(o.r);m.lam=p,m.P=g*o.r.lam/p,m.coh+="i",m.lc=.004,m.zR=Math.PI*xa(o.r)**2/ln(p),e.emit(m)}}}r&&(t.info.dt=r.dt);let a=Zt(i.r);a.P=Math.max(0,a.P-1.5*t.info.out),e.emit(a)}},fast:{name:"Fast photodiode",group:"Detect",info:"Tiny, with a 50 \u03A9 load: it answers in a fifth of a nanosecond. With it the oscilloscope sees the single pulses of a laser.",params:Sa.slice(0,1),def:{G:1,m:"Silicon",R:50,lp:0},det:2.5,volt:1,band:9e8,segs:Vo(12,2.5,12,10),hit:wa()},apd:{name:"Avalanche photodiode",group:"Detect",info:"Each electron made by the light starts an avalanche of a hundred others. More signal than a photodiode, and a bit of extra noise.",params:[Pt("M","Avalanche gain","\xD7",1,200,1),uf,...Sa],def:{M:80,R:1e5,m:"Silicon",G:1,lp:0},det:2.5,volt:1,segs:Vo(14,2.5,14,15),hit:wa()},pmt:{name:"Photomultiplier",group:"Detect",info:"A vacuum tube: one photon frees one electron, and ten metal plates make a million of it. It sees almost nothing in the infrared, and daylight kills it.",params:[Pt("kv","High voltage","V",400,1e3,10),uf,...Sa],def:{kv:800,R:1e4,G:1,lp:0},det:10,volt:1,segs:Vo(30,10,34,18),hit:wa()},pyro:{name:"Pyroelectric detector",group:"Detect",info:"A crystal that gives a voltage when its temperature changes. It sees every wavelength, THz too, but only light that goes on and off slowly.",params:[Sa[0]],def:{G:1,R:1,lp:0},det:4,volt:1,band:12,segs:Vo(14,4,14,14),hit:wa(1)},spechr:{name:"High-resolution spectrometer",group:"Detect",info:"One metre long, folded in a box. It separates lines that are 0.05 nm apart. Use \u201CZoom on the peak\u201D.",params:[],def:{},det:5,res:.04,segs:()=>[{x:70,y:0,a:0,h:5,tag:"det"},...Cn(-70,69.5,-45,45)],hit:wa()},pd:{name:"Photodiode",group:"Detect",info:"Light in, voltage out. A big resistor gives more signal but makes it slower.",params:[{k:"R",label:"Feedback resistor",opts:[1e3,1e4,1e5,1e6,1e7],fmt:n=>n>=1e6?n/1e6+" M\u03A9":n/1e3+" k\u03A9"},{k:"m",label:"Material",opts:["Silicon","InGaAs"]},...Sa],def:{R:1e5,m:"Silicon",G:1,lp:0},det:5,volt:1,segs:()=>[{x:14,y:0,a:0,h:5,tag:"det"},...Cn(-14,13.5,-15,15)],hit(n,t,e,i){e.tag==="det"&&e.front&&!se(n)&&i.detect(t,n,e)}},meter:{name:"Power meter",group:"Detect",info:"A black disc that heats up. Slow, but it tells you the watts for any colour.",params:[],def:{},det:9,segs:()=>[{x:9,y:0,a:0,h:9,tag:"det"},...Cn(-9,8.5,-20,20)],hit(n,t,e,i){e.tag==="det"&&e.front&&i.detect(t,n,e)}},cam:{name:"Beam camera",group:"Detect",info:"Shows the spot of the beam, and the fringes if two beams meet on it.",params:[Pt("exp","Zoom","\xD7",1,20,.5),{k:"mode",label:"Mode",opts:["Picture","One photon at a time"]}],def:{exp:1,mode:"Picture"},det:6,segs:()=>[{x:20,y:0,a:0,h:6,tag:"det"},...Cn(-20,19.5,-16,16)],hit(n,t,e,i){e.tag==="det"&&e.front&&!se(n)&&i.detect(t,n,e)}},spec:{name:"Spectrometer",group:"Detect",info:"Shows which wavelengths are in the light, from 350 to 1100 nm. It separates lines that are 1 nm apart.",params:[],def:{},det:5,res:.9,segs:()=>[{x:40,y:0,a:0,h:5,tag:"det"},...Cn(-40,39.5,-32,32)],hit(n,t,e,i){e.tag==="det"&&e.front&&!se(n)&&i.detect(t,n,e)}}};function R0(n){return{a:n.a,p:{}}}function Ta(n){let t=1/(1+.5*Math.abs(n)),e=t*Math.exp(-n*n-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))));return n>=0?1-e:e-1}function mf(n){return[0,120,240].map(t=>({x:n/2*Math.cos(t*te),y:n/2*Math.sin(t*te),a:t,h:n*Math.sqrt(3)/2}))}function P0(n,t,e,i){let s=ai("SF11",n.lam),r=mf(18).map(c=>{let h=(t.a+c.a)*te,u=Math.cos(t.a*te),d=Math.sin(t.a*te);return{x:t.x+c.x*u-c.y*d,y:t.y+c.x*d+c.y*u,nx:Math.cos(h),ny:Math.sin(h),h:c.h}}),a=(c,h,u,d)=>{let f=-(c[0]*h+c[1]*u),g=1-d*d*(1-f*f);if(g<0)return null;let _=d*f-Math.sqrt(g);return[d*c[0]+_*h,d*c[1]+_*u]};if(!e.front)return;let o=a([n.dx,n.dy],e.nx,e.ny,1/s);if(!o)return;let l=Zt(n);l.dx=o[0],l.dy=o[1],l.P*=.98;for(let c=0;c<4;c++){let h=null,u=1e9;for(let g of r){let _=l.dx*g.nx+l.dy*g.ny;if(_<=1e-9)continue;let p=((g.x-l.x)*g.nx+(g.y-l.y)*g.ny)/_;p>1e-6&&p<u&&(u=p,h=g)}if(!h)return;i.inside(l,u,s);let d=a([l.dx,l.dy],-h.nx,-h.ny,s);if(d){l.dx=d[0],l.dy=d[1],i.emit(l);return}let f=l.dx*h.nx+l.dy*h.ny;l.dx-=2*f*h.nx,l.dy-=2*f*h.ny}}var gf=["Light","Steer","Shape","Filter","Matter","Detect"],yn=n=>!!n&&!!xe[n.type]?.volt,gs=n=>!!n&&!!xe[n.type]?.res;var Ue={w:1500,h:900},Wo=1e-6;function C0(n){let t=[];for(let e of n){let i=Math.cos(e.a*te),s=Math.sin(e.a*te),r=e.jit||0;for(let a of xe[e.type].segs(e)){let o=(e.a+a.a)*te,l=a.x+r,c=Math.cos(o),h=Math.sin(o);t.push({el:e,tag:a.tag,x:e.x+l*i-a.y*s,y:e.y+l*s+a.y*i,nx:c,ny:h,ux:-h,uy:c,h:a.h})}}return t}function Xo(n,t={},e=null){let i=C0(n),s=[],r=new Map,a=new Map,o=[],l=[],c=[],h=null,u={env:t,els:n,mem:{},closed:f=>!!e&&e.has(f.id),emit:f=>{f.P>f.cut&&f.P>1e-19&&f.depth<60&&o.push(f)},detect:(f,g,_)=>{r.has(f.id)||r.set(f.id,[]),r.get(f.id).push({r:{...g},s:_.s,v:g.v,sl:g.dx*_.ux+g.dy*_.uy,sv:g.vs})},jump:(f,g)=>s.push({r0:{...f},x2:g.x,y2:g.y,L:Math.hypot(f.x-g.x,f.y-g.y),n:1}),inside:(f,g,_)=>{s.push({r0:{...f},x2:f.x+f.dx*g,y2:f.y+f.dy*g,L:g,n:_});let p=f.opl;_a(f,g),f.opl=p+g*_,f.gl=p+g*_}};for(let f of n)if(xe[f.type].emit&&!f.off)for(let g of xe[f.type].emit(f))o.push(g);let d=0;for(;d++<5e3;){if(!o.length){let S=null;for(let[b,x]of a){let w=Math.min(...x.hits.map(I=>I.r.gl));(!S||w<S.m)&&(S={id:b,w:x,m:w})}if(!S)break;a.delete(S.id),xe[S.w.el.type].join(S.w.hits.map(b=>({r:{...b.r,depth:b.r.depth+1},h:b.h})),S.w.el,u);continue}let f=o.pop(),g=1/0,_=null;for(let S of i){let b=f.dx*S.nx+f.dy*S.ny;if(Math.abs(b)<1e-7)continue;let x=((S.x-f.x)*S.nx+(S.y-f.y)*S.ny)/b;if(x<.001||x>g)continue;let w=(f.x+f.dx*x-S.x)*S.ux+(f.y+f.dy*x-S.y)*S.uy;Math.abs(w)>S.h||(g=x,_={q:S,s:w,c:b})}let p=!1;if(!_){let S=f.dx>Wo?(Ue.w/2-f.x)/f.dx:f.dx<-Wo?(-Ue.w/2-f.x)/f.dx:1e9,b=f.dy>Wo?(Ue.h/2-f.y)/f.dy:f.dy<-Wo?(-Ue.h/2-f.y)/f.dy:1e9;g=Math.max(0,Math.min(S,b)),p=!0}let m={...f};if(_a(f,g),f.mask&&(f.mask={...f.mask,B:f.mask.B+g*f.mask.D}),f.kind==="thz"&&(f.airL=(f.airL||0)+g),s.push({r0:m,x2:f.x,y2:f.y,L:g,n:1,edge:p}),p){f.P>.001&&f.kind!=="thz"&&c.push(f);continue}f.depth++;let y=_.q,M={s:_.s,cos:_.c,front:_.c<0,tag:y.tag,nx:y.nx,ny:y.ny,ux:y.ux,uy:y.uy};if(l.push({x:f.x,y:f.y,v:f.v,P:f.P,lam:f.lam,w:de(f),el:y.el,tag:y.tag,nx:y.nx,ny:y.ny,front:M.front}),y.tag==="body")continue;let v=xe[y.el.type];v.defer?(a.has(y.el.id)||a.set(y.el.id,{el:y.el,hits:[]}),a.get(y.el.id).hits.push({r:{...f},h:M})):v.hit(f,y.el,M,u)}return{beams:s,dets:r,spots:l,lost:c}}var I0=1602e-22,L0=138e-25*295;function D0(n,t){let e=n==="InGaAs"?[[850,.1],[900,.3],[1e3,.65],[1100,.75],[1700,1]]:[[350,.1],[400,.18],[450,.25],[500,.31],[600,.42],[700,.5],[800,.57],[900,.62],[980,.6],[1050,.3],[1100,.05],[1150,0]];if(t<e[0][0])return t<e[0][0]-60?0:e[0][1]*.3;for(let i=1;i<e.length;i++)if(t<=e[i][0])return e[i-1][1]+(e[i][1]-e[i-1][1])*(t-e[i-1][0])/(e[i][0]-e[i-1][0]);return 0}function Ph(n,t,e=()=>1){let i=0,s=n.length,r=n.map(a=>Ji(t,a.s,a.v,de(a.r)));for(let a=0;a<s;a++)i+=n[a].r.P*r[a]*e(n[a].r.lam);for(let a=0;a<s;a++)for(let o=a+1;o<s;o++){let l=n[a],c=n[o],h=_h(l.r,c.r);if(yt.abs(h)<1e-6)continue;let u=yt.mul(_r(l.r,l.s,l.sl,c.r,c.s,c.sl),_r(l.r,l.v,l.sv,c.r,c.v,c.sv)),d=Hs(l.r)-Hs(c.r),f=yt.mul(yt.mul(yt.mul(h,u),yh(l.r.J,c.r.J)),[Math.cos(d),Math.sin(d)]);i+=2*Math.sqrt(l.r.P*c.r.P*r[a]*r[o])*f[0]*e(l.r.lam)}return Math.max(0,i)}function yf(n,t,e,i){let s=new Float32Array(e*i),r=2*t/e,a=n.slice().sort((u,d)=>d.r.P-u.r.P).slice(0,5).map(u=>{let d=de(u.r),f=xr(u.r),g=2*Math.PI/ln(u.r.lam);return{...u,w:d,R:f,k:g,A:Math.sqrt(2*u.r.P/Math.PI)/d,ph:Hs(u.r)}}),o=[];for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let f=yt.mul(_h(a[u].r,a[d].r),yh(a[u].r.J,a[d].r.J));yt.abs(f)>1e-4&&o.push([u,d,f])}if(a[0]?.r.mask){let u=a[0],d=u.r.mask,f=Math.max(.001,Math.abs(d.B)),g=ln(u.r.lam),_=Math.PI/(g*f),p=new Float64Array(e),m=Math.hypot(d.h,g*f/(Math.PI*d.h)*1.1);for(let M=0;M<e;M++){let v=0;for(let S=0;S<5;S++){let b=(M+(S+.5)/5-e/2)*r-u.s,x=_*d.a*b,w=_*d.d*b,I=Math.abs(x)<1e-6?1:(Math.sin(x)/x)**2,P=Math.sin(w),L=Math.abs(P)<1e-6?1:(Math.sin(d.n*w)/(d.n*P))**2;v+=I*L/5}p[M]=v}let y=u.r.P*d.n*d.a/(g*f)*Math.SQRT2/(Math.sqrt(Math.PI)*m);for(let M=0;M<i;M++){let v=(i/2-M-.5)*r-u.v,S=y*Math.exp(-2*v*v/(m*m));for(let b=0;b<e;b++)s[M*e+b]=S*p[b]}return s}let l=a.length,c=new Float64Array(l),h=new Float64Array(l);for(let u=0;u<i;u++)for(let d=0;d<e;d++){let f=(d+.5-e/2)*r,g=(i/2-u-.5)*r,_=0;for(let p=0;p<l;p++){let m=a[p],y=f-m.s,M=g-m.v,v=y*y+M*M;c[p]=m.A*Math.exp(-v/(m.w*m.w)),h[p]=m.ph+m.k*(v/(2*m.R)+m.sl*y+m.sv*M),_+=c[p]*c[p]}for(let[p,m,y]of o){let M=h[p]-h[m];_+=2*c[p]*c[m]*(y[0]*Math.cos(M)-y[1]*Math.sin(M))}s[u*e+d]=_}return s}function vf(n,t,e,i,s=.9){let r=new Float64Array(i),a=new Map;for(let o of n){let l=o.r.coh;a.has(l)||a.set(l,[]),a.get(l).push(o)}for(let o of a.values()){let l=o[0].r,c=2*Math.PI*Qe/ln(l.lam);for(let h=0;h<i;h++){let u=t+(e-t)*(h+.5)/i;if(!l.tau||l.bw===10){let p=l.bw?Math.hypot(l.bw*(l.bw===10?.9:.6),s):s,m=Math.exp(-(((u-l.lam)/p)**2));if(m>1e-9)for(let y of o)r[h]+=y.r.P*m/p;continue}if(l.tau>1e5){let p=Math.exp(-(((u-l.lam)/s)**2));for(let m of o)r[h]+=m.r.P*p/s;continue}let d=2*Math.PI*Qe/ln(u)-c,f=Math.exp(-(d*d)*l.tau*l.tau/(4*Math.LN2));if(f<1e-9)continue;let g=0,_=0;for(let p of o){let m=Hs(p.r)+d*(p.r.gl-l.gl)/Qe+p.r.gdd/2*d*d,y=Math.sqrt(p.r.P*f);g+=y*Math.cos(m),_+=y*Math.sin(m)}r[h]+=(g*g+_*_)*l.tau/40}}return r}var N0=n=>n>850||n<300?0:n<420?.06+.02*(n-300)/120:.08*Math.exp(-(((n-420)/190)**2)),Ch=n=>n.type==="apd"?n.p.M:n.type==="pmt"?1e6*(n.p.kv/1e3)**7:1,Ih=(n,t)=>{let e=n.p.G||1;return n.type==="pyro"?2e3*e:(n.type==="pmt"?N0(t):D0(n.p.m||"Silicon",t))*Ch(n)*n.p.R*e},Ws=n=>{let t=xe[n.type].band||Math.min(1/(2*Math.PI*n.p.R*5e-12),2e7);return n.p.lp?1/Math.hypot(1/t,1/n.p.lp):t};function Vs(n,t,e,i,s=t){let r=n.p.G||1,a=1/(1+(e/Ws(n))**2),o=1+300/Math.max(e,.05),l=1e-13*(1+4e3/Math.max(e,.05));if(n.type==="pyro")return(9e-14*o+l*s*s/(r*r))*a*r*r;let c=n.p.R,h=Ch(n),u=n.type==="apd"?.03*h+.97*(2-1/h):n.type==="pmt"?1.3:1,d=n.type==="pmt"?2e-16:n.type==="apd"?2e-12:1e-11,f=Math.abs(t)/(c*r*h)+d+(i.lights?4e-7*(n.type==="pmt"?.15:1):0);return((4*L0*c+2*I0*f*h*h*u*c*c)*a+12e-9**2*o)*r*r+l*s*s*a}var xs=(n,t)=>!t.lights||n.type==="pyro"?0:4e-7*(n.type==="pmt"?.15:1)*Ch(n)*n.p.R*(n.p.G||1);function Aa(n,t){let e=n.filter(a=>a.type==="chopper").slice(0,2),i=[];for(let a=0;a<1<<e.length;a++){let o=new Set(e.filter((l,c)=>!(a>>c&1)).map(l=>l.id));i.push({m:a,T:Xo(n,t,o)})}let s=i[i.length-1].T,r={};for(let a of n){let o=xe[a.type];if(!o.det)continue;let l=o.volt?c=>Ih(a,c):()=>1;r[a.id]={el:a,v:i.map(c=>{let h=c.T.dets.get(a.id)||[];return h.length?Ph(h,o.det,l):0}),hits:s.dets.get(a.id)||[]}}return{open:s,det:r,choppers:e,states:i}}var bf=n=>Kt(n,-10,10),Xs=(n,t,e)=>{let i=n.det[t];if(!i)return 0;let s=i.v.reduce((r,a)=>r+a,0)/i.v.length;return yn(i.el)?bf(s+(e?xs(i.el,e):0)):s};function xf(n,t,e,i){let s=n.det[t],r=n.choppers.findIndex(d=>d.id===e);if(!s||r<0)return{X:0,V:0};let a=0,o=0,l=s.v.length/2,c=xs(s.el,i);s.v.forEach((d,f)=>{let g=bf(d+c);f>>r&1?a+=g/l:o+=g/l});let h=n.choppers[r].p.f,u=1/Math.sqrt(1+(h/Ws(s.el))**2);return{X:(a-o)*Math.SQRT2/Math.PI*u,V:(a+o)/2,f:h}}function qo(n,t,e){let i=n.det[t.a],s=xf(n,t.a,t.ref,e);if(!i||!yn(i.el)||!s.f)return null;let r=t.b&&yn(n.det[t.b]?.el)?n.det[t.b]:null,a=r?xf(n,t.b,t.ref,e):{X:0,V:0},o=Vs(i.el,s.V,s.f,e,s.V-a.V)+(r?Vs(r.el,a.V,s.f,e,0):0);return{X:s.X-a.X,s:Math.sqrt(o/(4*t.tau)),pick:Math.abs(_f(i,e,s.f,t.tau)-(r?_f(r,e,s.f,t.tau):0)),f:s.f,V:s.V}}function _f(n,t,e,i){let s=0,r=a=>1/(1+(2*Math.PI*i*a)**2);for(let[a,o]of[[50,2e-4],[100,.35*xs(n.el,t)],[150,7e-5],[200,.1*xs(n.el,t)]])s+=o/Math.SQRT2*r(e-a);return s}var at=(n,t,e,i,s=0,r={},a=t)=>({type:n,id:t,x:e,y:i,a:s,p:r,label:a}),vn=(n,t,e)=>Math.abs(n-t)<=e,Yo=(n,t,e)=>{let i=[t[0]-n[0],t[1]-n[1]],s=[e[0]-t[0],e[1]-t[1]],r=Math.hypot(...i),a=Math.hypot(...s);return Math.atan2(s[1]/a-i[1]/r,s[0]/a-i[0]/r)*180/Math.PI},U0=n=>[at("fs","laser",-560,-350,0,{P:600,tau:100},"fs laser"),at("bs","BS",-350,-350,135,{R:95},"95% pump"),at("retro","delay",-337.5,-37.5,-90,{pos:50},"Delay"),at("mirror","M1",-325,-200,45),at("chopper","chop",-250,-200,0,{f:1370},"Chopper"),at("lens","L1",-150,-200,0,{f:100},"f = 100"),at("emitter","emitter",-50,-200,0,{},"Emitter"),at("oap","P1",0,-200,135,{f:50}),at("wafer","sample",0,-112.5,90,n,"Pellet"),at("oap","P2",0,-25,-45,{f:150}),at("ito","ITO",75,-25,135,{},"ITO"),at("mirror","M2",275,-350,135),at("mirror","M3",275,-250,225),at("mirror","M4",75,-250,45),at("lens","L2",75,-100,90,{f:150},"f = 150"),at("eo","crystal",75,50,90,{},"Detector"),at("qwp","QWP",75,125,90,{t:45},"\u03BB/4"),at("pbs","PBS",75,200,-45,{},"Cube"),at("pd","A",75,325,270,{R:1e3},"A"),at("pd","B",225,200,180,{R:1e3},"B")],Mf=[0,0],Ea=[-450,250],Lh=[300,-500/3],$o=[-300,-160],Dh=[300,160],Nh=[-150,350],Uh=[105,-245],Sf=[{id:"isolator",g:"beams",name:"A one-way street for light",time:"4 min",intro:"Light reflected back into a laser disturbs it, and can even destroy it. An isolator lets light go out and does not let it come back. It works because of a crystal in a magnet, the Faraday rotator. Here the mirror at the end sends everything back.",els:[at("hene","laser",-450,0,0,{pol:0,P:2},"HeNe"),at("bs","BS",-225,0,45,{R:50},"50:50"),at("pol","P1",-100,0,0,{t:0},"Polariser 1"),at("faraday","FR",0,0,0,{t:0},"Faraday"),at("pol","P2",100,0,0,{t:0},"Polariser 2"),at("mirror","M",225,0,180,{},"Mirror"),at("meter","back",-225,200,270,{},"Comes back")],inst:{open:["meter"],meter:{d:"back"}},steps:[{t:"The magnet is off (rotation 0\xB0). Read how much light comes back.",ok:n=>n.time>4},{t:"Set the rotation of <b>Faraday</b> to 45\xB0. Now polariser 2 stops half of the light: turn it to 45\xB0 too.",ok:n=>vn(n.p("FR","t"),45,1)&&vn(n.p("P2","t"),45,1)},{t:"Look at the meter: less than 1% of the light comes back, although it goes out as before.",hint:"Going back, the Faraday turns the light by another 45\xB0 in the same sense: 90\xB0 in all. Polariser 1 stops it.",ok:n=>n.P("back")<12e-6&&n.hits("back").length>0},{t:"Try the wrong sign: polariser 2 at \u221245\xB0. Now light cannot even go out.",ok:n=>vn(n.p("P2","t"),-45,1)},{t:"Put it back at 45\xB0, and use a <b>Half-wave plate</b> at 22.5\xB0 in place of the Faraday. It turns by 45\xB0 too, but coming back it undoes what it did.",ok:n=>!n.has("faraday")&&n.has("hwp")&&n.P("back")>1e-4}],see:"A wave plate, a lens, a mirror: light can always go back the way it came. Only a magnet breaks this rule, because the magnetic field does not care where the light is going.",course:null},{id:"fibre",g:"beams",name:"Put light into a fibre",time:"6 min",tag:"A game of patience",intro:"The core of a single-mode fibre is 5 \xB5m wide, one tenth of a hair. The light must arrive there centred, straight and with the right size. Two mirrors, four knobs, and a lot of patience: every optics student has lost an afternoon on this.",els:[at("hene","laser",-500,100,0,{P:2},"HeNe"),at("mirror","M1",-175,100,135,{fine:3.1,tip:-2.4}),at("mirror","M2",-175,275,-45,{fine:.9,tip:-1.2}),at("objective","obj",0,275,0,{m:20},"20\xD7"),at("fibin","in",9,275,180,{type:"Multimode",pos:.12},"Fibre in"),at("fibout","out",175,100,0,{},"Fibre out"),at("meter","meter",375,100,180,{},"Power")],inst:{open:["meter"],meter:{d:"meter"}},steps:[{t:"Start easy: the fibre is <b>multimode</b>, with a wide core. Turn the knobs of M1 and M2 until at least 60% of the light goes in.",hint:"Always the same dance: turn one knob to the maximum, then the other. Horizontal and vertical are independent. The panel of the fibre input shows the percentage.",ok:n=>n.el("in").info?.eta>.6},{t:"Now the real one: change the core of the fibre input to <b>Single mode</b>.",ok:n=>n.p("in","type")==="Single mode"},{t:"Get 10%. Knobs of M2 first, they move the spot; use small steps.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.1},{t:"Move the <b>Slide</b> of the fibre until the tip is exactly in the focus, and touch the knobs again. Get more than 65%.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.65},{t:"Open the menu \u22EF and choose <b>Bump into the table</b>. You know what to do.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.5&&n.flag.bump}],see:"What enters is not decided by the core like a hole, but by how similar the spot is to the wave that the fibre can carry: position, angle and width. With a 40\xD7 objective the spot would be smaller, and not necessarily better.",course:null},{id:"slits",g:"waves",name:"Two slits, one photon at a time",time:"5 min",tag:"The most beautiful experiment",intro:"Behind two slits light makes bands, because two waves add and cancel. So far, waves. But then you take away almost all the light, until the photons arrive one by one, each alone in the lab. And the bands come back.",els:[at("hene","laser",-600,0,0,{P:2},"HeNe"),at("nd","ND",-400,0,0,{od:0},"Grey filter"),at("slits","slits",-300,0,0,{n:2,a:40,d:200},"Two slits"),at("cam","cam",500,0,180,{},"Camera")],inst:{open:["cam"],cam:{d:"cam"}},steps:[{t:"Look at the camera. The bands are 2.5 mm apart: wavelength \xD7 distance \xF7 distance between the slits.",ok:n=>n.time>5},{t:"Put the slits at 400 \xB5m from each other. The bands become twice as narrow.",ok:n=>vn(n.p("slits","d"),400,5)},{t:"Go back to 200 \xB5m, then try <b>1</b> slit, and then <b>6</b>. More slits make the bright lines thinner: this is how a grating is born.",ok:n=>n.p("slits","n")===6},{t:"Two slits again. Set the grey filter to <b>OD 11</b> and the camera to <b>One photon at a time</b>. The first ones seem to fall anywhere.",ok:n=>n.p("slits","n")===2&&n.p("ND","od")>=10.5&&n.p("cam","mode")!=="Picture"&&n.photons>20},{t:"Wait until 5000 photons have arrived.",ok:n=>n.p("slits","n")===2&&n.photons>5e3&&n.p("ND","od")>=10.5}],see:"Each photon is found in one point, and yet each one \u201Cknows\u201D about both slits: with one slit closed it would fall also where now it never falls. The wave is not made by many photons together. It is the probability of each one.",course:"Semiconductor Photonics, chapter 3"},{id:"coherence",g:"waves",name:"A lamp that interferes",time:"4 min",intro:"The same interferometer as before, but with an LED. Its light stays in step for only a few micrometres, so there are fringes only when the two arms are equal within that distance. This is a disadvantage that became an instrument: it is how the eye doctor sees the layers of your retina.",els:[at("led","laser",-400,0,0,{lam:520,dl:30,P:1.5},"LED"),at("bs","BS",0,0,45,{},"50:50"),at("mirror","M1",200,0,180),at("piezo","M2",0,-200,90,{},"M2 piezo"),at("pd","PD",0,200,270,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"M2",k:"pz",a:-8,b:8,n:1600,src:"dc",d:"PD",fast:1}},steps:[{t:"Start the scan. A small packet of fringes, and nothing on the two sides.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done},{t:"Press <b>Spectrum</b>. The computer turns the fringes into the colours of the LED: you have built a Fourier spectrometer.",ok:n=>n.flag.fft},{t:"Point at the peak and read it, in 1/\xB5m. One fringe is half a wavelength, so the wavelength is 2 divided by that number. How much is it?",ask:{unit:"nm",ok:n=>vn(n,520,14),no:"Not yet. For example 4.00 per \xB5m would be 2/4.00 = 0.500 \xB5m = 500 nm."}},{t:"Make the LED three times narrower: width <b>10 nm</b>. Scan again: the packet is three times longer.",ok:n=>vn(n.p("laser","dl"),10,1)&&n.scan&&n.scan.done&&n.scan.src.dl<=11}],see:"Coherence length and width of the spectrum are the same thing seen from two sides: \u03BB\xB2/\u0394\u03BB. For 30 nm it is 9 \xB5m of path, for a HeNe it is tens of centimetres.",course:null},{id:"fabry",g:"waves",name:"The hidden notes of a laser",time:"5 min",intro:"A HeNe looks like one pure colour, but it plays three notes at the same time, so near that no spectrometer separates them. A Fabry-Perot cavity can: it lets light through only when a whole number of half waves fits between its mirrors.",els:[at("hene","laser",-425,0,0,{P:2},"HeNe"),at("etalon","FP",-50,0,0,{d:50,R:98.5},"Fabry-Perot"),at("pd","PD",225,0,180,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"FP",k:"pz",a:0,b:.7,n:1500,src:"dc",d:"PD",fast:1}},steps:[{t:"Start the scan: the piezo moves one mirror by 0.7 \xB5m. You see a group of three peaks, and then the same group again.",ok:n=>n.scan&&n.scan.el==="FP"&&n.scan.done},{t:"The group repeats every half wavelength (0.316 \xB5m), which for a cavity of 50 mm means 2998 MHz. Press on a peak, move to the next one, read \u0394, and compute the distance between two neighbours in MHz.",hint:"\u0394 \xF7 0.3164 \xD7 2998.",ask:{unit:"MHz",ok:n=>vn(n,687,45),no:"Not yet. Measure between two peaks of the same group: \u0394 is about 0.07 \xB5m."}},{t:"Those are the modes of the laser: c/2L with L the length of its tube. From 687 MHz, how long is the tube?",hint:"L = c/(2 \xD7 687 MHz) = 3\xB710\u2078 / 1.374\xB710\u2079 m.",ask:{unit:"cm",ok:n=>vn(n,21.8,1),no:"Not yet: L = c / (2 \xD7 687 MHz), in centimetres."}},{t:"Use worse mirrors: reflection <b>90%</b>. Scan again. The peaks melt into one.",ok:n=>vn(n.p("FP","R"),90,1.5)&&n.scan&&n.scan.done&&n.scan.src.R<92}],see:"Better mirrors, thinner peaks: the number of bounces is what counts, and it is called finesse. Two such mirrors with a medium that amplifies in between are a laser.",course:"Semiconductor Photonics, chapter 8"},{id:"noise",g:"detect",name:"Listen to the noise",time:"4 min",intro:"The spectrum analyser shows how much noise there is at each frequency. It is the map you need before choosing where to put your signal.",els:[at("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),at("nd","ND",-175,0,0,{od:4},"OD 4"),at("chopper","chop",-50,0,0,{f:130},"Chopper"),at("pd","PD",150,0,180,{R:1e6},"PD")],env:{lights:!0},inst:{open:["sa","lock"],sa:{a:"PD"},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Find the lamps: a line at 100 Hz, and its multiples. Then find the chopper, at 130 Hz.",ok:n=>n.time>8},{t:"The chopper is too near to the lamps. Move it above 1000 Hz, where nobody disturbs it. Watch S/N on the lock-in.",ok:n=>n.p("chop","f")>1e3&&n.p("chop","f")%50>4},{t:"Switch off the <b>lights</b> of the room. The lines disappear, and the floor goes down too: also the steady light of the lamps made noise.",ok:n=>!n.env.lights},{t:"Now the floor is the thermal noise of the resistor. Put <b>10 M\u03A9</b>: the noise grows by \u221A10, the signal by 10.",hint:"But look on the right: the photodiode has become slow, and the curve falls.",ok:n=>n.p("PD","R")===1e7},{t:"How many nV/\u221AHz does a 1 M\u03A9 resistor give at room temperature?",hint:"The root of 4kTR. One k\u03A9 gives 4 nV/\u221AHz, and it goes with the square root.",ask:{unit:"nV/\u221AHz",ok:n=>vn(n,127,9),no:"Not yet: 4 nV/\u221AHz \xD7 \u221A1000."}}],see:"On the left the 1/f noise, in the middle the lines of the mains, on the right the end of the bandwidth. The good place is a quiet valley: a few kHz, far from every multiple of 50 Hz.",course:"Photonics and Radiometry, chapter 6. Electronics from zero, chapter 10"},{id:"faint",g:"detect",name:"The faintest light",time:"4 min",intro:"Five picowatts: ten million photons per second, a star seen by naked eye. A photodiode must add its own amplifier, which makes noise. A photomultiplier multiplies the electrons before the noise can arrive.",els:[at("diode","laser",-450,0,0,{lam:500,P:1},"Diode 500"),at("nd","ND",-300,0,0,{od:8},"OD 8"),at("chopper","chop",-175,0,0,{f:370},"Chopper"),at("bs","BS",-25,0,45,{},"50:50"),at("pmt","PMT",225,0,180,{kv:800,R:1e4},"PMT"),at("pd","PD",-25,-200,90,{R:1e7},"Photodiode")],inst:{open:["lock","scope"],scope:{a:"PMT",b:"PD",tdiv:.001,va:.001,vb:.001},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Read S/N on the lock-in with the photodiode as input.",ok:n=>n.time>5},{t:"Change <b>Input A</b> to the PMT. Same light, much better S/N.",ok:n=>n.inst.lock.a==="PMT"},{t:"Raise the high voltage to 1000 V. The signal grows five times, but S/N stays the same: now the noise is that of the photons themselves.",ok:n=>n.p("PMT","kv")>=990},{t:"Do the thing you must never do: switch on the <b>lights</b> with the PMT open.",ok:n=>n.env.lights},{t:"Lights off. Change the colour of the laser to <b>900 nm</b>: now the PMT is blind, and the photodiode wins.",ok:n=>!n.env.lights&&n.p("laser","lam")>=880}],see:"Lots of light: photodiode. Very little light, visible: photomultiplier. In between, or in the near infrared: avalanche photodiode. Try it: it is on the shelf.",course:"Photonics and Radiometry, chapters 8 and 10"},{id:"speed",g:"pulses",name:"Measure the speed of light",time:"4 min",intro:"Galileo tried with two lanterns on two hills. You have a pulse of 100 femtoseconds, a photodiode that answers in a fifth of a nanosecond, and a table: it is enough.",els:[at("fs","laser",-550,0,0,{P:4,tau:100},"fs laser"),at("bs","BS",-300,0,45,{},"50:50"),at("fast","near",-112,0,180,{},"Near"),at("mirror","M1",-300,-350,45),at("mirror","M2",600,-350,135),at("mirror","M3",600,300,225),at("fast","far",0,300,0,{},"Far")],inst:{open:["scope"],scope:{a:"near",b:"far",tdiv:2e-9,va:.5,vb:.5}},steps:[{t:"The yellow pulse goes straight to the near photodiode, the blue one makes the long tour. The laser gives one every 12.5 ns.",ok:n=>n.time>5},{t:"On the scope press on the yellow peak and move to the first blue one. How long is the delay?",ask:{unit:"ns",ok:n=>vn(n,7.67,.35),no:"Not yet. Press on the first yellow peak, then move to the blue peak that follows, and read \u0394t."}},{t:"The long way is <b>2.300 m</b> longer. So the speed of light is\u2026",ask:{unit:"\xD7 10\u2078 m/s",ok:n=>vn(n,3,.15),no:"Not yet: 2.300 m divided by the delay in seconds."}},{t:"Move the mirrors M2 and M3 to the left by 150 mm. The path becomes 300 mm shorter: how much earlier does the pulse arrive?",hint:"Light travels 30 cm in one nanosecond. It is the most useful number of an ultrafast lab.",ok:n=>vn(n.el("M2").x,450,8)&&vn(n.el("M3").x,450,8)}],see:"One nanosecond is 30 cm, one picosecond 0.3 mm, one femtosecond 0.3 \xB5m. So a slide that moves by micrometres is a clock with femtosecond precision.",course:null},{id:"amplify",g:"pulses",name:"Amplify a pulse",time:"5 min",intro:"Titanium-sapphire is a pink crystal. A green laser fills it with energy, and the red pulse that crosses it takes the energy away. One crossing is not enough, so the beam is sent through three times: a multipass amplifier, like those inside the big lasers.",els:[at("fs","laser",Ea[0],Ea[1],Math.atan2(-Ea[1],-Ea[0])*57.29578,{P:5,tau:100},"fs laser"),at("green","pump",-560,0,0,{P:0},"Green pump"),at("tisa","TiSa",0,0,0,{},"Ti:sapphire"),at("block","dump",200,0,180,{},"Dump"),at("mirror","M1",...Lh,Yo(Ea,Lh,$o)),at("mirror","M2",...$o,Yo(Lh,$o,Mf)),at("mirror","M3",...Dh,Yo($o,Dh,Nh)),at("mirror","M4",...Nh,Yo(Dh,Nh,Mf)),at("meter","meter",...Uh,Math.atan2(-Uh[1],-Uh[0])*57.29578,{},"Amplified")],inst:{open:["meter","scan"],meter:{d:"meter"},scan:{el:"pump",k:"P",a:0,b:6e3,n:60,src:"dc",d:"meter"}},steps:[{t:"Follow the red beam: it crosses the crystal three times, always from another side. With the pump off, about 5 mW arrive.",ok:n=>n.time>6},{t:"Give power to the <b>green pump</b>: 5 W. Look at the meter.",ok:n=>n.p("pump","P")>=4900&&n.P("meter")>.05},{t:"Scan the pump from 0 to 6 W. The curve bends upwards: the gain is an exponential.",ok:n=>n.scan&&n.scan.el==="pump"&&n.scan.done},{t:"Now put a strong seed: <b>500 mW</b> from the fs laser. You take out much more energy, but it is multiplied by a much smaller number.",ok:n=>n.p("laser","P")>=480&&n.p("pump","P")>=4900},{t:"Move the mirror M4 a little (its knobs) and see how the third crossing is lost: the red and the green must overlap in the crystal.",ok:n=>Math.abs(n.p("M4","fine"))>3||Math.abs(n.p("M4","tip"))>3}],see:"Small seed: the gain is large and the crystal remains full. Large seed: it empties the crystal, and the gain saturates. A real amplifier does the first at the beginning and the second at the end. The pulse is stretched before and compressed after, or it would destroy the crystal: that trick was worth a Nobel prize.",course:"Semiconductor Photonics, chapter 8"},{id:"opa",g:"pulses",name:"Any colour you want",time:"8 min",tag:"For experts",intro:"Lasers have the colour that nature gave them. This machine takes a red pulse and gives you the colour you ask for. One part becomes white light in a sapphire plate, the other becomes blue in a BBO, and in the last crystal the blue gives its energy to the colour you choose. But only if the two pulses arrive together.",els:[at("amp","laser",-575,-200,0,{P:600,tau:50},"Amplified fs"),at("bs","BS",-375,-200,135,{R:5},"5%"),at("nd","ND",-375,-150,90,{od:3},"Grey filter"),at("lens","LA",-375,-100,90,{f:100},"f = 100"),at("wlg","WL",-375,0,90,{},"Sapphire"),at("lens","LB",-375,100,90,{f:100},"f = 100 "),at("piezo","MW",-375,200,-45,{pos:0},"M stage"),at("bbo","BBO",-250,-200,0,{},"BBO"),at("dich","D1",-125,-200,135,{cut:600},"Dichroic 1"),at("block","dump",50,-200,180,{},"Dump"),at("glass","G",-125,-50,90,{g:"Fused silica",d:2},"Glass"),at("dich","D2",-125,200,-45,{cut:425},"Dichroic 2"),at("block","dump2",-125,325,270,{},"Dump"),at("opa","OPA",0,200,0,{lam:600},"OPA"),at("edge","F1",100,200,0,{m:"Longer waves",c:430},"> 430"),at("edge","F2",175,200,0,{m:"Shorter waves",c:765},"< 765"),at("bs","BS2",262.5,200,45,{},"50:50"),at("meter","meter",262.5,25,90,{},"Power"),at("spec","spec",425,200,180,{},"Spectrum")],inst:{open:["spec","scan"],spec:{d:"spec"},scan:{el:"MW",k:"pos",a:-.3,b:.3,n:240,src:"dc",d:"meter"},meter:{d:"meter"}},steps:[{t:"Make white light: open the <b>grey filter</b> slowly, until the spectrum lights up. Not too much, or the sapphire burns.",hint:"Between OD 1.5 and OD 1.",ok:n=>n.el("WL").info?.state==="white"},{t:"The blue is ready. Now find when the two pulses arrive together: scan the <b>M stage</b> from \u22120.3 to 0.3 mm and record the power.",ok:n=>n.scan&&n.scan.el==="MW"&&n.scan.done},{t:"Put the stage at the position of the peak. A strong yellow beam appears.",hint:"Point at the peak in the recorder, read the position, and write it in the panel of M stage.",ok:n=>n.el("OPA").info?.out>.005},{t:"Now play: turn the <b>OPA</b> crystal to 680 nm. The beam becomes red.",ok:n=>n.el("OPA").info?.out>.002&&n.p("OPA","lam")>=665},{t:"Ask for green, <b>520 nm</b>. Almost nothing comes. Move the M stage by one or two hundredths of a millimetre and the green appears.",hint:"In the glass red runs faster than green, so each colour arrives at its own time. The panel of the OPA tells you who is late.",ok:n=>n.el("OPA").info?.out>.004&&n.p("OPA","lam")<=535}],see:"One photon at 400 nm breaks into two: 600 and 1200 nm, for example. The sum of their energies is always the same. This is an optical parametric amplifier, and every ultrafast lab has one.",course:null},{id:"bottle",g:"matter",name:"How much dye is in the bottle?",time:"4 min",intro:"White light goes through a coloured liquid and some colours do not come out. From how much is missing you know how much dye there is, without opening the bottle. This is the most common measurement in all the laboratories of the world.",els:[at("white","laser",-400,0,0,{},"White"),at("cuvette","bottle",-100,0,0,{dye:"Blue dye",c:0},"Bottle"),at("spec","spec",175,0,180,{},"Spectrometer")],inst:{open:["spec"],spec:{d:"spec",l0:400,l1:720}},steps:[{t:"The bottle contains only water (concentration 0). Press <b>Set reference</b>, then <b>Absorbance</b>.",ok:n=>n.flag.ref&&n.inst.spec.mode==="abs"},{t:"Put 10 \xB5M of blue dye. Point at the peak: at which wavelength is it?",ask:{unit:"nm",ok:n=>vn(n,664,6)}},{t:"Now the unknown: choose <b>Mystery bottle</b>. Same dye, unknown concentration. How many \xB5M?",hint:"The absorbance is proportional to the concentration. At 10 \xB5M the peak was about 0.77.",ask:{unit:"\xB5M",ok:n=>vn(n,6.2,.3),no:"Not yet: peak of the mystery \xF7 peak at 10 \xB5M \xD7 10."}},{t:"Try the <b>gold nanoparticles</b>: red, although gold is yellow. Then <b>Fluorescein</b> with the spectrometer on one side: the light that comes out there is new light.",hint:"Turn the spectrometer and put it above or below the bottle. Press Absorbance again to go back to the plain spectrum.",ok:n=>n.p("bottle","dye")==="Fluorescein"&&n.hits("spec").some(t=>t.r.lam===520)&&!n.hits("spec").some(t=>t.r.lam===415)}],see:"Absorbance is a logarithm: 1 means that one tenth of the light comes out, 2 one hundredth. With the logarithm, two bottles in a row simply add: this is the law of Beer and Lambert.",course:null},{id:"oxide",g:"matter",name:"The thickness of a colour",time:"5 min",tag:"White-light reflectance, like at RARA",intro:"A silicon chip covered with 300 nm of glass is blue, with 200 nm it is gold. The light reflected on top and the light reflected below interfere, and the colour tells the thickness. No ruler could measure it.",els:[at("white","laser",-400,-50,0,{pol:90},"White"),at("oxide","chip",0,-50,135,{s:"Known thickness",d:0},"Chip"),at("spec","spec",0,175,270,{},"Spectrometer")],inst:{open:["spec"],spec:{d:"spec",l0:405,l1:705}},steps:[{t:"The chip is bare silicon (0 nm). Press <b>Set reference</b> and then <b>Ratio</b>: a flat line at 1.",ok:n=>n.flag.ref&&n.inst.spec.mode==="ratio"},{t:"Put 300 nm of oxide, then go slowly up to 800 nm. The hollow moves to the red, and new ones arrive from the blue.",ok:n=>n.p("chip","d")>=780},{t:"Choose <b>Mystery chip</b> and press <b>Hold curve</b>: the grey line stays on the screen.",ok:n=>n.p("chip","s")==="Mystery chip"&&n.held},{t:"Go back to <b>Known thickness</b> and change it until your curve lies on the grey one. How many nanometres?",hint:"It is between 350 and 500 nm. Look where the lowest point is.",ask:{unit:"nm",ok:n=>vn(n,412,12),no:"Not yet. When the two lines are the same, read the thickness in the panel."}}],see:"You have just done a fit by hand. The computer of a real instrument does the same: it changes the thickness in the formula until the calculated curve lies on the measured one.",course:"Photonics and Radiometry, chapter 11"},{id:"powder",g:"matter",name:"Name that powder",time:"5 min",tag:"THz fingerprints",intro:"Two white powders that look the same. In THz light they are very different, because each molecule has its own slow vibrations. The same idea is used to look inside envelopes without opening them.",els:U0({m:"Plain plastic",d:2}),inst:{open:["scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:50.5,b:46,n:500,src:"lock",d:"A",ps:1,flip:1}},steps:[{t:"In the beam there is a pellet of plain plastic. Scan, then press <b>Keep</b>: it is your reference.",ok:n=>n.flag.keep},{t:"Change the material of the <b>Pellet</b> to <b>Mystery powder</b> and scan again. After the wave, the molecules go on ringing.",ok:n=>n.p("sample","m")==="Mystery powder"&&n.scan&&n.scan.done&&n.scan.src.m==="Mystery powder"},{t:"Press <b>Spectrum</b>. The missing frequencies are the fingerprint. Where is the lowest one?",ask:{unit:"THz",ok:n=>vn(n,.53,.05),no:"Not yet: compare with the grey curve, and look below 1 THz."}},{t:"On the shelf of materials there are Lactose and Glucose. Which one is it?",hint:"Measure them and compare, or remember: lactose has a famous line at 0.53 THz.",ask:{opts:["Glucose","Lactose"],ok:n=>n==="Lactose",yes:"Right: it was milk sugar.",no:"No. Scan the other one and compare the holes."}}],see:"The lines come from whole molecules that swing in the crystal, so they also change when the crystal changes. This is why THz is used to check the pills in a pharmacy factory.",course:null}];var lt=(n,t,e,i,s=0,r={},a=t)=>({type:n,id:t,x:e,y:i,a:s,p:r,label:a}),$n=(n,t,e)=>Math.abs(n-t)<=e,F0=[{id:"first",g:"beams",name:"First light",time:"2 min",tag:"Start here",intro:"A laser, one mirror, one power meter. The mirror points the wrong way: turn it until the beam lands on the meter. This is the first thing everybody does in an optics lab.",els:[lt("hene","laser",-400,125,0,{},"HeNe"),lt("mirror","M1",150,125,200),lt("meter","meter",150,-175,90,{},"Power"),lt("block","dump",425,125,180,{},"Dump")],inst:{open:["meter"],meter:{d:"meter"}},steps:[{t:"Click the mirror <b>M1</b>. A ring appears around it.",ok:n=>n.sel==="M1"||n.P("meter")>1e-4},{t:"Drag the yellow handle on the ring to turn the mirror, until the beam goes to the meter.",hint:"Light is reflected at the same angle on the other side. To turn the beam by 90\xB0 the mirror must stand at 45\xB0.",ok:n=>n.P("meter")>5e-4},{t:"Now use the <b>Left-right knob</b> in the panel of M1 to get at least 1.9 mW.",ok:n=>n.P("meter")>.0019},{t:"Move the pointer over the beam and read what it says: colour, power, width, polarisation.",ok:n=>n.flag.beam}],see:"Turning the mirror by 1\xB0 turns the beam by 2\xB0. That is why real mirror mounts have knobs that move them by thousandths of a radian.",course:null},{id:"telescope",g:"beams",name:"Beam expander",time:"4 min",intro:"Two lenses make a telescope. Used on a laser, it makes the beam wider by the ratio of the two focal lengths. The second lens is in the wrong place now, so the beam that leaves is not parallel.",els:[lt("hene","laser",-475,0,0,{},"HeNe"),lt("lens","L1",-275,0,0,{f:50},"f = 50"),lt("lens","L2",-150,0,0,{f:150},"f = 150"),lt("cam","cam",400,0,180,{},"Camera")],inst:{open:["cam"],cam:{d:"cam"}},steps:[{t:"Look at the camera: the spot is large, because the beam keeps opening after the second lens.",ok:n=>n.time>4},{t:"Slide <b>L2</b> along the beam until the distance between the lenses is the sum of the focal lengths: 50 + 150 = 200 mm.",hint:"Drag L2, or select it and use the arrow keys. The panel tells you the distance to the part before it.",ok:n=>$n(n.el("L2").x-n.el("L1").x,200,3)},{t:"Check that the beam is parallel: its radius of curvature at the camera must be larger than 3 m.",hint:"Point at the beam near the camera to read it.",ok:n=>{let t=n.hits("cam")[0];return t&&Math.abs(xr(t.r))>3e3&&$n(de(t.r),1.2,.15)}},{t:"Compare the width before L1 and after L2. The beam is three times wider.",ok:n=>n.flag.beam&&$n(n.el("L2").x-n.el("L1").x,200,3)},{t:"Change L1 to a <b>negative</b> lens, f = \u221250, and find the new distance (150 \u2212 50 = 100 mm).",hint:"This is the Galilean version. It has no focus inside, so a strong pulsed laser cannot make a spark in the air.",ok:n=>n.p("L1","f")===-50&&$n(n.el("L2").x-n.el("L1").x,100,3)}],see:"A wider beam opens more slowly: the divergence is \u03BB/(\u03C0\xB7w<sub>0</sub>). Wider here means narrower far away, and also a smaller spot when you focus it.",course:"Photonics and Radiometry, chapter 1"},{id:"waist",g:"beams",name:"Measure a focus with a razor blade",time:"4 min",intro:"How big is the spot in the focus of a lens? Too small for a camera, but not for a razor blade. Push the blade into the beam step by step and record the light that remains.",els:[lt("diode","laser",-400,0,0,{lam:635,P:5},"Diode 635"),lt("lens","L1",-200,0,0,{f:200},"f = 200"),lt("knife","knife",-50,0,0,{pos:-2},"Blade"),lt("meter","meter",150,0,180,{},"Power")],inst:{open:["scan","meter"],meter:{d:"meter"},scan:{el:"knife",k:"pos",a:-1,b:1,n:160,src:"dc",d:"meter"}},steps:[{t:"Press <b>Start</b> in the scan recorder. The blade crosses the beam and you get a curve shaped like an S.",ok:n=>n.scan&&n.scan.el==="knife"&&n.scan.done},{t:"Read the width from the curve: the beam radius w is the distance between 16% and 84% of the light. The recorder can fit it: choose <b>Fit: blade</b>.",ok:n=>n.fit&&n.fit.kind==="blade"},{t:"Move the blade to the focus, 200 mm after the lens, and scan again from \u22120.2 to 0.2 mm.",hint:"L1 is at x = \u2212200, so the focus is close to x = 0.",ok:n=>n.fit&&n.fit.kind==="blade"&&n.fit.w<.12},{t:"Compare with the formula w = \u03BB\xB7f/(\u03C0\xB7w<sub>in</sub>), with w<sub>in</sub> = 0.6 mm: about 67 \xB5m.",ok:n=>n.fit&&n.fit.w<.075}],see:"A shorter lens makes a smaller spot, and a wider beam makes a smaller spot. Never smaller than about one wavelength.",course:null},{id:"malus",g:"beams",name:"Turn the polarisation",time:"3 min",intro:"A half-wave plate turns the vibration of the light, and a polarising cube sorts it: horizontal goes straight on, vertical is reflected. Together they make a knob that moves light from one path to the other without losing any.",els:[lt("hene","laser",-400,0,0,{pol:0,P:2},"HeNe"),lt("hwp","HWP",-150,0,0,{t:0},"\u03BB/2"),lt("pbs","PBS",0,0,45,{},"Cube"),lt("meter","A",200,0,180,{},"A"),lt("meter","B",0,-200,90,{},"B")],inst:{open:["scan","meter"],meter:{d:"A"},scan:{el:"HWP",k:"t",a:0,b:180,n:180,src:"dc",d:"A"}},steps:[{t:"Select <b>HWP</b> and turn its axis. Watch the two beams after the cube.",ok:n=>n.p("HWP","t")!==0},{t:"Find the angle that sends half of the light to A and half to B.",hint:"The plate turns the polarisation by twice its own angle. You need 45\xB0, so\u2026",ok:n=>$n(n.P("A")/(n.P("A")+n.P("B")),.5,.02)},{t:"Send all the light to B.",ok:n=>n.P("A")<.01*n.P("B")},{t:"Scan the plate from 0 to 180\xB0 and count the maxima on A.",ok:n=>n.scan&&n.scan.el==="HWP"&&n.scan.done}],see:"The light on A goes as cos\xB2(2t), where t is the angle of the plate. There is a maximum every 90\xB0 and not every 180\xB0, because the plate counts double.",course:null},{id:"michelson",g:"waves",name:"Michelson interferometer",time:"5 min",tag:"A classic",intro:"One beam is split in two, the halves travel along two arms and meet again on the camera. Where they arrive in step it is bright, where they arrive out of step it is dark. The ruler here is the wavelength of light.",els:[lt("hene","laser",-425,0,0,{},"HeNe"),lt("lens","L1",-225,0,0,{f:-50},"f = \u221250"),lt("bs","BS",0,0,45,{},"50:50"),lt("mirror","M1",150,0,180,{tip:.6}),lt("piezo","M2",0,-200,90,{},"M2 piezo"),lt("cam","cam",0,200,270,{},"Camera")],inst:{open:["cam","scan"],cam:{d:"cam"},scan:{el:"M2",k:"pz",a:0,b:1.6,n:200,src:"dc",d:"cam",spot:1}},steps:[{t:"Move the <b>Piezo</b> of M2 slowly. The fringes run across the camera, although the mirror moves by less than a micrometre.",ok:n=>n.p("M2","pz")!==0},{t:"The mirror M1 is a bit tilted. Bring its <b>Up-down knob</b> to zero: the stripes become rings.",hint:"Rings mean that the two beams are parallel, but one has travelled more and is more curved.",ok:n=>$n(n.p("M1","tip"),0,.03)},{t:"Start the scan. The centre of the picture goes bright and dark again and again.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done},{t:"Measure the wavelength: choose <b>Fit: fringes</b>. Each fringe is half a wavelength of mirror movement.",ok:n=>n.fit&&n.fit.kind==="fringes"&&$n(n.fit.period,.3164,.006)},{t:"Make the arms equal: move M2 back or forward until the rings become one big spot.",hint:"M1 is 150 mm from the beam splitter, M2 is 200 mm away. Drag M2, or move M1.",ok:n=>{let t=n.hits("cam");return t.length>1&&Math.abs(t[0].r.opl-t[1].r.opl)<3}},{t:"Switch on <b>Vibrations</b> in the menu Room. This is why interferometers live on tables that float on air.",ok:n=>n.env.vib}],see:"If you change the HeNe with a laser diode, the fringes live only when the arms are equal within a couple of millimetres: that is its coherence length.",course:null},{id:"photodiode",g:"detect",name:"Read a photodiode",time:"4 min",intro:"A photodiode turns light into a small current, and a resistor turns the current into a voltage you can see on the oscilloscope. A big resistor gives more signal. But there is a price.",els:[lt("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),lt("nd","ND",-175,0,0,{od:2},"OD"),lt("chopper","chop",-50,0,0,{f:1e3},"Chopper"),lt("pd","PD",150,0,180,{R:1e5},"PD")],inst:{open:["scope"],scope:{a:"PD",tdiv:2e-4,va:.1}},steps:[{t:"The scope shows a square wave: the chopper cuts the light 1000 times per second. Read its height, and compare with P \xD7 0.46 A/W \xD7 100 k\u03A9.",ok:n=>n.time>5},{t:"Change the feedback resistor to <b>10 M\u03A9</b>. The signal grows, but it is no longer square: with 5 pF the time constant is 50 \xB5s.",ok:n=>n.p("PD","R")===1e7},{t:"Still with 10 M\u03A9, put less grey filter until the signal hits the ceiling at 10 V. This is saturation: the diode sees more light, you don't.",ok:n=>n.p("PD","R")===1e7&&n.peak("PD")>=9.9},{t:"Go back to 100 k\u03A9, and switch on the <b>lights</b> of the room. Something new appears on the trace, 100 times per second.",hint:"Change the time per division to 5 ms to see it well.",ok:n=>n.p("PD","R")===1e5&&n.env.lights}],see:"Gain, speed, noise: you can have two of them. This is the trade-off of every photodiode amplifier.",course:"Photonics and Radiometry, chapters 5 and 9. Electronics from zero, section 6.4"},{id:"lockin",g:"detect",name:"Find a signal in the noise",time:"5 min",tag:"You used this at RARA",intro:"Now the filter takes away almost everything: one nanowatt is left. On the oscilloscope there is only noise. The lock-in amplifier finds the signal, because it knows its rhythm.",els:[lt("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),lt("nd","ND",-175,0,0,{od:6},"OD 6"),lt("chopper","chop",-50,0,0,{f:1370},"Chopper"),lt("pd","PD",150,0,180,{R:1e6},"PD")],env:{lights:!0},inst:{open:["scope","lock"],scope:{a:"PD",tdiv:.001,va:.2},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Look at the scope: you see the lamps of the room, not the laser. Now look at the lock-in: it gives a steady number.",ok:n=>n.time>5},{t:"Hide the beam: select the laser and turn it <b>off</b>. The number goes to zero, so it was really the laser.",ok:n=>n.el("laser").off||n.flag.wasOff},{t:"Turn it on again. Change the <b>time constant</b> from 100 ms to 3 s: the number becomes quieter, but slower.",ok:n=>(n.el("laser").off&&(n.flag.wasOff=1),!n.el("laser").off&&n.inst.lock.tau>=3)},{t:"Now make a mistake on purpose: set the chopper to <b>100 Hz</b>, the frequency of the lamps.",hint:"The lock-in cannot tell the lamps from the signal any more.",ok:n=>$n(n.p("chop","f"),100,1)},{t:"Choose a good frequency again: high, and not a multiple of 50 Hz. Then switch off the lights.",ok:n=>n.p("chop","f")>600&&n.p("chop","f")%50>5&&!n.env.lights}],see:"The lock-in keeps only the noise in a band 1/(4\u03C4) around the frequency of the chopper. Ten times less noise costs a hundred times more time.",course:"Photonics and Radiometry, chapter 6. Electronics from zero, section 12.4"},{id:"rainbow",g:"beams",name:"Rainbow",time:"2 min",intro:"White light enters the prism and the colours come out separated. Then the same with a grating, where the order of the colours is reversed.",els:[lt("white","laser",-450,-75,0,{},"White"),lt("prism","prism",-150,-71,4,{},"SF11"),lt("card","card",-7,250,249,{},"Card")],inst:{open:[]},steps:[{t:"Turn the <b>prism</b>. The rainbow moves, stops, and comes back: the place where it stops is the angle of minimum deviation.",ok:n=>n.moved("prism")},{t:"Violet is bent more than red, because glass has a larger refractive index for short wavelengths. Check it on the card.",ok:n=>n.time>12},{t:"Delete the prism and put a <b>Grating</b> in its place, turned so that the beam hits it at an angle.",ok:n=>n.has("grating")&&!n.has("prism")},{t:"Put a <b>Spectrometer</b> in the light, and read the wavelengths.",ok:n=>n.has("spec")&&n.anyHit("spec")}],see:"With a prism, red is bent less. With a grating, red is bent more: sin \u03B8 grows with \u03BB. A spectrometer is a grating, a mirror and a camera in a box.",course:null},{id:"shg",g:"pulses",name:"Blue light from red",time:"4 min",intro:"In the focus of a femtosecond laser the light is so strong that the crystal answers with a new colour: two photons at 800 nm become one at 400 nm.",els:[lt("fs","laser",-475,0,0,{P:200,tau:100},"fs laser"),lt("hwp","HWP",-275,0,0,{t:0},"\u03BB/2"),lt("lens","L1",-175,0,0,{f:100},"f = 100"),lt("bbo","BBO",-25,0,0,{},"BBO"),lt("lens","L2",75,0,0,{f:100},"f = 100"),lt("dich","DM",175,0,45,{cut:600},"Dichroic"),lt("meter","red",350,0,180,{},"Red"),lt("meter","blue",175,-200,90,{},"Blue")],inst:{open:["meter","scan"],meter:{d:"blue"},scan:{el:"laser",k:"P",a:0,b:200,n:60,src:"dc",d:"blue"}},steps:[{t:"The crystal is not in the focus. Move <b>BBO</b> until it is 100 mm after L1, and watch the blue beam appear.",ok:n=>n.P("blue")>.002},{t:"Scan the power of the laser from 0 to 200 mW. The blue does not grow like a line, but like a square.",ok:n=>n.scan&&n.scan.el==="laser"&&n.scan.done},{t:"Turn the half-wave plate by 45\xB0. The red is still there, the blue is gone: the crystal needs the right polarisation.",ok:n=>$n(Math.abs(n.p("HWP","t"))%90,45,2)},{t:"Bring the plate back, and make the pulse longer: 400 fs instead of 100. Same energy, less blue.",ok:n=>n.p("laser","tau")>=380&&$n(Math.abs(n.p("HWP","t"))%90,0,3)}],see:"The peak power is what counts: energy divided by the length of the pulse and by the area of the spot. With a normal laser of the same average power you would see nothing.",course:null},{id:"autoco",g:"pulses",name:"Measure a 40 fs pulse",time:"6 min",intro:"No electronics is fast enough to see 40 femtoseconds. So the pulse is measured with itself: split it in two, delay one copy, and look at the blue light they make together. It is the strongest when they arrive at the same time.",els:[lt("fs","laser",-500,0,0,{P:100,tau:40},"fs laser"),lt("glass","glass",-275,0,0,{d:0},"Glass"),lt("bs","BS",-100,0,45,{},"50:50"),lt("mirror","M1",50,0,180),lt("piezo","M2",-100,-150,90,{},"M2 stage"),lt("lens","L1",-100,100,90,{f:100},"f = 100"),lt("bbo","BBO",-100,200,90,{},"BBO"),lt("band","F",-100,262.5,90,{c:400,bw:40},"400 nm"),lt("pd","PD",-100,350,270,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"M2",k:"pz",a:-30,b:30,n:1500,src:"dc",d:"PD",ps:1,fast:1}},steps:[{t:"Start the scan. The mirror M2 moves by 60 \xB5m and the signal draws a comb of fringes.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done&&n.scan.y.length>200},{t:"Compare the top with the flat part far away: in a good autocorrelation the ratio is 8 to 1. Choose <b>Fit: pulse</b> to read the length.",ok:n=>n.fit&&n.fit.kind==="pulse"&&$n(n.fit.tau,40,5)},{t:"Put 20 mm of <b>Glass</b> in the beam and scan again. The pulse has become longer.",ok:n=>n.p("glass","d")>=15&&n.fit&&n.fit.kind==="pulse"&&n.fit.tau>55},{t:"Repair it: give the laser a chirp of \u2212890 fs\xB2, the opposite of the glass, and scan again.",hint:"In a real laser this is done with chirped mirrors or a pair of prisms.",ok:n=>n.p("glass","d")>=15&&n.p("laser","gdd")<-700&&n.fit&&n.fit.kind==="pulse"&&n.fit.tau<46}],see:"With chirp the wings of the fringes disappear before the signal does: the colours of the two copies no longer match. 20 mm of BK7 give 893 fs\xB2, enough to stretch 40 fs to 74 fs. For 100 fs the same glass does almost nothing.",course:null},{id:"pump",g:"matter",name:"Pump-probe",time:"7 min",tag:"You used this at RARA",intro:"A film of the thickness of a virus, and two pulses. The first one (pump) disturbs it, the second (probe) arrives a little later and sees what is left of the disturbance. By changing the delay you film something that lasts a picosecond.",els:[lt("fs","laser",-600,0,0,{P:300,tau:80},"fs laser"),lt("bs","BS",-425,0,45,{R:5},"5% probe"),lt("mirror","M1",-425,-100,45),lt("retro","delay",-200,-87.5,180,{pos:50},"Delay"),lt("mirror","M2",-325,-75,45),lt("mirror","M3",-325,-25,-45),lt("mirror","M4",-275,0,135),lt("mirror","M5",-275,250,-45),lt("chopper","chop",-175,250,0,{f:1370},"Chopper"),lt("mirror","M6",-75,250,225),lt("mirror","M7",-75,0,45),lt("lens","L1",75,-12.5,0,{f:100},"f = 100"),lt("film","sample",175,-12.5,12,{film:"GaAs"},"Sample"),lt("pd","PD",375,12.5,180,{R:1e3},"PD probe"),lt("block","dump",375,-37.5,180,{},"Dump"),lt("block","dump2",0,-117.5,31,{},"Dump")],inst:{open:["lock","scan"],lock:{a:"PD",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:49.7,b:51.8,n:180,src:"lock",d:"PD",ps:1}},steps:[{t:"Follow the two beams: the strong one goes down through the <b>chopper</b> (pump), the weak one goes through the <b>delay stage</b> (probe). They meet in the sample.",ok:n=>n.time>8},{t:"Click the <b>sample</b>: its panel tells you who arrives first, and by how much.",ok:n=>n.sel==="sample"||n.scan&&n.scan.done},{t:"Start the scan. Each point is a different delay. Before time zero there is nothing, then the signal jumps up and dies away.",ok:n=>n.scan&&n.scan.el==="delay"&&n.scan.done},{t:"Fit it with <b>Fit: decay</b>. In GaAs there is a fast part of about 1.6 ps.",ok:n=>n.fit&&n.fit.kind==="decay"&&n.fit.t1>.8&&n.fit.t1<3.5},{t:"Change the film to <b>Bismuth</b> and scan again. Those waves are atoms that swing all together.",ok:n=>n.p("sample","film")==="Bismuth"&&n.scan&&n.scan.done&&n.scan.film==="Bismuth"},{t:"Press <b>Spectrum</b> and read the frequency of the vibration.",ok:n=>n.flag.fft&&n.p("sample","film")==="Bismuth"},{t:"One film has lost its label: <b>Mystery film</b>. Scan it, look at the spectrum. At what frequency do its atoms swing?",ask:{unit:"THz",ok:n=>$n(n,1.55,.12),no:"Not yet: record the mystery film, press Spectrum, and read the peak."}}],see:"The change is about one part in a thousand of the probe. You see it only because the chopper cuts the pump, not the probe: the lock-in measures the difference \u201Cwith pump minus without pump\u201D, a thousand times per second.",course:"Solid State Physics, chapter 10. Semiconductor Photonics, chapter 5"},{id:"thz",g:"matter",name:"THz spectroscopy",time:"8 min",tag:"You used this at RARA",intro:"The machine where you \u201Cpressed a button\u201D. A femtosecond pulse makes a crystal radiate one single wave of THz light. A second pulse, delayed, measures the electric field of that wave point by point: not its power, the field itself.",els:[lt("fs","laser",-560,-350,0,{P:600,tau:100},"fs laser"),lt("bs","BS",-350,-350,135,{R:95},"95% pump"),lt("retro","delay",-337.5,-37.5,-90,{pos:50},"Delay"),lt("mirror","M1",-325,-200,45),lt("chopper","chop",-250,-200,0,{f:1370},"Chopper"),lt("lens","L1",-150,-200,0,{f:100},"f = 100"),lt("emitter","emitter",-50,-200,0,{},"Emitter"),lt("oap","P1",0,-200,135,{f:50}),lt("wafer","sample",0,-112.5,90,{m:"Silicon",d:0},"Sample"),lt("oap","P2",0,-25,-45,{f:150}),lt("ito","ITO",75,-25,135,{},"ITO"),lt("mirror","M2",275,-350,135),lt("mirror","M3",275,-250,225),lt("mirror","M4",75,-250,45),lt("lens","L2",75,-100,90,{f:150},"f = 150"),lt("eo","crystal",75,50,90,{},"Detector"),lt("qwp","QWP",75,125,90,{t:45},"\u03BB/4"),lt("pbs","PBS",75,200,-45,{},"Cube"),lt("pd","A",75,325,270,{R:1e3},"A"),lt("pd","B",225,200,180,{R:1e3},"B")],inst:{open:["lock","scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:50.5,b:46.5,n:400,src:"lock",d:"A",ps:1,flip:1}},steps:[{t:"Find the THz beam: it is the wide green one between the parabolic mirrors. Glass would stop it, metal reflects it.",ok:n=>n.time>8},{t:"Start the scan with an empty sample holder. You are drawing the electric field of a light wave.",ok:n=>n.scan&&n.scan.el==="delay"&&n.scan.done},{t:"Press <b>Keep</b> to hold this trace as a reference, and <b>Spectrum</b> to see which frequencies are inside.",ok:n=>n.flag.keep&&n.flag.fft},{t:"Give the sample a thickness of <b>0.5 mm</b> of silicon and scan again. The wave arrives later, smaller, and then an echo comes.",ok:n=>n.p("sample","d")===.5&&n.scan&&n.scan.done&&n.scan.d===.5},{t:"From the delay you get the refractive index: n = 1 + c\xB7\u0394t/d. You should find about 3.4.",hint:"Silicon delays by 4.0 ps: 1 + 0.2998 \xD7 4.03 / 0.5 = 3.42. And the echo comes after 2nd/c = 11.4 ps.",ok:n=>n.fit&&n.fit.kind==="index"&&$n(n.fit.n,3.418,.12)},{t:"Open the menu Room and let in <b>humid air</b>. After the main wave there is a long tail: water molecules that ring.",ok:n=>n.env.humid&&n.scan&&n.scan.done&&n.scan.humid}],see:"The echo on a silicon wafer is the light that bounces once more inside it. With doped silicon the signal becomes smaller and changes shape, because the electrons follow the field: so you measure the conductivity without touching the wafer.",course:"Solid State Physics, chapter 9"},{id:"moke",g:"matter",name:"Magnet read by light",time:"4 min",intro:"Light reflected by a magnet comes back with its polarisation turned by a few hundredths of a degree. Two photodiodes after a polarising cube, one minus the other, are enough to see it and to draw the memory of the magnet.",els:[lt("hene","laser",-425,-100,0,{pol:0,P:2},"HeNe"),lt("chopper","chop",-200,-100,0,{f:1370},"Chopper"),lt("magnet","sample",0,-100,135,{film:"Permalloy"},"Magnet"),lt("hwp","HWP",0,0,90,{t:22.5},"\u03BB/2"),lt("pbs","PBS",0,100,-45,{},"Cube"),lt("pd","A",0,225,270,{R:1e4},"A"),lt("pd","B",150,100,180,{R:1e4},"B")],inst:{open:["lock","scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"sample",k:"H",a:-20,b:20,n:120,src:"lock",d:"A",loop:1}},steps:[{t:"The half-wave plate at 22.5\xB0 sends half of the light to A and half to B, so that A \u2212 B is zero without a magnet. Start the scan: the field goes from \u221220 to +20 mT and back.",ok:n=>n.scan&&n.scan.el==="sample"&&n.scan.done},{t:"The curve going up and the curve coming back are different. This is <b>hysteresis</b>: the magnet remembers.",ok:n=>n.time>10&&n.scan&&n.scan.done},{t:"Change the film to <b>Co/Pt</b> and scan from \u221250 to 50 mT. It needs a much stronger field to turn: good for a memory.",ok:n=>n.p("sample","film")==="Co/Pt"&&n.scan&&n.scan.done&&n.scan.film==="Co/Pt"}],see:"This is the MOKE. The difference of two photodiodes cancels the noise of the laser, which is the same on both.",course:null},{id:"empty",g:"end",name:"Empty table",time:null,intro:"Nothing on it, and all the parts on the shelf. Build what you want. The lab saves your table by itself.",els:[],inst:{open:[]},steps:[],see:null,course:null}],wf=[["beams","Beams"],["waves","Waves"],["detect","Detectors and noise"],["pulses","Short pulses"],["matter","Materials"],["end","Your own"]],O0=["first","telescope","waist","malus","isolator","rainbow","fibre","michelson","slits","coherence","fabry","photodiode","noise","lockin","faint","speed","shg","autoco","amplify","opa","bottle","oxide","pump","moke","thz","powder","empty"],Hn=O0.map(n=>[...F0,...Sf].find(t=>t.id===n));var Zo=n=>JSON.parse(JSON.stringify(n)),Tf=()=>({open:[],scope:{a:"",b:"",tdiv:5e-4,va:.5,vb:.5,ac:!1,avg:!1},lock:{a:"",b:"",ref:"",tau:.1},scan:{el:"",k:"",a:0,b:1,n:200,src:"dc",d:""},cam:{d:""},sa:{a:""},spec:{d:"",l0:350,l1:950},meter:{d:""}}),R={els:[],env:{lights:!1,humid:!1,vib:!1,eyes:!1},inst:Tf(),exp:"first",sel:null,ev:null,dirty:!0,undo:[],redo:[],n:1,flags:{},t0:0,preset:[],listeners:new Set,on(n){this.listeners.add(n)},emit(n){for(let t of this.listeners)t(n)},el(n){return this.els.find(t=>t.id===n)},snap(){return Zo({els:this.els.map(({info:n,jit:t,...e})=>e),env:this.env,inst:this.inst,exp:this.exp})},mark(){this.undo.push(this.snap()),this.undo.length>80&&this.undo.shift(),this.redo.length=0},restore(n){this.els=Zo(n.els),this.env={...this.env,...n.env};let t=Tf();for(let e in t)t[e]=Array.isArray(t[e])?n.inst?.[e]??t[e]:{...t[e],...n.inst?.[e]||{}};this.inst=t,this.exp=n.exp||"empty",this.el(this.sel)||(this.sel=null),this.dirty=!0,this.emit("load")},back(){return this.undo.length?(this.redo.push(this.snap()),this.restore(this.undo.pop()),!0):!1},forward(){return this.redo.length?(this.undo.push(this.snap()),this.restore(this.redo.pop()),!0):!1},load(n){let t=Hn.find(e=>e.id===n)||Hn[0];this.els.length&&this.mark(),this.sel=null,this.flags={},this.t0=performance.now(),this.done=new Set,this.restore({els:t.els.map(e=>({...e,p:{...xe[e.type].def,...e.p}})),env:{lights:!1,humid:!1,vib:!1,eyes:!1,...t.env},inst:t.inst,exp:t.id}),this.preset=Zo(this.els),this.emit("experiment")},add(n,t,e,i=null){this.mark();let s=xe[n],r;do r=n+this.n++;while(this.el(r));let a=this.els.filter(l=>l.type===n).length+1,o={id:r,type:n,x:t,y:e,a:i??{mirror:45,bs:45,dich:45,chirped:45,ito:135,oap:135,magnet:135,pbs:45,grating:160,retro:180,piezo:180,block:180,card:180,concave:180,fibin:180,oxide:135}[n]??(s.group==="Detect"?180:0),p:{...s.def},label:s.name+(a>1?" "+a:"")};if(this.els.push(o),s.det)for(let[l,c]of[["scope",yn(o)],["lock",yn(o)],["cam",n==="cam"],["spec",gs(o)],["meter",n==="meter"]]){let h=this.inst[l],u=l==="scope"||l==="lock"?"a":"d";if(c&&!this.el(h[u])){h[u]=r;let d=l==="lock"?null:l;d&&!this.inst.open.includes(d)&&this.inst.open.push(d)}}return n==="chopper"&&!this.el(this.inst.lock.ref)&&(this.inst.lock.ref=r),this.sel=r,this.dirty=!0,this.emit("load"),o},remove(n){this.mark(),this.els=this.els.filter(t=>t.id!==n),this.sel===n&&(this.sel=null),this.dirty=!0,this.emit("load")},copy(n){let t=this.el(n);if(!t)return;let e=this.add(t.type,Kt(t.x+50,-Ue.w/2+20,Ue.w/2-20),Kt(t.y+50,-Ue.h/2+20,Ue.h/2-20),t.a);e.p=Zo(t.p),this.dirty=!0,this.emit("load")},select(n){this.sel!==n&&(this.sel=n,this.emit("select"))},set(n,t,e){let i=this.el(n);i&&(t==="x"||t==="y"||t==="a"?i[t]=e:i.p[t]=e,xe[i.type].change?.(i),this.dirty=!0,this.emit("param"))},refresh(){if(this.env.vib){let n=performance.now()/1e3;this.els.forEach((t,e)=>{t.jit=xe[t.type].emit?0:6e-5*(Math.sin(n*7.3+e*2.1)+.7*Math.sin(n*17.9+e*5.3)+.5*Math.sin(n*31+e*3.7))})}else for(let n of this.els)n.jit=0;return this.ev=Aa(this.els,this.env),this.dirty=!1,this.ev},aim(n,t){let e=this.el(n),i=this.el(t);if(!e||!i)return!1;let s=this.ev.open.beams.find(u=>Math.hypot(u.x2-e.x,u.y2-e.y)<22&&u.L>5);if(!s)return!1;let r=xe[i.type].segs(i).find(u=>u.tag==="det"),a=r?r.x:0,o=i.x+Math.cos(i.a*te)*a,l=i.y+Math.sin(i.a*te)*a;this.mark();let c=s.x2,h=s.y2;for(let u=0;u<12;u++){let d=o-c,f=l-h,g=Math.hypot(d,f);d=d/g-s.r0.dx,f=f/g-s.r0.dy,e.a=Math.atan2(f,d)/te;let _=Math.cos(e.a*te),p=Math.sin(e.a*te),m=s.r0.dx*_+s.r0.dy*p,y=((e.x-s.r0.x)*_+(e.y-s.r0.y)*p)/m;c=s.r0.x+s.r0.dx*y,h=s.r0.y+s.r0.dy*y}return"fine"in e.p&&(e.p.fine=0),this.dirty=!0,this.emit("param"),!0}},Af="laser-lab-v1",Zn={get(n,t){try{let e=localStorage.getItem(Af+n);return e?JSON.parse(e):t}catch{return t}},set(n,t){try{localStorage.setItem(Af+n,JSON.stringify(t))}catch{}},save(){this.set("-table",{...R.snap(),done:[...R.done||[]],preset:R.preset})},pack(n){return btoa(unescape(encodeURIComponent(JSON.stringify(n)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},unpack(n){return JSON.parse(decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/")))))}};function Fh(n){return n&&Array.isArray(n.els)&&n.els.length<300&&n.els.every(t=>xe[t.type]&&typeof t.id=="string"&&[t.x,t.y,t.a].every(Number.isFinite)&&t.p)}var ci={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},yi={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},hp=0,vu=1,up=2;var sr=1,dp=2,ea=3,Ps=0,Tn=1,pn=2,rr=0,na=1,ia=2,bu=3,Mu=4,fp=5;var ar=100,pp=101,mp=102,gp=103,xp=104,_p=200,yp=201,vp=202,bp=203,Su=204,wu=205,Mp=206,Sp=207,wp=208,Tp=209,Ap=210,Ep=211,Rp=212,Pp=213,Cp=214,Al=0,El=1,Rl=2,Ur=3,Pl=4,Cl=5,Il=6,Ll=7,rc=0,Ip=1,Lp=2,Bi=0,Tu=1,Au=2,Eu=3,sa=4,Ru=5,Pu=6,Cu=7;var Iu=300,ls=301,Cs=302,_o=303,yo=304,Fr=1e3,Di=1001,Dl=1002,Je=1003,ac=1004;var Lu=1005;var kn=1006,Dp=1007;var or=1008;var Vn=1009,Du=1010,Nu=1011,ra=1012,oc=1013,vi=1014,si=1015,bi=1016,lc=1017,cc=1018,lr=1020,Uu=35902,Fu=35899,Ou=1021,ku=1022,Mi=1023,Ui=1026,zi=1027,hc=1028,uc=1029,Is=1030,dc=1031;var fc=1033,vo=33776,bo=33777,Mo=33778,So=33779,pc=35840,mc=35841,gc=35842,xc=35843,_c=36196,yc=37492,vc=37496,bc=37488,Mc=37489,wo=37490,Sc=37491,wc=37808,Tc=37809,Ac=37810,Ec=37811,Rc=37812,Pc=37813,Cc=37814,Ic=37815,Lc=37816,Dc=37817,Nc=37818,Uc=37819,Fc=37820,Oc=37821,kc=36492,Bc=36494,zc=36495,Gc=36283,Hc=36284,To=36285,Vc=36286;var Ba=2300,Nl=2301,wl=2302,lu=2303,cu=2400,hu=2401,uu=2402;var Np=3200;var Ao=0,Up=1,cs="",dn="srgb",za="srgb-linear",Ga="linear",Ne="srgb";var Tl=7680;var Fp=519,Op=512,kp=513,Bp=514,Bu=515,zp=516,Gp=517,zu=518,Gu=519,Hp=35044,Hu=35048;var Vu="300 es",li=2e3,Or=2001;function k0(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var B0={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(B0.Float16Array=Float16Array);function z0(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Ha(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vp(){let n=Ha("canvas");return n.style.display="block",n}var Ef={},kr=null;function Wu(...n){let t="THREE."+n.shift();kr?kr("log",t,...n):console.log(t,...n)}function Wp(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Yt(...n){n=Wp(n);let t="THREE."+n.shift();if(kr)kr("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function qt(...n){n=Wp(n);let t="THREE."+n.shift();if(kr)kr("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Ni(...n){let t=n.join(" ");t in Ef||(Ef[t]=!0,Yt(...n))}function Xp(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var qp={[Al]:Al,[Rl]:Il,[Pl]:Pl,[Ur]:Cl,[El]:El,[Il]:Rl,[Ll]:Ll,[Cl]:Ur},_i=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},In=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Rf=1234567,Ua=Math.PI/180,Br=180/Math.PI;function cr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(In[n&255]+In[n>>8&255]+In[n>>16&255]+In[n>>24&255]+"-"+In[t&255]+In[t>>8&255]+"-"+In[t>>16&15|64]+In[t>>24&255]+"-"+In[e&63|128]+In[e>>8&255]+"-"+In[e>>16&255]+In[e>>24&255]+In[i&255]+In[i>>8&255]+In[i>>16&255]+In[i>>24&255]).toLowerCase()}function ae(n,t,e){return Math.max(t,Math.min(e,n))}function Xu(n,t){return(n%t+t)%t}function G0(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function H0(n,t,e){return n!==t?(e-n)/(t-n):0}function Fa(n,t,e){return(1-e)*n+e*t}function V0(n,t,e,i){return Fa(n,t,1-Math.exp(-e*i))}function W0(n,t=1){return t-Math.abs(Xu(n,t*2)-t)}function X0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function q0(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Y0(n,t){return n+Math.floor(Math.random()*(t-n+1))}function $0(n,t){return n+Math.random()*(t-n)}function Z0(n){return n*(.5-Math.random())}function J0(n){n!==void 0&&(Rf=n);let t=Rf+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function K0(n){return n*Ua}function j0(n){return n*Br}function Q0(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function tg(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function Eo(n){return Math.pow(2,Math.floor(Math.log2(n)))}function eg(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),g=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*g,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*g,o*c);break;case"ZYZ":n.set(l*g,l*f,o*h,o*c);break;default:Yt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function qu(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Yp(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function $p(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=qu(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var Yu={DEG2RAD:Ua,RAD2DEG:Br,generateUUID:cr,clamp:ae,euclideanModulo:Xu,mapLinear:G0,inverseLerp:H0,lerp:Fa,damp:V0,pingpong:W0,smoothstep:X0,smootherstep:q0,randInt:Y0,randFloat:$0,randFloatSpread:Z0,seededRandom:J0,degToRad:K0,radToDeg:j0,isPowerOfTwo:Q0,ceilPowerOfTwo:tg,floorPowerOfTwo:Eo,setQuaternionFromProperEuler:eg,normalize:$p,denormalize:Yp},Qu=class Qu{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Qu.prototype.isVector2=!0;var nt=Qu,jn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],g=r[a+2],_=r[a+3];if(u!==_||l!==d||c!==f||h!==g){let p=l*d+c*f+h*g+u*_;p<0&&(d=-d,f=-f,g=-g,_=-_,p=-p);let m=1-o;if(p<.9995){let y=Math.acos(p),M=Math.sin(y);m=Math.sin(m*y)/M,o=Math.sin(o*y)/M,l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o}else{l=l*m+d*o,c=c*m+f*o,h=h*m+g*o,u=u*m+_*o;let y=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=y,c*=y,h*=y,u*=y}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:Yt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ae(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},td=class td{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pf.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pf.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Oh.copy(this).projectOnVector(t),this.sub(Oh)}reflect(t){return this.sub(Oh.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ae(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};td.prototype.isVector3=!0;var N=td,Oh=new N,Pf=new jn,ed=class ed{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],_=s[0],p=s[3],m=s[6],y=s[1],M=s[4],v=s[7],S=s[2],b=s[5],x=s[8];return r[0]=a*_+o*y+l*S,r[3]=a*p+o*M+l*b,r[6]=a*m+o*v+l*x,r[1]=c*_+h*y+u*S,r[4]=c*p+h*M+u*b,r[7]=c*m+h*v+u*x,r[2]=d*_+f*y+g*S,r[5]=d*p+f*M+g*b,r[8]=d*m+f*v+g*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,g=e*u+i*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/g;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return Ni("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(kh.makeScale(t,e)),this}rotate(t){return Ni("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(kh.makeRotation(-t)),this}translate(t,e){return Ni("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(kh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};ed.prototype.isMatrix3=!0;var ee=ed,kh=new ee,Cf=new ee().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),If=new ee().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ng(){let n={enabled:!0,workingColorSpace:za,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Ne&&(s.r=ss(s.r),s.g=ss(s.g),s.b=ss(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Ne&&(s.r=Nr(s.r),s.g=Nr(s.g),s.b=Nr(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===cs?Ga:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[za]:{primaries:t,whitePoint:i,transfer:Ga,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:t,whitePoint:i,transfer:Ne,toXYZ:Cf,fromXYZ:If,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}}),n}var Se=ng();function ss(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Nr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var vr,Ul=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{vr===void 0&&(vr=Ha("canvas")),vr.width=t.width,vr.height=t.height;let s=vr.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=vr}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Ha("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ss(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ss(e[i]/255)*255):e[i]=ss(e[i]);return{data:e,width:t.width,height:t.height}}else return Yt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ig=0,zr=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ig++}),this.uuid=cr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Bh(s[a].image)):r.push(Bh(s[a]))}else r=Bh(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ul.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Yt("Texture: Unable to serialize Texture."),{})}var sg=0,zh=new N,Bn=class n extends _i{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Di,s=Di,r=kn,a=or,o=Mi,l=Vn,c=n.DEFAULT_ANISOTROPY,h=cs){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:sg++}),this.uuid=cr(),this.name="",this.source=new zr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ee,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(zh).x}get height(){return this.source.getSize(zh).y}get depth(){return this.source.getSize(zh).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Yt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Iu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Fr:t.x=t.x-Math.floor(t.x);break;case Di:t.x=t.x<0?0:1;break;case Dl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Fr:t.y=t.y-Math.floor(t.y);break;case Di:t.y=t.y<0?0:1;break;case Dl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Iu;Bn.DEFAULT_ANISOTROPY=1;var nd=class nd{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ae(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],_=l[2],p=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(g-p)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(g+p)<.1&&Math.abs(c+f+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,v=(f+1)/2,S=(m+1)/2,b=(h+d)/4,x=(u+_)/4,w=(g+p)/4;return M>v&&M>S?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=b/i,r=x/i):v>S?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=b/s,r=w/s):S<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(S),i=x/r,s=w/r),this.set(i,s,r,e),this}let y=Math.sqrt((p-g)*(p-g)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(y)<.001&&(y=1),this.x=(p-g)/y,this.y=(u-_)/y,this.z=(d-h)/y,this.w=Math.acos((c+f+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ae(this.x,t.x,e.x),this.y=ae(this.y,t.y,e.y),this.z=ae(this.z,t.z,e.z),this.w=ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ae(this.x,t,e),this.y=ae(this.y,t,e),this.z=ae(this.z,t,e),this.w=ae(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ae(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};nd.prototype.isVector4=!0;var We=nd,Fl=class extends _i{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new We(0,0,t,e),this.scissorTest=!1,this.viewport=new We(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Bn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new zr(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Qn=class extends Fl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Va=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ol=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var sc=class sc{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,g,_,p){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=f,m[7]=g,m[11]=_,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new sc().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/br.setFromMatrixColumn(t,0).length(),r=1/br.setFromMatrixColumn(t,1).length(),a=1/br.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=g+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d+_*o,e[4]=g*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-g,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,g=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,g=o*h,_=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,f=a*c,g=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(rg,t,ag)}lookAt(t,e,i){let s=this.elements;return Jn.subVectors(t,e),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),_s.crossVectors(i,Jn),_s.lengthSq()===0&&(Math.abs(i.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),_s.crossVectors(i,Jn)),_s.normalize(),Jo.crossVectors(Jn,_s),s[0]=_s.x,s[4]=Jo.x,s[8]=Jn.x,s[1]=_s.y,s[5]=Jo.y,s[9]=Jn.y,s[2]=_s.z,s[6]=Jo.z,s[10]=Jn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],_=i[6],p=i[10],m=i[14],y=i[3],M=i[7],v=i[11],S=i[15],b=s[0],x=s[4],w=s[8],I=s[12],P=s[1],L=s[5],k=s[9],U=s[13],G=s[2],W=s[6],$=s[10],V=s[14],tt=s[3],q=s[7],et=s[11],mt=s[15];return r[0]=a*b+o*P+l*G+c*tt,r[4]=a*x+o*L+l*W+c*q,r[8]=a*w+o*k+l*$+c*et,r[12]=a*I+o*U+l*V+c*mt,r[1]=h*b+u*P+d*G+f*tt,r[5]=h*x+u*L+d*W+f*q,r[9]=h*w+u*k+d*$+f*et,r[13]=h*I+u*U+d*V+f*mt,r[2]=g*b+_*P+p*G+m*tt,r[6]=g*x+_*L+p*W+m*q,r[10]=g*w+_*k+p*$+m*et,r[14]=g*I+_*U+p*V+m*mt,r[3]=y*b+M*P+v*G+S*tt,r[7]=y*x+M*L+v*W+S*q,r[11]=y*w+M*k+v*$+S*et,r[15]=y*I+M*U+v*V+S*mt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],_=t[7],p=t[11],m=t[15],y=l*f-c*d,M=o*f-c*u,v=o*d-l*u,S=a*f-c*h,b=a*d-l*h,x=a*u-o*h;return e*(_*y-p*M+m*v)-i*(g*y-p*S+m*b)+s*(g*M-_*S+m*x)-r*(g*v-_*b+p*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],_=t[13],p=t[14],m=t[15],y=e*o-i*a,M=e*l-s*a,v=e*c-r*a,S=i*l-s*o,b=i*c-r*o,x=s*c-r*l,w=h*_-u*g,I=h*p-d*g,P=h*m-f*g,L=u*p-d*_,k=u*m-f*_,U=d*m-f*p,G=y*U-M*k+v*L+S*P-b*I+x*w;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(o*U-l*k+c*L)*W,t[1]=(s*k-i*U-r*L)*W,t[2]=(_*x-p*b+m*S)*W,t[3]=(d*b-u*x-f*S)*W,t[4]=(l*P-a*U-c*I)*W,t[5]=(e*U-s*P+r*I)*W,t[6]=(p*v-g*x-m*M)*W,t[7]=(h*x-d*v+f*M)*W,t[8]=(a*k-o*P+c*w)*W,t[9]=(i*P-e*k-r*w)*W,t[10]=(g*b-_*v+m*y)*W,t[11]=(u*v-h*b-f*y)*W,t[12]=(o*I-a*L-l*w)*W,t[13]=(e*L-i*I+s*w)*W,t[14]=(_*M-g*S-p*y)*W,t[15]=(h*S-u*M+d*y)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,g=r*u,_=a*h,p=a*u,m=o*u,y=l*c,M=l*h,v=l*u,S=i.x,b=i.y,x=i.z;return s[0]=(1-(_+m))*S,s[1]=(f+v)*S,s[2]=(g-M)*S,s[3]=0,s[4]=(f-v)*b,s[5]=(1-(d+m))*b,s[6]=(p+y)*b,s[7]=0,s[8]=(g+M)*x,s[9]=(p-y)*x,s[10]=(1-(d+_))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=br.set(s[0],s[1],s[2]).length(),o=br.set(s[4],s[5],s[6]).length(),l=br.set(s[8],s[9],s[10]).length();r<0&&(a=-a),fi.copy(this);let c=1/a,h=1/o,u=1/l;return fi.elements[0]*=c,fi.elements[1]*=c,fi.elements[2]*=c,fi.elements[4]*=h,fi.elements[5]*=h,fi.elements[6]*=h,fi.elements[8]*=u,fi.elements[9]*=u,fi.elements[10]*=u,e.setFromRotationMatrix(fi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=li,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),g,_;if(l)g=r/(a-r),_=a*r/(a-r);else if(o===li)g=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Or)g=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=li,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),g,_;if(l)g=1/(a-r),_=a/(a-r);else if(o===li)g=-2/(a-r),_=-(a+r)/(a-r);else if(o===Or)g=-1/(a-r),_=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=g,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};sc.prototype.isMatrix4=!0;var Fe=sc,br=new N,fi=new Fe,rg=new N(0,0,0),ag=new N(1,1,1),_s=new N,Jo=new N,Jn=new N,Lf=new Fe,Df=new jn,Fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ae(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(ae(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ae(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Yt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Lf.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Lf,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Df.setFromEuler(this),this.setFromQuaternion(Df,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fi.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},og=0,Nf=new N,Mr=new jn,Qi=new Fe,Ko=new N,Ra=new N,lg=new N,cg=new jn,Uf=new N(1,0,0),Ff=new N(0,1,0),Of=new N(0,0,1),kf={type:"added"},hg={type:"removed"},Sr={type:"childadded",child:null},Gh={type:"childremoved",child:null},Hh=!0,Vh=!0,Nn=class n extends _i{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:og++}),this.uuid=cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new N,e=new Fi,i=new jn,s=new N(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Fe},normalMatrix:{value:new ee}}),this.matrix=new Fe,this.matrixWorld=new Fe,this.matrixAutoUpdate=Hh,this.matrixWorldAutoUpdate=Vh,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.multiply(Mr),this}rotateOnWorldAxis(t,e){return Mr.setFromAxisAngle(t,e),this.quaternion.premultiply(Mr),this}rotateX(t){return this.rotateOnAxis(Uf,t)}rotateY(t){return this.rotateOnAxis(Ff,t)}rotateZ(t){return this.rotateOnAxis(Of,t)}translateOnAxis(t,e){return Nf.copy(t).applyQuaternion(this.quaternion),this.position.add(Nf.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uf,t)}translateY(t){return this.translateOnAxis(Ff,t)}translateZ(t){return this.translateOnAxis(Of,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Qi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ko.copy(t):Ko.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Qi.lookAt(Ra,Ko,this.up):Qi.lookAt(Ko,Ra,this.up),this.quaternion.setFromRotationMatrix(Qi),s&&(Qi.extractRotation(s.matrixWorld),Mr.setFromRotationMatrix(Qi),this.quaternion.premultiply(Mr.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(qt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(kf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null):qt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(hg),Gh.child=t,this.dispatchEvent(Gh),Gh.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Qi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Qi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Qi),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(kf),Sr.child=t,this.dispatchEvent(Sr),Sr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,t,lg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ra,cg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Hh=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Ni('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Vh=t}};Nn.DEFAULT_UP=new N(0,1,0);var Sn=class extends Nn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ug={type:"move"},Hr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Sn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Sn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Sn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let p=e.getJointPose(_,i),m=this._getHandJoint(c,_);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Sn;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},pi={h:0,s:0,l:0},qs={h:0,s:0,l:0};function Wh(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var le=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Xu(t,1),e=ae(e,0,1),i=ae(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wh(a,r,t+1/3),this.g=Wh(a,r,t),this.b=Wh(a,r,t-1/3)}return Se.colorSpaceToWorking(this,s),this}setStyle(t,e=dn){function i(r){r!==void 0&&parseFloat(r)<1&&Yt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Yt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Yt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let i=Zp[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Yt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}copyLinearToSRGB(t){return this.r=Nr(t.r),this.g=Nr(t.g),this.b=Nr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return Se.workingToColorSpace(Ln.copy(this),t),Math.round(ae(Ln.r*255,0,255))*65536+Math.round(ae(Ln.g*255,0,255))*256+Math.round(ae(Ln.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.workingToColorSpace(Ln.copy(this),e);let i=Ln.r,s=Ln.g,r=Ln.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.workingToColorSpace(Ln.copy(this),e),t.r=Ln.r,t.g=Ln.g,t.b=Ln.b,t}getStyle(t=dn){Se.workingToColorSpace(Ln.copy(this),t);let e=Ln.r,i=Ln.g,s=Ln.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(pi),this.setHSL(pi.h+t,pi.s+e,pi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(pi),t.getHSL(qs),pi.s===0&&(pi.h=qs.h),qs.s===0&&(qs.h=pi.h);let i=Fa(pi.h,qs.h,e),s=Fa(pi.s,qs.s,e),r=Fa(pi.l,qs.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ln=new le;le.NAMES=Zp;var Ms=class extends Nn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fi,this.environmentIntensity=1,this.environmentRotation=new Fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},mi=new N,ts=new N,Xh=new N,es=new N,wr=new N,Tr=new N,Bf=new N,qh=new N,Yh=new N,$h=new N,Zh=new We,Jh=new We,Kh=new We,Wa=class n{constructor(t=new N,e=new N,i=new N){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),mi.subVectors(t,e),s.cross(mi);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){mi.subVectors(s,e),ts.subVectors(i,e),Xh.subVectors(t,e);let a=mi.dot(mi),o=mi.dot(ts),l=mi.dot(Xh),c=ts.dot(ts),h=ts.dot(Xh),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,g=(a*h-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,es)===null?!1:es.x>=0&&es.y>=0&&es.x+es.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,es)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,es.x),l.addScaledVector(a,es.y),l.addScaledVector(o,es.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return Zh.setScalar(0),Jh.setScalar(0),Kh.setScalar(0),Zh.fromBufferAttribute(t,e),Jh.fromBufferAttribute(t,i),Kh.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zh,r.x),a.addScaledVector(Jh,r.y),a.addScaledVector(Kh,r.z),a}static isFrontFacing(t,e,i,s){return mi.subVectors(i,e),ts.subVectors(t,e),mi.cross(ts).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return mi.subVectors(this.c,this.b),ts.subVectors(this.a,this.b),mi.cross(ts).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;wr.subVectors(s,i),Tr.subVectors(r,i),qh.subVectors(t,i);let l=wr.dot(qh),c=Tr.dot(qh);if(l<=0&&c<=0)return e.copy(i);Yh.subVectors(t,s);let h=wr.dot(Yh),u=Tr.dot(Yh);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(wr,a);$h.subVectors(t,r);let f=wr.dot($h),g=Tr.dot($h);if(g>=0&&f<=g)return e.copy(r);let _=f*c-l*g;if(_<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(Tr,o);let p=h*g-f*u;if(p<=0&&u-h>=0&&f-g>=0)return Bf.subVectors(r,s),o=(u-h)/(u-h+(f-g)),e.copy(s).addScaledVector(Bf,o);let m=1/(p+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(wr,a).addScaledVector(Tr,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Oi=class{constructor(t=new N(1/0,1/0,1/0),e=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(gi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(gi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=gi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,gi):gi.fromBufferAttribute(r,a),gi.applyMatrix4(t.matrixWorld),this.expandByPoint(gi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),jo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jo.copy(i.boundingBox)),jo.applyMatrix4(t.matrixWorld),this.union(jo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,gi),gi.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(Pa),Qo.subVectors(this.max,Pa),Ar.subVectors(t.a,Pa),Er.subVectors(t.b,Pa),Rr.subVectors(t.c,Pa),!jh(dg,Ar,Er,Rr,Qo)))return!1;ys.subVectors(Er,Ar),vs.subVectors(Rr,Er),Ys.subVectors(Ar,Rr);let e=[0,-ys.z,ys.y,0,-vs.z,vs.y,0,-Ys.z,Ys.y,ys.z,0,-ys.x,vs.z,0,-vs.x,Ys.z,0,-Ys.x,-ys.y,ys.x,0,-vs.y,vs.x,0,-Ys.y,Ys.x,0];return jh(e,Ar,Er,Rr,Qo)?(tl.crossVectors(ys,vs),e=[tl.x,tl.y,tl.z],jh(e,Ar,Er,Rr,Qo)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,gi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(gi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ns[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ns[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ns[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ns[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ns[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ns[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ns[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ns[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ns),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ns=[new N,new N,new N,new N,new N,new N,new N,new N],gi=new N,jo=new Oi,Ar=new N,Er=new N,Rr=new N,ys=new N,vs=new N,Ys=new N,Pa=new N,Qo=new N,tl=new N,$s=new N,dg=[1,0,0,0,1,0,0,0,1];function jh(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){$s.fromArray(n,r);let o=s.x*Math.abs($s.x)+s.y*Math.abs($s.y)+s.z*Math.abs($s.z),l=t.dot($s),c=e.dot($s),h=i.dot($s);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var cn=new N,el=new nt,fg=0,xi=class extends _i{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:fg++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Hp,this.updateRanges=[],this.gpuType=si,this.version=0,this._normalizationScale=t!==void 0?qu(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)el.fromBufferAttribute(this,e),el.applyMatrix3(t),this.setXY(e,el.x,el.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix3(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyMatrix4(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.applyNormalMatrix(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)cn.fromBufferAttribute(this,e),cn.transformDirection(t),this.setXYZ(e,cn.x,cn.y,cn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Yp(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):$p(t,this.array)}};var Xa=class extends xi{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var qa=class extends xi{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var _e=class extends xi{constructor(t,e,i){super(new Float32Array(t),e,i)}},pg=new Oi,Ca=new N,Qh=new N,Ss=class{constructor(t=new N,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):pg.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ca.subVectors(t,this.center);let e=Ca.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ca,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Qh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ca.copy(t.center).add(Qh)),this.expandByPoint(Ca.copy(t.center).sub(Qh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},mg=0,oi=new Fe,tu=new Nn,Pr=new N,Kn=new Oi,Ia=new Oi,Ii=new N,nl=new N,il=new N,wn=class n extends _i{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:mg++}),this.uuid=cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(k0(t)?qa:Xa)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ee().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return oi.makeRotationFromQuaternion(t),this.applyMatrix4(oi),this}rotateX(t){return oi.makeRotationX(t),this.applyMatrix4(oi),this}rotateY(t){return oi.makeRotationY(t),this.applyMatrix4(oi),this}rotateZ(t){return oi.makeRotationZ(t),this.applyMatrix4(oi),this}translate(t,e,i){return oi.makeTranslation(t,e,i),this.applyMatrix4(oi),this}scale(t,e,i){return oi.makeScale(t,e,i),this.applyMatrix4(oi),this}lookAt(t){return tu.lookAt(t),tu.updateMatrix(),this.applyMatrix4(tu.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pr).negate(),this.translate(Pr.x,Pr.y,Pr.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new _e(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Yt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Oi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Kn.setFromBufferAttribute(r),this.morphTargetsRelative?(nl.addVectors(this.boundingBox.min,Kn.min),il.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(nl),this.boundingBox.expandByPoint(il)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){qt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(t){let i=this.boundingSphere.center;if(Kn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ia.setFromBufferAttribute(o),this.morphTargetsRelative?(nl.addVectors(Kn.min,Ia.min),il.addVectors(Kn.max,Ia.max),Kn.expandByPoint(nl),Kn.expandByPoint(il)):(Kn.expandByPoint(Ia.min),Kn.expandByPoint(Ia.max))}Kn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Ii.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Ii));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ii.fromBufferAttribute(o,c),l&&(Pr.fromBufferAttribute(t,c),Ii.add(Pr)),s=Math.max(s,i.distanceToSquared(Ii))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&qt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){qt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new xi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new N,l[I]=new N;let h=new N,u=new N,d=new N,f=new nt,g=new nt,_=new nt,p=new N,m=new N;function y(I,P,L){c[I]=c[P]=c[L]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,L),f.fromBufferAttribute(r,I),g.fromBufferAttribute(r,P),_.fromBufferAttribute(r,L),u.sub(h),d.sub(h),g.sub(f),_.sub(f);let k=1/(g.x*_.y-_.x*g.y);isFinite(k)&&(p.copy(u).multiplyScalar(_.y).addScaledVector(d,-g.y).multiplyScalar(k),m.copy(d).multiplyScalar(g.x).addScaledVector(u,-_.x).multiplyScalar(k),o[I].add(p),o[P].add(p),o[L].add(p),l[I].add(m),l[P].add(m),l[L].add(m))}let M=this.groups;M.length===0&&(M=[{start:0,count:t.count}]);for(let I=0,P=M.length;I<P;++I){let L=M[I],k=L.start,U=L.count;for(let G=k,W=Math.min(t.count,k+U);G<W;G+=3)y(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new N,S=new N,b=new N,x=new N;function w(I){b.fromBufferAttribute(s,I),x.copy(b);let P=o[I];v.copy(P),v.sub(b.multiplyScalar(b.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),S.crossVectors(x,P);let k=S.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,k)}for(let I=0,P=i.count;I<P;++I)c[I]&&w(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new xi(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new N,r=new N,a=new N,o=new N,l=new N,c=new N,h=new N,u=new N;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),_=t.getX(d+1),p=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,p),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,p),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ii.fromBufferAttribute(t,e),Ii.normalize(),t.setXYZ(e,Ii.x,Ii.y,Ii.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,g=0;for(let _=0,p=l.length;_<p;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let m=0;m<h;m++)d[g++]=c[f++]}return new xi(d,h,u)}if(this.index===null)return Yt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var eu=new N,gg=new N,xg=new ee,Dn=class{constructor(t=new N(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=eu.subVectors(i,e).cross(gg.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(eu),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||xg.getNormalMatrix(t),s=this.coplanarPoint(eu).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},_g=0,rs=class extends _i{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_g++}),this.uuid=cr(),this.name="",this.type="Material",this.blending=na,this.side=Ps,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Su,this.blendDst=wu,this.blendEquation=ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new le(0,0,0),this.blendAlpha=0,this.depthFunc=Ur,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Fp,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Tl,this.stencilZFail=Tl,this.stencilZPass=Tl,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Yt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Yt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new le().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Dn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new nt().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new nt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var is=new N,nu=new N,sl=new N,rl=new N,js=class{constructor(t=new N,e=new N(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,is)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=is.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(is.copy(this.origin).addScaledVector(this.direction,e),is.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){nu.copy(t).add(e).multiplyScalar(.5),sl.copy(e).sub(t).normalize(),rl.copy(this.origin).sub(nu);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sl),o=rl.dot(this.direction),l=-rl.dot(sl),c=rl.lengthSq(),h=Math.abs(1-a*a),u,d,f,g;if(h>0)if(u=a*l-o,d=a*o-l,g=r*h,u>=0)if(d>=-g)if(d<=g){let _=1/h;u*=_,d*=_,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(nu).addScaledVector(sl,d),f}intersectSphere(t,e){if(t.radius<0)return null;is.subVectors(t.center,this.origin);let i=is.dot(this.direction),s=is.dot(is)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,is)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,g=e.x-a.x,_=e.y-a.y,p=e.z-a.z,m=i.x-a.x,y=i.y-a.y,M=i.z-a.z,v=Math.abs(l),S=Math.abs(c),b=Math.abs(h),x,w,I,P,L,k,U,G,W,$,V,tt;if(v>=S&&v>=b?(I=l,k=u,W=g,tt=m,l>=0?(x=c,w=h,P=d,L=f,U=_,G=p,$=y,V=M):(x=h,w=c,P=f,L=d,U=p,G=_,$=M,V=y)):S>=b?(I=c,k=d,W=_,tt=y,c>=0?(x=h,w=l,P=f,L=u,U=p,G=g,$=M,V=m):(x=l,w=h,P=u,L=f,U=g,G=p,$=m,V=M)):(I=h,k=f,W=p,tt=M,h>=0?(x=l,w=c,P=u,L=d,U=g,G=_,$=m,V=y):(x=c,w=l,P=d,L=u,U=_,G=g,$=y,V=m)),I===0)return null;let q=x/I,et=w/I,mt=1/I,Ct=P-q*k,ne=L-et*k,Z=U-q*W,Mt=G-et*W,Lt=$-q*tt,zt=V-et*tt,St=Lt*Mt-zt*Z,Gt=Ct*zt-ne*Lt,Xe=Z*ne-Mt*Ct;if(s){if(St<0||Gt<0||Xe<0)return null}else if((St<0||Gt<0||Xe<0)&&(St>0||Gt>0||Xe>0))return null;let Wt=St+Gt+Xe;if(Wt===0)return null;let ue=mt*(St*k+Gt*W+Xe*tt);return(Wt>0?ue<0:ue>0)?null:this.at(ue/Wt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ti=class extends rs{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},zf=new Fe,Zs=new js,al=new Ss,Gf=new N,ol=new N,ll=new N,cl=new N,Hf=new N,Vf=new N,Wf=new N,hl=new nt,ul=new nt,dl=new nt,iu=new We,fl=new We,Xf=new N,pl=new N,ve=class extends Nn{constructor(t=new wn,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){fl.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(iu.fromBufferAttribute(a[c],e),o?fl.addScaledVector(iu,u):fl.addScaledVector(iu.sub(i),u))}i.add(fl)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),al.copy(i.boundingSphere),al.applyMatrix4(r),Zs.copy(t.ray).recast(t.near),!(al.containsPoint(Zs.origin)===!1&&(Zs.intersectSphere(al,Gf)===null||Zs.origin.distanceToSquared(Gf)>(t.far-t.near)**2))&&(zf.copy(r).invert(),Zs.copy(t.ray).applyMatrix4(zf),!(i.boundingBox!==null&&Zs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Zs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=o.getX(v),x=o.getX(v+1),w=o.getX(v+2);s=ml(this,m,t,i,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=o.getX(p),M=o.getX(p+1),v=o.getX(p+2);s=ml(this,a,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,_=d.length;g<_;g++){let p=d[g],m=a[p.materialIndex],y=Math.max(p.start,f.start),M=Math.min(l.count,Math.min(p.start+p.count,f.start+f.count));for(let v=y,S=M;v<S;v+=3){let b=v,x=v+1,w=v+2;s=ml(this,m,t,i,c,h,u,b,x,w),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=p.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let p=g,m=_;p<m;p+=3){let y=p,M=p+1,v=p+2;s=ml(this,a,t,i,c,h,u,y,M,v),s&&(s.faceIndex=Math.floor(p/3),e.push(s))}}}};function yg(n,t,e,i,s,r,a,o){let l;if(t.side===Tn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Ps,o),l===null)return null;pl.copy(o),pl.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(pl);return c<e.near||c>e.far?null:{distance:c,point:pl.clone(),object:n}}function ml(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ol),n.getVertexAttribute("position",l,ll),n.getVertexAttribute("position",c,cl);let h=yg(n,t,e,i,ol,ll,cl,Xf);if(h){let u=new N;Wa.getBarycoord(Xf,ol,ll,cl,u),s&&(n.getVertexAttribute("uv",o,hl),n.getVertexAttribute("uv",l,ul),n.getVertexAttribute("uv",c,dl),h.uv=new nt().addScaledVector(hl,u.x).addScaledVector(ul,u.y).addScaledVector(dl,u.z)),r&&(n.getVertexAttribute("uv1",o,hl),n.getVertexAttribute("uv1",l,ul),n.getVertexAttribute("uv1",c,dl),h.uv1=new nt().addScaledVector(hl,u.x).addScaledVector(ul,u.y).addScaledVector(dl,u.z)),a&&(n.getVertexAttribute("normal",o,Hf),n.getVertexAttribute("normal",l,Vf),n.getVertexAttribute("normal",c,Wf),h.normal=new N().addScaledVector(Hf,u.x).addScaledVector(Vf,u.y).addScaledVector(Wf,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new N,materialIndex:0};Wa.getNormal(ol,ll,cl,d.normal),h.face=d,h.barycoord=u}return h}var Ya=class extends Bn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=Je,h=Je,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ws=class extends xi{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Cr=new Fe,qf=new Fe,gl=[],Yf=new Oi,vg=new Fe,La=new ve,Da=new Ss,$a=class extends ve{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new ws(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,vg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Oi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Yf.copy(t.boundingBox).applyMatrix4(Cr),this.boundingBox.union(Yf)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new Ss),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Cr),Da.copy(t.boundingSphere).applyMatrix4(Cr),this.boundingSphere.union(Da)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(La.geometry=this.geometry,La.material=this.material,La.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Da.copy(this.boundingSphere),Da.applyMatrix4(i),t.ray.intersectsSphere(Da)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,Cr),qf.multiplyMatrices(i,Cr),La.matrixWorld=qf,La.raycast(t,gl);for(let a=0,o=gl.length;a<o;a++){let l=gl[a];l.instanceId=r,l.object=this,e.push(l)}gl.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new ws(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Ya(new Float32Array(s*this.count),s,this.count,hc,si));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Js=new Ss,bg=new nt(.5,.5),xl=new N,Ts=class{constructor(t=new Dn,e=new Dn,i=new Dn,s=new Dn,r=new Dn,a=new Dn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=li,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],g=r[8],_=r[9],p=r[10],m=r[11],y=r[12],M=r[13],v=r[14],S=r[15];if(s[0].setComponents(c-a,f-h,m-g,S-y).normalize(),s[1].setComponents(c+a,f+h,m+g,S+y).normalize(),s[2].setComponents(c+o,f+u,m+_,S+M).normalize(),s[3].setComponents(c-o,f-u,m-_,S-M).normalize(),i)s[4].setComponents(l,d,p,v).normalize(),s[5].setComponents(c-l,f-d,m-p,S-v).normalize();else if(s[4].setComponents(c-l,f-d,m-p,S-v).normalize(),e===li)s[5].setComponents(c+l,f+d,m+p,S+v).normalize();else if(e===Or)s[5].setComponents(l,d,p,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Js.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);let e=bg.distanceTo(t.center);return Js.radius=.7071067811865476+e,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xl.x=s.normal.x>0?t.max.x:t.min.x,xl.y=s.normal.y>0?t.max.y:t.min.y,xl.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xl)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},$f=new Fe,kl=class n{constructor(){this.coordinateSystem=li,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];$f.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ts),i[s].setFromProjectionMatrix($f,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ts),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Za=class extends Bn{constructor(t=[],e=ls,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},as=class extends Bn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class extends Bn{constructor(t,e,i=vi,s,r,a,o=Je,l=Je,c,h=Ui,u=1){if(h!==Ui&&h!==zi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new zr(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Ja=class extends os{constructor(t,e=vi,i=ls,s,r,a=Je,o=Je,l,c=Ui){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ka=class extends Bn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},zn=class n extends wn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;g("z","y","x",-1,-1,i,e,t,a,r,0),g("z","y","x",1,-1,i,e,-t,a,r,1),g("x","z","y",1,1,t,i,e,s,a,2),g("x","z","y",1,-1,t,i,-e,s,a,3),g("x","y","z",1,-1,t,e,i,s,r,4),g("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2));function g(_,p,m,y,M,v,S,b,x,w,I){let P=v/x,L=S/w,k=v/2,U=S/2,G=b/2,W=x+1,$=w+1,V=0,tt=0,q=new N;for(let et=0;et<$;et++){let mt=et*L-U;for(let Ct=0;Ct<W;Ct++){let ne=Ct*P-k;q[_]=ne*y,q[p]=mt*M,q[m]=G,c.push(q.x,q.y,q.z),q[_]=0,q[p]=0,q[m]=b>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/x),u.push(1-et/w),V+=1}}for(let et=0;et<w;et++)for(let mt=0;mt<x;mt++){let Ct=d+mt+W*et,ne=d+mt+W*(et+1),Z=d+(mt+1)+W*(et+1),Mt=d+(mt+1)+W*et;l.push(Ct,ne,Mt),l.push(ne,Z,Mt),tt+=6}o.addGroup(f,tt,I),f+=tt,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var ja=class n extends wn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new N,h=new nt;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("normal",new _e(o,3)),this.setAttribute("uv",new _e(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Qs=class n extends wn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],g=0,_=[],p=i/2,m=0;y(),a===!1&&(t>0&&M(!0),e>0&&M(!1)),this.setIndex(h),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function y(){let v=new N,S=new N,b=0,x=(e-t)/i;for(let w=0;w<=r;w++){let I=[],P=w/r,L=P*(e-t)+t;for(let k=0;k<=s;k++){let U=k/s,G=U*l+o,W=Math.sin(G),$=Math.cos(G);S.x=L*W,S.y=-P*i+p,S.z=L*$,u.push(S.x,S.y,S.z),v.set(W,x,$).normalize(),d.push(v.x,v.y,v.z),f.push(U,1-P),I.push(g++)}_.push(I)}for(let w=0;w<s;w++)for(let I=0;I<r;I++){let P=_[I][w],L=_[I+1][w],k=_[I+1][w+1],U=_[I][w+1];(t>0||I!==0)&&(h.push(P,L,U),b+=3),(e>0||I!==r-1)&&(h.push(L,k,U),b+=3)}c.addGroup(m,b,0),m+=b}function M(v){let S=g,b=new nt,x=new N,w=0,I=v===!0?t:e,P=v===!0?1:-1;for(let k=1;k<=s;k++)u.push(0,p*P,0),d.push(0,P,0),f.push(.5,.5),g++;let L=g;for(let k=0;k<=s;k++){let G=k/s*l+o,W=Math.cos(G),$=Math.sin(G);x.x=I*$,x.y=p*P,x.z=I*W,u.push(x.x,x.y,x.z),d.push(0,P,0),b.x=W*.5+.5,b.y=$*.5*P+.5,f.push(b.x,b.y),g++}for(let k=0;k<s;k++){let U=S+k,G=L+k;v===!0?h.push(G,G+1,U):h.push(G+1,G,U),w+=3}c.addGroup(m,w,v===!0?1:2),m+=w}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ei=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Yt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new nt:new N);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new N,s=[],r=[],a=[],o=new N,l=new Fe;for(let f=0;f<=t;f++){let g=f/t;s[f]=this.getTangentAt(g,new N)}r[0]=new N,a[0]=new N;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let g=Math.acos(ae(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,g))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(ae(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let g=1;g<=t;g++)r[g].applyMatrix4(l.makeRotationAxis(s[g],f*g)),a[g].crossVectors(s[g],r[g])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Vr=class extends ei{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new nt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bl=class extends Vr{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function $u(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Zf=new N,Jf=new N,su=new $u,ru=new $u,au=new $u,Wr=class extends ei{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new N){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Jf.subVectors(s[0],s[1]).add(s[0]),c=Jf);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Zf.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Zf),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(u),f),_=Math.pow(u.distanceToSquared(d),f),p=Math.pow(d.distanceToSquared(h),f);_<1e-4&&(_=1),g<1e-4&&(g=_),p<1e-4&&(p=_),su.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,g,_,p),ru.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,g,_,p),au.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,g,_,p)}else this.curveType==="catmullrom"&&(su.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),ru.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),au.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(su.calc(l),ru.calc(l),au.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new N().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Kf(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Mg(n,t){let e=1-n;return e*e*t}function Sg(n,t){return 2*(1-n)*n*t}function wg(n,t){return n*n*t}function Oa(n,t,e,i){return Mg(n,t)+Sg(n,e)+wg(n,i)}function Tg(n,t){let e=1-n;return e*e*e*t}function Ag(n,t){let e=1-n;return 3*e*e*n*t}function Eg(n,t){return 3*(1-n)*n*n*t}function Rg(n,t){return n*n*n*t}function ka(n,t,e,i,s){return Tg(n,t)+Ag(n,e)+Eg(n,i)+Rg(n,s)}var Qa=class extends ei{constructor(t=new nt,e=new nt,i=new nt,s=new nt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zl=class extends ei{constructor(t=new N,e=new N,i=new N,s=new N){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ka(t,s.x,r.x,a.x,o.x),ka(t,s.y,r.y,a.y,o.y),ka(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},to=class extends ei{constructor(t=new nt,e=new nt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new nt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new nt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Gl=class extends ei{constructor(t=new N,e=new N){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new N){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new N){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},eo=class extends ei{constructor(t=new nt,e=new nt,i=new nt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new nt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},no=class extends ei{constructor(t=new N,e=new N,i=new N){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new N){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(Oa(t,s.x,r.x,a.x),Oa(t,s.y,r.y,a.y),Oa(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},io=class extends ei{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new nt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Kf(o,l.x,c.x,h.x,u.x),Kf(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new nt().fromArray(s))}return this}},Hl=Object.freeze({__proto__:null,ArcCurve:Bl,CatmullRomCurve3:Wr,CubicBezierCurve:Qa,CubicBezierCurve3:zl,EllipseCurve:Vr,LineCurve:to,LineCurve3:Gl,QuadraticBezierCurve:eo,QuadraticBezierCurve3:no,SplineCurve:io}),Vl=class extends ei{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Hl[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Hl[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},so=class extends Vl{constructor(t){super(),this.type="Path",this.currentPoint=new nt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new to(this.currentPoint.clone(),new nt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new eo(this.currentPoint.clone(),new nt(t,e),new nt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new Qa(this.currentPoint.clone(),new nt(t,e),new nt(i,s),new nt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new io(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Vr(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},tr=class extends so{constructor(t){super(t),this.uuid=cr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new so().fromJSON(s))}return this}};function Pg(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Jp(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=Ng(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],g=n[d+1];f<o&&(o=f),g<l&&(l=g),f>h&&(h=f),g>u&&(u=g)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return ro(r,a,e,o,l,c,0),a}function Jp(n,t,e,i,s){let r;if(s===Xg(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=jf(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=jf(a/i|0,n[a],n[a+1],r);return r&&Xr(r,r.next)&&(oo(r),r=r.next),r}function er(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Xr(e,e.next)||Ze(e.prev,e,e.next)===0)){if(oo(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function ro(n,t,e,i,s,r,a){if(!n)return;!a&&r&&Bg(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?Ig(n,i,s,r):Cg(n)){t.push(l.i,n.i,c.i),oo(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=Lg(er(n),t),ro(n,t,e,i,s,r,2)):a===2&&Dg(n,t,e,i,s,r):ro(er(n),t,e,i,s,r,1);break}}}function Cg(n){let t=n.prev,e=n,i=n.next;if(Ze(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),g=i.next;for(;g!==t;){if(g.x>=h&&g.x<=d&&g.y>=u&&g.y<=f&&Na(s,o,r,l,a,c,g.x,g.y)&&Ze(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Ig(n,t,e,i){let s=n.prev,r=n,a=n.next;if(Ze(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),g=Math.min(h,u,d),_=Math.max(o,l,c),p=Math.max(h,u,d),m=du(f,g,t,e,i),y=du(_,p,t,e,i),M=n.prevZ,v=n.nextZ;for(;M&&M.z>=m&&v&&v.z<=y;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Na(o,h,l,u,c,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0||(M=M.prevZ,v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Na(o,h,l,u,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;M&&M.z>=m;){if(M.x>=f&&M.x<=_&&M.y>=g&&M.y<=p&&M!==s&&M!==a&&Na(o,h,l,u,c,d,M.x,M.y)&&Ze(M.prev,M,M.next)>=0)return!1;M=M.prevZ}for(;v&&v.z<=y;){if(v.x>=f&&v.x<=_&&v.y>=g&&v.y<=p&&v!==s&&v!==a&&Na(o,h,l,u,c,d,v.x,v.y)&&Ze(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function Lg(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Xr(i,s)&&jp(i,e,e.next,s)&&ao(i,s)&&ao(s,i)&&(t.push(i.i,e.i,s.i),oo(e),oo(e.next),e=n=s),e=e.next}while(e!==n);return er(e)}function Dg(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hg(a,o)){let l=Qp(a,o);a=er(a,a.next),l=er(l,l.next),ro(a,t,e,i,s,r,0),ro(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Ng(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=Jp(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(Gg(c))}s.sort(Ug);for(let r=0;r<s.length;r++)e=Fg(s[r],e);return e}function Ug(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function Fg(n,t){let e=Og(n,t);if(!e)return t;let i=Qp(e,n);return er(i,i.next),er(e,e.next)}function Og(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Xr(n,e))return e;do{if(Xr(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&Kp(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);ao(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&kg(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function kg(n,t){return Ze(n.prev,n,t.prev)<0&&Ze(t.next,n,n.next)<0}function Bg(n,t,e,i){let s=n;do s.z===0&&(s.z=du(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,zg(s)}function zg(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function du(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function Gg(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Kp(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Na(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&Kp(n,t,e,i,s,r,a,o)}function Hg(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!Vg(n,t)&&(ao(n,t)&&ao(t,n)&&Wg(n,t)&&(Ze(n.prev,n,t.prev)||Ze(n,t.prev,t))||Xr(n,t)&&Ze(n.prev,n,n.next)>0&&Ze(t.prev,t,t.next)>0)}function Ze(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Xr(n,t){return n.x===t.x&&n.y===t.y}function jp(n,t,e,i){let s=yl(Ze(n,t,e)),r=yl(Ze(n,t,i)),a=yl(Ze(e,i,n)),o=yl(Ze(e,i,t));return!!(s!==r&&a!==o||s===0&&_l(n,e,t)||r===0&&_l(n,i,t)||a===0&&_l(e,n,i)||o===0&&_l(e,t,i))}function _l(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function yl(n){return n>0?1:n<0?-1:0}function Vg(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&jp(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function ao(n,t){return Ze(n.prev,n,n.next)<0?Ze(n,t,n.next)>=0&&Ze(n,n.prev,t)>=0:Ze(n,t,n.prev)<0||Ze(n,n.next,t)<0}function Wg(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Qp(n,t){let e=fu(n.i,n.x,n.y),i=fu(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function jf(n,t,e,i){let s=fu(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function oo(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function fu(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Xg(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var pu=class{static triangulate(t,e,i=2){return Pg(t,e,i)}},Ks=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Qf(t),tp(i,t);let a=t.length;e.forEach(Qf);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,tp(i,e[l]);let o=pu.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function Qf(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function tp(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var qr=class n extends wn{constructor(t=new tr([new nt(.5,.5),new nt(-.5,.5),new nt(-.5,-.5),new nt(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new _e(s,3)),this.setAttribute("uv",new _e(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,g=e.bevelSize!==void 0?e.bevelSize:f-.1,_=e.bevelOffset!==void 0?e.bevelOffset:0,p=e.bevelSegments!==void 0?e.bevelSegments:3,m=e.extrudePath,y=e.UVGenerator!==void 0?e.UVGenerator:qg,M,v=!1,S,b,x,w;if(m){M=m.getSpacedPoints(h),v=!0,d=!1;let Q=m.isCatmullRomCurve3?m.closed:!1;S=m.computeFrenetFrames(h,Q),b=new N,x=new N,w=new N}d||(p=0,f=0,g=0,_=0);let I=o.extractPoints(c),P=I.shape,L=I.holes;!Ks.isClockWise(P)&&(P=P.reverse());for(let Q=0,ft=L.length;Q<ft;Q++){let ht=L[Q];Ks.isClockWise(ht)&&(L[Q]=ht.reverse())}function U(Q){let ht=10000000000000001e-36,It=Q[0];for(let vt=1;vt<=Q.length;vt++){let ie=vt%Q.length,kt=Q[ie],pe=kt.x-It.x,be=kt.y-It.y,Pe=pe*pe+be*be,F=Math.max(Math.abs(kt.x),Math.abs(kt.y),Math.abs(It.x),Math.abs(It.y)),an=ht*F*F;if(Pe<=an){Q.splice(ie,1),vt--;continue}It=kt}}U(P),L.forEach(U);let G=L.length,W=P;for(let Q=0;Q<G;Q++){let ft=L[Q];P=P.concat(ft)}function $(Q,ft,ht){return ft||qt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(ft,ht)}let V=P.length;function tt(Q,ft,ht){let It,vt,ie,kt=Q.x-ft.x,pe=Q.y-ft.y,be=ht.x-Q.x,Pe=ht.y-Q.y,F=kt*kt+pe*pe,an=kt*Pe-pe*be;if(Math.abs(an)>Number.EPSILON){let me=Math.sqrt(F),Be=Math.sqrt(be*be+Pe*Pe),ut=ft.x-pe/me,Ke=ft.y+kt/me,Xt=ht.x-Pe/Be,Qt=ht.y+be/Be,E=((Xt-ut)*Pe-(Qt-Ke)*be)/(kt*Pe-pe*be);It=ut+kt*E-Q.x,vt=Ke+pe*E-Q.y;let T=It*It+vt*vt;if(T<=2)return new nt(It,vt);ie=Math.sqrt(T/2)}else{let me=!1;kt>Number.EPSILON?be>Number.EPSILON&&(me=!0):kt<-Number.EPSILON?be<-Number.EPSILON&&(me=!0):Math.sign(pe)===Math.sign(Pe)&&(me=!0),me?(It=-pe,vt=kt,ie=Math.sqrt(F)):(It=kt,vt=pe,ie=Math.sqrt(F/2))}return new nt(It/ie,vt/ie)}let q=[];for(let Q=0,ft=W.length,ht=ft-1,It=Q+1;Q<ft;Q++,ht++,It++)ht===ft&&(ht=0),It===ft&&(It=0),q[Q]=tt(W[Q],W[ht],W[It]);let et=[],mt,Ct=q.concat();for(let Q=0,ft=G;Q<ft;Q++){let ht=L[Q];mt=[];for(let It=0,vt=ht.length,ie=vt-1,kt=It+1;It<vt;It++,ie++,kt++)ie===vt&&(ie=0),kt===vt&&(kt=0),mt[It]=tt(ht[It],ht[ie],ht[kt]);et.push(mt),Ct=Ct.concat(mt)}let ne;if(p===0)ne=Ks.triangulateShape(W,L);else{let Q=[],ft=[];for(let ht=0;ht<p;ht++){let It=ht/p,vt=f*Math.cos(It*Math.PI/2),ie=g*Math.sin(It*Math.PI/2)+_;for(let kt=0,pe=W.length;kt<pe;kt++){let be=$(W[kt],q[kt],ie);Gt(be.x,be.y,-vt),It===0&&Q.push(be)}for(let kt=0,pe=G;kt<pe;kt++){let be=L[kt];mt=et[kt];let Pe=[];for(let F=0,an=be.length;F<an;F++){let me=$(be[F],mt[F],ie);Gt(me.x,me.y,-vt),It===0&&Pe.push(me)}It===0&&ft.push(Pe)}}ne=Ks.triangulateShape(Q,ft)}let Z=ne.length,Mt=g+_;for(let Q=0;Q<V;Q++){let ft=d?$(P[Q],Ct[Q],Mt):P[Q];v?(x.copy(S.normals[0]).multiplyScalar(ft.x),b.copy(S.binormals[0]).multiplyScalar(ft.y),w.copy(M[0]).add(x).add(b),Gt(w.x,w.y,w.z)):Gt(ft.x,ft.y,0)}for(let Q=1;Q<=h;Q++)for(let ft=0;ft<V;ft++){let ht=d?$(P[ft],Ct[ft],Mt):P[ft];v?(x.copy(S.normals[Q]).multiplyScalar(ht.x),b.copy(S.binormals[Q]).multiplyScalar(ht.y),w.copy(M[Q]).add(x).add(b),Gt(w.x,w.y,w.z)):Gt(ht.x,ht.y,u/h*Q)}for(let Q=p-1;Q>=0;Q--){let ft=Q/p,ht=f*Math.cos(ft*Math.PI/2),It=g*Math.sin(ft*Math.PI/2)+_;for(let vt=0,ie=W.length;vt<ie;vt++){let kt=$(W[vt],q[vt],It);Gt(kt.x,kt.y,u+ht)}for(let vt=0,ie=L.length;vt<ie;vt++){let kt=L[vt];mt=et[vt];for(let pe=0,be=kt.length;pe<be;pe++){let Pe=$(kt[pe],mt[pe],It);v?Gt(Pe.x,Pe.y+M[h-1].y,M[h-1].x+ht):Gt(Pe.x,Pe.y,u+ht)}}}Lt(),zt();function Lt(){let Q=s.length/3;if(d){let ft=0,ht=V*ft;for(let It=0;It<Z;It++){let vt=ne[It];Xe(vt[2]+ht,vt[1]+ht,vt[0]+ht)}ft=h+p*2,ht=V*ft;for(let It=0;It<Z;It++){let vt=ne[It];Xe(vt[0]+ht,vt[1]+ht,vt[2]+ht)}}else{for(let ft=0;ft<Z;ft++){let ht=ne[ft];Xe(ht[2],ht[1],ht[0])}for(let ft=0;ft<Z;ft++){let ht=ne[ft];Xe(ht[0]+V*h,ht[1]+V*h,ht[2]+V*h)}}i.addGroup(Q,s.length/3-Q,0)}function zt(){let Q=s.length/3,ft=0;St(W,ft),ft+=W.length;for(let ht=0,It=L.length;ht<It;ht++){let vt=L[ht];St(vt,ft),ft+=vt.length}i.addGroup(Q,s.length/3-Q,1)}function St(Q,ft){let ht=Q.length;for(;--ht>=0;){let It=ht,vt=ht-1;vt<0&&(vt=Q.length-1);for(let ie=0,kt=h+p*2;ie<kt;ie++){let pe=V*ie,be=V*(ie+1),Pe=ft+It+pe,F=ft+vt+pe,an=ft+vt+be,me=ft+It+be;Wt(Pe,F,an,me)}}}function Gt(Q,ft,ht){l.push(Q),l.push(ft),l.push(ht)}function Xe(Q,ft,ht){ue(Q),ue(ft),ue(ht);let It=s.length/3,vt=y.generateTopUV(i,s,It-3,It-2,It-1);Te(vt[0]),Te(vt[1]),Te(vt[2])}function Wt(Q,ft,ht,It){ue(Q),ue(ft),ue(It),ue(ft),ue(ht),ue(It);let vt=s.length/3,ie=y.generateSideWallUV(i,s,vt-6,vt-3,vt-2,vt-1);Te(ie[0]),Te(ie[1]),Te(ie[3]),Te(ie[1]),Te(ie[2]),Te(ie[3])}function ue(Q){s.push(l[Q*3+0]),s.push(l[Q*3+1]),s.push(l[Q*3+2])}function Te(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Yg(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Hl[s.type]().fromJSON(s)),new n(i,t.options)}},qg={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new nt(r,a),new nt(o,l),new nt(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],g=t[s*3+2],_=t[r*3],p=t[r*3+1],m=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new nt(a,1-l),new nt(c,1-u),new nt(d,1-g),new nt(_,1-m)]:[new nt(o,1-l),new nt(h,1-u),new nt(f,1-g),new nt(p,1-m)]}};function Yg(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var nr=class n extends wn{constructor(t=[new nt(0,-.5),new nt(.5,0),new nt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=ae(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new N,d=new nt,f=new N,g=new N,_=new N,p=0,m=0;for(let y=0;y<=t.length-1;y++)switch(y){case 0:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,_.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:_.normalize(),l.push(_.x,_.y,_.z);break;default:p=t[y+1].x-t[y].x,m=t[y+1].y-t[y].y,f.x=m*1,f.y=-p,f.z=m*0,g.copy(f),f.x+=_.x,f.y+=_.y,f.z+=_.z,f.normalize(),l.push(f.x,f.y,f.z),_.copy(g)}for(let y=0;y<=e;y++){let M=i+y*h*s,v=Math.sin(M),S=Math.cos(M);for(let b=0;b<=t.length-1;b++){u.x=t[b].x*v,u.y=t[b].y,u.z=t[b].x*S,a.push(u.x,u.y,u.z),d.x=y/e,d.y=b/(t.length-1),o.push(d.x,d.y);let x=l[3*b+0]*v,w=l[3*b+1],I=l[3*b+0]*S;c.push(x,w,I)}}for(let y=0;y<e;y++)for(let M=0;M<t.length-1;M++){let v=M+y*t.length,S=v,b=v+t.length,x=v+t.length+1,w=v+1;r.push(S,b,w),r.push(x,w,b)}this.setIndex(r),this.setAttribute("position",new _e(a,3)),this.setAttribute("uv",new _e(o,2)),this.setAttribute("normal",new _e(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var ki=class n extends wn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],_=[],p=[];for(let m=0;m<h;m++){let y=m*d-a;for(let M=0;M<c;M++){let v=M*u-r;g.push(v,-y,0),_.push(0,0,1),p.push(M/o),p.push(1-m/l)}}for(let m=0;m<l;m++)for(let y=0;y<o;y++){let M=y+c*m,v=y+c*(m+1),S=y+1+c*(m+1),b=y+1+c*m;f.push(M,v,b),f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Yr=class n extends wn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new N,g=new nt;for(let _=0;_<=s;_++){for(let p=0;p<=i;p++){let m=r+p/i*a;f.x=u*Math.cos(m),f.y=u*Math.sin(m),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let _=0;_<s;_++){let p=_*(i+1);for(let m=0;m<i;m++){let y=m+p,M=y,v=y+i+1,S=y+i+2,b=y+1;o.push(M,v,b),o.push(v,S,b)}}this.setIndex(o),this.setAttribute("position",new _e(l,3)),this.setAttribute("normal",new _e(c,3)),this.setAttribute("uv",new _e(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var $r=class n extends wn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new N,d=new N,f=[],g=[],_=[],p=[];for(let m=0;m<=i;m++){let y=[],M=m/i,v=a+M*o,S=t*Math.cos(v),b=Math.sqrt(t*t-S*S),x=0;m===0&&a===0?x=.5/e:m===i&&l===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let I=w/e,P=s+I*r;u.x=-b*Math.cos(P),u.y=S,u.z=b*Math.sin(P),g.push(u.x,u.y,u.z),d.copy(u).normalize(),_.push(d.x,d.y,d.z),p.push(I+x,1-M),y.push(c++)}h.push(y)}for(let m=0;m<i;m++)for(let y=0;y<e;y++){let M=h[m][y+1],v=h[m][y],S=h[m+1][y],b=h[m+1][y+1];(m!==0||a>0)&&f.push(M,v,b),(m!==i-1||l<Math.PI)&&f.push(v,S,b)}this.setIndex(f),this.setAttribute("position",new _e(g,3)),this.setAttribute("normal",new _e(_,3)),this.setAttribute("uv",new _e(p,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var ir=class n extends wn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new N,f=new N,g=new N;for(let _=0;_<=i;_++){let p=a+_/i*o;for(let m=0;m<=s;m++){let y=m/s*r;f.x=(t+e*Math.cos(p))*Math.cos(y),f.y=(t+e*Math.cos(p))*Math.sin(y),f.z=e*Math.sin(p),c.push(f.x,f.y,f.z),d.x=t*Math.cos(y),d.y=t*Math.sin(y),g.subVectors(f,d).normalize(),h.push(g.x,g.y,g.z),u.push(m/s),u.push(_/i)}}for(let _=1;_<=i;_++)for(let p=1;p<=s;p++){let m=(s+1)*_+p-1,y=(s+1)*(_-1)+p-1,M=(s+1)*(_-1)+p,v=(s+1)*_+p;l.push(m,y,v),l.push(y,M,v)}this.setIndex(l),this.setAttribute("position",new _e(c,3)),this.setAttribute("normal",new _e(h,3)),this.setAttribute("uv",new _e(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var lo=class n extends wn{constructor(t=new no(new N(-1,-1,0),new N(-1,1,0),new N(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new N,l=new N,c=new nt,h=new N,u=[],d=[],f=[],g=[];_(),this.setIndex(g),this.setAttribute("position",new _e(u,3)),this.setAttribute("normal",new _e(d,3)),this.setAttribute("uv",new _e(f,2));function _(){for(let M=0;M<e;M++)p(M);p(r===!1?e:0),y(),m()}function p(M){h=t.getPointAt(M/e,h);let v=a.normals[M],S=a.binormals[M];for(let b=0;b<=s;b++){let x=b/s*Math.PI*2,w=Math.sin(x),I=-Math.cos(x);l.x=I*v.x+w*S.x,l.y=I*v.y+w*S.y,l.z=I*v.z+w*S.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function m(){for(let M=1;M<=e;M++)for(let v=1;v<=s;v++){let S=(s+1)*(M-1)+(v-1),b=(s+1)*M+(v-1),x=(s+1)*M+v,w=(s+1)*(M-1)+v;g.push(S,b,w),g.push(b,x,w)}}function y(){for(let M=0;M<=e;M++)for(let v=0;v<=s;v++)c.x=M/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Hl[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(ep(s))s.isRenderTargetTexture?(Yt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(ep(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function Un(n){let t={};for(let e=0;e<n.length;e++){let i=hr(n[e]);for(let s in i)t[s]=i[s]}return t}function ep(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function $g(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Zu(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Se.workingColorSpace}var tm={clone:hr,merge:Un},Zg=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ni=class extends rs{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zg,this.fragmentShader=Jg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=hr(t.uniforms),this.uniformsGroups=$g(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new le().setHex(s.value);break;case"v2":this.uniforms[i].value=new nt().fromArray(s.value);break;case"v3":this.uniforms[i].value=new N().fromArray(s.value);break;case"v4":this.uniforms[i].value=new We().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ee().fromArray(s.value);break;case"m4":this.uniforms[i].value=new Fe().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Wl=class extends ni{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},fn=class extends rs{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new le(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var co=class extends rs{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new le(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new le(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ao,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fi,this.combine=rc,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Xl=class extends rs{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Np,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ql=class extends rs{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ir(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function vl(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var As=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},Yl=class extends As{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cu,endingEnd:cu}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case hu:r=t,o=2*e-i;break;case uu:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case hu:a=t,l=2*i-e;break;case uu:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(s-e),_=g*g,p=_*g,m=-d*p+2*d*_-d*g,y=(1+d)*p+(-1.5-2*d)*_+(-.5+d)*g+1,M=(-1-f)*p+(1.5+f)*_+.5*g,v=f*p-f*_;for(let S=0;S!==o;++S)r[S]=m*a[h+S]+y*a[c+S]+M*a[l+S]+v*a[u+S];return r}},$l=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Zl=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jl=class extends As{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let g=(i-e)/(s-e),_=1-g;for(let p=0;p!==o;++p)r[p]=a[c+p]*_+a[l+p]*g;return r}let d=o*2,f=t-1;for(let g=0;g!==o;++g){let _=a[c+g],p=a[l+g],m=f*d+g*2,y=u[m],M=u[m+1],v=t*d+g*2,S=h[v],b=h[v+1],x=jg(i,e,y,S,s);r[g]=em(x,_,M,b,p)}return r}};function em(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Kg(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function jg(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=em(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Kg(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ir(e,this.TimeBufferType),this.values=Ir(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ir(t.times,Array),values:Ir(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),vl(t.settings)&&(i.settings={inTangents:Ir(t.settings.inTangents,Array),outTangents:Ir(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Zl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Jl(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case Ba:e=this.InterpolantFactoryMethodDiscrete;break;case Nl:e=this.InterpolantFactoryMethodLinear;break;case wl:e=this.InterpolantFactoryMethodSmooth;break;case lu:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Yt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ba;case this.InterpolantFactoryMethodLinear:return Nl;case this.InterpolantFactoryMethodSmooth:return wl;case this.InterpolantFactoryMethodBezier:return lu}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;vl(this.settings)&&(np(this.settings.inTangents,t),np(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;vl(this.settings)&&(ip(this.settings.inTangents,t),ip(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(qt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(qt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){qt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){qt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&z0(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){qt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wl,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){let _=e[u+g];if(_!==e[d+g]||_!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,vl(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function np(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function ip(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Nl;var Es=class extends ii{constructor(t,e,i){super(t,e,i)}};Es.prototype.ValueTypeName="bool";Es.prototype.ValueBufferType=Array;Es.prototype.DefaultInterpolation=Ba;Es.prototype.InterpolantFactoryMethodLinear=void 0;Es.prototype.InterpolantFactoryMethodSmooth=void 0;var Kl=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};Kl.prototype.ValueTypeName="color";var jl=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};jl.prototype.ValueTypeName="number";var Ql=class extends As{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)jn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ho=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new Ql(this.times,this.values,this.getValueSize(),t)}};ho.prototype.ValueTypeName="quaternion";ho.prototype.InterpolantFactoryMethodSmooth=void 0;var Rs=class extends ii{constructor(t,e,i){super(t,e,i)}};Rs.prototype.ValueTypeName="string";Rs.prototype.ValueBufferType=Array;Rs.prototype.DefaultInterpolation=Ba;Rs.prototype.InterpolantFactoryMethodLinear=void 0;Rs.prototype.InterpolantFactoryMethodSmooth=void 0;var tc=class extends ii{constructor(t,e,i,s){super(t,e,i,s)}};tc.prototype.ValueTypeName="vector";var ec=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},nm=new ec,nc=class{constructor(t){this.manager=t!==void 0?t:nm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};nc.DEFAULT_MATERIAL_NAME="__DEFAULT";var Zr=class extends Nn{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new le(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Jr=class extends Zr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new le(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},ou=new Fe,sp=new N,rp=new N,uo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.mapType=Vn,this.map=null,this.mapPass=null,this.matrix=new Fe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ts,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new We(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;sp.setFromMatrixPosition(t.matrixWorld),e.position.copy(sp),rp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(rp),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){ou.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(ou,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===Or||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(ou)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},bl=new N,Ml=new jn,Li=new N,fo=class extends Nn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Fe,this.projectionMatrix=new Fe,this.projectionMatrixInverse=new Fe,this.coordinateSystem=li,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(bl,Ml,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Ml,Li.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(bl,Ml,Li),Li.x===1&&Li.y===1&&Li.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(bl,Ml,Li.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},bs=new N,ap=new nt,op=new nt,Mn=class extends fo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Br*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ua*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Br*2*Math.atan(Math.tan(Ua*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){bs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(bs.x,bs.y).multiplyScalar(-t/bs.z),bs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(bs.x,bs.y).multiplyScalar(-t/bs.z)}getViewSize(t,e){return this.getViewBounds(t,ap,op),e.subVectors(op,ap)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ua*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var mu=class extends uo{constructor(){super(new Mn(90,1,.5,500)),this.isPointLightShadow=!0}},po=class extends Zr{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mu}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},mo=class extends fo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},gu=class extends uo{constructor(){super(new mo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Kr=class extends Zr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Nn.DEFAULT_UP),this.updateMatrix(),this.target=new Nn,this.shadow=new gu}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var jr=class extends wn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Lr=-90,Dr=1,Qr=class extends Nn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Mn(Lr,Dr,t,e);s.layers=this.layers,this.add(s);let r=new Mn(Lr,Dr,t,e);r.layers=this.layers,this.add(r);let a=new Mn(Lr,Dr,t,e);a.layers=this.layers,this.add(a);let o=new Mn(Lr,Dr,t,e);o.layers=this.layers,this.add(o);let l=new Mn(Lr,Dr,t,e);l.layers=this.layers,this.add(l);let c=new Mn(Lr,Dr,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===li)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Or)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let p=!1;t.isWebGLRenderer===!0?p=t.state.buffers.depth.getReversed():p=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=_,t.setRenderTarget(i,5,s),p&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ic=class extends Mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Ju="\\[\\]\\.:\\/",Qg=new RegExp("["+Ju+"]","g"),Ku="[^"+Ju+"]",tx="[^"+Ju.replace("\\.","")+"]",ex=/((?:WC+[\/:])*)/.source.replace("WC",Ku),nx=/(WCOD+)?/.source.replace("WCOD",tx),ix=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ku),sx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ku),rx=new RegExp("^"+ex+nx+ix+sx+"$"),ax=["material","materials","bones","map"],Sl=["__proto__","constructor","prototype"],xu=class{constructor(t,e,i){let s=i||Ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ye=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Qg,"")}static parseTrackName(t){let e=rx.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ax.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Yt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Sl.includes(i)||Sl.includes(e.objectIndex)||Sl.includes(s)||Sl.includes(r)){qt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){qt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){qt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){qt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){qt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){qt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){qt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;qt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){qt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){qt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ye.Composite=xu;Ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ye.prototype.GetterByBindingType=[Ye.prototype._getValue_direct,Ye.prototype._getValue_array,Ye.prototype._getValue_arrayElement,Ye.prototype._getValue_toArray];Ye.prototype.SetterByBindingTypeAndVersioning=[[Ye.prototype._setValue_direct,Ye.prototype._setValue_direct_setNeedsUpdate,Ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_array,Ye.prototype._setValue_array_setNeedsUpdate,Ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_arrayElement,Ye.prototype._setValue_arrayElement_setNeedsUpdate,Ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ye.prototype._setValue_fromArray,Ye.prototype._setValue_fromArray_setNeedsUpdate,Ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var gM=new Float32Array(1);var lp=new Fe,go=class{constructor(t,e,i=0,s=1/0){this.ray=new js(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Gr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):qt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return lp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(lp),this}intersectObject(t,e=!0,i=[]){return _u(t,this,i,e),i.sort(cp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)_u(t[s],this,i,e);return i.sort(cp),i}};function cp(n,t){return n.distance-t.distance}function _u(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)_u(r[a],t,e,!0)}}var ta=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=ae(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(ae(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var id=class id{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};id.prototype.isMatrix2=!0;var yu=id;var xo=class extends _i{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function ju(n,t,e,i){let s=ox(i);switch(e){case Ou:return n*t;case hc:return n*t/s.components*s.byteLength;case uc:return n*t/s.components*s.byteLength;case Is:return n*t*2/s.components*s.byteLength;case dc:return n*t*2/s.components*s.byteLength;case ku:return n*t*3/s.components*s.byteLength;case Mi:return n*t*4/s.components*s.byteLength;case fc:return n*t*4/s.components*s.byteLength;case vo:case bo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Mo:case So:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case mc:case xc:return Math.max(n,16)*Math.max(t,8)/4;case pc:case gc:return Math.max(n,8)*Math.max(t,8)/2;case _c:case yc:case bc:case Mc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case vc:case wo:case Sc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wc:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Tc:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Ac:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ec:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Rc:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Pc:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Cc:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ic:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Lc:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Dc:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Nc:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Uc:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Fc:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Oc:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case kc:case Bc:case zc:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gc:case Hc:return Math.ceil(n/4)*Math.ceil(t/4)*8;case To:case Vc:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function ox(n){switch(n){case Vn:case Du:return{byteLength:1,components:1};case ra:case Nu:case bi:return{byteLength:2,components:1};case lc:case cc:return{byteLength:2,components:4};case vi:case oc:case si:return{byteLength:4,components:1};case Uu:case Fu:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Yt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function wm(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function cx(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)g=n.HALF_FLOAT;else if(h instanceof Uint16Array)g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let g=1;g<d.length;g++){let _=d[f],p=d[g];p.start<=_.start+_.count+1?_.count=Math.max(_.count,p.start+p.count-_.start):(++f,d[f]=p)}d.length=f+1;for(let g=0,_=d.length;g<_;g++){let p=d[g];n.bufferSubData(h,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var hx=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ux=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,dx=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fx=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,px=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mx=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gx=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,xx=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,_x=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,yx=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vx=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,bx=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Mx=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Sx=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,wx=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Tx=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Ax=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ex=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rx=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Px=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Cx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ix=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lx=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Dx=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Nx=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Ux=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fx=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ox=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bx="gl_FragColor = linearToOutputTexel( gl_FragColor );",zx=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Gx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,Hx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Vx=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Wx=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xx=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,qx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Yx=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$x=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jx=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,jx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qx=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,t_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,e_=`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,n_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,a_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,o_=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,l_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,c_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,h_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,u_=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,d_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,f_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,p_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,m_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,g_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,x_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,__=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,y_=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,v_=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,b_=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M_=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,S_=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,w_=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,T_=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,A_=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,E_=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,R_=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,P_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C_=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,I_=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,L_=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,D_=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,N_=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,U_=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,F_=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,O_=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,k_=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,B_=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,z_=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,G_=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H_=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,V_=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,W_=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,X_=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,q_=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Y_=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,$_=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,Z_=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,J_=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,K_=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,j_=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Q_=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ty=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ey=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ny=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,iy=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,sy=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,ry=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,ay=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,oy=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,ly=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,cy=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,hy=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,uy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dy=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,py=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,my=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,gy=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,xy=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,_y=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,yy=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vy=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,by=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,My=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Sy=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,wy=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ty=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ay=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Ey=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Ry=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Py=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Cy=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Iy=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Ly=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Dy=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Ny=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Uy=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Fy=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Oy=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,ky=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,By=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,zy=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Gy=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Hy=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,he={alphahash_fragment:hx,alphahash_pars_fragment:ux,alphamap_fragment:dx,alphamap_pars_fragment:fx,alphatest_fragment:px,alphatest_pars_fragment:mx,aomap_fragment:gx,aomap_pars_fragment:xx,batching_pars_vertex:_x,batching_vertex:yx,begin_vertex:vx,beginnormal_vertex:bx,bsdfs:Mx,iridescence_fragment:Sx,bumpmap_pars_fragment:wx,clipping_planes_fragment:Tx,clipping_planes_pars_fragment:Ax,clipping_planes_pars_vertex:Ex,clipping_planes_vertex:Rx,color_fragment:Px,color_pars_fragment:Cx,color_pars_vertex:Ix,color_vertex:Lx,common:Dx,defaultnormal_vertex:Nx,displacementmap_pars_vertex:Ux,displacementmap_vertex:Fx,emissivemap_fragment:Ox,emissivemap_pars_fragment:kx,colorspace_fragment:Bx,colorspace_pars_fragment:zx,envmap_fragment:Gx,envmap_common_pars_fragment:Hx,envmap_pars_fragment:Vx,envmap_pars_vertex:Wx,envmap_physical_pars_fragment:e_,envmap_vertex:Xx,fog_vertex:qx,fog_pars_vertex:Yx,fog_fragment:$x,fog_pars_fragment:Zx,gradientmap_pars_fragment:Jx,lightmap_pars_fragment:Kx,lights_lambert_fragment:jx,lights_lambert_pars_fragment:Qx,lights_pars_begin:t_,lights_toon_fragment:n_,lights_toon_pars_fragment:i_,lights_phong_fragment:s_,lights_phong_pars_fragment:r_,lights_physical_fragment:a_,lights_physical_pars_fragment:o_,lights_fragment_begin:l_,lights_fragment_maps:c_,lights_fragment_end:h_,lightprobes_pars_fragment:u_,logdepthbuf_fragment:d_,logdepthbuf_pars_fragment:f_,logdepthbuf_pars_vertex:p_,logdepthbuf_vertex:m_,map_fragment:g_,map_pars_fragment:x_,map_particle_fragment:__,map_particle_pars_fragment:y_,metalnessmap_fragment:v_,metalnessmap_pars_fragment:b_,morphinstance_vertex:M_,morphcolor_vertex:S_,morphnormal_vertex:w_,morphtarget_pars_vertex:T_,morphtarget_vertex:A_,normal_fragment_begin:E_,normal_fragment_maps:R_,normal_pars_fragment:P_,normal_pars_vertex:C_,normal_vertex:I_,normalmap_pars_fragment:L_,clearcoat_normal_fragment_begin:D_,clearcoat_normal_fragment_maps:N_,clearcoat_pars_fragment:U_,iridescence_pars_fragment:F_,opaque_fragment:O_,packing:k_,premultiplied_alpha_fragment:B_,project_vertex:z_,dithering_fragment:G_,dithering_pars_fragment:H_,roughnessmap_fragment:V_,roughnessmap_pars_fragment:W_,shadowmap_pars_fragment:X_,shadowmap_pars_vertex:q_,shadowmap_vertex:Y_,shadowmask_pars_fragment:$_,skinbase_vertex:Z_,skinning_pars_vertex:J_,skinning_vertex:K_,skinnormal_vertex:j_,specularmap_fragment:Q_,specularmap_pars_fragment:ty,tonemapping_fragment:ey,tonemapping_pars_fragment:ny,transmission_fragment:iy,transmission_pars_fragment:sy,uv_pars_fragment:ry,uv_pars_vertex:ay,uv_vertex:oy,worldpos_vertex:ly,background_vert:cy,background_frag:hy,backgroundCube_vert:uy,backgroundCube_frag:dy,cube_vert:fy,cube_frag:py,depth_vert:my,depth_frag:gy,distance_vert:xy,distance_frag:_y,equirect_vert:yy,equirect_frag:vy,linedashed_vert:by,linedashed_frag:My,meshbasic_vert:Sy,meshbasic_frag:wy,meshlambert_vert:Ty,meshlambert_frag:Ay,meshmatcap_vert:Ey,meshmatcap_frag:Ry,meshnormal_vert:Py,meshnormal_frag:Cy,meshphong_vert:Iy,meshphong_frag:Ly,meshphysical_vert:Dy,meshphysical_frag:Ny,meshtoon_vert:Uy,meshtoon_frag:Fy,points_vert:Oy,points_frag:ky,shadow_vert:By,shadow_frag:zy,sprite_vert:Gy,sprite_frag:Hy},Co=class extends Qn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Za(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},s=new zn(5,5,5),r=new ni({name:"CubemapFromEquirect",uniforms:hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Tn,blending:rr});r.uniforms.tEquirect.value=e;let a=new ve(s,r),o=e.minFilter;return e.minFilter===or&&(e.minFilter=kn),new Qr(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},qc=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Qr(1,10,null),this._boxMesh=new ve(new zn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===ls||t.mapping===Cs?(this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=im(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sm(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=im(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Yc(n,t,e){return new Co(n,{minFilter:or,generateMipmaps:t,type:bi,colorSpace:za,depthBuffer:e})}function oa(n,t,e){return new ni({name:n,uniforms:t,vertexShader:he.cube_vert,fragmentShader:e,side:Tn,blending:rr,depthTest:!1,depthWrite:!1})}function im(n){return oa(n+"EquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function sm(n){return oa(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Vy=256,rm=256,Wy=512,ad=class{constructor(t){this._cubeMapGenerator=new qc(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Eo(6/r),16),Vy),o=Math.min(2*a,rm),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=Yc(a,!1,!1),i.texture.minFilter=kn);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=Xy());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===ls||t.mapping===Cs?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Eo(s),rm),Wy);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Yc(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function Xy(){return oa("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var At={common:{diffuse:{value:new le(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ee}},envmap:{envMap:{value:null},envMapRotation:{value:new ee},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ee}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ee}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ee},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ee},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ee},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ee}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ee}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ee}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new le(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new le(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0},uvTransform:{value:new ee}},sprite:{diffuse:{value:new le(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ee},alphaMap:{value:null},alphaMapTransform:{value:new ee},alphaTest:{value:0}}},Hi={basic:{uniforms:Un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.fog]),vertexShader:he.meshbasic_vert,fragmentShader:he.meshbasic_frag},lambert:{uniforms:Un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new le(0)},envMapIntensity:{value:1}}]),vertexShader:he.meshlambert_vert,fragmentShader:he.meshlambert_frag},phong:{uniforms:Un([At.common,At.specularmap,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.fog,At.lights,{emissive:{value:new le(0)},specular:{value:new le(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:he.meshphong_vert,fragmentShader:he.meshphong_frag},standard:{uniforms:Un([At.common,At.envmap,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.roughnessmap,At.metalnessmap,At.fog,At.lights,{emissive:{value:new le(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag},toon:{uniforms:Un([At.common,At.aomap,At.lightmap,At.emissivemap,At.bumpmap,At.normalmap,At.displacementmap,At.gradientmap,At.fog,At.lights,{emissive:{value:new le(0)}}]),vertexShader:he.meshtoon_vert,fragmentShader:he.meshtoon_frag},matcap:{uniforms:Un([At.common,At.bumpmap,At.normalmap,At.displacementmap,At.fog,{matcap:{value:null}}]),vertexShader:he.meshmatcap_vert,fragmentShader:he.meshmatcap_frag},points:{uniforms:Un([At.points,At.fog]),vertexShader:he.points_vert,fragmentShader:he.points_frag},dashed:{uniforms:Un([At.common,At.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:he.linedashed_vert,fragmentShader:he.linedashed_frag},depth:{uniforms:Un([At.common,At.displacementmap]),vertexShader:he.depth_vert,fragmentShader:he.depth_frag},normal:{uniforms:Un([At.common,At.bumpmap,At.normalmap,At.displacementmap,{opacity:{value:1}}]),vertexShader:he.meshnormal_vert,fragmentShader:he.meshnormal_frag},sprite:{uniforms:Un([At.sprite,At.fog]),vertexShader:he.sprite_vert,fragmentShader:he.sprite_frag},background:{uniforms:{uvTransform:{value:new ee},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:he.background_vert,fragmentShader:he.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ee}},vertexShader:he.backgroundCube_vert,fragmentShader:he.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:he.cube_vert,fragmentShader:he.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:he.equirect_vert,fragmentShader:he.equirect_frag},distance:{uniforms:Un([At.common,At.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:he.distance_vert,fragmentShader:he.distance_frag},shadow:{uniforms:Un([At.lights,At.fog,{color:{value:new le(0)},opacity:{value:1}}]),vertexShader:he.shadow_vert,fragmentShader:he.shadow_frag}};Hi.physical={uniforms:Un([Hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ee},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ee},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ee},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ee},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ee},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ee},sheen:{value:0},sheenColor:{value:new le(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ee},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ee},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ee},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ee},attenuationDistance:{value:0},attenuationColor:{value:new le(0)},specularColor:{value:new le(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ee},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ee},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ee}}]),vertexShader:he.meshphysical_vert,fragmentShader:he.meshphysical_frag};var Wc={r:0,b:0,g:0},qy=new Fe,Tm=new ee;Tm.set(-1,0,0,0,1,0,0,0,1);function Yy(n,t,e,i,s,r){let a=new le(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,g=null;function _(S){let b=S.isScene===!0?S.background:null;if(b&&b.isTexture){let x=b.mapping;(x===ls||x===Cs||x===_o||x===yo)&&S.backgroundBlurriness>0&&b.isPMREMTexture===!1?b=p(S):b=t.get(b)}return b}function p(S){let b=S.background,x=f.get(S);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(S,x));let w=S.backgroundBlurriness;if(x.texture!==b||x.version!==b.pmremVersion||x.blurriness!==w){let I=b.image;if(!(I&&(b.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;g===null&&(g=new ad(n)),x.renderTarget=g.fromTexture(b,w,x.renderTarget),x.texture!==b&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),b.addEventListener("dispose",x.onTextureDispose),x.texture=b),x.version=b.pmremVersion,x.blurriness=w}return x.renderTarget.texture}function m(S){let b=!1,x=_(S);x===null?M(a,o):x&&x.isColor&&(M(x,1),b=!0);let w=n.xr.getEnvironmentBlendMode();w==="additive"?e.buffers.color.setClear(0,0,0,1,r):w==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function y(S,b){let x=_(b);x&&x.isCubeTexture?(c===void 0&&(c=new ve(new zn(1,1,1),new ni({name:"BackgroundCubeMaterial",uniforms:hr(Hi.backgroundCube.uniforms),vertexShader:Hi.backgroundCube.vertexShader,fragmentShader:Hi.backgroundCube.fragmentShader,side:Tn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(w,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(qy.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Tm),c.material.toneMapped=Se.getTransfer(x.colorSpace)!==Ne,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),S.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new ve(new ki(2,2),new ni({name:"BackgroundMaterial",uniforms:hr(Hi.background.uniforms),vertexShader:Hi.background.vertexShader,fragmentShader:Hi.background.fragmentShader,side:Ps,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.toneMapped=Se.getTransfer(x.colorSpace)!==Ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function M(S,b){S.getRGB(Wc,Zu(n)),e.buffers.color.setClear(Wc.r,Wc.g,Wc.b,b,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,g!==null&&(g.dispose(),g=null)}return{getClearColor:function(){return a},setClearColor:function(S,b=1){a.set(S),o=b,M(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(S){o=S,M(a,o)},render:m,addToRenderList:y,dispose:v}}function $y(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(L,k,U,G,W){let $=!1,V=u(L,G,U,k);r!==V&&(r=V,c(r.object)),$=f(L,G,U,W),$&&g(L,G,U,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),($||a)&&(a=!1,v(L,k,U,G),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(L){return n.bindVertexArray(L)}function h(L){return n.deleteVertexArray(L)}function u(L,k,U,G){let W=G.wireframe===!0,$=i[k.id];$===void 0&&($={},i[k.id]=$);let V=L.isInstancedMesh===!0?L.id:0,tt=$[V];tt===void 0&&(tt={},$[V]=tt);let q=tt[U.id];q===void 0&&(q={},tt[U.id]=q);let et=q[W];return et===void 0&&(et=d(l()),q[W]=et),et}function d(L){let k=[],U=[],G=[];for(let W=0;W<e;W++)k[W]=0,U[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:U,attributeDivisors:G,object:L,attributes:{},index:null}}function f(L,k,U,G){let W=r.attributes,$=k.attributes,V=0,tt=U.getAttributes();for(let q in tt)if(tt[q].location>=0){let mt=W[q],Ct=$[q];if(Ct===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(Ct=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(Ct=L.instanceColor)),mt===void 0||mt.attribute!==Ct||Ct&&mt.data!==Ct.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function g(L,k,U,G){let W={},$=k.attributes,V=0,tt=U.getAttributes();for(let q in tt)if(tt[q].location>=0){let mt=$[q];mt===void 0&&(q==="instanceMatrix"&&L.instanceMatrix&&(mt=L.instanceMatrix),q==="instanceColor"&&L.instanceColor&&(mt=L.instanceColor));let Ct={};Ct.attribute=mt,mt&&mt.data&&(Ct.data=mt.data),W[q]=Ct,V++}r.attributes=W,r.attributesNum=V,r.index=G}function _(){let L=r.newAttributes;for(let k=0,U=L.length;k<U;k++)L[k]=0}function p(L){m(L,0)}function m(L,k){let U=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;U[L]=1,G[L]===0&&(n.enableVertexAttribArray(L),G[L]=1),W[L]!==k&&(n.vertexAttribDivisor(L,k),W[L]=k)}function y(){let L=r.newAttributes,k=r.enabledAttributes;for(let U=0,G=k.length;U<G;U++)k[U]!==L[U]&&(n.disableVertexAttribArray(U),k[U]=0)}function M(L,k,U,G,W,$,V){V===!0?n.vertexAttribIPointer(L,k,U,W,$):n.vertexAttribPointer(L,k,U,G,W,$)}function v(L,k,U,G){_();let W=G.attributes,$=U.getAttributes(),V=k.defaultAttributeValues;for(let tt in $){let q=$[tt];if(q.location>=0){let et=W[tt];if(et===void 0&&(tt==="instanceMatrix"&&L.instanceMatrix&&(et=L.instanceMatrix),tt==="instanceColor"&&L.instanceColor&&(et=L.instanceColor)),et!==void 0){let mt=et.normalized,Ct=et.itemSize,ne=t.get(et);if(ne===void 0)continue;let Z=ne.buffer,Mt=ne.type,Lt=ne.bytesPerElement,zt=Mt===n.INT||Mt===n.UNSIGNED_INT||et.gpuType===oc;if(et.isInterleavedBufferAttribute){let St=et.data,Gt=St.isInterleavedBuffer===!0?St.stride:St.itemSize,Xe=et.offset;if(St.isInstancedInterleavedBuffer||St.isInstancedBufferAttribute){for(let Wt=0;Wt<q.locationSize;Wt++)m(q.location+Wt,St.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=St.meshPerAttribute*St.count)}else for(let Wt=0;Wt<q.locationSize;Wt++)p(q.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let Wt=0;Wt<q.locationSize;Wt++)M(q.location+Wt,Ct/q.locationSize,Mt,mt,Gt*Lt,(Xe+Ct/q.locationSize*Wt)*Lt,zt)}else{if(et.isInstancedBufferAttribute){for(let St=0;St<q.locationSize;St++)m(q.location+St,et.meshPerAttribute);L.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=et.meshPerAttribute*et.count)}else for(let St=0;St<q.locationSize;St++)p(q.location+St);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let St=0;St<q.locationSize;St++)M(q.location+St,Ct/q.locationSize,Mt,mt,Ct*Lt,Ct/q.locationSize*St*Lt,zt)}}else if(V!==void 0){let mt=V[tt];if(mt!==void 0)switch(mt.length){case 2:n.vertexAttrib2fv(q.location,mt);break;case 3:n.vertexAttrib3fv(q.location,mt);break;case 4:n.vertexAttrib4fv(q.location,mt);break;default:n.vertexAttrib1fv(q.location,mt)}}}}y()}function S(){I();for(let L in i){let k=i[L];for(let U in k){let G=k[U];for(let W in G){let $=G[W];for(let V in $)h($[V].object),delete $[V];delete G[W]}}delete i[L]}}function b(L){if(i[L.id]===void 0)return;let k=i[L.id];for(let U in k){let G=k[U];for(let W in G){let $=G[W];for(let V in $)h($[V].object),delete $[V];delete G[W]}}delete i[L.id]}function x(L){for(let k in i){let U=i[k];for(let G in U){let W=U[G];if(W[L.id]===void 0)continue;let $=W[L.id];for(let V in $)h($[V].object),delete $[V];delete W[L.id]}}}function w(L){for(let k in i){let U=i[k],G=L.isInstancedMesh===!0?L.id:0,W=U[G];if(W!==void 0){for(let $ in W){let V=W[$];for(let tt in V)h(V[tt].object),delete V[tt];delete W[$]}delete U[G],Object.keys(U).length===0&&delete i[k]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:w,releaseStatesOfProgram:x,initAttributes:_,enableAttribute:p,disableUnusedAttributes:y}}function Zy(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function Jy(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Mi&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let w=x===bi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Vn&&x!==si&&!w&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Yt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Yt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Yt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),M=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=n.getParameter(n.MAX_SAMPLES),b=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:y,maxVaryings:M,maxFragmentUniforms:v,maxSamples:S,samples:b}}function Ky(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Dn,o=new ee,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,_=u.clipIntersection,p=u.clipShadows,m=n.get(u);if(!s||g===null||g.length===0||r&&!p)r?h(null):c();else{let y=r?0:i,M=y*4,v=m.clippingState||null;l.value=v,v=h(g,d,M,f);for(let S=0;S!==M;++S)v[S]=e[S];m.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){let _=u!==null?u.length:0,p=null;if(_!==0){if(p=l.value,g!==!0||p===null){let m=f+_*4,y=d.matrixWorldInverse;o.getNormalMatrix(y),(p===null||p.length<m)&&(p=new Float32Array(m));for(let M=0,v=f;M!==_;++M,v+=4)a.copy(u[M]).applyMatrix4(y,o),a.normal.toArray(p,v),p[v+3]=a.constant}l.value=p,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,p}}var am=256,jy=3,Qy=20,Am=256,Em=16,tv=3,ev=new N,nv=new le,ur=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new qc(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=ev}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,g=l.autoClearStencil,_=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,_===null&&(t.background=l.getClearColor(nv));let p=new Qr(i,s,h);return p.position.copy(o),p.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=g,t.background=_,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(am,Eo(t))}_fromTexture(t,e){t.mapping===ls||t.mapping===Cs?this._setSize(t.image.length===0?am:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=Yc(t,!1,!1),i=Math.log2(t)-jy;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=Yc(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iv(),this._integrationMaterial=sv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Em);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-tv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Am*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function iv(){return oa("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Am}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function sv(){return oa("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Em}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function rv(){return oa("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${Qy}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function av(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===_o||f===yo)if(t.has(d)){let g=t.get(d).texture;return o(g,d.mapping)}else{let g=d.image;if(g&&g.height>0){let _=new Co(g.height);return _.fromEquirectangularTexture(n,d),t.set(d,_),d.addEventListener("dispose",c),o(_.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,g=f===_o||f===yo,_=f===ls||f===Cs;if(g||_){let p=e.get(d),m=p!==void 0?p.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return i===null&&(i=new ur(n)),p=g?i.fromEquirectangular(d,p):i.fromCubemap(d,p),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),p.texture;if(p!==void 0)return p.texture;{let y=d.image;return g&&y&&y.height>0||_&&y&&l(y)?(i===null&&(i=new ur(n)),p=g?i.fromEquirectangular(d):i.fromCubemap(d),p.texture.pmremVersion=d.pmremVersion,e.set(d,p),d.addEventListener("dispose",h),p.texture):null}}}return d}function o(d,f){return f===_o?d.mapping=ls:f===yo&&(d.mapping=Cs),d}function l(d){let f=0,g=6;for(let _=0;_<g;_++)d[_]!==void 0&&f++;return f===g}function c(d){let f=d.target;f.removeEventListener("dispose",c);let g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function ov(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Ni("WebGLRenderer: "+i+" extension not supported."),s}}}function lv(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(g=>delete s[g]);function o(g){l(g.target)}function l(g){g.index!==null&&t.remove(g.index);for(let p in g.attributes)t.remove(g.attributes[p]);g.removeEventListener("dispose",o),delete s[g.id],a.unregister(g);let _=r.get(g);_&&(t.remove(_),r.delete(g)),i.releaseStatesOfGeometry(g),g.isInstancedBufferGeometry===!0&&delete g._maxInstanceCount,e.memory.geometries--}function c(g,_){return s[_.id]!==void 0||(_.addEventListener("dispose",o),s[_.id]=new WeakRef(_),a.register(_,_.id,_),e.memory.geometries++),_}function h(g){let _=g.attributes;for(let p in _)t.update(_[p],n.ARRAY_BUFFER)}function u(g){let _=g.index,p=g.attributes.position,m=0;if(p===void 0)return;let y=_!==null?_.count:p.count-1,M=p.count>=65535?qa:Xa,v=new M(Math.ceil(y/3)*6,1),S=v.array;if(_!==null){let x=_.array;m=_.version;for(let w=0,I=0;w<y;w+=3){let P=x[w+0],L=x[w+1],k=x[w+2];S[I++]=P,S[I++]=L,S[I++]=L,S[I++]=k,S[I++]=k,S[I++]=P}}else{m=p.version;for(let x=0,w=0;x<y;x+=3){let I=x+0,P=x+1,L=x+2;S[w++]=I,S[w++]=P,S[w++]=P,S[w++]=L,S[w++]=L,S[w++]=I}}v.version=m;let b=r.get(g);b&&t.remove(b),r.set(g,v)}function d(g){let _=r.get(g);if(_){let p=g.index;p!==null&&_.version<p.version&&u(g)}else u(g);return r.get(g)}function f(){for(let g in s){let _=s[g].deref();_!==void 0&&l(_)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function cv(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let _=0;for(let p=0;p<f;p++)_+=d[p];e.update(_,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function hv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:qt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function uv(n,t,e){let i=new WeakMap,s=new We;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],M=0;f===!0&&(M=1),g===!0&&(M=2),_===!0&&(M=3);let v=o.attributes.position.count*M,S=1;v>t.maxTextureSize&&(S=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let b=new Float32Array(v*S*4*u),x=new Va(b,v,S,u);x.type=si,x.needsUpdate=!0;let w=M*4;for(let P=0;P<u;P++){let L=p[P],k=m[P],U=y[P],G=v*S*4*P;for(let W=0;W<L.count;W++){let $=W*w;f===!0&&(s.fromBufferAttribute(L,W),b[G+$+0]=s.x,b[G+$+1]=s.y,b[G+$+2]=s.z,b[G+$+3]=0),g===!0&&(s.fromBufferAttribute(k,W),b[G+$+4]=s.x,b[G+$+5]=s.y,b[G+$+6]=s.z,b[G+$+7]=0),_===!0&&(s.fromBufferAttribute(U,W),b[G+$+8]=s.x,b[G+$+9]=s.y,b[G+$+10]=s.z,b[G+$+11]=U.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new nt(v,S)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function dv(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var fv={[Tu]:"LINEAR_TONE_MAPPING",[Au]:"REINHARD_TONE_MAPPING",[Eu]:"CINEON_TONE_MAPPING",[sa]:"ACES_FILMIC_TONE_MAPPING",[Pu]:"AGX_TONE_MAPPING",[Cu]:"NEUTRAL_TONE_MAPPING",[Ru]:"CUSTOM_TONE_MAPPING"};function pv(n,t,e,i,s,r){let a=new Qn(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new wn;h.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new _e([0,2,0,0,2,0],2));let u=new Wl({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new ve(h,u),f=new mo(-1,1,1,-1,0,1),g=null,_=null,p=!1,m,y=null,M=[],v=!1,S=performance.now();this.setSize=function(b,x){a.setSize(b,x),o!==null&&o.setSize(b,x),l!==null&&l.setSize(b,x);for(let w=0;w<M.length;w++){let I=M[w];I.setSize&&I.setSize(b,x)}},this.setEffects=function(b){M=b,v=M.length>0&&M[0].isRenderPass===!0;let x=a.width,w=a.height;M.length>0&&o===null&&(o=new Qn(x,w,{type:bi,depthBuffer:!1,stencilBuffer:!1}),l=new Qn(x,w,{type:bi,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&M.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new os(x,w),r===!0&&(c.format=zi,c.type=lr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<M.length;P++){let L=M[P];L.setSize&&L.setSize(x,w),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(c)}},this.begin=function(b,x){if(p||b.toneMapping===Bi&&M.length===0)return!1;if(y=x,x!==null){let w=x.width,I=x.height;(a.width!==w||a.height!==I)&&this.setSize(w,I)}return v===!1&&b.setRenderTarget(a),m=b.toneMapping,b.toneMapping=Bi,!0},this.hasRenderPass=function(){return v},this.end=function(b){b.toneMapping=m,p=!0;let x=performance.now(),w=(x-S)/1e3;S=x;let I=a,P=o;for(let L=0;L<M.length;L++){let k=M[L];k.enabled!==!1&&(k.render(b,P,I,w),k.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(g!==b.outputColorSpace||_!==b.toneMapping){g=b.outputColorSpace,_=b.toneMapping,u.defines={},Se.getTransfer(g)===Ne&&(u.defines.SRGB_TRANSFER="");let L=fv[_];L&&(u.defines[L]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,b.setRenderTarget(y),b.render(d,f),y=null,p=!1},this.isCompositing=function(){return p},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Rm=new Bn,Pm=new os(1,1),Cm=new Ja(1),Im=new Va,Lm=new Ol,Dm=new Za,om=[],lm=[],cm=new Float32Array(16),hm=new Float32Array(9),um=new Float32Array(4);function la(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=om[s];if(r===void 0&&(r=new Float32Array(s),om[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function mn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function gn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $c(n,t){let e=lm[t];e===void 0&&(e=new Int32Array(t),lm[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function mv(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function gv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2fv(this.addr,t),gn(e,t)}}function xv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(mn(e,t))return;n.uniform3fv(this.addr,t),gn(e,t)}}function _v(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4fv(this.addr,t),gn(e,t)}}function yv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;um.set(i),n.uniformMatrix2fv(this.addr,!1,um),gn(e,i)}}function vv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;hm.set(i),n.uniformMatrix3fv(this.addr,!1,hm),gn(e,i)}}function bv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(mn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),gn(e,t)}else{if(mn(e,i))return;cm.set(i),n.uniformMatrix4fv(this.addr,!1,cm),gn(e,i)}}function Mv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Sv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2iv(this.addr,t),gn(e,t)}}function wv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3iv(this.addr,t),gn(e,t)}}function Tv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4iv(this.addr,t),gn(e,t)}}function Av(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ev(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(mn(e,t))return;n.uniform2uiv(this.addr,t),gn(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(mn(e,t))return;n.uniform3uiv(this.addr,t),gn(e,t)}}function Pv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(mn(e,t))return;n.uniform4uiv(this.addr,t),gn(e,t)}}function Zc(n){return n.version===0&&(n.compareFunction=Gu,n.needsUpdate=!0),n}function Cv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Zc(Pm):r=Rm,e.setTexture2D(t||r,s)}function Iv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Lm,s)}function Lv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Zc(Cm):r=Dm,e.setTextureCube(t||r,s)}function Dv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Im,s)}function Nv(n){switch(n){case 5126:return mv;case 35664:return gv;case 35665:return xv;case 35666:return _v;case 35674:return yv;case 35675:return vv;case 35676:return bv;case 5124:case 35670:return Mv;case 35667:case 35671:return Sv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Av;case 36294:return Ev;case 36295:return Rv;case 36296:return Pv;case 35678:case 36198:case 36298:case 36306:case 35682:return Cv;case 35679:case 36299:case 36307:return Iv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(n,t){n.uniform1fv(this.addr,t)}function Fv(n,t){let e=la(t,this.size,2);n.uniform2fv(this.addr,e)}function Ov(n,t){let e=la(t,this.size,3);n.uniform3fv(this.addr,e)}function kv(n,t){let e=la(t,this.size,4);n.uniform4fv(this.addr,e)}function Bv(n,t){let e=la(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function zv(n,t){let e=la(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Gv(n,t){let e=la(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Hv(n,t){n.uniform1iv(this.addr,t)}function Vv(n,t){n.uniform2iv(this.addr,t)}function Wv(n,t){n.uniform3iv(this.addr,t)}function Xv(n,t){n.uniform4iv(this.addr,t)}function qv(n,t){n.uniform1uiv(this.addr,t)}function Yv(n,t){n.uniform2uiv(this.addr,t)}function $v(n,t){n.uniform3uiv(this.addr,t)}function Zv(n,t){n.uniform4uiv(this.addr,t)}function Jv(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Zc(Pm):a=Rm;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kv(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Lm,r[a])}function jv(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Zc(Cm):a=Dm;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Qv(n,t,e){let i=this.cache,s=t.length,r=$c(e,s);mn(i,r)||(n.uniform1iv(this.addr,r),gn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Im,r[a])}function t1(n){switch(n){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return kv;case 35674:return Bv;case 35675:return zv;case 35676:return Gv;case 5124:case 35670:return Hv;case 35667:case 35671:return Vv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return $v;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return jv;case 36289:case 36303:case 36311:case 36292:return Qv}}var od=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}},ld=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=t1(e.type)}},cd=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sd=/(\w+)(\])?(\[|\.)?/g;function dm(n,t){n.seq.push(t),n.map[t.id]=t}function e1(n,t,e){let i=n.name,s=i.length;for(sd.lastIndex=0;;){let r=sd.exec(i),a=sd.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){dm(e,c===void 0?new od(o,n,t):new ld(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new cd(o),dm(e,u)),e=u}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);e1(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function fm(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var n1=37297,i1=0;function s1(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var pm=new ee;function r1(n){Se._getMatrix(pm,Se.workingColorSpace,n);let t=`mat3( ${pm.elements.map(e=>e.toFixed(4))} )`;switch(Se.getTransfer(n)){case Ga:return[t,"LinearTransferOETF"];case Ne:return[t,"sRGBTransferOETF"];default:return Yt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function mm(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+s1(n.getShaderSource(t),o)}else return r}function a1(n,t){let e=r1(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var o1={[Tu]:"Linear",[Au]:"Reinhard",[Eu]:"Cineon",[sa]:"ACESFilmic",[Pu]:"AgX",[Cu]:"Neutral",[Ru]:"Custom"};function l1(n,t){let e=o1[t];return e===void 0?(Yt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Xc=new N;function c1(){Se.getLuminanceCoefficients(Xc);let n=Xc.x.toFixed(4),t=Xc.y.toFixed(4),e=Xc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function h1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Po).join(`
`)}function u1(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function d1(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Po(n){return n!==""}function gm(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function xm(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var f1=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(n){return n.replace(f1,p1)}function p1(n,t){let e=he[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return hd(e)}var m1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _m(n){return n.replace(m1,g1)}function g1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ym(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var x1={[sr]:"SHADOWMAP_TYPE_PCF",[ea]:"SHADOWMAP_TYPE_VSM"};function _1(n){return x1[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var y1={[Cs]:"ENVMAP_MODE_REFRACTION"};function v1(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":y1[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var b1={[rc]:"ENVMAP_BLENDING_MULTIPLY",[Ip]:"ENVMAP_BLENDING_MIX",[Lp]:"ENVMAP_BLENDING_ADD"};function M1(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":b1[n.combine]||"ENVMAP_BLENDING_NONE"}function S1(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=_1(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=v1(e),u=M1(e),d=h1(e),f=u1(r),g=s.createProgram(),_,p,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(_=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),_.length>0&&(_+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(Po).join(`
`),p.length>0&&(p+=`
`)):(_=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Po).join(`
`),p=[ym(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bi?"#define TONE_MAPPING":"",e.toneMapping!==Bi?he.tonemapping_pars_fragment:"",e.toneMapping!==Bi?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",he.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),c1(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Po).join(`
`)),a=hd(a),a=gm(a,e),a=xm(a,e),o=hd(o),o=gm(o,e),o=xm(o,e),a=_m(a),o=_m(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,_=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+_,p=["#define varying in",e.glslVersion===Vu?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Vu?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let y=m+_+a,M=m+p+o,v=fm(s,s.VERTEX_SHADER,y),S=fm(s,s.FRAGMENT_SHADER,M);s.attachShader(g,v),s.attachShader(g,S),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function b(P){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(g)||"",k=s.getShaderInfoLog(v)||"",U=s.getShaderInfoLog(S)||"",G=L.trim(),W=k.trim(),$=U.trim(),V=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,v,S);else{let q=mm(s,v,"vertex"),et=mm(s,S,"fragment");qt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+q+`
`+et)}else G!==""?Yt("WebGLProgram: Program Info Log:",G):(W===""||$==="")&&(tt=!1);tt&&(P.diagnostics={runnable:V,programLog:G,vertexShader:{log:W,prefix:_},fragmentShader:{log:$,prefix:p}})}s.deleteShader(v),s.deleteShader(S),x=new aa(s,g),w=d1(s,g)}let x;this.getUniforms=function(){return x===void 0&&b(this),x};let w;this.getAttributes=function(){return w===void 0&&b(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,n1)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=i1++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=v,this.fragmentShader=S,this}var w1=0,ud=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new dd(t),e.set(t,i)),i}},dd=class{constructor(t){this.id=w1++,this.code=t,this.usedTimes=0}};function T1(n){return n===Is||n===wo||n===To}function A1(n,t,e,i,s,r){let a=new Gr,o=new ud,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function g(x,w,I,P,L,k){let U=P.fog,G=L.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,$=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||W,$),tt=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Yt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let et=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,mt=et!==void 0?et.length:0,Ct=0;G.morphAttributes.position!==void 0&&(Ct=1),G.morphAttributes.normal!==void 0&&(Ct=2),G.morphAttributes.color!==void 0&&(Ct=3);let ne,Z,Mt,Lt;if(tt){let Tt=Hi[tt];ne=Tt.vertexShader,Z=Tt.fragmentShader}else{ne=x.vertexShader,Z=x.fragmentShader;let Tt=o.getVertexShaderStage(x),ce=o.getFragmentShaderStage(x);o.update(x,Tt,ce),Mt=Tt.id,Lt=ce.id}let zt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Gt=L.isInstancedMesh===!0,Xe=L.isBatchedMesh===!0,Wt=!!x.map,ue=!!x.matcap,Te=!!V,Q=Te&&V.isPMREMTexture===!0,ft=!!x.aoMap,ht=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,vt=!!x.normalMap,ie=!!x.displacementMap,kt=!!x.emissiveMap,pe=!!x.metalnessMap,be=!!x.roughnessMap,Pe=x.anisotropy>0,F=x.clearcoat>0,an=x.diffuseRoughness>0,me=x.dispersion>0,Be=x.retroreflectivity>0,ut=x.iridescence>0,Ke=x.sheen>0,Xt=x.transmission>0,Qt=Pe&&!!x.anisotropyMap,E=F&&!!x.clearcoatMap,T=F&&!!x.clearcoatNormalMap,B=F&&!!x.clearcoatRoughnessMap,it=an&&!!x.diffuseRoughnessMap,j=ut&&!!x.iridescenceMap,dt=ut&&!!x.iridescenceThicknessMap,gt=Ke&&!!x.sheenColorMap,J=Ke&&!!x.sheenRoughnessMap,K=!!x.specularMap,pt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,C=Xt&&!!x.transmissionMap,Y=Xt&&!!x.thicknessMap,st=!!x.gradientMap,ct=!!x.alphaMap,bt=x.alphaTest>0,wt=!!x.alphaHash,$t=!!x.extensions,rt=Bi;x.toneMapped&&(zt===null||zt.isXRRenderTarget===!0)&&(rt=n.toneMapping);let oe=Q?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ot={shaderID:tt,shaderType:x.type,shaderName:x.name,vertexShader:ne,fragmentShader:Z,defines:x.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:Xe,batchingColor:Xe&&L._colorsTexture!==null,instancing:Gt,instancingColor:Gt&&L.instanceColor!==null,instancingMorph:Gt&&L.morphTexture!==null,outputColorSpace:zt===null?n.outputColorSpace:zt.isXRRenderTarget===!0?zt.texture.colorSpace:Se.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Wt,matcap:ue,envMap:Te,envMapMode:Te&&V.mapping,envMapPMREM:Q,envMapMaxLod:Q?oe.length-1:null,envMapSize:Q?oe[0].width:null,aoMap:ft,lightMap:ht,bumpMap:It,normalMap:vt,displacementMap:ie,emissiveMap:kt,normalMapObjectSpace:vt&&x.normalMapType===Up,normalMapTangentSpace:vt&&x.normalMapType===Ao,packedNormalMap:vt&&x.normalMapType===Ao&&T1(x.normalMap.format),metalnessMap:pe,roughnessMap:be,anisotropy:Pe,anisotropyMap:Qt,clearcoat:F,clearcoatMap:E,clearcoatNormalMap:T,clearcoatRoughnessMap:B,diffuseRoughness:an,diffuseRoughnessMap:it,dispersion:me,retroreflection:Be,iridescence:ut,iridescenceMap:j,iridescenceThicknessMap:dt,sheen:Ke,sheenColorMap:gt,sheenRoughnessMap:J,specularMap:K,specularColorMap:pt,specularIntensityMap:Dt,transmission:Xt,transmissionMap:C,thicknessMap:Y,gradientMap:st,opaque:x.transparent===!1&&x.blending===na&&x.alphaToCoverage===!1,alphaMap:ct,alphaTest:bt,alphaHash:wt,combine:x.combine,mapUv:Wt&&f(x.map.channel),aoMapUv:ft&&f(x.aoMap.channel),lightMapUv:ht&&f(x.lightMap.channel),bumpMapUv:It&&f(x.bumpMap.channel),normalMapUv:vt&&f(x.normalMap.channel),displacementMapUv:ie&&f(x.displacementMap.channel),emissiveMapUv:kt&&f(x.emissiveMap.channel),metalnessMapUv:pe&&f(x.metalnessMap.channel),roughnessMapUv:be&&f(x.roughnessMap.channel),anisotropyMapUv:Qt&&f(x.anisotropyMap.channel),clearcoatMapUv:E&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:T&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:it&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:gt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:pt&&f(x.specularColorMap.channel),specularIntensityMapUv:Dt&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:Y&&f(x.thicknessMap.channel),alphaMapUv:ct&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(vt||Pe),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!G.attributes.uv&&(Wt||ct),fog:!!U,useFog:x.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&vt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:St,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:mt,morphTextureStride:Ct,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbeGrids:k.filter(Tt=>Tt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:rt,decodeVideoTexture:Wt&&x.map.isVideoTexture===!0&&Se.getTransfer(x.map.colorSpace)===Ne,decodeVideoTextureEmissive:kt&&x.emissiveMap.isVideoTexture===!0&&Se.getTransfer(x.emissiveMap.colorSpace)===Ne,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===pn,flipSided:x.side===Tn,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:$t&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:($t&&x.extensions.multiDraw===!0||Xe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ot.vertexUv1s=l.has(1),Ot.vertexUv2s=l.has(2),Ot.vertexUv3s=l.has(3),l.clear(),Ot}function _(x){let w=[];if(x.shaderID?w.push(x.shaderID):(w.push(x.customVertexShaderID),w.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)w.push(I),w.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(p(w,x),m(w,x)),w.push(x.customProgramCacheKey),w.join()}function p(x,w){x.push(w.precision),x.push(w.outputColorSpace),x.push(w.envMapMode),x.push(w.envMapPMREM),x.push(w.envMapMaxLod),x.push(w.envMapSize),x.push(w.mapUv),x.push(w.alphaMapUv),x.push(w.lightMapUv),x.push(w.aoMapUv),x.push(w.bumpMapUv),x.push(w.normalMapUv),x.push(w.displacementMapUv),x.push(w.emissiveMapUv),x.push(w.metalnessMapUv),x.push(w.roughnessMapUv),x.push(w.anisotropyMapUv),x.push(w.clearcoatMapUv),x.push(w.clearcoatNormalMapUv),x.push(w.clearcoatRoughnessMapUv),x.push(w.diffuseRoughnessMapUv),x.push(w.iridescenceMapUv),x.push(w.iridescenceThicknessMapUv),x.push(w.sheenColorMapUv),x.push(w.sheenRoughnessMapUv),x.push(w.specularMapUv),x.push(w.specularColorMapUv),x.push(w.specularIntensityMapUv),x.push(w.transmissionMapUv),x.push(w.thicknessMapUv),x.push(w.combine),x.push(w.fogExp2),x.push(w.sizeAttenuation),x.push(w.morphTargetsCount),x.push(w.numSunLights),x.push(w.numDirLights),x.push(w.numPointLights),x.push(w.numSpotLights),x.push(w.numSpotLightMaps),x.push(w.numHemiLights),x.push(w.numRectAreaLights),x.push(w.numSunLightShadows),x.push(w.numDirLightShadows),x.push(w.numPointLightShadows),x.push(w.numSpotLightShadows),x.push(w.numSpotLightShadowsWithMaps),x.push(w.numLightProbeGrids),x.push(w.shadowMapType),x.push(w.toneMapping),x.push(w.numClippingPlanes),x.push(w.numClipIntersection),x.push(w.depthPacking)}function m(x,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function y(x){let w=d[x.type],I;if(w){let P=Hi[w];I=tm.clone(P.uniforms)}else I=x.uniforms;return I}function M(x,w){let I=h.get(w);return I!==void 0?++I.usedTimes:(I=new S1(n,w,x,s),c.push(I),h.set(w,I)),I}function v(x){if(--x.usedTimes===0){let w=c.indexOf(x);c[w]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function S(x){o.remove(x)}function b(){o.dispose()}return{getParameters:g,getProgramCacheKey:_,getUniforms:y,acquireProgram:M,releaseProgram:v,releaseShaderCache:S,programs:c,dispose:b}}function E1(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function vm(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function bm(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,g,_,p,m){let y=n[t];return y===void 0?(y={id:d.id,object:d,geometry:f,material:g,materialVariant:a(d),groupOrder:_,renderOrder:d.renderOrder,z:p,group:m},n[t]=y):(y.id=d.id,y.object=d,y.geometry=f,y.material=g,y.materialVariant=a(d),y.groupOrder=_,y.renderOrder=d.renderOrder,y.z=p,y.group=m),t++,y}function l(d,f,g,_,p,m,y){y.reversedDepth===!0&&(p=-p);let M=o(d,f,g,_,p,m);g.transmission>0?i.push(M):g.transparent===!0?s.push(M):e.push(M)}function c(d,f,g,_,p,m){let y=o(d,f,g,_,p,m);g.transmission>0?i.unshift(y):g.transparent===!0?s.unshift(y):e.unshift(y)}function h(d,f){e.length>1&&e.sort(d||R1),i.length>1&&i.sort(f||vm),s.length>1&&s.sort(f||vm)}function u(){for(let d=t,f=n.length;d<f;d++){let g=n[d];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function P1(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new bm,n.set(i,[a])):s>=r.length?(a=new bm,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function C1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new N,color:new le};break;case"SpotLight":e={position:new N,direction:new N,color:new le,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new N,color:new le,distance:0,decay:0};break;case"HemisphereLight":e={direction:new N,skyColor:new le,groundColor:new le};break;case"RectAreaLight":e={color:new le,position:new N,halfWidth:new N,halfHeight:new N};break}return n[t.id]=e,e}}}function I1(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var L1=0;function D1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N1(n){let t=new C1,e=I1(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new N,r=new Fe,a=new Fe;function o(c){let h=0,u=0,d=0,f=0,g=0,_=0,p=0,m=0,y=0,M=0,v=0,S=0,b=0,x=0,w=0,I=0;c.sort(D1);for(let L=0,k=c.length;L<k;L++){let U=c[L],G=U.color,W=U.intensity,$=U.distance,V=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===Is?V=U.shadow.map.texture:V=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(U.isSunLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,et=e.get(U);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=et,i.sunShadowMap[g]=V;let mt=q.getViewportCount();for(let Ct=0;Ct<mt;Ct++)i.sunShadowMatrix[_+Ct]=q.getMatrix(Ct),i.sunShadowCascade[_+Ct]=q._cascadeData[Ct];_+=mt,g++}i.sun[f]=tt,f++}else if(U.isDirectionalLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){let q=U.shadow,et=e.get(U);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.directionalShadow[p]=et,i.directionalShadowMap[p]=V,i.directionalShadowMatrix[p]=U.shadow.matrix,S++}i.directional[p]=tt,p++}else if(U.isSpotLight){let tt=t.get(U);tt.position.setFromMatrixPosition(U.matrixWorld),tt.color.copy(G).multiplyScalar(W),tt.distance=$,tt.coneCos=Math.cos(U.angle),tt.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),tt.decay=U.decay,i.spot[y]=tt;let q=U.shadow;if(U.map&&(i.spotLightMap[w]=U.map,w++,q.updateMatrices(U),U.castShadow&&I++),i.spotLightMatrix[y]=q.matrix,U.castShadow){let et=e.get(U);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,i.spotShadow[y]=et,i.spotShadowMap[y]=V,x++}y++}else if(U.isRectAreaLight){let tt=t.get(U);tt.color.copy(G).multiplyScalar(W),tt.halfWidth.set(U.width*.5,0,0),tt.halfHeight.set(0,U.height*.5,0),i.rectArea[M]=tt,M++}else if(U.isPointLight){let tt=t.get(U);if(tt.color.copy(U.color).multiplyScalar(U.intensity),tt.distance=U.distance,tt.decay=U.decay,U.castShadow){let q=U.shadow,et=e.get(U);et.shadowIntensity=q.intensity,et.shadowBias=q.bias,et.shadowNormalBias=q.normalBias,et.shadowRadius=q.radius,et.shadowMapSize=q.mapSize,et.shadowCameraNear=q.camera.near,et.shadowCameraFar=q.camera.far,i.pointShadow[m]=et,i.pointShadowMap[m]=V,i.pointShadowMatrix[m]=U.shadow.matrix,b++}i.point[m]=tt,m++}else if(U.isHemisphereLight){let tt=t.get(U);tt.skyColor.copy(U.color).multiplyScalar(W),tt.groundColor.copy(U.groundColor).multiplyScalar(W),i.hemi[v]=tt,v++}}M>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=At.LTC_FLOAT_1,i.rectAreaLTC2=At.LTC_FLOAT_2):(i.rectAreaLTC1=At.LTC_HALF_1,i.rectAreaLTC2=At.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==p||P.pointLength!==m||P.spotLength!==y||P.rectAreaLength!==M||P.hemiLength!==v||P.numSunShadows!==g||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==x||P.numSpotMaps!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=y,i.rectArea.length=M,i.point.length=m,i.hemi.length=v,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=_,i.sunShadowCascade.length=_,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+w-I,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=I,P.sunLength=f,P.directionalLength=p,P.pointLength=m,P.spotLength=y,P.rectAreaLength=M,P.hemiLength=v,P.numSunShadows=g,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=x,P.numSpotMaps=w,i.version=L1++)}function l(c,h){let u=0,d=0,f=0,g=0,_=0,p=0,m=h.matrixWorldInverse;for(let y=0,M=c.length;y<M;y++){let v=c[y];if(v.isSunLight){let S=i.sun[u];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),u++}else if(v.isDirectionalLight){let S=i.directional[d];S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),d++}else if(v.isSpotLight){let S=i.spot[g];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),S.direction.sub(s),S.direction.transformDirection(m),g++}else if(v.isRectAreaLight){let S=i.rectArea[_];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),a.identity(),r.copy(v.matrixWorld),r.premultiply(m),a.extractRotation(r),S.halfWidth.set(v.width*.5,0,0),S.halfHeight.set(0,v.height*.5,0),S.halfWidth.applyMatrix4(a),S.halfHeight.applyMatrix4(a),_++}else if(v.isPointLight){let S=i.point[f];S.position.setFromMatrixPosition(v.matrixWorld),S.position.applyMatrix4(m),f++}else if(v.isHemisphereLight){let S=i.hemi[p];S.direction.setFromMatrixPosition(v.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:l,state:i}}function Mm(n){let t=new N1(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function U1(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mm(n),t.set(s,[o])):r>=a.length?(o=new Mm(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var F1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,O1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,k1=[new N(1,0,0),new N(-1,0,0),new N(0,1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1)],B1=[new N(0,-1,0),new N(0,-1,0),new N(0,0,1),new N(0,0,-1),new N(0,-1,0),new N(0,-1,0)],Sm=new Fe,Ro=new N,rd=new N;function z1(n,t,e){let i=new Ts,s=new nt,r=new nt,a=new We,o=new Xl,l=new ql,c={},h=e.maxTextureSize,u={[Ps]:Tn,[Tn]:Ps,[pn]:pn},d=new ni({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:F1,fragmentShader:O1}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new wn;g.setAttribute("position",new xi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new ve(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=sr;let m=this.type;this.render=function(b,x,w){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||b.length===0)return;this.type===dp&&(Yt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=sr);let I=n.getRenderTarget(),P=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),k=n.state;k.setBlending(rr),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let U=m!==this.type;U&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=b.length;G<W;G++){let $=b[G],V=$.shadow;if(V===void 0){Yt("WebGLShadowMap:",$,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let tt=V.getFrameExtents();s.multiply(tt),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/tt.x),s.x=r.x*tt.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/tt.y),s.y=r.y*tt.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||U===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ea){if($.isPointLight){Yt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new Qn(s.x,s.y,{format:Is,type:bi,minFilter:kn,magFilter:kn,generateMipmaps:!1}),V.map.texture.name=$.name+".shadowMap",V.map.depthTexture=new os(s.x,s.y,si),V.map.depthTexture.name=$.name+".shadowMapDepth",V.map.depthTexture.format=Ui,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Je,V.map.depthTexture.magFilter=Je}else $.isPointLight?(V.map=new Co(s.x),V.map.depthTexture=new Ja(s.x,vi)):(V.map=new Qn(s.x,s.y),V.map.depthTexture=new os(s.x,s.y,vi)),V.map.depthTexture.name=$.name+".shadowMap",V.map.depthTexture.format=Ui,this.type===sr?(V.map.depthTexture.compareFunction=q?zu:Bu,V.map.depthTexture.minFilter=kn,V.map.depthTexture.magFilter=kn):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=Je,V.map.depthTexture.magFilter=Je);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let et=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();$.isPointLight!==!0&&V.updateMatrices($,w);let mt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:w.layers;for(let Ct=0;Ct<et;Ct++){let ne=V.getCamera(Ct);if($.isPointLight){let Z=V.camera,Mt=V.matrix,Lt=$.distance||Z.far;Lt!==Z.far&&(Z.far=Lt,Z.updateProjectionMatrix()),Ro.setFromMatrixPosition($.matrixWorld),Z.position.copy(Ro),rd.copy(Z.position),rd.add(k1[Ct]),Z.up.copy(B1[Ct]),Z.lookAt(rd),Z.updateMatrixWorld(),Mt.makeTranslation(-Ro.x,-Ro.y,-Ro.z),Sm.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Sm,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(Ct);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),k.viewport(a)}i=V.getFrustum(Ct),v(x,w,ne,$,mt,this.type)}V.isPointLightShadow!==!0&&this.type===ea&&y(V,w),V.needsUpdate=!1}m=this.type,p.needsUpdate=!1,n.setRenderTarget(I,P,L)};function y(b,x){let w=t.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,f.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),b.mapPass===null?b.mapPass=new Qn(s.x,s.y,{format:Is,type:bi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),d.uniforms.shadow_pass.value=b.map.depthTexture,d.uniforms.resolution.value.set(b.map.width,b.map.height),d.uniforms.radius.value=b.radius,n.setRenderTarget(b.mapPass),n.clear(),n.renderBufferDirect(x,null,w,d,_,null),f.uniforms.shadow_pass.value=b.mapPass.texture,f.uniforms.resolution.value.set(b.map.width,b.map.height),f.uniforms.radius.value=b.radius,n.setRenderTarget(b.map),n.clear(),n.renderBufferDirect(x,null,w,f,_,null)}function M(b,x,w,I){let P=null,L=w.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(L!==void 0)P=L;else if(P=w.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let k=P.uuid,U=x.uuid,G=c[k];G===void 0&&(G={},c[k]=G);let W=G[U];W===void 0&&(W=P.clone(),G[U]=W,x.addEventListener("dispose",S)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,I===ea?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,w.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let k=n.properties.get(P);k.light=w}return P}function v(b,x,w,I,P,L){if(b.visible===!1)return;if(b.layers.test(P)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&L===ea)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,b.matrixWorld);let G=t.update(b),W=b.material;if(Array.isArray(W)){let $=G.groups;for(let V=0,tt=$.length;V<tt;V++){let q=$[V],et=W[q.materialIndex];if(et&&et.visible){let mt=M(b,et,I,L);b.onBeforeShadow(n,b,x,w,G,mt,q),n.renderBufferDirect(w,null,G,mt,b,q),b.onAfterShadow(n,b,x,w,G,mt,q)}}}else if(W.visible){let $=M(b,W,I,L);b.onBeforeShadow(n,b,x,w,G,$,null),n.renderBufferDirect(w,null,G,$,b,null),b.onAfterShadow(n,b,x,w,G,$,null)}}let U=b.children;for(let G=0,W=U.length;G<W;G++)v(U[G],x,w,I,P,L)}function S(b){b.target.removeEventListener("dispose",S);for(let w in c){let I=c[w],P=b.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function G1(n,t){function e(){let C=!1,Y=new We,st=null,ct=new We(0,0,0,0);return{setMask:function(bt){st!==bt&&!C&&(n.colorMask(bt,bt,bt,bt),st=bt)},setLocked:function(bt){C=bt},setClear:function(bt,wt,$t,rt,oe){oe===!0&&(bt*=rt,wt*=rt,$t*=rt),Y.set(bt,wt,$t,rt),ct.equals(Y)===!1&&(n.clearColor(bt,wt,$t,rt),ct.copy(Y))},reset:function(){C=!1,st=null,ct.set(-1,0,0,0)}}}function i(){let C=!1,Y=!1,st=null,ct=null,bt=null;return{setReversed:function(wt){if(Y!==wt){let $t=t.get("EXT_clip_control");wt?$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.ZERO_TO_ONE_EXT):$t.clipControlEXT($t.LOWER_LEFT_EXT,$t.NEGATIVE_ONE_TO_ONE_EXT),Y=wt;let rt=bt;bt=null,this.setClear(rt)}},getReversed:function(){return Y},setTest:function(wt){wt?St(n.DEPTH_TEST):Gt(n.DEPTH_TEST)},setMask:function(wt){st!==wt&&!C&&(n.depthMask(wt),st=wt)},setFunc:function(wt){if(Y&&(wt=qp[wt]),ct!==wt){switch(wt){case Al:n.depthFunc(n.NEVER);break;case El:n.depthFunc(n.ALWAYS);break;case Rl:n.depthFunc(n.LESS);break;case Ur:n.depthFunc(n.LEQUAL);break;case Pl:n.depthFunc(n.EQUAL);break;case Cl:n.depthFunc(n.GEQUAL);break;case Il:n.depthFunc(n.GREATER);break;case Ll:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ct=wt}},setLocked:function(wt){C=wt},setClear:function(wt){bt!==wt&&(bt=wt,Y&&(wt=1-wt),n.clearDepth(wt))},reset:function(){C=!1,st=null,ct=null,bt=null,Y=!1}}}function s(){let C=!1,Y=null,st=null,ct=null,bt=null,wt=null,$t=null,rt=null,oe=null;return{setTest:function(Ot){C||(Ot?St(n.STENCIL_TEST):Gt(n.STENCIL_TEST))},setMask:function(Ot){Y!==Ot&&!C&&(n.stencilMask(Ot),Y=Ot)},setFunc:function(Ot,Tt,ce){(st!==Ot||ct!==Tt||bt!==ce)&&(n.stencilFunc(Ot,Tt,ce),st=Ot,ct=Tt,bt=ce)},setOp:function(Ot,Tt,ce){(wt!==Ot||$t!==Tt||rt!==ce)&&(n.stencilOp(Ot,Tt,ce),wt=Ot,$t=Tt,rt=ce)},setLocked:function(Ot){C=Ot},setClear:function(Ot){oe!==Ot&&(n.clearStencil(Ot),oe=Ot)},reset:function(){C=!1,Y=null,st=null,ct=null,bt=null,wt=null,$t=null,rt=null,oe=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,M=null,v=null,S=null,b=null,x=null,w=new le(0,0,0),I=0,P=!1,L=null,k=null,U=null,G=null,W=null,$=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,tt=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=tt>=1):q.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=tt>=2);let et=null,mt={},Ct=n.getParameter(n.SCISSOR_BOX),ne=n.getParameter(n.VIEWPORT),Z=new We().fromArray(Ct),Mt=new We().fromArray(ne);function Lt(C,Y,st,ct){let bt=new Uint8Array(4),wt=n.createTexture();n.bindTexture(C,wt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let $t=0;$t<st;$t++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D(Y,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,bt):n.texImage2D(Y+$t,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,bt);return wt}let zt={};zt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),zt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),zt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),zt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),St(n.DEPTH_TEST),a.setFunc(Ur),vt(!1),ie(vu),St(n.CULL_FACE),ht(rr);function St(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Gt(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function Xe(C,Y){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===Y&&d[n.READ_FRAMEBUFFER]===Y?!1:(n.bindFramebuffer(n.FRAMEBUFFER,Y),d[n.DRAW_FRAMEBUFFER]=Y,d[n.READ_FRAMEBUFFER]=Y,!0):d[C]===Y?!1:(n.bindFramebuffer(C,Y),d[C]=Y,!0)}function Wt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function ue(C,Y){let st=g,ct=!1;if(C){st=f.get(Y),st===void 0&&(st=[],f.set(Y,st));let bt=C.textures;if(st.length!==bt.length||st[0]!==n.COLOR_ATTACHMENT0){for(let wt=0,$t=bt.length;wt<$t;wt++)st[wt]=n.COLOR_ATTACHMENT0+wt;st.length=bt.length,ct=!0}}else st[0]!==n.BACK&&(st[0]=n.BACK,ct=!0);ct&&n.drawBuffers(st)}function Te(C){return _!==C?(n.useProgram(C),_=C,!0):!1}let Q={[ar]:n.FUNC_ADD,[pp]:n.FUNC_SUBTRACT,[mp]:n.FUNC_REVERSE_SUBTRACT};Q[gp]=n.MIN,Q[xp]=n.MAX;let ft={[_p]:n.ZERO,[yp]:n.ONE,[vp]:n.SRC_COLOR,[Su]:n.SRC_ALPHA,[Ap]:n.SRC_ALPHA_SATURATE,[wp]:n.DST_COLOR,[Mp]:n.DST_ALPHA,[bp]:n.ONE_MINUS_SRC_COLOR,[wu]:n.ONE_MINUS_SRC_ALPHA,[Tp]:n.ONE_MINUS_DST_COLOR,[Sp]:n.ONE_MINUS_DST_ALPHA,[Ep]:n.CONSTANT_COLOR,[Rp]:n.ONE_MINUS_CONSTANT_COLOR,[Pp]:n.CONSTANT_ALPHA,[Cp]:n.ONE_MINUS_CONSTANT_ALPHA};function ht(C,Y,st,ct,bt,wt,$t,rt,oe,Ot){if(C===rr){p===!0&&(Gt(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),C!==fp){if(C!==m||Ot!==P){if((y!==ar||S!==ar)&&(n.blendEquation(n.FUNC_ADD),y=ar,S=ar),Ot)switch(C){case na:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFunc(n.ONE,n.ONE);break;case bu:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mu:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:qt("WebGLState: Invalid blending: ",C);break}else switch(C){case na:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ia:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case bu:qt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mu:qt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qt("WebGLState: Invalid blending: ",C);break}M=null,v=null,b=null,x=null,w.set(0,0,0),I=0,m=C,P=Ot}return}bt=bt||Y,wt=wt||st,$t=$t||ct,(Y!==y||bt!==S)&&(n.blendEquationSeparate(Q[Y],Q[bt]),y=Y,S=bt),(st!==M||ct!==v||wt!==b||$t!==x)&&(n.blendFuncSeparate(ft[st],ft[ct],ft[wt],ft[$t]),M=st,v=ct,b=wt,x=$t),(rt.equals(w)===!1||oe!==I)&&(n.blendColor(rt.r,rt.g,rt.b,oe),w.copy(rt),I=oe),m=C,P=!1}function It(C,Y){C.side===pn?Gt(n.CULL_FACE):St(n.CULL_FACE);let st=C.side===Tn;Y&&(st=!st),vt(st),C.blending===na&&C.transparent===!1?ht(rr):ht(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ct=C.stencilWrite;o.setTest(ct),ct&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),pe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):Gt(n.SAMPLE_ALPHA_TO_COVERAGE)}function vt(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function ie(C){C!==hp?(St(n.CULL_FACE),C!==k&&(C===vu?n.cullFace(n.BACK):C===up?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Gt(n.CULL_FACE),k=C}function kt(C){C!==U&&(V&&n.lineWidth(C),U=C)}function pe(C,Y,st){C?(St(n.POLYGON_OFFSET_FILL),(G!==Y||W!==st)&&(G=Y,W=st,a.getReversed()&&(Y=-Y,st=-st),n.polygonOffset(Y,st))):Gt(n.POLYGON_OFFSET_FILL)}function be(C){C?St(n.SCISSOR_TEST):Gt(n.SCISSOR_TEST)}function Pe(C){C===void 0&&(C=n.TEXTURE0+$-1),et!==C&&(n.activeTexture(C),et=C)}function F(C,Y,st){st===void 0&&(et===null?st=n.TEXTURE0+$-1:st=et);let ct=mt[st];ct===void 0&&(ct={type:void 0,texture:void 0},mt[st]=ct),(ct.type!==C||ct.texture!==Y)&&(et!==st&&(n.activeTexture(st),et=st),n.bindTexture(C,Y||zt[C]),ct.type=C,ct.texture=Y)}function an(){let C=mt[et];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function me(){try{n.compressedTexImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function Be(){try{n.compressedTexImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function ut(){try{n.texSubImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function Ke(){try{n.texSubImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function Xt(){try{n.compressedTexSubImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function Qt(){try{n.compressedTexSubImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function E(){try{n.texStorage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function T(){try{n.texStorage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function B(){try{n.texImage2D(...arguments)}catch(C){qt("WebGLState:",C)}}function it(){try{n.texImage3D(...arguments)}catch(C){qt("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function dt(C,Y){u[C]!==Y&&(n.pixelStorei(C,Y),u[C]=Y)}function gt(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){Mt.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),Mt.copy(C))}function K(C,Y){let st=c.get(Y);st===void 0&&(st=new WeakMap,c.set(Y,st));let ct=st.get(C);ct===void 0&&(ct=n.getUniformBlockIndex(Y,C.name),n.uniformBlockBinding(Y,ct,ct),st.set(C,ct))}function pt(C,Y,st){let bt=c.get(Y).get(C);l[bt]!==st&&(n.bindBufferBase(n.UNIFORM_BUFFER,bt,st),l[bt]=st)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},et=null,mt={},d={},l={},f=new WeakMap,g=[],_=null,p=!1,m=null,y=null,M=null,v=null,S=null,b=null,x=null,w=new le(0,0,0),I=0,P=!1,L=null,k=null,U=null,G=null,W=null,Z.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:St,disable:Gt,bindFramebuffer:Xe,getBoundFramebuffer:Wt,drawBuffers:ue,useProgram:Te,setBlending:ht,setMaterial:It,setFlipSided:vt,setCullFace:ie,setLineWidth:kt,setPolygonOffset:pe,setScissorTest:be,activeTexture:Pe,bindTexture:F,unbindTexture:an,compressedTexImage2D:me,compressedTexImage3D:Be,texImage2D:B,texImage3D:it,pixelStorei:dt,getParameter:j,updateUBOMapping:K,uniformBlockBinding:pt,texStorage2D:E,texStorage3D:T,texSubImage2D:ut,texSubImage3D:Ke,compressedTexSubImage2D:Xt,compressedTexSubImage3D:Qt,scissor:gt,viewport:J,reset:Dt}}function H1(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap,u=new Set,d,f=new WeakMap,g=new Set,_=new FinalizationRegistry(E=>g.delete(E)),p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(E,T){return p?new OffscreenCanvas(E,T):Ha("canvas")}function y(E,T,B){let it=1,j=Qt(E);if((j.width>B||j.height>B)&&(it=B/Math.max(j.width,j.height)),it<1)if(typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&E instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&E instanceof ImageBitmap||typeof VideoFrame<"u"&&E instanceof VideoFrame){let dt=Math.floor(it*j.width),gt=Math.floor(it*j.height);d===void 0&&(d=m(dt,gt));let J=T?m(dt,gt):d;return J.width=dt,J.height=gt,J.getContext("2d").drawImage(E,0,0,dt,gt),Yt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+dt+"x"+gt+")."),J}else return"data"in E&&Yt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),E;return E}function M(E){return E.type===si&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:E.generateMipmaps}function v(E){n.generateMipmap(E)}function S(E){return E.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:E.isWebGL3DRenderTarget?n.TEXTURE_3D:E.isWebGLArrayRenderTarget||E.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(E,T,B,it,j,dt=!1){if(E!==null){if(n[E]!==void 0)return n[E];Yt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+E+"'")}let gt;it&&(gt=t.get("EXT_texture_norm16"),gt||Yt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=T;if(T===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8),B===n.UNSIGNED_SHORT&&gt&&(J=gt.R16_EXT),B===n.SHORT&&gt&&(J=gt.R16_SNORM_EXT)),T===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),T===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8),B===n.UNSIGNED_SHORT&&gt&&(J=gt.RG16_EXT),B===n.SHORT&&gt&&(J=gt.RG16_SNORM_EXT)),T===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),T===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),T===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),T===n.RGB&&(B===n.UNSIGNED_SHORT&&gt&&(J=gt.RGB16_EXT),B===n.SHORT&&gt&&(J=gt.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),T===n.RGBA){let K=dt?Ga:Se.getTransfer(j);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=K===Ne?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&gt&&(J=gt.RGBA16_EXT),B===n.SHORT&&gt&&(J=gt.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(E,T){let B;return E?T===null||T===vi||T===lr?B=n.DEPTH24_STENCIL8:T===si?B=n.DEPTH32F_STENCIL8:T===ra&&(B=n.DEPTH24_STENCIL8,Yt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===vi||T===lr?B=n.DEPTH_COMPONENT24:T===si?B=n.DEPTH_COMPONENT32F:T===ra&&(B=n.DEPTH_COMPONENT16),B}function w(E,T){return M(E)===!0||E.isFramebufferTexture&&E.minFilter!==Je&&E.minFilter!==kn?Math.log2(Math.max(T.width,T.height))+1:E.mipmaps.length>0?E.mipmaps.length:E.isCompressedTexture&&Array.isArray(E.image)?T.mipmaps.length:1}function I(E){let T=new WeakRef(E);i.get(E).__ref=T,g.add(T),_.register(E,T,T)}function P(E){let T=i.get(E).__ref;T!==void 0&&(g.delete(T),_.unregister(T))}function L(E){U(E.target)}function k(E){G(E.target)}function U(E){E.removeEventListener("dispose",L),P(E),$(E),E.isVideoTexture&&h.delete(E),E.isHTMLTexture&&u.delete(E)}function G(E){E.removeEventListener("dispose",k),P(E),tt(E)}function W(){for(let E of g){let T=E.deref();T!==void 0&&(T.isRenderTarget===!0?G(T):U(T))}g.clear(),u.clear()}function $(E){let T=i.get(E);if(T.__webglInit===void 0)return;let B=E.source,it=f.get(B);if(it){let j=it[T.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(E),Object.keys(it).length===0&&f.delete(B)}i.remove(E)}function V(E){let T=i.get(E);n.deleteTexture(T.__webglTexture);let B=E.source,it=f.get(B);delete it[T.__cacheKey],a.memory.textures--}function tt(E){let T=i.get(E);T.__depthDisposeCallback&&T.__depthDisposeCallback();let B=E.depthTexture;if(B&&B.renderTarget===E&&U(B),E.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(T.__webglFramebuffer[j]))for(let dt=0;dt<T.__webglFramebuffer[j].length;dt++)n.deleteFramebuffer(T.__webglFramebuffer[j][dt]);else n.deleteFramebuffer(T.__webglFramebuffer[j]);T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer[j])}else{if(Array.isArray(T.__webglFramebuffer))for(let j=0;j<T.__webglFramebuffer.length;j++)n.deleteFramebuffer(T.__webglFramebuffer[j]);else n.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&n.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&n.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let j=0;j<T.__webglColorRenderbuffer.length;j++)T.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(T.__webglColorRenderbuffer[j]);T.__webglDepthRenderbuffer&&n.deleteRenderbuffer(T.__webglDepthRenderbuffer)}let it=E.textures;for(let j=0,dt=it.length;j<dt;j++){let gt=i.get(it[j]);gt.__webglTexture&&(n.deleteTexture(gt.__webglTexture),a.memory.textures--),i.remove(it[j])}i.remove(E)}let q=0;function et(){q=0}function mt(){return q}function Ct(E){q=E}function ne(){let E=q;return E>=s.maxTextures&&Yt("WebGLTextures: Trying to use "+(E+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,E}function Z(E){let T=[];return T.push(E.wrapS),T.push(E.wrapT),T.push(E.wrapR||0),T.push(E.magFilter),T.push(E.minFilter),T.push(E.anisotropy),T.push(E.internalFormat),T.push(E.format),T.push(E.type),T.push(E.generateMipmaps),T.push(E.mipmapsAutoUpdate),T.push(E.premultiplyAlpha),T.push(E.flipY),T.push(E.unpackAlignment),T.push(E.colorSpace),T.join()}function Mt(E,T){let B=i.get(E);if(E.isVideoTexture&&Ke(E),E.isRenderTargetTexture===!1&&E.isExternalTexture!==!0&&E.version>0&&B.__version!==E.version){let it=E.image;if(it===null)Yt("WebGLRenderer: Texture marked for update but no image data found.");else if(it.complete===!1)Yt("WebGLRenderer: Texture marked for update but image is incomplete");else{ht(B,E,T);return}}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+T)}function Lt(E,T){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ht(B,E,T);return}else E.isExternalTexture&&(B.__webglTexture=E.sourceTexture?E.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+T)}function zt(E,T){let B=i.get(E);if(E.isRenderTargetTexture===!1&&E.version>0&&B.__version!==E.version){ht(B,E,T);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+T)}function St(E,T){let B=i.get(E);if(E.version>0&&B.__version!==E.version){It(B,E,T);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+T)}let Gt={[Fr]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[Dl]:n.MIRRORED_REPEAT},Xe={[Je]:n.NEAREST,[ac]:n.NEAREST_MIPMAP_NEAREST,[Lu]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[Dp]:n.LINEAR_MIPMAP_NEAREST,[or]:n.LINEAR_MIPMAP_LINEAR},Wt={[Op]:n.NEVER,[Gu]:n.ALWAYS,[kp]:n.LESS,[Bu]:n.LEQUAL,[Bp]:n.EQUAL,[zu]:n.GEQUAL,[zp]:n.GREATER,[Gp]:n.NOTEQUAL};function ue(E,T){let B=T.magFilter,it=T.minFilter;if(T.type===si&&T.format!==Ui&&T.format!==zi&&t.has("OES_texture_float_linear")===!1&&((B!==Je||it!==Je&&it!==ac)&&Ni("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=Je,it=it!==Je&&it!==kn&&T.mipmaps.length>0?ac:Je),n.texParameteri(E,n.TEXTURE_WRAP_S,Gt[T.wrapS]),n.texParameteri(E,n.TEXTURE_WRAP_T,Gt[T.wrapT]),(E===n.TEXTURE_3D||E===n.TEXTURE_2D_ARRAY)&&n.texParameteri(E,n.TEXTURE_WRAP_R,Gt[T.wrapR]),n.texParameteri(E,n.TEXTURE_MAG_FILTER,Xe[B]),n.texParameteri(E,n.TEXTURE_MIN_FILTER,Xe[it]),T.compareFunction&&(n.texParameteri(E,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(E,n.TEXTURE_COMPARE_FUNC,Wt[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===Je||T.minFilter!==Lu&&T.minFilter!==or||T.type===si&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||i.get(T).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(E,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,s.getMaxAnisotropy())),i.get(T).__currentAnisotropy=T.anisotropy}}}function Te(E,T){let B=!1;E.__webglInit===void 0&&(E.__webglInit=!0,T.addEventListener("dispose",L),I(T));let it=T.source,j=f.get(it);j===void 0&&(j={},f.set(it,j));let dt=Z(T);if(dt!==E.__cacheKey){j[dt]===void 0&&(j[dt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[dt].usedTimes++;let gt=j[E.__cacheKey];gt!==void 0&&(j[E.__cacheKey].usedTimes--,gt.usedTimes===0&&V(T)),E.__cacheKey=dt,E.__webglTexture=j[dt].texture}return B}function Q(E,T,B){return Math.floor(Math.floor(E/B)/T)}function ft(E,T,B,it){let dt=E.updateRanges;if(dt.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,T.width,T.height,B,it,T.data);else{dt.sort((Dt,C)=>Dt.start-C.start);let gt=0;for(let Dt=1;Dt<dt.length;Dt++){let C=dt[gt],Y=dt[Dt],st=C.start+C.count,ct=Q(Y.start,T.width,4),bt=Q(C.start,T.width,4);Y.start<=st+1&&ct===bt&&Q(Y.start+Y.count-1,T.width,4)===ct?C.count=Math.max(C.count,Y.start+Y.count-C.start):(++gt,dt[gt]=Y)}dt.length=gt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),pt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,T.width);for(let Dt=0,C=dt.length;Dt<C;Dt++){let Y=dt[Dt],st=Math.floor(Y.start/4),ct=Math.ceil(Y.count/4),bt=st%T.width,wt=Math.floor(st/T.width),$t=ct,rt=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,bt),e.pixelStorei(n.UNPACK_SKIP_ROWS,wt),e.texSubImage2D(n.TEXTURE_2D,0,bt,wt,$t,rt,B,it,T.data)}E.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,pt)}}function ht(E,T,B){let it=n.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(it=n.TEXTURE_2D_ARRAY),T.isData3DTexture&&(it=n.TEXTURE_3D);let j=Te(E,T),dt=T.source;e.bindTexture(it,E.__webglTexture,n.TEXTURE0+B);let gt=i.get(dt);if(dt.version!==gt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&T.image instanceof ImageBitmap)===!1){let rt=Se.getPrimaries(Se.workingColorSpace),oe=T.colorSpace===cs?null:Se.getPrimaries(T.colorSpace),Ot=T.colorSpace===cs||rt===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ot)}e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment);let K=y(T.image,!1,s.maxTextureSize);K=Xt(T,K);let pt=r.convert(T.format,T.colorSpace),Dt=r.convert(T.type),C=b(T.internalFormat,pt,Dt,T.normalized,T.colorSpace,T.isVideoTexture);ue(it,T);let Y,st=T.mipmaps,ct=T.isVideoTexture!==!0,bt=gt.__version===void 0||j===!0,wt=dt.dataReady,$t=w(T,K);if(T.isDepthTexture)C=x(T.format===zi,T.type),bt&&(ct?e.texStorage2D(n.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,pt,Dt,null));else if(T.isDataTexture)if(st.length>0){ct&&bt&&e.texStorage2D(n.TEXTURE_2D,$t,C,st[0].width,st[0].height);for(let rt=0,oe=st.length;rt<oe;rt++)Y=st[rt],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,pt,Dt,Y.data):e.texImage2D(n.TEXTURE_2D,rt,C,Y.width,Y.height,0,pt,Dt,Y.data);T.generateMipmaps=!1}else ct?(bt&&e.texStorage2D(n.TEXTURE_2D,$t,C,K.width,K.height),wt&&ft(T,K,pt,Dt)):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,pt,Dt,K.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){ct&&bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,C,st[0].width,st[0].height,K.depth);for(let rt=0,oe=st.length;rt<oe;rt++)if(Y=st[rt],T.format!==Mi)if(pt!==null)if(ct){if(wt)if(T.layerUpdates.size>0){let Ot=ju(Y.width,Y.height,T.format,T.type);for(let Tt of T.layerUpdates){let ce=Y.data.subarray(Tt*Ot/Y.data.BYTES_PER_ELEMENT,(Tt+1)*Ot/Y.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,Tt,Y.width,Y.height,1,pt,ce)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,pt,Y.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,rt,C,Y.width,Y.height,K.depth,0,Y.data,0,0);else Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ct?wt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,rt,0,0,0,Y.width,Y.height,K.depth,pt,Dt,Y.data):e.texImage3D(n.TEXTURE_2D_ARRAY,rt,C,Y.width,Y.height,K.depth,0,pt,Dt,Y.data);T.layerUpdates.size>0&&T.clearLayerUpdates()}else{ct&&bt&&e.texStorage2D(n.TEXTURE_2D,$t,C,st[0].width,st[0].height);for(let rt=0,oe=st.length;rt<oe;rt++)Y=st[rt],T.format!==Mi?pt!==null?ct?wt&&e.compressedTexSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,pt,Y.data):e.compressedTexImage2D(n.TEXTURE_2D,rt,C,Y.width,Y.height,0,Y.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,Y.width,Y.height,pt,Dt,Y.data):e.texImage2D(n.TEXTURE_2D,rt,C,Y.width,Y.height,0,pt,Dt,Y.data)}else if(T.isDataArrayTexture)if(ct){if(bt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,$t,C,K.width,K.height,K.depth),wt)if(T.layerUpdates.size>0){let rt=ju(K.width,K.height,T.format,T.type);for(let oe of T.layerUpdates){let Ot=K.data.subarray(oe*rt/K.data.BYTES_PER_ELEMENT,(oe+1)*rt/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,oe,K.width,K.height,1,pt,Dt,Ot)}T.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,pt,Dt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,pt,Dt,K.data);else if(T.isData3DTexture)ct?(bt&&e.texStorage3D(n.TEXTURE_3D,$t,C,K.width,K.height,K.depth),wt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,pt,Dt,K.data)):e.texImage3D(n.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,pt,Dt,K.data);else if(T.isFramebufferTexture){if(bt)if(ct)e.texStorage2D(n.TEXTURE_2D,$t,C,K.width,K.height);else{let rt=K.width,oe=K.height;for(let Ot=0;Ot<$t;Ot++)e.texImage2D(n.TEXTURE_2D,Ot,C,rt,oe,0,pt,Dt,null),rt>>=1,oe>>=1}}else if(T.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let rt=n.canvas;if(rt.getAttribute("content")!=="drawable"&&rt.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==rt){rt.appendChild(K),u.add(T),rt.onpaint=ce=>{let on=ce.changedElements;for(let ui of u)on.includes(ui.image)&&(ui.needsUpdate=!0)},rt.requestPaint();return}let oe;try{oe=rt.getElementImageDefaultSize(K)}catch(ce){if(ce.name!=="InvalidStateError")throw ce;rt.requestPaint();return}let Ot=Math.ceil(oe.width),Tt=Math.ceil(oe.height);if(Ot===0||Tt===0)return;(bt||E.__width!==Ot||E.__height!==Tt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ot,Tt,0,n.RGBA,n.UNSIGNED_BYTE,null),E.__width=Ot,E.__height=Tt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ot,height:Tt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(st.length>0){if(ct&&bt){let rt=Qt(st[0]);e.texStorage2D(n.TEXTURE_2D,$t,C,rt.width,rt.height)}for(let rt=0,oe=st.length;rt<oe;rt++)Y=st[rt],ct?wt&&e.texSubImage2D(n.TEXTURE_2D,rt,0,0,pt,Dt,Y):e.texImage2D(n.TEXTURE_2D,rt,C,pt,Dt,Y);T.generateMipmaps=!1}else if(ct){if(bt){let rt=Qt(K);e.texStorage2D(n.TEXTURE_2D,$t,C,rt.width,rt.height)}wt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,pt,Dt,K)}else e.texImage2D(n.TEXTURE_2D,0,C,pt,Dt,K);M(T)&&T.mipmapsAutoUpdate===!0&&v(it),gt.__version=dt.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function It(E,T,B){if(T.image.length!==6)return;let it=Te(E,T),j=T.source;e.bindTexture(n.TEXTURE_CUBE_MAP,E.__webglTexture,n.TEXTURE0+B);let dt=i.get(j);if(j.version!==dt.__version||it===!0){e.activeTexture(n.TEXTURE0+B);let gt=Se.getPrimaries(Se.workingColorSpace),J=T.colorSpace===cs?null:Se.getPrimaries(T.colorSpace),K=T.colorSpace===cs||gt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,T.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,T.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let pt=T.isCompressedTexture||T.image[0].isCompressedTexture,Dt=T.image[0]&&T.image[0].isDataTexture,C=[];for(let Tt=0;Tt<6;Tt++)!pt&&!Dt?C[Tt]=y(T.image[Tt],!0,s.maxCubemapSize):C[Tt]=Dt?T.image[Tt].image:T.image[Tt],C[Tt]=Xt(T,C[Tt]);let Y=C[0],st=r.convert(T.format,T.colorSpace),ct=r.convert(T.type),bt=b(T.internalFormat,st,ct,T.normalized,T.colorSpace),wt=T.isVideoTexture!==!0,$t=dt.__version===void 0||it===!0,rt=j.dataReady,oe=w(T,Y);ue(n.TEXTURE_CUBE_MAP,T);let Ot;if(T.isDepthTexture){if(bt=x(T.format===zi,T.type),$t)if(wt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,bt,Y.width,Y.height);else for(let Tt=0;Tt<6;Tt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,Y.width,Y.height,0,st,ct,null)}else if(pt){wt&&$t&&e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,bt,Y.width,Y.height);for(let Tt=0;Tt<6;Tt++){Ot=C[Tt].mipmaps;for(let ce=0;ce<Ot.length;ce++){let on=Ot[ce];T.format!==Mi?st!==null?wt?rt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,on.width,on.height,st,on.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,bt,on.width,on.height,0,on.data):Yt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,0,0,on.width,on.height,st,ct,on.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce,bt,on.width,on.height,0,st,ct,on.data)}}}else{if(Ot=T.mipmaps,wt&&$t){Ot.length>0&&oe++;let Tt=Qt(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,oe,bt,Tt.width,Tt.height)}for(let Tt=0;Tt<6;Tt++)if(Dt){wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,C[Tt].width,C[Tt].height,st,ct,C[Tt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,C[Tt].width,C[Tt].height,0,st,ct,C[Tt].data);for(let ce=0;ce<Ot.length;ce++){let ui=Ot[ce].image[Tt].image;wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,ui.width,ui.height,st,ct,ui.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,bt,ui.width,ui.height,0,st,ct,ui.data)}}else{wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,0,0,st,ct,C[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,0,bt,st,ct,C[Tt]);for(let ce=0;ce<Ot.length;ce++){let on=Ot[ce];wt?rt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,0,0,st,ct,on.image[Tt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Tt,ce+1,bt,st,ct,on.image[Tt])}}}M(T)&&T.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),dt.__version=j.version,T.onUpdate&&T.onUpdate(T)}E.__version=T.version}function vt(E,T,B,it,j,dt){let gt=r.convert(B.format,B.colorSpace),J=r.convert(B.type),K=b(B.internalFormat,gt,J,B.normalized,B.colorSpace),pt=i.get(T),Dt=i.get(B);if(Dt.__renderTarget=T,!pt.__hasExternalTextures){let C=Math.max(1,T.width>>dt),Y=Math.max(1,T.height>>dt);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,dt,K,C,Y,T.depth,0,gt,J,null):e.texImage2D(j,dt,K,C,Y,0,gt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,E),ut(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,it,j,Dt.__webglTexture,0,Be(T)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,it,j,Dt.__webglTexture,dt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function ie(E,T,B){if(n.bindRenderbuffer(n.RENDERBUFFER,E),T.depthBuffer){let it=T.depthTexture,j=it&&it.isDepthTexture?it.type:null,dt=x(T.stencilBuffer,j),gt=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;ut(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),dt,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),dt,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,dt,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,gt,n.RENDERBUFFER,E)}else{let it=T.textures;for(let j=0;j<it.length;j++){let dt=it[j],gt=r.convert(dt.format,dt.colorSpace),J=r.convert(dt.type),K=b(dt.internalFormat,gt,J,dt.normalized,dt.colorSpace);ut(T)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Be(T),K,T.width,T.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,Be(T),K,T.width,T.height):n.renderbufferStorage(n.RENDERBUFFER,K,T.width,T.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function kt(E,T,B){let it=T.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,E),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(T.depthTexture);j.__renderTarget=T;let dt=it?T.depthTexture.image[0]:T.depthTexture.image;(!j.__webglTexture||dt.width!==T.width||dt.height!==T.height)&&(dt.width=T.width,dt.height=T.height,T.depthTexture.needsUpdate=!0),it?St(T.depthTexture,0):Mt(T.depthTexture,0);let gt=j.__webglTexture,J=Be(T),K=it?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,pt=T.depthTexture.format===zi?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(T.depthTexture.format===Ui)ut(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pt,K,gt,0);else if(T.depthTexture.format===zi)ut(T)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,pt,K,gt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,pt,K,gt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function pe(E){let T=i.get(E),B=E.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==E.depthTexture){let it=E.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),it){let j=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,it.removeEventListener("dispose",j)};it.addEventListener("dispose",j),T.__depthDisposeCallback=j}T.__boundDepthTexture=it}if(E.depthTexture&&!T.__autoAllocateDepthBuffer)if(B)for(let it=0;it<6;it++)kt(T.__webglFramebuffer[it],E,it);else E.texture.mipmaps.length>0?kt(T.__webglFramebuffer[0],E,0):kt(T.__webglFramebuffer,E,0);else if(B){T.__webglDepthbuffer=[];for(let it=0;it<6;it++)if(e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[it]),T.__webglDepthbuffer[it]===void 0)T.__webglDepthbuffer[it]=n.createRenderbuffer(),ie(T.__webglDepthbuffer[it],E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer[it];n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}}else if(E.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=n.createRenderbuffer(),ie(T.__webglDepthbuffer,E,!1);else{let j=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,dt=T.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,dt),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,dt)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function be(E,T,B){let it=i.get(E);T!==void 0&&vt(it.__webglFramebuffer,E,E.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&pe(E)}function Pe(E){let T=E.texture,B=i.get(E),it=i.get(T);E.addEventListener("dispose",k),I(E);let j=E.textures,dt=E.isWebGLCubeRenderTarget===!0,gt=j.length>1;if(gt||(it.__webglTexture===void 0&&(it.__webglTexture=n.createTexture()),it.__version=T.version,a.memory.textures++),dt){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(T.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let K=0;K<T.mipmaps.length;K++)B.__webglFramebuffer[J][K]=n.createFramebuffer()}else B.__webglFramebuffer[J]=n.createFramebuffer()}else{if(T.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<T.mipmaps.length;J++)B.__webglFramebuffer[J]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(gt)for(let J=0,K=j.length;J<K;J++){let pt=i.get(j[J]);pt.__webglTexture===void 0&&(pt.__webglTexture=n.createTexture(),a.memory.textures++)}if(E.samples>0&&ut(E)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];B.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let pt=r.convert(K.format,K.colorSpace),Dt=r.convert(K.type),C=b(K.internalFormat,pt,Dt,K.normalized,K.colorSpace,E.isXRRenderTarget===!0),Y=Be(E);n.renderbufferStorageMultisample(n.RENDERBUFFER,Y,C,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,B.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),E.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),ie(B.__webglDepthRenderbuffer,E,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(dt){e.bindTexture(n.TEXTURE_CUBE_MAP,it.__webglTexture),ue(n.TEXTURE_CUBE_MAP,T);for(let J=0;J<6;J++)if(T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)vt(B.__webglFramebuffer[J][K],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else vt(B.__webglFramebuffer[J],E,T,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);M(T)?v(n.TEXTURE_CUBE_MAP):T.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}else if(gt){for(let J=0,K=j.length;J<K;J++){let pt=j[J],Dt=i.get(pt),C=n.TEXTURE_2D;(E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(C=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Dt.__webglTexture),ue(C,pt),vt(B.__webglFramebuffer,E,pt,n.COLOR_ATTACHMENT0+J,C,0),M(pt)&&v(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((E.isWebGL3DRenderTarget||E.isWebGLArrayRenderTarget)&&(J=E.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,it.__webglTexture),ue(J,T),T.mipmaps.length>0)for(let K=0;K<T.mipmaps.length;K++)vt(B.__webglFramebuffer[K],E,T,n.COLOR_ATTACHMENT0,J,K);else vt(B.__webglFramebuffer,E,T,n.COLOR_ATTACHMENT0,J,0);M(T)?v(J):T.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,T.mipmaps.length-1),e.unbindTexture()}E.depthBuffer&&pe(E)}function F(E){let T=E.textures;for(let B=0,it=T.length;B<it;B++){let j=T[B];if(M(j)&&j.mipmapsAutoUpdate===!0){let dt=S(E),gt=i.get(j).__webglTexture;e.bindTexture(dt,gt),v(dt),e.unbindTexture()}}}let an=[];function me(E){if(E.samples>0){if(ut(E)===!1){let T=E.textures,B=E.width,it=E.height,j=n.COLOR_BUFFER_BIT,dt=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,gt=i.get(E),J=T.length>1;if(J)for(let pt=0;pt<T.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,gt.__webglMultisampledFramebuffer),E.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglFramebuffer);for(let pt=0;pt<T.length;pt++){if(E.resolveDepthBuffer&&(E.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),E.stencilBuffer&&E.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Dt=i.get(T[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,B,it,0,0,B,it,j,n.NEAREST),l===!0&&(an.length=0,an.push(n.COLOR_ATTACHMENT0+pt),E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&an.push(dt),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,an))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let pt=0;pt<T.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,gt.__webglColorRenderbuffer[pt]);let Dt=i.get(T[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,gt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,gt.__webglMultisampledFramebuffer)}else if(E.depthBuffer&&E.storeMultisampledDepthBuffer===!1&&l){let T=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[T])}}}function Be(E){return Math.min(s.maxSamples,E.samples)}function ut(E){let T=i.get(E);return E.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function Ke(E){let T=a.render.frame;h.get(E)!==T&&(h.set(E,T),E.update())}function Xt(E,T){let B=E.colorSpace,it=E.format,j=E.type;return E.isCompressedTexture===!0||E.isVideoTexture===!0||B!==za&&B!==cs&&(Se.getTransfer(B)===Ne?(it!==Mi||j!==Vn)&&Yt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qt("WebGLTextures: Unsupported texture color space:",B)),T}function Qt(E){return typeof HTMLImageElement<"u"&&E instanceof HTMLImageElement?(c.width=E.naturalWidth||E.width,c.height=E.naturalHeight||E.height):typeof VideoFrame<"u"&&E instanceof VideoFrame?(c.width=E.displayWidth,c.height=E.displayHeight):(c.width=E.width,c.height=E.height),c}this.allocateTextureUnit=ne,this.resetTextureUnits=et,this.getTextureUnits=mt,this.setTextureUnits=Ct,this.setTexture2D=Mt,this.setTexture2DArray=Lt,this.setTexture3D=zt,this.setTextureCube=St,this.rebindTextures=be,this.setupRenderTarget=Pe,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=pe,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=ut,this.dispose=W}function V1(n,t){function e(i,s=cs){let r,a=Se.getTransfer(s);if(i===Vn)return n.UNSIGNED_BYTE;if(i===lc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===cc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uu)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fu)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Du)return n.BYTE;if(i===Nu)return n.SHORT;if(i===ra)return n.UNSIGNED_SHORT;if(i===oc)return n.INT;if(i===vi)return n.UNSIGNED_INT;if(i===si)return n.FLOAT;if(i===bi)return n.HALF_FLOAT;if(i===Ou)return n.ALPHA;if(i===ku)return n.RGB;if(i===Mi)return n.RGBA;if(i===Ui)return n.DEPTH_COMPONENT;if(i===zi)return n.DEPTH_STENCIL;if(i===hc)return n.RED;if(i===uc)return n.RED_INTEGER;if(i===Is)return n.RG;if(i===dc)return n.RG_INTEGER;if(i===fc)return n.RGBA_INTEGER;if(i===vo||i===bo||i===Mo||i===So)if(a===Ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===vo)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===vo)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===bo)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Mo)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===So)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===pc||i===mc||i===gc||i===xc)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===pc)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===mc)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===gc)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xc)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===_c||i===yc||i===vc||i===bc||i===Mc||i===wo||i===Sc)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===_c||i===yc)return a===Ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===vc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===bc)return r.COMPRESSED_R11_EAC;if(i===Mc)return r.COMPRESSED_SIGNED_R11_EAC;if(i===wo)return r.COMPRESSED_RG11_EAC;if(i===Sc)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===wc||i===Tc||i===Ac||i===Ec||i===Rc||i===Pc||i===Cc||i===Ic||i===Lc||i===Dc||i===Nc||i===Uc||i===Fc||i===Oc)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===wc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Tc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ac)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ec)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Rc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Pc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Cc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ic)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Lc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Dc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Nc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Uc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Fc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Oc)return a===Ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===kc||i===Bc||i===zc)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===kc)return a===Ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Bc)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===zc)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===Hc||i===To||i===Vc)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Gc)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Hc)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===To)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Vc)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===lr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var W1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,X1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,fd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ka(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ni({vertexShader:W1,fragmentShader:X1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ve(new ki(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},pd=class extends _i{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null,_=typeof XRWebGLBinding<"u",p=new fd,m={},y=e.getContextAttributes(),M=null,v=null,S=[],b=[],x=new nt,w=null,I=null,P=new Mn;P.viewport=new We;let L=new Mn;L.viewport=new We;let k=[P,L],U=new ic,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let Mt=S[Z];return Mt===void 0&&(Mt=new Hr,S[Z]=Mt),Mt.getTargetRaySpace()},this.getControllerGrip=function(Z){let Mt=S[Z];return Mt===void 0&&(Mt=new Hr,S[Z]=Mt),Mt.getGripSpace()},this.getHand=function(Z){let Mt=S[Z];return Mt===void 0&&(Mt=new Hr,S[Z]=Mt),Mt.getHandSpace()};function $(Z){let Mt=b.indexOf(Z.inputSource);if(Mt===-1)return;let Lt=S[Mt];Lt!==void 0&&(Lt.update(Z.inputSource,Z.frame,c||a),Lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",$),s.removeEventListener("selectstart",$),s.removeEventListener("selectend",$),s.removeEventListener("squeeze",$),s.removeEventListener("squeezestart",$),s.removeEventListener("squeezeend",$),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",tt);for(let Z=0;Z<S.length;Z++){let Mt=b[Z];Mt!==null&&(b[Z]=null,S[Z].disconnect(Mt))}G=null,W=null,p.reset();for(let Z in m)delete m[Z];if(t.setRenderTarget(M),f=null,d=null,u=null,s=null,v=null,ne.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Yt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&_&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(M=t.getRenderTarget(),s.addEventListener("select",$),s.addEventListener("selectstart",$),s.addEventListener("selectend",$),s.addEventListener("squeeze",$),s.addEventListener("squeezestart",$),s.addEventListener("squeezeend",$),s.addEventListener("end",V),s.addEventListener("inputsourceschange",tt),y.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(x),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,zt=null,St=null;y.depth&&(St=y.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=y.stencil?zi:Ui,zt=y.stencil?lr:vi);let Gt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Gt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Qn(d.textureWidth,d.textureHeight,{format:Mi,type:Vn,depthTexture:new os(d.textureWidth,d.textureHeight,zt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:y.stencil,colorSpace:t.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new Qn(f.framebufferWidth,f.framebufferHeight,{format:Mi,type:Vn,colorSpace:t.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),ne.setContext(s),ne.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function tt(Z){for(let Mt=0;Mt<Z.removed.length;Mt++){let Lt=Z.removed[Mt],zt=b.indexOf(Lt);zt>=0&&(b[zt]=null,S[zt].disconnect(Lt))}for(let Mt=0;Mt<Z.added.length;Mt++){let Lt=Z.added[Mt],zt=b.indexOf(Lt);if(zt===-1){for(let Gt=0;Gt<S.length;Gt++)if(Gt>=b.length){b.push(Lt),zt=Gt;break}else if(b[Gt]===null){b[Gt]=Lt,zt=Gt;break}if(zt===-1)break}let St=S[zt];St&&St.connect(Lt)}}function q(Z,Mt){Mt===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(Mt.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let Mt=Z.near,Lt=Z.far;p.texture!==null&&(p.depthNear>0&&(Mt=p.depthNear),p.depthFar>0&&(Lt=p.depthFar)),U.near=L.near=P.near=Mt,U.far=L.far=P.far=Lt,(G!==U.near||W!==U.far)&&(s.updateRenderState({depthNear:U.near,depthFar:U.far}),G=U.near,W=U.far),U.layers.mask=Z.layers.mask|6,P.layers.mask=U.layers.mask&-5,L.layers.mask=U.layers.mask&-3;let zt=Z.parent,St=U.cameras;q(U,zt);for(let Gt=0;Gt<St.length;Gt++)q(St[Gt],zt);U.projectionMatrix.copy(P.projectionMatrix),U.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),et(Z,U,zt)};function et(Z,Mt,Lt){Lt===null?Z.matrix.copy(Mt.matrixWorld):(Z.matrix.copy(Lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(Mt.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(Mt.projectionMatrix),Z.projectionMatrixInverse.copy(Mt.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Br*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return U},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(U)},this.getCameraTexture=function(Z){return m[Z]};let mt=null;function Ct(Z,Mt){if(h=Mt.getViewerPose(c||a),g=Mt,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let zt=!1;Lt.length!==U.cameras.length&&(U.cameras.length=0,zt=!0);for(let Wt=0;Wt<Lt.length;Wt++){let ue=Lt[Wt],Te=null;if(f!==null)Te=f.getViewport(ue);else{let ft=u.getViewSubImage(d,ue);Te=ft.viewport,Wt===0&&(t.setRenderTargetTextures(v,ft.colorTexture,ft.depthStencilTexture),t.setRenderTarget(v))}let Q=k[Wt];Q===void 0&&(Q=new Mn,Q.layers.enable(Wt),Q.viewport=new We,k[Wt]=Q),Q.matrix.fromArray(ue.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(ue.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Te.x,Te.y,Te.width,Te.height),Wt===0&&(U.matrix.copy(Q.matrix),U.matrix.decompose(U.position,U.quaternion,U.scale)),zt===!0&&U.cameras.push(Q)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&_){u=i.getBinding();let Wt=u.getDepthInformation(Lt[0]);Wt&&Wt.isValid&&Wt.texture&&p.init(Wt,s.renderState)}if(St&&St.includes("camera-access")&&_){t.state.unbindTexture(),u=i.getBinding();for(let Wt=0;Wt<Lt.length;Wt++){let ue=Lt[Wt].camera;if(ue){let Te=m[ue];Te||(Te=new Ka,m[ue]=Te);let Q=u.getCameraImage(ue);Te.sourceTexture=Q}}}}for(let Lt=0;Lt<S.length;Lt++){let zt=b[Lt],St=S[Lt];zt!==null&&St!==void 0&&St.update(zt,Mt,c||a)}mt&&mt(Z,Mt),Mt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Mt}),g=null}let ne=new wm;ne.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){mt=Z},this.dispose=function(){}}},q1=new Fe,Nm=new ee;Nm.set(-1,0,0,0,1,0,0,0,1);function Y1(n,t){function e(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,Zu(n)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function s(p,m,y,M,v){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(p,m):m.isMeshLambertMaterial?(r(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(p,m),u(p,m)):m.isMeshPhongMaterial?(r(p,m),h(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(p,m),d(p,m),m.isMeshPhysicalMaterial&&f(p,m,v)):m.isMeshMatcapMaterial?(r(p,m),g(p,m)):m.isMeshDepthMaterial?r(p,m):m.isMeshDistanceMaterial?(r(p,m),_(p,m)):m.isMeshNormalMaterial?r(p,m):m.isLineBasicMaterial?(a(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?l(p,m,y,M):m.isSpriteMaterial?c(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,e(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Tn&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,e(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Tn&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,e(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,e(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);let y=t.get(m),M=y.envMap,v=y.envMapRotation;M&&(p.envMap.value=M,p.envMapRotation.value.setFromMatrix4(q1.makeRotationFromEuler(v)).transpose(),M.isCubeTexture&&M.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply(Nm),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,p.aoMapTransform))}function a(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function l(p,m,y,M){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*y,p.scale.value=M*.5,m.map&&(p.map.value=m.map,e(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function c(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,e(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,e(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function h(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function d(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,y){p.ior.value=m.ior,m.diffuseRoughness>0&&(p.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(p.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,p.diffuseRoughnessMapTransform))),m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Tn&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,p.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=y.texture,p.transmissionSamplerSize.value.set(y.width,y.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function _(p,m){let y=t.get(m).light;p.referencePosition.value.setFromMatrixPosition(y.matrixWorld),p.nearDistance.value=y.shadow.camera.near,p.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function $1(n,t,e,i){let s={},r={};function a(y,M){let v=M.program;i.uniformBlockBinding(y,v,s[y.id])}function o(y,M){let v=s[y.id];v===void 0&&(g(y),v=l(y),s[y.id]=v,y.addEventListener("dispose",p));let S=M.program;i.updateUBOMapping(y,S);let b=t.render.frame;r[y.id]!==b&&(c(y),r[y.id]=b)}function l(y){let M=n.createBuffer(),v=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,v,S),n.bindBuffer(n.UNIFORM_BUFFER,null),M}function c(y){let M=s[y.id],v=y.uniforms,S=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let b=0,x=v.length;b<x;b++){let w=v[b];if(Array.isArray(w))for(let I=0,P=w.length;I<P;I++)h(w[I],b,I,S);else h(w,b,0,S)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(y,M,v,S){if(d(y,M,v,S)===!0){let b=y.__offset,x=y.value;if(Array.isArray(x)){let w=0;for(let I=0;I<x.length;I++){let P=x[I],L=_(P,!0);u(P,y.__data,w),w+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,b,y.__data)}}function u(y,M,v){typeof y=="number"||typeof y=="boolean"?M[v]=y:y.isMatrix3?(M[v]=y.elements[0],M[v+1]=y.elements[1],M[v+2]=y.elements[2],M[v+3]=0,M[v+4]=y.elements[3],M[v+5]=y.elements[4],M[v+6]=y.elements[5],M[v+7]=0,M[v+8]=y.elements[6],M[v+9]=y.elements[7],M[v+10]=y.elements[8],M[v+11]=0):ArrayBuffer.isView(y)?M.set(y.subarray(0,M.length-v),v):y.toArray(M,v)}function d(y,M,v,S){let b=y.value,x=M+"_"+v;if(Array.isArray(b)){S[x]===void 0&&(S[x]=[]);let w=S[x],I=!1;for(let P=0;P<b.length;P++)f(b[P],w,P)===!0&&(I=!0);return I}return f(b,S,x)}function f(y,M,v){if(M[v]===void 0)return typeof y=="number"||typeof y=="boolean"?M[v]=y:ArrayBuffer.isView(y)?M[v]=y.slice():M[v]=y.clone(),!0;{let S=M[v];if(typeof y=="number"||typeof y=="boolean"){if(S!==y)return M[v]=y,!0}else{if(ArrayBuffer.isView(y))return!0;if(S.equals(y)===!1)return S.copy(y),!0}}return!1}function g(y){let M=y.uniforms,v=0,S=16;for(let x=0,w=M.length;x<w;x++){let I=Array.isArray(M[x])?M[x]:[M[x]];for(let P=0,L=I.length;P<L;P++){let k=I[P],U=Array.isArray(k.value)?k.value:[k.value],G=Array.isArray(M[x])||Array.isArray(k.value),W=v;for(let V=0,tt=U.length;V<tt;V++){let q=U[V],et=_(q,G),mt=v%S,Ct=mt%et.boundary,ne=mt+Ct;v+=Ct,ne!==0&&S-ne<et.storage&&(v+=S-ne),V===0&&(W=v),v+=et.storage}let $=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new $((v-W)/Float32Array.BYTES_PER_ELEMENT),k.__offset=W}}let b=v%S;return b>0&&(v+=S-b),y.__size=v,y.__cache={},this}function _(y,M){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=16,v.storage=48):y.isMatrix4?(v.boundary=16,v.storage=64):y.isTexture?Yt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(v.boundary=16,v.storage=y.byteLength):Yt("WebGLRenderer: Unsupported uniform value type.",y),M===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function p(y){let M=y.target;M.removeEventListener("dispose",p),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let y in s)n.deleteBuffer(s[y]);s={},r={}}return{bind:a,update:o,dispose:m}}var Z1=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Gi=null;function J1(){return Gi===null&&(Gi=new Ya(Z1,16,16,Is,bi),Gi.name="DFG_LUT",Gi.minFilter=kn,Gi.magFilter=kn,Gi.wrapS=Di,Gi.wrapT=Di,Gi.generateMipmaps=!1,Gi.needsUpdate=!0),Gi}var Io=class{constructor(t={}){let{canvas:e=Vp(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Vn}=t;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=a;let _=f,p=new Set([fc,dc,uc]),m=new Set([Vn,vi,ra,lr,lc,cc]),y=new Uint32Array(4),M=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},S=null,b=null,x=[],w=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Bi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,L=!1,k=null,U=null,G=null,W=null;this._outputColorSpace=dn;let $=0,V=0,tt=null,q=-1,et=null,mt=new We,Ct=new We,ne=null,Z=new le(0),Mt=0,Lt=e.width,zt=e.height,St=1,Gt=null,Xe=null,Wt=new We(0,0,Lt,zt),ue=new We(0,0,Lt,zt),Te=!1,Q=new Ts,ft=new kl,ht=!1,It=!1,vt=new Fe,ie=new N,kt=new We,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},be=!1;function Pe(){return tt===null?St:1}let F=i;function an(A,D){return e.getContext(A,D)}let me,Be,ut,Ke,Xt,Qt,E,T,B,it,j,dt,gt,J,K,pt,Dt,C,Y,st,ct,bt,wt;try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",oe,!1),e.addEventListener("webglcontextrestored",Ot,!1),e.addEventListener("webglcontextcreationerror",Tt,!1),F===null){let D="webgl2";if(F=an(D,A),F===null)throw an(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}$t()}catch(A){throw e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),qt("WebGLRenderer: "+A.message),A}function $t(){me=new ov(F),me.init(),ct=new V1(F,me),Be=new Jy(F,me,t,ct),ut=new G1(F,me),Be.reversedDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),U=F.createFramebuffer(),G=F.createFramebuffer(),W=F.createFramebuffer(),Ke=new hv(F),Xt=new E1,Qt=new H1(F,me,ut,Xt,Be,ct,Ke),E=new av(P),T=new cx(F),bt=new $y(F,T),B=new lv(F,T,Ke,bt),it=new dv(F,B,T,bt,Ke),C=new uv(F,Be,Qt),K=new Ky(Xt),j=new A1(P,E,me,Be,bt,K),dt=new Y1(P,Xt),gt=new P1,J=new U1(me),Dt=new Yy(P,E,ut,it,g,l),pt=new z1(P,it,Be),wt=new $1(F,Ke,Be,ut),Y=new Zy(F,me,Ke),st=new cv(F,me,Ke),Ke.programs=j.programs,P.capabilities=Be,P.extensions=me,P.properties=Xt,P.renderLists=gt,P.shadowMap=pt,P.state=ut,P.info=Ke}_!==Vn&&(I=new pv(_,e.width,e.height,o,s,r));let rt=new pd(P,F);this.xr=rt,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let A=me.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=me.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return St},this.setPixelRatio=function(A){A===void 0||A===St||(St=A,this.setSize(Lt,zt,!1))},this.getSize=function(A){return A.set(Lt,zt)},this.setSize=function(A,D,X=!0){if(rt.isPresenting){Yt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=A,zt=D,e.width=Math.floor(A*St),e.height=Math.floor(D*St),X===!0&&(e.style.width=A+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.getDrawingBufferSize=function(A){return A.set(Lt*St,zt*St).floor()},this.setDrawingBufferSize=function(A,D,X){Lt=A,zt=D,St=X,e.width=Math.floor(A*X),e.height=Math.floor(D*X),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,A,D)},this.setEffects=function(A){if(_===Vn){qt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(A){for(let D=0;D<A.length;D++)if(A[D].isOutputPass===!0){Yt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(A||[])},this.getCurrentViewport=function(A){return A.copy(mt)},this.getViewport=function(A){return A.copy(Wt)},this.setViewport=function(A,D,X,z){A.isVector4?Wt.set(A.x,A.y,A.z,A.w):Wt.set(A,D,X,z),ut.viewport(mt.copy(Wt).multiplyScalar(Pe()).round())},this.getScissor=function(A){return A.copy(ue)},this.setScissor=function(A,D,X,z){A.isVector4?ue.set(A.x,A.y,A.z,A.w):ue.set(A,D,X,z),ut.scissor(Ct.copy(ue).multiplyScalar(Pe()).round())},this.getScissorTest=function(){return Te},this.setScissorTest=function(A){ut.setScissorTest(Te=A)},this.setOpaqueSort=function(A){Gt=A},this.setTransparentSort=function(A){Xe=A},this.getClearColor=function(A){return A.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(A=!0,D=!0,X=!0){let z=0;if(A){let H=!1;if(tt!==null){let xt=tt.texture.format;H=p.has(xt)}if(H){let xt=tt.texture.type,Nt=m.has(xt),_t=Dt.getClearColor(),Rt=Dt.getClearAlpha(),Bt=_t.r,Jt=_t.g,Me=_t.b;Nt?(y[0]=Bt,y[1]=Jt,y[2]=Me,y[3]=Rt,F.clearBufferuiv(F.COLOR,0,y)):(M[0]=Bt,M[1]=Jt,M[2]=Me,M[3]=Rt,F.clearBufferiv(F.COLOR,0,M))}else z|=F.COLOR_BUFFER_BIT}D&&(z|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&F.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(A){A.setRenderer(this),k=A},this.dispose=function(){e.removeEventListener("webglcontextlost",oe,!1),e.removeEventListener("webglcontextrestored",Ot,!1),e.removeEventListener("webglcontextcreationerror",Tt,!1),I!==null&&I.dispose(),Dt.dispose(),gt.dispose(),J.dispose(),Qt.dispose(),Xt.dispose(),E.dispose(),it.dispose(),B.dispose(),bt.dispose(),wt.dispose(),j.dispose(),rt.dispose(),rt.removeEventListener("sessionstart",qd),rt.removeEventListener("sessionend",Yd),Bs.stop()};function oe(A){A.preventDefault(),Wu("WebGLRenderer: Context Lost."),L=!0}function Ot(){Wu("WebGLRenderer: Context Restored."),L=!1;let A=Ke.autoReset,D=pt.enabled,X=pt.autoUpdate,z=pt.needsUpdate,H=pt.type;$t(),Ke.autoReset=A,pt.enabled=D,pt.autoUpdate=X,pt.needsUpdate=z,pt.type=H}function Tt(A){qt("WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ce(A){let D=A.target;D.removeEventListener("dispose",ce),on(D)}function on(A){ui(A),Xt.remove(A)}function ui(A){let D=Xt.get(A).programs;D!==void 0&&(D.forEach(function(X){j.releaseProgram(X)}),(A.isShaderMaterial||A.isNodeMaterial)&&j.releaseShaderCache(A))}this.renderBufferDirect=function(A,D,X,z,H,xt){D===null&&(D=pe);let Nt=H.isMesh&&H.matrixWorld.determinantAffine()<0,_t=f0(A,D,X,z,H);ut.setMaterial(z,Nt);let Rt=X.index,Bt=1;if(z.wireframe===!0){if(Rt=B.getWireframeAttribute(X),Rt===void 0)return;Bt=2}let Jt=X.drawRange,Me=X.attributes.position,Ft=Jt.start*Bt,ge=(Jt.start+Jt.count)*Bt;xt!==null&&(Ft=Math.max(Ft,xt.start*Bt),ge=Math.min(ge,(xt.start+xt.count)*Bt)),Rt!==null?(Ft=Math.max(Ft,0),ge=Math.min(ge,Rt.count)):Me!=null&&(Ft=Math.max(Ft,0),ge=Math.min(ge,Me.count));let je=ge-Ft;if(je<0||je===1/0)return;bt.setup(H,z,_t,X,Rt);let Ve,ze=Y;if(Rt!==null&&(Ve=T.get(Rt),ze=st,ze.setIndex(Ve)),H.isMesh)z.wireframe===!0?(ut.setLineWidth(z.wireframeLinewidth*Pe()),ze.setMode(F.LINES)):ze.setMode(F.TRIANGLES);else if(H.isLine){let En=z.linewidth;En===void 0&&(En=1),ut.setLineWidth(En*Pe()),H.isLineSegments?ze.setMode(F.LINES):H.isLineLoop?ze.setMode(F.LINE_LOOP):ze.setMode(F.LINE_STRIP)}else H.isPoints?ze.setMode(F.POINTS):H.isSprite&&ze.setMode(F.TRIANGLES);if(H.isBatchedMesh)if(me.get("WEBGL_multi_draw"))ze.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let En=H._multiDrawStarts,Ut=H._multiDrawCounts,On=H._multiDrawCount,Ie=Rt?T.get(Rt).bytesPerElement:1,zs=Xt.get(z).currentProgram.getUniforms();for(let Rn=0;Rn<On;Rn++)zs.setValue(F,"_gl_DrawID",Rn),ze.render(En[Rn]/Ie,Ut[Rn])}else if(H.isInstancedMesh)ze.renderInstances(Ft,je,H.count);else if(X.isInstancedBufferGeometry){let En=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Ut=Math.min(X.instanceCount,En);ze.renderInstances(Ft,je,Ut)}else ze.render(Ft,je)};function Xd(A,D,X,z){k!==null&&A.isNodeMaterial&&k.setObject(z,A),ht===!0&&K.setState(A,X,!1),A.transparent===!0&&A.side===pn&&A.forceSinglePass===!1?(A.side=Tn,A.needsUpdate=!0,ga(A,D,z),A.side=Ps,A.needsUpdate=!0,ga(A,D,z),A.side=pn):ga(A,D,z)}this.compile=function(A,D,X=null){X===null&&(X=A),k!==null&&k.renderStart(A,D,X),b=J.get(X),b.init(D),w.push(b),X.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),A!==X&&A.traverseVisible(function(H){H.isLight&&H.layers.test(D.layers)&&(b.pushLight(H),H.castShadow&&b.pushShadow(H))}),b.setupLights(),k!==null&&k.updateLights(b.state.lightsArray),It=this.localClippingEnabled,ht=K.init(this.clippingPlanes,It),ht===!0&&K.setGlobalState(this.clippingPlanes,D),k!==null&&pt.render(b.state.shadowsArray,X,D);let z=new Set;return A.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let xt=H.material;if(xt)if(Array.isArray(xt))for(let Nt=0;Nt<xt.length;Nt++){let _t=xt[Nt];Xd(_t,X,D,H),z.add(_t)}else Xd(xt,X,D,H),z.add(xt)}),b=w.pop(),k!==null&&k.renderEnd(),z},this.compileAsync=function(A,D,X=null){let z=this.compile(A,D,X);return new Promise(H=>{function xt(){if(z.forEach(function(Nt){let Rt=Xt.get(Nt).currentProgram;(Rt===void 0||Rt.isReady())&&z.delete(Nt)}),z.size===0){H(A);return}setTimeout(xt,10)}me.get("KHR_parallel_shader_compile")!==null?xt():setTimeout(xt,10)})};let ph=null;function u0(A){ph&&ph(A)}function qd(){Bs.stop()}function Yd(){Bs.start()}let Bs=new wm;Bs.setAnimationLoop(u0),typeof self<"u"&&Bs.setContext(self),this.setAnimationLoop=function(A){ph=A,rt.setAnimationLoop(A),A===null?Bs.stop():Bs.start()},rt.addEventListener("sessionstart",qd),rt.addEventListener("sessionend",Yd),this.render=function(A,D){if(D!==void 0&&D.isCamera!==!0){qt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;k!==null&&k.renderStart(A,D);let X=rt.enabled===!0&&rt.isPresenting===!0,z=I!==null&&(tt===null||X)&&I.begin(P,tt);if(A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),rt.enabled===!0&&rt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(rt.cameraAutoUpdate===!0&&rt.updateCamera(D),D=rt.getCamera()),A.isScene===!0&&A.onBeforeRender(P,A,D,tt),b=J.get(A,w.length),b.init(D),b.state.textureUnits=Qt.getTextureUnits(),w.push(b),vt.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?ft.setFromArrayCamera(D):Q.setFromProjectionMatrix(vt,li,D.reversedDepth),It=this.localClippingEnabled,ht=K.init(this.clippingPlanes,It),S=gt.get(A,x.length),S.init(),x.push(S),this.info.render.frame++,rt.enabled===!0&&rt.isPresenting===!0){let Nt=P.xr.getDepthSensingMesh();Nt!==null&&mh(Nt,D,-1/0,P.sortObjects)}mh(A,D,0,P.sortObjects),S.finish(),k!==null&&k.updateLights(b.state.lightsArray),P.sortObjects===!0&&S.sort(Gt,Xe),be=rt.enabled===!1||rt.isPresenting===!1||rt.hasDepthSensing()===!1,be&&Dt.addToRenderList(S,A),this.info.autoReset===!0&&this.info.reset(),ht===!0&&K.beginShadows();let H=b.state.shadowsArray;if(pt.render(H,A,D),ht===!0&&K.endShadows(),(z&&I.hasRenderPass())===!1){let Nt=S.opaque,_t=S.transmissive;if(b.setupLights(),D.isArrayCamera){let Rt=D.cameras;if(_t.length>0)for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let Me=Rt[Bt];Zd(Nt,_t,A,Me)}be&&Dt.render(A);for(let Bt=0,Jt=Rt.length;Bt<Jt;Bt++){let Me=Rt[Bt];$d(S,A,Me,Me.viewport)}}else _t.length>0&&Zd(Nt,_t,A,D),be&&Dt.render(A),$d(S,A,D)}tt!==null&&V===0&&(Qt.updateMultisampleRenderTarget(tt),Qt.updateRenderTargetMipmap(tt)),z&&I.end(P),A.isScene===!0&&A.onAfterRender(P,A,D),bt.resetDefaultState(),q=-1,et=null,w.pop(),w.length>0?(b=w[w.length-1],Qt.setTextureUnits(b.state.textureUnits),ht===!0&&K.setGlobalState(P.clippingPlanes,b.state.camera)):b=null,x.pop(),x.length>0?S=x[x.length-1]:S=null,k!==null&&k.renderEnd()};function mh(A,D,X,z){if(A.visible===!1)return;if(A.layers.test(D.layers)){if(A.isGroup)X=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(D);else if(A.isLight)b.pushLight(A),A.castShadow&&b.pushShadow(A);else if(A.isSprite){let Nt=D.isArrayCamera?ft:Q;if(!A.frustumCulled||A.intersectsFrustum(Nt)){z&&kt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(vt);let _t=it.update(A),Rt=A.material;Rt.visible&&S.push(A,_t,Rt,X,kt.z,null,D)}}else if(A.isMesh||A.isLine||A.isPoints){let Nt=D.isArrayCamera?ft:Q;if(!A.frustumCulled||A.intersectsFrustum(Nt)){let _t=it.update(A),Rt=A.material;if(z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),kt.copy(A.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),kt.copy(_t.boundingSphere.center)),kt.applyMatrix4(A.matrixWorld).applyMatrix4(vt)),Array.isArray(Rt)){let Bt=_t.groups;for(let Jt=0,Me=Bt.length;Jt<Me;Jt++){let Ft=Bt[Jt],ge=Rt[Ft.materialIndex];ge&&ge.visible&&S.push(A,_t,ge,X,kt.z,Ft,D)}}else Rt.visible&&S.push(A,_t,Rt,X,kt.z,null,D)}}}let xt=A.children;for(let Nt=0,_t=xt.length;Nt<_t;Nt++)mh(xt[Nt],D,X,z)}function $d(A,D,X,z){let{opaque:H,transmissive:xt,transparent:Nt}=A;b.setupLightsView(X),ht===!0&&K.setGlobalState(P.clippingPlanes,X),z&&ut.viewport(mt.copy(z)),H.length>0&&Bo(H,D,X),xt.length>0&&Bo(xt,D,X),Nt.length>0&&Bo(Nt,D,X),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Zd(A,D,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[z.id]===void 0){let Ft=me.has("EXT_color_buffer_half_float")||me.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[z.id]=new Qn(1,1,{generateMipmaps:!0,type:Ft?bi:Vn,minFilter:or,samples:Math.max(4,Be.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Se.workingColorSpace})}let xt=b.state.transmissionRenderTarget[z.id],Nt=z.viewport||mt;xt.setSize(Nt.z*P.transmissionResolutionScale,Nt.w*P.transmissionResolutionScale);let _t=P.getRenderTarget(),Rt=P.getActiveCubeFace(),Bt=P.getActiveMipmapLevel();P.setRenderTarget(xt),P.getClearColor(Z),Mt=P.getClearAlpha(),Mt<1&&P.setClearColor(16777215,.5),P.clear(),be&&Dt.render(X);let Jt=P.toneMapping;P.toneMapping=Bi;let Me=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),b.setupLightsView(z),ht===!0&&K.setGlobalState(P.clippingPlanes,z),Bo(A,X,z),Qt.updateMultisampleRenderTarget(xt),Qt.updateRenderTargetMipmap(xt),me.has("WEBGL_multisampled_render_to_texture")===!1){let Ft=!1;for(let ge=0,je=D.length;ge<je;ge++){let Ve=D[ge],{object:ze,geometry:En,material:Ut,group:On}=Ve;if(Ut.side===pn&&ze.layers.test(z.layers)){let Ie=Ut.side;Ut.side=Tn,Ut.needsUpdate=!0,Jd(ze,X,z,En,Ut,On),Ut.side=Ie,Ut.needsUpdate=!0,Ft=!0}}Ft===!0&&(Qt.updateMultisampleRenderTarget(xt),Qt.updateRenderTargetMipmap(xt))}P.setRenderTarget(_t,Rt,Bt),P.setClearColor(Z,Mt),Me!==void 0&&(z.viewport=Me),P.toneMapping=Jt}function Bo(A,D,X){let z=D.isScene===!0?D.overrideMaterial:null;for(let H=0,xt=A.length;H<xt;H++){let Nt=A[H],{object:_t,geometry:Rt,group:Bt}=Nt,Jt=Nt.material;Jt.allowOverride===!0&&z!==null&&(Jt=z),_t.layers.test(X.layers)&&Jd(_t,D,X,Rt,Jt,Bt)}}function Jd(A,D,X,z,H,xt){k!==null&&H.isNodeMaterial&&k.setObject(A,H),A.onBeforeRender(P,D,X,z,H,xt),A.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),H.onBeforeRender(P,D,X,z,A,xt),H.transparent===!0&&H.side===pn&&H.forceSinglePass===!1?(H.side=Tn,H.needsUpdate=!0,P.renderBufferDirect(X,D,z,H,A,xt),H.side=Ps,H.needsUpdate=!0,P.renderBufferDirect(X,D,z,H,A,xt),H.side=pn):P.renderBufferDirect(X,D,z,H,A,xt),A.onAfterRender(P,D,X,z,H,xt)}function Kd(A){let D=0;for(let X of A)X.texture!==null&&D++;return D}function ga(A,D,X){D.isScene!==!0&&(D=pe);let z=Xt.get(A),H=b.state.lights,xt=b.state.shadowsArray,Nt=H.state.version,_t=j.getParameters(A,H.state,xt,D,X,b.state.lightProbeGridArray),Rt=j.getProgramCacheKey(_t),Bt=z.programs;z.environment=A.isMeshStandardMaterial||A.isMeshLambertMaterial||A.isMeshPhongMaterial?D.environment:null,z.fog=D.fog;let Jt=A.isMeshStandardMaterial||A.isMeshLambertMaterial&&!A.envMap||A.isMeshPhongMaterial&&!A.envMap;z.envMap=E.get(A.envMap||z.environment,Jt),z.envMapRotation=z.environment!==null&&A.envMap===null?D.environmentRotation:A.envMapRotation,Bt===void 0&&(A.addEventListener("dispose",ce),Bt=new Map,z.programs=Bt,z.programVariants=new Map);let Me=Bt.get(Rt);if(Me!==void 0){if(z.currentProgram===Me&&z.lightsStateVersion===Nt)return Qd(A,_t),Me}else _t.uniforms=j.getUniforms(A),k!==null&&A.isNodeMaterial&&k.build(A,X,_t),A.onBeforeCompile(_t,P),Me=j.acquireProgram(_t,Rt),Bt.set(Rt,Me),z.uniforms=_t.uniforms;let Ft=z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ft.clippingPlanes=K.uniform),Qd(A,_t),z.needsLights=m0(A),z.lightsStateVersion=Nt,z.needsLights&&(Ft.ambientLightColor.value=H.state.ambient,Ft.sunLights.value=H.state.sun,Ft.sunLightShadows.value=H.state.sunShadow,Ft.directionalLights.value=H.state.directional,Ft.directionalLightShadows.value=H.state.directionalShadow,Ft.spotLights.value=H.state.spot,Ft.spotLightShadows.value=H.state.spotShadow,Ft.rectAreaLights.value=H.state.rectArea,Ft.ltc_1.value=H.state.rectAreaLTC1,Ft.ltc_2.value=H.state.rectAreaLTC2,Ft.pointLights.value=H.state.point,Ft.pointLightShadows.value=H.state.pointShadow,Ft.hemisphereLights.value=H.state.hemi,Ft.sunShadowMatrix.value=H.state.sunShadowMatrix,Ft.sunShadowCascade.value=H.state.sunShadowCascade,Ft.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ft.spotLightMatrix.value=H.state.spotLightMatrix,Ft.spotLightMap.value=H.state.spotLightMap,Ft.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=Kd(b.state.lightProbeGridArray),z.currentProgram=Me,z.uniformsList=null,Me}function d0(A,D,X,z,H){let xt=Xt.get(A),Nt=xt.currentProgram.id+","+z+","+H,_t=xt.programVariants.get(Nt);return _t===void 0?(_t=ga(A,D,X),xt.programVariants.set(Nt,_t)):(xt.currentProgram=_t,xt.uniformsList=null,xt.outputColorSpace=z,xt.toneMapping=H),_t}function jd(A){if(A.uniformsList===null){let D=A.currentProgram.getUniforms();A.uniformsList=aa.seqWithValue(D.seq,A.uniforms)}return A.uniformsList}function Qd(A,D){let X=Xt.get(A);X.outputColorSpace=D.outputColorSpace,X.batching=D.batching,X.batchingColor=D.batchingColor,X.instancing=D.instancing,X.instancingColor=D.instancingColor,X.instancingMorph=D.instancingMorph,X.skinning=D.skinning,X.morphTargets=D.morphTargets,X.morphNormals=D.morphNormals,X.morphColors=D.morphColors,X.morphTargetsCount=D.morphTargetsCount,X.numClippingPlanes=D.numClippingPlanes,X.numIntersection=D.numClipIntersection,X.vertexAlphas=D.vertexAlphas,X.vertexTangents=D.vertexTangents,X.toneMapping=D.toneMapping}function f0(A,D,X,z,H){D.isScene!==!0&&(D=pe),Qt.resetTextureUnits();let xt=D.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?D.environment:null,_t=tt===null?P.outputColorSpace:tt.isXRRenderTarget===!0?tt.texture.colorSpace:Se.workingColorSpace,Rt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,Bt=E.get(z.envMap||Nt,Rt),Jt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Me=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ft=!!X.morphAttributes.position,ge=!!X.morphAttributes.normal,je=!!X.morphAttributes.color,Ve=Bi;z.toneMapped&&(tt===null||tt.isXRRenderTarget===!0)&&(Ve=P.toneMapping);let ze=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,En=ze!==void 0?ze.length:0,Ut=Xt.get(z),On=b.state.lights;if(ht===!0&&(It===!0||A!==et)){let qe=A===et&&z.id===q;K.setState(z,A,qe)}let Ie=!1,zs=!1;z.version===Ut.__version?Ut.needsLights&&Ut.lightsStateVersion!==On.state.version||H.isBatchedMesh&&Ut.batching===!1||!H.isBatchedMesh&&Ut.batching===!0||H.isBatchedMesh&&Ut.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&Ut.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&Ut.instancing===!1||!H.isInstancedMesh&&Ut.instancing===!0||H.isSkinnedMesh&&Ut.skinning===!1||!H.isSkinnedMesh&&Ut.skinning===!0||H.isInstancedMesh&&Ut.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&Ut.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&Ut.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&Ut.instancingMorph===!1&&H.morphTexture!==null||Ut.envMap!==Bt||z.fog===!0&&Ut.fog!==xt||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==K.numPlanes||Ut.numIntersection!==K.numIntersection)||Ut.vertexAlphas!==Jt||Ut.vertexTangents!==Me||Ut.morphTargets!==Ft||Ut.morphNormals!==ge||Ut.morphColors!==je||Ut.morphTargetsCount!==En||Ut.numLightProbeGrids!==Kd(b.state.lightProbeGridArray)?Ie=!0:(Ut.outputColorSpace!==_t||Ut.toneMapping!==Ve)&&(zs=!0):(Ie=!0,Ut.__version=z.version);let Rn=Ut.currentProgram;(Ie===!0||zs===!0)&&(Rn=zs===!0?d0(z,D,H,_t,Ve):ga(z,D,H),k&&z.isNodeMaterial&&k.onUpdateProgram(z,Rn,Ut));let zo=!1,ds=!1,Gs=!1,Ee=Rn.getUniforms(),_n=Ut.uniforms;if(ut.useProgram(Rn.program)&&(zo=!0,ds=!0,Gs=!0),z.id!==q&&(q=z.id,ds=!0),zo||et!==A){ut.buffers.depth.getReversed()&&A.reversedDepth!==!0&&(A._reversedDepth=!0,A.updateProjectionMatrix()),Ee.setValue(F,"projectionMatrix",A.projectionMatrix),Ee.setValue(F,"viewMatrix",A.matrixWorldInverse);let un=Ee.map.cameraPosition;un!==void 0&&un.setValue(F,ie.setFromMatrixPosition(A.matrixWorld)),Be.logarithmicDepthBuffer&&Ee.setValue(F,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Ee.setValue(F,"isOrthographic",A.isOrthographicCamera===!0),et!==A&&(et=A,ds=!0,Gs=!0)}if(Ut.needsLights&&(On.state.sunShadowMap.length>0&&Ee.setValue(F,"sunShadowMap",On.state.sunShadowMap,Qt),On.state.directionalShadowMap.length>0&&Ee.setValue(F,"directionalShadowMap",On.state.directionalShadowMap,Qt),On.state.spotShadowMap.length>0&&Ee.setValue(F,"spotShadowMap",On.state.spotShadowMap,Qt),On.state.pointShadowMap.length>0&&Ee.setValue(F,"pointShadowMap",On.state.pointShadowMap,Qt)),H.isSkinnedMesh){Ee.setOptional(F,H,"bindMatrix"),Ee.setOptional(F,H,"bindMatrixInverse");let qe=H.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),Ee.setValue(F,"boneTexture",qe.boneTexture,Qt))}H.isBatchedMesh&&(Ee.setOptional(F,H,"batchingTexture"),Ee.setValue(F,"batchingTexture",H._matricesTexture,Qt),Ee.setOptional(F,H,"batchingIdTexture"),Ee.setValue(F,"batchingIdTexture",H._indirectTexture,Qt),Ee.setOptional(F,H,"batchingColorTexture"),H._colorsTexture!==null&&Ee.setValue(F,"batchingColorTexture",H._colorsTexture,Qt));let di=X.morphAttributes;if((di.position!==void 0||di.normal!==void 0||di.color!==void 0)&&C.update(H,X,Rn),(ds||Ut.receiveShadow!==H.receiveShadow)&&(Ut.receiveShadow=H.receiveShadow,Ee.setValue(F,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&D.environment!==null&&(_n.envMapIntensity.value=D.environmentIntensity),_n.dfgLUT!==void 0&&(_n.dfgLUT.value=J1()),ds){if(Ee.setValue(F,"toneMappingExposure",P.toneMappingExposure),Ut.needsLights&&p0(_n,Gs),xt&&z.fog===!0&&dt.refreshFogUniforms(_n,xt),dt.refreshMaterialUniforms(_n,z,St,zt,b.state.transmissionRenderTarget[A.id]),Ut.needsLights&&Ut.numLightProbeGrids>0){let qe=v,un=0;for(let Ri of b.state.lightProbeGridArray)Ri.texture!==null&&(qe.textures[un]=Ri.texture,qe.min[un]=Ri.boundingBox.min,qe.max[un]=Ri.boundingBox.max,qe.resolution[un]=Ri.resolution,qe.intensity[un]=Ri.intensity,un++);for(let Ri in qe)qe[Ri].length=un;_n.probesSH.value=qe.textures,_n.probesMin.value=qe.min,_n.probesMax.value=qe.max,_n.probesResolution.value=qe.resolution,_n.probesIntensity.value=qe.intensity}aa.upload(F,jd(Ut),_n,Qt)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(aa.upload(F,jd(Ut),_n,Qt),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Ee.setValue(F,"center",H.center),Ee.setValue(F,"modelViewMatrix",H.modelViewMatrix),Ee.setValue(F,"normalMatrix",H.normalMatrix),Ee.setValue(F,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let qe=z.uniformsGroups;for(let un=0,Ri=qe.length;un<Ri;un++){let ef=qe[un];wt.update(ef,Rn),wt.bind(ef,Rn)}}return Rn}function p0(A,D){A.ambientLightColor.needsUpdate=D,A.sunLights.needsUpdate=D,A.sunLightShadows.needsUpdate=D,A.directionalLights.needsUpdate=D,A.directionalLightShadows.needsUpdate=D,A.pointLights.needsUpdate=D,A.pointLightShadows.needsUpdate=D,A.spotLights.needsUpdate=D,A.spotLightShadows.needsUpdate=D,A.rectAreaLights.needsUpdate=D,A.hemisphereLights.needsUpdate=D}function m0(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return $},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return tt},this.setRenderTargetTextures=function(A,D,X){let z=Xt.get(A);z.__autoAllocateDepthBuffer=A.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),Xt.get(A.texture).__webglTexture=D,Xt.get(A.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(A,D){let X=Xt.get(A);X.__webglFramebuffer=D,X.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(A,D=0,X=0){tt=A,$=D,V=X;let z=null,H=!1,xt=!1;if(A){let _t=Xt.get(A);if(_t.__useDefaultFramebuffer!==void 0){ut.bindFramebuffer(F.FRAMEBUFFER,_t.__webglFramebuffer),mt.copy(A.viewport),Ct.copy(A.scissor),ne=A.scissorTest,ut.viewport(mt),ut.scissor(Ct),ut.setScissorTest(ne),q=-1;return}else if(_t.__webglFramebuffer===void 0)Qt.setupRenderTarget(A);else if(_t.__hasExternalTextures)Qt.rebindTextures(A,Xt.get(A.texture).__webglTexture,Xt.get(A.depthTexture).__webglTexture);else if(A.depthBuffer){let Jt=A.depthTexture;if(_t.__boundDepthTexture!==Jt){if(Jt!==null&&Xt.has(Jt)&&(A.width!==Jt.image.width||A.height!==Jt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Qt.setupDepthRenderbuffer(A)}}let Rt=A.texture;(Rt.isData3DTexture||Rt.isDataArrayTexture||Rt.isCompressedArrayTexture)&&(xt=!0);let Bt=Xt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Bt[D])?z=Bt[D][X]:z=Bt[D],H=!0):A.samples>0&&Qt.useMultisampledRTT(A)===!1?z=Xt.get(A).__webglMultisampledFramebuffer:Array.isArray(Bt)?z=Bt[X]:z=Bt,mt.copy(A.viewport),Ct.copy(A.scissor),ne=A.scissorTest}else mt.copy(Wt).multiplyScalar(St).round(),Ct.copy(ue).multiplyScalar(St).round(),ne=Te;if(X!==0&&(z=U),ut.bindFramebuffer(F.FRAMEBUFFER,z)&&ut.drawBuffers(A,z),ut.viewport(mt),ut.scissor(Ct),ut.setScissorTest(ne),H){let _t=Xt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,_t.__webglTexture,X)}else if(xt){let _t=D;for(let Rt=0;Rt<A.textures.length;Rt++){let Bt=Xt.get(A.textures[Rt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Rt,Bt.__webglTexture,X,_t)}}else if(A!==null&&X!==0){let _t=Xt.get(A.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_t.__webglTexture,X)}q=-1};function tf(A){let D=Xt.get(A);return(D.__readFormat!==A.format||D.__readType!==A.type)&&(D.__readFormat=A.format,D.__readType=A.type,D.__formatReadable=Be.textureFormatReadable(A.format),D.__typeReadable=Be.textureTypeReadable(A.type)),D}this.readRenderTargetPixels=function(A,D,X,z,H,xt,Nt,_t=0){if(!(A&&A.isWebGLRenderTarget)){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt){let Bt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);try{let Jt=A.textures[_t],Me=Jt.format,Ft=Jt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ge=tf(Jt);if(ge.__formatReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ge.__typeReadable===!1){qt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=A.width-z&&X>=0&&X<=A.height-H&&F.readPixels(D,X,z,H,ct.convert(Me),ct.convert(Ft),xt)}finally{ut.bindFramebuffer(F.READ_FRAMEBUFFER,Bt)}}},this.readRenderTargetPixelsAsync=async function(A,D,X,z,H,xt,Nt,_t=0){if(!(A&&A.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=Xt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Nt!==void 0&&(Rt=Rt[Nt]),Array.isArray(Rt)&&(Rt=Rt[0]),Rt)if(D>=0&&D<=A.width-z&&X>=0&&X<=A.height-H){let Bt=ut.getBoundFramebuffer(F.READ_FRAMEBUFFER);ut.bindFramebuffer(F.READ_FRAMEBUFFER,Rt);let Jt=A.textures[_t],Me=Jt.format,Ft=Jt.type;A.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+_t);let ge=tf(Jt);if(ge.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ge.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let je=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.bufferData(F.PIXEL_PACK_BUFFER,xt.byteLength,F.STREAM_READ),F.readPixels(D,X,z,H,ct.convert(Me),ct.convert(Ft),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),ut.bindFramebuffer(F.READ_FRAMEBUFFER,Bt);let Ve=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await Xp(F,Ve,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,je),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,xt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(je),F.deleteSync(Ve),xt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(A,D=null,X=0){let z=Math.pow(2,-X),H=Math.floor(A.image.width*z),xt=Math.floor(A.image.height*z),Nt=D!==null?D.x:0,_t=D!==null?D.y:0;Qt.setTexture2D(A,0),ut.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,X,0,0,Nt,_t,H,xt),ut.unbindTexture()},this.copyTextureToTexture=function(A,D,X=null,z=null,H=0,xt=0){let Nt,_t,Rt,Bt,Jt,Me,Ft,ge,je,Ve=A.isCompressedTexture?A.mipmaps[xt]:A.image;if(X!==null)Nt=X.max.x-X.min.x,_t=X.max.y-X.min.y,Rt=X.isBox3?X.max.z-X.min.z:1,Bt=X.min.x,Jt=X.min.y,Me=X.isBox3?X.min.z:0;else{let Ee=Math.pow(2,-H);Nt=Math.floor(A.width*Ee),_t=Math.floor(A.height*Ee),A.isDataArrayTexture?Rt=Ve.depth:A.isData3DTexture?Rt=Math.floor(Ve.depth*Ee):Rt=1,Bt=0,Jt=0,Me=0}z!==null?(Ft=z.x,ge=z.y,je=z.z):(Ft=0,ge=0,je=0);let ze=ct.convert(D.format),En=ct.convert(D.type),Ut;D.isData3DTexture?(Qt.setTexture3D(D,0),Ut=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Qt.setTexture2DArray(D,0),Ut=F.TEXTURE_2D_ARRAY):(Qt.setTexture2D(D,0),Ut=F.TEXTURE_2D),ut.activeTexture(F.TEXTURE0),ut.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),ut.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),ut.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let On=ut.getParameter(F.UNPACK_ROW_LENGTH),Ie=ut.getParameter(F.UNPACK_IMAGE_HEIGHT),zs=ut.getParameter(F.UNPACK_SKIP_PIXELS),Rn=ut.getParameter(F.UNPACK_SKIP_ROWS),zo=ut.getParameter(F.UNPACK_SKIP_IMAGES);ut.pixelStorei(F.UNPACK_ROW_LENGTH,Ve.width),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ve.height),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,Bt),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Jt),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,Me);let ds=A.isDataArrayTexture||A.isData3DTexture,Gs=D.isDataArrayTexture||D.isData3DTexture;if(A.isDepthTexture){let Ee=Xt.get(A),_n=Xt.get(D),di=Xt.get(Ee.__renderTarget),qe=Xt.get(_n.__renderTarget);ut.bindFramebuffer(F.READ_FRAMEBUFFER,di.__webglFramebuffer),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,qe.__webglFramebuffer);for(let un=0;un<Rt;un++)ds&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(A).__webglTexture,H,Me+un),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Xt.get(D).__webglTexture,xt,je+un)),F.blitFramebuffer(Bt,Jt,Bt+Nt,Jt+_t,Ft,ge,Ft+Nt,ge+_t,F.DEPTH_BUFFER_BIT,F.NEAREST);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(H!==0||A.isRenderTargetTexture||Xt.has(A)){let Ee=Xt.get(A),_n=Xt.get(D);ut.bindFramebuffer(F.READ_FRAMEBUFFER,G),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,W);for(let di=0;di<Rt;di++)ds?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ee.__webglTexture,H,Me+di):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ee.__webglTexture,H),Gs?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,_n.__webglTexture,xt,je+di):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,_n.__webglTexture,xt),H!==0?F.blitFramebuffer(Bt,Jt,Bt+Nt,Jt+_t,Ft,ge,Ft+Nt,ge+_t,F.COLOR_BUFFER_BIT,F.NEAREST):Gs?F.copyTexSubImage3D(Ut,xt,Ft,ge,je+di,Bt,Jt,Nt,_t):F.copyTexSubImage2D(Ut,xt,Ft,ge,Bt,Jt,Nt,_t);ut.bindFramebuffer(F.READ_FRAMEBUFFER,null),ut.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Gs?A.isDataTexture||A.isData3DTexture?F.texSubImage3D(Ut,xt,Ft,ge,je,Nt,_t,Rt,ze,En,Ve.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,xt,Ft,ge,je,Ve.width,Ve.height,Rt,ze,Ve.data):F.texSubImage3D(Ut,xt,Ft,ge,je,Nt,_t,Rt,ze,En,Ve):A.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,xt,Ft,ge,Nt,_t,ze,En,Ve.data):A.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,xt,Ft,ge,Ve.width,Ve.height,ze,Ve.data):F.texSubImage2D(F.TEXTURE_2D,xt,Ft,ge,Nt,_t,ze,En,Ve);ut.pixelStorei(F.UNPACK_ROW_LENGTH,On),ut.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Ie),ut.pixelStorei(F.UNPACK_SKIP_PIXELS,zs),ut.pixelStorei(F.UNPACK_SKIP_ROWS,Rn),ut.pixelStorei(F.UNPACK_SKIP_IMAGES,zo),xt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(Ut),ut.unbindTexture()},this.initRenderTarget=function(A){Xt.get(A).__webglFramebuffer===void 0&&Qt.setupRenderTarget(A)},this.initTexture=function(A){A.isCubeTexture?Qt.setTextureCube(A,0):A.isData3DTexture?Qt.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?Qt.setTexture2DArray(A,0):Qt.setTexture2D(A,0),ut.unbindTexture()},this.resetState=function(){$=0,V=0,tt=null,ut.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return li}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Se._getDrawingBufferColorSpace(t),e.unpackColorSpace=Se._getUnpackColorSpace()}};var Fm={type:"change"},gd={type:"start"},km={type:"end"},Jc=new js,Om=new Dn,K1=Math.cos(70*Yu.DEG2RAD),xn=new N,Wn=2*Math.PI,Le={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},md=1e-6,Kc=class extends xo{constructor(t,e=null){super(t,e),this.state=Le.NONE,this.target=new N,this.cursor=new N,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:ci.ROTATE,MIDDLE:ci.DOLLY,RIGHT:ci.PAN},this.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new N,this._lastQuaternion=new jn,this._lastTargetPosition=new N,this._quat=new jn().setFromUnitVectors(t.up,new N(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new ta,this._sphericalDelta=new ta,this._scale=1,this._panOffset=new N,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new N,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Q1.bind(this),this._onPointerDown=j1.bind(this),this._onPointerUp=tb.bind(this),this._onContextMenu=ob.bind(this),this._onMouseWheel=ib.bind(this),this._onKeyDown=sb.bind(this),this._onTouchStart=rb.bind(this),this._onTouchMove=ab.bind(this),this._onMouseDown=eb.bind(this),this._onMouseMove=nb.bind(this),this._interceptControlDown=lb.bind(this),this._interceptControlUp=cb.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Le.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(Fm),this.update(),this.state=Le.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;xn.copy(e).sub(this.target),xn.applyQuaternion(this._quat),this._spherical.setFromVector3(xn),this.autoRotate&&this.state===Le.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=Wn:i>Math.PI&&(i-=Wn),s<-Math.PI?s+=Wn:s>Math.PI&&(s-=Wn),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(xn.setFromSpherical(this._spherical),xn.applyQuaternion(this._quatInverse),e.copy(this.target).add(xn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=xn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new N(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new N(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=xn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Jc.origin.copy(this.object.position),Jc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Jc.direction))<K1?this.object.lookAt(this.target):(Om.setFromNormalAndCoplanarPoint(this.object.up,this.target),Jc.intersectPlane(Om,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>md||8*(1-this._lastQuaternion.dot(this.object.quaternion))>md||this._lastTargetPosition.distanceToSquared(this.target)>md?(this.dispatchEvent(Fm),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?Wn/60*this.autoRotateSpeed*t:Wn/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){xn.setFromMatrixColumn(e,0),xn.multiplyScalar(-t),this._panOffset.add(xn)}_panUp(t,e){this.screenSpacePanning===!0?xn.setFromMatrixColumn(e,1):(xn.setFromMatrixColumn(e,0),xn.crossVectors(this.object.up,xn)),xn.multiplyScalar(t),this._panOffset.add(xn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;xn.copy(s).sub(this.target);let r=xn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-Wn*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(Wn*this._rotateDelta.x/e.clientHeight),this._rotateUp(Wn*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function j1(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function Q1(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function tb(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(km),this.state=Le.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function eb(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case ci.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Le.DOLLY;break;case ci.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}break;case ci.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Le.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Le.PAN}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(gd)}function nb(n){switch(this.state){case Le.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Le.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Le.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function ib(n){this.enabled===!1||this.enableZoom===!1||this.state!==Le.NONE||(n.preventDefault(),this.dispatchEvent(gd),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(km))}function sb(n){this.enabled!==!1&&this._handleKeyDown(n)}function rb(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case yi.ROTATE:if(this.enableRotate===!1){this.state=Le.NONE;break}this._handleTouchStartRotate(n),this.state=Le.TOUCH_ROTATE;break;case yi.PAN:if(this.enablePan===!1){this.state=Le.NONE;break}this._handleTouchStartPan(n),this.state=Le.TOUCH_PAN;break;default:this.state=Le.NONE}break;case 2:switch(this.touches.TWO){case yi.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Le.TOUCH_DOLLY_PAN;break;case yi.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Le.TOUCH_DOLLY_ROTATE;break;default:this.state=Le.NONE}break;default:this.state=Le.NONE}this.state!==Le.NONE&&this.dispatchEvent(gd)}function ab(n){switch(this._trackPointer(n),this.state){case Le.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Le.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Le.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Le.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Le.NONE}}function ob(n){this.enabled!==!1&&n.preventDefault()}function lb(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function cb(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var Lo=class extends Ms{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new zn;t.deleteAttribute("uv");let e=new fn({side:Tn}),i=new fn,s=new po(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new ve(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new $a(t,i,6),o=new Nn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new ve(t,ca(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new ve(t,ca(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new ve(t,ca(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new ve(t,ca(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new ve(t,ca(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new ve(t,ca(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function ca(n){return new co({color:0,emissive:16777215,emissiveIntensity:n})}var O=70,hs={},we=(n,t)=>hs[n]||(hs[n]=new fn(t)),Ht=()=>we("black",{color:1776929,metalness:.55,roughness:.48}),Ge=()=>we("black2",{color:2830134,metalness:.6,roughness:.4}),De=()=>we("steel",{color:12172996,metalness:.95,roughness:.28}),qn=()=>we("brass",{color:13081157,metalness:.9,roughness:.3}),Do=()=>we("silver",{color:15922422,metalness:1,roughness:.04});var Si=()=>we("white",{color:15131868,metalness:.05,roughness:.6}),Ls=()=>we("blue",{color:2512027,metalness:.3,roughness:.45}),Xn=()=>we("dark",{color:328966,metalness:0,roughness:.95}),Ds=()=>we("red",{color:11018268,metalness:.3,roughness:.4}),Bm=()=>we("copper",{color:11887151,metalness:.8,roughness:.35}),zm=()=>we("yellow",{color:15909376,metalness:0,roughness:.6}),en=(n=12575743,t=.32)=>we("glass"+n+t,{color:n,metalness:.15,roughness:.03,transparent:!0,opacity:t,side:pn,depthWrite:!1}),Gm={},ri=(n,t)=>Gm[n]||(Gm[n]=t()),hi=(n,t,e=0,i=0,s=0)=>{let r=new ve(n,t);return r.position.set(e,i,s),r.castShadow=!t.transparent,r.receiveShadow=!0,r},Et=(n,t,e,i,s,r,a)=>hi(ri(`b${n},${t},${e}`,()=>new zn(n,t,e)),i,s,r,a),ot=(n,t,e,i,s,r,a="y",o=n,l=28)=>hi(ri(`c${n},${t},${a},${o},${l}`,()=>{let h=new Qs(o,n,t,l);return a==="x"&&h.rotateZ(Math.PI/2),a==="z"&&h.rotateX(Math.PI/2),h}),e,i,s,r),wi=(n,t,e,i=0,s=O)=>hi(ri(`r${n},${t}`,()=>{let a=new ir(n,t,10,40);return a.rotateY(Math.PI/2),a}),e,i,s,0),ke=(n,t,e=0)=>{n.add(Et(26,8,44,Ht(),e,4,0),ot(9,Math.max(6,t*.55),Ge(),e,8+t*.27,0),ot(6,t-8,De(),e,8+(t-8)/2,0),ot(2.6,4,De(),e,9.5,15),ot(2.6,4,De(),e,9.5,-15))},Xm=(n,t,e=12.7,i=5,s=-i/2)=>{n.add(ot(e,i,t,s,O,0,"x",e,40))};function Ns(n,t,e=12.7){ke(n,O-e-5,-9);let i=2*e+10;n.add(wi(e+2.6,2.6,Ge(),-3)),n.add(Et(6,i,i*.42,Ht(),-9,O,-i*.29),Et(6,i*.42,i,Ht(),-9,O-i*.29,0),Et(5,i,i*.36,Ge(),-17,O,-i*.32),Et(5,i*.36,i,Ge(),-17,O-i*.32,0));for(let[s,r]of[[i*.36,-i*.36],[-i*.36,i*.36]])n.add(ot(1.6,16,qn(),-20,O+s,r,"x"),ot(5,9,Ht(),-31,O+s,r,"x",5,14),ot(4.2,1,qn(),-36,O+s,r,"x"));Xm(n,t,e)}function ua(n,t,e=12.7,i=3,s=Ge()){ke(n,O-e-5),n.add(wi(e+2.8,3,s,0)),Xm(n,t,e,i,0)}function Hm(n,t){return ri("lens"+n+t,()=>{let e=[];for(let s=0;s<=14;s++){let r=t*s/14,a=5*(1-(s/14)**2);e.push(new nt(r,n?1.6+(5-a):.8+a))}for(let s=14;s>=0;s--){let r=t*s/14,a=5*(1-(s/14)**2);e.push(new nt(r,-(n?1.6+(5-a):.8+a)))}let i=new nr(e,40);return i.rotateZ(Math.PI/2),i})}var hb=()=>{if(hs.warn)return hs.warn;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#f2c200",t.beginPath(),t.moveTo(64,8),t.lineTo(122,114),t.lineTo(6,114),t.closePath(),t.lineJoin="round",t.lineWidth=8,t.strokeStyle="#111",t.fill(),t.stroke(),t.strokeStyle="#111",t.lineWidth=3;for(let i=0;i<12;i++){let s=i*Math.PI/6;t.beginPath(),t.moveTo(52,80),t.lineTo(52+Math.cos(s)*20,80+Math.sin(s)*20),t.stroke()}t.lineWidth=4,t.beginPath(),t.moveTo(52,80),t.lineTo(98,80),t.stroke(),t.beginPath(),t.arc(52,80,7,0,7),t.fillStyle="#111",t.fill();let e=new as(n);return e.colorSpace=dn,hs.warn=new ti({map:e,transparent:!0,toneMapped:!1,color:11579568})},ha=(n,t,e,i,s,r="z")=>{let a=new ve(ri("st"+t,()=>new ki(t,t)),hb());a.position.set(e,i,s),r==="y"&&(a.rotation.x=-Math.PI/2),n.add(a)},ub=()=>ri("wheel",()=>{let n=new tr,t=10,e=34,i=20;for(let r=0;r<t;r++){let a=r/t*2*Math.PI,o=(r+.5)/t*2*Math.PI,l=(r+1)/t*2*Math.PI;r||n.moveTo(e,0),n.absarc(0,0,e,a,o,!1),n.lineTo(i*Math.cos(o),i*Math.sin(o)),n.absarc(0,0,i,o,l,!1),n.lineTo(e*Math.cos(l),e*Math.sin(l))}let s=new qr(n,{depth:1.2,bevelEnabled:!1,curveSegments:6});return s.rotateY(Math.PI/2),s}),db={hene(n){n.add(ot(19,232,Si(),0,O,0,"x",19,40),ot(20,8,Ht(),113,O,0,"x"),ot(20,8,Ht(),-113,O,0,"x"),ot(3,3,Xn(),117.5,O,0,"x"));for(let t of[-70,70])ke(n,O-20,t),n.add(wi(20.5,2.5,Ht(),t));ha(n,20,20,O+19.4,0,"y")},diode(n){n.add(Et(66,30,30,Ht(),0,O,0),ot(8,6,qn(),33,O,0,"x"),ot(2.5,3,Xn(),35,O,0,"x"));for(let t=-4;t<=4;t++)n.add(Et(2,5,30,Ge(),t*6,O+17,0));ke(n,O-15)},fs(n){n.add(Et(280,88,110,Si(),0,58,0),Et(281,14,111,Ls(),0,26,0),Et(4,60,90,Ht(),140,60,0),ot(7,5,De(),143,O,0,"x"),ot(3.5,2,Xn(),145.4,O,0,"x"));for(let t of[-120,120])for(let e of[-42,42])n.add(ot(8,14,Ht(),t,7,e));for(let t=0;t<7;t++)n.add(Et(1.5,.8,70,Ht(),-118+t*7,102.4,0));ha(n,44,80,102.6,0,"y")},white(n){n.add(Et(120,60,56,Ht(),0,58,0),Et(121,5,57,Si(),0,78,0),ot(6,6,De(),61,O,0,"x"),ot(3,2,Xn(),64,O,0,"x"));for(let t of[-45,45])n.add(Et(16,28,50,Ge(),t,14,0));ha(n,26,10,88.4,0,"y")},mirror(n){Ns(n,Do())},chirped(n){Ns(n,we("chirp",{color:10473664,metalness:.9,roughness:.05}))},bs(n){xd(n,en(14272410,.45))},dich(n){xd(n,en(11897855,.5))},ito(n){xd(n,en(10479816,.35),25.4)},retro(n,t){jc(n,100,60);let e=Wm(n,60),i=25;for(let s of[-1,1]){let r=Et(3,40,34,Do(),0,O,0);r.position.set(-.5*24+12,O,s*12.5),r.rotation.y=s*Math.PI/4,e.add(r);let a=Et(26,44,6,Ge(),12,O,s*27);e.add(a)}e.add(Et(6,44,60,Ht(),-13,O,0),Et(40,6,60,Ht(),6,O-25,0)),n.userData.slide=s=>-s.p.pos},piezo(n){jc(n,24,40);let t=Wm(n,40,-6),e=new Sn;Ns(e,Do()),e.children.splice(0,3),t.add(e),t.add(Et(14,10,14,Ds(),-28,O-16,0)),n.userData.slide=i=>-i.p.pos},lens(n,t){ke(n,O-30),n.add(wi(27.6,3,Ge(),0));let e=hi(Hm(t.p.f<0,25.4),en(13625855,.34),0,O,0);n.add(e),n.userData.key=i=>i.p.f<0},oap(n){ke(n,O-30,-14),n.add(ot(25.4,22,we("al",{color:10133155,metalness:.9,roughness:.45}),-13,O,0,"x",25.4,40));let t=hi(ri("dish",()=>{let e=[];for(let s=0;s<=12;s++)e.push(new nt(25.2*s/12,5*(s/12)**2-4.6));let i=new nr(e,44);return i.rotateZ(-Math.PI/2),i}),we("goldD",{color:15776597,metalness:1,roughness:.1,side:pn}),0,O,0);n.add(t)},iris(n){ke(n,O-25),n.add(wi(20,4,Ht(),0));let t=hi(ri("irisd",()=>{let e=new Yr(.25,1,36);return e.rotateY(Math.PI/2),e}),we("blade",{color:3356477,metalness:.7,roughness:.35,side:pn}),0,O,0);t.scale.setScalar(19),n.add(t),n.add(ot(1.5,14,De(),0,O+28,0)),n.userData.upd=e=>{t.geometry=ri("iris"+e.p.d.toFixed(1),()=>{let i=new Yr(Math.min(.95,e.p.d/2/19),1,36);return i.rotateY(Math.PI/2),i})}},knife(n){jc(n,20,34,!0);let t=new Sn;t.add(Et(1.2,34,22,De(),0,O,-11),Et(6,40,8,Ht(),-1,O,-24),Et(10,O-22,12,Ge(),-1,(O-22)/2+12,-24)),n.add(t),n.userData.upd=e=>{t.position.z=e.p.pos}},prism(n){let t=hi(ri("prism",()=>{let e=new tr;[60,180,300].forEach((s,r)=>e[r?"lineTo":"moveTo"](18*Math.cos(s*te),18*Math.sin(s*te))),e.closePath();let i=new qr(e,{depth:34,bevelEnabled:!1});return i.rotateX(-Math.PI/2),i}),en(13954303,.42),0,O-17,0);n.add(t,ot(21,4,Ht(),0,O-19,0),ot(6,O-21,De(),0,(O-21)/2,0),Et(34,8,34,Ht(),0,4,0))},grating(n){Ns(n,Ht(),12.7),n.children.pop();let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,128,40);["#7a2bd0","#2a58e8","#22b8a0","#6fd03a","#f0d030","#f07a28","#d02a3a"].forEach((r,a)=>i.addColorStop(a/6,r)),e.fillStyle=i,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,.35)";for(let r=0;r<128;r+=3)e.fillRect(r,0,1,128);let s=new as(t);s.colorSpace=dn,n.add(Et(6,30,30,hs.gr||(hs.gr=new fn({map:s,metalness:.7,roughness:.25})),-3,O,0))},nd(n){ua(n,en(3159098,.78))},band(n,t){let e=new fn({color:4219135,transparent:!0,opacity:.62,metalness:.2,roughness:.05,side:pn,depthWrite:!1});ua(n,e),n.userData.upd=i=>{let s=i.p.c;e.color.set(s>700?5902358:s>620?13639708:s>560?14721040:s>490?3190848:3820799)}},pol(n){_d(n,en(8028812,.6),qn())},hwp(n){_d(n,en(16767468,.35),Ls())},qwp(n){_d(n,en(14286816,.35),Ds())},pbs(n){n.add(Et(25,25,25,en(13625087,.36),0,O,0)),n.children[0].rotation.y=-Math.PI/4;let e=Et(.6,25,25*1.4,en(16761707,.55),0,O,0);n.add(e,ot(16,4,Ht(),0,O-15,0),ot(6,O-17,De(),0,(O-17)/2,0),Et(34,8,34,Ht(),0,4,0))},chopper(n){let t=hi(ub(),we("whl",{color:3948872,metalness:.75,roughness:.35}),0,O-27,0);n.add(t,ot(11,18,Ht(),-12,O-27,0,"x"),Et(24,14,40,Ht(),-8,7,0),Et(12,O-36,10,Ge(),-12,(O-36)/2+6,0),ot(4,3,qn(),2,O-27,0,"x")),n.userData.spin=t},block(n){n.add(Et(26,34,32,Ht(),0,O,0),ot(11,1,Xn(),13.4,O,0,"x"));for(let t=-3;t<=3;t++)n.add(Et(24,3,38,Ge(),-1,O+t*5,0));ke(n,O-17)},card(n){n.add(Et(1.5,90,120,Si(),-1,O,0),Et(10,12,60,Ht(),-4,20,0)),ke(n,20,-4)},glass(n,t){let e=hi(new zn(1,24,24),en(12576988,.4),0,O,0);n.add(e,Et(30,4,30,Ht(),0,O-14,0),ot(6,O-16,De(),0,(O-16)/2,0),Et(34,8,34,Ht(),0,4,0)),n.userData.upd=i=>{e.visible=i.p.d>0,e.scale.x=Math.max(1,i.p.d)}},bbo(n){dr(n,en(15266047,.6),Ge())},emitter(n){dr(n,we("znte",{color:14254110,metalness:.2,roughness:.15}),Ge()),n.add(Et(1,18,18,Xn(),6,O,0))},eo(n){dr(n,we("znte2",{color:14715428,metalness:.2,roughness:.12,transparent:!0,opacity:.85}),Ge())},film(n,t){let e=new fn({metalness:.8,roughness:.12,transparent:!0,opacity:.88});dr(n,e,De()),n.userData.upd=i=>e.color.set({GaAs:5922920,Gold:15315532,Bismuth:12619688}[i.p.film])},magnet(n){Ns(n,we("mfilm",{color:10134445,metalness:1,roughness:.12}),8);for(let t of[-1,1])n.add(ot(13,18,Bm(),-2,O,t*26,"z"),ot(6,26,De(),-2,O,t*24,"z",6),ot(14,2,Ht(),-2,O,t*16.5,"z"),ot(14,2,Ht(),-2,O,t*35,"z"));n.add(Et(10,10,84,De(),-14,O-30,0),Et(10,34,8,De(),-14,O-14,39),Et(10,34,8,De(),-14,O-14,-39))},wafer(n,t){ke(n,O-30),n.add(wi(27.6,2.4,Ge(),0));let e=new fn({metalness:.9,roughness:.1,transparent:!0}),i=ot(25.4,1.4,e,0,O,0,"x",25.4,44);n.add(i),n.userData.upd=s=>{i.visible=s.p.d>0,e.color.set({Silicon:7042176,"Doped silicon":5463160,Quartz:14216447,Teflon:16053488,Paper:15327951,"Metal film":15777888}[s.p.m]),e.opacity=s.p.m==="Quartz"?.4:.96,e.metalness=/Teflon|Paper|Quartz/.test(s.p.m)?0:.9}},green(n){n.add(Et(180,50,60,Ge(),0,63,0),Et(181,8,61,we("grn",{color:2067020,metalness:.3,roughness:.4}),0,48,0),ot(6,5,De(),91,O,0,"x"),ot(3,2,Xn(),94,O,0,"x"));for(let t of[-60,60])n.add(Et(20,38,50,Ht(),t,19,0));for(let t=-7;t<=7;t++)n.add(Et(3,6,58,Ht(),t*11,91,0));ha(n,24,-70,88.4,0,"y")},led(n){n.add(ot(18,30,Ht(),-6,O,0,"x",18,32),ot(14,14,Ge(),14,O,0,"x",14,32),ot(11,1.5,en(15267071,.7),21.5,O,0,"x",11,32));for(let t=-2;t<=2;t++)n.add(ot(21,2,Ge(),-8+t*5,O,0,"x",21,32));ke(n,O-18)},amp(n){n.add(Et(340,96,140,Si(),0,60,0),Et(341,10,141,Ds(),0,24,0),Et(4,70,110,Ht(),170,62,0),ot(11,5,De(),173,O,0,"x"),ot(8,2,Xn(),175.4,O,0,"x"),Et(90,2,90,Ht(),-90,108.5,0));for(let t of[-140,140])for(let e of[-54,54])n.add(ot(10,14,Ht(),t,7,e));ha(n,56,60,109,0,"y")},qsw(n){n.add(Et(220,56,72,Ls(),0,64,0),Et(221,6,73,Si(),0,80,0),ot(7,5,De(),111,O,0,"x"),ot(4,2,Xn(),114,O,0,"x"));for(let t of[-80,80])n.add(Et(20,36,60,Ht(),t,18,0));ha(n,32,40,92.4,0,"y")},concave(n){Ns(n,we("silverC",{color:15922422,metalness:1,roughness:.05})),n.children.pop();let t=hi(ri("cdish",()=>{let e=[];for(let s=0;s<=12;s++)e.push(new nt(12.6*s/12,3*(s/12)**2-2.8));let i=new nr(e,40);return i.rotateZ(-Math.PI/2),i}),we("silverD",{color:15922422,metalness:1,roughness:.05,side:pn}),0,O,0);n.add(t)},fibin(n){jc(n,14,34,!0);let t=new Sn;t.add(Et(16,18,18,De(),-9,O,0),ot(2,6,Si(),0,O,0,"x"),Et(14,O-24,14,Ge(),-9,(O-24)/2+12,0),ot(5,10,Ht(),-9,O+14,0),ot(5,10,Ht(),-9,O,14,"z")),t.add(Vm(-17,0)),n.add(t),n.userData.upd=e=>{t.position.x=-e.p.pos,t.children.at(-1).material=we("fib"+e.p.ch,{color:{Yellow:15909376,Blue:3112920,Orange:15234850}[e.p.ch],roughness:.6})}},fibout(n){ke(n,O-12,-2),n.add(ot(8,22,Ht(),0,O,0,"x"),ot(6,1.5,en(15267071,.6),11.6,O,0,"x"));let t=Vm(-12,0);n.add(t),n.userData.upd=e=>{t.material=we("fib"+e.p.ch,{color:{Yellow:15909376,Blue:3112920,Orange:15234850}[e.p.ch],roughness:.6})}},objective(n){ke(n,O-20),n.add(ot(13,14,Ht(),-12,O,0,"x",13,32),ot(11,8,De(),-2,O,0,"x",11,32),ot(6,7,qn(),4,O,0,"x",9,32),wi(15,2.6,Ge(),-10));let t=ot(11.2,1.6,zm(),-1,O,0,"x",11.2,32);n.add(t)},singlet(n,t){ke(n,O-30),n.add(wi(27.6,3,De(),0)),n.add(hi(Hm(!1,25.4),en(14284252,.4),0,O,0))},slits(n){ua(n,we("foil",{color:9202234,metalness:.9,roughness:.35})),n.add(Et(3.6,12,.5,Xn(),0,O,-1.6),Et(3.6,12,.5,Xn(),0,O,1.6))},edge(n){let t=new fn({color:15769632,transparent:!0,opacity:.6,metalness:.2,roughness:.05,side:pn,depthWrite:!1});ua(n,t),n.userData.upd=e=>t.color.set(e.p.m==="Longer waves"?e.p.c>600?9049104:e.p.c>500?14703124:15777824:5818584)},notch(n){ua(n,en(16751312,.5),12.7,4,De())},mono(n){n.add(Et(46,40,54,Si(),0,O,0),ot(6,4,Ht(),23,O,0,"x"),ot(6,4,Ht(),-23,O,0,"x"),ot(9,8,Ht(),0,O+23,0)),ke(n,O-20)},etalon(n){n.add(ot(16,60,Ge(),0,O,0,"x",16,36),ot(17.5,6,qn(),26,O,0,"x",17.5,36),ot(17.5,6,qn(),-26,O,0,"x",17.5,36),ot(7,1,Do(),30.3,O,0,"x"),ot(7,1,Do(),-30.3,O,0,"x"),ot(2,26,Ds(),0,O+22,0)),ke(n,O-16)},faraday(n){n.add(ot(20,40,De(),0,O,0,"x",20,40),ot(21,5,Ds(),-16,O,0,"x",21,40),ot(21,5,Ls(),16,O,0,"x",21,40),ot(5,1,en(16769162,.8),20.4,O,0,"x")),ke(n,O-20)},pockels(n){n.add(ot(13,44,Si(),0,O,0,"x",13,36),ot(14,5,qn(),18,O,0,"x",14,36),ot(14,5,qn(),-18,O,0,"x",14,36),ot(5,1,en(15266047,.7),22.4,O,0,"x"),ot(3,14,Ds(),8,O+17,0),ot(3,14,Ht(),-8,O+17,0)),ke(n,O-13)},cuvette(n){let t=new fn({transparent:!0,opacity:.75,roughness:.05,metalness:0,depthWrite:!1});n.add(Et(13,44,13,en(15004927,.25),0,O+2,0));let e=Et(10,34,10,t,0,O-1,0);n.add(e,ot(6,O-22,De(),0,(O-22)/2,0),Et(22,6,22,Ht(),0,O-22,0),Et(34,8,34,Ht(),0,4,0)),n.userData.upd=i=>{t.color.set({"Blue dye":2056160,"Red dye":14694960,Fluorescein:12120122,"Gold nanoparticles":11540536,"Mystery bottle":4161512}[i.p.dye]),t.opacity=i.p.dye==="Mystery bottle"?.6:.12+.75*Math.min(1,i.p.c/20)}},oxide(n){let t=new fn({metalness:.95,roughness:.08});Ns(n,t),n.children.pop(),n.add(Et(1.2,24,24,t,0,O,0)),n.userData.upd=e=>{let i=e.p.s==="Known thickness"?e.p.d:412,s=(r,a)=>.42+.38*Math.cos(4*Math.PI*1.46*i*.9/r+a);t.color.setRGB(s(620,0),s(540,0),s(460,0))}},tisa(n){dr(n,we("pink",{color:15755922,metalness:.1,roughness:.05,transparent:!0,opacity:.8}),Bm()),n.add(Et(12,13,13,we("pink"),0,O,0))},wlg(n){dr(n,en(15660799,.7),De())},opa(n){dr(n,en(14674175,.7),Ls())},fast(n){n.add(Et(22,20,20,Ge(),0,O,0),ot(2.5,1,we("si"),11.4,O,0,"x"),ot(4,10,qn(),-15,O,0,"x")),ke(n,O-14)},apd(n){n.add(Et(26,30,30,Ls(),0,O,0),ot(9,3,Ge(),13,O,0,"x"),ot(3,1,we("si"),14.4,O,0,"x"),ot(4,8,qn(),-4,O-18,0)),ke(n,O-20)},pmt(n){n.add(ot(18,64,Ht(),-4,O,0,"x",18,40),ot(12,1,we("cath",{color:10123834,metalness:.5,roughness:.15}),28.4,O,0,"x",12,36),wi(14,2.4,De(),28),ot(4,10,qn(),-40,O,6,"x"),ot(4,10,Ds(),-40,O,-6,"x")),ke(n,O-18,-4)},pyro(n){n.add(ot(15,24,De(),0,O,0,"x",15,36),ot(4.5,1,we("crys",{color:2892848,metalness:.2,roughness:.3}),12.6,O,0,"x")),ke(n,O-15)},spechr(n){n.add(Et(140,56,90,Si(),0,O-6,0),Et(141,8,91,Ls(),0,O+16,0),ot(7,4,De(),70,O,0,"x"),ot(3,1,Xn(),72.4,O,0,"x"));for(let t of[-50,50])n.add(Et(16,38,80,Ht(),t,19,0))},pd(n){n.add(Et(26,30,30,Ht(),0,O,0),ot(9,3,Ge(),13,O,0,"x"),ot(5,1,we("si",{color:2112092,metalness:.6,roughness:.1}),14.4,O,0,"x"),ot(4,8,qn(),-4,O-18,0)),ke(n,O-20)},meter(n){n.add(ot(20,16,Ht(),0,O,0,"x",20,36),ot(9,1,Xn(),8.6,O,0,"x",9,36),wi(10.5,1.4,zm(),8.5)),ke(n,O-20)},cam(n){n.add(Et(38,32,32,Ds(),0,O,0),ot(11,4,Ht(),19,O,0,"x"),Et(1,10,12,we("ccd",{color:1845312,metalness:.7,roughness:.1}),21,O,0)),ke(n,O-16)},spec(n){n.add(Et(80,40,64,Ls(),0,O,0),ot(7,4,De(),40,O,0,"x"),ot(3,1,Xn(),42.4,O,0,"x")),ke(n,O-20,-20),ke(n,O-20,22)}},Vm=(n,t)=>{let e=[];for(let i=0;i<=60;i++){let s=i/60,r=s*14;e.push(new N(n-4-34*Math.min(1,s*3)-0*r,O*(1-Math.min(1,s*1.6))**1.6+1.5+s*4,t+(s>.35?15*Math.sin(r)*Math.min(1,(s-.35)*5):0))),s>.35&&(e.at(-1).x+=15*(Math.cos(r)-1)*Math.min(1,(s-.35)*5))}return hi(ri("coil"+n,()=>new lo(new Wr(e),120,1.3,7)),we("fibYellow",{color:15909376,roughness:.6}),0,0,0)};function xd(n,t,e=12.7){Ns(n,t,e)}function _d(n,t,e){ua(n,t,12.7,2,e);let i=Et(3,5,1.4,Si(),0,0,0),s=new Sn;i.position.y=17.5,s.add(i),s.position.y=O,n.add(s),n.userData.upd=r=>{s.rotation.x=(r.p.t-90)*te}}function dr(n,t,e){ke(n,O-16),n.add(wi(12,3.4,e,0),Et(2.4,15,15,t,0,O,0))}function jc(n,t,e,i){let s=i?0:-t/2;if(n.add(Et(i?e:t+40,12,i?t+60:e,Ht(),s,6,0)),!i)for(let r of[-e*.3,e*.3])n.add(Et(t+34,3,3,De(),s,13,r));i||n.add(ot(8,26,Ge(),-t-30,10,0,"x"))}function Wm(n,t,e=0){let i=new Sn;return i.add(Et(44,7,t*.92,Ge(),e-2,17,0)),i.add(ot(6,O-44,De(),e+2,20+(O-44)/2,0)),n.add(i),n.userData.car=i,i}var Vi=n=>({hene:[240,48],green:[186,62],amp:[350,146],qsw:[226,76],led:[50,44],pmt:[80,42],spechr:[146,94],etalon:[64,42],mono:[50,58],faraday:[44,46],pockels:[48,40],objective:[34,36],singlet:[30,62],fibin:[30,36],fibout:[34,30],fs:[290,116],white:[130,62],diode:[74,40],spec:[88,70],card:[30,124],retro:[70,66],lens:[30,62],oap:[54,60],wafer:[30,62],iris:[30,60],ito:[52,64],magnet:[56,90],cam:[48,46]})[n]||[48,48];function yd(n){let t=new Sn;db[n.type](t,n),t.userData.type=n.type;let[e,i]=Vi(n.type),s=new ve(ri(`hit${e},${i}`,()=>new zn(e,104,i)),hs.hit||(hs.hit=new ti({visible:!1})));return s.position.set(n.type==="mirror"||n.type==="oap"?-8:0,52,0),s.userData.hit=1,t.add(s),t.userData.hitbox=s,vd(t,n),t}function vd(n,t){n.position.set(t.x,0,t.y),n.rotation.y=-(t.a+(t.p.fine||0)*.0573)*te;let e=n.userData;if(e.slide&&(e.car.position.x=e.slide(t),e.hitbox.position.x=e.slide(t)),e.upd?.(t),e.key){let i=e.key(t);e.kv===void 0?e.kv=i:e.kv!==i&&(e.stale=1)}}var fr=N,Qc=28,th=2*Math.tan(16*Math.PI/180)/840,eh=class{constructor(t){this.c=t;let e=this.r=new Io({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=sa,e.shadowMap.enabled=!0,e.shadowMap.type=sr,e.shadowMap.autoUpdate=!1,this.s=new Ms,this.cam=new Mn(32,1,20,9e3),this.pr=Math.min(devicePixelRatio||1,1.6),this.maxpr=this.pr;let i=new ur(e);this.s.environment=i.fromScene(new Lo,.04).texture,i.dispose(),this.hemi=new Jr(13623551,1711138,1),this.sun=new Kr(16777215,1),this.sun.position.set(-520,1100,380),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(2048,2048),s.camera.left=-900,s.camera.right=900,s.camera.top=640,s.camera.bottom=-640,s.camera.far=2600,s.bias=-6e-4,s.normalBias=1.2,s.radius=3,this.s.add(this.hemi,this.sun),this.parts=new Map,this.group=new Sn,this.s.add(this.group),this.table(),this.beams(),this.spots(),this.gizmo(),this.labels=new Map;let r=this.orbit=new Kc(this.cam,t);r.enableDamping=!0,r.dampingFactor=.12,r.minDistance=160,r.maxDistance=4200,r.maxPolarAngle=1.45,r.mouseButtons={LEFT:ci.ROTATE,MIDDLE:ci.DOLLY,RIGHT:ci.PAN},r.touches={ONE:yi.ROTATE,TWO:yi.DOLLY_PAN},r.addEventListener("change",()=>{this.need=!0,r.target.y=Kt(r.target.y,0,90),r.target.x=Kt(r.target.x,-900,900),r.target.z=Kt(r.target.z,-600,600)}),this.ray=new go,this.plane=new Dn(new fr(0,1,0),-O),this.time=0,this.need=!0,this.slow=!0,this.anim=null,this.pad={l:0,r:0,t:0,b:0},this.lights()}table(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#23272d",e.fillRect(0,0,128,128);for(let o=0;o<900;o++)e.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,e.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*14,1);e.fillStyle="#4b525b",e.beginPath(),e.arc(64,64,18,0,7),e.fill(),e.fillStyle="#060708",e.beginPath(),e.arc(64,64,14.5,0,7),e.fill();let i=new as(t);i.wrapS=i.wrapT=Fr,i.repeat.set(Ue.w/25,Ue.h/25),i.offset.set(.5,.5),i.anisotropy=8,i.colorSpace=dn;let s=new ve(new ki(Ue.w,Ue.h),new fn({map:i,metalness:.45,roughness:.62}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0;let r=new ve(new zn(Ue.w,58,Ue.h),new fn({color:1382171,metalness:.4,roughness:.6}));r.position.y=-29.3,this.s.add(s,r);for(let o of[-1,1])for(let l of[-1,1]){let c=new ve(new Qs(48,48,700,28),new fn({color:2764598,metalness:.5,roughness:.5}));c.position.set(o*(Ue.w/2-130),-408,l*(Ue.h/2-110)),this.s.add(c)}let a=this.floor=new ve(new ja(4200,48),new ti({color:658448}));a.rotation.x=-Math.PI/2,a.position.y=-760,this.s.add(a)}lights(){let t=R.env.lights;this.s.background=new le(t?9278617:1053979),this.floor.material.color.set(t?8094343:790549),this.s.environmentIntensity=t?.95:.42,this.hemi.intensity=t?1.4:.9,this.sun.intensity=t?2.4:1.5,this.sun.color.set(t?16774888:11847918),this.r.toneMappingExposure=t?.95:1,this.bm.uniforms.gain.value=t?.55:1,this.sm.uniforms.gain.value=t?.6:1,this.need=this.shadow=!0}beams(){let t=this.bg=new jr,e=[],i=[];for(let r=0;r<=Qc;r++)e.push(r/Qc,-1,0,r/Qc,1,0);for(let r=0;r<Qc;r++){let a=r*2;i.push(a,a+1,a+2,a+1,a+3,a+2)}t.setAttribute("position",new _e(e,3)),t.setIndex(i),this.cap=1500,this.ba={};for(let[r,a]of[["p0",4],["p1",4],["ga",4],["co",4],["pu",4]]){let o=new ws(new Float32Array(this.cap*a),a);o.setUsage(Hu),t.setAttribute(r,o),this.ba[r]=o}t.instanceCount=0,this.bm=new ni({transparent:!0,depthWrite:!1,blending:ia,side:pn,uniforms:{time:{value:0},mag:{value:1.6},px:{value:1},gain:{value:1},slow:{value:1}},vertexShader:`attribute vec4 p0,p1,ga,co,pu; uniform float mag,px; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk;
        void main(){ float t=position.x; vec3 a=mix(p0.xyz,p1.xyz,t); float len=p0.w; float z=ga.x+t*len; float w=ga.z*sqrt(1.+z*z/(ga.y*ga.y)); vec4 mv=viewMatrix*vec4(a,1.); vec3 d=normalize((viewMatrix*vec4(p1.xyz-p0.xyz,0.)).xyz+vec3(1e-6,0,0)); vec3 sd=normalize(cross(d,normalize(mv.xyz)));
        float hw=max(w*mag,px*-mv.z*1.25); vk=clamp(w*mag/hw,.25,1.); mv.xyz+=sd*position.y*hw*1.9; s=position.y*1.9; L=pu.x+t*len*p1.w; col=co.rgb; br=co.a*clamp(pow(1.1/max(w,.01),.55),.22,1.); wp=a; vpu=pu; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float time,gain,slow; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk; float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){ float g=exp(-2.*s*s); float I=br*g; float dust=h(floor(wp*.55+vec3(time*3.,time*1.3,-time*2.))+floor(s*3.)); I*=.86+.5*smoothstep(.93,1.,dust);
        if(vpu.y>.5){ float x=mod(L-time*900.*slow+vpu.w*.5,vpu.w)-vpu.w*.5; float pk=exp(-x*x/(2.*vpu.z*vpu.z)); I=I*(.62+0.*pk)+br*g*pk*2.6; }
        vec3 c=col*I+vec3(1.)*pow(I,3.)*.28*g; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
        }`});let s=this.bmesh=new ve(t,this.bm);s.frustumCulled=!1,s.renderOrder=5,this.s.add(s)}spots(){let t=this.sg=new jr;t.setAttribute("position",new _e([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.sa={};for(let[i,s]of[["c",4],["co",4]]){let r=new ws(new Float32Array(1200*s),s);t.setAttribute(i,r),this.sa[i]=r}t.instanceCount=0,this.sm=new ni({transparent:!0,depthWrite:!1,blending:ia,uniforms:{gain:{value:1}},vertexShader:"attribute vec4 c,co; varying vec2 u; varying vec4 k; void main(){ u=position.xy; k=co; vec4 m=viewMatrix*vec4(c.xyz,1.); m.xyz+=normalize(-m.xyz)*7.; m.xy+=u*c.w; gl_Position=projectionMatrix*m; }",fragmentShader:`uniform float gain; varying vec2 u; varying vec4 k; void main(){ float r=length(u); float g=exp(-r*r*22.)*1.3+exp(-r*r*5.)*.22*(1.-r); if(r>1.) discard; vec3 c=k.rgb*g*k.a+vec3(1.)*exp(-r*r*60.)*k.a*k.a*.7; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
      }`});let e=new ve(t,this.sm);e.frustumCulled=!1,e.renderOrder=6,this.s.add(e)}gizmo(){let t=this.gz=new Sn;this.gm=new ti({color:16238080,toneMapped:!1}),this.rg=new ve(new ir(1,.012,8,90),this.gm),this.rg.rotation.x=Math.PI/2,this.hd=new ve(new $r(5.5,20,14),this.gm),this.arm=new ve(new zn(1,.8,1.2),this.gm),this.hit=new ve(new $r(17,8,6),new ti({visible:!1})),t.add(this.rg,this.hd,this.arm,this.hit),t.visible=!1,this.s.add(t),this.hv=new ve(this.rg.geometry,new ti({color:16777215,transparent:!0,opacity:.35,toneMapped:!1})),this.hv.rotation.x=Math.PI/2,this.hv.visible=!1,this.s.add(this.hv)}rad(t){let[e,i]=Vi(t.type);return Math.min(170,Math.max(e,i)/2+16)}label(t){let e=this.labels.get(t.id);if(e&&e.text===t.label)return e.m;e&&(e.m.material.map.dispose(),e.m.material.dispose(),e.m.removeFromParent());let i=document.createElement("canvas"),s=i.getContext("2d"),r='700 44px "B612 Mono", monospace',a=String(t.label).slice(0,18);s.font=r;let o=Math.ceil(s.measureText(a).width)+44;i.width=o,i.height=72,s.fillStyle="#0a0b0d",s.fillRect(0,0,o,72),s.fillStyle="rgba(255,255,255,.14)",s.fillRect(0,0,o,3),s.fillRect(0,69,o,3),s.font=r,s.textBaseline="middle",s.fillStyle="#ece9e0",s.fillText(a,22,39);let l=new as(i);l.colorSpace=dn,l.anisotropy=8;let c=13,h=new ve(new ki(o/72*c,c),new ti({map:l,toneMapped:!1,color:13619151}));return h.userData.w=o/72*c,this.s.add(h),this.labels.set(t.id,{text:t.label,m:h}),h}sync(){let t=new Set;for(let e of R.els){t.add(e.id);let i=this.parts.get(e.id);if(i&&(i.userData.type!==e.type||i.userData.stale)&&(i.removeFromParent(),i=null),i||(i=yd(e),i.userData.id=e.id,i.userData.hitbox.userData.id=e.id,this.parts.set(e.id,i),this.group.add(i)),vd(i,e),i.userData.stale){i.removeFromParent(),this.parts.delete(e.id),this.sync();return}this.label(e)}for(let[e,i]of this.parts)t.has(e)||(i.removeFromParent(),this.parts.delete(e));for(let[e,i]of this.labels)t.has(e)||(i.m.removeFromParent(),this.labels.delete(e));this.layout(),this.need=this.shadow=!0}layout(){let t=Math.round(this.orbit?.getAzimuthalAngle()/(Math.PI/2)||0)*Math.PI/2,e=[Math.round(Math.sin(t)),Math.round(Math.cos(t))],i=this.cam.position.distanceTo(this.orbit?.target||new fr),s=Kt(i/900,.8,1.7);for(let a of R.els){let o=this.labels.get(a.id);if(!o)continue;let l=this.parts.get(a.id),c=l?.userData.slide?l.userData.slide(a):0,h=Math.cos(a.a*te),u=Math.sin(a.a*te),[d,f]=Vi(a.type),_=Math.abs(h*e[0]+u*e[1])*d/2+Math.abs(-u*e[0]+h*e[1])*f/2+5+6.5*s;o.m.position.set(a.x+h*c+e[0]*_,1.2,a.y+u*c+e[1]*_),o.m.scale.setScalar(s),o.m.rotation.set(-Math.PI/2,0,t,"YXZ"),o.m.rotation.set(0,0,0),o.m.rotation.order="YXZ",o.m.rotation.y=t,o.m.rotation.x=-Math.PI/2,o.m.visible=this.showLabels!==!1}let r=R.el(R.sel);if(this.gz.visible=!!r,r){let a=this.rad(r);this.gz.position.set(r.x,2,r.y),this.gz.rotation.y=-r.a*te,this.rg.scale.set(a,a,a*.8),this.hd.position.set(a,2,0),this.hit.position.set(a,4,0),this.arm.scale.set(a-6,1,1),this.arm.position.set((a-6)/2,0,0),this.arm.visible=xe[r.type].emit||a<40}}light(t){let e=t.open.beams,i=Math.min(e.length,this.cap),{p0:s,p1:r,ga:a,co:o,pu:l}=this.ba,c=0,h=R.els.some(_=>_.type==="nd"&&_.p.od>6)?1e-17:3e-10,u=R.env.eyes;for(let _=0;_<i;_++){let p=e[_],m=p.r0,y=Kt(.115*(Math.log10(m.P)+9.2),.03,1);if(m.kind==="thz"&&(y=.2),m.P<h)continue;if(u&&wh(m.lam)){if(m.kind==="thz"||m.lam>820||m.P<.002)continue;y*=.22}let[M,v,S]=fs(m.lam),b=O+m.v,x=b+m.vs*p.L,w=Math.sqrt(m.lam*1e-6*m.zR/Math.PI),I=m.kind==="thz"?.62:1;m.coh.includes(":")&&/:\d+$/.test(m.coh)&&m.bw===10&&(y*=.3),s.setXYZW(c,m.x,b,m.y,p.L),r.setXYZW(c,p.x2,x,p.y2,p.n),a.setXYZW(c,m.z,m.zR,w*I,0),o.setXYZW(c,M,v,S,y),l.setXYZW(c,m.gl,m.tau?1:0,m.kind==="thz"?16:11,3747),c++}this.bg.instanceCount=c;for(let _ of[s,r,a,o,l])_.needsUpdate=!0;let{c:d,co:f}=this.sa,g=0;for(let _ of t.open.spots){if(g>=1180)break;if(_.lam>2e4||_.P<1e-8||_.tag==="p0"||u&&wh(_.lam))continue;let p=Kt(.12*(Math.log10(_.P)+8),.03,.9)*(_.el.type==="card"?1.1:_.tag==="det"?.9:.55),[m,y,M]=fs(_.lam);d.setXYZW(g,_.x+(_.front?_.nx:-_.nx)*1.2,O+_.v,_.y+(_.front?_.ny:-_.ny)*1.2,Kt(_.w*5+7,9,34)),f.setXYZW(g,m,y,M,_.lam>414&&t.open.spots.length>25&&_.el.type==="card"?p*.6:p),g++}this.sg.instanceCount=g,d.needsUpdate=f.needsUpdate=!0,this.need=!0,this.pulsed=R.els.some(_=>["fs","amp","qsw"].includes(_.type)&&!_.off)&&this.slow,this.moving=R.els.some(_=>_.type==="chopper")}resize(){let t=this.c.clientWidth,e=this.c.clientHeight;if(!t||!e)return;this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=2*Math.atan(th*e/2)/te;let{l:i,r:s,t:r,b:a}=this.pad,o=(s-i)/2,l=(a-r)/2;this.cam.setViewOffset(t,e,o,l,t,e),this.cam.updateProjectionMatrix(),this.bm.uniforms.px.value=th,this.need=!0}look(t,e,i,s,r=!1,a=!1){let o=Math.max(200,this.c.clientWidth-this.pad.l-this.pad.r),l=Math.max(160,this.c.clientHeight-this.pad.t-this.pad.b),c=r?.001:.8,h=Math.max((i+(r?0:s*.12))/(th*o),(r?s:s*.74+80)/(th*l))+(r?0:s*.22),u=new fr(t,r?0:34,e),d=new fr(t,Math.cos(c)*h+34,e+Math.sin(c)*h);if(a||matchMedia("(prefers-reduced-motion: reduce)").matches){this.cam.position.copy(d),this.orbit.target.copy(u),this.orbit.update(),this.need=!0,this.layout();return}this.anim={t:0,p0:this.cam.position.clone(),p1:d,q0:this.orbit.target.clone(),q1:u}}ndc(t){let e=this.c.getBoundingClientRect();return new nt((t.clientX-e.left)/e.width*2-1,-(t.clientY-e.top)/e.height*2+1)}onTable(t,e=0){this.ray.setFromCamera(this.ndc(t),this.cam);let i=new Dn(new fr(0,1,0),-e),s=new fr;return this.ray.ray.intersectPlane(i,s)?{x:s.x,y:s.z}:null}pick(t){if(this.ray.setFromCamera(this.ndc(t),this.cam),this.gz.visible&&this.ray.intersectObject(this.hit).length)return{handle:!0};let e=this.ray.intersectObjects([...this.parts.values()].map(i=>i.userData.hitbox));return e.length?{id:e[0].object.userData.id,p:e[0].point}:null}project(t,e,i=O){let s=new fr(t,i,e).project(this.cam),r=this.c.getBoundingClientRect();return[(s.x+1)/2*r.width+r.left,(1-s.y)/2*r.height+r.top,s.z]}beamAt(t,e=9){let i=null;for(let s of R.ev.open.beams){if(s.L<1||s.r0.P<3e-10)continue;let[r,a,o]=this.project(s.r0.x,s.r0.y,O+s.r0.v),[l,c,h]=this.project(s.x2,s.y2,O+s.r0.v+s.r0.vs*s.L);if(o>1||h>1)continue;let u=l-r,d=c-a,f=u*u+d*d||1,g=Kt(((t.clientX-r)*u+(t.clientY-a)*d)/f,0,1),_=Math.hypot(t.clientX-r-g*u,t.clientY-a-g*d);_<e&&(!i||_<i.d-1.5||Math.abs(_-i.d)<=1.5&&s.r0.P>i.b.r0.P)&&(i={b:s,t:g,d:_})}return i}hover(t){if(this.hid===t)return;this.hid=t;let e=R.el(t);if(this.hv.visible=!!e&&t!==R.sel,e){let i=this.rad(e)-6;this.hv.position.set(e.x,1.5,e.y),this.hv.scale.set(i,i,i)}this.need=!0}frame(t){if(this.anim){let s=this.anim;s.t=Math.min(1,s.t+t/.7);let r=1-(1-s.t)**3;this.cam.position.lerpVectors(s.p0,s.p1,r),this.orbit.target.lerpVectors(s.q0,s.q1,r),s.t>=1&&(this.anim=null),this.need=!0}this.orbit.update();let e=this.pulsed||this.moving;if(!this.need&&!e)return!1;if(this.need&&this.layout(),this.time+=t,this.bm.uniforms.time.value=this.time,this.moving){for(let s of R.els)if(s.type==="chopper"){let r=this.parts.get(s.id);r?.userData.spin&&(r.userData.spin.rotation.x+=t*(.5+s.p.f/700))}}this.shadow&&(this.r.shadowMap.needsUpdate=!0,this.shadow=!1),this.need=!1;let i=performance.now();return this.r.render(this.s,this.cam),this.speed(t,performance.now()-i),!0}speed(t){t>.2||(this.av=(this.av??.02)*.95+t*.05,this.cnt=(this.cnt||0)+1,this.cnt>90&&this.av>(this.pr>1.2?.026:.036)&&this.pr>.75&&(this.pr=Math.max(.75,this.pr*.82),this.cnt=0,this.av=.02,this.resize()))}};function qm(n){let t=document.createElement("canvas");t.width=t.height=144;let e=new Io({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),i=new Ms,s=new Mn(24,1,10,3e3),r={};e.setSize(144,144,!1),e.toneMapping=sa;let a=new ur(e);i.environment=a.fromScene(new Lo,.04).texture,i.environmentIntensity=1.1;let o=new Kr(16777215,2.4);o.position.set(200,500,300),i.add(o,new Jr(16777215,5595248,1.2));for(let l of n){let c={id:"t",type:l,x:0,y:0,a:0,p:{...xe[l].def,...l==="glass"?{d:25}:l==="retro"?{pos:30}:{}}},h=yd(c);h.rotation.y=-.62,i.add(h);let[u,d]=Vi(l),f=1*Math.max(u*.52,d*.5,47);s.position.set(f*1.4,60+f*2.1,f*4.6),s.lookAt(0,l==="fs"||l==="amp"?45:50,0),e.render(i,s),r[l]=t.toDataURL(),i.remove(h)}return a.dispose(),e.dispose(),e.forceContextLoss?.(),r}var hh={};nf(hh,{$:()=>Oe,$$:()=>qi,QUERY:()=>sh,answer:()=>Bd,beamTip:()=>oh,checkSteps:()=>zd,dock:()=>pa,draw:()=>Gd,esc:()=>hn,guide:()=>fa,ic:()=>Ai,inspector:()=>rh,live:()=>ah,mark:()=>Fo,mobile:()=>Ei,pads:()=>Yi,picker:()=>Us,redrawRes:()=>lh,save:()=>ch,setTab:()=>Os,sheet:()=>Fs,shelf:()=>Oo,toast:()=>He,ui:()=>sn});var ih={};nf(ih,{FITS:()=>Dd,cur:()=>$e,doFit:()=>Nd,drawCam:()=>Ed,drawLock:()=>Ad,drawMeter:()=>Pd,drawSa:()=>wd,drawScan:()=>Ld,drawScope:()=>Sd,drawSpec:()=>Rd,lk:()=>Ae,param:()=>da,peak:()=>nh,ph:()=>nn,randn:()=>An,scanner:()=>jt,scopeTrace:()=>$m,si:()=>Re,spectrumData:()=>Km,spm:()=>ye,startScan:()=>Cd,stepLock:()=>Td,stepScan:()=>Id,stopScan:()=>pr,toPs:()=>Jm,xOf:()=>Yn,zeroOf:()=>Zm});var An=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());function Re(n,t,e=3){if(!Number.isFinite(n))return"\u2013";let i=Math.abs(n);if(i<1e-16)return"0 "+t;let s=Kt(Math.floor(Math.log10(i)/3+1e-9),-5,2),r=(n/10**(3*s)).toPrecision(e);return(r.includes("e")?String(Number(r)):r)+" "+{"-5":"f","-4":"p","-3":"n","-2":"\xB5","-1":"m",0:"",1:"k",2:"M"}[s]+t}var fb=n=>{let t=n.toPrecision(2);return t.includes("e")&&n>=1e3?t.replace(/e\+?(\d+)/,(e,i)=>" \xD7 10"+[...i].map(s=>"\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"[s]).join("")):String(+(+t).toFixed(2))},Ce={a:"#ffd84a",b:"#5fd4ff",grid:"rgba(170,200,220,.13)",txt:"#9fb2be",keep:"#8295a3",hot:"#ff7a5c"};function mr(n){let t=Math.min(devicePixelRatio||1,2),e=n.clientWidth,i=n.clientHeight;(n.width!==Math.round(e*t)||n.height!==Math.round(i*t))&&(n.width=Math.round(e*t),n.height=Math.round(i*t));let s=n.getContext("2d");return s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,e,i),s.font='12px "B612 Mono", monospace',s.lineJoin="round",[s,e,i]}var us=(n,t,e,i)=>{n.fillStyle=Ce.txt,n.font="13px B612, sans-serif",n.textAlign="center",i.split(`
`).forEach((s,r,a)=>n.fillText(s,t/2,e/2+(r-(a.length-1)/2)*19+4)),n.textAlign="left"},No={a:null,b:null};var pb=()=>{let n=1/0;for(let t of["a","b"])for(let e of R.ev.det[R.inst.scope[t]]?.hits||[])e.r.tau&&(n=Math.min(n,e.r.gl));return n/Qe*1e-15},$e={scope:null,mark:null,scan:null};function $m(n,t,e){let i=R.ev.det[n];if(!i||!yn(i.el))return null;let s=i.el,r=R.ev.choppers,a=e/t,o=1/(2*Math.PI*Ws(s)),l=Math.exp(-a/o),c=xs(s,R.env),h=new Float32Array(t),u=Math.min(400,Math.ceil(6*o/a)+2),d=Math.random(),f=Math.random(),g=i.v[i.v.length-1],_=i.hits.filter(S=>S.r.tau),p=_[0]?.r.rep,m=1/p;if(_.length&&e<12*m&&s.type==="fast"){let b=Math.sqrt(Vs(s,0,1e6,R.env)*Ws(s)*1.57),x=pb()-e*.12;for(let w=0;w<t;w++){let I=w*a,P=0;for(let L of _){let k=(I-(L.r.gl/Qe*1e-15-x))%m;k<0&&(k+=m),k<14*11e-11&&(P+=L.r.P*Ih(s,L.r.lam)/p*k/(11e-11*11e-11)*Math.exp(-k/11e-11))}h[w]=Kt(P+b*An()+4e-4*An(),-10,10)}return h}let y=Vs(s,Math.max(...i.v)/2,2e3,R.env),M=Math.sqrt(y*Math.min(Ws(s)*1.57,.5/a)),v=Math.sqrt(1e-13*4e3*6)*Math.max(...i.v)*An();for(let S=-u;S<t;S++){let b=S*a,x=0;r.forEach((I,P)=>{((b*I.p.f+.02+(P?f:0))%1+1)%1<.5&&(x|=1<<P)});let w=i.v[x];g=w+(g-w)*l,!(S<0)&&(h[S]=Kt(g+c*(1+.35*Math.cos(2*Math.PI*(100*b+d)))+28e-5*Math.sin(2*Math.PI*(50*b+f))+v+M*An(),-10,10))}return h}function Sd(n){let[t,e,i]=mr(n),s=R.inst.scope,r=Math.max(200,Math.round(e)),a=e/10,o=i/8;t.strokeStyle=Ce.grid,t.lineWidth=1,t.beginPath();for(let c=1;c<10;c++)t.moveTo(Math.round(c*a)+.5,0),t.lineTo(Math.round(c*a)+.5,i);for(let c=1;c<8;c++)t.moveTo(0,Math.round(c*o)+.5),t.lineTo(e,Math.round(c*o)+.5);t.stroke(),t.strokeStyle="rgba(170,200,220,.3)",t.beginPath(),t.moveTo(0,i/2),t.lineTo(e,i/2),t.stroke();let l=!1;for(let[c,h]of[["b","vb"],["a","va"]]){let u=s[c]?$m(s[c],r,s.tdiv*10):null;if(!u){No[c]=null;continue}if(l=!0,s.avg&&No[c]?.length===r)for(let p=0;p<r;p++)u[p]=No[c][p]+(u[p]-No[c][p])*.06;No[c]=u;let d=0;if(s.ac){for(let p of u)d+=p;d/=r}t.strokeStyle=Ce[c],t.lineWidth=1.5,t.shadowColor=Ce[c],t.shadowBlur=5,t.beginPath();for(let p=0;p<r;p++){let m=Kt(i*(s.ac?.5:.875)-(u[p]-d)/s[h]*o,-4,i+4);p?t.lineTo(p*e/r,m):t.moveTo(0,m)}t.stroke(),t.shadowBlur=0;let f=1e9,g=-1e9;for(let p of u)p<f&&(f=p),p>g&&(g=p);t.fillStyle=Ce[c];let _=`${c.toUpperCase()} ${Re(g-f,"V")} p-p${g>9.98?"  too much light":""}`;t.fillText(_,8,c==="a"?16:32)}if(l&&$e.scope!=null){t.strokeStyle="rgba(255,255,255,.45)",t.lineWidth=1,t.beginPath();for(let h of[$e.scope,$e.mark])h!=null&&(t.moveTo(h*e,0),t.lineTo(h*e,i));t.stroke(),t.fillStyle="#fff";let c=$e.mark!=null&&Math.abs($e.mark-$e.scope)>.004?"\u0394t "+Re(Math.abs($e.scope-$e.mark)*s.tdiv*10,"s"):"t "+Re($e.scope*s.tdiv*10,"s");t.fillText(c,Kt($e.scope*e+7,4,e-92),i-8)}l||us(t,e,i,`Choose a photodiode for channel A.
If there is none, take one from the shelf.`)}var bd={y:null,key:""};function wd(n){let[t,e,i]=mr(n),s=R.inst.sa,r=R.ev.det[s.a];if(!r||!yn(r.el))return us(t,e,i,"Choose a photodiode.");let a=56,o=22,l=e-a-8,c=i-o-6,h=1,u=5,d=Math.round(l),f=x=>Math.max(1,x*.012),g=Xs(R.ev,s.a,R.env),_=xs(r.el,R.env),p=[],m=r.v.reduce((x,w)=>x+w,0)/r.v.length;R.ev.choppers.forEach((x,w)=>{let I=0,P=0,L=r.v.length/2;r.v.forEach((k,U)=>U>>w&1?I+=Kt(k+_,-10,10)/L:P+=Kt(k+_,-10,10)/L);for(let k=1;k<16;k+=2)p.push([x.p.f*k,Math.abs(I-P)*Math.SQRT2/Math.PI/k/Math.sqrt(1+(x.p.f*k/Ws(r.el))**2)])}),p.push([50,2e-4],[150,7e-5],[250,3e-5]),_&&p.push([100,.35*_*.707],[200,.1*_],[300,.04*_],[400,.02*_]);let y=new Float64Array(d);for(let x=0;x<d;x++){let w=10**(h+(u-h)*x/d),I=f(w),P=Vs(r.el,g,w,R.env,m);P*=Math.max(.05,1+.55*An()*Math.sqrt(Math.min(1,40/Math.sqrt(w))));for(let[L,k]of p){let U=(w-L)/I;Math.abs(U)<4&&(P+=k*k/I*Math.exp(-U*U))}y[x]=Math.sqrt(P)}if(bd.y?.length===d)for(let x=0;x<d;x++)y[x]=Math.exp(Math.log(bd.y[x])*.72+Math.log(y[x])*.28);bd.y=y;let M=Math.ceil(Math.log10(Math.max(...y))+.1),v=Math.floor(Math.log10(Math.min(...y))-.1),S=x=>6+c*(M-Math.log10(x))/(M-v),b=x=>a+l*(Math.log10(x)-h)/(u-h);t.strokeStyle=Ce.grid,t.fillStyle=Ce.txt,t.font='11px "B612 Mono", monospace',t.beginPath();for(let x=h;x<=u;x++)t.moveTo(b(10**x),6),t.lineTo(b(10**x),6+c),t.textAlign="center",t.fillText(x<3?10**x:10**(x-3)+"k",Math.min(b(10**x),e-14),i-7);for(let x=v;x<=M;x++)t.moveTo(a,S(10**x)),t.lineTo(e-8,S(10**x)),t.textAlign="right",(M-v<7||(M-x)%2===0)&&t.fillText(Re(10**x,"V",1),a-4,S(10**x)+4);t.stroke(),t.textAlign="right",t.fillStyle="#d5e0e6",t.fillText("V/\u221AHz, against Hz",e-12,18),t.textAlign="left",t.strokeStyle=Ce.a,t.lineWidth=1.3,t.beginPath();for(let x=0;x<d;x++)x?t.lineTo(a+x,S(y[x])):t.moveTo(a,S(y[0]));t.stroke()}var Ae={X:0,n:0,hist:[],last:0,m:null};function Td(n){let t=R.inst.lock,e=Ae.m=qo(R.ev,t,R.env);if(!e){Ae.hist.length=0;return}let i=Math.exp(-n/t.tau);Ae.X=e.X+(Ae.X-e.X)*i,Ae.n=Ae.n*i+Math.sqrt(1-i*i)*e.s*An(),Ae.ph=(Ae.ph||0)+n*2*Math.PI*Math.min(Math.abs((e.f+25)%50-25),3)*.7,Ae.out=Ae.X+Ae.n+e.pick*Math.cos(Ae.ph+.6),Ae.hist.push(Ae.out),Ae.hist.length>420&&Ae.hist.shift()}function Ad(n){let[t,e,i]=mr(n);if(!Ae.m)return us(t,e,i,R.els.some(h=>h.type==="chopper")?`Choose a photodiode for input A
and a chopper as reference.`:`The lock-in needs a chopper in the beam
to know the rhythm of the signal.`);let s=Ae.hist,r=Math.min(...s),a=Math.max(...s),o=Math.max((a-r)*.6,Math.abs(Ae.out)*.004,1e-9),l=(r+a)/2,c=64;t.fillStyle=Ce.a,t.font='700 34px "B612 Mono", monospace',t.fillText(Re(Ae.out,"V",4),12,42),t.font='12px "B612 Mono", monospace',t.fillStyle=Ce.txt,t.fillText(`noise ${Re(Math.hypot(Ae.m.s,Ae.m.pick),"V",2)}`,12,60),t.textAlign="right",t.fillText(`S/N ${fb(Math.abs(Ae.m.X)/Math.hypot(Ae.m.s,Ae.m.pick))}`,e-10,60),t.fillText(`ref ${Ae.m.f} Hz`,e-10,20),t.textAlign="left",t.strokeStyle=Ce.grid,t.beginPath();for(let h=0;h<=3;h++){let u=c+8+(i-c-16)*h/3;t.moveTo(0,u),t.lineTo(e,u)}t.stroke(),t.strokeStyle=Ce.a,t.lineWidth=1.4,t.beginPath(),s.forEach((h,u)=>{let d=e*u/420,f=c+8+(i-c-16)*(.5-(h-l)/(2*o));u?t.lineTo(d,f):t.moveTo(d,f)}),t.stroke()}var nn={key:"",n:0,rate:0,im:null,t:0};function mb(n,t,e,i){let s=n.hits.map(d=>[d.r.P,d.s,d.v,d.r.lam,d.r.mask?.B,d.r.mask?.d,d.r.mask?.a,d.r.mask?.n,d.r.opl].map(f=>(f||0).toPrecision(6))).join()+i,r=performance.now();s!==nn.key&&(nn.key=s,nn.n=0,nn.im=new Float32Array(e*e),nn.t=r);let a=2*i/e,o=0,l=new Float64Array(e*e);t.forEach((d,f)=>{o+=d,l[f]=o}),nn.rate=o*a*a/(198645e-21/n.hits[0].r.lam)*1;let c=Math.min(.3,(r-nn.t)/1e3);nn.t=r;let h=nn.rate*c,u=h>60?Math.round(h+Math.sqrt(h)*An()):(()=>{let d=Math.exp(-h),f=1,g=0;do g++,f*=Math.random();while(f>d);return g-1})();u=Math.min(u,5e3);for(let d=0;d<u;d++){let f=Math.random()*o,g=0,_=e*e-1;for(;g<_;){let p=g+_>>1;l[p]<f?g=p+1:_=p}nn.im[g]++}return nn.n+=u,nn.im}var Uo=null,Md=(()=>{let n=new Uint8Array(1024),t=[[0,4,8,20],[.15,25,20,90],[.35,110,20,120],[.55,215,45,70],[.75,250,140,30],[.92,255,230,90],[1,255,255,245]];for(let e=0;e<256;e++){let i=e/255,s=1;for(;t[s][0]<i;)s++;let r=(i-t[s-1][0])/(t[s][0]-t[s-1][0]);for(let a=0;a<3;a++)n[e*4+a]=t[s-1][a+1]+r*(t[s][a+1]-t[s-1][a+1])}return n})();function Ed(n){let[t,e,i]=mr(n),s=R.ev.det[R.inst.cam.d];if(!s||s.el.type!=="cam")return us(t,e,i,"Put a beam camera on the table.");if(!s.hits.length)return us(t,e,i,"No light on the camera.");let r=132,a=6/s.el.p.exp,o=yf(s.hits,a,r,r),l=0,c=null;s.el.p.mode==="One photon at a time"&&(o=mb(s,o,r,a),c=nn.n);for(let M of o)M>l&&(l=M);Uo||=document.createElement("canvas"),Uo.width=Uo.height=r;let h=Uo.getContext("2d"),u=h.createImageData(r,r);for(let M=0;M<r*r;M++){let v=Math.min(255,o[M]/l*255|0)*4;u.data[M*4]=Md[v],u.data[M*4+1]=Md[v+1],u.data[M*4+2]=Md[v+2],u.data[M*4+3]=255}h.putImageData(u,0,0);let d=Math.min(i,e-116);t.imageSmoothingEnabled=!0,t.drawImage(Uo,0,0,d,d),t.strokeStyle="rgba(255,255,255,.55)";let f=[5,2,1,.5,.2,.1].find(M=>M/(2*a)*d<d*.42)||.1;t.beginPath(),t.moveTo(10,d-12),t.lineTo(10+f/(2*a)*d,d-12),t.stroke(),t.fillStyle="#fff",t.fillText(f+" mm",10,d-18);let g=s.hits.reduce((M,v)=>v.r.P>M.r.P?v:M),_=d+12,p=2*a/r,m=0,y=0;for(let M=0;M<r;M++)for(let v=0;v<r;v++)y+=o[M*r+v];if(t.fillStyle=Ce.txt,(c===null?[["w",Re(de(g.r)*.001,"m")],["power",Re(y*p*p,"W")],["beams",s.hits.length]]:[["photons",c],["per second",nn.rate>2e5?"too many":nn.rate<10?nn.rate.toFixed(1):Math.round(nn.rate)]]).forEach(([M,v],S)=>{t.fillStyle=Ce.txt,t.fillText(M,_,20+S*40),t.fillStyle="#eef3f5",t.fillText(v,_,37+S*40)}),i>150){t.strokeStyle=Ce.a,t.beginPath();for(let M=0;M<r;M++){let v=o[(r/2|0)*r+M]/l,S=i-6-v*Math.min(50,i-140);M?t.lineTo(_+M*(e-_-6)/r,S):t.moveTo(_,S)}t.stroke()}}function Rd(n){let[t,e,i]=mr(n),s=R.inst.spec,r=R.ev.det[s.d];if(!r||!gs(r.el))return us(t,e,i,"Put a spectrometer on the table.");if(!r.hits.length)return us(t,e,i,"No light in the spectrometer.");let a=s.l0,o=s.l1;if(s.zoom){let y=r.hits.reduce((v,S)=>S.r.P>v.r.P?S:v).r,M=y.tau>1e5||!y.tau&&xe[r.el.type].res<.1?xe[r.el.type].res<.1?1:12:y.tau?Math.max(12,940*(y.lam/800)**2/y.tau*2.2*1):12;a=y.lam-M,o=y.lam+M}let l=Math.min(900,Math.round(e)),c=vf(r.hits,a,o,l,xe[r.el.type].res),h=0,u=0;c.forEach((y,M)=>{y>h&&(h=y,u=M)}),ye.now={l0:a,l1:o,S:c,n:l};let d=i-20,f=e/l,g=y=>a+(o-a)*(y+.5)/l,_=()=>{t.fillStyle=Ce.txt,t.strokeStyle=Ce.grid,t.lineWidth=1;let y=[.1,.2,.5,1,2,5,10,20,50,100,200].find(M=>(o-a)/M<e/62);for(let M=Math.ceil(a/y)*y;M<o;M+=y){let v=(M-a)/(o-a)*e;t.beginPath(),t.moveTo(v,0),t.lineTo(v,d),t.stroke(),t.fillText(+M.toFixed(1),Kt(v-11,0,e-30),i-5)}},p=ye.ref&&Math.abs(ye.ref.l0-a)<1e-6&&ye.ref.n===l?ye.ref.S:null,m=p?s.mode:"";if(m==="abs"||m==="ratio"){let y=Math.max(...p),M=Array.from(c,(x,w)=>p[w]<y*.02?NaN:m==="abs"?-Math.log10(Math.max(x/p[w],1e-5))+.0015*An():x/p[w]*(1+.003*An()));ye.y=M;let v=Math.max(m==="abs"?1:1.05,...[...M,...ye.hold?.mode===m?ye.hold.y:[]].filter(Number.isFinite).map(x=>x*1.08)),S=x=>6+(d-10)*(1-Math.max(-.02,x)/v);_(),t.fillStyle=Ce.txt;for(let x=1;x<=4;x++){let w=v*x/5;t.beginPath(),t.moveTo(0,S(w)),t.lineTo(e,S(w)),t.stroke(),t.fillText(w.toFixed(2),3,S(w)-3)}let b=(x,w)=>{t.strokeStyle=w,t.lineWidth=1.6,t.beginPath();let I=!1;x.forEach((P,L)=>{if(!Number.isFinite(P)){I=!1;return}I?t.lineTo(L*f,S(P)):t.moveTo(L*f,S(P)),I=!0}),t.stroke()};ye.hold?.mode===m&&ye.hold.n===l&&b(ye.hold.y,Ce.keep),b(M,Ce.a)}else{for(let y=0;y<l;y++){let M=c[y]/h,[v,S,b]=fs(g(y));t.fillStyle=`rgb(${v*255|0},${S*255|0},${b*255|0})`,M>.004&&t.fillRect(y*f,d-M*(d-22),Math.max(1,f),M*(d-22))}_(),ye.y=null}if(t.fillStyle="#eef3f5",ye.cur!=null){let y=Kt(Math.floor(ye.cur*l),0,l-1);t.strokeStyle="rgba(255,255,255,.5)",t.beginPath(),t.moveTo(y*f,0),t.lineTo(y*f,d),t.stroke();let M=`${g(y).toFixed(o-a<40?2:0)} nm${ye.y?"  "+(m==="abs"?"A = ":"R = ")+(Number.isFinite(ye.y[y])?ye.y[y].toFixed(3):"\u2013"):""}`;t.fillText(M,Kt(y*f+6,4,e-t.measureText(M).width-6),16)}else m||t.fillText(`peak ${g(u).toFixed(o-a<40?2:1)} nm`,8,16)}var ye={ref:null,hold:null,now:null,cur:null,y:null};function Pd(n){let[t,e,i]=mr(n),s=R.ev.det[R.inst.meter.d];if(!s)return us(t,e,i,"Put a power meter on the table.");let r=Xs(R.ev,R.inst.meter.d),a=yn(s.el),o=r*(1+6e-4*An())+(a?0:2e-8*An());Ae.pm=(Ae.pm??o)+(o-(Ae.pm??o))*.25,t.fillStyle=Ce.a,t.font=`700 ${Math.min(46,e/7.5)}px "B612 Mono", monospace`,t.textAlign="center",t.fillText(Re(Math.max(0,Ae.pm),a?"V":"W",4),e/2,i/2+6);let l=Math.max(1e-9,Ae.pm),c=Kt((Math.log10(l)+9)/9,0,1);t.fillStyle=Ce.grid,t.fillRect(16,i-26,e-32,6),t.fillStyle=Ce.a,t.fillRect(16,i-26,(e-32)*c,6),t.fillStyle=Ce.txt,t.font='11px "B612 Mono", monospace',["1 nW","1 \xB5W","1 mW","1 W"].forEach((h,u)=>{t.textAlign=u===0?"left":u===3?"right":"center",t.fillText(h,16+(e-32)*u/3,i-7)}),t.textAlign="left"}var jt={run:null,view:"time",keep:[],cursor:null},Zm=n=>n.zero??(R.el(n.el)?.type==="retro"?50:0),Jm=(n,t)=>(n.rev?-1:1)*2*(t-Zm(n))*(n.k==="pz"?.001:1)/Qe/1e3;function da(n,t){return n?t==="a"?{k:t,label:"Angle",unit:"\xB0",min:-360,max:360,step:.1}:xe[n.type].params.find(e=>e.k===t&&!e.opts)||null:null}function gb(n,t){if(t.src==="lock"){let s=qo(n,R.inst.lock,R.env);return s?(s.X+s.s*An()+s.pick*Math.cos(6.28*Math.random()))*(t.flip?-1:1):0}let e=n.det[t.d];if(!e)return 0;if(e.el.type==="cam"&&t.spot)return Ph(e.hits,.25)*(1+.004*An());let i=Xs(n,t.d,R.env);return yn(e.el)?i+Math.sqrt(Vs(e.el,i,3,R.env)*8)*An():Math.max(0,i*(1+.0015*An())+2e-8*An())}function Cd(){let n=R.inst.scan,t=R.el(n.el),e=da(t,n.k);if(!t||!e)return"Choose a part and what to move.";if(n.src==="lock"&&!qo(R.ev,R.inst.lock,R.env))return"The lock-in has no signal: choose its input and its reference.";if(n.src==="dc"&&!R.ev.det[n.d])return"Choose the detector to record.";if(!(n.n>2)||n.a===n.b)return"Give a start and an end that are different.";let i=Math.min(4e3,Math.round(n.n)),s=Array.from({length:i},(o,l)=>n.a+(n.b-n.a)*l/(i-1));n.loop&&s.push(...s.slice().reverse());let r=R.els.find(o=>o.type==="film"||o.type==="magnet"),a=R.els.find(o=>o.type==="wafer");return n.rev=n.ps&&["pos","pz"].includes(n.k)&&xb(t,n.k),t.type==="magnet"&&(t.M=-1,R.set(t.id,"H",n.a)),R.fit=null,jt.view="time",jt.cursor=null,R.scan={q:{...n},el:n.el,k:n.k,xs:s,x:[],y:[],done:!1,back:_b(t,n.k),unit:e.unit,label:e.label,film:r?.p.film,d:a?.p.d,src:{...Object.assign({},...R.els.filter(o=>["led","etalon","wafer"].includes(o.type)).map(o=>o.p))},humid:R.env.humid,yu:n.src==="lock"||yn(R.ev.det[n.d].el)?"V":"W",ps:n.ps&&["retro","piezo"].includes(t.type)&&["pos","pz"].includes(n.k),lab:s.length*(n.src==="lock"?5*R.inst.lock.tau:.05)},jt.run=R.scan,jt.acc=0,null}function xb(n,t){let e=R.els.find(o=>(o.type==="film"||o.type==="eo")&&o.info);if(!e)return!1;let i=n.p[t],s=o=>(n.p[t]=o,Aa(R.els,R.env),e.info?.dt),r=s(i),a=s(i+(t==="pz"?1:.01));return s(i),r!==void 0&&a<r-1e-6}var _b=(n,t)=>t==="a"?n.a:n.p[t];function Id(n){let t=jt.run;if(!t)return;let e=R.el(t.el);if(!e){pr();return}jt.acc+=Math.min(n,.1)*Math.max(45,t.xs.length/(t.q.fast?5:6.5));let i=performance.now();for(;jt.acc>=1&&t.x.length<t.xs.length;){jt.acc--;let s=t.xs[t.x.length];if(t.k==="a"?e.a=s:e.p[t.k]=s,xe[e.type].change?.(e),t.x.push(s),t.y.push(gb(Aa(R.els,R.env),t.q)),performance.now()-i>14){jt.acc=Math.min(jt.acc,2);break}}R.dirty=!0,t.x.length>=t.xs.length&&pr(!0)}function pr(n){let t=jt.run;if(!t)return;jt.run=null;let e=R.el(t.el);t.done=!!n,e&&R.set(t.el,t.k,t.back),R.emit("scan")}var Yn=(n,t)=>n.ps?Jm({...n.q,zero:R.inst.scan.zero??n.q.zero},t):t;function Km(n){let t=n.x.map(a=>Yn(n,a)),e=n.y;if(n.film&&n.ps){let a=t.findIndex(o=>o>.25);e=e.slice(Math.max(0,a)),e=e.slice(1).map((o,l)=>o-e[l])}let i=lf(t,e),s=n.ps?4:i.f.at(-1),r=i.f.findIndex(a=>a>s);return{x:i.f.slice(1,r>0?r:void 0),y:i.A.slice(1,r>0?r:void 0)}}function Ld(n){let[t,e,i]=mr(n),s=R.scan;if(!s||!s.x.length)return us(t,e,i,`The recorder moves one thing
and writes down what the detector says.
Press Start.`);let r=jt.view==="freq",a=[...jt.keep.map(S=>[S,Ce.keep]),[s,Ce.a]].filter(([S])=>S.yu===s.yu&&S.ps===s.ps&&S.unit===s.unit).map(([S,b])=>({...r?Km(S):{x:S.x.map(w=>Yn(S,w)),y:S.y},col:b})),o=1/0,l=-1/0,c=1/0,h=-1/0;if(!r&&jt.run){let S=Yn(s,s.q.a),b=Yn(s,s.q.b);o=Math.min(S,b),l=Math.max(S,b)}for(let S of a)for(let b=0;b<S.x.length;b++)S.x[b]<o&&(o=S.x[b]),S.x[b]>l&&(l=S.x[b]),S.y[b]<c&&(c=S.y[b]),S.y[b]>h&&(h=S.y[b]);r&&(c=0),h-c<1e-30&&(h=c+(Math.abs(c)||1)*.1);let u=(h-c)*.08;h+=u,r||(c-=u);let d=58,f=24,g=e-d-8,_=i-f-8,p=S=>d+(S-o)/(l-o)*g,m=S=>8+_*(1-(S-c)/(h-c));jt.map={x0:o,x1:l,L:d,W:g,y0:c,y1:h};let y=(S,b,x)=>{let w=(b-S)/x,I=10**Math.floor(Math.log10(w)),P=w/I;return(P<1.5?1:P<3.5?2:P<7.5?5:10)*I};t.strokeStyle=Ce.grid,t.fillStyle=Ce.txt,t.lineWidth=1,t.font='11px "B612 Mono", monospace';let M=y(o,l,e/70),v=y(c,h,Math.max(2,_/38));t.beginPath();for(let S=Math.ceil(o/M)*M;S<=l+1e-12;S+=M)t.moveTo(p(S),8),t.lineTo(p(S),8+_),t.textAlign="center",t.fillText(+S.toFixed(6)+"",Math.min(p(S),e-14),i-9);if(!r)for(let S=Math.ceil(c/v)*v;S<=h;S+=v)t.moveTo(d,m(S)),t.lineTo(e-8,m(S)),t.textAlign="right",t.fillText(Math.abs(S)<v*1e-6?"0":Re(S,s.yu,2),d-5,m(S)+4);t.stroke(),t.textAlign="right",t.fillStyle="#d5e0e6",t.fillText(r?s.ps?"THz":"1/"+s.unit:s.ps?"ps":s.unit,e-10,20),t.textAlign="left",r&&(t.save(),t.translate(14,i/2+24),t.rotate(-Math.PI/2),t.fillText("amplitude",0,0),t.restore()),t.save(),t.beginPath(),t.rect(d,0,g+6,i),t.clip();for(let S of a)t.strokeStyle=S.col,t.lineWidth=S.col===Ce.a?1.6:1.2,t.beginPath(),S.x.forEach((b,x)=>x?t.lineTo(p(b),m(S.y[x])):t.moveTo(p(b),m(S.y[x]))),t.stroke();if(!r&&R.fit?.curve&&(t.strokeStyle=Ce.hot,t.lineWidth=1.6,t.setLineDash([5,4]),t.beginPath(),R.fit.curve.forEach(([S,b],x)=>x?t.lineTo(p(Yn(s,S)),m(b)):t.moveTo(p(Yn(s,S)),m(b))),t.stroke(),t.setLineDash([])),jt.cursor!=null){let S=Kt(jt.cursor,o,l),b=a.at(-1),x=0;b.x.forEach((P,L)=>{Math.abs(P-S)<Math.abs(b.x[x]-S)&&(x=L)}),t.strokeStyle="rgba(255,255,255,.5)",t.beginPath(),t.moveTo(p(b.x[x]),8),t.lineTo(p(b.x[x]),8+_),t.stroke(),t.fillStyle="#fff";let w=`${+b.x[x].toFixed(3)} ${r?s.ps?"THz":"":s.ps?"ps":s.unit}${r?"":"  "+Re(b.y[x],s.yu)}`,I=t.measureText(w).width;if(t.fillText(w,Kt(p(b.x[x])+6,d,e-I-12),20),$e.scan!=null&&Math.abs($e.scan-jt.cursor)>(l-o)*.004){t.strokeStyle=Ce.hot,t.beginPath(),t.moveTo(p($e.scan),8),t.lineTo(p($e.scan),8+_),t.stroke(),t.fillStyle=Ce.hot;let P=`\u0394 ${+Math.abs(jt.cursor-$e.scan).toPrecision(4)} ${r?s.ps?"THz":"1/"+s.unit:s.ps?"ps":s.unit}`;t.fillText(P,Kt(p(b.x[x])+6,d,e-t.measureText(P).width-12),36)}}t.restore()}function Ym(n,t,e){let i=[t,...t.map((s,r)=>t.map((a,o)=>r===o?a+e[o]:a))].map(s=>[s,n(s)]);for(let s=0;s<500;s++){i.sort((h,u)=>h[1]-u[1]);let r=t.length,a=t.map((h,u)=>i.slice(0,r).reduce((d,f)=>d+f[0][u],0)/r),o=i[r],l=h=>{let u=a.map((d,f)=>d+h*(o[0][f]-d));return[u,n(u)]},c=l(-1);if(c[1]<i[0][1]){let h=l(-2);i[r]=h[1]<c[1]?h:c}else if(c[1]<i[r-1][1])i[r]=c;else{let h=l(c[1]<o[1]?-.5:.5);h[1]<Math.min(c[1],o[1])?i[r]=h:i=i.map((u,d)=>d?(()=>{let f=u[0].map((g,_)=>(g+i[0][0][_])/2);return[f,n(f)]})():u)}if(Math.abs(i.at(-1)[1]-i[0][1])<1e-13*Math.abs(i[0][1]))break}return i.sort((s,r)=>s[1]-r[1]),i[0][0]}var yb=n=>{let t=1/(1+.3275911*Math.abs(n)),e=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-n*n);return n<0?-e:e},Dd={blade:"Blade (beam radius)",fringes:"Fringes (period)",pulse:"Pulse (length)",decay:"Decay (two times)",index:"Refractive index",loop:"Coercive field"};function Nd(n){let t=R.scan;if(!t||!t.done)return"Record a scan first.";let e=t.x,i=t.y,s=e.length,r=Math.max(...i),a=Math.min(...i),o=null;if(n==="blade"){if(r-a<.5*r)return"The blade must cross the whole beam.";let l=i.findIndex((f,g)=>g&&(f-(r+a)/2)*(i[0]-(r+a)/2)<0),c=(f,g)=>g[2]+g[3]*.5*(1-yb(Math.SQRT2*(f-g[0])/g[1])),h=Math.abs(e[s-1]-e[0]),u=Ym(f=>e.reduce((g,_,p)=>g+((i[p]-c(_,f))/r)**2,0),[e[Math.max(0,l)],h/8,a,r-a],[h/20,h/20,r/50,r/50]),d=Math.abs(u[1]);o={kind:n,w:d,text:`w = ${Re(d*.001,"m")} at the blade`,curve:e.map(f=>[f,c(f,u)])}}if(n==="fringes"){let l=(r+a)/2,c=[],h=i[0]>l;for(let p=1;p<s;p++){let m=l+(h?-1:1)*(r-a)*.12;if(h?i[p]<m:i[p]>m){h=!h;let y=p;for(;y>0&&(i[y]-l)*(i[y-1]-l)>0;)y--;c.push(e[y-1]+(e[y]-e[y-1])*(l-i[y-1])/(i[y]-i[y-1]||1))}}if(c.length<3)return"Fewer than two fringes in this scan: make it longer.";let u=2*(c.at(-1)-c[0])/(c.length-1),d=(r-a)/2,f=(p,m)=>m[2]+m[3]*Math.cos(2*Math.PI*(p-m[1])/m[0]),g=Ym(p=>e.reduce((m,y,M)=>m+((i[M]-f(y,p))/d)**2,0),[u,e[i.indexOf(r)],l,d],[u*.01,u*.05,d*.1,d*.1]);u=Math.abs(g[0]);let _=t.k==="pz"||t.k==="pos";o={kind:n,period:u,text:`period ${u.toPrecision(4)} ${t.unit}${_?`, so \u03BB = 2 \xD7 ${u.toPrecision(4)} = ${(2*u*(t.k==="pz"?1e3:1e6)).toFixed(0)} nm`:""}`,curve:e.map(p=>[p,f(p,g)])}}if(n==="pulse"){if(!t.ps)return"This needs a scan of the delay.";let l=e.map(v=>Yn(t,v)*1e3),c=Math.abs(l[1]-l[0]),h=800/299.792,u=Math.max(1,Math.round(h/c)),d=i.map((v,S)=>{let b=0,x=0;for(let w=-u;w<=u;w++)if(i[S+w]!==void 0){let I=1-Math.abs(w)/(u+1);b+=I*i[S+w],x+=I}return b/x}),f=Math.max(4,s*.04|0),g=[...d.slice(0,f),...d.slice(-f)].sort((v,S)=>v-S)[f],_=Math.max(...d),p=(_+g)/2;if(_<g*1.6)return"No clear peak: check that the arms are equal.";let m=d.map((v,S)=>v>p?S:-1).filter(v=>v>=0),y=Math.abs(l[m.at(-1)]-l[m[0]])+c,M=Math.sqrt(Math.max(1,y*y-(h*.8)**2))/Math.SQRT2;o={kind:n,tau:M,ratio:r/g,text:`pulse ${M.toFixed(0)} fs, peak : flat = ${(r/g).toFixed(1)} : 1`,curve:e.map((v,S)=>[v,d[S]])}}if(n==="decay"){if(!t.ps)return"This needs a scan of the delay.";let l=e.map(_=>Yn(t,_)),c=Math.abs(r)>=Math.abs(a)?1:-1,h=i.indexOf(c>0?r:a),u=l[h],d=l.map((_,p)=>_>=u?p:-1).filter(_=>_>=0);if(d.length<10)return"Scan further after time zero.";let f=null,g=r-a;for(let _=.2;_<12;_*=1.12)for(let p=_*2.5;p<400;p*=1.5){let m=0,y=0,M=0,v=0,S=0;for(let P of d){let L=l[P]-u,k=Math.exp(-L/_),U=Math.exp(-L/p);m+=k*k,y+=k*U,M+=U*U,v+=k*i[P],S+=U*i[P]}let b=m*M-y*y,x=(v*M-S*y)/b,w=(m*S-y*v)/b,I=0;for(let P of d){let L=l[P]-u;I+=(i[P]-x*Math.exp(-L/_)-w*Math.exp(-L/p))**2}(!f||I<f.e)&&(f={e:I,a:_,b:p,c1:x,c2:w})}o={kind:n,t1:f.a,t2:f.b,text:`${f.a.toPrecision(2)} ps, and a slow part ${f.b>60?"longer than 50 ps":"of "+f.b.toPrecision(2)+" ps"}`,curve:d.map(_=>[e[_],f.c1*Math.exp(-(l[_]-u)/f.a)+f.c2*Math.exp(-(l[_]-u)/f.b)])}}if(n==="index"){let l=jt.keep.filter(d=>d.ps&&!d.d).at(-1);if(!l)return"First record a scan without sample and press Keep.";if(!t.d)return"This scan has no sample in it.";let c=d=>{let f=0;d.y.forEach((y,M)=>{Math.abs(y)>Math.abs(d.y[f])&&(f=M)});let g=d.y[f-1]??0,_=d.y[f],p=d.y[f+1]??0,m=(g-p)/(2*(g-2*_+p)||1);return Yn(d,d.x[f])+m*(Yn(d,d.x[1])-Yn(d,d.x[0]))},h=c(t)-c(l),u=1+.299792*h/t.d;o={kind:n,n:u,text:`\u0394t = ${h.toFixed(2)} ps, so n = 1 + c\xB7\u0394t/d = ${u.toFixed(2)}`}}if(n==="loop"){let l=(r+a)/2,c=[];for(let u=1;u<s;u++)(i[u]-l)*(i[u-1]-l)<0&&c.push(e[u]);if(c.length<2)return"The film does not flip in this range.";let h=Math.abs(c.at(-1)-c[0])/2;o={kind:n,H:h,text:`coercive field ${h.toFixed(1)} mT`}}return R.fit=o,R.emit("scan"),null}var nh=n=>{let t=R.ev.det[n];return t?Kt(Math.max(...t.v)+xs(t.el,R.env),0,10):0};var Oe=(n,t=document)=>t.querySelector(n),qi=(n,t=document)=>[...t.querySelectorAll(n)],hn=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),vb={undo:"M9 7L4 12l5 5M4 12h10a6 6 0 010 12",redo:"M15 7l5 5-5 5M20 12H10a6 6 0 000 12",light:"M9 20h6M10 23h4M12 2a7 7 0 00-4 12.700V17h8v-2.300A7 7 0 0012 2z",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",more:"M5 12h.01M12 12h.01M19 12h.01",x:"M5 5l14 14M19 5L5 19",trash:"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14",copy:"M8 8h12v12H8zM4 16V4h12",power:"M12 3v9M6.500 7a8 8 0 1011 0",aim:"M12 2v5M12 17v5M2 12h5M17 12h5M12 8a4 4 0 100 8 4 4 0 000-8z",turn:"M20 5v6h-6M19 11a8 8 0 10-1 6",list:"M4 6h16M4 12h16M4 18h16",check:"M4 12.500l5 5L20 6.500",book:"M4 4h6a3 3 0 012 1 3 3 0 012-1h6v15h-6a3 3 0 00-2 1 3 3 0 00-2-1H4zM12 5v15",box:"M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5",wave:"M2 12h4l2-7 4 14 3-9 2 4h5",knob:"M12 4a8 8 0 100 16 8 8 0 000-16zM12 4v6"},Ai=n=>`<svg viewBox="0 0 24 26" aria-hidden="true"><path d="${vb[n]}"/></svg>`,sn={view:null,tab:"guide",sheet:null,thumbs:{}},Ei=()=>innerWidth<860,bb=Zn.get("-set",{});sn.done=new Set(bb.done||[]);var Mb=()=>Zn.set("-set",{done:[...sn.done],seen:1});function He(n){let t=Oe("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(He.t),He.t=setTimeout(()=>t.classList.remove("on"),3200)}var Sb=n=>Math.max(0,Math.min(6,Math.ceil(-Math.log10(n)-1e-9))),Fd=(n,t)=>String(+n.toFixed(Sb(t.step)));function jm(n,t,e){let i=n.stage||n.fine;return`<div class="row" data-k="${e}"><label for="f-${e}">${hn(n.label)}</label><span class="val"><input id="f-${e}" inputmode="decimal" value="${Fd(t,n)}" autocomplete="off"><i>${hn(n.unit||"")}</i></span>${i?`<div class="jog" tabindex="0" role="slider" aria-label="${hn(n.label)}" aria-valuemin="${n.min}" aria-valuemax="${n.max}" aria-valuenow="${t}"><span></span></div>`:`<input class="sl" type="range" min="0" max="1000" value="${Math.round((t-n.min)/(n.max-n.min)*1e3)}" aria-label="${hn(n.label)}">`}</div>`}function wb(n,t,e,i){let s=Oe("input:not(.sl)",n),r=Oe(".sl",n),a=Oe(".jog",n),o=null,l=(h,u)=>{h=Kt(Math.round(h/t.step)*t.step,t.min,t.max),i(+h.toFixed(7),u),c()},c=()=>{let h=e();document.activeElement!==s&&(s.value=Fd(h,t)),r&&document.activeElement!==r&&(r.value=(h-t.min)/(t.max-t.min)*1e3),r&&r.style.setProperty("--p",(h-t.min)/(t.max-t.min)*100+"%"),a&&(a.firstChild.style.backgroundPositionX=h/t.step*1.5%3e3+"px",a.setAttribute("aria-valuenow",h))};if(s.addEventListener("change",()=>{let h=parseFloat(s.value.replace(",","."));R.mark(),Number.isFinite(h)&&l(h),s.blur(),c()}),s.addEventListener("keydown",h=>{h.key==="Enter"&&s.blur(),(h.key==="ArrowUp"||h.key==="ArrowDown")&&(h.preventDefault(),l(e()+(h.key==="ArrowUp"?1:-1)*t.step*(h.shiftKey?10:1)),s.value=Fd(e(),t))}),s.addEventListener("focus",()=>s.select()),r&&(r.addEventListener("pointerdown",()=>R.mark()),r.addEventListener("input",()=>l(t.min+r.value/1e3*(t.max-t.min)))),a){let h=0,u=0;a.addEventListener("pointerdown",f=>{R.mark(),a.setPointerCapture(f.pointerId),h=f.clientX,u=e(),o=1}),a.addEventListener("pointermove",f=>{if(!o)return;let g=f.clientX-h,_=Math.abs(g);l(u+Math.sign(g)*(_<40?_:40+(_-40)**1.7/3+(_-40))*t.step*(f.shiftKey?10:1)*.7)});let d=()=>o=null;a.addEventListener("pointerup",d),a.addEventListener("pointercancel",d),a.addEventListener("wheel",f=>{f.preventDefault(),l(e()+(f.deltaY<0?1:-1)*t.step)},{passive:!1}),a.addEventListener("keydown",f=>{let g={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[f.key];g&&(f.preventDefault(),f.stopPropagation(),l(e()+g*t.step*(f.shiftKey?10:1)))})}return c(),c}var bn=(n,t,e,i)=>`<label class="pick"><span>${i}</span><select data-s="${n}">${t.map(([s,r])=>`<option value="${hn(s)}"${String(s)===String(e)?" selected":""}>${hn(r)}</option>`).join("")}</select></label>`,Tb=()=>({sel:R.sel,P:n=>Xs(R.ev,n),p:(n,t)=>R.el(n)?.p[t],el:n=>R.el(n)||{x:1e9,y:1e9,p:{},a:0},hits:n=>R.ev.det[n]?.hits||[],peak:nh,has:n=>R.els.some(t=>t.type===n),anyHit:n=>Object.values(R.ev.det).some(t=>t.el.type===n&&t.hits.length),moved:n=>{let t=R.el(n),e=R.preset.find(i=>i.id===n);return t&&e&&(Math.abs(t.a-e.a)>1||Math.hypot(t.x-e.x,t.y-e.y)>3)},scan:R.scan,fit:R.fit,photons:nn.n,held:!!ye.hold,env:R.env,inst:R.inst,flag:R.flags,time:(performance.now()-R.t0)/1e3});function fa(){let n=Hn.find(i=>i.id===R.exp)||Hn.at(-1),t=Hn.indexOf(n),e=Hn[t+1];Oe("#guide").innerHTML=`<h2>${hn(n.name)}</h2><p class="in">${n.intro}</p>${n.steps.length?`<ol class="steps">${n.steps.map((i,s)=>`<li data-i="${s}" class="${R.done?.has(s)?"ok":""}"><span class="ck">${Ai("check")}</span><div>${i.t}${i.ask?`<form class="ask" data-q="${s}">${i.ask.opts?`<select aria-label="Your answer"><option value="">Choose\u2026</option>${i.ask.opts.map(r=>`<option>${r}</option>`).join("")}</select>`:`<input inputmode="decimal" autocomplete="off" aria-label="Your answer"><i>${i.ask.unit}</i>`}<button class="btn">Check</button></form>`:""}${i.hint?`<details><summary>Hint</summary><p>${i.hint}</p></details>`:""}</div></li>`).join("")}</ol>`:'<button class="btn" data-go="parts">Open the shelf</button>'}${n.see?`<div class="see"><h3>What to take away</h3><p>${n.see}</p>${n.course?`<p class="course">In your courses: ${n.course}.</p>`:""}</div>`:""}<div class="foot">${n.steps.length?'<button class="btn" data-again>Set the table again</button>':""}${e?`<button class="btn hi" data-next="${e.id}">Next: ${hn(e.name)}</button>`:""}</div>`}function Bd(n){let t=Hn.find(a=>a.id===R.exp),e=+n.dataset.q,i=t.steps[e].ask,s=n.elements[0].value,r=i.opts?s:parseFloat(s.replace(",","."));if(s===""||!i.opts&&!Number.isFinite(r))return He(i.opts?"Choose an answer first.":"Write a number first.");i.ok(r)?(R.flags["a"+e]=1,He(i.yes||"Right.")):He(i.no||"Not yet. Look at the measurement again.")}function zd(){let n=Hn.find(r=>r.id===R.exp);if(!n||!n.steps.length||!R.ev)return;let t=Tb(),e=R.done||=new Set,i=0;for(;e.has(i);)i++;if(i>=n.steps.length)return;let s=!1;try{s=n.steps[i].ask?!!R.flags["a"+i]:!!n.steps[i].ok(t)}catch{}s&&(e.add(i),Oe(`#guide li[data-i="${i}"]`)?.classList.add("ok"),R.t0=performance.now()-(n.steps[i+1],0),R.flags.beam=0,Fo(),e.size===n.steps.length&&(sn.done.add(n.id),Mb(),He(`${n.name}: done`)))}function Fo(){let n=Hn.find(i=>i.id===R.exp),t=R.done||new Set,e=0;for(;t.has(e);)e++;qi("#guide li").forEach(i=>i.classList.toggle("now",+i.dataset.i===e))}var sh={q:""};function Oo(){let n=sh.q.toLowerCase();Oe("#shelf").innerHTML=gf.map(t=>{let e=Object.entries(xe).filter(([,i])=>i.group===t&&(!n||(i.name+" "+i.info).toLowerCase().includes(n)));return e.length?`<section><h3>${t}</h3><div class="grid">${e.map(([i,s])=>`<button class="part" data-t="${i}" title="${hn(s.info)}">${sn.thumbs[i]?`<img src="${sn.thumbs[i]}" alt="" draggable="false">`:"<i></i>"}<span>${hn(s.name)}</span></button>`).join("")}</div></section>`:""}).join("")||'<p class="in">No part with this name.</p>'}var Od=[];function rh(){let n=R.el(R.sel),t=Oe("#insp");if(Od=[],document.body.classList.toggle("has-sel",!!n),!n){t.innerHTML="";return}let e=xe[n.type],i=["mirror","bs","dich","ito","oap","chirped","piezo","magnet","concave","oxide"].includes(n.type),s=e.params.map(r=>r.opts?`<div class="row" data-o="${r.k}">${bn(r.k,r.opts.map(a=>[a,r.fmt?r.fmt(a):a]),n.p[r.k],r.label)}</div>`:jm(r,n.p[r.k],r.k)).join("");t.innerHTML=`<header><input class="tape" id="lab-name" value="${hn(n.label)}" maxlength="18" aria-label="Label of this part" spellcheck="false"><button class="ib" data-x aria-label="Close">${Ai("x")}</button></header><p class="kind">${hn(e.name)}</p><p class="in">${e.info}</p><div id="live"></div>${s}${jm({label:"Angle",unit:"\xB0",min:-180,max:360,step:.1},n.a,"a")}<div class="xy">${["x","y"].map(r=>`<label>${r}<input data-c="${r}" inputmode="decimal" value="${+n[r].toFixed(2)}"> mm</label>`).join("")}</div>
  <div class="acts"><button class="btn" data-r>${Ai("turn")}Turn 45\xB0</button>${i?`<label class="btn aim">${Ai("aim")}Aim at\u2026<select data-aim aria-label="Aim the beam at"><option value="">Aim at\u2026</option>${R.els.filter(r=>r.id!==n.id).map(r=>`<option value="${hn(r.id)}">${hn(r.label)}</option>`).join("")}</select></label>`:""}${e.emit?`<button class="btn" data-off>${Ai("power")}${n.off?"Turn on":"Turn off"}</button>`:""}<button class="btn" data-dup>${Ai("copy")}Duplicate</button><button class="btn" data-del>${Ai("trash")}Remove</button></div>`,qi(".row[data-k]",t).forEach(r=>{let a=r.dataset.k,o=a==="a"?{unit:"\xB0",min:-360,max:360,step:.1}:e.params.find(l=>l.k===a);Od.push(wb(r,o,()=>a==="a"?n.a:n.p[a],l=>R.set(n.id,a,l)))}),qi("select[data-s]",t).forEach(r=>r.onchange=()=>{R.mark();let a=e.params.find(o=>o.k===r.dataset.s);R.set(n.id,a.k,typeof a.opts[0]=="number"?+r.value:r.value)}),qi("[data-c]",t).forEach(r=>r.onchange=()=>{let a=parseFloat(r.value.replace(",","."));Number.isFinite(a)&&(R.mark(),R.set(n.id,r.dataset.c,Kt(a,-Ue.w/2,Ue.w/2)))}),Oe("#lab-name").onchange=r=>{R.mark(),n.label=r.target.value.trim()||e.name,R.emit("load")},ah()}function ah(){Od.forEach(o=>o());let n=R.el(R.sel);n&&qi("#insp select[data-s]").forEach(o=>{document.activeElement!==o&&String(n.p[o.dataset.s])!==o.value&&(o.value=String(n.p[o.dataset.s]))});let t=Oe("#live");if(!n||!t||!R.ev)return;qi("#insp [data-c]").forEach(o=>{document.activeElement!==o&&(o.value=+n[o.dataset.c].toFixed(2))});let e=[],i=R.ev.open.spots.find(o=>o.el===n),s=n.info,r=R.ev.open.beams.filter(o=>Math.hypot(o.x2-n.x,o.y2-n.y)<60&&R.ev.open.spots.some(l=>l.el===n&&Math.hypot(l.x-o.x2,l.y-o.y2)<1e-6)).sort((o,l)=>l.r0.P-o.r0.P)[0];n.type==="film"&&s&&!s.burn?e.push(["Pulses",Math.abs(s.dt)<.02?"arrive together":s.dt>0?`probe ${Re(s.dt*1e-12,"s")} after pump`:`probe ${Re(-s.dt*1e-12,"s")} before pump`],["Pump",`${s.F.toFixed(0)} \xB5J/cm\xB2`],["Overlap",`${(s.over*100).toFixed(0)} %`]):n.type==="film"&&!s&&e.push(["Pulses","needs two beams on the film"]),n.type==="eo"&&e.push(["Probe",s?`${Math.abs(s.dt).toFixed(2)} ps ${s.dt>=0?"after":"before"} THz`:"needs a THz beam and a probe"]),n.type==="bbo"&&s&&e.push(["Blue light",Re(s.shg,"W")]),n.type==="magnet"&&e.push(["Magnetisation",`${((n.M??0)*100).toFixed(0)} %`]),(s?.burn||s?.state==="burn")&&e.push(["Careful","the beam is burning it"]),n.type==="fibin"&&e.push(["Light that enters",s?.eta>.001?(s.eta*100).toFixed(1)+" %":s?.eta>1e-9?(s.eta*100).toExponential(1)+" %":"none"]),n.type==="tisa"&&s&&e.push(["Pump absorbed",Re(s.pump,"W")],["Amplified",s.gain?"\xD7 "+s.gain.toPrecision(3):"no red beam"]),n.type==="wlg"&&s&&s.state!=="burn"&&e.push(["Pulse energy",Re(s.E*1e-6,"J")],["White light",s.state==="white"?"yes":"not intense enough"]),n.type==="opa"&&e.push(["White pulse",s?s.dt===null?"missing":Math.abs(s.dt)<40?"arrives with the pump":`${Re(Math.abs(s.dt)*1e-15,"s")} ${s.dt>0?"after":"before"} the pump`:"needs a 400 nm pump"],["Amplified light",s?Re(s.out,"W"):"\u2013"]);let a=yn(n);xe[n.type].det&&e.push([a?"Voltage":"Light",Re(Xs(R.ev,n.id,a?R.env:null),a?"V":"W")]),i&&!xe[n.type].emit?(e.push(["Beam here",`w = ${Re(i.w*.001,"m")}`]),Math.abs(Qm(n,i))>.3&&e.push(["Off centre",`${Math.abs(Qm(n,i)).toFixed(1)} mm`]),r&&e.push(["From the part before",`${r.L.toFixed(1)} mm`])):xe[n.type].emit||e.push(["Beam here","none"]),t.innerHTML=e.map(([o,l])=>`<div><span>${o}</span><b>${l}</b></div>`).join("")}var Qm=(n,t)=>-(t.x-n.x)*Math.sin(n.a*te)+(t.y-n.y)*Math.cos(n.a*te);function oh(n,t){let e=Oe("#tip");if(!t){e.hidden=!0;return}R.flags.beam=1;let i={...t.b.r0};_a(i,t.b.L*t.t);let s=i.kind==="thz",r=fs(i.lam).map(y=>Math.round(y*255)),a=i.J,o=Math.hypot(a[0],a[1]),l=Math.hypot(a[2],a[3]),c=Math.atan2(a[3],a[2])-Math.atan2(a[1],a[0]),h=2*o*l*Math.sin(c),u=.5*Math.atan2(2*o*l*Math.cos(c),o*o-l*l)/te,d=xr(i),f=s?"THz wave":i.lam>760?"infrared, false colour":i.lam<385?"ultraviolet, false colour":"",g=s?"":Math.abs(h)>.985?"circular":Math.abs(h)>.05?"elliptical":Math.abs(u)<3?"horizontal":Math.abs(Math.abs(u)-90)<3?"vertical":`linear at ${u.toFixed(0)}\xB0`,_="";for(let y=0;y<=36;y++){let M=y/36*6.2832,v=a[0]*Math.cos(M)-a[1]*Math.sin(M),S=a[2]*Math.cos(M)-a[3]*Math.sin(M);_+=`${y?"L":"M"}${(18+v*14).toFixed(1)} ${(18-S*14).toFixed(1)}`}e.innerHTML=`<div class="th"><i style="background:rgb(${r})"></i><b>${s?"1 THz":i.lam.toFixed(0)+" nm"}</b><span>${f}</span></div><dl><dt>Power</dt><dd>${Re(i.P,"W")}</dd><dt>Radius w</dt><dd>${Re(de(i)*.001,"m")}</dd><dt>Curvature</dt><dd>${Math.abs(d)>2e4?"flat":(d>0?"opening, ":"closing, ")+Re(Math.abs(d)*.001,"m")}</dd>${i.tau&&!s?`<dt>Pulse</dt><dd>${Pi(i).toFixed(0)} fs</dd>`:""}<dt>Travelled</dt><dd>${Re(i.gl*.001,"m",4)}</dd>${g?`<dt>Polarisation</dt><dd>${g}</dd>`:""}</dl>${g?`<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><path d="${_}Z"/></svg>`:""}`,e.hidden=!1;let p=e.offsetWidth,m=e.offsetHeight;e.style.left=Kt(n.clientX+18,8,innerWidth-p-8)+"px",e.style.top=Kt(n.clientY+18+m>innerHeight?n.clientY-m-14:n.clientY+18,8,innerHeight-m-8)+"px"}var Ud={scope:"Oscilloscope",lock:"Lock-in amplifier",sa:"Spectrum analyser",scan:"Scan recorder",cam:"Beam camera",spec:"Spectrometer",meter:"Power meter"},Wi=(...n)=>R.els.filter(t=>n.includes(t.type)||n.includes("pd")&&yn(t)||n.includes("spec")&&gs(t)).map(t=>[t.id,t.label]),Xi=(n,t="none")=>[["",t],...n],e0=[1e-9,2e-9,5e-9,1e-8,2e-8,1e-6,1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01],kd=[1e-5,1e-4,.001,.005,.02,.05,.1,.2,.5,1,2],Ab=[.003,.01,.03,.1,.3,1,3,10];function n0(n){let t=R.inst[n];if(n==="scope")return bn("a",Xi(Wi("pd")),t.a,"A")+bn("va",kd.map(o=>[o,Re(o,"V",1)]),t.va,"per div")+bn("b",Xi(Wi("pd")),t.b,"B")+bn("vb",kd.map(o=>[o,Re(o,"V",1)]),t.vb,"per div")+bn("tdiv",e0.map(o=>[o,Re(o,"s",1)]),t.tdiv,"time per div")+`<button class="tg" data-b="ac" aria-pressed="${!!t.ac}">AC</button><button class="tg" data-b="avg" aria-pressed="${!!t.avg}">Average</button><button class="tg" data-b="auto">Auto</button>`;if(n==="lock")return bn("a",Xi(Wi("pd")),t.a,"Input A")+bn("b",Xi(Wi("pd")),t.b,"minus B")+bn("ref",Xi(Wi("chopper")),t.ref,"Reference")+bn("tau",Ab.map(o=>[o,Re(o,"s",1)]),t.tau,"Time constant");if(n==="cam")return bn("d",Xi(Wi("cam")),t.d,"Camera");if(n==="sa")return bn("a",Xi(Wi("pd")),t.a,"Input");if(n==="spec")return bn("d",Xi(Wi("spec")),t.d,"Input")+`<button class="tg" data-b="zoom" aria-pressed="${!!t.zoom}">Zoom on the peak</button><button class="tg" data-b="ref" aria-pressed="${!!ye.ref}">Set reference</button><button class="tg" data-b="abs" aria-pressed="${t.mode==="abs"}">Absorbance</button><button class="tg" data-b="ratio" aria-pressed="${t.mode==="ratio"}">Ratio</button><button class="tg" data-b="hold" aria-pressed="${!!ye.hold}">Hold curve</button>`;if(n==="meter")return bn("d",Xi(Wi("meter","pd","cam")),t.d,"Head");let e=R.el(t.el),i=e?[...xe[e.type].params.filter(o=>!o.opts),da(e,"a")]:[],s=da(e,t.k),r=[...R.els.some(o=>o.type==="chopper")?[["lock","Lock-in"]]:[],...Wi("pd","meter","cam").map(([o,l])=>["dc:"+o,l])],a=e&&["retro","piezo"].includes(e.type)&&["pos","pz"].includes(t.k);return`<div class="line">${bn("el",Xi(R.els.filter(o=>o.type!=="block"&&o.type!=="card").map(o=>[o.id,o.label]),"choose"),t.el,"Move")}${bn("k",i.map(o=>[o.k,o.label]),t.k,"its")}</div><div class="line">${bn("src",r,t.src==="lock"?"lock":"dc:"+t.d,"and record")}<button class="btn hi" data-b="run">${jt.run?"Stop":"Start"}</button></div><div class="line">${[["a","from"],["b","to"],["n","points"]].map(([o,l])=>`<label class="num"><span>${l}</span><input data-n="${o}" inputmode="decimal" value="${t[o]}"></label>`).join("")}<span class="u">${s?s.unit:""}</span></div><div class="line">${a?`<button class="tg" data-b="ps" aria-pressed="${!!t.ps}">Show as time</button>`:""}<button class="tg" data-b="view" aria-pressed="${jt.view==="freq"}">Spectrum</button><button class="tg" data-b="keep">Keep</button>${jt.keep.length?'<button class="tg" data-b="clear">Clear kept</button>':""}${bn("fit",[["","Fit\u2026"],...Object.entries(Dd)],"","")}<button class="tg" data-b="csv">Save data</button></div><p class="res" role="status">${i0()}</p>`}var i0=()=>R.fit?hn(R.fit.text):R.scan?R.scan.done?`In a real lab this scan takes ${R.scan.lab>90?(R.scan.lab/60).toFixed(1)+" minutes":R.scan.lab.toFixed(0)+" seconds"}.`:jt.run?"Recording\u2026":"Stopped.":"";function pa(){let n=R.inst.open;Oe("#dockbar").innerHTML=Object.entries(Ud).map(([e,i])=>`<button data-i="${e}" aria-pressed="${n.includes(e)}">${i}</button>`).join("");let t=Oe("#dock");qi(".ins",t).forEach(e=>{n.includes(e.dataset.i)||e.remove()});for(let e of n){let i=Oe(`.ins[data-i="${e}"]`,t);i||(i=document.createElement("section"),i.className="ins",i.dataset.i=e,i.innerHTML=`<header><h3>${Ud[e]}</h3><button class="ib" data-close aria-label="Close the ${Ud[e].toLowerCase()}">${Ai("x")}</button></header><canvas></canvas><div class="ctl"></div>`,t.append(i),Eb(i,e)),Oe(".ctl",i).innerHTML=n0(e)}Yi()}function lh(){let n=Oe(".ins[data-i=scan] .res");n&&(n.innerHTML=i0());let t=Oe(".ins[data-i=scan] [data-b=run]");t&&(t.textContent=jt.run?"Stop":"Start")}var Ti=n=>{let t=Oe(`.ins[data-i="${n}"] .ctl`);t&&(t.innerHTML=n0(n))};function Eb(n,t){let e=Oe(".ctl",n);if(Oe("[data-close]",n).onclick=()=>{R.inst.open=R.inst.open.filter(i=>i!==t),pa()},e.addEventListener("change",i=>{let s=i.target,r=R.inst[t];if(s.dataset.n){let o=parseFloat(s.value.replace(",","."));Number.isFinite(o)&&(r[s.dataset.n]=o),s.value=r[s.dataset.n];return}let a=s.dataset.s;if(a){if(a==="fit"){if(s.value){let o=Nd(s.value);o&&He(o),Ti("scan")}return}if(t==="scan"){if(a==="src")s.value==="lock"?r.src="lock":(r.src="dc",r.d=s.value.slice(3));else{r[a]=s.value;let o=R.el(r.el);if(a==="el"){let c=o&&xe[o.type].params.find(h=>!h.opts);r.k=c?c.k:"a"}let l=da(o,r.k);if(l){let c=r.k==="a"?o.a:o.p[r.k],h=l.stage||l.fine?Math.min((l.max-l.min)/2,l.k==="pz"?2:1):0;r.a=+(h?Math.max(l.min,c-h):r.k==="a"?c-10:l.min).toFixed(4),r.b=+(h?Math.min(l.max,c+h):r.k==="a"?c+10:l.max).toFixed(4),r.n=200,r.ps=l.stage&&o.type==="retro",delete r.flip,delete r.loop,delete r.spot,o.type==="magnet"&&(r.loop=1)}}Ti("scan");return}r[a]=s.value===""?"":isNaN(s.value)?s.value:+s.value,R.emit("inst")}}),e.addEventListener("click",i=>{let s=i.target.closest("[data-b]");if(!s)return;let r=s.dataset.b,a=R.inst[t];if(["ac","avg","zoom","ps"].includes(r)){a[r]=!a[r],s.setAttribute("aria-pressed",a[r]),r==="ps"&&(R.scan&&(R.scan.ps=a.ps&&["retro","piezo"].includes(R.el(R.scan.el)?.type)),jt.cursor=null);return}if(r==="ref"){if(!R.ev.det[a.d]?.hits.length)return He("No light in the spectrometer.");ye.ref=ye.now,ye.hold=null,R.flags.ref=1,He("This light is now the reference."),Ti("spec")}if(r==="abs"||r==="ratio"){if(!ye.ref)return He("First press Set reference, with nothing in the way.");a.mode=a.mode===r?"":r,ye.hold=null,Ti("spec")}if(r==="hold"){if(ye.hold)ye.hold=null;else{if(!ye.y)return He("Hold works on the absorbance or on the ratio.");ye.hold={y:ye.y.slice(),n:ye.now.n,mode:a.mode}}Ti("spec")}if(r==="auto"){for(let[c,h]of[["a","va"],["b","vb"]]){if(!R.ev.det[a[c]])continue;let d=Math.max(nh(a[c]),5e-4);a[h]=kd.find(f=>f*5.5>=d)||2}let o=R.ev.choppers[0]?.p.f;if([a.a,a.b].map(c=>R.ev.det[c]).find(c=>c?.el.type==="fast"&&c.hits[0]?.r.tau)){a.tdiv=2e-9,a.va=a.vb=1,Ti("scope");return}a.tdiv=R.env.lights&&!o?.005:o?e0.reduce((c,h)=>Math.abs(h*10*o-3)<Math.abs(c*10*o-3)?h:c):.001,Ti("scope")}if(r==="run"){if(jt.run)pr();else{let o=Cd();o?He(o):R.flags.fft=0}lh(),Ti("scan")}if(r==="view"){if(!R.scan?.done)return He("Record a scan first.");jt.view=jt.view==="freq"?"time":"freq",jt.cursor=null,jt.view==="freq"&&(R.flags.fft=1),Ti("scan")}if(r==="keep"){if(!R.scan?.done)return He("Record a scan first.");jt.keep.push(R.scan),jt.keep.length>4&&jt.keep.shift(),R.flags.keep=1,He("Kept. The next scan is drawn on top of it."),Ti("scan")}if(r==="clear"&&(jt.keep.length=0,Ti("scan")),r==="csv"){let o=R.scan;if(!o?.x.length)return He("Record a scan first.");ch("scan.csv",`${o.label} (${o.unit})${o.ps?",delay (ps)":""},signal (${o.yu})
`+o.x.map((l,c)=>`${l}${o.ps?","+Yn(o,l).toFixed(5):""},${o.y[c]}`).join(`
`),"text/csv")}}),t==="scope"||t==="spec"){let i=Oe("canvas",n),s=r=>{let a=i.getBoundingClientRect();return Kt((r.clientX-a.left)/a.width,0,1)};i.style.cursor="crosshair",i.style.touchAction="none",i.addEventListener("pointerdown",r=>{t==="scope"?$e.mark=$e.scope=s(r):ye.cur=s(r)}),i.addEventListener("pointermove",r=>{t==="scope"?$e.scope=s(r):ye.cur=s(r)}),i.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&(t==="scope"?$e.scope=null:ye.cur=null)})}if(t==="scan"){let i=Oe("canvas",n),s=r=>{let a=jt.map;if(!a||!R.scan)return;let o=i.getBoundingClientRect();jt.cursor=a.x0+(r.clientX-o.left-a.L)/a.W*(a.x1-a.x0)};i.style.touchAction="none",i.addEventListener("pointermove",s),i.addEventListener("pointerdown",r=>{s(r),$e.scan=jt.cursor}),i.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&(jt.cursor=null)})}}var Rb={sa:wd,scope:Sd,cam:Ed,spec:Rd,meter:Pd,lock:Ad,scan:Ld};function Gd(n){if(R.inst.open.includes("lock")&&Td(n),!(Ei()&&sn.sheet!=="inst"))for(let t of R.inst.open){let e=Oe(`.ins[data-i="${t}"] canvas`);e?.clientWidth&&Rb[t](e)}}function ch(n,t,e="application/json"){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:e})),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)}function t0(n){let t=Xo(n.map(h=>({...h})),{}),e=1e9,i=-1e9,s=1e9,r=-1e9;for(let h of n){let[u]=Vi(h.type);e=Math.min(e,h.x-u/2),i=Math.max(i,h.x+u/2),s=Math.min(s,h.y-40),r=Math.max(r,h.y+40)}n.length||(e=-700,i=700,s=-400,r=400);let a=Math.max(i-e,(r-s)*1.7)*1.06,o=a/1.7,l=(e+i)/2,c=(s+r)/2;return`<svg viewBox="${l-a/2} ${c-o/2} ${a} ${o}" aria-hidden="true">${n.map(h=>{let[u,d]=Vi(h.type);return`<rect x="${-u/2}" y="${-d/2}" width="${Math.max(u*(u>100?1:.4),12)}" height="${d}" transform="translate(${h.x} ${h.y}) rotate(${h.a})"/>`}).join("")}${t.beams.filter(h=>h.r0.P>(n.some(u=>u.type==="nd"&&u.p.od>6)?1e-16:1e-7)&&h.L>1).map(h=>`<line x1="${h.r0.x.toFixed(0)}" y1="${h.r0.y.toFixed(0)}" x2="${h.x2.toFixed(0)}" y2="${h.y2.toFixed(0)}" stroke="${h.r0.bw===10&&!h.r0.depth?"#fff":`rgb(${fs(h.r0.lam).map(u=>u*255|0)})`}" stroke-width="${a/130}"/>`).join("")}</svg>`}function Us(n=!0){let t=Oe("#picker");if(!n){t.close?.();return}let e=Zn.get("-mine",[]);Oe("#plist").innerHTML=wf.map(([i,s])=>`<h3>${s}</h3>`+Hn.filter(r=>r.g===i).map(r=>`<button data-e="${r.id}" class="${r.id===R.exp?"cur":""}">${t0(r.els.map(a=>({...a,p:{...xe[a.type].def,...a.p}})))}<span><b>${hn(r.name)}</b><small>${[r.time,r.tag].filter(Boolean).map(hn).join(". ")}</small></span>${sn.done.has(r.id)?`<i class="dn" title="Done">${Ai("check")}</i>`:""}</button>`).join("")).join(""),Oe("#mine").innerHTML=e.length?`<h3>Your tables</h3>${e.map((i,s)=>`<div class="my"><button data-m="${s}">${t0(i.els)}<span><b>${hn(i.name)}</b></span></button><button class="ib" data-mx="${s}" aria-label="Delete ${hn(i.name)}">${Ai("trash")}</button></div>`).join("")}`:"",t.showModal(),t.focus()}function Yi(){let n=sn.view;if(!n)return;let t=Ei(),e=R.inst.open.length;document.body.classList.toggle("has-ins",e>0),t?n.pad={l:0,r:0,t:54,b:0}:n.pad={l:innerWidth<=1380?300:330,r:sn.right||0,t:54,b:Oe("#rack").offsetHeight+8},n.resize();let i=R.el(R.sel);!t&&i&&!sn.right&&n.project(i.x,i.y)[0]>innerWidth-340&&(sn.right=300,n.pad.r=300,n.resize())}function Fs(n){sn.sheet=sn.sheet===n?null:n,document.body.dataset.sheet=sn.sheet||"",qi("#tabs button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sh===sn.sheet)),(sn.sheet==="guide"||sn.sheet==="parts")&&Os(sn.sheet),Yi(),sn.refit?.()}function Os(n){sn.tab=n,document.body.dataset.tab=n||"",qi("#left [data-tab]").forEach(t=>t.setAttribute("aria-selected",t.dataset.tab===n)),n==="parts"&&!Oe("#shelf").childElementCount&&Oo(),n==="guide"&&Fo(),Yi()}var{$:Vt,$$:r0,ui:$i,ic:Pb}=hh;document.querySelectorAll("[data-ic]").forEach(n=>n.insertAdjacentHTML("afterbegin",Pb(n.dataset.ic)));var re;try{re=$i.view=new eh(Vt("#scene"))}catch(n){throw Vt("#fatal").hidden=!1,n}document.fonts?.ready.then(()=>{for(let n of re.labels.values())n.text=null;re.sync()});var ma=!1;function ks(n){if(!R.els.length)return re.look(0,0,1150,640,ma,n);let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of R.els){let[a,o]=Vi(r.type),l=Math.abs(Math.cos(r.a*te)),c=Math.abs(Math.sin(r.a*te)),h=(a*l+o*c)/2,u=(a*c+o*l)/2;t=Math.min(t,r.x-h),e=Math.max(e,r.x+h),i=Math.min(i,r.y-u),s=Math.max(s,r.y+u)}re.look((t+e)/2,(i+s)/2,Math.max(e-t+60,420),Math.max(s-i+90,200),ma,n)}$i.refit=()=>requestAnimationFrame(()=>{Ei()&&!R.touched&&ks(!0)});var Wd=()=>{R.refresh(),re.light(R.ev),Cb()};function Cb(){let n=R.ev.open.lost,t=Vt("#safety");if(t.hidden=!n.length,n.length){let e=n.reduce((i,s)=>i+s.P,0);Vt("span",t).textContent=`${n.length>1?n.length+" beams leave":"A beam leaves"} the table (${Re(e,"W",2)}). Stop ${n.length>1?"them":"it"} with a beam dump.`}}function ko(){document.documentElement.dataset.room=R.env.lights?"on":"off",Vt("#b-light").setAttribute("aria-pressed",R.env.lights),r0("#menu [data-env]").forEach(n=>n.setAttribute("aria-checked",!!R.env[n.dataset.env])),Vt("#menu [data-slow]").setAttribute("aria-checked",re.slow),Vt("#menu [data-names]").setAttribute("aria-checked",re.showLabels!==!1),re.lights()}R.on(n=>{(n==="load"||n==="experiment")&&(Wd(),re.sync(),ko(),rh(),pa(),Vt("#expname").textContent=(Hn.find(t=>t.id===R.exp)||{}).name,n==="experiment"&&(jt.keep.length=0,pr(),R.scan=R.fit=null,R.touched=!1,$i.right=0,jt.view="time",Object.assign(ye,{ref:null,hold:null,cur:null}),Object.assign($e,{scope:null,mark:null,scan:null}),nn.key="",Ae.hist.length=0,fa(),Os("guide"),ks(),pa())),n==="param"&&re.sync(),n==="select"&&(re.layout(),re.need=!0,rh(),Ei()&&R.sel?$i.sheet!=="part"&&Fs("part"):Ei()&&$i.sheet==="part"?Fs("part"):rn||Yi()),n==="scan"&&lh(),fh()});var s0=null,fh=()=>{clearTimeout(s0),s0=setTimeout(()=>Zn.save(),600)},Zi=Vt("#scene"),rn=null,gr=null,dh=(n,t)=>t.altKey?n:Math.round(n/12.5)*12.5;Zi.addEventListener("pointerdown",n=>{if(n.button>0||jt.run)return;document.activeElement!==document.body&&document.activeElement.blur?.();let t=re.pick(n);if(gr=[n.clientX,n.clientY],!t||n.pointerType==="touch"&&rn){rn=null;return}re.orbit.enabled=!1,Zi.setPointerCapture(n.pointerId);let e=R.el(t.handle?R.sel:t.id),i=re.onTable(n,t.handle?4:t.p.y);rn={turn:!!t.handle,id:e.id,dx:e.x-(i?.x??e.x),dy:e.y-(i?.y??e.y),h:t.handle?4:t.p.y,moved:!1,x0:e.x,y0:e.y},Vt("#tip").hidden=!0},{capture:!0});Zi.addEventListener("pointermove",n=>{if(rn){let i=Math.hypot(n.clientX-gr[0],n.clientY-gr[1]);if(!rn.moved&&i<(n.pointerType==="touch"?9:4))return;let s=R.el(rn.id),r=re.onTable(n,rn.h);if(!s||!r)return;if(rn.moved||(rn.moved=!0,R.mark(),!rn.turn&&!Ei()&&R.select(s.id)),rn.turn){let a=Math.atan2(r.y-s.y,r.x-s.x)/te;a=n.altKey?Math.round(a*10)/10:Math.round(a/2.5)*2.5;for(let o=-360;o<=360;o+=45)Math.abs(a-o)<3.2&&!n.altKey&&(a=o);a=+((a+720)%360).toFixed(1),a!==s.a&&R.set(s.id,"a",a),Lb(n,`${+a.toFixed(1)}\xB0`)}else{let a=Kt(dh(r.x+rn.dx,n),-Ue.w/2+12,Ue.w/2-12),o=Kt(dh(r.y+rn.dy,n),-Ue.h/2+12,Ue.h/2-12);(a!==s.x||o!==s.y)&&(s.x=a,R.set(s.id,"y",o))}return}if(n.pointerType==="touch"||n.buttons)return;let t=re.pick(n);re.hover(t&&!t.handle?t.id:null),Zi.style.cursor=t?t.handle?"grab":"pointer":"";let e=!t&&R.ev?re.beamAt(n):null;oh(n,e),e&&(Zi.style.cursor="crosshair")});var Ib=n=>{if(rn)!rn.moved&&!rn.turn&&R.select(rn.id),rn=null,re.orbit.enabled=!0,Vt("#bub").hidden=!0,Yi();else if(gr&&Math.hypot(n.clientX-gr[0],n.clientY-gr[1])<6){let t=re.beamAt(n,n.pointerType==="touch"?18:9);n.pointerType==="touch"&&oh(n,t),t||R.select(null)}gr=null};Zi.addEventListener("pointerup",Ib);Zi.addEventListener("pointercancel",()=>{rn=null,re.orbit.enabled=!0,Vt("#bub").hidden=!0});Zi.addEventListener("pointerleave",n=>{!rn&&n.pointerType==="mouse"&&(Vt("#tip").hidden=!0,re.hover(null))});re.orbit.addEventListener("start",()=>{Vt("#tip").hidden=!0,re.anim=null,R.touched=!0});Zi.addEventListener("contextmenu",n=>n.preventDefault());var Lb=(n,t)=>{let e=Vt("#bub");e.hidden=!1,e.textContent=t,e.style.left=n.clientX+16+"px",e.style.top=n.clientY-34+"px"},Db=()=>{let[n,t]=[re.orbit.target.x,re.orbit.target.z].map(e=>Math.round(e/25)*25);for(let e=0;e<14;e++)for(let[i,s]of[[0,1],[1,1],[-1,1],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]]){let r=Kt(n+i*e*50,-650,650),a=Kt(t+s*e*50,-375,375);if(!R.els.some(o=>Math.hypot(o.x-r,o.y-a)<62))return[r,a]}return[n,t]},Fn=null;Vt("#shelf").addEventListener("pointerdown",n=>{let t=n.target.closest(".part");!t||n.pointerType==="touch"||(n.preventDefault(),Fn={t:t.dataset.t,x:n.clientX,y:n.clientY,img:null})});addEventListener("pointermove",n=>{Fn&&(!Fn.img&&Math.hypot(n.clientX-Fn.x,n.clientY-Fn.y)>6&&(Fn.img=document.createElement("img"),Fn.img.className="ghost",Fn.img.src=$i.thumbs[Fn.t]||"",document.body.append(Fn.img)),Fn.img&&(Fn.img.style.left=n.clientX+"px",Fn.img.style.top=n.clientY+"px"))});addEventListener("pointerup",n=>{if(!Fn)return;let t=Fn;if(Fn=null,!t.img||(t.img.remove(),t.used=!0,a0=performance.now(),document.elementFromPoint(n.clientX,n.clientY)!==Zi))return;let e=re.onTable(n,30);e&&Math.abs(e.x)<Ue.w/2&&Math.abs(e.y)<Ue.h/2&&R.add(t.t,dh(e.x,n),dh(e.y,n))});var a0=0;Vt("#shelf").addEventListener("click",n=>{let t=n.target.closest(".part");if(!t||performance.now()-a0<80)return;let[e,i]=Db();R.add(t.dataset.t,e,i),Ei()&&($i.sheet=null,Fs("part"))});Vt("#find").addEventListener("input",n=>{sh.q=n.target.value,Oo()});Vt("#left").addEventListener("click",n=>{let t=n.target.closest("[data-tab],[data-go]");t&&Os(t.dataset.tab||t.dataset.go);let e=n.target.closest("[data-next]");e&&R.load(e.dataset.next),n.target.closest("[data-again]")&&(R.load(R.exp),He("The table is as at the start. Undo brings yours back."))});Vt("#guide").addEventListener("submit",n=>{n.preventDefault(),Bd(n.target)});Vt("#insp").addEventListener("click",n=>{let t=i=>n.target.closest(i),e=R.el(R.sel);e&&(t("[data-x]")&&R.select(null),t("[data-r]")&&(R.mark(),R.set(e.id,"a",(e.a+45)%360)),t("[data-dup]")&&R.copy(e.id),t("[data-del]")&&o0(),t("[data-off]")&&(R.mark(),e.off=!e.off,R.emit("load")))});Vt("#insp").addEventListener("change",n=>{n.target.matches("[data-aim]")&&n.target.value&&(R.aim(R.sel,n.target.value)||He("No beam arrives on this part yet."),n.target.value="")});var o0=()=>{let n=R.el(R.sel)?.label;n&&(R.remove(R.sel),He(`${n} removed. Undo brings it back.`),Ei()&&$i.sheet==="part"&&Fs("part"))};Vt("#dockbar").addEventListener("click",n=>{let t=n.target.closest("[data-i]");if(!t)return;let e=R.inst.open,i=t.dataset.i;R.inst.open=e.includes(i)?e.filter(s=>s!==i):[...e,i],e.includes(i)||Nb(i),pa(),fh()});function Nb(n){let t=R.inst[n],e=(...i)=>R.els.find(s=>i.includes(s.type)||i.includes("pd")&&yn(s)||i.includes("spec")&&gs(s))?.id||"";n==="sa"&&!R.el(t.a)&&(t.a=e("pd")),n==="scope"&&!R.el(t.a)&&(t.a=e("pd")),n==="lock"&&(R.el(t.a)||(t.a=e("pd")),R.el(t.ref)||(t.ref=e("chopper"))),n==="cam"&&!R.el(t.d)&&(t.d=e("cam")),n==="spec"&&!R.el(t.d)&&(t.d=e("spec")),n==="meter"&&!R.el(t.d)&&(t.d=e("meter","pd")),n==="scan"&&!R.ev.det[t.d]&&(t.d=e("pd","meter","cam"))}var l0=()=>{ma=!ma,Vt("#b-view").setAttribute("aria-pressed",ma),re.orbit.enableRotate=!ma,ks()},c0=()=>{R.env.lights=!R.env.lights,ko(),R.dirty=!0,fh()};Vt("#b-undo").onclick=()=>{R.back()||He("Nothing to undo.")};Vt("#b-redo").onclick=()=>{R.forward()||He("Nothing to redo.")};Vt("#b-view").onclick=l0;Vt("#b-light").onclick=c0;Vt("#b-exp").onclick=()=>Us();Vt("#b-menu").onclick=n=>{let t=Vt("#menu");t.hidden=!t.hidden,Vt("#b-menu").setAttribute("aria-expanded",!t.hidden)};addEventListener("pointerdown",n=>{n.target.closest("#menu,#b-menu")||(Vt("#menu").hidden=!0,Vt("#b-menu").setAttribute("aria-expanded",!1))},!0);Vt("#menu").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.dataset.env){R.env[t.dataset.env]=!R.env[t.dataset.env],ko(),R.dirty=!0,fh();return}if("slow"in t.dataset){re.slow=!re.slow,re.bm.uniforms.slow.value=re.slow?1:0,ko(),Wd();return}if("names"in t.dataset){re.showLabels=re.showLabels===!1,re.sync(),ko();return}Vt("#menu").hidden=!0;let e=t.dataset.a;if(e==="frame"&&ks(),e==="bump"){R.mark();let i=0;for(let s of R.els)"fine"in s.p&&(s.p.fine=+Kt(s.p.fine+(Math.random()-.5)*6,-20,20).toFixed(2),s.p.tip=+Kt(s.p.tip+(Math.random()-.5)*6,-20,20).toFixed(2),i++);R.flags.bump=1,R.dirty=!0,R.emit("param"),He(i?"Somebody bumped into the table. Bring the mirrors back with their knobs.":"No mirrors on the table to misalign.")}if(e==="save"){let i=Vt("#ask");Vt("#askn").value=R.exp==="empty"?"My table":"My "+Vt("#expname").textContent.toLowerCase(),i.showModal(),Vt("#askn").select()}if(e==="export"&&ch("laser-lab-table.json",JSON.stringify(R.snap(),null,1)),e==="import"&&Vt("#file").click(),e==="link"){let i=location.href.split("#")[0]+"#t="+Zn.pack(R.snap());(navigator.clipboard?.writeText(i)||Promise.reject()).then(()=>He("Link copied."),()=>prompt("Copy this link",i))}e==="pic"&&(re.r.render(re.s,re.cam),Vt("#scene").toBlob(i=>{let s=document.createElement("a");s.href=URL.createObjectURL(i),s.download="laser-lab.png",s.click()})),e==="keys"&&Vt("#keys").showModal()});Vt("#ask form").onsubmit=()=>{let n=Zn.get("-mine",[]);n.unshift({name:Vt("#askn").value.trim()||"My table",...R.snap(),exp:"empty"}),Zn.set("-mine",n.slice(0,40)),He("Saved. You find it in the list of experiments.")};Vt("#file").onchange=async n=>{try{let t=JSON.parse(await n.target.files[0].text());if(!Fh(t))throw 0;R.mark(),R.done=new Set,R.restore(t),fa(),ks()}catch{He("This file is not a table of the laser lab.")}n.target.value=""};Vt("#picker").addEventListener("click",n=>{if(n.target===Vt("#picker")||n.target.closest("[data-shut]"))return Us(!1);let t=n.target.closest("[data-e]"),e=n.target.closest("[data-m]"),i=n.target.closest("[data-mx]"),s=Zn.get("-mine",[]);t&&(Us(!1),R.load(t.dataset.e)),e&&(Us(!1),R.mark(),R.done=new Set,R.restore(s[+e.dataset.m]),R.preset=[],fa(),ks()),i&&(s.splice(+i.dataset.mx,1),Zn.set("-mine",s),Vt("#picker").close(),Us())});r0("dialog [data-shut]").forEach(n=>n.addEventListener("click",()=>n.closest("dialog").close()));Vt("#tabs").addEventListener("click",n=>{let t=n.target.closest("[data-sh]");t&&Fs(t.dataset.sh)});addEventListener("keydown",n=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(n.target.tagName)||document.querySelector("dialog[open]"))return;let t=n.metaKey||n.ctrlKey,e=R.el(R.sel),i=n.key.toLowerCase();if(t&&i==="z"){n.preventDefault(),n.shiftKey?R.forward():R.back();return}if(t&&i==="d"&&e){n.preventDefault(),R.copy(e.id);return}if(t)return;let s={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[i];if(s&&e){n.preventDefault(),n.repeat||R.mark();let r=n.altKey?.1:n.shiftKey?1:12.5;e.x=Kt(+(e.x+s[0]*r).toFixed(3),-740,740),R.set(e.id,"y",Kt(+(e.y+s[1]*r).toFixed(3),-440,440));return}i==="r"&&e&&(R.mark(),R.set(e.id,"a",(e.a+(n.shiftKey?315:45))%360)),(i==="delete"||i==="backspace")&&e&&(n.preventDefault(),o0()),i==="escape"&&R.select(null),i==="t"&&l0(),i==="l"&&c0(),i==="f"&&ks(),i==="e"&&Us(),i==="p"&&Os("parts"),i==="g"&&Os("guide"),i==="?"&&Vt("#keys").showModal()});addEventListener("resize",()=>{Yi()});new ResizeObserver(()=>Yi()).observe(Vt("#scene"));var Hd=performance.now(),uh=0,Vd=0;function h0(n){if(requestAnimationFrame(h0),document.hidden){Hd=n;return}let t=Math.min(.25,(n-Hd)/1e3);Hd=n,jt.run&&Id(t),R.env.vib&&(R.dirty=!0),R.dirty&&(Wd(),jt.run&&re.sync()),re.frame(t),uh+=t,Vd+=t,uh>.066&&(Gd(uh),uh=0),Vd>.25&&(Vd=0,ah(),zd())}(()=>{Os("guide");let n=null,t=location.hash.match(/#t=(.+)/);if(t){try{n=Zn.unpack(t[1])}catch{}history.replaceState(null,"",location.pathname+location.search)}let e=location.hash.match(/#e=(\w+)/);n=n||!e&&Zn.get("-table",null),n&&Fh(n)&&(n.els.length||n.exp==="empty")?(R.t0=performance.now(),R.done=new Set(n.done||[]),R.preset=n.preset||[],R.restore(n),fa(),Fo()):R.load(e?e[1]:"first"),Yi(),ks(!0),requestAnimationFrame(h0),setTimeout(()=>{$i.thumbs=qm(Object.keys(xe)),Oo()},250),Ei()&&Fs("guide")})();Object.assign(window,{LAB:{lab:R,view:re,ui:$i,I:ih,U:hh,TABLE:Ue}});})();
