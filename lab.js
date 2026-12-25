(()=>{var Kg=Object.defineProperty;var Il=(n,t)=>{for(var e in t)Kg(n,e,{get:t[e],enumerable:!0})};var tn=.000299792458,ee=Math.PI/180,Vt=(n,t,e)=>Math.min(e,Math.max(t,n));function Ll(n){let t=n<0?-1:1;if(n=Math.abs(n),n>6)return t;let e=1/(1+.3275911*n);return t*(1-((((1.061405429*e-1.453152027)*e+1.421413741)*e-.284496736)*e+.254829592)*e*Math.exp(-n*n))}var vt={add:(n,t)=>[n[0]+t[0],n[1]+t[1]],sub:(n,t)=>[n[0]-t[0],n[1]-t[1]],mul:(n,t)=>[n[0]*t[0]-n[1]*t[1],n[0]*t[1]+n[1]*t[0]],div:(n,t)=>{let e=t[0]*t[0]+t[1]*t[1];return[(n[0]*t[0]+n[1]*t[1])/e,(n[1]*t[0]-n[0]*t[1])/e]},conj:n=>[n[0],-n[1]],sc:(n,t)=>[n[0]*t,n[1]*t],abs:n=>Math.hypot(n[0],n[1]),exp:n=>{let t=Math.exp(n[0]);return[t*Math.cos(n[1]),t*Math.sin(n[1])]},sqrt:n=>{let t=Math.hypot(n[0],n[1]),e=Math.sqrt(Math.max(0,(t+n[0])/2)),i=Math.sqrt(Math.max(0,(t-n[0])/2));return[e,n[1]<0?-i:i]}},pp={"Fused silica":[.6961663,.4079426,.8974794,.0684043**2,.1162414**2,9.896161**2],BK7:[1.03961212,.231792344,1.01046945,.00600069867,.0200179144,103.560653],SF11:[1.73759695,.313747346,1.89878101,.013188707,.0623068142,155.23629],SF10:[1.62153902,.256287842,1.64447552,.0122241457,.0595736775,147.468793],CaF2:[.5675888,.4710914,3.8484723,.050263605**2,.1003909**2,34.64904**2],Sapphire:[1.4313493,.65054713,5.3414021,.0726631**2,.1193242**2,18.028251**2]},yu=Object.keys(pp);function di(n,t){let e=pp[n],i=Vt(t/1e3,.33,2.4)**2;return Math.sqrt(1+e[0]*i/(i-e[3])+e[1]*i/(i-e[4])+e[2]*i/(i-e[5]))}function mp(n,t){return di(n,t)-t*(di(n,t+1)-di(n,t-1))/2}function _u(n,t){let i=(di(n,t+4)-2*di(n,t)+di(n,t-4))/16;return(t*1e-6)**3/(2*Math.PI*tn*tn)*i*1e12}var dn=n=>n*1e-6,pe=n=>Math.sqrt(dn(n.lam)*(n.z*n.z+n.zR*n.zR)/(Math.PI*n.zR)),Ja=n=>Math.sqrt(dn(n.lam)*n.zR/Math.PI),$r=n=>Math.abs(n.z)<1e-9?1/0:(n.z*n.z+n.zR*n.zR)/n.z;function gp(n,t){let e=n.z*n.z+n.zR*n.zR,i=n.z/e-1/t,s=n.zR/e,r=i*i+s*s;n.z=i/r,n.zR=s/r}function Ka(n,t){n.gouy+=Math.atan((n.z+t)/n.zR)-Math.atan(n.z/n.zR),n.x+=n.dx*t,n.y+=n.dy*t,n.v+=n.vs*t,n.z+=t;let e=t*(1+n.vs*n.vs/2);n.opl+=e,n.gl+=e}var Gi=n=>n.tau?n.tau*Math.sqrt(1+(4*Math.LN2*n.gdd/(n.tau*n.tau))**2):0;function Yr(n,t,e,i,s,r){let a=2*Math.PI/dn(n.lam),o=n.z*n.z+n.zR*n.zR,l=i.z*i.z+i.zR*i.zR,c=[n.z/o,n.zR/o],h=[i.z/l,i.zR/l],u=[-a*c[1]/2,a*c[0]/2],d=[-a*h[1]/2,-a*h[0]/2],f=s-t,p=vt.add(u,d),y=vt.add([0,a*(e-r)],vt.sc(d,-2*f)),m=vt.add(vt.sc(d,f*f),[0,a*r*f]),g=pe(n),_=pe(i),S=Math.sqrt(2/(Math.PI*g*_)),v=vt.sqrt(vt.div([Math.PI,0],vt.sc(p,-1))),b=vt.exp(vt.sub(m,vt.div(vt.mul(y,y),vt.sc(p,4))));return vt.sc(vt.mul(v,b),S)}var fr=n=>2*Math.PI/dn(n.lam)*n.opl-n.gouy;function vu(n,t){if(n.coh!==t.coh||Math.abs(n.lam-t.lam)>1e-6)return[0,0];let e=n.gl-t.gl;if(!n.tau)return[Math.exp(-((e/n.lc)**2)),0];let i=e/tn,s=[n.tau*n.tau/(4*Math.LN2),-(n.gdd-t.gdd)/2],r=n.tau*n.tau/(4*Math.LN2);return vt.mul(vt.sqrt(vt.div([r,0],s)),vt.exp(vt.div([-i*i/4,0],s)))}var bu=(n,t)=>[n[0]*t[0]+n[1]*t[1]+n[2]*t[2]+n[3]*t[3],n[1]*t[0]-n[0]*t[1]+n[3]*t[2]-n[2]*t[3]],Mu=(n,t)=>{let e=[n[0],n[1]],i=[n[2],n[3]],s=vt.add(vt.mul(t[0][0],e),vt.mul(t[0][1],i)),r=vt.add(vt.mul(t[1][0],e),vt.mul(t[1][1],i));return[s[0],s[1],r[0],r[1]]},Su=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[e*n[0]-i*n[2],e*n[1]-i*n[3],i*n[0]+e*n[2],i*n[1]+e*n[3]]},ja=(n,t,e)=>{let i=Math.cos(t),s=Math.sin(t),r=[Math.cos(e/2),-Math.sin(e/2)],a=vt.conj(r);return Mu(n,[[vt.add(vt.sc(r,i*i),vt.sc(a,s*s)),vt.sc(vt.sub(r,a),i*s)],[vt.sc(vt.sub(r,a),i*s),vt.add(vt.sc(r,s*s),vt.sc(a,i*i))]])},wu=n=>Math.hypot(n[0],n[1],n[2],n[3]),Tu=(n,t)=>{let e=Math.cos(t),i=Math.sin(t);return[n[0]*e-n[1]*i,n[0]*i+n[1]*e,n[2]*e-n[3]*i,n[2]*i+n[3]*e]};function os(n,t,e,i){let s=n*.886,r=Math.SQRT2/i;return .25*(Ll(r*(s-t))+Ll(r*(s+t)))*(Ll(r*(s-e))+Ll(r*(s+e)))}function Is(n){if(n>2e4)return[.28,.85,.8];if(n>760)return n>1e3?[.62,.1,.22]:[.92,.1,.1];if(n<385)return[.52,.28,1];let t=0,e=0,i=0;return n<440?(t=(440-n)/60*.75,i=1,e=.05):n<490?(e=(n-440)/50,i=1):n<510?(e=1,i=(510-n)/20):n<580?(t=(n-510)/70,e=1):n<632?(t=1,e=((632-n)/52)**1.2*.95):t=1,t===1&&e<.06&&(e=.05,i=.03),[t,e,i]}var Au=n=>n>760||n<385;function Dl(n,t,e){let i=n.length;for(let s=1,r=0;s<i;s++){let a=i>>1;for(;r&a;a>>=1)r^=a;r^=a,s<r&&([n[s],n[r]]=[n[r],n[s]],[t[s],t[r]]=[t[r],t[s]])}for(let s=2;s<=i;s<<=1){let r=(e?1:-1)*2*Math.PI/s,a=s>>1;for(let o=0;o<a;o++){let l=Math.cos(r*o),c=Math.sin(r*o);for(let h=o;h<i;h+=s){let u=h+a,d=n[u]*l-t[u]*c,f=n[u]*c+t[u]*l;n[u]=n[h]-d,t[u]=t[h]-f,n[h]+=d,t[h]+=f}}}if(e)for(let s=0;s<i;s++)n[s]/=i,t[s]/=i}var ls=4096,Eu=.05,jg=1/(ls*Eu),Qa={Silicon:{n:3.418,a:0},"Doped silicon":{n:3.418,a:0,drude:1},Quartz:{n:2.11,a:.1},Teflon:{n:1.43,a:.4},Paper:{n:1.45,a:6},"Metal film":{n:1,a:0,sheet:1},"Gallium arsenide":{n:3.6,a:.5},"Plain plastic":{n:1.5,a:.6,soft:1},Lactose:{n:1.6,a:2,lines:[[.53,.022,1],[1.19,.04,.45],[1.37,.045,1.1]]},Glucose:{n:1.6,a:2,lines:[[1.43,.05,1.2],[2.08,.09,1.2]]},"Mystery powder":{n:1.6,a:2,lines:[[.53,.022,1],[1.19,.04,.45],[1.37,.045,1.1]]},"Mystery plate":{n:2.42,a:.05}},Qg=[[.557,1],[.752,.75],[.988,.55],[1.097,.9],[1.113,.8],[1.163,.9],[1.208,.45],[1.229,.4],[1.411,.8],[1.602,.6],[1.661,.8],[1.67,.9],[1.717,.8],[1.762,.7],[1.797,.5],[1.868,.6],[1.92,.6],[2.164,.8],[2.197,.6],[2.264,.6],[2.344,.4],[2.392,.4],[2.463,.6],[2.64,.8],[2.774,.8]];function tx(n,t){let e=Qa[n];if(!e.drude)return[e.n,e.a*.01*t*.3/(4*Math.PI)*4.77];let i=2*Math.PI*Math.max(t,.02),s=2*Math.PI*1.6,r=2*Math.PI*1.1,a=vt.sub([e.n*e.n,0],vt.div([s*s*1,0],[i*i,r*i]));return vt.sqrt(a)}var ex=(n,t,e)=>{if(Qa[n].sheet)return[.12,0];let i=Qa[n];if(i.lines||i.soft){let d=2*Math.PI*e/(tn*1e3),f=i.a*e*e*t*.02,p=(i.n-1)*d*t;for(let[y,m,g]of i.lines||[]){let _=(e-y)/m,S=g*t*.45/(1+_*_);f+=S,p-=S*_}return vt.exp([-f-.06,p])}let s=tx(n,e),r=2*Math.PI*e/(tn*1e3),a=[1,0],o=vt.div(vt.sc(s,4),vt.mul(vt.add(s,a),vt.add(s,a))),l=vt.div(vt.sub(s,a),vt.add(s,a)),c=d=>[-d[1],d[0]],h=vt.exp(c(vt.sc(vt.sub(s,a),r*t))),u=vt.mul(vt.mul(l,l),vt.exp(c(vt.sc(s,2*r*t))));return vt.div(vt.mul(o,h),vt.sub(a,u))},nx=(n,t)=>{let e=0,i=0;for(let[s,r]of Qg){let o=(t-s)/.0045,l=r*n*.0035/(1+o*o);e+=l,i+=l*o}return vt.exp([-e,-i])},Zr=new Map;function ix(n){let t=n.map(a=>a.join(":")).join("|");if(Zr.has(t))return Zr.get(t);let e=new Float64Array(ls),i=new Float64Array(ls),s=20;for(let a=0;a<ls;a++){let o=a*Eu-s,l=.2;e[a]=(1-(o/l)**2*.95)*Math.exp(-(o*o)/(2*l*l))-.16*Math.exp(-(((o-.75)/.42)**2))}Dl(e,i,!1);for(let a=0;a<=ls/2;a++){let o=a*jg,l=[1,0],c=Math.exp(-((o/2.6)**4))*(1-Math.exp(-((o/.22)**2)));for(let u of n)l=vt.mul(l,u[0]==="slab"?ex(u[1],u[2],o):u[0]==="air"?nx(u[1],o):[1,0]);l=vt.conj(vt.sc(l,c));let h=vt.mul([e[a],i[a]],l);e[a]=h[0],i[a]=h[1],a&&a<ls/2&&(e[ls-a]=h[0],i[ls-a]=-h[1])}Dl(e,i,!0);let r={E:e,t0:s};return Zr.size>60&&Zr.delete(Zr.keys().next().value),Zr.set(t,r),r}function xp(n,t){let e=ix(n),i=(t+e.t0)/Eu,s=Math.floor(i);return s<0||s>=ls-1?0:e.E[s]+(e.E[s+1]-e.E[s])*(i-s)}function yp(n,t){let i=new Float64Array(4096),s=new Float64Array(4096),r=Math.abs(n[1]-n[0]),a=t.reduce((h,u)=>h+u,0)/t.length;t.forEach((h,u)=>{let d=Math.min(u,t.length-1-u)/(t.length*.04);i[u]=(h-a)*Math.min(1,d)}),Dl(i,s,!1);let o=[],l=[],c=[];for(let h=0;h<4096/2;h++)o.push(h/(4096*r)),l.push(Math.hypot(i[h],s[h])),c.push(Math.atan2(s[h],i[h]));return{f:o,A:l,ph:c}}var Ru=Math.PI/180,Ls=75,Xn=95,Mi=5,mr=n=>30+n*26,bi=[120,110],pr=n=>[Math.cos(n*Ru),Math.sin(n*Ru)],Jr=(n,t,e)=>{let[i,s]=pr(n.a);return[n.x+t*i-e*s,n.y+t*s+e*i]},_p=(n,t,e)=>{let[i,s]=pr(n.a),r=t-n.x,a=e-n.y;return[r*i+a*s,-r*s+a*i]},Nl=(n,t)=>[n[1]*t[2]-n[2]*t[1],n[2]*t[0]-n[0]*t[2],n[0]*t[1]-n[1]*t[0]],kl=n=>-n.p.L/2+n.p.pos,sx=n=>!["slide","robot","rack","siwafer","hene","green","amp","qsw","fs","white","spechr"].includes(n.type);function gr(n){let[t,e]=pr(n.h),[i,s]=pr(n.e),[r,a]=pr(n.r),o=[i*t,s,i*e],l=[-s*t,i,-s*e],c=Nl(o,l);return{d:o,n:[0,1,2].map(h=>l[h]*r+c[h]*a)}}function Si(n){let[t,e]=Jr(n,n.pose.x,n.pose.z);return{x:t,y:n.pose.y,z:e,h:n.pose.h+n.a,e:n.pose.e,r:n.pose.r}}var Ul=(n,t)=>{let[e,i]=_p(n,t.x,t.z);return{x:e,y:t.y,z:i,h:t.h-n.a,e:t.e,r:t.r}};function xr(n){let t=null,e=i=>(t||=new Map(n.map(s=>[s.id,s]))).get(i);for(let i of n)if(i.on){let s=e(i.on.id);if(!s||s.type!=="slide"){delete i.on;continue}[i.x,i.y]=Jr(s,kl(s)+i.on.x,i.on.y),i.a=s.a+i.on.a}for(let i of n){if(i.type!=="siwafer")continue;let s=i.at,r=s&&e(s.id);if(s&&!r&&(delete i.at,s=null),s?.k==="rack"){let[a,o]=pr(r.a);i.x=r.x,i.y=r.y,i.a=r.a,i.w3={p:[r.x,mr(s.slot),r.y],X:[0,1,0],Y:[a,0,o]}}else if(s?.k==="robot"){let a=Si(r),{d:o,n:l}=gr(a);i.x=a.x,i.y=a.z,i.w3={p:[a.x,a.y,a.z],X:l,Y:o.map(c=>-c)},Math.hypot(l[0],l[2])>.05&&(i.a=Math.atan2(l[2],l[0])/Ru)}else{s&&([i.x,i.y]=Jr(r,0,r.p.u),i.a=r.a);let[a,o]=pr(i.a);i.w3={p:[i.x,Xn,i.y],X:[a,0,o],Y:[0,1,0]}}}}function yr(n,t){if(!sx(t))return null;for(let e of n){if(e.type!=="slide"||e===t)continue;let[i,s]=_p(e,t.x,t.y),r=i-kl(e);if(Math.abs(r)<=bi[0]/2&&Math.abs(s)<=bi[1]/2)return t.on={id:e.id,x:r,y:s,a:t.a-e.a},e}return delete t.on,null}var Mn=(n,t,e)=>n.find(i=>i.type==="siwafer"&&i.at?.id===t&&(e==null||i.at.slot===e)),Kr=(n,t)=>{for(let e=0;e<Mi;e++)if(!Mn(n,t.id,e))return e;return-1},vp=(n,t)=>{for(let e=0;e<Mi;e++)if(Mn(n,t.id,e))return e;return-1};function bp(n,t,e=95){let i=null;for(let s of n){if(s.type!=="rack"&&s.type!=="holder")continue;let r=Math.hypot(s.x-t.x,s.y-t.y);if(r>e||i&&r>i.d)continue;let a=s.type==="rack"?Kr(n,s):Mn(n,s.id)?-1:0;a>=0&&(i={o:s,s:a,d:r})}return i?t.at={k:i.o.type,id:i.o.id,slot:i.s}:delete t.at,i?.o||null}var ne=n=>n.kind==="thz",Zt=n=>({...n,J:n.J.slice(),thz:n.thz?n.thz.slice():null}),En=(n,t)=>(n.P*=t,t<.01&&(n.cut*=t),n);function qn(n,t,e=1){let i=(t.a+(t.p.fine||0)*.0572958)*ee,s=Math.cos(i),r=Math.sin(i),a=Zt(n),o=a.dx*s+a.dy*r;return a.dx-=2*o*s,a.dy-=2*o*r,a.vs+=2*(t.p.tip||0)*.001*Math.abs(o),a.J[0]*=-1,a.J[1]*=-1,a.P*=e,a}function to(n,t,e){let i=-n.dy,s=n.dx;n.dx-=i*t/e,n.dy-=s*t/e;let r=Math.hypot(n.dx,n.dy);n.dx/=r,n.dy/=r;let a=-(t*t+n.v*n.v)/(2*e);n.opl+=a,n.gl+=a,n.vs-=n.v/e,n.mask&&(n.mask={...n.mask,D:n.mask.D-n.mask.B/e}),gp(n,e)}var Pu=(n,t)=>t.s*(t.ux*-n.dy+t.uy*n.dx);var Et=(n,t,e,i,s,r,a)=>({k:n,label:t,unit:e,min:i,max:s,step:r,...a}),Ds=[Et("fine","Left-right knob","mrad",-20,20,.02,{fine:1}),Et("tip","Up-down knob","mrad",-20,20,.02,{fine:1})],Ns=(n,t)=>{let e=n.a*ee;return{x:n.x+Math.cos(e)*t.out,y:n.y+Math.sin(e)*t.out,dx:Math.cos(e),dy:Math.sin(e),v:0,vs:0,z:0,zR:Math.PI*t.w0*t.w0/dn(t.lam),lam:t.lam,P:t.P,J:[Math.cos((n.p.pol||0)*ee),0,Math.sin((n.p.pol||0)*ee),0],opl:0,gl:0,gouy:0,tau:t.tau||0,gdd:t.gdd||0,coh:n.id+":"+(t.tag||0),lc:t.lc||1e9,bw:t.bw||0,rep:t.rep||8e7,modes:t.modes||null,mask:null,cut:t.P*1e-12,kind:"opt",thz:null,depth:0}},eo=(n,t,e)=>{let i=di(t,n.lam),s=mp(t,n.lam);n.opl+=(i-1)*e,n.gl+=(s-1)*e,n.z-=e*(1-1/i),n.gdd+=_u(t,n.lam)*e},Sn=(n,t,e,i)=>[{x:(n+t)/2,y:e,a:90,h:(t-n)/2,tag:"body"},{x:(n+t)/2,y:i,a:90,h:(t-n)/2,tag:"body"},{x:n,y:(e+i)/2,a:0,h:(i-e)/2,tag:"body"},{x:t,y:(e+i)/2,a:0,h:(i-e)/2,tag:"body"}],me=(n,t=0)=>()=>[{x:t,y:0,a:0,h:n,tag:"face"}],on=12.7,Hi=25.4;function rx(n){let t=[];for(let e of n){let i=t.find(s=>{let r=s[0],a=Math.max(pe(r.r),pe(e.r));return r.r.coh===e.r.coh&&Math.abs(r.r.lam-e.r.lam)<1e-6&&Math.hypot(r.r.dx-e.r.dx,r.r.dy-e.r.dy)<.003&&Math.abs(r.h.s-e.h.s)<a});i?i.push(e):t.push([e])}return t}function ax(n,t){let e=n[0].r.gl/tn,i=n.map(({r:u})=>{let d=Tu(u.J,fr(u)),f=t(d),p=Gi(u),y=u.tau*u.tau,m=4*Math.LN2*u.gdd/y;return{t:u.gl/tn-e,a:vt.sc(f,Math.sqrt(u.P/(p*1.064467))),k:[-2*Math.LN2/(p*p),2*Math.LN2*m/(p*p)],w:p}}),s=Math.min(...i.map(u=>u.t-1.6*u.w)),r=Math.max(...i.map(u=>u.t+1.6*u.w)),a=Math.min(...i.map(u=>u.w)),o=Vt(Math.ceil((r-s)/a*14),48,700),l=(r-s)/o,c=0,h=0;for(let u=0;u<=o;u++){let d=s+u*l,f=0,p=0;for(let m of i){let g=(d-m.t)**2;if(g*-m.k[0]>30)continue;let _=Math.exp(m.k[0]*g),S=Math.cos(m.k[1]*g),v=Math.sin(m.k[1]*g);f+=_*(m.a[0]*S-m.a[1]*v),p+=_*(m.a[0]*v+m.a[1]*S)}let y=f*f+p*p;c+=y*l,h+=y*y*l}return[c,h]}var Mp=12,Iu={Silicon:{amp:5e-4,f:n=>.3*Math.exp(-n/.35)+.7*Math.exp(-n/1200),note:"The electrons cool in less than a picosecond and then stay: in pure silicon they live for a very long time."},GaAs:{amp:.0022,f:n=>.55*Math.exp(-n/1.6)+.45*Math.exp(-n/90),note:"Electrons are lifted to the conduction band: they cool in a few ps and recombine much later."},Gold:{amp:6e-4,f:n=>(1-Math.exp(-n/.18))*(.85*Math.exp(-n/1.1)+.15),note:"Hot electrons give their energy to the lattice in about 1 ps."},Graphene:{amp:.0011,f:n=>.75*Math.exp(-n/.15)+.25*Math.exp(-n/1.9),note:"Everything is over in two picoseconds: electrons first, then hot phonons."},Perovskite:{amp:.003,f:n=>.25*Math.exp(-n/.7)+.75*Math.exp(-n/2500),note:"After a short cooling the carriers live for nanoseconds: good for a solar cell."},Nickel:{amp:8e-4,f:n=>(1-Math.exp(-n/.12))*(.55*Math.exp(-n/.9)+.45*Math.exp(-n/120)),note:"The magnetisation breaks down in 200 fs and comes back in a picosecond."},"Tungsten with echo":{amp:7e-4,f:n=>.6*Math.exp(-n/.8)+.3*Math.exp(-n/40)-.13*Math.exp(-(((n-5.8)/.55)**2))-.055*Math.exp(-(((n-11.6)/.6)**2)),note:"The pulse starts a sound wave. It bounces on the other side of the film and comes back: the time gives the thickness."},"Mystery film":{amp:.0017,f:n=>.45*Math.exp(-n/3.1)+.12-.3*Math.cos(2*Math.PI*1.55*n)*Math.exp(-n/3.4),note:"Nobody wrote the name on the box."},Bismuth:{amp:.0014,f:n=>.35*Math.exp(-n/6)+.12-.42*Math.cos(2*Math.PI*2.93*n)*Math.exp(-n/2.6),note:"The pulse makes all the atoms swing together: a coherent phonon at 2.93 THz."}},jr={"Bare silicon":["Silicon",.33,5857644],Gold:["Gold",.95,15315532],Bismuth:["Bismuth",.55,13213876],GaAs:["GaAs",.33,6975331],Nickel:["Nickel",.66,12170404],Tungsten:["Tungsten with echo",.5,10134445],Perovskite:["Perovskite",.2,4861730],"Unknown A":["Bismuth",.5,8160400],"Unknown B":["GaAs",.4,8160400],"Unknown C":["Tungsten with echo",.45,8160400]};function ox(n,t,e){let i=Iu[n].f,s=e/2.3548,r=24,a=0,o=0;for(let l=-r;l<=r;l++){let c=l/r*3.2,h=Math.exp(-c*c/2),u=t+c*s;o+=h,u>0&&(a+=h*i(u))}return a/o}var Cu={Permalloy:{Hc:2,Hs:1.6,th:.045},CoFeB:{Hc:6,Hs:2.4,th:.03},"Co/Pt":{Hc:28,Hs:3,th:.09},Nickel:{Hc:11,Hs:6,th:.018},Garnet:{Hc:.5,Hs:9,th:.12}};function Sp(n){let t=Cu[n.p.film],e=n.p.H,i=Math.tanh((e-t.Hc)/t.Hs),s=Math.tanh((e+t.Hc)/t.Hs);n.M=Math.max(i,Math.min(s,n.M??0))}var no=[{k:"G",label:"Voltage amplifier",opts:[1,10,100,1e3],fmt:n=>"\xD7 "+n},{k:"lp",label:"Low-pass filter",opts:[0,1e5,1e4,1e3,100],fmt:n=>n?n>=1e3?n/1e3+" kHz":n+" Hz":"none"}],wp={k:"R",label:"Feedback resistor",opts:[1e3,1e4,1e5,1e6,1e7],fmt:n=>n>=1e6?n/1e6+" M\u03A9":n/1e3+" k\u03A9"},io=n=>function(t,e,i,s){i.tag==="det"&&i.front&&(n||!ne(t))&&s.detect(e,t,i)},Fl=(n,t,e,i)=>()=>[{x:n,y:0,a:0,h:t,tag:"det"},...Sn(-e,n-.5,-i,i)],lx=687e6,cs=(n,t,e)=>Math.exp(-(((n-t)/e)**2)),Tp={"Blue dye":n=>.8*(cs(n,664,26)+.45*cs(n,612,28)),"Red dye":n=>.55*(cs(n,505,40)+.3*cs(n,440,40)),Fluorescein:n=>.76*(cs(n,490,20)+.3*cs(n,465,24)),"Gold nanoparticles":n=>.5*cs(n,525,32)+.42/(1+Math.exp((n-530)/24)),"Mystery bottle":n=>.62*.8*(cs(n,664,26)+.45*cs(n,612,28))},cx=n=>{let t=(n/1e3)**2;return 3.42+.08/t+.035/(t*t)};function Ap(n,t,e,i){let s=[1,di("Fused silica",n),cx(n)],r=Math.sqrt(1-e*e),a=s.map(d=>Math.sqrt(1-(r/d)**2)),o=(d,f)=>i==="s"?(s[d]*a[d]-s[f]*a[f])/(s[d]*a[d]+s[f]*a[f]):(s[f]*a[d]-s[d]*a[f])/(s[f]*a[d]+s[d]*a[f]),l=4*Math.PI*s[1]*t*a[1]/n,c=[Math.cos(l),Math.sin(l)],h=o(0,1),u=o(1,2);return vt.div([h+u*c[0],u*c[1]],[1+h*u*c[0],h*u*c[1]])}var Ep={k:"ch",label:"Fibre",opts:["Yellow","Blue","Orange"]},ge={hene:{name:"HeNe laser",group:"Light",info:"Red, 632.8 nm, continuous. Its light stays in step with itself over a long distance, so it is the easy choice for interference.",out:118,params:[Et("P","Power","mW",0,10,.1),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:2,pol:90},segs:()=>Sn(-118,116,-20,20),emit:n=>[Ns(n,{out:118,w0:.4,lam:632.8,P:n.p.P*.001,lc:180,modes:[[-1,.2],[0,.55],[1,.25]]})]},diode:{name:"Laser diode",group:"Light",info:"Small, cheap, any colour. Its light keeps in step only over a couple of millimetres.",out:36,params:[Et("lam","Wavelength","nm",405,1100,1),Et("P","Power","mW",0,100,.1),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{lam:520,P:5,pol:90},segs:()=>Sn(-34,34,-16,16),emit:n=>[Ns(n,{out:36,w0:.6,lam:n.p.lam,P:n.p.P*.001,lc:1.5})]},fs:{name:"Femtosecond laser",group:"Light",info:"Ti:sapphire oscillator: 80 million pulses per second, each one tens of femtoseconds long.",out:142,params:[Et("P","Average power","mW",0,1e3,5),Et("tau","Pulse length","fs",20,400,1),Et("lam","Wavelength","nm",740,880,1),Et("gdd","Chirp at the exit","fs\xB2",-4e3,4e3,20),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:400,tau:100,lam:800,gdd:0,pol:0},segs:()=>Sn(-140,140,-55,55),emit:n=>[Ns(n,{out:142,w0:1,lam:n.p.lam,P:n.p.P*.001,tau:n.p.tau,gdd:n.p.gdd})]},white:{name:"White laser",group:"Light",info:"Supercontinuum source: all the visible colours in one thin beam.",out:62,params:[Et("P","Power","mW",0,100,1),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:30,pol:0},segs:()=>Sn(-60,60,-28,28),emit:n=>Array.from({length:29},(t,e)=>Ns(n,{out:62,w0:.7,lam:415+e*10,P:n.p.P*.001/29,lc:.004,bw:10,tag:e}))},green:{name:"Green laser",group:"Light",info:"Solid-state laser at 532 nm, up to 6 W. It is what pumps titanium-sapphire. One single mode: it stays in step for hundreds of metres.",out:92,params:[Et("P","Power","mW",0,6e3,10),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:100,pol:0},segs:()=>Sn(-90,90,-30,30),emit:n=>[Ns(n,{out:92,w0:.9,lam:532,P:n.p.P*.001,lc:1e6})]},led:{name:"LED",group:"Light",info:"A lamp of one colour, with a lens in front. Its light covers tens of nanometres, so it stays in step only for a few micrometres.",out:24,params:[Et("lam","Centre","nm",400,950,1),Et("dl","Width","nm",5,80,1),Et("P","Power","mW",0,20,.1)],def:{lam:520,dl:30,P:3,pol:90},segs:()=>Sn(-22,22,-18,18),emit:n=>[Ns(n,{out:24,w0:1.2,lam:n.p.lam,P:n.p.P*.001,lc:.53*n.p.lam**2/n.p.dl*1e-6,bw:n.p.dl})]},amp:{name:"Amplified fs laser",group:"Light",info:"One thousand pulses per second, each one with millions of times the energy of an oscillator pulse. Do not put anything in its focus that you like.",out:172,params:[Et("P","Average power","mW",0,6e3,10),Et("tau","Pulse length","fs",30,400,1),Et("lam","Wavelength","nm",780,820,1),Et("gdd","Chirp at the exit","fs\xB2",-4e3,4e3,20),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:1e3,tau:50,lam:800,gdd:0,pol:0},segs:()=>Sn(-170,170,-70,70),emit:n=>[Ns(n,{out:172,w0:3,lam:n.p.lam,P:n.p.P*.001,tau:n.p.tau,gdd:n.p.gdd,rep:1e3})]},qsw:{name:"Q-switched laser",group:"Light",info:"Nd:YAG at 1064 nm. It stores energy in the crystal and lets it go in 6 nanoseconds, ten times per second.",out:112,params:[Et("P","Average power","mW",0,2e3,10),Et("pol","Polarisation (0 = horizontal)","\xB0",0,180,1)],def:{P:300,pol:0},segs:()=>Sn(-110,110,-36,36),emit:n=>[Ns(n,{out:112,w0:2,lam:1064,P:n.p.P*.001,tau:6e6,rep:10})]},mirror:{name:"Mirror",group:"Steer",info:"Silver mirror. The two knobs on the back tilt it by thousandths of a radian.",params:Ds,def:{fine:0,tip:0},segs:me(on),hit(n,t,e,i){e.front&&i.emit(qn(n,t,.985))}},bs:{name:"Beam splitter",group:"Steer",info:"A half-transparent mirror: part of the light is reflected, the rest goes through.",params:[Et("R","Reflected","%",1,99,1),...Ds],def:{R:50,fine:0,tip:0},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=t.p.R/100,r=qn(n,t,s);r.J=Tu(r.J,Math.PI/2),i.emit(r),i.emit(En(Zt(n),1-s))}},dich:{name:"Dichroic mirror",group:"Steer",info:"Reflects the short wavelengths and lets the long ones through.",params:[Et("cut","Edge","nm",400,1e3,5),...Ds],def:{cut:600,fine:0,tip:0},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=1/(1+Math.exp(-(n.lam-t.p.cut)/4));i.emit(qn(n,t,1-s)),i.emit(En(Zt(n),s))}},ito:{name:"ITO glass",group:"Steer",info:"Glass with a transparent metal layer: THz is reflected, visible and near-infrared light goes through. It puts a THz beam and a probe beam on the same line.",params:Ds,def:{fine:0,tip:0},segs:me(Hi),hit(n,t,e,i){ne(n)?i.emit(qn(n,t,.9)):i.emit(En(Zt(n),.85))}},retro:{name:"Delay stage",group:"Steer",info:"Two mirrors at 90\xB0 on a motorised slide. The beam comes back parallel, and moving the slide makes its path longer. 1 mm of travel is 6.67 ps.",params:[Et("pos","Position","mm",0,100,.001,{stage:1})],def:{pos:50},move:1,segs:n=>[{x:-n.p.pos,y:0,a:0,h:25,tag:"face"}],hit(n,t,e,i){if(!e.front)return;let s=Zt(n),r=2*e.s;s.x-=e.ux*r,s.y-=e.uy*r,s.dx*=-1,s.dy*=-1,s.v*=-1,s.vs*=-1;let a=0;s.opl+=a,s.P*=.97,i.jump(n,s),i.emit(s)}},piezo:{name:"Mirror on a stage",group:"Steer",info:"A mirror that slides along its own normal: millimetres with the motor, nanometres with the piezo.",params:[Et("pos","Motor","mm",-10,10,.001,{stage:1}),Et("pz","Piezo","\xB5m",-50,50,.005,{stage:1}),...Ds],def:{pos:0,pz:0,fine:0,tip:0},move:1,segs:n=>[{x:-(n.p.pos+n.p.pz*.001),y:0,a:0,h:on,tag:"face"}],hit(n,t,e,i){e.front&&i.emit(qn(n,t,.985))}},chirped:{name:"Chirped mirror",group:"Steer",info:"Its layers send back the red later than the blue... and so cancel the stretching that glass gives to a short pulse.",params:[Et("gdd","Chirp per bounce","fs\xB2",-1e3,0,10),...Ds],def:{gdd:-100,fine:0,tip:0},segs:me(on),hit(n,t,e,i){if(e.front&&!ne(n)){let s=qn(n,t,.995);s.gdd+=t.p.gdd,i.emit(s)}}},concave:{name:"Curved mirror",group:"Steer",info:"A mirror that focuses (positive) or spreads (negative). Unlike a lens it adds no glass, so it leaves short pulses short.",params:[Et("f","Focal length","mm",-500,1e3,5),...Ds],def:{f:200,fine:0,tip:0},segs:me(on),hit(n,t,e,i){if(!e.front)return;let s=qn(n,t,.985),r=-s.dy,a=s.dx;to(s,e.s*(e.ux*r+e.uy*a),Math.abs(t.p.f)<1?1e9:t.p.f),i.emit(s)}},fibin:{name:"Fibre input",group:"Steer",info:"The bare end of an optical fibre, on a slide. The light must arrive in a spot of a few micrometres, straight and centred. What enters comes out of the output with the same colour.",params:[{k:"type",label:"Core",opts:["Single mode","Multimode"]},Ep,Et("pos","Slide","mm",-3,3,.002,{stage:1})],def:{type:"Single mode",ch:"Yellow",pos:0},move:1,segs:n=>[{x:-n.p.pos,y:0,a:0,h:3,tag:"face"}],hit(n,t,e,i){if(t.info={eta:0},!e.front||ne(n))return;let s=.0026*n.lam/633,r=-(n.dx*e.ux+n.dy*e.uy),a={z:0,zR:Math.PI*s*s/dn(n.lam),lam:n.lam},o;if(t.p.type==="Multimode"){let p=Ja(n)>0?dn(n.lam)/Math.PI/Ja(n):1;o=os(.025,e.s,n.v,pe(n))*Math.min(1,(.22/Math.hypot(p,r,n.vs))**2)}else{let p=Yr(n,e.s,r,a,0,0),y=Yr(n,n.v,n.vs,a,0,0);o=(p[0]**2+p[1]**2)*(y[0]**2+y[1]**2)}o*=.92,t.info={eta:o};let l=i.els.find(p=>p.type==="fibout"&&p.p.ch===t.p.ch);if(!l)return;let c=Zt(n),h=l.a*ee,u=2e3;c.x=l.x+Math.cos(h)*14,c.y=l.y+Math.sin(h)*14,c.dx=Math.cos(h),c.dy=Math.sin(h),c.v=c.vs=0,c.P*=o,c.cut*=Math.max(.001,o),n.tau&&(c.gdd+=_u("Fused silica",n.lam)*u),c.opl+=1.457*u,c.gl+=1.467*u;let d=l.p.f,f=t.p.type==="Multimode"?.12*d/3:dn(n.lam)*d/(Math.PI*s);c.z=0,c.zR=Math.PI*f*f/dn(n.lam)*(t.p.type==="Multimode"?.12:1),i.emit(c)}},fibout:{name:"Fibre output",group:"Steer",info:"The other end of the fibre, with a small lens that makes the light parallel again.",params:[Ep,Et("f","Lens","mm",4,30,1)],def:{ch:"Yellow",f:11},segs:()=>Sn(-13,12,-9,9),hit(){}},lens:{name:"Lens",group:"Shape",info:"Positive focal length focuses, negative spreads.",params:[Et("f","Focal length","mm",-300,500,5)],def:{f:100},segs:me(Hi),hit(n,t,e,i){if(ne(n))return;let s=Zt(n),r=Math.abs(t.p.f)<1?1e9:t.p.f;s.P*=os(Hi,e.s,n.v,pe(n)),to(s,Pu(n,e),r),i.emit(s)}},oap:{name:"Parabolic mirror",group:"Shape",info:"Off-axis parabola: it turns the beam and focuses it at the same time. For THz light, which glass would stop.",params:[Et("f","Focal length","mm",25,300,5),...Ds],def:{f:100,fine:0,tip:0},segs:me(Hi),hit(n,t,e,i){if(!e.front)return;let s=Math.abs(e.cos),r=qn(n,t,.98*os(Hi*1,e.s*s,n.v,pe(n))),a=-r.dy,o=r.dx;to(r,e.s*(e.ux*a+e.uy*o),t.p.f),i.emit(r)}},iris:{name:"Iris",group:"Shape",info:"A hole you can open and close. Two of them mark the line where the beam must go.",params:[Et("d","Opening","mm",.2,20,.1)],def:{d:5},segs:me(Hi),hit(n,t,e,i){i.emit(En(Zt(n),os(t.p.d/2,e.s,n.v,pe(n))))}},knife:{name:"Knife edge",group:"Shape",info:"A razor blade on a slide. Cut the beam little by little and you measure how wide it is.",params:[Et("pos","Blade position","mm",-5,5,.005,{stage:1})],def:{pos:-5},segs:me(on),hit(n,t,e,i){let s=pe(n);i.emit(En(Zt(n),.5*(1-so((t.p.pos-e.s)*Math.SQRT2/s))))}},prism:{name:"Prism",group:"Shape",info:"SF11 glass, equilateral. Each colour is bent by its own angle.",params:[],def:{},segs:()=>Cp(18).map((n,t)=>({...n,tag:"p"+t})),hit(n,t,e,i){ne(n)||hx(n,t,e,i)}},grating:{name:"Grating",group:"Shape",info:"Thousands of parallel grooves. Each colour leaves at its own angle.",params:[Et("g","Grooves","/mm",150,1800,50)],def:{g:600},segs:me(on),hit(n,t,e,i){if(!e.front||ne(n))return;let s=n.dx*e.ux+n.dy*e.uy,r=dn(n.lam)*t.p.g,a=qn(n,{a:t.a,p:{}},.12);i.emit(a);for(let[o,l]of[[-1,.6],[1,.12]]){let c=s+o*r;if(Math.abs(c)>=.999)continue;let h=Math.sqrt(1-c*c),u=Zt(n);u.dx=e.ux*c+e.nx*h,u.dy=e.uy*c+e.ny*h,u.P*=l,u.coh+="g"+o,i.emit(u)}}},objective:{name:"Microscope objective",group:"Shape",info:"A strong lens with a very short focal length: 20\xD7 is 9 mm, 40\xD7 is 4.5 mm. The way to a spot of one or two micrometres.",params:[{k:"m",label:"Magnification",opts:[4,10,20,40],fmt:n=>n+"\xD7"}],def:{m:10},segs:me(6),hit(n,t,e,i){if(ne(n))return;let s=Zt(n),r=180/t.p.m;s.P*=.85*os([6,5,4,3][[4,10,20,40].indexOf(t.p.m)],e.s,n.v,pe(n)),n.tau&&(s.gdd+=1200),to(s,Pu(n,e),r),i.emit(s)}},singlet:{name:"Simple glass lens",group:"Shape",info:"One piece of real glass. Blue is focused before red, and short pulses become a little longer. Compare it with the ideal lens.",params:[Et("f","Focal length (at 588 nm)","mm",20,500,5),{k:"g",label:"Glass",opts:yu},Et("d","Thickness","mm",1,12,.5)],def:{f:100,g:"BK7",d:5},segs:me(Hi),hit(n,t,e,i){if(ne(n))return;let s=Zt(n),r=t.p.f*(di(t.p.g,588)-1)/(di(t.p.g,n.lam)-1);s.P*=.92*os(Hi,e.s,n.v,pe(n)),eo(s,t.p.g,t.p.d),to(s,Pu(n,e),r),i.emit(s)}},slits:{name:"Slits",group:"Shape",info:"Narrow openings cut in a metal foil. Behind them light spreads and makes bands. Look with the camera far away.",params:[{k:"n",label:"Slits",opts:[1,2,3,6]},Et("a","Width of each","\xB5m",10,200,1),Et("d","Distance between them","\xB5m",40,600,1)],def:{n:2,a:40,d:200},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Zt(n),r=pe(n),a=t.p.a*.001,o=t.p.d*.001,l=Math.SQRT2/r,c=0;for(let u=0;u<t.p.n;u++){let d=(u-(t.p.n-1)/2)*o-e.s;c+=.5*(so((d+a/2)*l)-so((d-a/2)*l))}let h=.075;c*=.5*(so((h-n.v)*l)+so((h+n.v)*l)),s.P*=Math.max(0,c),s.cut*=Math.max(.001,c),s.mask={n:t.p.n,a,d:Math.max(o,a),h,B:0,D:1},i.emit(s)}},nd:{name:"Grey filter",group:"Filter",info:"Takes away light. OD 1 lets through 1/10, OD 2 lets through 1/100.",params:[Et("od","Optical density","",0,12,.1)],def:{od:1},segs:me(on),hit(n,t,e,i){ne(n)||i.emit(En(Zt(n),10**-t.p.od))}},band:{name:"Colour filter",group:"Filter",info:"Lets through a band of wavelengths and stops the rest.",params:[Et("c","Centre","nm",380,1100,5),Et("bw","Width","nm",2,200,2)],def:{c:400,bw:40},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Math.abs(n.lam-t.p.c)/(t.p.bw/2);i.emit(En(Zt(n),Math.max(1e-7,.92/(1+s**12))))}},pol:{name:"Polariser",group:"Filter",info:"Lets through one direction of vibration of the light.",params:[Et("t","Axis (0 = horizontal)","\xB0",-180,180,.5)],def:{t:0},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=(e.front?-1:1)*t.p.t*ee,r=Math.cos(s),a=Math.sin(s),o=.003,l=Zt(n),c=Mu(n.J,[[[r*r+o*a*a,0],[r*a*(1-o),0]],[[r*a*(1-o),0],[a*a+o*r*r,0]]]),h=wu(c);h<1e-9||(l.J=c.map(u=>u/h),l.P*=h*h*.92,i.emit(l))}},hwp:{name:"Half-wave plate",group:"Filter",info:"Turns the polarisation by twice the angle of the plate.",params:[Et("t","Axis","\xB0",-180,180,.5)],def:{t:0},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Zt(n);s.J=ja(n.J,(e.front?-1:1)*t.p.t*ee,Math.PI),i.emit(s)}},qwp:{name:"Quarter-wave plate",group:"Filter",info:"At 45\xB0 it turns linear polarisation into circular, and back.",params:[Et("t","Axis","\xB0",-180,180,.5)],def:{t:45},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Zt(n);s.J=ja(n.J,(e.front?-1:1)*t.p.t*ee,Math.PI/2),i.emit(s)}},pbs:{name:"Polarising cube",group:"Filter",info:"Horizontal polarisation goes through, vertical is reflected.",params:[],def:{},segs:me(on*1.4),hit(n,t,e,i){if(ne(n))return;let s=n.J[0]**2+n.J[1]**2,r=n.J[2]**2+n.J[3]**2,a=.001,o=qn(n,{a:t.a,p:{}}),l=Zt(n),c=(h,u,d)=>{let f=[h.J[0]*u,h.J[1]*u,h.J[2]*d,h.J[3]*d],p=wu(f);p<1e-9||(h.J=f.map(y=>y/p),h.P*=p*p,i.emit(h))};c(l,Math.sqrt(1-a),Math.sqrt(a)),c(o,Math.sqrt(a),Math.sqrt(1-a))}},chopper:{name:"Chopper",group:"Filter",info:"A spinning wheel that cuts the beam on and off. It gives the lock-in its rhythm.",params:[Et("f","Frequency","Hz",20,4e3,1)],def:{f:1370},segs:me(Hi),hit(n,t,e,i){i.closed(t)||i.emit(Zt(n))}},block:{name:"Beam dump",group:"Filter",info:"A black hole for light. Every beam should end in one.",params:[],def:{},segs:()=>Sn(-14,14,-17,17),hit(){}},card:{name:"White card",group:"Filter",info:"A piece of paper to see where the light goes.",params:[],def:{},segs:me(60),hit(){}},edge:{name:"Edge filter",group:"Filter",info:"Lets through everything above a wavelength, or everything below it.",params:[{k:"m",label:"Lets through",opts:["Longer waves","Shorter waves"]},Et("c","Edge","nm",380,1100,5)],def:{m:"Longer waves",c:550},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=(n.lam-t.p.c)/1.5*(t.p.m==="Longer waves"?1:-1);i.emit(En(Zt(n),Math.max(1e-6,.95/(1+Math.exp(-s)))))}},notch:{name:"Notch filter",group:"Filter",info:"Takes away one narrow line and leaves the rest. It removes the laser and keeps what the sample has emitted.",params:[Et("c","Centre","nm",380,1100,1),Et("bw","Width","nm",4,60,1)],def:{c:532,bw:18},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Math.abs(n.lam-t.p.c)/(t.p.bw/2);i.emit(En(Zt(n),Math.max(1e-6,.95*(1-1/(1+s**12)))))}},mono:{name:"Monochromator",group:"Filter",info:"A grating and a slit in a box: white light goes in, one colour comes out. Turn the wavelength and record a spectrum with a photodiode.",params:[Et("c","Wavelength","nm",380,1e3,1),Et("bw","Bandwidth","nm",1,40,1)],def:{c:550,bw:10},segs:()=>[{x:0,y:0,a:0,h:5,tag:"face"},{x:0,y:16,a:0,h:11,tag:"body"},{x:0,y:-16,a:0,h:11,tag:"body"}],hit(n,t,e,i){if(ne(n))return;let s=Math.hypot(t.p.bw,n.bw||0),r=.5*t.p.bw/s*Math.exp(-2.77*((n.lam-t.p.c)/s)**2);i.emit(En(Zt(n),r))}},etalon:{name:"Fabry-Perot cavity",group:"Filter",info:"Two very good mirrors face to face. Light goes through only when a whole number of half waves fits between them. A piezo changes the distance.",params:[Et("d","Distance","mm",1,100,1),Et("R","Mirrors reflect","%",50,99.5,.1),Et("pz","Piezo","\xB5m",0,3,.001,{stage:1})],def:{d:50,R:98.5,pz:0},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=t.p.R/100,r=4*s/(1-s)**2,a=t.p.d+t.p.pz*.001,o=2*Math.PI/dn(n.lam),l=n.tau||!n.modes&&n.lc<5*a?null:n.modes||[[0,1]],c=.96*(l?l.reduce((h,[u,d])=>h+d/(1+r*Math.sin((o+2*Math.PI*u*lx/(tn*1e15))*a)**2),0):(1-s)/(1+s));i.emit(En(Zt(n),c)),i.emit(qn(n,{a:t.a,p:{}},.98*(1-c)))}},faraday:{name:"Faraday rotator",group:"Filter",info:"A special crystal inside a magnet turns the polarisation. Going back, the light is turned again in the same sense, and not brought back: this is what makes it special.",params:[Et("t","Rotation","\xB0",-90,90,.5)],def:{t:45},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Zt(n);s.J=Su(s.J,(e.front?-1:1)*t.p.t*ee),i.emit(s)}},pockels:{name:"Pockels cell",group:"Filter",info:"A crystal that becomes a wave plate when you give it kilovolts, in a few nanoseconds. Between two polarisers it is the fastest door for light.",params:[Et("V","Voltage","kV",0,8,.05),Et("t","Axis","\xB0",-90,90,1)],def:{V:0,t:45},segs:me(6),hit(n,t,e,i){if(ne(n))return;let s=Zt(n);s.J=ja(n.J,(e.front?-1:1)*t.p.t*ee,Math.PI*t.p.V/6.4*800/n.lam*1),i.emit(s)}},glass:{name:"Glass block",group:"Matter",info:"Light is slower in glass, and red is faster than blue: a short pulse comes out longer.",params:[{k:"g",label:"Glass",opts:yu},Et("d","Thickness","mm",0,100,1)],def:{g:"BK7",d:20},segs:me(on),hit(n,t,e,i){if(ne(n))return;let s=Zt(n);eo(s,t.p.g,t.p.d),i.emit(s)}},bbo:{name:"BBO crystal",group:"Matter",info:"Two red photons become one blue photon. It only works where the light is very intense: in the focus of a short pulse.",params:[Et("cut","Cut for","nm",740,1100,1),Et("t","Rotation","\xB0",-90,90,1)],def:{cut:800,t:0},segs:me(8),defer:1,join(n,t,e){for(let c of n)(!c.r.tau||ne(c.r))&&(ne(c.r)||e.emit(Zt(c.r)));let i=rx(n.filter(c=>c.r.tau&&c.r.lam>700)),s=t.p.t*ee,r=Math.cos(s),a=Math.sin(s),o=c=>Math.exp(-(((c-t.p.cut)/14)**2)),l=[];for(let c of i){let h=c[0].r,u=Math.min(...c.map(g=>pe(g.r))),[d,f]=ax(c,g=>vt.add(vt.sc([g[0],g[1]],r),vt.sc([g[2],g[3]],a))),p=d>1e-15?Mp*f/d/(u*u)*o(h.lam)*.001*8e7/h.rep:0,y=.6*Math.tanh(Math.sqrt(p/.6))**2,m=d*y;l.push(m);for(let g of c){let _=Zt(g.r);_.P*=1-y*Math.min(1,d/c.reduce((S,v)=>S+v.r.P,0)),e.emit(_)}if(m>1e-14){let g=Zt(h);g.lam/=2,g.P=m,g.tau=h.tau/Math.SQRT2,g.gdd=h.gdd/2,g.J=[-a,0,r,0],g.coh=h.coh+"2",g.opl*=1,e.emit(g)}}for(let c=0;c<i.length;c++)for(let h=c+1;h<i.length;h++){let u=i[c][0],d=i[h][0];if(u.r.coh!==d.r.coh)continue;let f=pe(u.r),p=pe(d.r),y=(u.h.s-d.h.s)**2+(u.r.v-d.r.v)**2,m=Gi(u.r),g=Gi(d.r),_=m*m+g*g,S=(u.r.gl-d.r.gl)/tn,v=Math.exp(-2*y/(f*f+p*p))*Math.exp(-4*Math.LN2*S*S/_)*.94/Math.sqrt(_),b=I=>(I[0]*r+I[2]*a)**2+(I[1]*r+I[3]*a)**2,M=4*Mp*.001*u.r.P*d.r.P*b(u.r.J)*b(d.r.J)*v*2/(f*f+p*p)*o(u.r.lam)*8e7/u.r.rep;if(M<1e-14)continue;let x=Zt(u.r);x.dx+=d.r.dx,x.dy+=d.r.dy;let T=Math.hypot(x.dx,x.dy);x.dx/=T,x.dy/=T,x.lam/=2,x.P=Math.min(M,.4*Math.min(u.r.P,d.r.P)),x.tau/=Math.SQRT2,x.J=[-a,0,r,0],x.coh=u.r.coh+"x",e.emit(x),l.push(x.P)}t.info={shg:l.reduce((c,h)=>c+h,0)}}},film:{name:"Thin film",group:"Matter",info:"The sample of a pump-probe experiment. The strong pulse (pump) changes it, the weak one (probe) sees the change.",params:[{k:"film",label:"Material",opts:Object.keys(Iu)}],def:{film:"GaAs"},segs:me(8),defer:1,join(n,t,e){Rp(n,t,t.p.film,e,(i,s)=>{e.emit(En(Zt(i.r),.35*(1+s))),e.emit(qn(i.r,Pp(t),.3*(1-s)))})}},magnet:{name:"Magnetic film",group:"Matter",info:"A magnetic film between the poles of an electromagnet. Reflection turns the polarisation a little (Kerr effect), in one sense or the other.",params:[{k:"film",label:"Material",opts:Object.keys(Cu)},Et("H","Magnetic field","mT",-60,60,.1,{stage:1})],def:{film:"Permalloy",H:0},change:Sp,segs:me(on),hit(n,t,e,i){if(!e.front||ne(n))return;t.M==null&&Sp(t);let s=qn(n,t,.6);s.J=Su(s.J,Cu[t.p.film].th*ee*t.M),i.emit(s)}},emitter:{name:"THz emitter",group:"Matter",info:"ZnTe crystal. A femtosecond pulse makes it radiate a single wave of THz light. A black plastic behind it stops the laser.",params:[],def:{},segs:me(8),hit(n,t,e,i){if(!n.tau||ne(n)||n.lam<700)return;let s=Zt(n);s.P=Math.min(2e-4*n.P,11e-5*n.P*n.P*Math.min(20,8e7/n.rep)/Math.max(1,Gi(n)/120)),s.lam=3e5,s.zR=Math.PI*Math.max(.5,pe(n))**2/dn(3e5),s.z=0,s.kind="thz",s.thz=[],s.tau=200,s.gdd=0,s.coh=n.coh+"T",i.emit(s)}},wafer:{name:"THz sample",group:"Matter",info:"A plate you put in the THz beam. It delays the pulse, absorbs part of it, and makes echoes between its faces.",params:[{k:"m",label:"Material",opts:Object.keys(Qa)},Et("d","Thickness","mm",0,5,.05)],def:{m:"Silicon",d:.5},segs:me(Hi),hit(n,t,e,i){if(!ne(n))return;let s=Zt(n);t.p.d>0&&s.thz.push(["slab",t.p.m,t.p.d]),i.emit(s)}},eo:{name:"THz detector crystal",group:"Matter",info:"ZnTe again, used backwards: where the THz field passes, it turns a little the polarisation of the probe pulse.",params:[],def:{},segs:me(8),defer:1,join(n,t,e){let i=n.find(s=>ne(s.r));t.info=null;for(let s of n){if(ne(s.r))continue;let r=Zt(s.r);if(i&&s.r.tau){let a=(s.r.gl-i.r.gl)/tn/1e3,o=pe(i.r),l=(i.h.s-s.h.s)**2+(i.r.v-s.r.v)**2,c=i.r.thz.slice();e.env.humid&&c.push(["air",Math.round(i.r.airL)]);let u=.02*(Math.sqrt(i.r.P/1e-5)/Math.max(o,.4)*Math.exp(-l/(o*o))*xp(c,a));r.J=ja(r.J,Math.PI/4,u),t.info={dt:a,G:u}}e.emit(r)}}},cuvette:{name:"Bottle of solution",group:"Matter",info:"One centimetre of coloured liquid between glass walls. It absorbs its own colours; some dyes give light back.",params:[{k:"dye",label:"Inside",opts:Object.keys(Tp)},Et("c","Concentration","\xB5M",0,50,.1)],def:{dye:"Blue dye",c:10},segs:me(8),hit(n,t,e,i){if(ne(n))return;let s=t.p.dye==="Mystery bottle",r=Tp[t.p.dye](n.lam)*(s?1:t.p.c/10),a=10**-r,o=Zt(n);if(eo(o,"Fused silica",2),i.emit(En(o,.92*a)),t.p.dye==="Fluorescein"&&n.lam<512&&n.P*(1-a)>1e-9)for(let[l,c]of[[0,.004],[1,.02],[-1,.02]]){let h=Zt(n);h.lam=520,h.bw=34,h.lc=.004,h.tau=0,h.P=n.P*(1-a)*c,h.coh+="F"+l+n.lam,h.modes=null,l&&(h.dx=e.ux*l,h.dy=e.uy*l),h.z=0,h.zR=900,i.emit(h)}}},oxide:{name:"Oxide on silicon",group:"Matter",info:"A silicon chip with a thin transparent layer. The light reflected by the two faces interferes: the colour tells the thickness.",params:[{k:"s",label:"Sample",opts:["Known thickness","Mystery chip"]},Et("d","Thickness","nm",0,1500,1)],def:{s:"Known thickness",d:0},segs:me(on),hit(n,t,e,i){if(!e.front||ne(n))return;let s=t.p.s==="Mystery chip"?412:t.p.d,r=qn(n,{a:t.a,p:{}}),a=Math.abs(e.cos),o=Ap(n.lam,s,a,"p"),l=Ap(n.lam,s,a,"s"),c=vt.mul([r.J[0],r.J[1]],o),h=vt.mul([r.J[2],r.J[3]],l),u=Math.hypot(...c,...h);u<1e-6||(r.J=[...c,...h].map(d=>d/u),r.P*=u*u,i.emit(r))}},tisa:{name:"Titanium-sapphire crystal",group:"Matter",info:"The amplifier of the fs world. A green laser fills it with energy; a red pulse that goes through takes that energy away and comes out stronger.",params:[],def:{},segs:me(8),defer:1,join(n,t,e){let i=e.mem[t.id]||={A:0,left:0,w:1,in:0,out:0};for(let s of n)!ne(s.r)&&s.r.lam>440&&s.r.lam<610&&(i.A+=s.r.P*.88,i.left+=s.r.P*.88*.42,i.w=pe(s.r),i.s=s.h.s,e.emit(En(Zt(s.r),1-.88)));for(let s of n){if(ne(s.r)||s.r.lam>440&&s.r.lam<610)continue;let r=Zt(s.r),a=Math.exp(-(((s.r.lam-800)/60)**2)),o=Math.exp(-2*(s.h.s-(i.s||0))**2/(i.w**2+pe(s.r)**2))*Math.min(1,(i.w/Math.max(pe(s.r),.001))**2),l=.32*i.A*o*a*Math.min(1,(1/i.w)**2),c=i.left>0?i.left/(i.A*.42):0,h=s.r.P*(Math.exp(l*c)-1),u=i.left>0?i.left*(1-Math.exp(-h/i.left)):0;i.left-=u,i.in||(i.in=s.r.P),r.P+=u,i.out=r.P,e.emit(r)}t.info={pump:i.A,gain:i.in?i.out/i.in:0}}},wlg:{name:"Sapphire plate",group:"Matter",info:"In the focus of an amplified pulse sapphire does something incredible: it turns red light into white light, still in a pulse shorter than a picosecond.",params:[],def:{},segs:me(6),hit(n,t,e,i){if(ne(n))return;t.info=null;let s=n.tau?n.P/n.rep*1e6:0,r=pe(n),a=n.tau?.94*s*1e-6/(Gi(n)*1e-15)*2/(Math.PI*r*r*.01):0;if(t.info={E:s,I:a,state:s>4&&a>1e13?"burn":a>15e11&&s>.3?"white":"none"},t.info.state==="burn"){i.emit(En(Zt(n),.05));return}let o=Zt(n);if(eo(o,"Sapphire",3),t.info.state==="white"){for(let l=0;l<31;l++){let c=Zt(n);c.lam=440+l*10,c.P=n.P*6e-4*Math.exp((c.lam-740)/260),c.lc=.004,c.bw=10,c.tau=50,c.gdd=200,c.coh+="w"+l,eo(c,"Sapphire",1.5),c.zR=Math.PI*Ja(n)**2/dn(c.lam),i.emit(c)}o.P*=.85}i.emit(o)}},opa:{name:"Parametric crystal",group:"Matter",info:"A BBO cut to break photons: one blue photon (400 nm) becomes two of other colours. If white light arrives with it, the colour you choose is amplified thousands of times.",params:[Et("lam","Colour to amplify","nm",460,740,1)],def:{lam:600},segs:me(8),defer:1,join(n,t,e){let i=n.filter(o=>o.r.tau&&o.r.lam>380&&o.r.lam<420).sort((o,l)=>l.r.P-o.r.P)[0],s=n.filter(o=>o!==i&&!ne(o.r));if(t.info=i?{dt:null,out:0}:null,!i){for(let o of s)e.emit(Zt(o.r));return}let r=null;for(let o of s){if(!o.r.tau||o.r.lam<430||o.r.lam>780){e.emit(Zt(o.r));continue}let l=(o.r.gl-i.r.gl)/tn,c=(o.h.s-i.h.s)**2+(o.r.v-i.r.v)**2,h=Math.exp(-2*c/(pe(o.r)**2+pe(i.r)**2))*Math.exp(-((l/110)**2))*Math.exp(-(((o.r.lam-t.p.lam)/9)**2));(!r||Math.abs(o.r.lam-t.p.lam)<Math.abs(r.lam-t.p.lam))&&(r={lam:o.r.lam,dt:l});let u=.94*i.r.P/i.r.rep/(i.r.tau*1e-15)*2/(Math.PI*pe(i.r)**2*.01),d=Math.exp(Math.min(11,2.2*Math.sqrt(u/1e9))*h)-1,f=.11*i.r.P*h,p=f>0?f*(1-Math.exp(-o.r.P*d/f)):0,y=Zt(o.r);if(y.P+=p,t.info.out+=p,e.emit(y),p>1e-9){let m=1/(1/i.r.lam-1/o.r.lam);if(m<2600){let g=Zt(o.r);g.lam=m,g.P=p*o.r.lam/m,g.coh+="i",g.lc=.004,g.zR=Math.PI*Ja(o.r)**2/dn(m),e.emit(g)}}}r&&(t.info.dt=r.dt);let a=Zt(i.r);a.P=Math.max(0,a.P-1.5*t.info.out),e.emit(a)}},fast:{name:"Fast photodiode",group:"Detect",info:"Tiny, with a 50 \u03A9 load: it answers in a fifth of a nanosecond. With it the oscilloscope sees the single pulses of a laser.",params:no.slice(0,1),def:{G:1,m:"Silicon",R:50,lp:0},det:2.5,volt:1,band:9e8,segs:Fl(12,2.5,12,10),hit:io()},apd:{name:"Avalanche photodiode",group:"Detect",info:"Each electron made by the light starts an avalanche of a hundred others. More signal than a photodiode, and a bit of extra noise.",params:[Et("M","Avalanche gain","\xD7",1,200,1),wp,...no],def:{M:80,R:1e5,m:"Silicon",G:1,lp:0},det:2.5,volt:1,segs:Fl(14,2.5,14,15),hit:io()},pmt:{name:"Photomultiplier",group:"Detect",info:"A vacuum tube: one photon frees one electron, and ten metal plates make a million of it. It sees almost nothing in the infrared, and daylight kills it.",params:[Et("kv","High voltage","V",400,1e3,10),wp,...no],def:{kv:800,R:1e4,G:1,lp:0},det:10,volt:1,segs:Fl(30,10,34,18),hit:io()},pyro:{name:"Pyroelectric detector",group:"Detect",info:"A crystal that gives a voltage when its temperature changes. It sees every wavelength, THz too, but only light that goes on and off slowly.",params:[no[0]],def:{G:1,R:1,lp:0},det:4,volt:1,band:12,segs:Fl(14,4,14,14),hit:io(1)},spechr:{name:"High-resolution spectrometer",group:"Detect",info:"One metre long, folded in a box. It separates lines that are 0.05 nm apart. Use \u201CZoom on the peak\u201D.",params:[],def:{},det:5,res:.04,segs:()=>[{x:70,y:0,a:0,h:5,tag:"det"},...Sn(-70,69.5,-45,45)],hit:io()},pd:{name:"Photodiode",group:"Detect",info:"Light in, voltage out. A big resistor gives more signal but makes it slower.",params:[{k:"R",label:"Feedback resistor",opts:[1e3,1e4,1e5,1e6,1e7],fmt:n=>n>=1e6?n/1e6+" M\u03A9":n/1e3+" k\u03A9"},{k:"m",label:"Material",opts:["Silicon","InGaAs"]},...no],def:{R:1e5,m:"Silicon",G:1,lp:0},det:5,volt:1,segs:()=>[{x:14,y:0,a:0,h:5,tag:"det"},...Sn(-14,13.5,-15,15)],hit(n,t,e,i){e.tag==="det"&&e.front&&!ne(n)&&i.detect(t,n,e)}},meter:{name:"Power meter",group:"Detect",info:"A black disc that heats up. Slow, but it tells you the watts for any colour.",params:[],def:{},det:9,segs:()=>[{x:9,y:0,a:0,h:9,tag:"det"},...Sn(-9,8.5,-20,20)],hit(n,t,e,i){e.tag==="det"&&e.front&&i.detect(t,n,e)}},cam:{name:"Beam camera",group:"Detect",info:"Shows the spot of the beam, and the fringes if two beams meet on it.",params:[Et("exp","Zoom","\xD7",1,20,.5),{k:"mode",label:"Mode",opts:["Picture","One photon at a time"]}],def:{exp:1,mode:"Picture"},det:6,segs:()=>[{x:20,y:0,a:0,h:6,tag:"det"},...Sn(-20,19.5,-16,16)],hit(n,t,e,i){e.tag==="det"&&e.front&&!ne(n)&&i.detect(t,n,e)}},spec:{name:"Spectrometer",group:"Detect",info:"Shows which wavelengths are in the light, from 350 to 1100 nm. It separates lines that are 1 nm apart.",params:[],def:{},det:5,res:.9,segs:()=>[{x:40,y:0,a:0,h:5,tag:"det"},...Sn(-40,39.5,-32,32)],hit(n,t,e,i){e.tag==="det"&&e.front&&!ne(n)&&i.detect(t,n,e)}},siwafer:{name:'Silicon wafer 6"',group:"Robots and wafers",info:"A silicon disc, 150 mm wide and 0.68 mm thick, with a long flat cut at the bottom and a short one on the left: they show how the crystal is turned. Drop it near a shelf or a holder and it goes in. Red light does not go through it: you measure what it reflects.",params:[{k:"film",label:"What is on it",opts:Object.keys(jr)}],def:{film:"Bare silicon"},defer:1,segs(n){let t=n.w3,e=t?t.X:[1,0,0],i=t?t.p[1]:Xn;if(n.at?.k==="rack"||Math.abs(e[1])>.35)return[];let s=(70-i)/Math.sqrt(1-e[1]*e[1]),r=Ls*Ls-s*s;return r>4?[{x:0,y:0,a:0,h:Math.sqrt(r),tag:"face"}]:[]},join(n,t,e){let[i,s]=jr[t.p.film];Rp(n,t,i,e,(r,a)=>{let o=r.h.front,l=ne(r.r)||r.r.lam>1150?.3:o?s:.33;e.emit(qn(r.r,Pp(t),l*(1-(o?a:0)))),(ne(r.r)||r.r.lam>1150)&&e.emit(En(Zt(r.r),o&&s>.45?.05:.5))})}},holder:{name:"Wafer holder",group:"Robots and wafers",info:"Keeps one wafer standing in the beam. Slide it sideways to measure another point of the wafer.",params:[Et("u","Sideways","mm",-45,45,.5)],def:{u:0},segs:()=>[],hit(){}},rack:{name:"Wafer shelf",group:"Robots and wafers",info:"Five slots, one wafer in each. Choose here what is in every slot. The open side must look at the robot.",params:[],def:{},segs:()=>Sn(-78,78,-86,86),hit(){}},slide:{name:"Long slide",group:"Robots and wafers",info:"A motorised rail that carries other parts. Put mirrors, a lens, anything on its plate: they move together. With two mirrors on it you make a delay for pump and probe. If the light goes there and back, 1 mm is 6.67 ps.",params:[Et("pos","Position","mm",0,600,.001,{stage:1}),{k:"L",label:"Travel",opts:[100,200,300,400,600],fmt:n=>n+" mm"}],def:{pos:150,L:300},move:1,change(n){n.p.pos=Vt(n.p.pos,0,n.p.L)},segs:()=>[],hit(){}},robot:{name:"Robot arm",group:"Robots and wafers",info:"Six joints and a flat vacuum hand for wafers. Move it by hand, save positions, or give it a list of steps and press Run.",params:[{k:"speed",label:"Speed",opts:[.25,.5,1,2,4],fmt:n=>"\xD7 "+n}],def:{speed:1,rep:"Until the shelf is empty"},segs:()=>Sn(-55,55,-55,55),hit(){}}};function Rp(n,t,e,i,s){let r=n.filter(l=>l.r.tau&&!ne(l.r)&&(t.type==="film"||l.h.front)),a=l=>2*l.r.P/l.r.rep/(Math.PI*pe(l.r)**2)*1e8;if(t.info=null,r.some(l=>a(l)>6e4)){t.info={burn:1};for(let l of r)i.emit(En(Zt(l.r),.05));return}let o=r.length>1?r.reduce((l,c)=>a(l)>a(c)?l:c):null;for(let l of n){let c=0;if(!(ne(l.r)&&t.type==="film")){if(o&&l!==o&&l.r.tau&&!ne(l.r)){let h=pe(o.r)**2,u=pe(l.r)**2,d=(o.h.s-l.h.s)**2+(o.r.v-l.r.v)**2,f=h/(h+u)*Math.exp(-2*d/(h+u)),p=a(o)*f,y=(l.r.gl-o.r.gl)/tn/1e3,m=Math.hypot(Gi(o.r),Gi(l.r))/1e3;c=Iu[e].amp*p/100/(1+p/900)*ox(e,y,m),t.info={dt:y,F:a(o),over:f,k:c}}s(l,c)}}}function Pp(n){return{a:n.a,p:{}}}function so(n){let t=1/(1+.5*Math.abs(n)),e=t*Math.exp(-n*n-1.26551223+t*(1.00002368+t*(.37409196+t*(.09678418+t*(-.18628806+t*(.27886807+t*(-1.13520398+t*(1.48851587+t*(-.82215223+t*.17087277)))))))));return n>=0?1-e:e-1}function Cp(n){return[0,120,240].map(t=>({x:n/2*Math.cos(t*ee),y:n/2*Math.sin(t*ee),a:t,h:n*Math.sqrt(3)/2}))}function hx(n,t,e,i){let s=di("SF11",n.lam),r=Cp(18).map(c=>{let h=(t.a+c.a)*ee,u=Math.cos(t.a*ee),d=Math.sin(t.a*ee);return{x:t.x+c.x*u-c.y*d,y:t.y+c.x*d+c.y*u,nx:Math.cos(h),ny:Math.sin(h),h:c.h}}),a=(c,h,u,d)=>{let f=-(c[0]*h+c[1]*u),p=1-d*d*(1-f*f);if(p<0)return null;let y=d*f-Math.sqrt(p);return[d*c[0]+y*h,d*c[1]+y*u]};if(!e.front)return;let o=a([n.dx,n.dy],e.nx,e.ny,1/s);if(!o)return;let l=Zt(n);l.dx=o[0],l.dy=o[1],l.P*=.98;for(let c=0;c<4;c++){let h=null,u=1e9;for(let p of r){let y=l.dx*p.nx+l.dy*p.ny;if(y<=1e-9)continue;let m=((p.x-l.x)*p.nx+(p.y-l.y)*p.ny)/y;m>1e-6&&m<u&&(u=m,h=p)}if(!h)return;i.inside(l,u,s);let d=a([l.dx,l.dy],-h.nx,-h.ny,s);if(d){l.dx=d[0],l.dy=d[1],i.emit(l);return}let f=l.dx*h.nx+l.dy*h.ny;l.dx-=2*f*h.nx,l.dy-=2*f*h.ny}}var Ip=["Light","Steer","Shape","Filter","Matter","Detect","Robots and wafers"],wn=n=>!!n&&!!ge[n.type]?.volt,ks=n=>!!n&&!!ge[n.type]?.res;var Be={w:1500,h:900},Ol=1e-6;function ux(n){let t=[];for(let e of n){let i=Math.cos(e.a*ee),s=Math.sin(e.a*ee),r=e.jit||0;for(let a of ge[e.type].segs(e)){let o=(e.a+a.a)*ee,l=a.x+r,c=Math.cos(o),h=Math.sin(o);t.push({el:e,tag:a.tag,x:e.x+l*i-a.y*s,y:e.y+l*s+a.y*i,nx:c,ny:h,ux:-h,uy:c,h:a.h})}}return t}function Bl(n,t={},e=null){xr(n);for(let f of n)f.type==="siwafer"&&(f.info=null);let i=ux(n),s=[],r=new Map,a=new Map,o=[],l=[],c=[],h=null,u={env:t,els:n,mem:{},closed:f=>!!e&&e.has(f.id),emit:f=>{f.P>f.cut&&f.P>1e-19&&f.depth<60&&o.push(f)},detect:(f,p,y)=>{r.has(f.id)||r.set(f.id,[]),r.get(f.id).push({r:{...p},s:y.s,v:p.v,sl:p.dx*y.ux+p.dy*y.uy,sv:p.vs})},jump:(f,p)=>s.push({r0:{...f},x2:p.x,y2:p.y,L:Math.hypot(f.x-p.x,f.y-p.y),n:1}),inside:(f,p,y)=>{s.push({r0:{...f},x2:f.x+f.dx*p,y2:f.y+f.dy*p,L:p,n:y});let m=f.opl;Ka(f,p),f.opl=m+p*y,f.gl=m+p*y}};for(let f of n)if(ge[f.type].emit&&!f.off)for(let p of ge[f.type].emit(f))o.push(p);let d=0;for(;d++<5e3;){if(!o.length){let b=null;for(let[M,x]of a){let T=Math.min(...x.hits.map(I=>I.r.gl));(!b||T<b.m)&&(b={id:M,w:x,m:T})}if(!b)break;a.delete(b.id),ge[b.w.el.type].join(b.w.hits.map(M=>({r:{...M.r,depth:M.r.depth+1},h:M.h})),b.w.el,u);continue}let f=o.pop(),p=1/0,y=null;for(let b of i){let M=f.dx*b.nx+f.dy*b.ny;if(Math.abs(M)<1e-7)continue;let x=((b.x-f.x)*b.nx+(b.y-f.y)*b.ny)/M;if(x<.001||x>p)continue;let T=(f.x+f.dx*x-b.x)*b.ux+(f.y+f.dy*x-b.y)*b.uy;Math.abs(T)>b.h||(p=x,y={q:b,s:T,c:M})}let m=!1;if(!y){let b=f.dx>Ol?(Be.w/2-f.x)/f.dx:f.dx<-Ol?(-Be.w/2-f.x)/f.dx:1e9,M=f.dy>Ol?(Be.h/2-f.y)/f.dy:f.dy<-Ol?(-Be.h/2-f.y)/f.dy:1e9;p=Math.max(0,Math.min(b,M)),m=!0}let g={...f};if(Ka(f,p),f.mask&&(f.mask={...f.mask,B:f.mask.B+p*f.mask.D}),f.kind==="thz"&&(f.airL=(f.airL||0)+p),s.push({r0:g,x2:f.x,y2:f.y,L:p,n:1,edge:m}),m){f.P>.001&&f.kind!=="thz"&&c.push(f);continue}f.depth++;let _=y.q,S={s:y.s,cos:y.c,front:y.c<0,tag:_.tag,nx:_.nx,ny:_.ny,ux:_.ux,uy:_.uy};if(l.push({x:f.x,y:f.y,v:f.v,P:f.P,lam:f.lam,w:pe(f),el:_.el,tag:_.tag,nx:_.nx,ny:_.ny,front:S.front}),_.tag==="body")continue;let v=ge[_.el.type];v.defer?(a.has(_.el.id)||a.set(_.el.id,{el:_.el,hits:[]}),a.get(_.el.id).hits.push({r:{...f},h:S})):v.hit(f,_.el,S,u)}return{beams:s,dets:r,spots:l,lost:c}}var dx=1602e-22,fx=138e-25*295;function px(n,t){let e=n==="InGaAs"?[[850,.1],[900,.3],[1e3,.65],[1100,.75],[1700,1]]:[[350,.1],[400,.18],[450,.25],[500,.31],[600,.42],[700,.5],[800,.57],[900,.62],[980,.6],[1050,.3],[1100,.05],[1150,0]];if(t<e[0][0])return t<e[0][0]-60?0:e[0][1]*.3;for(let i=1;i<e.length;i++)if(t<=e[i][0])return e[i-1][1]+(e[i][1]-e[i-1][1])*(t-e[i-1][0])/(e[i][0]-e[i-1][0]);return 0}function Lu(n,t,e=()=>1){let i=0,s=n.length,r=n.map(a=>os(t,a.s,a.v,pe(a.r)));for(let a=0;a<s;a++)i+=n[a].r.P*r[a]*e(n[a].r.lam);for(let a=0;a<s;a++)for(let o=a+1;o<s;o++){let l=n[a],c=n[o],h=vu(l.r,c.r);if(vt.abs(h)<1e-6)continue;let u=vt.mul(Yr(l.r,l.s,l.sl,c.r,c.s,c.sl),Yr(l.r,l.v,l.sv,c.r,c.v,c.sv)),d=fr(l.r)-fr(c.r),f=vt.mul(vt.mul(vt.mul(h,u),bu(l.r.J,c.r.J)),[Math.cos(d),Math.sin(d)]);i+=2*Math.sqrt(l.r.P*c.r.P*r[a]*r[o])*f[0]*e(l.r.lam)}return Math.max(0,i)}function Np(n,t,e,i){let s=new Float32Array(e*i),r=2*t/e,a=n.slice().sort((u,d)=>d.r.P-u.r.P).slice(0,5).map(u=>{let d=pe(u.r),f=$r(u.r),p=2*Math.PI/dn(u.r.lam);return{...u,w:d,R:f,k:p,A:Math.sqrt(2*u.r.P/Math.PI)/d,ph:fr(u.r)}}),o=[];for(let u=0;u<a.length;u++)for(let d=u+1;d<a.length;d++){let f=vt.mul(vu(a[u].r,a[d].r),bu(a[u].r.J,a[d].r.J));vt.abs(f)>1e-4&&o.push([u,d,f])}if(a[0]?.r.mask){let u=a[0],d=u.r.mask,f=Math.max(.001,Math.abs(d.B)),p=dn(u.r.lam),y=Math.PI/(p*f),m=new Float64Array(e),g=Math.hypot(d.h,p*f/(Math.PI*d.h)*1.1);for(let S=0;S<e;S++){let v=0;for(let b=0;b<5;b++){let M=(S+(b+.5)/5-e/2)*r-u.s,x=y*d.a*M,T=y*d.d*M,I=Math.abs(x)<1e-6?1:(Math.sin(x)/x)**2,P=Math.sin(T),D=Math.abs(P)<1e-6?1:(Math.sin(d.n*T)/(d.n*P))**2;v+=I*D/5}m[S]=v}let _=u.r.P*d.n*d.a/(p*f)*Math.SQRT2/(Math.sqrt(Math.PI)*g);for(let S=0;S<i;S++){let v=(i/2-S-.5)*r-u.v,b=_*Math.exp(-2*v*v/(g*g));for(let M=0;M<e;M++)s[S*e+M]=b*m[M]}return s}let l=a.length,c=new Float64Array(l),h=new Float64Array(l);for(let u=0;u<i;u++)for(let d=0;d<e;d++){let f=(d+.5-e/2)*r,p=(i/2-u-.5)*r,y=0;for(let m=0;m<l;m++){let g=a[m],_=f-g.s,S=p-g.v,v=_*_+S*S;c[m]=g.A*Math.exp(-v/(g.w*g.w)),h[m]=g.ph+g.k*(v/(2*g.R)+g.sl*_+g.sv*S),y+=c[m]*c[m]}for(let[m,g,_]of o){let S=h[m]-h[g];y+=2*c[m]*c[g]*(_[0]*Math.cos(S)-_[1]*Math.sin(S))}s[u*e+d]=y}return s}function kp(n,t,e,i,s=.9){let r=new Float64Array(i),a=new Map;for(let o of n){let l=o.r.coh;a.has(l)||a.set(l,[]),a.get(l).push(o)}for(let o of a.values()){let l=o[0].r,c=2*Math.PI*tn/dn(l.lam);for(let h=0;h<i;h++){let u=t+(e-t)*(h+.5)/i;if(!l.tau||l.bw===10){let m=l.bw?Math.hypot(l.bw*(l.bw===10?.9:.6),s):s,g=Math.exp(-(((u-l.lam)/m)**2));if(g>1e-9)for(let _ of o)r[h]+=_.r.P*g/m;continue}if(l.tau>1e5){let m=Math.exp(-(((u-l.lam)/s)**2));for(let g of o)r[h]+=g.r.P*m/s;continue}let d=2*Math.PI*tn/dn(u)-c,f=Math.exp(-(d*d)*l.tau*l.tau/(4*Math.LN2));if(f<1e-9)continue;let p=0,y=0;for(let m of o){let g=fr(m.r)+d*(m.r.gl-l.gl)/tn+m.r.gdd/2*d*d,_=Math.sqrt(m.r.P*f);p+=_*Math.cos(g),y+=_*Math.sin(g)}r[h]+=(p*p+y*y)*l.tau/40}}return r}var mx=n=>n>850||n<300?0:n<420?.06+.02*(n-300)/120:.08*Math.exp(-(((n-420)/190)**2)),Du=n=>n.type==="apd"?n.p.M:n.type==="pmt"?1e6*(n.p.kv/1e3)**7:1,Nu=(n,t)=>{let e=n.p.G||1;return n.type==="pyro"?2e3*e:(n.type==="pmt"?mx(t):px(n.p.m||"Silicon",t))*Du(n)*n.p.R*e},vr=n=>{let t=ge[n.type].band||Math.min(1/(2*Math.PI*n.p.R*5e-12),2e7);return n.p.lp?1/Math.hypot(1/t,1/n.p.lp):t};function _r(n,t,e,i,s=t){let r=n.p.G||1,a=1/(1+(e/vr(n))**2),o=1+300/Math.max(e,.05),l=1e-13*(1+4e3/Math.max(e,.05));if(n.type==="pyro")return(9e-14*o+l*s*s/(r*r))*a*r*r;let c=n.p.R,h=Du(n),u=n.type==="apd"?.03*h+.97*(2-1/h):n.type==="pmt"?1.3:1,d=n.type==="pmt"?2e-16:n.type==="apd"?2e-12:1e-11,f=Math.abs(t)/(c*r*h)+d+(i.lights?4e-7*(n.type==="pmt"?.15:1):0);return((4*fx*c+2*dx*f*h*h*u*c*c)*a+12e-9**2*o)*r*r+l*s*s*a}var Us=(n,t)=>!t.lights||n.type==="pyro"?0:4e-7*(n.type==="pmt"?.15:1)*Du(n)*n.p.R*(n.p.G||1);function ro(n,t){let e=n.filter(a=>a.type==="chopper").slice(0,2),i=[];for(let a=0;a<1<<e.length;a++){let o=new Set(e.filter((l,c)=>!(a>>c&1)).map(l=>l.id));i.push({m:a,T:Bl(n,t,o)})}let s=i[i.length-1].T,r={};for(let a of n){let o=ge[a.type];if(!o.det)continue;let l=o.volt?c=>Nu(a,c):()=>1;r[a.id]={el:a,v:i.map(c=>{let h=c.T.dets.get(a.id)||[];return h.length?Lu(h,o.det,l):0}),hits:s.dets.get(a.id)||[]}}return{open:s,det:r,choppers:e,states:i}}var Up=n=>Vt(n,-10,10),br=(n,t,e)=>{let i=n.det[t];if(!i)return 0;let s=i.v.reduce((r,a)=>r+a,0)/i.v.length;return wn(i.el)?Up(s+(e?Us(i.el,e):0)):s};function Lp(n,t,e,i){let s=n.det[t],r=n.choppers.findIndex(d=>d.id===e);if(!s||r<0)return{X:0,V:0};let a=0,o=0,l=s.v.length/2,c=Us(s.el,i);s.v.forEach((d,f)=>{let p=Up(d+c);f>>r&1?a+=p/l:o+=p/l});let h=n.choppers[r].p.f,u=1/Math.sqrt(1+(h/vr(s.el))**2);return{X:(a-o)*Math.SQRT2/Math.PI*u,V:(a+o)/2,f:h}}function zl(n,t,e){let i=n.det[t.a],s=Lp(n,t.a,t.ref,e);if(!i||!wn(i.el)||!s.f)return null;let r=t.b&&wn(n.det[t.b]?.el)?n.det[t.b]:null,a=r?Lp(n,t.b,t.ref,e):{X:0,V:0},o=_r(i.el,s.V,s.f,e,s.V-a.V)+(r?_r(r.el,a.V,s.f,e,0):0);return{X:s.X-a.X,s:Math.sqrt(o/(4*t.tau)),pick:Math.abs(Dp(i,e,s.f,t.tau)-(r?Dp(r,e,s.f,t.tau):0)),f:s.f,V:s.V}}function Dp(n,t,e,i){let s=0,r=a=>1/(1+(2*Math.PI*i*a)**2);for(let[a,o]of[[50,2e-4],[100,.35*Us(n.el,t)],[150,7e-5],[200,.1*Us(n.el,t)]])s+=o/Math.SQRT2*r(e-a);return s}var lt=(n,t,e,i,s=0,r={},a=t)=>({type:n,id:t,x:e,y:i,a:s,p:r,label:a}),Tn=(n,t,e)=>Math.abs(n-t)<=e,Gl=(n,t,e)=>{let i=[t[0]-n[0],t[1]-n[1]],s=[e[0]-t[0],e[1]-t[1]],r=Math.hypot(...i),a=Math.hypot(...s);return Math.atan2(s[1]/a-i[1]/r,s[0]/a-i[0]/r)*180/Math.PI},gx=n=>[lt("fs","laser",-560,-350,0,{P:600,tau:100},"fs laser"),lt("bs","BS",-350,-350,135,{R:95},"95% pump"),lt("retro","delay",-337.5,-37.5,-90,{pos:50},"Delay"),lt("mirror","M1",-325,-200,45),lt("chopper","chop",-250,-200,0,{f:1370},"Chopper"),lt("lens","L1",-150,-200,0,{f:100},"f = 100"),lt("emitter","emitter",-50,-200,0,{},"Emitter"),lt("oap","P1",0,-200,135,{f:50}),lt("wafer","sample",0,-112.5,90,n,"Pellet"),lt("oap","P2",0,-25,-45,{f:150}),lt("ito","ITO",75,-25,135,{},"ITO"),lt("mirror","M2",275,-350,135),lt("mirror","M3",275,-250,225),lt("mirror","M4",75,-250,45),lt("lens","L2",75,-100,90,{f:150},"f = 150"),lt("eo","crystal",75,50,90,{},"Detector"),lt("qwp","QWP",75,125,90,{t:45},"\u03BB/4"),lt("pbs","PBS",75,200,-45,{},"Cube"),lt("pd","A",75,325,270,{R:1e3},"A"),lt("pd","B",225,200,180,{R:1e3},"B")],Fp=[0,0],ao=[-450,250],ku=[300,-500/3],Hl=[-300,-160],Uu=[300,160],Fu=[-150,350],Ou=[105,-245],Op=[{id:"isolator",g:"beams",name:"A one-way street for light",time:"4 min",intro:"Light reflected back into a laser disturbs it, and can even destroy it. An isolator lets light go out and does not let it come back. It works because of a crystal in a magnet, the Faraday rotator. Here the mirror at the end sends everything back.",els:[lt("hene","laser",-450,0,0,{pol:0,P:2},"HeNe"),lt("bs","BS",-225,0,45,{R:50},"50:50"),lt("pol","P1",-100,0,0,{t:0},"Polariser 1"),lt("faraday","FR",0,0,0,{t:0},"Faraday"),lt("pol","P2",100,0,0,{t:0},"Polariser 2"),lt("mirror","M",225,0,180,{},"Mirror"),lt("meter","back",-225,200,270,{},"Comes back")],inst:{open:["meter"],meter:{d:"back"}},steps:[{t:"The magnet is off (rotation 0\xB0). Read how much light comes back.",ok:n=>n.time>4},{t:"Set the rotation of <b>Faraday</b> to 45\xB0. Now polariser 2 stops half of the light: turn it to 45\xB0 too.",ok:n=>Tn(n.p("FR","t"),45,1)&&Tn(n.p("P2","t"),45,1)},{t:"Look at the meter: less than 1% of the light comes back, although it goes out as before.",hint:"Going back, the Faraday turns the light by another 45\xB0 in the same sense: 90\xB0 in all. Polariser 1 stops it.",ok:n=>n.P("back")<12e-6&&n.hits("back").length>0},{t:"Try the wrong sign: polariser 2 at \u221245\xB0. Now light cannot even go out.",ok:n=>Tn(n.p("P2","t"),-45,1)},{t:"Put it back at 45\xB0, and use a <b>Half-wave plate</b> at 22.5\xB0 in place of the Faraday. It turns by 45\xB0 too, but coming back it undoes what it did.",ok:n=>!n.has("faraday")&&n.has("hwp")&&n.P("back")>1e-4}],see:"A wave plate, a lens, a mirror: light can always go back the way it came. Only a magnet breaks this rule, because the magnetic field does not care where the light is going.",course:null},{id:"fibre",g:"beams",name:"Put light into a fibre",time:"6 min",tag:"A game of patience",intro:"The core of a single-mode fibre is 5 \xB5m wide, one tenth of a hair. The light must arrive there centred, straight and with the right size. Two mirrors, four knobs, and a lot of patience: every optics student has lost an afternoon on this.",els:[lt("hene","laser",-500,100,0,{P:2},"HeNe"),lt("mirror","M1",-175,100,135,{fine:3.1,tip:-2.4}),lt("mirror","M2",-175,275,-45,{fine:.9,tip:-1.2}),lt("objective","obj",0,275,0,{m:20},"20\xD7"),lt("fibin","in",9,275,180,{type:"Multimode",pos:.12},"Fibre in"),lt("fibout","out",175,100,0,{},"Fibre out"),lt("meter","meter",375,100,180,{},"Power")],inst:{open:["meter"],meter:{d:"meter"}},steps:[{t:"Start easy: the fibre is <b>multimode</b>, with a wide core. Turn the knobs of M1 and M2 until at least 60% of the light goes in.",hint:"Always the same dance: turn one knob to the maximum, then the other. Horizontal and vertical are independent. The panel of the fibre input shows the percentage.",ok:n=>n.el("in").info?.eta>.6},{t:"Now the real one: change the core of the fibre input to <b>Single mode</b>.",ok:n=>n.p("in","type")==="Single mode"},{t:"Get 10%. Knobs of M2 first, they move the spot; use small steps.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.1},{t:"Move the <b>Slide</b> of the fibre until the tip is exactly in the focus, and touch the knobs again. Get more than 65%.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.65},{t:"Open the menu \u22EF and choose <b>Bump into the table</b>. You know what to do.",ok:n=>n.p("in","type")==="Single mode"&&n.el("in").info?.eta>.5&&n.flag.bump}],see:"What enters is not decided by the core like a hole, but by how similar the spot is to the wave that the fibre can carry: position, angle and width. With a 40\xD7 objective the spot would be smaller, and not necessarily better.",course:null},{id:"slits",g:"waves",name:"Two slits, one photon at a time",time:"5 min",tag:"The most beautiful experiment",intro:"Behind two slits light makes bands, because two waves add and cancel. So far, waves. But then you take away almost all the light, until the photons arrive one by one, each alone in the lab. And the bands come back.",els:[lt("hene","laser",-600,0,0,{P:2},"HeNe"),lt("nd","ND",-400,0,0,{od:0},"Grey filter"),lt("slits","slits",-300,0,0,{n:2,a:40,d:200},"Two slits"),lt("cam","cam",500,0,180,{},"Camera")],inst:{open:["cam"],cam:{d:"cam"}},steps:[{t:"Look at the camera. The bands are 2.5 mm apart: wavelength \xD7 distance \xF7 distance between the slits.",ok:n=>n.time>5},{t:"Put the slits at 400 \xB5m from each other. The bands become twice as narrow.",ok:n=>Tn(n.p("slits","d"),400,5)},{t:"Go back to 200 \xB5m, then try <b>1</b> slit, and then <b>6</b>. More slits make the bright lines thinner: this is how a grating is born.",ok:n=>n.p("slits","n")===6},{t:"Two slits again. Set the grey filter to <b>OD 11</b> and the camera to <b>One photon at a time</b>. The first ones seem to fall anywhere.",ok:n=>n.p("slits","n")===2&&n.p("ND","od")>=10.5&&n.p("cam","mode")!=="Picture"&&n.photons>20},{t:"Wait until 5000 photons have arrived.",ok:n=>n.p("slits","n")===2&&n.photons>5e3&&n.p("ND","od")>=10.5}],see:"Each photon is found in one point, and yet each one \u201Cknows\u201D about both slits: with one slit closed it would fall also where now it never falls. The wave is not made by many photons together. It is the probability of each one.",course:"Semiconductor Photonics, chapter 3"},{id:"coherence",g:"waves",name:"A lamp that interferes",time:"4 min",intro:"The same interferometer as before, but with an LED. Its light stays in step for only a few micrometres, so there are fringes only when the two arms are equal within that distance. This is a disadvantage that became an instrument: it is how the eye doctor sees the layers of your retina.",els:[lt("led","laser",-400,0,0,{lam:520,dl:30,P:1.5},"LED"),lt("bs","BS",0,0,45,{},"50:50"),lt("mirror","M1",200,0,180),lt("piezo","M2",0,-200,90,{},"M2 piezo"),lt("pd","PD",0,200,270,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"M2",k:"pz",a:-8,b:8,n:1600,src:"dc",d:"PD",fast:1}},steps:[{t:"Start the scan. A small packet of fringes, and nothing on the two sides.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done},{t:"Press <b>Spectrum</b>. The computer turns the fringes into the colours of the LED: you have built a Fourier spectrometer.",ok:n=>n.flag.fft},{t:"Point at the peak and read it, in 1/\xB5m. One fringe is half a wavelength, so the wavelength is 2 divided by that number. How much is it?",ask:{unit:"nm",ok:n=>Tn(n,520,14),no:"Not yet. For example 4.00 per \xB5m would be 2/4.00 = 0.500 \xB5m = 500 nm."}},{t:"Make the LED three times narrower: width <b>10 nm</b>. Scan again: the packet is three times longer.",ok:n=>Tn(n.p("laser","dl"),10,1)&&n.scan&&n.scan.done&&n.scan.src.dl<=11}],see:"Coherence length and width of the spectrum are the same thing seen from two sides: \u03BB\xB2/\u0394\u03BB. For 30 nm it is 9 \xB5m of path, for a HeNe it is tens of centimetres.",course:null},{id:"fabry",g:"waves",name:"The hidden notes of a laser",time:"5 min",intro:"A HeNe looks like one pure colour, but it plays three notes at the same time, so near that no spectrometer separates them. A Fabry-Perot cavity can: it lets light through only when a whole number of half waves fits between its mirrors.",els:[lt("hene","laser",-425,0,0,{P:2},"HeNe"),lt("etalon","FP",-50,0,0,{d:50,R:98.5},"Fabry-Perot"),lt("pd","PD",225,0,180,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"FP",k:"pz",a:0,b:.7,n:1500,src:"dc",d:"PD",fast:1}},steps:[{t:"Start the scan: the piezo moves one mirror by 0.7 \xB5m. You see a group of three peaks, and then the same group again.",ok:n=>n.scan&&n.scan.el==="FP"&&n.scan.done},{t:"The group repeats every half wavelength (0.316 \xB5m), which for a cavity of 50 mm means 2998 MHz. Press on a peak, move to the next one, read \u0394, and compute the distance between two neighbours in MHz.",hint:"\u0394 \xF7 0.3164 \xD7 2998.",ask:{unit:"MHz",ok:n=>Tn(n,687,45),no:"Not yet. Measure between two peaks of the same group: \u0394 is about 0.07 \xB5m."}},{t:"Those are the modes of the laser: c/2L with L the length of its tube. From 687 MHz, how long is the tube?",hint:"L = c/(2 \xD7 687 MHz) = 3\xB710\u2078 / 1.374\xB710\u2079 m.",ask:{unit:"cm",ok:n=>Tn(n,21.8,1),no:"Not yet: L = c / (2 \xD7 687 MHz), in centimetres."}},{t:"Use worse mirrors: reflection <b>90%</b>. Scan again. The peaks melt into one.",ok:n=>Tn(n.p("FP","R"),90,1.5)&&n.scan&&n.scan.done&&n.scan.src.R<92}],see:"Better mirrors, thinner peaks: the number of bounces is what counts, and it is called finesse. Two such mirrors with a medium that amplifies in between are a laser.",course:"Semiconductor Photonics, chapter 8"},{id:"noise",g:"detect",name:"Listen to the noise",time:"4 min",intro:"The spectrum analyser shows how much noise there is at each frequency. It is the map you need before choosing where to put your signal.",els:[lt("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),lt("nd","ND",-175,0,0,{od:4},"OD 4"),lt("chopper","chop",-50,0,0,{f:130},"Chopper"),lt("pd","PD",150,0,180,{R:1e6},"PD")],env:{lights:!0},inst:{open:["sa","lock"],sa:{a:"PD"},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Find the lamps: a line at 100 Hz, and its multiples. Then find the chopper, at 130 Hz.",ok:n=>n.time>8},{t:"The chopper is too near to the lamps. Move it above 1000 Hz, where nobody disturbs it. Watch S/N on the lock-in.",ok:n=>n.p("chop","f")>1e3&&n.p("chop","f")%50>4},{t:"Switch off the <b>lights</b> of the room. The lines disappear, and the floor goes down too: also the steady light of the lamps made noise.",ok:n=>!n.env.lights},{t:"Now the floor is the thermal noise of the resistor. Put <b>10 M\u03A9</b>: the noise grows by \u221A10, the signal by 10.",hint:"But look on the right: the photodiode has become slow, and the curve falls.",ok:n=>n.p("PD","R")===1e7},{t:"How many nV/\u221AHz does a 1 M\u03A9 resistor give at room temperature?",hint:"The root of 4kTR. One k\u03A9 gives 4 nV/\u221AHz, and it goes with the square root.",ask:{unit:"nV/\u221AHz",ok:n=>Tn(n,127,9),no:"Not yet: 4 nV/\u221AHz \xD7 \u221A1000."}}],see:"On the left the 1/f noise, in the middle the lines of the mains, on the right the end of the bandwidth. The good place is a quiet valley: a few kHz, far from every multiple of 50 Hz.",course:"Photonics and Radiometry, chapter 6. Electronics from zero, chapter 10"},{id:"faint",g:"detect",name:"The faintest light",time:"4 min",intro:"Five picowatts: ten million photons per second, a star seen by naked eye. A photodiode must add its own amplifier, which makes noise. A photomultiplier multiplies the electrons before the noise can arrive.",els:[lt("diode","laser",-450,0,0,{lam:500,P:1},"Diode 500"),lt("nd","ND",-300,0,0,{od:8},"OD 8"),lt("chopper","chop",-175,0,0,{f:370},"Chopper"),lt("bs","BS",-25,0,45,{},"50:50"),lt("pmt","PMT",225,0,180,{kv:800,R:1e4},"PMT"),lt("pd","PD",-25,-200,90,{R:1e7},"Photodiode")],inst:{open:["lock","scope"],scope:{a:"PMT",b:"PD",tdiv:.001,va:.001,vb:.001},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Read S/N on the lock-in with the photodiode as input.",ok:n=>n.time>5},{t:"Change <b>Input A</b> to the PMT. Same light, much better S/N.",ok:n=>n.inst.lock.a==="PMT"},{t:"Raise the high voltage to 1000 V. The signal grows five times, but S/N stays the same: now the noise is that of the photons themselves.",ok:n=>n.p("PMT","kv")>=990},{t:"Do the thing you must never do: switch on the <b>lights</b> with the PMT open.",ok:n=>n.env.lights},{t:"Lights off. Change the colour of the laser to <b>900 nm</b>: now the PMT is blind, and the photodiode wins.",ok:n=>!n.env.lights&&n.p("laser","lam")>=880}],see:"Lots of light: photodiode. Very little light, visible: photomultiplier. In between, or in the near infrared: avalanche photodiode. Try it: it is on the shelf.",course:"Photonics and Radiometry, chapters 8 and 10"},{id:"speed",g:"pulses",name:"Measure the speed of light",time:"4 min",intro:"Galileo tried with two lanterns on two hills. You have a pulse of 100 femtoseconds, a photodiode that answers in a fifth of a nanosecond, and a table: it is enough.",els:[lt("fs","laser",-550,0,0,{P:4,tau:100},"fs laser"),lt("bs","BS",-300,0,45,{},"50:50"),lt("fast","near",-112,0,180,{},"Near"),lt("mirror","M1",-300,-350,45),lt("mirror","M2",600,-350,135),lt("mirror","M3",600,300,225),lt("fast","far",0,300,0,{},"Far")],inst:{open:["scope"],scope:{a:"near",b:"far",tdiv:2e-9,va:.5,vb:.5}},steps:[{t:"The yellow pulse goes straight to the near photodiode, the blue one makes the long tour. The laser gives one every 12.5 ns.",ok:n=>n.time>5},{t:"On the scope press on the yellow peak and move to the first blue one. How long is the delay?",ask:{unit:"ns",ok:n=>Tn(n,7.67,.35),no:"Not yet. Press on the first yellow peak, then move to the blue peak that follows, and read \u0394t."}},{t:"The long way is <b>2.300 m</b> longer. So the speed of light is\u2026",ask:{unit:"\xD7 10\u2078 m/s",ok:n=>Tn(n,3,.15),no:"Not yet: 2.300 m divided by the delay in seconds."}},{t:"Move the mirrors M2 and M3 to the left by 150 mm. The path becomes 300 mm shorter: how much earlier does the pulse arrive?",hint:"Light travels 30 cm in one nanosecond. It is the most useful number of an ultrafast lab.",ok:n=>Tn(n.el("M2").x,450,8)&&Tn(n.el("M3").x,450,8)}],see:"One nanosecond is 30 cm, one picosecond 0.3 mm, one femtosecond 0.3 \xB5m. So a slide that moves by micrometres is a clock with femtosecond precision.",course:null},{id:"amplify",g:"pulses",name:"Amplify a pulse",time:"5 min",intro:"Titanium-sapphire is a pink crystal. A green laser fills it with energy, and the red pulse that crosses it takes the energy away. One crossing is not enough, so the beam is sent through three times: a multipass amplifier, like those inside the big lasers.",els:[lt("fs","laser",ao[0],ao[1],Math.atan2(-ao[1],-ao[0])*57.29578,{P:5,tau:100},"fs laser"),lt("green","pump",-560,0,0,{P:0},"Green pump"),lt("tisa","TiSa",0,0,0,{},"Ti:sapphire"),lt("block","dump",200,0,180,{},"Dump"),lt("mirror","M1",...ku,Gl(ao,ku,Hl)),lt("mirror","M2",...Hl,Gl(ku,Hl,Fp)),lt("mirror","M3",...Uu,Gl(Hl,Uu,Fu)),lt("mirror","M4",...Fu,Gl(Uu,Fu,Fp)),lt("meter","meter",...Ou,Math.atan2(-Ou[1],-Ou[0])*57.29578,{},"Amplified")],inst:{open:["meter","scan"],meter:{d:"meter"},scan:{el:"pump",k:"P",a:0,b:6e3,n:60,src:"dc",d:"meter"}},steps:[{t:"Follow the red beam: it crosses the crystal three times, always from another side. With the pump off, about 5 mW arrive.",ok:n=>n.time>6},{t:"Give power to the <b>green pump</b>: 5 W. Look at the meter.",ok:n=>n.p("pump","P")>=4900&&n.P("meter")>.05},{t:"Scan the pump from 0 to 6 W. The curve bends upwards: the gain is an exponential.",ok:n=>n.scan&&n.scan.el==="pump"&&n.scan.done},{t:"Now put a strong seed: <b>500 mW</b> from the fs laser. You take out much more energy, but it is multiplied by a much smaller number.",ok:n=>n.p("laser","P")>=480&&n.p("pump","P")>=4900},{t:"Move the mirror M4 a little (its knobs) and see how the third crossing is lost: the red and the green must overlap in the crystal.",ok:n=>Math.abs(n.p("M4","fine"))>3||Math.abs(n.p("M4","tip"))>3}],see:"Small seed: the gain is large and the crystal remains full. Large seed: it empties the crystal, and the gain saturates. A real amplifier does the first at the beginning and the second at the end. The pulse is stretched before and compressed after, or it would destroy the crystal: that trick was worth a Nobel prize.",course:"Semiconductor Photonics, chapter 8"},{id:"opa",g:"pulses",name:"Any colour you want",time:"8 min",tag:"For experts",intro:"Lasers have the colour that nature gave them. This machine takes a red pulse and gives you the colour you ask for. One part becomes white light in a sapphire plate, the other becomes blue in a BBO, and in the last crystal the blue gives its energy to the colour you choose. But only if the two pulses arrive together.",els:[lt("amp","laser",-575,-200,0,{P:600,tau:50},"Amplified fs"),lt("bs","BS",-375,-200,135,{R:5},"5%"),lt("nd","ND",-375,-150,90,{od:3},"Grey filter"),lt("lens","LA",-375,-100,90,{f:100},"f = 100"),lt("wlg","WL",-375,0,90,{},"Sapphire"),lt("lens","LB",-375,100,90,{f:100},"f = 100 "),lt("piezo","MW",-375,200,-45,{pos:0},"M stage"),lt("bbo","BBO",-250,-200,0,{},"BBO"),lt("dich","D1",-125,-200,135,{cut:600},"Dichroic 1"),lt("block","dump",50,-200,180,{},"Dump"),lt("glass","G",-125,-50,90,{g:"Fused silica",d:2},"Glass"),lt("dich","D2",-125,200,-45,{cut:425},"Dichroic 2"),lt("block","dump2",-125,325,270,{},"Dump"),lt("opa","OPA",0,200,0,{lam:600},"OPA"),lt("edge","F1",100,200,0,{m:"Longer waves",c:430},"> 430"),lt("edge","F2",175,200,0,{m:"Shorter waves",c:765},"< 765"),lt("bs","BS2",262.5,200,45,{},"50:50"),lt("meter","meter",262.5,25,90,{},"Power"),lt("spec","spec",425,200,180,{},"Spectrum")],inst:{open:["spec","scan"],spec:{d:"spec"},scan:{el:"MW",k:"pos",a:-.3,b:.3,n:240,src:"dc",d:"meter"},meter:{d:"meter"}},steps:[{t:"Make white light: open the <b>grey filter</b> slowly, until the spectrum lights up. Not too much, or the sapphire burns.",hint:"Between OD 1.5 and OD 1.",ok:n=>n.el("WL").info?.state==="white"},{t:"The blue is ready. Now find when the two pulses arrive together: scan the <b>M stage</b> from \u22120.3 to 0.3 mm and record the power.",ok:n=>n.scan&&n.scan.el==="MW"&&n.scan.done},{t:"Put the stage at the position of the peak. A strong yellow beam appears.",hint:"Point at the peak in the recorder, read the position, and write it in the panel of M stage.",ok:n=>n.el("OPA").info?.out>.005},{t:"Now play: turn the <b>OPA</b> crystal to 680 nm. The beam becomes red.",ok:n=>n.el("OPA").info?.out>.002&&n.p("OPA","lam")>=665},{t:"Ask for green, <b>520 nm</b>. Almost nothing comes. Move the M stage by one or two hundredths of a millimetre and the green appears.",hint:"In the glass red runs faster than green, so each colour arrives at its own time. The panel of the OPA tells you who is late.",ok:n=>n.el("OPA").info?.out>.004&&n.p("OPA","lam")<=535}],see:"One photon at 400 nm breaks into two: 600 and 1200 nm, for example. The sum of their energies is always the same. This is an optical parametric amplifier, and every ultrafast lab has one.",course:null},{id:"bottle",g:"matter",name:"How much dye is in the bottle?",time:"4 min",intro:"White light goes through a coloured liquid and some colours do not come out. From how much is missing you know how much dye there is, without opening the bottle. This is the most common measurement in all the laboratories of the world.",els:[lt("white","laser",-400,0,0,{},"White"),lt("cuvette","bottle",-100,0,0,{dye:"Blue dye",c:0},"Bottle"),lt("spec","spec",175,0,180,{},"Spectrometer")],inst:{open:["spec"],spec:{d:"spec",l0:400,l1:720}},steps:[{t:"The bottle contains only water (concentration 0). Press <b>Set reference</b>, then <b>Absorbance</b>.",ok:n=>n.flag.ref&&n.inst.spec.mode==="abs"},{t:"Put 10 \xB5M of blue dye. Point at the peak: at which wavelength is it?",ask:{unit:"nm",ok:n=>Tn(n,664,6)}},{t:"Now the unknown: choose <b>Mystery bottle</b>. Same dye, unknown concentration. How many \xB5M?",hint:"The absorbance is proportional to the concentration. At 10 \xB5M the peak was about 0.77.",ask:{unit:"\xB5M",ok:n=>Tn(n,6.2,.3),no:"Not yet: peak of the mystery \xF7 peak at 10 \xB5M \xD7 10."}},{t:"Try the <b>gold nanoparticles</b>: red, although gold is yellow. Then <b>Fluorescein</b> with the spectrometer on one side: the light that comes out there is new light.",hint:"Turn the spectrometer and put it above or below the bottle. Press Absorbance again to go back to the plain spectrum.",ok:n=>n.p("bottle","dye")==="Fluorescein"&&n.hits("spec").some(t=>t.r.lam===520)&&!n.hits("spec").some(t=>t.r.lam===415)}],see:"Absorbance is a logarithm: 1 means that one tenth of the light comes out, 2 one hundredth. With the logarithm, two bottles in a row simply add: this is the law of Beer and Lambert.",course:null},{id:"oxide",g:"matter",name:"The thickness of a colour",time:"5 min",tag:"White-light reflectance, like at RARA",intro:"A silicon chip covered with 300 nm of glass is blue, with 200 nm it is gold. The light reflected on top and the light reflected below interfere, and the colour tells the thickness. No ruler could measure it.",els:[lt("white","laser",-400,-50,0,{pol:90},"White"),lt("oxide","chip",0,-50,135,{s:"Known thickness",d:0},"Chip"),lt("spec","spec",0,175,270,{},"Spectrometer")],inst:{open:["spec"],spec:{d:"spec",l0:405,l1:705}},steps:[{t:"The chip is bare silicon (0 nm). Press <b>Set reference</b> and then <b>Ratio</b>: a flat line at 1.",ok:n=>n.flag.ref&&n.inst.spec.mode==="ratio"},{t:"Put 300 nm of oxide, then go slowly up to 800 nm. The hollow moves to the red, and new ones arrive from the blue.",ok:n=>n.p("chip","d")>=780},{t:"Choose <b>Mystery chip</b> and press <b>Hold curve</b>: the grey line stays on the screen.",ok:n=>n.p("chip","s")==="Mystery chip"&&n.held},{t:"Go back to <b>Known thickness</b> and change it until your curve lies on the grey one. How many nanometres?",hint:"It is between 350 and 500 nm. Look where the lowest point is.",ask:{unit:"nm",ok:n=>Tn(n,412,12),no:"Not yet. When the two lines are the same, read the thickness in the panel."}}],see:"You have just done a fit by hand. The computer of a real instrument does the same: it changes the thickness in the formula until the calculated curve lies on the measured one.",course:"Photonics and Radiometry, chapter 11"},{id:"powder",g:"matter",name:"Name that powder",time:"5 min",tag:"THz fingerprints",intro:"Two white powders that look the same. In THz light they are very different, because each molecule has its own slow vibrations. The same idea is used to look inside envelopes without opening them.",els:gx({m:"Plain plastic",d:2}),inst:{open:["scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:50.5,b:46,n:500,src:"lock",d:"A",ps:1,flip:1}},steps:[{t:"In the beam there is a pellet of plain plastic. Scan, then press <b>Keep</b>: it is your reference.",ok:n=>n.flag.keep},{t:"Change the material of the <b>Pellet</b> to <b>Mystery powder</b> and scan again. After the wave, the molecules go on ringing.",ok:n=>n.p("sample","m")==="Mystery powder"&&n.scan&&n.scan.done&&n.scan.src.m==="Mystery powder"},{t:"Press <b>Spectrum</b>. The missing frequencies are the fingerprint. Where is the lowest one?",ask:{unit:"THz",ok:n=>Tn(n,.53,.05),no:"Not yet: compare with the grey curve, and look below 1 THz."}},{t:"On the shelf of materials there are Lactose and Glucose. Which one is it?",hint:"Measure them and compare, or remember: lactose has a famous line at 0.53 THz.",ask:{opts:["Glucose","Lactose"],ok:n=>n==="Lactose",yes:"Right: it was milk sugar.",no:"No. Scan the other one and compare the holes."}}],see:"The lines come from whole molecules that swing in the crystal, so they also change when the crystal changes. This is why THz is used to check the pills in a pharmacy factory.",course:null}];var Ye=(n,t,e,i,s=0,r={},a=t,o={})=>({type:n,id:t,x:e,y:i,a:s,p:r,label:a,...o}),hs=(n,t,e,i,s=0)=>Ye("siwafer",n,0,0,0,{film:t},n,{at:{k:e,id:i,slot:s}}),Bp=(n=100)=>[Ye("fs","laser",-580,150,0,{P:500,tau:80},"fs laser"),Ye("bs","BS",-380,150,135,{R:2},"2% probe"),Ye("mirror","M1",-380,350,315),Ye("slide","slide",-155,312.5,0,{L:200,pos:n},"Long slide"),Ye("mirror","M2",-155+n-100,350,225,{},"M2",{on:{id:"slide",x:0,y:37.5,a:225}}),Ye("mirror","M3",-155+n-100,275,135,{},"M3",{on:{id:"slide",x:0,y:-37.5,a:135}}),Ye("mirror","M4",-330,275,-45),Ye("mirror","M5",-330,12.5,45),Ye("chopper","chop",-100,150,0,{f:1370},"Chopper"),Ye("mirror","M6",100,150,225),Ye("mirror","M7",100,80,135),Ye("mirror","M8",-262.5,80,-45),Ye("mirror","M9",-262.5,-12.5,45),Ye("lens","L1",110,0,0,{f:150},"f = 150"),Ye("holder","holder",260,0,200,{},"Holder"),Ye("pd","PD",68,-190,44.8,{R:1e3},"PD probe"),Ye("block","dump",56,-144,35.2,{},"Dump"),Ye("block","dump2",420,0,180,{},"Dump")],zp=(n,t,e=160)=>({el:"slide",k:"pos",a:n,b:t,n:e,src:"lock",d:"PD",ps:1,zero:100}),Gp=[{id:"arm",g:"robots",name:"First steps with the robot",time:"6 min",tag:"Move wafers, no laser",intro:"A robot arm, two shelves, a few 6 inch silicon wafers. Learn to choose what is in a shelf, to move the arm by hand, to save a position, and then to let it work alone.",els:[Ye("rack","in",-460,0,0,{},"Shelf 1"),Ye("rack","out",460,0,180,{},"Shelf 2"),Ye("robot","robot",0,0,90,{},"Robot"),hs("W1","Bare silicon","rack","in",0),hs("W2","Gold","rack","in",1),hs("W3","Bismuth","rack","in",2)],inst:{open:[]},steps:[{t:"Click <b>Shelf 1</b>. In its panel choose what to put in slot 4 (GaAs, for example). A new wafer appears.",ok:n=>n.has("siwafer")&&n.flag.slot},{t:"Click the <b>Robot</b>. Drag the yellow ball on its hand to move it flat, and the cone to move it up and down.",hint:"The sliders in the panel do the same, and they also turn the hand.",ok:n=>n.flag.hand},{t:"In the panel press <b>Save this position</b>. Then move the arm away and press <b>Go</b>: it comes back alone.",ok:n=>n.flag.saved&&n.flag.went&&n.el("robot").pts?.some(t=>["x","y","z"].every(e=>Math.abs(t.q[e]-n.el("robot").pose[e])<.5))},{t:"Now the program. Press <b>Write it for me</b>: two steps appear, take from Shelf 1 and put in Shelf 2. Press <b>Run</b>.",hint:"You can also build it yourself with Add a step.",ok:n=>n.flag.run&&["W1","W2","W3"].every(t=>n.at(t)?.id==="out")},{t:"Change the program so that it brings all the wafers back to Shelf 1, and run it.",hint:"Swap the two shelves in the menus of the two steps.",ok:n=>["W1","W2","W3"].every(t=>n.at(t)?.id==="in")&&n.flag.program}],see:"The arm has six joints: three bring the wrist to a point, three turn the hand. The program computes the angles of the joints from the place you ask for. This is called inverse kinematics. The hand holds the wafer from below with vacuum, so nothing touches the polished face.",course:null},{id:"slide",g:"robots",name:"A delay with the long slide",time:"6 min",tag:"Pump-probe on a wafer",intro:"A normal delay stage moves by a few centimetres. Here two mirrors stand on a slide with 200 mm of travel: the probe goes there and back, so you can wait up to about 1.3 nanoseconds between pump and probe.",els:[...Bp(100),hs("W1","GaAs","holder","holder")],inst:{open:["lock","scan"],lock:{a:"PD",ref:"chop",tau:.1},scan:zp(99.7,101.8,180)},steps:[{t:"Click the <b>Long slide</b> and move its position. The two mirrors M2 and M3 move with it, and the beam does not move sideways.",hint:"The beam goes in and comes back parallel to the slide. If it were tilted, it would walk away from the sample.",ok:n=>n.on("M2")==="slide"&&Math.abs(n.p("slide","pos")-100)>3},{t:"Start the scan. It moves the slide by 2 mm around time zero: 14 ps in all.",ok:n=>n.scan?.done&&n.scan.el==="slide"&&Math.max(...n.scan.y.map(Math.abs))>0},{t:"The signal does not go back to zero: something slower is still there. Scan again from 98 to 180 mm, with 300 points.",hint:"Write the numbers in the recorder: from 98, to 180.",ok:n=>n.scan?.done&&n.scan.el==="slide"&&Math.abs(n.scan.q.b-n.scan.q.a)>50},{t:"How long does the slow part live? Move the pointer on the curve: find the time after which it has fallen to 37% of its value just after the fast part.",ask:{unit:"ps",ok:n=>n>65&&n<125,yes:"Right: about 90 ps. The electrons and the holes of this GaAs film recombine in that time.",no:"Not yet. Take the height a few picoseconds after zero, multiply it by 0.37, and look where the curve crosses that height."}},{t:"Take any other part, a filter or an iris, and put it on the plate of the slide. Its panel says \u201CStands on: Long slide\u201D.",ok:n=>n.riders?.("slide")>2}],see:"1 mm of slide is 2 mm of path, and light needs 6.67 ps for it. 200 mm are 1.33 ns. In a real lab the difficult part is that the beam must stay on the same point of the sample along the whole travel: a slide that is not straight gives a false decay.",course:"Solid State Physics, Semiconductor Photonics"},{id:"batch",g:"robots",name:"The robot measures the wafers",time:"10 min",tag:"An automatic pump-probe",intro:"Five wafers wait on a shelf. The robot takes one, puts it in the beam, the recorder scans the delay, the robot puts it on the other shelf and takes the next. You only read the curves. One wafer has no name.",els:[...Bp(100),Ye("robot","robot",220,-250,90,{},"Robot"),Ye("rack","in",-230,-250,0,{},"To measure"),Ye("rack","out",655,-250,180,{},"Measured"),hs("W1","Bare silicon","rack","in",0),hs("W2","Gold","rack","in",1),hs("W3","Bismuth","rack","in",2),hs("W4","GaAs","rack","in",3),hs("W5","Unknown A","rack","in",4)],inst:{open:["scan","robot"],lock:{a:"PD",ref:"chop",tau:.1},scan:zp(99.8,101.2,140)},steps:[{t:"Click the <b>Robot</b> and press <b>Write it for me</b>. Read the five steps: take, put, scan, take, put.",ok:n=>n.el("robot").prog?.length>=5},{t:"Press <b>Run</b>. Choose a higher <b>Speed</b> if you don\u2019t want to wait. A curve appears in <b>Wafer results</b> after each scan.",ok:n=>n.results.length>=1},{t:"Wait until all five wafers are on the second shelf.",ok:n=>n.results.length>=5&&["W1","W2","W3","W4","W5"].every(t=>n.at(t)?.id==="out")},{t:"Compare the curve of W5 with the others. What is on it?",ask:{opts:["Bare silicon","Gold","Bismuth","GaAs"],ok:n=>n==="Bismuth",yes:"Right. The oscillation at 2.93 THz is the signature of bismuth: its atoms swing together.",no:"Not that one. Look at the shape in the first picoseconds."}},{t:"Your turn: fill the first shelf again with wafers you choose, change the program or the scan, and run it.",hint:"First empty the second shelf: choose <b>empty</b> in its slots. Unknown B and Unknown C are two more riddles.",ok:n=>n.results.length>=6}],see:"A machine like this measures all night with the same alignment for every wafer, so small differences between samples become visible. The weak point is the position: if a wafer stands half a millimetre further back, time zero moves by a few picoseconds. That is why each curve must show its own time zero.",course:"Semiconductor Photonics"}];var ct=(n,t,e,i,s=0,r={},a=t)=>({type:n,id:t,x:e,y:i,a:s,p:r,label:a}),ni=(n,t,e)=>Math.abs(n-t)<=e,xx=[{id:"first",g:"beams",name:"First light",time:"2 min",tag:"Start here",intro:"A laser, one mirror, one power meter. The mirror points the wrong way: turn it until the beam lands on the meter. This is the first thing everybody does in an optics lab.",els:[ct("hene","laser",-400,125,0,{},"HeNe"),ct("mirror","M1",150,125,200),ct("meter","meter",150,-175,90,{},"Power"),ct("block","dump",425,125,180,{},"Dump")],inst:{open:["meter"],meter:{d:"meter"}},steps:[{t:"Click the mirror <b>M1</b>. A ring appears around it.",ok:n=>n.sel==="M1"||n.P("meter")>1e-4},{t:"Drag the yellow handle on the ring to turn the mirror, until the beam goes to the meter.",hint:"Light is reflected at the same angle on the other side. To turn the beam by 90\xB0 the mirror must stand at 45\xB0.",ok:n=>n.P("meter")>5e-4},{t:"Now use the <b>Left-right knob</b> in the panel of M1 to get at least 1.9 mW.",ok:n=>n.P("meter")>.0019},{t:"Move the pointer over the beam and read what it says: colour, power, width, polarisation.",ok:n=>n.flag.beam}],see:"Turning the mirror by 1\xB0 turns the beam by 2\xB0. That is why real mirror mounts have knobs that move them by thousandths of a radian.",course:null},{id:"telescope",g:"beams",name:"Beam expander",time:"4 min",intro:"Two lenses make a telescope. Used on a laser, it makes the beam wider by the ratio of the two focal lengths. The second lens is in the wrong place now, so the beam that leaves is not parallel.",els:[ct("hene","laser",-475,0,0,{},"HeNe"),ct("lens","L1",-275,0,0,{f:50},"f = 50"),ct("lens","L2",-150,0,0,{f:150},"f = 150"),ct("cam","cam",400,0,180,{},"Camera")],inst:{open:["cam"],cam:{d:"cam"}},steps:[{t:"Look at the camera: the spot is large, because the beam keeps opening after the second lens.",ok:n=>n.time>4},{t:"Slide <b>L2</b> along the beam until the distance between the lenses is the sum of the focal lengths: 50 + 150 = 200 mm.",hint:"Drag L2, or select it and use the arrow keys. The panel tells you the distance to the part before it.",ok:n=>ni(n.el("L2").x-n.el("L1").x,200,3)},{t:"Check that the beam is parallel: its radius of curvature at the camera must be larger than 3 m.",hint:"Point at the beam near the camera to read it.",ok:n=>{let t=n.hits("cam")[0];return t&&Math.abs($r(t.r))>3e3&&ni(pe(t.r),1.2,.15)}},{t:"Compare the width before L1 and after L2. The beam is three times wider.",ok:n=>n.flag.beam&&ni(n.el("L2").x-n.el("L1").x,200,3)},{t:"Change L1 to a <b>negative</b> lens, f = \u221250, and find the new distance (150 \u2212 50 = 100 mm).",hint:"This is the Galilean version. It has no focus inside, so a strong pulsed laser cannot make a spark in the air.",ok:n=>n.p("L1","f")===-50&&ni(n.el("L2").x-n.el("L1").x,100,3)}],see:"A wider beam opens more slowly: the divergence is \u03BB/(\u03C0\xB7w<sub>0</sub>). Wider here means narrower far away, and also a smaller spot when you focus it.",course:"Photonics and Radiometry, chapter 1"},{id:"waist",g:"beams",name:"Measure a focus with a razor blade",time:"4 min",intro:"How big is the spot in the focus of a lens? Too small for a camera, but not for a razor blade. Push the blade into the beam step by step and record the light that remains.",els:[ct("diode","laser",-400,0,0,{lam:635,P:5},"Diode 635"),ct("lens","L1",-200,0,0,{f:200},"f = 200"),ct("knife","knife",-50,0,0,{pos:-2},"Blade"),ct("meter","meter",150,0,180,{},"Power")],inst:{open:["scan","meter"],meter:{d:"meter"},scan:{el:"knife",k:"pos",a:-1,b:1,n:160,src:"dc",d:"meter"}},steps:[{t:"Press <b>Start</b> in the scan recorder. The blade crosses the beam and you get a curve shaped like an S.",ok:n=>n.scan&&n.scan.el==="knife"&&n.scan.done},{t:"Read the width from the curve: the beam radius w is the distance between 16% and 84% of the light. The recorder can fit it: choose <b>Fit: blade</b>.",ok:n=>n.fit&&n.fit.kind==="blade"},{t:"Move the blade to the focus, 200 mm after the lens, and scan again from \u22120.2 to 0.2 mm.",hint:"L1 is at x = \u2212200, so the focus is close to x = 0.",ok:n=>n.fit&&n.fit.kind==="blade"&&n.fit.w<.12},{t:"Compare with the formula w = \u03BB\xB7f/(\u03C0\xB7w<sub>in</sub>), with w<sub>in</sub> = 0.6 mm: about 67 \xB5m.",ok:n=>n.fit&&n.fit.w<.075}],see:"A shorter lens makes a smaller spot, and a wider beam makes a smaller spot. Never smaller than about one wavelength.",course:null},{id:"malus",g:"beams",name:"Turn the polarisation",time:"3 min",intro:"A half-wave plate turns the vibration of the light, and a polarising cube sorts it: horizontal goes straight on, vertical is reflected. Together they make a knob that moves light from one path to the other without losing any.",els:[ct("hene","laser",-400,0,0,{pol:0,P:2},"HeNe"),ct("hwp","HWP",-150,0,0,{t:0},"\u03BB/2"),ct("pbs","PBS",0,0,45,{},"Cube"),ct("meter","A",200,0,180,{},"A"),ct("meter","B",0,-200,90,{},"B")],inst:{open:["scan","meter"],meter:{d:"A"},scan:{el:"HWP",k:"t",a:0,b:180,n:180,src:"dc",d:"A"}},steps:[{t:"Select <b>HWP</b> and turn its axis. Watch the two beams after the cube.",ok:n=>n.p("HWP","t")!==0},{t:"Find the angle that sends half of the light to A and half to B.",hint:"The plate turns the polarisation by twice its own angle. You need 45\xB0, so\u2026",ok:n=>ni(n.P("A")/(n.P("A")+n.P("B")),.5,.02)},{t:"Send all the light to B.",ok:n=>n.P("A")<.01*n.P("B")},{t:"Scan the plate from 0 to 180\xB0 and count the maxima on A.",ok:n=>n.scan&&n.scan.el==="HWP"&&n.scan.done}],see:"The light on A goes as cos\xB2(2t), where t is the angle of the plate. There is a maximum every 90\xB0 and not every 180\xB0, because the plate counts double.",course:null},{id:"michelson",g:"waves",name:"Michelson interferometer",time:"5 min",tag:"A classic",intro:"One beam is split in two, the halves travel along two arms and meet again on the camera. Where they arrive in step it is bright, where they arrive out of step it is dark. The ruler here is the wavelength of light.",els:[ct("hene","laser",-425,0,0,{},"HeNe"),ct("lens","L1",-225,0,0,{f:-50},"f = \u221250"),ct("bs","BS",0,0,45,{},"50:50"),ct("mirror","M1",150,0,180,{tip:.6}),ct("piezo","M2",0,-200,90,{},"M2 piezo"),ct("cam","cam",0,200,270,{},"Camera")],inst:{open:["cam","scan"],cam:{d:"cam"},scan:{el:"M2",k:"pz",a:0,b:1.6,n:200,src:"dc",d:"cam",spot:1}},steps:[{t:"Move the <b>Piezo</b> of M2 slowly. The fringes run across the camera, although the mirror moves by less than a micrometre.",ok:n=>n.p("M2","pz")!==0},{t:"The mirror M1 is a bit tilted. Bring its <b>Up-down knob</b> to zero: the stripes become rings.",hint:"Rings mean that the two beams are parallel, but one has travelled more and is more curved.",ok:n=>ni(n.p("M1","tip"),0,.03)},{t:"Start the scan. The centre of the picture goes bright and dark again and again.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done},{t:"Measure the wavelength: choose <b>Fit: fringes</b>. Each fringe is half a wavelength of mirror movement.",ok:n=>n.fit&&n.fit.kind==="fringes"&&ni(n.fit.period,.3164,.006)},{t:"Make the arms equal: move M2 back or forward until the rings become one big spot.",hint:"M1 is 150 mm from the beam splitter, M2 is 200 mm away. Drag M2, or move M1.",ok:n=>{let t=n.hits("cam");return t.length>1&&Math.abs(t[0].r.opl-t[1].r.opl)<3}},{t:"Switch on <b>Vibrations</b> in the menu Room. This is why interferometers live on tables that float on air.",ok:n=>n.env.vib}],see:"If you change the HeNe with a laser diode, the fringes live only when the arms are equal within a couple of millimetres: that is its coherence length.",course:null},{id:"photodiode",g:"detect",name:"Read a photodiode",time:"4 min",intro:"A photodiode turns light into a small current, and a resistor turns the current into a voltage you can see on the oscilloscope. A big resistor gives more signal. But there is a price.",els:[ct("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),ct("nd","ND",-175,0,0,{od:2},"OD"),ct("chopper","chop",-50,0,0,{f:1e3},"Chopper"),ct("pd","PD",150,0,180,{R:1e5},"PD")],inst:{open:["scope"],scope:{a:"PD",tdiv:2e-4,va:.1}},steps:[{t:"The scope shows a square wave: the chopper cuts the light 1000 times per second. Read its height, and compare with P \xD7 0.46 A/W \xD7 100 k\u03A9.",ok:n=>n.time>5},{t:"Change the feedback resistor to <b>10 M\u03A9</b>. The signal grows, but it is no longer square: with 5 pF the time constant is 50 \xB5s.",ok:n=>n.p("PD","R")===1e7},{t:"Still with 10 M\u03A9, put less grey filter until the signal hits the ceiling at 10 V. This is saturation: the diode sees more light, you don't.",ok:n=>n.p("PD","R")===1e7&&n.peak("PD")>=9.9},{t:"Go back to 100 k\u03A9, and switch on the <b>lights</b> of the room. Something new appears on the trace, 100 times per second.",hint:"Change the time per division to 5 ms to see it well.",ok:n=>n.p("PD","R")===1e5&&n.env.lights}],see:"Gain, speed, noise: you can have two of them. This is the trade-off of every photodiode amplifier.",course:"Photonics and Radiometry, chapters 5 and 9. Electronics from zero, section 6.4"},{id:"lockin",g:"detect",name:"Find a signal in the noise",time:"5 min",tag:"You used this at RARA",intro:"Now the filter takes away almost everything: one nanowatt is left. On the oscilloscope there is only noise. The lock-in amplifier finds the signal, because it knows its rhythm.",els:[ct("diode","laser",-350,0,0,{lam:650,P:1},"Diode 650"),ct("nd","ND",-175,0,0,{od:6},"OD 6"),ct("chopper","chop",-50,0,0,{f:1370},"Chopper"),ct("pd","PD",150,0,180,{R:1e6},"PD")],env:{lights:!0},inst:{open:["scope","lock"],scope:{a:"PD",tdiv:.001,va:.2},lock:{a:"PD",ref:"chop",tau:.1}},steps:[{t:"Look at the scope: you see the lamps of the room, not the laser. Now look at the lock-in: it gives a steady number.",ok:n=>n.time>5},{t:"Hide the beam: select the laser and turn it <b>off</b>. The number goes to zero, so it was really the laser.",ok:n=>n.el("laser").off||n.flag.wasOff},{t:"Turn it on again. Change the <b>time constant</b> from 100 ms to 3 s: the number becomes quieter, but slower.",ok:n=>(n.el("laser").off&&(n.flag.wasOff=1),!n.el("laser").off&&n.inst.lock.tau>=3)},{t:"Now make a mistake on purpose: set the chopper to <b>100 Hz</b>, the frequency of the lamps.",hint:"The lock-in cannot tell the lamps from the signal any more.",ok:n=>ni(n.p("chop","f"),100,1)},{t:"Choose a good frequency again: high, and not a multiple of 50 Hz. Then switch off the lights.",ok:n=>n.p("chop","f")>600&&n.p("chop","f")%50>5&&!n.env.lights}],see:"The lock-in keeps only the noise in a band 1/(4\u03C4) around the frequency of the chopper. Ten times less noise costs a hundred times more time.",course:"Photonics and Radiometry, chapter 6. Electronics from zero, section 12.4"},{id:"rainbow",g:"beams",name:"Rainbow",time:"2 min",intro:"White light enters the prism and the colours come out separated. Then the same with a grating, where the order of the colours is reversed.",els:[ct("white","laser",-450,-75,0,{},"White"),ct("prism","prism",-150,-71,4,{},"SF11"),ct("card","card",-7,250,249,{},"Card")],inst:{open:[]},steps:[{t:"Turn the <b>prism</b>. The rainbow moves, stops, and comes back: the place where it stops is the angle of minimum deviation.",ok:n=>n.moved("prism")},{t:"Violet is bent more than red, because glass has a larger refractive index for short wavelengths. Check it on the card.",ok:n=>n.time>12},{t:"Delete the prism and put a <b>Grating</b> in its place, turned so that the beam hits it at an angle.",ok:n=>n.has("grating")&&!n.has("prism")},{t:"Put a <b>Spectrometer</b> in the light, and read the wavelengths.",ok:n=>n.has("spec")&&n.anyHit("spec")}],see:"With a prism, red is bent less. With a grating, red is bent more: sin \u03B8 grows with \u03BB. A spectrometer is a grating, a mirror and a camera in a box.",course:null},{id:"shg",g:"pulses",name:"Blue light from red",time:"4 min",intro:"In the focus of a femtosecond laser the light is so strong that the crystal answers with a new colour: two photons at 800 nm become one at 400 nm.",els:[ct("fs","laser",-475,0,0,{P:200,tau:100},"fs laser"),ct("hwp","HWP",-275,0,0,{t:0},"\u03BB/2"),ct("lens","L1",-175,0,0,{f:100},"f = 100"),ct("bbo","BBO",-25,0,0,{},"BBO"),ct("lens","L2",75,0,0,{f:100},"f = 100"),ct("dich","DM",175,0,45,{cut:600},"Dichroic"),ct("meter","red",350,0,180,{},"Red"),ct("meter","blue",175,-200,90,{},"Blue")],inst:{open:["meter","scan"],meter:{d:"blue"},scan:{el:"laser",k:"P",a:0,b:200,n:60,src:"dc",d:"blue"}},steps:[{t:"The crystal is not in the focus. Move <b>BBO</b> until it is 100 mm after L1, and watch the blue beam appear.",ok:n=>n.P("blue")>.002},{t:"Scan the power of the laser from 0 to 200 mW. The blue does not grow like a line, but like a square.",ok:n=>n.scan&&n.scan.el==="laser"&&n.scan.done},{t:"Turn the half-wave plate by 45\xB0. The red is still there, the blue is gone: the crystal needs the right polarisation.",ok:n=>ni(Math.abs(n.p("HWP","t"))%90,45,2)},{t:"Bring the plate back, and make the pulse longer: 400 fs instead of 100. Same energy, less blue.",ok:n=>n.p("laser","tau")>=380&&ni(Math.abs(n.p("HWP","t"))%90,0,3)}],see:"The peak power is what counts: energy divided by the length of the pulse and by the area of the spot. With a normal laser of the same average power you would see nothing.",course:null},{id:"autoco",g:"pulses",name:"Measure a 40 fs pulse",time:"6 min",intro:"No electronics is fast enough to see 40 femtoseconds. So the pulse is measured with itself: split it in two, delay one copy, and look at the blue light they make together. It is the strongest when they arrive at the same time.",els:[ct("fs","laser",-500,0,0,{P:100,tau:40},"fs laser"),ct("glass","glass",-275,0,0,{d:0},"Glass"),ct("bs","BS",-100,0,45,{},"50:50"),ct("mirror","M1",50,0,180),ct("piezo","M2",-100,-150,90,{},"M2 stage"),ct("lens","L1",-100,100,90,{f:100},"f = 100"),ct("bbo","BBO",-100,200,90,{},"BBO"),ct("band","F",-100,262.5,90,{c:400,bw:40},"400 nm"),ct("pd","PD",-100,350,270,{R:1e4},"PD")],inst:{open:["scan"],scan:{el:"M2",k:"pz",a:-30,b:30,n:1500,src:"dc",d:"PD",ps:1,fast:1}},steps:[{t:"Start the scan. The mirror M2 moves by 60 \xB5m and the signal draws a comb of fringes.",ok:n=>n.scan&&n.scan.el==="M2"&&n.scan.done&&n.scan.y.length>200},{t:"Compare the top with the flat part far away: in a good autocorrelation the ratio is 8 to 1. Choose <b>Fit: pulse</b> to read the length.",ok:n=>n.fit&&n.fit.kind==="pulse"&&ni(n.fit.tau,40,5)},{t:"Put 20 mm of <b>Glass</b> in the beam and scan again. The pulse has become longer.",ok:n=>n.p("glass","d")>=15&&n.fit&&n.fit.kind==="pulse"&&n.fit.tau>55},{t:"Repair it: give the laser a chirp of \u2212890 fs\xB2, the opposite of the glass, and scan again.",hint:"In a real laser this is done with chirped mirrors or a pair of prisms.",ok:n=>n.p("glass","d")>=15&&n.p("laser","gdd")<-700&&n.fit&&n.fit.kind==="pulse"&&n.fit.tau<46}],see:"With chirp the wings of the fringes disappear before the signal does: the colours of the two copies no longer match. 20 mm of BK7 give 893 fs\xB2, enough to stretch 40 fs to 74 fs. For 100 fs the same glass does almost nothing.",course:null},{id:"pump",g:"matter",name:"Pump-probe",time:"7 min",tag:"You used this at RARA",intro:"A film of the thickness of a virus, and two pulses. The first one (pump) disturbs it, the second (probe) arrives a little later and sees what is left of the disturbance. By changing the delay you film something that lasts a picosecond.",els:[ct("fs","laser",-600,0,0,{P:300,tau:80},"fs laser"),ct("bs","BS",-425,0,45,{R:5},"5% probe"),ct("mirror","M1",-425,-100,45),ct("retro","delay",-200,-87.5,180,{pos:50},"Delay"),ct("mirror","M2",-325,-75,45),ct("mirror","M3",-325,-25,-45),ct("mirror","M4",-275,0,135),ct("mirror","M5",-275,250,-45),ct("chopper","chop",-175,250,0,{f:1370},"Chopper"),ct("mirror","M6",-75,250,225),ct("mirror","M7",-75,0,45),ct("lens","L1",75,-12.5,0,{f:100},"f = 100"),ct("film","sample",175,-12.5,12,{film:"GaAs"},"Sample"),ct("pd","PD",375,12.5,180,{R:1e3},"PD probe"),ct("block","dump",375,-37.5,180,{},"Dump"),ct("block","dump2",0,-117.5,31,{},"Dump")],inst:{open:["lock","scan"],lock:{a:"PD",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:49.7,b:51.8,n:180,src:"lock",d:"PD",ps:1}},steps:[{t:"Follow the two beams: the strong one goes down through the <b>chopper</b> (pump), the weak one goes through the <b>delay stage</b> (probe). They meet in the sample.",ok:n=>n.time>8},{t:"Click the <b>sample</b>: its panel tells you who arrives first, and by how much.",ok:n=>n.sel==="sample"||n.scan&&n.scan.done},{t:"Start the scan. Each point is a different delay. Before time zero there is nothing, then the signal jumps up and dies away.",ok:n=>n.scan&&n.scan.el==="delay"&&n.scan.done},{t:"Fit it with <b>Fit: decay</b>. In GaAs there is a fast part of about 1.6 ps.",ok:n=>n.fit&&n.fit.kind==="decay"&&n.fit.t1>.8&&n.fit.t1<3.5},{t:"Change the film to <b>Bismuth</b> and scan again. Those waves are atoms that swing all together.",ok:n=>n.p("sample","film")==="Bismuth"&&n.scan&&n.scan.done&&n.scan.film==="Bismuth"},{t:"Press <b>Spectrum</b> and read the frequency of the vibration.",ok:n=>n.flag.fft&&n.p("sample","film")==="Bismuth"},{t:"One film has lost its label: <b>Mystery film</b>. Scan it, look at the spectrum. At what frequency do its atoms swing?",ask:{unit:"THz",ok:n=>ni(n,1.55,.12),no:"Not yet: record the mystery film, press Spectrum, and read the peak."}}],see:"The change is about one part in a thousand of the probe. You see it only because the chopper cuts the pump, not the probe: the lock-in measures the difference \u201Cwith pump minus without pump\u201D, a thousand times per second.",course:"Solid State Physics, chapter 10. Semiconductor Photonics, chapter 5"},{id:"thz",g:"matter",name:"THz spectroscopy",time:"8 min",tag:"You used this at RARA",intro:"The machine where you \u201Cpressed a button\u201D. A femtosecond pulse makes a crystal radiate one single wave of THz light. A second pulse, delayed, measures the electric field of that wave point by point: not its power, the field itself.",els:[ct("fs","laser",-560,-350,0,{P:600,tau:100},"fs laser"),ct("bs","BS",-350,-350,135,{R:95},"95% pump"),ct("retro","delay",-337.5,-37.5,-90,{pos:50},"Delay"),ct("mirror","M1",-325,-200,45),ct("chopper","chop",-250,-200,0,{f:1370},"Chopper"),ct("lens","L1",-150,-200,0,{f:100},"f = 100"),ct("emitter","emitter",-50,-200,0,{},"Emitter"),ct("oap","P1",0,-200,135,{f:50}),ct("wafer","sample",0,-112.5,90,{m:"Silicon",d:0},"Sample"),ct("oap","P2",0,-25,-45,{f:150}),ct("ito","ITO",75,-25,135,{},"ITO"),ct("mirror","M2",275,-350,135),ct("mirror","M3",275,-250,225),ct("mirror","M4",75,-250,45),ct("lens","L2",75,-100,90,{f:150},"f = 150"),ct("eo","crystal",75,50,90,{},"Detector"),ct("qwp","QWP",75,125,90,{t:45},"\u03BB/4"),ct("pbs","PBS",75,200,-45,{},"Cube"),ct("pd","A",75,325,270,{R:1e3},"A"),ct("pd","B",225,200,180,{R:1e3},"B")],inst:{open:["lock","scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"delay",k:"pos",a:50.5,b:46.5,n:400,src:"lock",d:"A",ps:1,flip:1}},steps:[{t:"Find the THz beam: it is the wide green one between the parabolic mirrors. Glass would stop it, metal reflects it.",ok:n=>n.time>8},{t:"Start the scan with an empty sample holder. You are drawing the electric field of a light wave.",ok:n=>n.scan&&n.scan.el==="delay"&&n.scan.done},{t:"Press <b>Keep</b> to hold this trace as a reference, and <b>Spectrum</b> to see which frequencies are inside.",ok:n=>n.flag.keep&&n.flag.fft},{t:"Give the sample a thickness of <b>0.5 mm</b> of silicon and scan again. The wave arrives later, smaller, and then an echo comes.",ok:n=>n.p("sample","d")===.5&&n.scan&&n.scan.done&&n.scan.d===.5},{t:"From the delay you get the refractive index: n = 1 + c\xB7\u0394t/d. You should find about 3.4.",hint:"Silicon delays by 4.0 ps: 1 + 0.2998 \xD7 4.03 / 0.5 = 3.42. And the echo comes after 2nd/c = 11.4 ps.",ok:n=>n.fit&&n.fit.kind==="index"&&ni(n.fit.n,3.418,.12)},{t:"Open the menu Room and let in <b>humid air</b>. After the main wave there is a long tail: water molecules that ring.",ok:n=>n.env.humid&&n.scan&&n.scan.done&&n.scan.humid}],see:"The echo on a silicon wafer is the light that bounces once more inside it. With doped silicon the signal becomes smaller and changes shape, because the electrons follow the field: so you measure the conductivity without touching the wafer.",course:"Solid State Physics, chapter 9"},{id:"moke",g:"matter",name:"Magnet read by light",time:"4 min",intro:"Light reflected by a magnet comes back with its polarisation turned by a few hundredths of a degree. Two photodiodes after a polarising cube, one minus the other, are enough to see it and to draw the memory of the magnet.",els:[ct("hene","laser",-425,-100,0,{pol:0,P:2},"HeNe"),ct("chopper","chop",-200,-100,0,{f:1370},"Chopper"),ct("magnet","sample",0,-100,135,{film:"Permalloy"},"Magnet"),ct("hwp","HWP",0,0,90,{t:22.5},"\u03BB/2"),ct("pbs","PBS",0,100,-45,{},"Cube"),ct("pd","A",0,225,270,{R:1e4},"A"),ct("pd","B",150,100,180,{R:1e4},"B")],inst:{open:["lock","scan"],lock:{a:"A",b:"B",ref:"chop",tau:.1},scan:{el:"sample",k:"H",a:-20,b:20,n:120,src:"lock",d:"A",loop:1}},steps:[{t:"The half-wave plate at 22.5\xB0 sends half of the light to A and half to B, so that A \u2212 B is zero without a magnet. Start the scan: the field goes from \u221220 to +20 mT and back.",ok:n=>n.scan&&n.scan.el==="sample"&&n.scan.done},{t:"The curve going up and the curve coming back are different. This is <b>hysteresis</b>: the magnet remembers.",ok:n=>n.time>10&&n.scan&&n.scan.done},{t:"Change the film to <b>Co/Pt</b> and scan from \u221250 to 50 mT. It needs a much stronger field to turn: good for a memory.",ok:n=>n.p("sample","film")==="Co/Pt"&&n.scan&&n.scan.done&&n.scan.film==="Co/Pt"}],see:"This is the MOKE. The difference of two photodiodes cancels the noise of the laser, which is the same on both.",course:null},{id:"empty",g:"end",name:"Empty table",time:null,intro:"Nothing on it, and all the parts on the shelf. Build what you want. The lab saves your table by itself.",els:[],inst:{open:[]},steps:[],see:null,course:null}],Hp=[["beams","Beams"],["waves","Waves"],["detect","Detectors and noise"],["pulses","Short pulses"],["matter","Materials"],["robots","Wafers and robots"],["end","Your own"]],yx=["first","telescope","waist","malus","isolator","rainbow","fibre","michelson","slits","coherence","fabry","photodiode","noise","lockin","faint","speed","shg","autoco","amplify","opa","bottle","oxide","pump","moke","thz","powder","arm","slide","batch","empty"],jn=yx.map(n=>[...xx,...Op,...Gp].find(t=>t.id===n));var Yl={};Il(Yl,{ARM:()=>kn,HOME:()=>Sr,SHY:()=>Mr,STEPS:()=>Xl,TOOL:()=>Bs,autoProgram:()=>Hu,canServe:()=>Vl,go:()=>$l,held:()=>wr,ik:()=>Wl,nearPlace:()=>Yp,nearWafer:()=>$p,plan:()=>qp,reach:()=>zs,runs:()=>cn,start:()=>zu,step:()=>Gu,stop:()=>Os,vacuum:()=>ql});var kn=250,Mr=150,Bs=130,us=Math.PI/180,Qr=(n,t,e)=>n+(t-n)*e,ta=n=>((n+180)%360+360)%360-180,Sr={x:300,y:260,z:0,h:0,e:0,r:0};function Wl(n){let{d:t,n:e}=gr(n),i=[n.x-t[0]*Bs,n.y-t[1]*Bs,n.z-t[2]*Bs],s=Math.hypot(i[0],i[2]),r=i[1]-Mr,a=Math.hypot(s,r),o=a<=2*kn-3&&a>=75&&s>=50&&i[1]>14&&n.y>12,l=Math.min(2*kn-1,Math.max(20,a)),c=Math.acos(l/(2*kn)),h=Math.atan2(r,s);return{ok:o,yaw:Math.atan2(i[2],i[0]),t1:h+c,t2:h-c,w:i,d:t,n:e}}var zs=n=>Wl(n).ok;function Vp(n,t,e,i){let s=e*e*(3-2*e),r={y:Qr(n.y,t.y,s),h:n.h+ta(t.h-n.h)*s,e:Qr(n.e,t.e,s),r:n.r+ta(t.r-n.r)*s};if(i==="line")return{...r,x:Qr(n.x,t.x,s),z:Qr(n.z,t.z,s)};let a=g=>{let{d:_}=gr(g);return[g.x-_[0]*Bs,g.z-_[2]*Bs]},o=a(n),l=a(t),c=Math.hypot(...o),h=Math.hypot(...l),u=Math.atan2(o[1],o[0])/us,d=u+ta(Math.atan2(l[1],l[0])/us-u),f=Qr(u,d,s)*us,p=Qr(c,h,s),y=Math.max(r.y,0),{d:m}=gr(r);return{...r,y,x:Math.cos(f)*p+m[0]*Bs,z:Math.sin(f)*p+m[2]*Bs}}var Wp=(n,t)=>Math.max(Math.hypot(n.x-t.x,n.y-t.y,n.z-t.z),2.2*Math.max(Math.abs(ta(n.h-t.h)),Math.abs(n.e-t.e),Math.abs(ta(n.r-t.r))));function Bu(n,t,e){let i=c=>Ul(n,c);if(t.type==="rack"){let c=Math.cos(t.a*us),h=Math.sin(t.a*us),u=mr(e),d=(f,p,y=0)=>i({x:t.x+c*f,y:y||u+p,z:t.y+h*f,h:t.a+180,e:0,r:0});return{high:d(190,0,245),low:[d(190,-6),d(0,-6)],there:d(0,0),up:[d(0,6),d(190,6)]}}let[s,r]=Jr(t,0,t.p.u),a=Math.cos(t.a*us),o=Math.sin(t.a*us),l=(c,h)=>i({x:s+a*c,y:h,z:r+o*c,h:t.a,e:-90,r:0});return{high:l(-14,Xn+175),low:[l(-14,Xn)],there:l(0,Xn),up:[l(0,Xn+6),l(0,Xn+175)]}}var Vl=(n,t,e=0)=>{let i=Bu(n,t,e);return[i.high,...i.low,i.there,...i.up].every(zs)},Xl={take:"Take a wafer",put:"Put the wafer",scan:"Start the scan",slide:"Move a slide",goto:"Go to a position",vac:"Vacuum",wait:"Wait"},cn=new Map,Fs=(n,t)=>({m:"line",to:t}),Xp=n=>({m:"arc",to:n});function wr(n,t){return n.find(e=>e.type==="siwafer"&&e.at?.k==="robot"&&e.at.id===t.id)}function qp(n,t,e){let i=n.find(a=>a.id===e.o),s=i?.label||"this place",r=wr(n,t);if(e.t==="take"){if(!i)return"Choose where to take the wafer.";if(r)return`The robot already holds ${r.label}. Put it somewhere first.`;let a=i.type==="rack"?e.n==="next"||e.n==null?vp(n,i):+e.n:0;if(a<0||!Mn(n,i.id,i.type==="rack"?a:null))return e.n==="next"||e.n==null?`EMPTY There are no wafers in ${s}.`:`Slot ${a+1} of ${s} is empty.`;if(!Vl(t,i,a))return`The robot can't reach ${s}. Move it nearer, or turn its opening towards the robot.`;let o=Bu(t,i,a);return[Xp(o.high),...o.low.map(l=>Fs(t,l)),Fs(t,o.there),{grab:Mn(n,i.id,i.type==="rack"?a:null).id},...o.up.map(l=>Fs(t,l)),Fs(t,{...o.high})]}if(e.t==="put"){if(!i)return"Choose where to put the wafer.";if(!r)return"The robot holds no wafer.";let a=i.type==="rack"?e.n==="next"||e.n==null?Kr(n,i):+e.n:0;if(a<0)return`${s} is full.`;if(Mn(n,i.id,i.type==="rack"?a:null))return i.type==="rack"?`Slot ${a+1} of ${s} is already taken.`:`There is already a wafer in ${s}.`;if(!Vl(t,i,a))return`The robot can't reach ${s}. Move it nearer, or turn its opening towards the robot.`;let o=Bu(t,i,a),l=o.up.slice().reverse(),c=o.low.slice().reverse();return[Xp(i.type==="rack"?o.high:l[0]),...l.map(h=>Fs(t,h)),Fs(t,o.there),{release:{k:i.type,id:i.id,slot:a}},...c.map(h=>Fs(t,h)),Fs(t,o.high)]}if(e.t==="goto"){let a=(t.pts||[]).find(o=>o.name===e.pt);return a?[{m:e.straight?"line":"arc",to:{...a.q}}]:"Choose one of the saved positions."}return e.t==="slide"?i?.type!=="slide"?"Choose which slide to move.":[{set:i.id,to:Math.min(i.p.L,Math.max(0,+e.v||0))}]:e.t==="vac"?[{vac:e.on!==!1}]:e.t==="wait"?[{wait:Math.max(0,+e.s||0)}]:e.t==="scan"?[{scan:1}]:"Unknown step."}function $p(n,t){let e=Si(t),i=null;for(let s of n){if(s.type!=="siwafer"||s.at?.k==="robot"||!s.w3)continue;let r=Math.hypot(s.w3.p[0]-e.x,s.w3.p[1]-e.y,s.w3.p[2]-e.z),a=gr(e).n,o=a[0]*s.w3.X[0]+a[1]*s.w3.X[1]+a[2]*s.w3.X[2];r<24&&o>.94&&(!i||r<i.d)&&(i={e:s,d:r})}return i?.e||null}function Yp(n,t){let e=Si(t),i=gr(e).n;for(let s of n){if(s.type==="rack"){for(let r=0;r<Mi;r++)if(!Mn(n,s.id,r)&&i[1]>.94&&Math.hypot(s.x-e.x,mr(r)-e.y,s.y-e.z)<22)return{k:"rack",id:s.id,slot:r}}if(s.type==="holder"&&!Mn(n,s.id)){let[r,a]=Jr(s,0,s.p.u);if(Math.hypot(r-e.x,Xn-e.y,a-e.z)<26&&i[0]*Math.cos(s.a*us)+i[2]*Math.sin(s.a*us)>.94)return{k:"holder",id:s.id,slot:0}}}return null}function ql(n,t,e){let i=wr(n,t);if(e){if(i)return null;let r=$p(n,t);return r?(r.at={k:"robot",id:t.id},null):"There is no wafer under the tool."}if(!i)return null;let s=Yp(n,t);return s?(i.at=s,null):"Here the wafer would fall. Bring it into a shelf or into a holder."}function zu(n,t,e,i=null){return!t.prog?.length&&!i?"The program is empty. Add a step first.":(cn.set(t.id,{els:n,i:0,q:[],hooks:e,only:i,n:0,t:0,from:null}),null)}function Os(n,t){let e=cn.get(n);e&&(cn.delete(n),e.hooks.changed?.(),e.hooks.ended?.(n,t))}function $l(n,t,e,i,s="arc"){cn.set(t.id,{els:n,i:0,q:[{m:s,to:e}],hooks:i,only:[],n:0,t:0,from:null})}function Gu(n,t){let e=!1;for(let[i,s]of[...cn]){let r=n.find(l=>l.id===i);if(!r||s.els!==n){cn.delete(i),s.hooks.ended?.(i);continue}if(s.pause)continue;e=!0;let a=t,o=0;for(;a>0&&cn.has(i)&&o++<40;){let l=s.q[0];if(!l){let c=s.only||r.prog;if(s.i>=c.length)if(!s.only&&r.p.rep!=="Once"&&c.some(d=>d.t==="take"&&(d.n==="next"||d.n==null))&&s.n<60)s.i=0,s.n++;else{Os(i,s.only?null:"The program is finished.");break}let h=c[s.i],u=qp(n,r,h);if(typeof u=="string"){let d=u.startsWith("EMPTY")&&s.n>0;Os(i,d?"All the wafers are done.":u.replace("EMPTY ",""));break}s.q=u,s.now=s.i,s.i++,s.hooks.step?.(i);continue}if(l.m){if(!s.from&&(s.from={...r.pose},s.T=Math.max(.12,Wp(s.from,l.to)/(420*(r.p.speed||1))),s.t=0,l.m==="arc")){let h=!1;for(let u=1;u<=12;u++)zs(Vp(s.from,l.to,u/12,"arc"))||(h=!0);if(h){if(s.q.unshift({m:"line",to:{...s.from,y:Math.max(s.from.y,245)}}),(s.lift||!zs(s.q[0].to))&&s.q.shift(),s.lift=!s.lift,s.from=null,s.lift)continue;s.from={...r.pose},s.T=Math.max(.12,Wp(s.from,l.to)/(420*(r.p.speed||1))),s.t=0}}let c=Math.min(a,s.T-s.t);s.t+=c,a-=c,r.pose=s.t>=s.T-1e-9?{...l.to}:Vp(s.from,l.to,s.t/s.T,l.m),s.t>=s.T-1e-9&&(r.pose.h=ta(r.pose.h),s.q.shift(),s.from=null);continue}if(l.grab){let c=n.find(h=>h.id===l.grab);c&&(c.at={k:"robot",id:i}),s.q.shift(),s.hooks.changed?.();continue}if(l.release){let c=wr(n,r);c&&(c.at=l.release),s.q.shift(),s.hooks.changed?.();continue}if("vac"in l){let c=ql(n,r,l.vac);s.q.shift(),s.hooks.changed?.(),c&&Os(i,c);continue}if(l.set){let c=n.find(d=>d.id===l.set);if(!c){s.q.shift();continue}let h=l.to-c.p.pos,u=Math.min(a,Math.abs(h)/120);a-=u,c.p.pos=Math.abs(h)<=u*120+1e-9?l.to:c.p.pos+Math.sign(h)*u*120,c.p.pos===l.to&&s.q.shift();continue}if("wait"in l){let c=Math.min(a,l.wait);l.wait-=c,a-=c,l.wait<=0&&s.q.shift();continue}if(l.scan){if(l.on)if(s.hooks.scanBusy())a=0;else{s.q.shift();let c=s.hooks.scanDone();c&&Os(i,c)}else{let c=s.hooks.scanStart();if(c){Os(i,c);break}l.on=1,a=0}continue}s.q.shift()}}return e&&xr(n),e}function Hu(n,t){let e=o=>n.filter(l=>l.type===o&&Vl(t,l)).sort((l,c)=>Math.hypot(l.x-t.x,l.y-t.y)-Math.hypot(c.x-t.x,c.y-t.y)),i=e("rack").sort((o,l)=>+!Mn(n,o.id)-+!Mn(n,l.id)),s=e("holder")[0];if(i.length<2&&!(i.length&&s))return"The robot needs two shelves within reach, with the opening towards it.";let r=i[0],a=i[1]||i[0];return t.prog=[{t:"take",o:r.id,n:"next"},...s?[{t:"put",o:s.id},{t:"scan"},{t:"take",o:s.id}]:[],{t:"put",o:a.id,n:"next"}],t.p.rep="Until the shelf is empty",null}var ea=n=>JSON.parse(JSON.stringify(n)),Zp=()=>({open:[],scope:{a:"",b:"",tdiv:5e-4,va:.5,vb:.5,ac:!1,avg:!1},lock:{a:"",b:"",ref:"",tau:.1},scan:{el:"",k:"",a:0,b:1,n:200,src:"dc",d:""},cam:{d:""},sa:{a:""},spec:{d:"",l0:350,l1:950},meter:{d:""}});function Jp(n){if(n.type==="robot"){let t=n.pose;(!t||!["x","y","z","h","e","r"].every(e=>Number.isFinite(t[e]))||!zs(t))&&(n.pose={...Sr}),Array.isArray(n.pts)||(n.pts=[]),Array.isArray(n.prog)||(n.prog=[])}return n}var w={results:[],els:[],env:{lights:!1,humid:!1,vib:!1,eyes:!1},inst:Zp(),exp:"first",sel:null,ev:null,dirty:!0,undo:[],redo:[],n:1,flags:{},t0:0,preset:[],listeners:new Set,on(n){this.listeners.add(n)},emit(n){for(let t of this.listeners)t(n)},el(n){return this.els.find(t=>t.id===n)},snap(){return ea({els:this.els.map(({info:n,jit:t,w3:e,...i})=>i),env:this.env,inst:this.inst,exp:this.exp})},mark(){this.undo.push(this.snap()),this.undo.length>80&&this.undo.shift(),this.redo.length=0},restore(n){cn.clear(),this.els=ea(n.els).map(Jp),xr(this.els),this.env={...this.env,...n.env};let t=Zp();for(let e in t)t[e]=Array.isArray(t[e])?n.inst?.[e]??t[e]:{...t[e],...n.inst?.[e]||{}};this.inst=t,this.exp=n.exp||"empty",this.el(this.sel)||(this.sel=null),this.dirty=!0,this.emit("load")},back(){return this.undo.length?(this.redo.push(this.snap()),this.restore(this.undo.pop()),!0):!1},forward(){return this.redo.length?(this.undo.push(this.snap()),this.restore(this.redo.pop()),!0):!1},load(n){let t=jn.find(e=>e.id===n)||jn[0];this.els.length&&this.mark(),this.sel=null,this.flags={},this.t0=performance.now(),this.done=new Set,this.results=[],this.restore({els:t.els.map(e=>({...e,p:{...ge[e.type].def,...e.p}})),env:{lights:!1,humid:!1,vib:!1,eyes:!1,...t.env},inst:t.inst,exp:t.id}),this.preset=ea(this.els),this.emit("experiment")},add(n,t,e,i=null){this.mark();let s=ge[n],r;do r=n+this.n++;while(this.el(r));let a=this.els.filter(c=>c.type===n).length+1,o={id:r,type:n,x:t,y:e,a:i??{mirror:45,bs:45,dich:45,chirped:45,ito:135,oap:135,magnet:135,pbs:45,grating:160,retro:180,piezo:180,block:180,card:180,concave:180,fibin:180,oxide:135,siwafer:90}[n]??(s.group==="Detect"?180:0),p:{...s.def},label:s.name+(a>1?" "+a:"")};Jp(o);let l=this.el(this.sel);if(this.els.push(o),n==="siwafer"&&l?.type==="rack"&&Kr(this.els,l)>=0?o.at={k:"rack",id:l.id,slot:Kr(this.els,l)}:n==="siwafer"&&l?.type==="holder"&&!Mn(this.els,l.id)&&(o.at={k:"holder",id:l.id,slot:0}),yr(this.els,o),xr(this.els),s.det)for(let[c,h]of[["scope",wn(o)],["lock",wn(o)],["cam",n==="cam"],["spec",ks(o)],["meter",n==="meter"]]){let u=this.inst[c],d=c==="scope"||c==="lock"?"a":"d";if(h&&!this.el(u[d])){u[d]=r;let f=c==="lock"?null:c;f&&!this.inst.open.includes(f)&&this.inst.open.push(f)}}return n==="chopper"&&!this.el(this.inst.lock.ref)&&(this.inst.lock.ref=r),this.sel=r,this.dirty=!0,this.emit("load"),o},remove(n){this.mark(),this.els.filter(t=>t.at?.id===n).forEach((t,e)=>{delete t.at,t.a=90,t.x=Vt(t.x+e*25,-700,700),t.y=Vt(t.y,-360,360)}),this.els=this.els.filter(t=>t.id!==n),this.sel===n&&(this.sel=null),this.dirty=!0,this.emit("load")},copy(n){let t=this.el(n);if(!t)return;let e=this.add(t.type,Vt(t.x+50,-Be.w/2+20,Be.w/2-20),Vt(t.y+50,-Be.h/2+20,Be.h/2-20),t.a);e.p=ea(t.p),t.type==="robot"&&(e.pts=ea(t.pts),e.pose=ea(t.pose)),yr(this.els,e),this.dirty=!0,this.emit("load")},select(n){this.sel!==n&&(this.sel=n,this.emit("select"))},put(n,t,e){if(n.type==="siwafer"&&n.at){let i=this.el(n.at.id);if(t!=="a"||n.at.k!=="holder"||!i)return;n=i}n[t]=e,yr(this.els,n)},set(n,t,e){let i=this.el(n);i&&(t==="x"||t==="y"||t==="a"?this.put(i,t,e):i.p[t]=e,ge[i.type].change?.(i),this.dirty=!0,this.emit("param"))},refresh(){if(this.env.vib){let n=performance.now()/1e3;this.els.forEach((t,e)=>{t.jit=ge[t.type].emit?0:6e-5*(Math.sin(n*7.3+e*2.1)+.7*Math.sin(n*17.9+e*5.3)+.5*Math.sin(n*31+e*3.7))})}else for(let n of this.els)n.jit=0;return this.ev=ro(this.els,this.env),this.dirty=!1,this.ev},aim(n,t){let e=this.el(n),i=this.el(t);if(!e||!i)return!1;let s=this.ev.open.beams.find(u=>Math.hypot(u.x2-e.x,u.y2-e.y)<22&&u.L>5);if(!s)return!1;let r=ge[i.type].segs(i).find(u=>u.tag==="det"),a=r?r.x:0,o=i.x+Math.cos(i.a*ee)*a,l=i.y+Math.sin(i.a*ee)*a;this.mark();let c=s.x2,h=s.y2;for(let u=0;u<12;u++){let d=o-c,f=l-h,p=Math.hypot(d,f);d=d/p-s.r0.dx,f=f/p-s.r0.dy,e.a=Math.atan2(f,d)/ee;let y=Math.cos(e.a*ee),m=Math.sin(e.a*ee),g=s.r0.dx*y+s.r0.dy*m,_=((e.x-s.r0.x)*y+(e.y-s.r0.y)*m)/g;c=s.r0.x+s.r0.dx*_,h=s.r0.y+s.r0.dy*_}return yr(this.els,e),"fine"in e.p&&(e.p.fine=0),this.dirty=!0,this.emit("param"),!0}},Kp="laser-lab-v1",ii={get(n,t){try{let e=localStorage.getItem(Kp+n);return e?JSON.parse(e):t}catch{return t}},set(n,t){try{localStorage.setItem(Kp+n,JSON.stringify(t))}catch{}},save(){this.set("-table",{...w.snap(),results:(w.results||[]).slice(-24),done:[...w.done||[]],preset:w.preset})},pack(n){return btoa(unescape(encodeURIComponent(JSON.stringify(n)))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"")},unpack(n){return JSON.parse(decodeURIComponent(escape(atob(n.replace(/-/g,"+").replace(/_/g,"/")))))}};function Vu(n){return n&&Array.isArray(n.els)&&n.els.length<300&&n.els.every(t=>ge[t.type]&&typeof t.id=="string"&&[t.x,t.y,t.a].every(Number.isFinite)&&t.p)}var gi={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},Ii={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},km=0,Ed=1,Um=2;var Ur=1,Fm=2,ka=3,Qs=0,In=1,xn=2,Fr=0,Ua=1,Fa=2,Rd=3,Pd=4,Om=5;var Or=100,Bm=101,zm=102,Gm=103,Hm=104,Vm=200,Wm=201,Xm=202,qm=203,Cd=204,Id=205,$m=206,Ym=207,Zm=208,Jm=209,Km=210,jm=211,Qm=212,t0=213,e0=214,Tc=0,Ac=1,Ec=2,xa=3,Rc=4,Pc=5,Cc=6,Ic=7,sh=0,n0=1,i0=2,Ji=0,Ld=1,Dd=2,Nd=3,Oa=4,kd=5,Ud=6,Fd=7;var Od=300,Ms=301,tr=302,Qo=303,tl=304,ya=1e3,Xi=1001,Lc=1002,nn=1003,rh=1004;var Bd=1005;var $n=1006,s0=1007;var Br=1008;var Qn=1009,zd=1010,Gd=1011,Ba=1012,ah=1013,Li=1014,ui=1015,Di=1016,oh=1017,lh=1018,zr=1020,Hd=35902,Vd=35899,Wd=1021,Xd=1022,Ni=1023,qi=1026,Ki=1027,ch=1028,hh=1029,er=1030,uh=1031;var dh=1033,el=33776,nl=33777,il=33778,sl=33779,fh=35840,ph=35841,mh=35842,gh=35843,xh=36196,yh=37492,_h=37496,vh=37488,bh=37489,rl=37490,Mh=37491,Sh=37808,wh=37809,Th=37810,Ah=37811,Eh=37812,Rh=37813,Ph=37814,Ch=37815,Ih=37816,Lh=37817,Dh=37818,Nh=37819,kh=37820,Uh=37821,Fh=36492,Oh=36494,Bh=36495,zh=36283,Gh=36284,al=36285,Hh=36286;var _o=2300,Dc=2301,Sc=2302,md=2303,gd=2400,xd=2401,yd=2402;var r0=3200;var ol=0,a0=1,Ss="",gn="srgb",vo="srgb-linear",bo="linear",Oe="srgb";var wc=7680;var o0=519,l0=512,c0=513,h0=514,qd=515,u0=516,d0=517,$d=518,Yd=519,f0=35044,Zd=35048;var Jd="300 es",pi=2e3,_a=2001;function _x(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var vx={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(vx.Float16Array=Float16Array);function bx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function p0(){let n=Mo("canvas");return n.style.display="block",n}var jp={},va=null;function Kd(...n){let t="THREE."+n.shift();va?va("log",t,...n):console.log(t,...n)}function m0(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Jt(...n){n=m0(n);let t="THREE."+n.shift();if(va)va("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function Yt(...n){n=m0(n);let t="THREE."+n.shift();if(va)va("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function mi(...n){let t=n.join(" ");t in jp||(jp[t]=!0,Jt(...n))}function g0(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var x0={[Tc]:Tc,[Ec]:Cc,[Rc]:Rc,[xa]:Pc,[Ac]:Ac,[Cc]:Ec,[Ic]:Ic,[Pc]:xa},Pi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qp=1234567,mo=Math.PI/180,ba=180/Math.PI;function Gr(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]+"-"+Un[t&255]+Un[t>>8&255]+"-"+Un[t>>16&15|64]+Un[t>>24&255]+"-"+Un[e&63|128]+Un[e>>8&255]+"-"+Un[e>>16&255]+Un[e>>24&255]+Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]).toLowerCase()}function oe(n,t,e){return Math.max(t,Math.min(e,n))}function jd(n,t){return(n%t+t)%t}function Mx(n,t,e,i,s){return i+(n-t)*(s-i)/(e-t)}function Sx(n,t,e){return n!==t?(e-n)/(t-n):0}function go(n,t,e){return(1-e)*n+e*t}function wx(n,t,e,i){return go(n,t,1-Math.exp(-e*i))}function Tx(n,t=1){return t-Math.abs(jd(n,t*2)-t)}function Ax(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*(3-2*n))}function Ex(n,t,e){return n<=t?0:n>=e?1:(n=(n-t)/(e-t),n*n*n*(n*(n*6-15)+10))}function Rx(n,t){return n+Math.floor(Math.random()*(t-n+1))}function Px(n,t){return n+Math.random()*(t-n)}function Cx(n){return n*(.5-Math.random())}function Ix(n){n!==void 0&&(Qp=n);let t=Qp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lx(n){return n*mo}function Dx(n){return n*ba}function Nx(n){return n>0&&Number.isInteger(n)&&2**Math.round(Math.log2(n))===n}function kx(n){return Math.pow(2,Math.ceil(Math.log2(n)))}function ll(n){return Math.pow(2,Math.floor(Math.log2(n)))}function Ux(n,t,e,i,s){let r=Math.cos,a=Math.sin,o=r(e/2),l=a(e/2),c=r((t+i)/2),h=a((t+i)/2),u=r((t-i)/2),d=a((t-i)/2),f=r((i-t)/2),p=a((i-t)/2);switch(s){case"XYX":n.set(o*h,l*u,l*d,o*c);break;case"YZY":n.set(l*d,o*h,l*u,o*c);break;case"ZXZ":n.set(l*u,l*d,o*h,o*c);break;case"XZX":n.set(o*h,l*p,l*f,o*c);break;case"YXY":n.set(l*f,o*h,l*p,o*c);break;case"ZYZ":n.set(l*p,l*f,o*h,o*c);break;default:Jt("MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+s)}}function Qd(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function y0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function _0(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=Qd(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var tf={DEG2RAD:mo,RAD2DEG:ba,generateUUID:Gr,clamp:oe,euclideanModulo:jd,mapLinear:Mx,inverseLerp:Sx,lerp:go,damp:wx,pingpong:Tx,smoothstep:Ax,smootherstep:Ex,randInt:Rx,randFloat:Px,randFloatSpread:Cx,seededRandom:Ix,degToRad:Lx,radToDeg:Dx,isPowerOfTwo:Nx,ceilPowerOfTwo:kx,floorPowerOfTwo:ll,setQuaternionFromProperEuler:Ux,normalize:_0,denormalize:y0},of=class of{constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};of.prototype.isVector2=!0;var it=of,ai=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],p=r[a+2],y=r[a+3];if(u!==y||l!==d||c!==f||h!==p){let m=l*d+c*f+h*p+u*y;m<0&&(d=-d,f=-f,p=-p,y=-y,m=-m);let g=1-o;if(m<.9995){let _=Math.acos(m),S=Math.sin(_);g=Math.sin(g*_)/S,o=Math.sin(o*_)/S,l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o}else{l=l*g+d*o,c=c*g+f*o,h=h*g+p*o,u=u*g+y*o;let _=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=_,c*=_,h*=_,u*=_}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],p=r[a+3];return t[e]=o*p+h*u+l*f-c*d,t[e+1]=l*p+h*d+c*u-o*f,t[e+2]=c*p+h*f+o*d-l*u,t[e+3]=h*p-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),f=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"YXZ":this._x=d*h*u+c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"ZXY":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u-d*f*p;break;case"ZYX":this._x=d*h*u-c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u+d*f*p;break;case"YZX":this._x=d*h*u+c*f*p,this._y=c*f*u+d*h*p,this._z=c*h*p-d*f*u,this._w=c*h*u-d*f*p;break;case"XZY":this._x=d*h*u-c*f*p,this._y=c*f*u-d*h*p,this._z=c*h*p+d*f*u,this._w=c*h*u+d*f*p;break;default:Jt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(oe(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),h=Math.sin(c);l=Math.sin(l*c)/h,e=Math.sin(e*c)/h,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},lf=class lf{constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(tm.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(tm.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wu.copy(this).projectOnVector(t),this.sub(Wu)}reflect(t){return this.sub(Wu.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(oe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};lf.prototype.isVector3=!0;var L=lf,Wu=new L,tm=new ai,cf=class cf{constructor(t,e,i,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],p=i[8],y=s[0],m=s[3],g=s[6],_=s[1],S=s[4],v=s[7],b=s[2],M=s[5],x=s[8];return r[0]=a*y+o*_+l*b,r[3]=a*m+o*S+l*M,r[6]=a*g+o*v+l*x,r[1]=c*y+h*_+u*b,r[4]=c*m+h*S+u*M,r[7]=c*g+h*v+u*x,r[2]=d*y+f*_+p*b,r[5]=d*m+f*S+p*M,r[8]=d*g+f*v+p*x,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,f=c*r-a*l,p=e*u+i*d+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/p;return t[0]=u*y,t[1]=(s*c-h*i)*y,t[2]=(o*i-s*a)*y,t[3]=d*y,t[4]=(h*e-s*l)*y,t[5]=(s*r-o*e)*y,t[6]=f*y,t[7]=(i*l-c*e)*y,t[8]=(a*e-i*r)*y,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return mi("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xu.makeScale(t,e)),this}rotate(t){return mi("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xu.makeRotation(-t)),this}translate(t,e){return mi("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xu.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}};cf.prototype.isMatrix3=!0;var ie=cf,Xu=new ie,em=new ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nm=new ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Fx(){let n={enabled:!0,workingColorSpace:vo,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===Oe&&(s.r=xs(s.r),s.g=xs(s.g),s.b=xs(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===Oe&&(s.r=ga(s.r),s.g=ga(s.g),s.b=ga(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ss?bo:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[vo]:{primaries:t,whitePoint:i,transfer:bo,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:gn},outputColorSpaceConfig:{drawingBufferColorSpace:gn}},[gn]:{primaries:t,whitePoint:i,transfer:Oe,toXYZ:em,fromXYZ:nm,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:gn}}}),n}var Ae=Fx();function xs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ga(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var na,Nc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{na===void 0&&(na=Mo("canvas")),na.width=t.width,na.height=t.height;let s=na.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=na}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xs(e[i]/255)*255):e[i]=xs(e[i]);return{data:e,width:t.width,height:t.height}}else return Jt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ox=0,Ma=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ox++}),this.uuid=Gr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qu(s[a].image)):r.push(qu(s[a]))}else r=qu(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qu(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Nc.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Jt("Texture: Unable to serialize Texture."),{})}var Bx=0,$u=new L,Yn=class n extends Pi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Xi,s=Xi,r=$n,a=Br,o=Ni,l=Qn,c=n.DEFAULT_ANISOTROPY,h=Ss){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bx++}),this.uuid=Gr(),this.name="",this.source=new Ma(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize($u).x}get height(){return this.source.getSize($u).y}get depth(){return this.source.getSize($u).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Jt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Od)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ya:t.x=t.x-Math.floor(t.x);break;case Xi:t.x=t.x<0?0:1;break;case Lc:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ya:t.y=t.y-Math.floor(t.y);break;case Xi:t.y=t.y<0?0:1;break;case Lc:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Yn.DEFAULT_IMAGE=null;Yn.DEFAULT_MAPPING=Od;Yn.DEFAULT_ANISOTROPY=1;var hf=class hf{constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=oe(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],p=l[9],y=l[2],m=l[6],g=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-y)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+y)<.1&&Math.abs(p+m)<.1&&Math.abs(c+f+g-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let S=(c+1)/2,v=(f+1)/2,b=(g+1)/2,M=(h+d)/4,x=(u+y)/4,T=(p+m)/4;return S>v&&S>b?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=M/i,r=x/i):v>b?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=M/s,r=T/s):b<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(b),i=x/r,s=T/r),this.set(i,s,r,e),this}let _=Math.sqrt((m-p)*(m-p)+(u-y)*(u-y)+(d-h)*(d-h));return Math.abs(_)<.001&&(_=1),this.x=(m-p)/_,this.y=(u-y)/_,this.z=(d-h)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=oe(this.x,t.x,e.x),this.y=oe(this.y,t.y,e.y),this.z=oe(this.z,t.z,e.z),this.w=oe(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=oe(this.x,t,e),this.y=oe(this.y,t,e),this.z=oe(this.z,t,e),this.w=oe(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(oe(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};hf.prototype.isVector4=!0;var Xe=hf,kc=class extends Pi{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$n,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new Xe(0,0,t,e),this.scissorTest=!1,this.viewport=new Xe(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Yn({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:$n,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Ma(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},oi=class extends kc{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},So=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Uc=class extends Yn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=nn,this.minFilter=nn,this.wrapR=Xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ih=class ih{constructor(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,m)}set(t,e,i,s,r,a,o,l,c,h,u,d,f,p,y,m){let g=this.elements;return g[0]=t,g[4]=e,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=l,g[2]=c,g[6]=h,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=y,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ih().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/ia.setFromMatrixColumn(t,0).length(),r=1/ia.setFromMatrixColumn(t,1).length(),a=1/ia.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+p*c,e[5]=d-y*c,e[9]=-o*l,e[2]=y-d*c,e[6]=p+f*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d+y*o,e[4]=p*o-f,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-p,e[6]=y+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,f=l*u,p=c*h,y=c*u;e[0]=d-y*o,e[4]=-a*u,e[8]=p+f*o,e[1]=f+p*o,e[5]=a*h,e[9]=y-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,f=a*u,p=o*h,y=o*u;e[0]=l*h,e[4]=p*c-f,e[8]=d*c+y,e[1]=l*u,e[5]=y*c+d,e[9]=f*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=y-d*u,e[8]=p*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+p,e[10]=d-y*u}else if(t.order==="XZY"){let d=a*l,f=a*c,p=o*l,y=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+y,e[5]=a*h,e[9]=f*u-p,e[2]=p*u-f,e[6]=o*h,e[10]=y*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(zx,t,Gx)}lookAt(t,e,i){let s=this.elements;return si.subVectors(t,e),si.lengthSq()===0&&(si.z=1),si.normalize(),Gs.crossVectors(i,si),Gs.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Gs.crossVectors(i,si)),Gs.normalize(),Zl.crossVectors(si,Gs),s[0]=Gs.x,s[4]=Zl.x,s[8]=si.x,s[1]=Gs.y,s[5]=Zl.y,s[9]=si.y,s[2]=Gs.z,s[6]=Zl.z,s[10]=si.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],p=i[2],y=i[6],m=i[10],g=i[14],_=i[3],S=i[7],v=i[11],b=i[15],M=s[0],x=s[4],T=s[8],I=s[12],P=s[1],D=s[5],O=s[9],k=s[13],G=s[2],W=s[6],Y=s[10],V=s[14],et=s[3],q=s[7],nt=s[11],gt=s[15];return r[0]=a*M+o*P+l*G+c*et,r[4]=a*x+o*D+l*W+c*q,r[8]=a*T+o*O+l*Y+c*nt,r[12]=a*I+o*k+l*V+c*gt,r[1]=h*M+u*P+d*G+f*et,r[5]=h*x+u*D+d*W+f*q,r[9]=h*T+u*O+d*Y+f*nt,r[13]=h*I+u*k+d*V+f*gt,r[2]=p*M+y*P+m*G+g*et,r[6]=p*x+y*D+m*W+g*q,r[10]=p*T+y*O+m*Y+g*nt,r[14]=p*I+y*k+m*V+g*gt,r[3]=_*M+S*P+v*G+b*et,r[7]=_*x+S*D+v*W+b*q,r[11]=_*T+S*O+v*Y+b*nt,r[15]=_*I+S*k+v*V+b*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],p=t[3],y=t[7],m=t[11],g=t[15],_=l*f-c*d,S=o*f-c*u,v=o*d-l*u,b=a*f-c*h,M=a*d-l*h,x=a*u-o*h;return e*(y*_-m*S+g*v)-i*(p*_-m*b+g*M)+s*(p*S-y*b+g*x)-r*(p*v-y*M+m*x)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],h=t[10];return e*(a*h-o*c)-i*(r*h-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],p=t[12],y=t[13],m=t[14],g=t[15],_=e*o-i*a,S=e*l-s*a,v=e*c-r*a,b=i*l-s*o,M=i*c-r*o,x=s*c-r*l,T=h*y-u*p,I=h*m-d*p,P=h*g-f*p,D=u*m-d*y,O=u*g-f*y,k=d*g-f*m,G=_*k-S*O+v*D+b*P-M*I+x*T;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let W=1/G;return t[0]=(o*k-l*O+c*D)*W,t[1]=(s*O-i*k-r*D)*W,t[2]=(y*x-m*M+g*b)*W,t[3]=(d*M-u*x-f*b)*W,t[4]=(l*P-a*k-c*I)*W,t[5]=(e*k-s*P+r*I)*W,t[6]=(m*v-p*x-g*S)*W,t[7]=(h*x-d*v+f*S)*W,t[8]=(a*O-o*P+c*T)*W,t[9]=(i*P-e*O-r*T)*W,t[10]=(p*M-y*v+g*_)*W,t[11]=(u*v-h*M-f*_)*W,t[12]=(o*I-a*D-l*T)*W,t[13]=(e*D-i*I+s*T)*W,t[14]=(y*S-p*b-m*_)*W,t[15]=(h*b-u*S+d*_)*W,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,f=r*h,p=r*u,y=a*h,m=a*u,g=o*u,_=l*c,S=l*h,v=l*u,b=i.x,M=i.y,x=i.z;return s[0]=(1-(y+g))*b,s[1]=(f+v)*b,s[2]=(p-S)*b,s[3]=0,s[4]=(f-v)*M,s[5]=(1-(d+g))*M,s[6]=(m+_)*M,s[7]=0,s[8]=(p+S)*x,s[9]=(m-_)*x,s[10]=(1-(d+y))*x,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=ia.set(s[0],s[1],s[2]).length(),o=ia.set(s[4],s[5],s[6]).length(),l=ia.set(s[8],s[9],s[10]).length();r<0&&(a=-a),wi.copy(this);let c=1/a,h=1/o,u=1/l;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=h,wi.elements[5]*=h,wi.elements[6]*=h,wi.elements[8]*=u,wi.elements[9]*=u,wi.elements[10]*=u,e.setFromRotationMatrix(wi),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),p,y;if(l)p=r/(a-r),y=a*r/(a-r);else if(o===pi)p=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===_a)p=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=pi,l=!1){let c=this.elements,h=2/(e-t),u=2/(i-s),d=-(e+t)/(e-t),f=-(i+s)/(i-s),p,y;if(l)p=1/(a-r),y=a/(a-r);else if(o===pi)p=-2/(a-r),y=-(a+r)/(a-r);else if(o===_a)p=-1/(a-r),y=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}};ih.prototype.isMatrix4=!0;var ke=ih,ia=new L,wi=new ke,zx=new L(0,0,0),Gx=new L(1,1,1),Gs=new L,Zl=new L,si=new L,im=new ke,sm=new ai,$i=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-oe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(oe(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:Jt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return im.makeRotationFromQuaternion(t),this.setFromRotationMatrix(im,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return sm.setFromEuler(this),this.setFromQuaternion(sm,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};$i.DEFAULT_ORDER="XYZ";var Sa=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Hx=0,rm=new L,sa=new ai,ds=new ke,Jl=new L,oo=new L,Vx=new L,Wx=new ai,am=new L(1,0,0),om=new L(0,1,0),lm=new L(0,0,1),cm={type:"added"},Xx={type:"removed"},ra={type:"childadded",child:null},Yu={type:"childremoved",child:null},Zu=!0,Ju=!0,On=class n extends Pi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Hx++}),this.uuid=Gr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new $i,i=new ai,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ke},normalMatrix:{value:new ie}}),this.matrix=new ke,this.matrixWorld=new ke,this.matrixAutoUpdate=Zu,this.matrixWorldAutoUpdate=Ju,this.matrixWorldNeedsUpdate=!1,this.layers=new Sa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.multiply(sa),this}rotateOnWorldAxis(t,e){return sa.setFromAxisAngle(t,e),this.quaternion.premultiply(sa),this}rotateX(t){return this.rotateOnAxis(am,t)}rotateY(t){return this.rotateOnAxis(om,t)}rotateZ(t){return this.rotateOnAxis(lm,t)}translateOnAxis(t,e){return rm.copy(t).applyQuaternion(this.quaternion),this.position.add(rm.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(am,t)}translateY(t){return this.translateOnAxis(om,t)}translateZ(t){return this.translateOnAxis(lm,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ds.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Jl.copy(t):Jl.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),oo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ds.lookAt(oo,Jl,this.up):ds.lookAt(Jl,oo,this.up),this.quaternion.setFromRotationMatrix(ds),s&&(ds.extractRotation(s.matrixWorld),sa.setFromRotationMatrix(ds),this.quaternion.premultiply(sa.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Yt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(cm),ra.child=t,this.dispatchEvent(ra),ra.child=null):Yt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Xx),Yu.child=t,this.dispatchEvent(Yu),Yu.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ds.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ds.multiply(t.parent.matrixWorld)),t.applyMatrix4(ds),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(cm),ra.child=t,this.dispatchEvent(ra),ra.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,t,Vx),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(oo,Wx,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu}static set DEFAULT_MATRIX_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zu=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ju}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){mi('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Ju=t}};On.DEFAULT_UP=new L(0,1,0);var Je=class extends On{constructor(){super(),this.isGroup=!0,this.type="Group"}},qx={type:"move"},wa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Je,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Je,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Je,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let y of t.hand.values()){let m=e.getJointPose(y,i),g=this._getHandJoint(c,y);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,p=.005;c.inputState.pinching&&d>f+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qx)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Je;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},v0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},Tr={h:0,s:0,l:0};function Ku(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var ae=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=gn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=Ae.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ae.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=Ae.workingColorSpace){if(t=jd(t,1),e=oe(e,0,1),i=oe(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ku(a,r,t+1/3),this.g=Ku(a,r,t),this.b=Ku(a,r,t-1/3)}return Ae.colorSpaceToWorking(this,s),this}setStyle(t,e=gn){function i(r){r!==void 0&&parseFloat(r)<1&&Jt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Jt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Jt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=gn){let i=v0[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Jt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xs(t.r),this.g=xs(t.g),this.b=xs(t.b),this}copyLinearToSRGB(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=gn){return Ae.workingToColorSpace(Fn.copy(this),t),Math.round(oe(Fn.r*255,0,255))*65536+Math.round(oe(Fn.g*255,0,255))*256+Math.round(oe(Fn.b*255,0,255))}getHexString(t=gn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ae.workingColorSpace){Ae.workingToColorSpace(Fn.copy(this),e);let i=Fn.r,s=Fn.g,r=Fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ae.workingColorSpace){return Ae.workingToColorSpace(Fn.copy(this),e),t.r=Fn.r,t.g=Fn.g,t.b=Fn.b,t}getStyle(t=gn){Ae.workingToColorSpace(Fn.copy(this),t);let e=Fn.r,i=Fn.g,s=Fn.b;return t!==gn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ti),this.setHSL(Ti.h+t,Ti.s+e,Ti.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ti),t.getHSL(Tr),Ti.s===0&&(Ti.h=Tr.h),Tr.s===0&&(Tr.h=Ti.h);let i=go(Ti.h,Tr.h,e),s=go(Ti.s,Tr.s,e),r=go(Ti.l,Tr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new ae;ae.NAMES=v0;var Xs=class extends On{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new $i,this.environmentIntensity=1,this.environmentRotation=new $i,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ai=new L,fs=new L,ju=new L,ps=new L,aa=new L,oa=new L,hm=new L,Qu=new L,td=new L,ed=new L,nd=new Xe,id=new Xe,sd=new Xe,wo=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Ai.subVectors(t,e),s.cross(Ai);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Ai.subVectors(s,e),fs.subVectors(i,e),ju.subVectors(t,e);let a=Ai.dot(Ai),o=Ai.dot(fs),l=Ai.dot(ju),c=fs.dot(fs),h=fs.dot(ju),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(c*l-o*h)*d,p=(a*h-o*l)*d;return r.set(1-f-p,p,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ps)===null?!1:ps.x>=0&&ps.y>=0&&ps.x+ps.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ps)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ps.x),l.addScaledVector(a,ps.y),l.addScaledVector(o,ps.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return nd.setScalar(0),id.setScalar(0),sd.setScalar(0),nd.fromBufferAttribute(t,e),id.fromBufferAttribute(t,i),sd.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nd,r.x),a.addScaledVector(id,r.y),a.addScaledVector(sd,r.z),a}static isFrontFacing(t,e,i,s){return Ai.subVectors(i,e),fs.subVectors(t,e),Ai.cross(fs).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ai.subVectors(this.c,this.b),fs.subVectors(this.a,this.b),Ai.cross(fs).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;aa.subVectors(s,i),oa.subVectors(r,i),Qu.subVectors(t,i);let l=aa.dot(Qu),c=oa.dot(Qu);if(l<=0&&c<=0)return e.copy(i);td.subVectors(t,s);let h=aa.dot(td),u=oa.dot(td);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0&&l-h>0)return a=l/(l-h),e.copy(i).addScaledVector(aa,a);ed.subVectors(t,r);let f=aa.dot(ed),p=oa.dot(ed);if(p>=0&&f<=p)return e.copy(r);let y=f*c-l*p;if(y<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(i).addScaledVector(oa,o);let m=h*p-f*u;if(m<=0&&u-h>=0&&f-p>=0)return hm.subVectors(r,s),o=(u-h)/(u-h+(f-p)),e.copy(s).addScaledVector(hm,o);let g=1/(m+y+d);return a=y*g,o=d*g,e.copy(i).addScaledVector(aa,a).addScaledVector(oa,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ei):Ei.fromBufferAttribute(r,a),Ei.applyMatrix4(t.matrixWorld),this.expandByPoint(Ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kl.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kl.copy(i.boundingBox)),Kl.applyMatrix4(t.matrixWorld),this.union(Kl)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Ei),Ei.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(lo),jl.subVectors(this.max,lo),la.subVectors(t.a,lo),ca.subVectors(t.b,lo),ha.subVectors(t.c,lo),!rd($x,la,ca,ha,jl)))return!1;Hs.subVectors(ca,la),Vs.subVectors(ha,ca),Ar.subVectors(la,ha);let e=[0,-Hs.z,Hs.y,0,-Vs.z,Vs.y,0,-Ar.z,Ar.y,Hs.z,0,-Hs.x,Vs.z,0,-Vs.x,Ar.z,0,-Ar.x,-Hs.y,Hs.x,0,-Vs.y,Vs.x,0,-Ar.y,Ar.x,0];return rd(e,la,ca,ha,jl)?(Ql.crossVectors(Hs,Vs),e=[Ql.x,Ql.y,Ql.z],rd(e,la,ca,ha,jl)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ms[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ms[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ms[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ms[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ms[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ms[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ms[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ms[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ms),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ms=[new L,new L,new L,new L,new L,new L,new L,new L],Ei=new L,Kl=new Yi,la=new L,ca=new L,ha=new L,Hs=new L,Vs=new L,Ar=new L,lo=new L,jl=new L,Ql=new L,Er=new L,$x=[1,0,0,0,1,0,0,0,1];function rd(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Er.fromArray(n,r);let o=s.x*Math.abs(Er.x)+s.y*Math.abs(Er.y)+s.z*Math.abs(Er.z),l=t.dot(Er),c=e.dot(Er),h=i.dot(Er);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var fn=new L,tc=new it,Yx=0,Ri=class extends Pi{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Yx++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=f0,this.updateRanges=[],this.gpuType=ui,this.version=0,this._normalizationScale=t!==void 0?Qd(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)tc.fromBufferAttribute(this,e),tc.applyMatrix3(t),this.setXY(e,tc.x,tc.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix3(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyMatrix4(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.applyNormalMatrix(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fn.fromBufferAttribute(this,e),fn.transformDirection(t),this.setXYZ(e,fn.x,fn.y,fn.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):y0(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):_0(t,this.array)}};var To=class extends Ri{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Ao=class extends Ri{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var ve=class extends Ri{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zx=new Yi,co=new L,ad=new L,qs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Zx.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;co.subVectors(t,this.center);let e=co.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(co,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ad.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(co.copy(t.center).add(ad)),this.expandByPoint(co.copy(t.center).sub(ad))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Jx=0,fi=new ke,od=new On,ua=new L,ri=new Yi,ho=new Yi,Vi=new L,ec=new L,nc=new L,Cn=class n extends Pi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jx++}),this.uuid=Gr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(_x(t)?Ao:To)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return fi.makeRotationFromQuaternion(t),this.applyMatrix4(fi),this}rotateX(t){return fi.makeRotationX(t),this.applyMatrix4(fi),this}rotateY(t){return fi.makeRotationY(t),this.applyMatrix4(fi),this}rotateZ(t){return fi.makeRotationZ(t),this.applyMatrix4(fi),this}translate(t,e,i){return fi.makeTranslation(t,e,i),this.applyMatrix4(fi),this}scale(t,e,i){return fi.makeScale(t,e,i),this.applyMatrix4(fi),this}lookAt(t){return od.lookAt(t),od.updateMatrix(),this.applyMatrix4(od.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ua).negate(),this.translate(ua.x,ua.y,ua.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new ve(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Jt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];ri.setFromBufferAttribute(r),this.morphTargetsRelative?(ec.addVectors(this.boundingBox.min,ri.min),nc.addVectors(this.boundingBox.max,ri.max),this.boundingBox.expandByPoint(ec),this.boundingBox.expandByPoint(nc)):(this.boundingBox.expandByPoint(ri.min),this.boundingBox.expandByPoint(ri.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Yt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Yt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(ri.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];ho.setFromBufferAttribute(o),this.morphTargetsRelative?(ec.addVectors(ri.min,ho.min),nc.addVectors(ri.max,ho.max),ri.expandByPoint(ec),ri.expandByPoint(nc)):(ri.expandByPoint(ho.min),ri.expandByPoint(ho.max))}ri.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Vi.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Vi));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Vi.fromBufferAttribute(o,c),l&&(ua.fromBufferAttribute(t,c),Vi.add(ua)),s=Math.max(s,i.distanceToSquared(Vi))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Yt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Yt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new Ri(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new L,l[I]=new L;let h=new L,u=new L,d=new L,f=new it,p=new it,y=new it,m=new L,g=new L;function _(I,P,D){c[I]=c[P]=c[D]=1,h.fromBufferAttribute(i,I),u.fromBufferAttribute(i,P),d.fromBufferAttribute(i,D),f.fromBufferAttribute(r,I),p.fromBufferAttribute(r,P),y.fromBufferAttribute(r,D),u.sub(h),d.sub(h),p.sub(f),y.sub(f);let O=1/(p.x*y.y-y.x*p.y);isFinite(O)&&(m.copy(u).multiplyScalar(y.y).addScaledVector(d,-p.y).multiplyScalar(O),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-y.x).multiplyScalar(O),o[I].add(m),o[P].add(m),o[D].add(m),l[I].add(g),l[P].add(g),l[D].add(g))}let S=this.groups;S.length===0&&(S=[{start:0,count:t.count}]);for(let I=0,P=S.length;I<P;++I){let D=S[I],O=D.start,k=D.count;for(let G=O,W=Math.min(t.count,O+k);G<W;G+=3)_(t.getX(G+0),t.getX(G+1),t.getX(G+2))}let v=new L,b=new L,M=new L,x=new L;function T(I){M.fromBufferAttribute(s,I),x.copy(M);let P=o[I];v.copy(P),v.sub(M.multiplyScalar(M.dot(P))).normalize(),v.lengthSq()===0&&(Math.abs(x.x)<.9?v.set(1,0,0):v.set(0,1,0),v.crossVectors(x,v).normalize()),b.crossVectors(x,P);let O=b.dot(l[I])<0?-1:1;a.setXYZW(I,v.x,v.y,v.z,O)}for(let I=0,P=i.count;I<P;++I)c[I]&&T(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new Ri(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,c=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let p=t.getX(d+0),y=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,y),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,y),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(y,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Vi.fromBufferAttribute(t,e),Vi.normalize(),t.setXYZ(e,Vi.x,Vi.y,Vi.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),f=0,p=0;for(let y=0,m=l.length;y<m;y++){o.isInterleavedBufferAttribute?f=l[y]*o.data.stride+o.offset:f=l[y]*h;for(let g=0;g<h;g++)d[p++]=c[f++]}return new Ri(d,h,u)}if(this.index===null)return Jt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}};var ld=new L,Kx=new L,jx=new ie,Rn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ld.subVectors(i,e).cross(Kx.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(ld),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||jx.getNormalMatrix(t),s=this.coplanarPoint(ld).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Qx=0,ys=class extends Pi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qx++}),this.uuid=Gr(),this.name="",this.type="Material",this.blending=Ua,this.side=Qs,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Cd,this.blendDst=Id,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ae(0,0,0),this.blendAlpha=0,this.depthFunc=xa,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=o0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wc,this.stencilZFail=wc,this.stencilZPass=wc,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Jt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Jt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new ae().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Rn().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new it().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new it().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var gs=new L,cd=new L,ic=new L,sc=new L,Ir=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gs)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gs.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gs.copy(this.origin).addScaledVector(this.direction,e),gs.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cd.copy(t).add(e).multiplyScalar(.5),ic.copy(e).sub(t).normalize(),sc.copy(this.origin).sub(cd);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ic),o=sc.dot(this.direction),l=-sc.dot(ic),c=sc.lengthSq(),h=Math.abs(1-a*a),u,d,f,p;if(h>0)if(u=a*l-o,d=a*o-l,p=r*h,u>=0)if(d>=-p)if(d<=p){let y=1/h;u*=y,d*=y,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-p?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c):d<=p?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(cd).addScaledVector(ic,d),f}intersectSphere(t,e){if(t.radius<0)return null;gs.subVectors(t.center,this.origin);let i=gs.dot(this.direction),s=gs.dot(gs)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,gs)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,h=o.z,u=t.x-a.x,d=t.y-a.y,f=t.z-a.z,p=e.x-a.x,y=e.y-a.y,m=e.z-a.z,g=i.x-a.x,_=i.y-a.y,S=i.z-a.z,v=Math.abs(l),b=Math.abs(c),M=Math.abs(h),x,T,I,P,D,O,k,G,W,Y,V,et;if(v>=b&&v>=M?(I=l,O=u,W=p,et=g,l>=0?(x=c,T=h,P=d,D=f,k=y,G=m,Y=_,V=S):(x=h,T=c,P=f,D=d,k=m,G=y,Y=S,V=_)):b>=M?(I=c,O=d,W=y,et=_,c>=0?(x=h,T=l,P=f,D=u,k=m,G=p,Y=S,V=g):(x=l,T=h,P=u,D=f,k=p,G=m,Y=g,V=S)):(I=h,O=f,W=m,et=S,h>=0?(x=l,T=c,P=u,D=d,k=p,G=y,Y=g,V=_):(x=c,T=l,P=d,D=u,k=y,G=p,Y=_,V=g)),I===0)return null;let q=x/I,nt=T/I,gt=1/I,Ct=P-q*O,se=D-nt*O,Z=k-q*W,St=G-nt*W,Lt=Y-q*et,Gt=V-nt*et,wt=Lt*St-Gt*Z,Ht=Ct*Gt-se*Lt,qe=Z*se-St*Ct;if(s){if(wt<0||Ht<0||qe<0)return null}else if((wt<0||Ht<0||qe<0)&&(wt>0||Ht>0||qe>0))return null;let qt=wt+Ht+qe;if(qt===0)return null;let fe=gt*(wt*O+Ht*W+qe*et);return(qt>0?fe<0:fe>0)?null:this.at(fe/qt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Zn=class extends ys{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},um=new ke,Rr=new Ir,rc=new qs,dm=new L,ac=new L,oc=new L,lc=new L,fm=new L,pm=new L,mm=new L,cc=new it,hc=new it,uc=new it,hd=new Xe,dc=new Xe,gm=new L,fc=new L,le=class extends On{constructor(t=new Cn,e=new Zn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){dc.setScalar(0);for(let c=0,h=a.length;c<h;c++){let u=l[c];u!==0&&(hd.fromBufferAttribute(a[c],e),o?dc.addScaledVector(hd,u):dc.addScaledVector(hd.sub(i),u))}i.add(dc)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),rc.copy(i.boundingSphere),rc.applyMatrix4(r),Rr.copy(t.ray).recast(t.near),!(rc.containsPoint(Rr.origin)===!1&&(Rr.intersectSphere(rc,dm)===null||Rr.origin.distanceToSquared(dm)>(t.far-t.near)**2))&&(um.copy(r).invert(),Rr.copy(t.ray).applyMatrix4(um),!(i.boundingBox!==null&&Rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Rr)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=S;v<b;v+=3){let M=o.getX(v),x=o.getX(v+1),T=o.getX(v+2);s=pc(this,g,t,i,c,h,u,M,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(o.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=o.getX(m),S=o.getX(m+1),v=o.getX(m+2);s=pc(this,a,t,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,y=d.length;p<y;p++){let m=d[p],g=a[m.materialIndex],_=Math.max(m.start,f.start),S=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let v=_,b=S;v<b;v+=3){let M=v,x=v+1,T=v+2;s=pc(this,g,t,i,c,h,u,M,x,T),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let p=Math.max(0,f.start),y=Math.min(l.count,f.start+f.count);for(let m=p,g=y;m<g;m+=3){let _=m,S=m+1,v=m+2;s=pc(this,a,t,i,c,h,u,_,S,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ty(n,t,e,i,s,r,a,o){let l;if(t.side===In?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Qs,o),l===null)return null;fc.copy(o),fc.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(fc);return c<e.near||c>e.far?null:{distance:c,point:fc.clone(),object:n}}function pc(n,t,e,i,s,r,a,o,l,c){n.getVertexAttribute("position",o,ac),n.getVertexAttribute("position",l,oc),n.getVertexAttribute("position",c,lc);let h=ty(n,t,e,i,ac,oc,lc,gm);if(h){let u=new L;wo.getBarycoord(gm,ac,oc,lc,u),s&&(n.getVertexAttribute("uv",o,cc),n.getVertexAttribute("uv",l,hc),n.getVertexAttribute("uv",c,uc),h.uv=new it().addScaledVector(cc,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),r&&(n.getVertexAttribute("uv1",o,cc),n.getVertexAttribute("uv1",l,hc),n.getVertexAttribute("uv1",c,uc),h.uv1=new it().addScaledVector(cc,u.x).addScaledVector(hc,u.y).addScaledVector(uc,u.z)),a&&(n.getVertexAttribute("normal",o,fm),n.getVertexAttribute("normal",l,pm),n.getVertexAttribute("normal",c,mm),h.normal=new L().addScaledVector(fm,u.x).addScaledVector(pm,u.y).addScaledVector(mm,u.z),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new L,materialIndex:0};wo.getNormal(ac,oc,lc,d.normal),h.face=d,h.barycoord=u}return h}var Eo=class extends Yn{constructor(t=null,e=1,i=1,s,r,a,o,l,c=nn,h=nn,u,d){super(null,a,o,l,c,h,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $s=class extends Ri{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},da=new ke,xm=new ke,mc=[],ym=new Yi,ey=new ke,uo=new le,fo=new qs,Ro=class extends le{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new $s(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,ey)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new Yi),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,da),ym.copy(t.boundingBox).applyMatrix4(da),this.boundingBox.union(ym)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new qs),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,da),fo.copy(t.boundingSphere).applyMatrix4(da),this.boundingSphere.union(fo)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),this.morphTexture=t.morphTexture!==null?t.morphTexture.clone():null,this.instanceColor=t.instanceColor!==null?t.instanceColor.clone():null,this.count=t.count,this.boundingBox=t.boundingBox!==null?t.boundingBox.clone():null,this.boundingSphere=t.boundingSphere!==null?t.boundingSphere.clone():null,this}getColorAt(t,e){return this.instanceColor===null?e.setRGB(1,1,1):e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){return e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let i=e.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=t*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(t,e){let i=this.matrixWorld,s=this.count;if(uo.geometry=this.geometry,uo.material=this.material,uo.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),fo.copy(this.boundingSphere),fo.applyMatrix4(i),t.ray.intersectsSphere(fo)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,da),xm.multiplyMatrices(i,da),uo.matrixWorld=xm,uo.raycast(t,mc);for(let a=0,o=mc.length;a<o;a++){let l=mc[a];l.instanceId=r,l.object=this,e.push(l)}mc.length=0}}setColorAt(t,e){return this.instanceColor===null&&(this.instanceColor=new $s(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3),this}setMatrixAt(t,e){return e.toArray(this.instanceMatrix.array,t*16),this}setMorphAt(t,e){let i=e.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new Eo(new Float32Array(s*this.count),s,this.count,ch,ui));let r=this.morphTexture.source.data.data,a=0;for(let c=0;c<i.length;c++)a+=i[c];let o=this.geometry.morphTargetsRelative?1:1-a,l=s*t;return r[l]=o,r.set(i,l+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},Pr=new qs,ny=new it(.5,.5),gc=new L,Ys=class{constructor(t=new Rn,e=new Rn,i=new Rn,s=new Rn,r=new Rn,a=new Rn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=pi,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],h=r[4],u=r[5],d=r[6],f=r[7],p=r[8],y=r[9],m=r[10],g=r[11],_=r[12],S=r[13],v=r[14],b=r[15];if(s[0].setComponents(c-a,f-h,g-p,b-_).normalize(),s[1].setComponents(c+a,f+h,g+p,b+_).normalize(),s[2].setComponents(c+o,f+u,g+y,b+S).normalize(),s[3].setComponents(c-o,f-u,g-y,b-S).normalize(),i)s[4].setComponents(l,d,m,v).normalize(),s[5].setComponents(c-l,f-d,g-m,b-v).normalize();else if(s[4].setComponents(c-l,f-d,g-m,b-v).normalize(),e===pi)s[5].setComponents(c+l,f+d,g+m,b+v).normalize();else if(e===_a)s[5].setComponents(l,d,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Pr.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Pr.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Pr)}intersectsSprite(t){Pr.center.set(0,0,0);let e=ny.distanceTo(t.center);return Pr.radius=.7071067811865476+e,Pr.applyMatrix4(t.matrixWorld),this.intersectsSphere(Pr)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(gc.x=s.normal.x>0?t.max.x:t.min.x,gc.y=s.normal.y>0?t.max.y:t.min.y,gc.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(gc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},_m=new ke,Fc=class n{constructor(){this.coordinateSystem=pi,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];_m.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ys),i[s].setFromProjectionMatrix(_m,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ys),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var Po=class extends Yn{constructor(t=[],e=Ms,i,s,r,a,o,l,c,h){super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},_s=class extends Yn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var vs=class extends Yn{constructor(t,e,i=Li,s,r,a,o=nn,l=nn,c,h=qi,u=1){if(h!==qi&&h!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:t,height:e,depth:u};super(d,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ma(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Co=class extends vs{constructor(t,e=Li,i=Ms,s,r,a=nn,o=nn,l,c=qi){let h={width:t,height:t,depth:1},u=[h,h,h,h,h,h];super(t,t,e,i,s,r,a,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Io=class extends Yn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Bn=class n extends Cn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,f=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2));function p(y,m,g,_,S,v,b,M,x,T,I){let P=v/x,D=b/T,O=v/2,k=b/2,G=M/2,W=x+1,Y=T+1,V=0,et=0,q=new L;for(let nt=0;nt<Y;nt++){let gt=nt*D-k;for(let Ct=0;Ct<W;Ct++){let se=Ct*P-O;q[y]=se*_,q[m]=gt*S,q[g]=G,c.push(q.x,q.y,q.z),q[y]=0,q[m]=0,q[g]=M>0?1:-1,h.push(q.x,q.y,q.z),u.push(Ct/x),u.push(1-nt/T),V+=1}}for(let nt=0;nt<T;nt++)for(let gt=0;gt<x;gt++){let Ct=d+gt+W*nt,se=d+gt+W*(nt+1),Z=d+(gt+1)+W*(nt+1),St=d+(gt+1)+W*nt;l.push(Ct,se,St),l.push(se,Z,St),et+=6}o.addGroup(f,et,I),f+=et,d+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Lo=class n extends Cn{constructor(t=1,e=32,i=0,s=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:s},e=Math.max(3,e);let r=[],a=[],o=[],l=[],c=new L,h=new it;a.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let f=i+u/e*s;c.x=t*Math.cos(f),c.y=t*Math.sin(f),a.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("normal",new ve(o,3)),this.setAttribute("uv",new ve(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.segments,t.thetaStart,t.thetaLength)}},bs=class n extends Cn{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],p=0,y=[],m=i/2,g=0;_(),a===!1&&(t>0&&S(!0),e>0&&S(!1)),this.setIndex(h),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function _(){let v=new L,b=new L,M=0,x=(e-t)/i;for(let T=0;T<=r;T++){let I=[],P=T/r,D=P*(e-t)+t;for(let O=0;O<=s;O++){let k=O/s,G=k*l+o,W=Math.sin(G),Y=Math.cos(G);b.x=D*W,b.y=-P*i+m,b.z=D*Y,u.push(b.x,b.y,b.z),v.set(W,x,Y).normalize(),d.push(v.x,v.y,v.z),f.push(k,1-P),I.push(p++)}y.push(I)}for(let T=0;T<s;T++)for(let I=0;I<r;I++){let P=y[I][T],D=y[I+1][T],O=y[I+1][T+1],k=y[I][T+1];(t>0||I!==0)&&(h.push(P,D,k),M+=3),(e>0||I!==r-1)&&(h.push(D,O,k),M+=3)}c.addGroup(g,M,0),g+=M}function S(v){let b=p,M=new it,x=new L,T=0,I=v===!0?t:e,P=v===!0?1:-1;for(let O=1;O<=s;O++)u.push(0,m*P,0),d.push(0,P,0),f.push(.5,.5),p++;let D=p;for(let O=0;O<=s;O++){let G=O/s*l+o,W=Math.cos(G),Y=Math.sin(G);x.x=I*Y,x.y=m*P,x.z=I*W,u.push(x.x,x.y,x.z),d.push(0,P,0),M.x=W*.5+.5,M.y=Y*.5*P+.5,f.push(M.x,M.y),p++}for(let O=0;O<s;O++){let k=b+O,G=D+O;v===!0?h.push(G,G+1,k):h.push(G+1,G,k),T+=3}c.addGroup(g,T,v===!0?1:2),g+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Do=class n extends bs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var li=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){Jt("Curve: .getPoint() not implemented.")}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new it:new L);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e=!1){let i=new L,s=[],r=[],a=[],o=new L,l=new ke;for(let f=0;f<=t;f++){let p=f/t;s[f]=this.getTangentAt(p,new L)}r[0]=new L,a[0]=new L;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let p=Math.acos(oe(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(oe(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let p=1;p<=t;p++)r[p].applyMatrix4(l.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this.cacheArcLengths=null,this}},Ta=class extends li{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new it){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*h-f*u+this.aX,c=d*u+f*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Oc=class extends Ta{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function ef(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,f=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var vm=new L,bm=new L,ud=new ef,dd=new ef,fd=new ef,Aa=class extends li{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(bm.subVectors(s[0],s[1]).add(s[0]),c=bm);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(vm.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=vm),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,p=Math.pow(c.distanceToSquared(u),f),y=Math.pow(u.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(h),f);y<1e-4&&(y=1),p<1e-4&&(p=y),m<1e-4&&(m=y),ud.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,p,y,m),dd.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,p,y,m),fd.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,p,y,m)}else this.curveType==="catmullrom"&&(ud.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),dd.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),fd.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(ud.calc(l),dd.calc(l),fd.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Mm(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function iy(n,t){let e=1-n;return e*e*t}function sy(n,t){return 2*(1-n)*n*t}function ry(n,t){return n*n*t}function xo(n,t,e,i){return iy(n,t)+sy(n,e)+ry(n,i)}function ay(n,t){let e=1-n;return e*e*e*t}function oy(n,t){let e=1-n;return 3*e*e*n*t}function ly(n,t){return 3*(1-n)*n*n*t}function cy(n,t){return n*n*n*t}function yo(n,t,e,i,s){return ay(n,t)+oy(n,e)+ly(n,i)+cy(n,s)}var No=class extends li{constructor(t=new it,e=new it,i=new it,s=new it){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Bc=class extends li{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(yo(t,s.x,r.x,a.x,o.x),yo(t,s.y,r.y,a.y,o.y),yo(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ko=class extends li{constructor(t=new it,e=new it){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new it){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new it){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},zc=class extends li{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Uo=class extends li{constructor(t=new it,e=new it,i=new it){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new it){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Fo=class extends li{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(xo(t,s.x,r.x,a.x),xo(t,s.y,r.y,a.y),xo(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Oo=class extends li{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new it){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(Mm(o,l.x,c.x,h.x,u.x),Mm(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new it().fromArray(s))}return this}},Gc=Object.freeze({__proto__:null,ArcCurve:Oc,CatmullRomCurve3:Aa,CubicBezierCurve:No,CubicBezierCurve3:Bc,EllipseCurve:Ta,LineCurve:ko,LineCurve3:zc,QuadraticBezierCurve:Uo,QuadraticBezierCurve3:Fo,SplineCurve:Oo}),Hc=class extends li{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Gc[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this.cacheLengths=null,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Gc[s.type]().fromJSON(s))}return this.cacheLengths=null,this}},Bo=class extends Hc{constructor(t){super(),this.type="Path",this.currentPoint=new it,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ko(this.currentPoint.clone(),new it(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new Uo(this.currentPoint.clone(),new it(t,e),new it(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new No(this.currentPoint.clone(),new it(t,e),new it(i,s),new it(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new Oo(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new Ta(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},Zs=class extends Bo{constructor(t){super(t),this.uuid=Gr(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new Bo().fromJSON(s))}return this}};function hy(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=b0(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,l,c;if(i&&(r=my(n,t,r,e)),n.length>80*e){o=n[0],l=n[1];let h=o,u=l;for(let d=e;d<s;d+=e){let f=n[d],p=n[d+1];f<o&&(o=f),p<l&&(l=p),f>h&&(h=f),p>u&&(u=p)}c=Math.max(h-o,u-l),c=c!==0?32767/c:0}return zo(r,a,e,o,l,c,0),a}function b0(n,t,e,i,s){let r;if(s===Ay(n,t,e,i)>0)for(let a=t;a<e;a+=i)r=Sm(a/i|0,n[a],n[a+1],r);else for(let a=e-i;a>=t;a-=i)r=Sm(a/i|0,n[a],n[a+1],r);return r&&Ea(r,r.next)&&(Ho(r),r=r.next),r}function Lr(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Ea(e,e.next)||en(e.prev,e,e.next)===0)){if(Ho(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function zo(n,t,e,i,s,r,a){if(!n)return;!a&&r&&vy(n,i,s,r);let o=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(r?dy(n,i,s,r):uy(n)){t.push(l.i,n.i,c.i),Ho(n),n=c.next,o=c.next;continue}if(n=c,n===o){a?a===1?(n=fy(Lr(n),t),zo(n,t,e,i,s,r,2)):a===2&&py(n,t,e,i,s,r):zo(Lr(n),t,e,i,s,r,1);break}}}function uy(n){let t=n.prev,e=n,i=n.next;if(en(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,l=e.y,c=i.y,h=Math.min(s,r,a),u=Math.min(o,l,c),d=Math.max(s,r,a),f=Math.max(o,l,c),p=i.next;for(;p!==t;){if(p.x>=h&&p.x<=d&&p.y>=u&&p.y<=f&&po(s,o,r,l,a,c,p.x,p.y)&&en(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function dy(n,t,e,i){let s=n.prev,r=n,a=n.next;if(en(s,r,a)>=0)return!1;let o=s.x,l=r.x,c=a.x,h=s.y,u=r.y,d=a.y,f=Math.min(o,l,c),p=Math.min(h,u,d),y=Math.max(o,l,c),m=Math.max(h,u,d),g=_d(f,p,t,e,i),_=_d(y,m,t,e,i),S=n.prevZ,v=n.nextZ;for(;S&&S.z>=g&&v&&v.z<=_;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&po(o,h,l,u,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0||(S=S.prevZ,v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&po(o,h,l,u,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;S&&S.z>=g;){if(S.x>=f&&S.x<=y&&S.y>=p&&S.y<=m&&S!==s&&S!==a&&po(o,h,l,u,c,d,S.x,S.y)&&en(S.prev,S,S.next)>=0)return!1;S=S.prevZ}for(;v&&v.z<=_;){if(v.x>=f&&v.x<=y&&v.y>=p&&v.y<=m&&v!==s&&v!==a&&po(o,h,l,u,c,d,v.x,v.y)&&en(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function fy(n,t){let e=n;do{let i=e.prev,s=e.next.next;!Ea(i,s)&&S0(i,e,e.next,s)&&Go(i,s)&&Go(s,i)&&(t.push(i.i,e.i,s.i),Ho(e),Ho(e.next),e=n=s),e=e.next}while(e!==n);return Lr(e)}function py(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Sy(a,o)){let l=w0(a,o);a=Lr(a,a.next),l=Lr(l,l.next),zo(a,t,e,i,s,r,0),zo(l,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function my(n,t,e,i){let s=[];for(let r=0,a=t.length;r<a;r++){let o=t[r]*i,l=r<a-1?t[r+1]*i:n.length,c=b0(n,o,l,i,!1);c===c.next&&(c.steiner=!0),s.push(My(c))}s.sort(gy);for(let r=0;r<s.length;r++)e=xy(s[r],e);return e}function gy(n,t){let e=n.x-t.x;if(e===0&&(e=n.y-t.y,e===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),s=(t.next.y-t.y)/(t.next.x-t.x);e=i-s}return e}function xy(n,t){let e=yy(n,t);if(!e)return t;let i=w0(e,n);return Lr(i,i.next),Lr(e,e.next)}function yy(n,t){let e=t,i=n.x,s=n.y,r=-1/0,a;if(Ea(n,e))return e;do{if(Ea(n,e.next))return e.next;if(s<=e.y&&s>=e.next.y&&e.next.y!==e.y){let u=e.x+(s-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(u<=i&&u>r&&(r=u,a=e.x<e.next.x?e:e.next,u===i))return a}e=e.next}while(e!==t);if(!a)return null;let o=a,l=a.x,c=a.y,h=1/0;e=a;do{if(i>=e.x&&e.x>=l&&i!==e.x&&M0(s<c?i:r,s,l,c,s<c?r:i,s,e.x,e.y)){let u=Math.abs(s-e.y)/(i-e.x);Go(e,n)&&(u<h||u===h&&(e.x>a.x||e.x===a.x&&_y(a,e)))&&(a=e,h=u)}e=e.next}while(e!==o);return a}function _y(n,t){return en(n.prev,n,t.prev)<0&&en(t.next,n,n.next)<0}function vy(n,t,e,i){let s=n;do s.z===0&&(s.z=_d(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,by(s)}function by(n){let t,e=1;do{let i=n,s;n=null;let r=null;for(t=0;i;){t++;let a=i,o=0;for(let c=0;c<e&&(o++,a=a.nextZ,!!a);c++);let l=e;for(;o>0||l>0&&a;)o!==0&&(l===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,l--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,e*=2}while(t>1);return n}function _d(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function My(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function M0(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function po(n,t,e,i,s,r,a,o){return!(n===a&&t===o)&&M0(n,t,e,i,s,r,a,o)}function Sy(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!wy(n,t)&&(Go(n,t)&&Go(t,n)&&Ty(n,t)&&(en(n.prev,n,t.prev)||en(n,t.prev,t))||Ea(n,t)&&en(n.prev,n,n.next)>0&&en(t.prev,t,t.next)>0)}function en(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Ea(n,t){return n.x===t.x&&n.y===t.y}function S0(n,t,e,i){let s=yc(en(n,t,e)),r=yc(en(n,t,i)),a=yc(en(e,i,n)),o=yc(en(e,i,t));return!!(s!==r&&a!==o||s===0&&xc(n,e,t)||r===0&&xc(n,i,t)||a===0&&xc(e,n,i)||o===0&&xc(e,t,i))}function xc(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function yc(n){return n>0?1:n<0?-1:0}function wy(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&S0(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function Go(n,t){return en(n.prev,n,n.next)<0?en(n,t,n.next)>=0&&en(n,n.prev,t)>=0:en(n,t,n.prev)<0||en(n,n.next,t)<0}function Ty(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function w0(n,t){let e=vd(n.i,n.x,n.y),i=vd(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function Sm(n,t,e,i){let s=vd(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ho(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function vd(n,t,e){return{i:n,x:t,y:e,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Ay(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var bd=class{static triangulate(t,e,i=2){return hy(t,e,i)}},Cr=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];wm(t),Tm(i,t);let a=t.length;e.forEach(wm);for(let l=0;l<e.length;l++)s.push(a),a+=e[l].length,Tm(i,e[l]);let o=bd.triangulate(i,s);for(let l=0;l<o.length;l+=3)r.push(o.slice(l,l+3));return r}};function wm(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function Tm(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var Dr=class n extends Cn{constructor(t=new Zs([new it(.5,.5),new it(-.5,.5),new it(-.5,-.5),new it(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,l=t.length;o<l;o++){let c=t[o];a(c)}this.setAttribute("position",new ve(s,3)),this.setAttribute("uv",new ve(r,2)),this.computeVertexNormals();function a(o){let l=[],c=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,p=e.bevelSize!==void 0?e.bevelSize:f-.1,y=e.bevelOffset!==void 0?e.bevelOffset:0,m=e.bevelSegments!==void 0?e.bevelSegments:3,g=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Ey,S,v=!1,b,M,x,T;if(g){S=g.getSpacedPoints(h),v=!0,d=!1;let tt=g.isCatmullRomCurve3?g.closed:!1;b=g.computeFrenetFrames(h,tt),M=new L,x=new L,T=new L}d||(m=0,f=0,p=0,y=0);let I=o.extractPoints(c),P=I.shape,D=I.holes;!Cr.isClockWise(P)&&(P=P.reverse());for(let tt=0,pt=D.length;tt<pt;tt++){let ut=D[tt];Cr.isClockWise(ut)&&(D[tt]=ut.reverse())}function k(tt){let ut=10000000000000001e-36,It=tt[0];for(let bt=1;bt<=tt.length;bt++){let re=bt%tt.length,Bt=tt[re],xe=Bt.x-It.x,we=Bt.y-It.y,Ne=xe*xe+we*we,U=Math.max(Math.abs(Bt.x),Math.abs(Bt.y),Math.abs(It.x),Math.abs(It.y)),hn=ut*U*U;if(Ne<=hn){tt.splice(re,1),bt--;continue}It=Bt}}k(P),D.forEach(k);let G=D.length,W=P;for(let tt=0;tt<G;tt++){let pt=D[tt];P=P.concat(pt)}function Y(tt,pt,ut){return pt||Yt("ExtrudeGeometry: vec does not exist"),tt.clone().addScaledVector(pt,ut)}let V=P.length;function et(tt,pt,ut){let It,bt,re,Bt=tt.x-pt.x,xe=tt.y-pt.y,we=ut.x-tt.x,Ne=ut.y-tt.y,U=Bt*Bt+xe*xe,hn=Bt*Ne-xe*we;if(Math.abs(hn)>Number.EPSILON){let ye=Math.sqrt(U),He=Math.sqrt(we*we+Ne*Ne),dt=pt.x-xe/ye,rn=pt.y+Bt/ye,$t=ut.x-Ne/He,te=ut.y+we/He,R=(($t-dt)*Ne-(te-rn)*we)/(Bt*Ne-xe*we);It=dt+Bt*R-tt.x,bt=rn+xe*R-tt.y;let A=It*It+bt*bt;if(A<=2)return new it(It,bt);re=Math.sqrt(A/2)}else{let ye=!1;Bt>Number.EPSILON?we>Number.EPSILON&&(ye=!0):Bt<-Number.EPSILON?we<-Number.EPSILON&&(ye=!0):Math.sign(xe)===Math.sign(Ne)&&(ye=!0),ye?(It=-xe,bt=Bt,re=Math.sqrt(U)):(It=Bt,bt=xe,re=Math.sqrt(U/2))}return new it(It/re,bt/re)}let q=[];for(let tt=0,pt=W.length,ut=pt-1,It=tt+1;tt<pt;tt++,ut++,It++)ut===pt&&(ut=0),It===pt&&(It=0),q[tt]=et(W[tt],W[ut],W[It]);let nt=[],gt,Ct=q.concat();for(let tt=0,pt=G;tt<pt;tt++){let ut=D[tt];gt=[];for(let It=0,bt=ut.length,re=bt-1,Bt=It+1;It<bt;It++,re++,Bt++)re===bt&&(re=0),Bt===bt&&(Bt=0),gt[It]=et(ut[It],ut[re],ut[Bt]);nt.push(gt),Ct=Ct.concat(gt)}let se;if(m===0)se=Cr.triangulateShape(W,D);else{let tt=[],pt=[];for(let ut=0;ut<m;ut++){let It=ut/m,bt=f*Math.cos(It*Math.PI/2),re=p*Math.sin(It*Math.PI/2)+y;for(let Bt=0,xe=W.length;Bt<xe;Bt++){let we=Y(W[Bt],q[Bt],re);Ht(we.x,we.y,-bt),It===0&&tt.push(we)}for(let Bt=0,xe=G;Bt<xe;Bt++){let we=D[Bt];gt=nt[Bt];let Ne=[];for(let U=0,hn=we.length;U<hn;U++){let ye=Y(we[U],gt[U],re);Ht(ye.x,ye.y,-bt),It===0&&Ne.push(ye)}It===0&&pt.push(Ne)}}se=Cr.triangulateShape(tt,pt)}let Z=se.length,St=p+y;for(let tt=0;tt<V;tt++){let pt=d?Y(P[tt],Ct[tt],St):P[tt];v?(x.copy(b.normals[0]).multiplyScalar(pt.x),M.copy(b.binormals[0]).multiplyScalar(pt.y),T.copy(S[0]).add(x).add(M),Ht(T.x,T.y,T.z)):Ht(pt.x,pt.y,0)}for(let tt=1;tt<=h;tt++)for(let pt=0;pt<V;pt++){let ut=d?Y(P[pt],Ct[pt],St):P[pt];v?(x.copy(b.normals[tt]).multiplyScalar(ut.x),M.copy(b.binormals[tt]).multiplyScalar(ut.y),T.copy(S[tt]).add(x).add(M),Ht(T.x,T.y,T.z)):Ht(ut.x,ut.y,u/h*tt)}for(let tt=m-1;tt>=0;tt--){let pt=tt/m,ut=f*Math.cos(pt*Math.PI/2),It=p*Math.sin(pt*Math.PI/2)+y;for(let bt=0,re=W.length;bt<re;bt++){let Bt=Y(W[bt],q[bt],It);Ht(Bt.x,Bt.y,u+ut)}for(let bt=0,re=D.length;bt<re;bt++){let Bt=D[bt];gt=nt[bt];for(let xe=0,we=Bt.length;xe<we;xe++){let Ne=Y(Bt[xe],gt[xe],It);v?Ht(Ne.x,Ne.y+S[h-1].y,S[h-1].x+ut):Ht(Ne.x,Ne.y,u+ut)}}}Lt(),Gt();function Lt(){let tt=s.length/3;if(d){let pt=0,ut=V*pt;for(let It=0;It<Z;It++){let bt=se[It];qe(bt[2]+ut,bt[1]+ut,bt[0]+ut)}pt=h+m*2,ut=V*pt;for(let It=0;It<Z;It++){let bt=se[It];qe(bt[0]+ut,bt[1]+ut,bt[2]+ut)}}else{for(let pt=0;pt<Z;pt++){let ut=se[pt];qe(ut[2],ut[1],ut[0])}for(let pt=0;pt<Z;pt++){let ut=se[pt];qe(ut[0]+V*h,ut[1]+V*h,ut[2]+V*h)}}i.addGroup(tt,s.length/3-tt,0)}function Gt(){let tt=s.length/3,pt=0;wt(W,pt),pt+=W.length;for(let ut=0,It=D.length;ut<It;ut++){let bt=D[ut];wt(bt,pt),pt+=bt.length}i.addGroup(tt,s.length/3-tt,1)}function wt(tt,pt){let ut=tt.length;for(;--ut>=0;){let It=ut,bt=ut-1;bt<0&&(bt=tt.length-1);for(let re=0,Bt=h+m*2;re<Bt;re++){let xe=V*re,we=V*(re+1),Ne=pt+It+xe,U=pt+bt+xe,hn=pt+bt+we,ye=pt+It+we;qt(Ne,U,hn,ye)}}}function Ht(tt,pt,ut){l.push(tt),l.push(pt),l.push(ut)}function qe(tt,pt,ut){fe(tt),fe(pt),fe(ut);let It=s.length/3,bt=_.generateTopUV(i,s,It-3,It-2,It-1);Ce(bt[0]),Ce(bt[1]),Ce(bt[2])}function qt(tt,pt,ut,It){fe(tt),fe(pt),fe(It),fe(pt),fe(ut),fe(It);let bt=s.length/3,re=_.generateSideWallUV(i,s,bt-6,bt-3,bt-2,bt-1);Ce(re[0]),Ce(re[1]),Ce(re[3]),Ce(re[1]),Ce(re[2]),Ce(re[3])}function fe(tt){s.push(l[tt*3+0]),s.push(l[tt*3+1]),s.push(l[tt*3+2])}function Ce(tt){r.push(tt.x),r.push(tt.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Ry(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Gc[s.type]().fromJSON(s)),new n(i,t.options)}},Ey={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],l=t[i*3+1],c=t[s*3],h=t[s*3+1];return[new it(r,a),new it(o,l),new it(c,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],l=t[e*3+2],c=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],p=t[s*3+2],y=t[r*3],m=t[r*3+1],g=t[r*3+2];return Math.abs(o-h)<Math.abs(a-c)?[new it(a,1-l),new it(c,1-u),new it(d,1-p),new it(y,1-g)]:[new it(o,1-l),new it(h,1-u),new it(f,1-p),new it(m,1-g)]}};function Ry(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var Nr=class n extends Cn{constructor(t=[new it(0,-.5),new it(.5,0),new it(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=oe(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new L,d=new it,f=new L,p=new L,y=new L,m=0,g=0;for(let _=0;_<=t.length-1;_++)switch(_){case 0:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,y.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case t.length-1:y.normalize(),l.push(y.x,y.y,y.z);break;default:m=t[_+1].x-t[_].x,g=t[_+1].y-t[_].y,f.x=g*1,f.y=-m,f.z=g*0,p.copy(f),f.x+=y.x,f.y+=y.y,f.z+=y.z,f.normalize(),l.push(f.x,f.y,f.z),y.copy(p)}for(let _=0;_<=e;_++){let S=i+_*h*s,v=Math.sin(S),b=Math.cos(S);for(let M=0;M<=t.length-1;M++){u.x=t[M].x*v,u.y=t[M].y,u.z=t[M].x*b,a.push(u.x,u.y,u.z),d.x=_/e,d.y=M/(t.length-1),o.push(d.x,d.y);let x=l[3*M+0]*v,T=l[3*M+1],I=l[3*M+0]*b;c.push(x,T,I)}}for(let _=0;_<e;_++)for(let S=0;S<t.length-1;S++){let v=S+_*t.length,b=v,M=v+t.length,x=v+t.length+1,T=v+1;r.push(b,M,T),r.push(x,T,M)}this.setIndex(r),this.setAttribute("position",new ve(a,3)),this.setAttribute("uv",new ve(o,2)),this.setAttribute("normal",new ve(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}};var Zi=class n extends Cn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,f=[],p=[],y=[],m=[];for(let g=0;g<h;g++){let _=g*d-a;for(let S=0;S<c;S++){let v=S*u-r;p.push(v,-_,0),y.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let _=0;_<o;_++){let S=_+c*g,v=_+c*(g+1),b=_+1+c*(g+1),M=_+1+c*g;f.push(S,v,M),f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Ra=class n extends Cn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,f=new L,p=new it;for(let y=0;y<=s;y++){for(let m=0;m<=i;m++){let g=r+m/i*a;f.x=u*Math.cos(g),f.y=u*Math.sin(g),l.push(f.x,f.y,f.z),c.push(0,0,1),p.x=(f.x/e+1)/2,p.y=(f.y/e+1)/2,h.push(p.x,p.y)}u+=d}for(let y=0;y<s;y++){let m=y*(i+1);for(let g=0;g<i;g++){let _=g+m,S=_,v=_+i+1,b=_+i+2,M=_+1;o.push(S,v,M),o.push(v,b,M)}}this.setIndex(o),this.setAttribute("position",new ve(l,3)),this.setAttribute("normal",new ve(c,3)),this.setAttribute("uv",new ve(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Ci=class n extends Cn{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new L,d=new L,f=[],p=[],y=[],m=[];for(let g=0;g<=i;g++){let _=[],S=g/i,v=a+S*o,b=t*Math.cos(v),M=Math.sqrt(t*t-b*b),x=0;g===0&&a===0?x=.5/e:g===i&&l===Math.PI&&(x=-.5/e);for(let T=0;T<=e;T++){let I=T/e,P=s+I*r;u.x=-M*Math.cos(P),u.y=b,u.z=M*Math.sin(P),p.push(u.x,u.y,u.z),d.copy(u).normalize(),y.push(d.x,d.y,d.z),m.push(I+x,1-S),_.push(c++)}h.push(_)}for(let g=0;g<i;g++)for(let _=0;_<e;_++){let S=h[g][_+1],v=h[g][_],b=h[g+1][_],M=h[g+1][_+1];(g!==0||a>0)&&f.push(S,v,M),(g!==i-1||l<Math.PI)&&f.push(v,b,M)}this.setIndex(f),this.setAttribute("position",new ve(p,3)),this.setAttribute("normal",new ve(y,3)),this.setAttribute("uv",new ve(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var kr=class n extends Cn{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);let l=[],c=[],h=[],u=[],d=new L,f=new L,p=new L;for(let y=0;y<=i;y++){let m=a+y/i*o;for(let g=0;g<=s;g++){let _=g/s*r;f.x=(t+e*Math.cos(m))*Math.cos(_),f.y=(t+e*Math.cos(m))*Math.sin(_),f.z=e*Math.sin(m),c.push(f.x,f.y,f.z),d.x=t*Math.cos(_),d.y=t*Math.sin(_),p.subVectors(f,d).normalize(),h.push(p.x,p.y,p.z),u.push(g/s),u.push(y/i)}}for(let y=1;y<=i;y++)for(let m=1;m<=s;m++){let g=(s+1)*y+m-1,_=(s+1)*(y-1)+m-1,S=(s+1)*(y-1)+m,v=(s+1)*y+m;l.push(g,_,v),l.push(_,S,v)}this.setIndex(l),this.setAttribute("position",new ve(c,3)),this.setAttribute("normal",new ve(h,3)),this.setAttribute("uv",new ve(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};var Vo=class n extends Cn{constructor(t=new Fo(new L(-1,-1,0),new L(-1,1,0),new L(1,1,0)),e=64,i=1,s=8,r=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:i,radialSegments:s,closed:r};let a=t.computeFrenetFrames(e,r);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new L,l=new L,c=new it,h=new L,u=[],d=[],f=[],p=[];y(),this.setIndex(p),this.setAttribute("position",new ve(u,3)),this.setAttribute("normal",new ve(d,3)),this.setAttribute("uv",new ve(f,2));function y(){for(let S=0;S<e;S++)m(S);m(r===!1?e:0),_(),g()}function m(S){h=t.getPointAt(S/e,h);let v=a.normals[S],b=a.binormals[S];for(let M=0;M<=s;M++){let x=M/s*Math.PI*2,T=Math.sin(x),I=-Math.cos(x);l.x=I*v.x+T*b.x,l.y=I*v.y+T*b.y,l.z=I*v.z+T*b.z,l.normalize(),d.push(l.x,l.y,l.z),o.x=h.x+i*l.x,o.y=h.y+i*l.y,o.z=h.z+i*l.z,u.push(o.x,o.y,o.z)}}function g(){for(let S=1;S<=e;S++)for(let v=1;v<=s;v++){let b=(s+1)*(S-1)+(v-1),M=(s+1)*S+(v-1),x=(s+1)*S+v,T=(s+1)*(S-1)+v;p.push(b,M,T),p.push(M,x,T)}}function _(){for(let S=0;S<=e;S++)for(let v=0;v<=s;v++)c.x=S/e,c.y=v/s,f.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this.tangents=t.tangents,this.normals=t.normals,this.binormals=t.binormals,this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new n(new Gc[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Hr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Am(s))s.isRenderTargetTexture?(Jt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Am(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function zn(n){let t={};for(let e=0;e<n.length;e++){let i=Hr(n[e]);for(let s in i)t[s]=i[s]}return t}function Am(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Py(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function nf(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}var T0={clone:Hr,merge:zn},Cy=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Iy=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ci=class extends ys{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cy,this.fragmentShader=Iy,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hr(t.uniforms),this.uniformsGroups=Py(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new ae().setHex(s.value);break;case"v2":this.uniforms[i].value=new it().fromArray(s.value);break;case"v3":this.uniforms[i].value=new L().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Xe().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ie().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ke().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},Vc=class extends ci{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},pn=class extends ys{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new ae(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wo=class extends pn{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new it(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new ae(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new ae(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new ae(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get reflectivity(){return oe(2.5*(this.ior-1)/(this.ior+1),0,1)}set reflectivity(t){this.ior=(1+.4*t)/(1-.4*t)}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){mi('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};var Xo=class extends ys{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ae(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ae(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ol,this.normalScale=new it(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new $i,this.combine=sh,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.envMapIntensity=t.envMapIntensity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Wc=class extends ys{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=r0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Xc=class extends ys{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function fa(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function _c(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Js=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},qc=class extends Js{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:gd,endingEnd:gd}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case xd:r=t,o=2*e-i;break;case yd:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case xd:a=t,l=2*i-e;break;case yd:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(i-e)/(s-e),y=p*p,m=y*p,g=-d*m+2*d*y-d*p,_=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*p+1,S=(-1-f)*m+(1.5+f)*y+.5*p,v=f*m-f*y;for(let b=0;b!==o;++b)r[b]=g*a[h+b]+_*a[c+b]+S*a[l+b]+v*a[u+b];return r}},$c=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},Yc=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Zc=class extends Js{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this.inTangents,u=this.outTangents;if(!h||!u){let p=(i-e)/(s-e),y=1-p;for(let m=0;m!==o;++m)r[m]=a[c+m]*y+a[l+m]*p;return r}let d=o*2,f=t-1;for(let p=0;p!==o;++p){let y=a[c+p],m=a[l+p],g=f*d+p*2,_=u[g],S=u[g+1],v=t*d+p*2,b=h[v],M=h[v+1],x=Dy(i,e,_,b,s);r[p]=A0(x,y,S,M,m)}return r}};function A0(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function Ly(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function Dy(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=A0(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=Ly(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=fa(e,this.TimeBufferType),this.values=fa(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:fa(t.times,Array),values:fa(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),_c(t.settings)&&(i.settings={inTangents:fa(t.settings.inTangents,Array),outTangents:fa(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Yc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new $c(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new qc(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new Zc(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case _o:e=this.InterpolantFactoryMethodDiscrete;break;case Dc:e=this.InterpolantFactoryMethodLinear;break;case Sc:e=this.InterpolantFactoryMethodSmooth;break;case md:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Jt("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return _o;case this.InterpolantFactoryMethodLinear:return Dc;case this.InterpolantFactoryMethodSmooth:return Sc;case this.InterpolantFactoryMethodBezier:return md}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;_c(this.settings)&&(Em(this.settings.inTangents,t),Em(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;_c(this.settings)&&(Rm(this.settings.inTangents,t),Rm(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Yt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(Yt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){Yt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Yt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&bx(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Yt("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sc,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,f=u+i;for(let p=0;p!==i;++p){let y=e[u+p];if(y!==e[d+p]||y!==e[f+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,_c(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Em(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Rm(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}hi.prototype.ValueTypeName="";hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Dc;var Ks=class extends hi{constructor(t,e,i){super(t,e,i)}};Ks.prototype.ValueTypeName="bool";Ks.prototype.ValueBufferType=Array;Ks.prototype.DefaultInterpolation=_o;Ks.prototype.InterpolantFactoryMethodLinear=void 0;Ks.prototype.InterpolantFactoryMethodSmooth=void 0;var Jc=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Jc.prototype.ValueTypeName="color";var Kc=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Kc.prototype.ValueTypeName="number";var jc=class extends Js{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ai.slerpFlat(r,0,a,c-o,a,c,l);return r}},qo=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new jc(this.times,this.values,this.getValueSize(),t)}};qo.prototype.ValueTypeName="quaternion";qo.prototype.InterpolantFactoryMethodSmooth=void 0;var js=class extends hi{constructor(t,e,i){super(t,e,i)}};js.prototype.ValueTypeName="string";js.prototype.ValueBufferType=Array;js.prototype.DefaultInterpolation=_o;js.prototype.InterpolantFactoryMethodLinear=void 0;js.prototype.InterpolantFactoryMethodSmooth=void 0;var Qc=class extends hi{constructor(t,e,i,s){super(t,e,i,s)}};Qc.prototype.ValueTypeName="vector";var th=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return h=h.normalize("NFC"),l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let f=c[u],p=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},E0=new th,eh=class{constructor(t){this.manager=t!==void 0?t:E0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};eh.DEFAULT_MATERIAL_NAME="__DEFAULT";var Pa=class extends On{static registerNode(t){this.prototype._lightNode=t}constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new ae(t),this.intensity=e}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,e}},Ca=class extends Pa{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ae(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}toJSON(t){let e=super.toJSON(t);return e.object.groundColor=this.groundColor.getHex(),e}},pd=new ke,Pm=new L,Cm=new L,$o=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new it(512,512),this.mapType=Qn,this.map=null,this.mapPass=null,this.matrix=new ke,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ys,this._frameExtents=new it(1,1),this._viewportCount=1,this._viewports=[new Xe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera;Pm.setFromMatrixPosition(t.matrixWorld),e.position.copy(Pm),Cm.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Cm),e.updateMatrixWorld(),this._updateMatrix(e,this.matrix,this._frustum)}_updateMatrix(t,e,i,s){pd.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),i.setFromProjectionMatrix(pd,t.coordinateSystem,t.reversedDepth);let r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,l=s?s.x/r.x:0,c=s?s.y/r.y:0;t.coordinateSystem===_a||t.reversedDepth?e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):e.set(.5*a,0,0,.5*a+l,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),e.multiply(pd)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this.filterNode=t.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.autoUpdate=this.autoUpdate,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}},vc=new L,bc=new ai,Wi=new L,Yo=class extends On{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ke,this.projectionMatrix=new ke,this.projectionMatrixInverse=new ke,this.coordinateSystem=pi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(vc,bc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,bc,Wi.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(vc,bc,Wi),Wi.x===1&&Wi.y===1&&Wi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vc,bc,Wi.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ws=new L,Im=new it,Lm=new it,Pn=class extends Yo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(mo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ba*2*Math.atan(Math.tan(mo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ws.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z),Ws.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ws.x,Ws.y).multiplyScalar(-t/Ws.z)}getViewSize(t,e){return this.getViewBounds(t,Im,Lm),e.subVectors(Lm,Im)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(mo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Md=class extends $o{constructor(){super(new Pn(90,1,.5,500)),this.isPointLightShadow=!0}},Zo=class extends Pa{constructor(t,e,i=0,s=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new Md}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.distance=this.distance,e.object.decay=this.decay,e.object.shadow=this.shadow.toJSON(),e}},Jo=class extends Yo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Sd=class extends $o{constructor(){super(new Jo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ia=class extends Pa{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(On.DEFAULT_UP),this.updateMatrix(),this.target=new On,this.shadow=new Sd}dispose(){super.dispose(),this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){let e=super.toJSON(t);return e.object.shadow=this.shadow.toJSON(),e.object.target=this.target.uuid,e}};var La=class extends Cn{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var pa=-90,ma=1,Da=class extends On{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(pa,ma,t,e);s.layers=this.layers,this.add(s);let r=new Pn(pa,ma,t,e);r.layers=this.layers,this.add(r);let a=new Pn(pa,ma,t,e);a.layers=this.layers,this.add(a);let o=new Pn(pa,ma,t,e);o.layers=this.layers,this.add(o);let l=new Pn(pa,ma,t,e);l.layers=this.layers,this.add(l);let c=new Pn(pa,ma,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===pi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===_a)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let y=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;t.isWebGLRenderer===!0?m=t.state.buffers.depth.getReversed():m=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),i.texture.mipmapsAutoUpdate=y,t.setRenderTarget(i,5,s),m&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},nh=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var sf="\\[\\]\\.:\\/",Ny=new RegExp("["+sf+"]","g"),rf="[^"+sf+"]",ky="[^"+sf.replace("\\.","")+"]",Uy=/((?:WC+[\/:])*)/.source.replace("WC",rf),Fy=/(WCOD+)?/.source.replace("WCOD",ky),Oy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rf),By=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rf),zy=new RegExp("^"+Uy+Fy+Oy+By+"$"),Gy=["material","materials","bones","map"],Mc=["__proto__","constructor","prototype"],wd=class{constructor(t,e,i){let s=i||Ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ny,"")}static parseTrackName(t){let e=zy.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Gy.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Jt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Mc.includes(i)||Mc.includes(e.objectIndex)||Mc.includes(s)||Mc.includes(r)){Yt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Yt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Yt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Yt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Yt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){Yt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){Yt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Yt("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Yt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Yt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ze.Composite=wd;Ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ze.prototype.GetterByBindingType=[Ze.prototype._getValue_direct,Ze.prototype._getValue_array,Ze.prototype._getValue_arrayElement,Ze.prototype._getValue_toArray];Ze.prototype.SetterByBindingTypeAndVersioning=[[Ze.prototype._setValue_direct,Ze.prototype._setValue_direct_setNeedsUpdate,Ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_array,Ze.prototype._setValue_array_setNeedsUpdate,Ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_arrayElement,Ze.prototype._setValue_arrayElement_setNeedsUpdate,Ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ze.prototype._setValue_fromArray,Ze.prototype._setValue_fromArray_setNeedsUpdate,Ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var hw=new Float32Array(1);var Dm=new ke,Ko=class{constructor(t,e,i=0,s=1/0){this.ray=new Ir(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Sa,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,e.projectionMatrix.elements[14]).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):Yt("Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Dm.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dm),this}intersectObject(t,e=!0,i=[]){return Td(t,this,i,e),i.sort(Nm),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Td(t[s],this,i,e);return i.sort(Nm),i}};function Nm(n,t){return n.distance-t.distance}function Td(n,t,e,i){let s=!0;if(n.layers.test(t.layers)&&n.raycast(t,e)===!1&&(s=!1),s===!0&&i===!0){let r=n.children;for(let a=0,o=r.length;a<o;a++)Td(r[a],t,e,!0)}}var Na=class{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=oe(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(oe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};var uf=class uf{constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};uf.prototype.isMatrix2=!0;var Ad=uf;var jo=class extends Pi{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}};function af(n,t,e,i){let s=Hy(i);switch(e){case Wd:return n*t;case ch:return n*t/s.components*s.byteLength;case hh:return n*t/s.components*s.byteLength;case er:return n*t*2/s.components*s.byteLength;case uh:return n*t*2/s.components*s.byteLength;case Xd:return n*t*3/s.components*s.byteLength;case Ni:return n*t*4/s.components*s.byteLength;case dh:return n*t*4/s.components*s.byteLength;case el:case nl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case il:case sl:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case ph:case gh:return Math.max(n,16)*Math.max(t,8)/4;case fh:case mh:return Math.max(n,8)*Math.max(t,8)/2;case xh:case yh:case vh:case bh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case _h:case rl:case Mh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Sh:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case wh:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Th:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Ah:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Eh:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Rh:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ph:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ch:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Ih:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Lh:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Dh:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Nh:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case kh:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Uh:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Fh:case Oh:case Bh:return Math.ceil(n/4)*Math.ceil(t/4)*16;case zh:case Gh:return Math.ceil(n/4)*Math.ceil(t/4)*8;case al:case Hh:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hy(n){switch(n){case Qn:case zd:return{byteLength:1,components:1};case Ba:case Gd:case Di:return{byteLength:2,components:1};case oh:case lh:return{byteLength:2,components:4};case Li:case ah:case ui:return{byteLength:4,components:1};case Hd:case Vd:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Jt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Z0(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Wy(n){let t=new WeakMap;function e(l,c){let h=l.array,u=l.usage,d=h.byteLength,f=n.createBuffer();n.bindBuffer(c,f),n.bufferData(c,h,u),l.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:l.version,size:d}}function i(l,c,h){let u=c.array,d=c.updateRanges;if(n.bindBuffer(h,l),d.length===0)n.bufferSubData(h,0,u);else{d.sort(s);let f=0;for(let p=1;p<d.length;p++){let y=d[f],m=d[p];m.start<=y.start+y.count+1?y.count=Math.max(y.count,m.start+m.count-y.start):(++f,d[f]=m)}d.length=f+1;for(let p=0,y=d.length;p<y;p++){let m=d[p];n.bufferSubData(h,m.start*u.BYTES_PER_ELEMENT,u,m.start,m.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(n.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let u=t.get(l);(!u||u.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let h=t.get(l);if(h===void 0)t.set(l,e(l,c));else if(h.version<l.version){if(h.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,l,c),h.version=l.version}}return{get:r,remove:a,update:o}}var Xy=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qy=`#ifdef USE_ALPHAHASH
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
#endif`,$y=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Yy=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zy=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jy=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ky=`#ifdef USE_AOMAP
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
#endif`,jy=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qy=`#ifdef USE_BATCHING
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
#endif`,t_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,e_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,s_=`#ifdef USE_IRIDESCENCE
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
#endif`,r_=`#ifdef USE_BUMPMAP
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
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,h_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,u_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,d_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,f_=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,p_=`#define PI 3.141592653589793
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
} // validated`,m_=`vec3 transformedNormal = objectNormal;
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
#endif`,g_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,y_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,v_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,M_=`#ifdef USE_ENVMAP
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
#endif`,S_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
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
#endif`,T_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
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
#endif`,E_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,P_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,C_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,I_=`#ifdef USE_GRADIENTMAP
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
}`,L_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,D_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,k_=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,U_=`#ifdef USE_ANISOTROPY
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
#endif`,F_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,O_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,B_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,z_=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,G_=`PhysicalMaterial material;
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
#endif`,H_=`uniform sampler2D dfgLUT;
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
}`,V_=`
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
#endif`,W_=`#if defined( RE_IndirectDiffuse )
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
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,q_=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,$_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Z_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,tv=`#if defined( USE_POINTS_UV )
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
#endif`,ev=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nv=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iv=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,sv=`#if defined( USE_MORPHCOLORS )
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
#endif`,rv=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,av=`#ifdef USE_MORPHTARGETS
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
#endif`,ov=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lv=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,cv=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,hv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,uv=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,dv=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,fv=`#ifdef USE_NORMALMAP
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
#endif`,pv=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gv=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,_v=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,vv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,bv=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mv=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Tv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Av=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ev=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Rv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Pv=`float getShadowMask() {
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
}`,Cv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Iv=`#ifdef USE_SKINNING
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
#endif`,Lv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Dv=`#ifdef USE_SKINNING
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
#endif`,Nv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kv=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Uv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ov=`#ifdef USE_TRANSMISSION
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
#endif`,Bv=`#ifdef USE_TRANSMISSION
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
#endif`,zv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Hv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Vv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Wv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Xv=`uniform sampler2D t2D;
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
}`,qv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$v=`uniform float backgroundBlurriness;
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
}`,Yv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jv=`#include <common>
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
}`,Kv=`#if DEPTH_PACKING == 3200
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
}`,jv=`#define DISTANCE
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
}`,Qv=`#define DISTANCE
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
}`,t1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,e1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,n1=`uniform float scale;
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
}`,i1=`uniform vec3 diffuse;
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
}`,s1=`#include <common>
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
}`,r1=`uniform vec3 diffuse;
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
}`,a1=`#define LAMBERT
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
}`,o1=`#define LAMBERT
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
}`,l1=`#define MATCAP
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
}`,c1=`#define MATCAP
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
}`,h1=`#define NORMAL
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
}`,u1=`#define NORMAL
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
}`,d1=`#define PHONG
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
}`,f1=`#define PHONG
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
}`,p1=`#define STANDARD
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
}`,m1=`#define STANDARD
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
}`,g1=`#define TOON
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
}`,x1=`#define TOON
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
}`,y1=`uniform float size;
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
}`,_1=`uniform vec3 diffuse;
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
}`,v1=`#include <common>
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
}`,b1=`uniform vec3 color;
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
}`,M1=`uniform float rotation;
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
}`,S1=`uniform vec3 diffuse;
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
}`,de={alphahash_fragment:Xy,alphahash_pars_fragment:qy,alphamap_fragment:$y,alphamap_pars_fragment:Yy,alphatest_fragment:Zy,alphatest_pars_fragment:Jy,aomap_fragment:Ky,aomap_pars_fragment:jy,batching_pars_vertex:Qy,batching_vertex:t_,begin_vertex:e_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:s_,bumpmap_pars_fragment:r_,clipping_planes_fragment:a_,clipping_planes_pars_fragment:o_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:c_,color_fragment:h_,color_pars_fragment:u_,color_pars_vertex:d_,color_vertex:f_,common:p_,defaultnormal_vertex:m_,displacementmap_pars_vertex:g_,displacementmap_vertex:x_,emissivemap_fragment:y_,emissivemap_pars_fragment:__,colorspace_fragment:v_,colorspace_pars_fragment:b_,envmap_fragment:M_,envmap_common_pars_fragment:S_,envmap_pars_fragment:w_,envmap_pars_vertex:T_,envmap_physical_pars_fragment:U_,envmap_vertex:A_,fog_vertex:E_,fog_pars_vertex:R_,fog_fragment:P_,fog_pars_fragment:C_,gradientmap_pars_fragment:I_,lightmap_pars_fragment:L_,lights_lambert_fragment:D_,lights_lambert_pars_fragment:N_,lights_pars_begin:k_,lights_toon_fragment:F_,lights_toon_pars_fragment:O_,lights_phong_fragment:B_,lights_phong_pars_fragment:z_,lights_physical_fragment:G_,lights_physical_pars_fragment:H_,lights_fragment_begin:V_,lights_fragment_maps:W_,lights_fragment_end:X_,lightprobes_pars_fragment:q_,logdepthbuf_fragment:$_,logdepthbuf_pars_fragment:Y_,logdepthbuf_pars_vertex:Z_,logdepthbuf_vertex:J_,map_fragment:K_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:tv,metalnessmap_fragment:ev,metalnessmap_pars_fragment:nv,morphinstance_vertex:iv,morphcolor_vertex:sv,morphnormal_vertex:rv,morphtarget_pars_vertex:av,morphtarget_vertex:ov,normal_fragment_begin:lv,normal_fragment_maps:cv,normal_pars_fragment:hv,normal_pars_vertex:uv,normal_vertex:dv,normalmap_pars_fragment:fv,clearcoat_normal_fragment_begin:pv,clearcoat_normal_fragment_maps:mv,clearcoat_pars_fragment:gv,iridescence_pars_fragment:xv,opaque_fragment:yv,packing:_v,premultiplied_alpha_fragment:vv,project_vertex:bv,dithering_fragment:Mv,dithering_pars_fragment:Sv,roughnessmap_fragment:wv,roughnessmap_pars_fragment:Tv,shadowmap_pars_fragment:Av,shadowmap_pars_vertex:Ev,shadowmap_vertex:Rv,shadowmask_pars_fragment:Pv,skinbase_vertex:Cv,skinning_pars_vertex:Iv,skinning_vertex:Lv,skinnormal_vertex:Dv,specularmap_fragment:Nv,specularmap_pars_fragment:kv,tonemapping_fragment:Uv,tonemapping_pars_fragment:Fv,transmission_fragment:Ov,transmission_pars_fragment:Bv,uv_pars_fragment:zv,uv_pars_vertex:Gv,uv_vertex:Hv,worldpos_vertex:Vv,background_vert:Wv,background_frag:Xv,backgroundCube_vert:qv,backgroundCube_frag:$v,cube_vert:Yv,cube_frag:Zv,depth_vert:Jv,depth_frag:Kv,distance_vert:jv,distance_frag:Qv,equirect_vert:t1,equirect_frag:e1,linedashed_vert:n1,linedashed_frag:i1,meshbasic_vert:s1,meshbasic_frag:r1,meshlambert_vert:a1,meshlambert_frag:o1,meshmatcap_vert:l1,meshmatcap_frag:c1,meshnormal_vert:h1,meshnormal_frag:u1,meshphong_vert:d1,meshphong_frag:f1,meshphysical_vert:p1,meshphysical_frag:m1,meshtoon_vert:g1,meshtoon_frag:x1,points_vert:y1,points_frag:_1,shadow_vert:v1,shadow_frag:b1,sprite_vert:M1,sprite_frag:S1},ul=class extends oi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Po(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Bn(5,5,5),r=new ci({name:"CubemapFromEquirect",uniforms:Hr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:In,blending:Fr});r.uniforms.tEquirect.value=e;let a=new le(s,r),o=e.minFilter;return e.minFilter===Br&&(e.minFilter=$n),new Da(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xh=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Da(1,10,null),this._boxMesh=new le(new Bn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===Ms||t.mapping===tr?(this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=P0(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=R0(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function qh(n,t,e){return new ul(n,{minFilter:Br,generateMipmaps:t,type:Di,colorSpace:vo,depthBuffer:e})}function Ga(n,t,e){return new ci({name:n,uniforms:t,vertexShader:de.cube_vert,fragmentShader:e,side:In,blending:Fr,depthTest:!1,depthWrite:!1})}function R0(n){return Ga(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function P0(n){return Ga(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var w1=256,C0=256,T1=512,pf=class{constructor(t){this._cubeMapGenerator=new Xh(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(ll(6/r),16),w1),o=Math.min(2*a,C0),l=2/o,c=2/a,h=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=qh(a,!1,!1),i.texture.minFilter=$n);let u=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=A1());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(h*h),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*h/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===Ms||t.mapping===tr?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(ll(s),C0),T1);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=qh(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function A1(){return Ga("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var Rt={common:{diffuse:{value:new ae(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ae(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new ae(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new ae(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Qi={basic:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.fog]),vertexShader:de.meshbasic_vert,fragmentShader:de.meshbasic_frag},lambert:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ae(0)},envMapIntensity:{value:1}}]),vertexShader:de.meshlambert_vert,fragmentShader:de.meshlambert_frag},phong:{uniforms:zn([Rt.common,Rt.specularmap,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,Rt.lights,{emissive:{value:new ae(0)},specular:{value:new ae(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:de.meshphong_vert,fragmentShader:de.meshphong_frag},standard:{uniforms:zn([Rt.common,Rt.envmap,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.roughnessmap,Rt.metalnessmap,Rt.fog,Rt.lights,{emissive:{value:new ae(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag},toon:{uniforms:zn([Rt.common,Rt.aomap,Rt.lightmap,Rt.emissivemap,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.gradientmap,Rt.fog,Rt.lights,{emissive:{value:new ae(0)}}]),vertexShader:de.meshtoon_vert,fragmentShader:de.meshtoon_frag},matcap:{uniforms:zn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,Rt.fog,{matcap:{value:null}}]),vertexShader:de.meshmatcap_vert,fragmentShader:de.meshmatcap_frag},points:{uniforms:zn([Rt.points,Rt.fog]),vertexShader:de.points_vert,fragmentShader:de.points_frag},dashed:{uniforms:zn([Rt.common,Rt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:de.linedashed_vert,fragmentShader:de.linedashed_frag},depth:{uniforms:zn([Rt.common,Rt.displacementmap]),vertexShader:de.depth_vert,fragmentShader:de.depth_frag},normal:{uniforms:zn([Rt.common,Rt.bumpmap,Rt.normalmap,Rt.displacementmap,{opacity:{value:1}}]),vertexShader:de.meshnormal_vert,fragmentShader:de.meshnormal_frag},sprite:{uniforms:zn([Rt.sprite,Rt.fog]),vertexShader:de.sprite_vert,fragmentShader:de.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:de.background_vert,fragmentShader:de.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:de.backgroundCube_vert,fragmentShader:de.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:de.cube_vert,fragmentShader:de.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:de.equirect_vert,fragmentShader:de.equirect_frag},distance:{uniforms:zn([Rt.common,Rt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:de.distance_vert,fragmentShader:de.distance_frag},shadow:{uniforms:zn([Rt.lights,Rt.fog,{color:{value:new ae(0)},opacity:{value:1}}]),vertexShader:de.shadow_vert,fragmentShader:de.shadow_frag}};Qi.physical={uniforms:zn([Qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new ae(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new ae(0)},specularColor:{value:new ae(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:de.meshphysical_vert,fragmentShader:de.meshphysical_frag};var Vh={r:0,b:0,g:0},E1=new ke,J0=new ie;J0.set(-1,0,0,0,1,0,0,0,1);function R1(n,t,e,i,s,r){let a=new ae(0),o=s===!0?0:1,l,c,h=null,u=0,d=null,f=new WeakMap,p=null;function y(b){let M=b.isScene===!0?b.background:null;if(M&&M.isTexture){let x=M.mapping;(x===Ms||x===tr||x===Qo||x===tl)&&b.backgroundBlurriness>0&&M.isPMREMTexture===!1?M=m(b):M=t.get(M)}return M}function m(b){let M=b.background,x=f.get(b);x===void 0&&(x={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){x.texture.removeEventListener("dispose",x.onTextureDispose),x.texture=null,x.renderTarget.dispose(),x.renderTarget=null}},f.set(b,x));let T=b.backgroundBlurriness;if(x.texture!==M||x.version!==M.pmremVersion||x.blurriness!==T){let I=M.image;if(!(I&&(M.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new pf(n)),x.renderTarget=p.fromTexture(M,T,x.renderTarget),x.texture!==M&&(x.texture!==null&&x.texture.removeEventListener("dispose",x.onTextureDispose),M.addEventListener("dispose",x.onTextureDispose),x.texture=M),x.version=M.pmremVersion,x.blurriness=T}return x.renderTarget.texture}function g(b){let M=!1,x=y(b);x===null?S(a,o):x&&x.isColor&&(S(x,1),M=!0);let T=n.xr.getEnvironmentBlendMode();T==="additive"?e.buffers.color.setClear(0,0,0,1,r):T==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||M)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(b,M){let x=y(M);x&&x.isCubeTexture?(c===void 0&&(c=new le(new Bn(1,1,1),new ci({name:"BackgroundCubeMaterial",uniforms:Hr(Qi.backgroundCube.uniforms),vertexShader:Qi.backgroundCube.vertexShader,fragmentShader:Qi.backgroundCube.fragmentShader,side:In,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=x,c.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(E1.makeRotationFromEuler(M.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(J0),c.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Oe,(h!==x||u!==x.version||d!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new le(new Zi(2,2),new ci({name:"BackgroundMaterial",uniforms:Hr(Qi.background.uniforms),vertexShader:Qi.background.vertexShader,fragmentShader:Qi.background.fragmentShader,side:Qs,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=Ae.getTransfer(x.colorSpace)!==Oe,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||u!==x.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,u=x.version,d=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function S(b,M){b.getRGB(Vh,nf(n)),e.buffers.color.setClear(Vh.r,Vh.g,Vh.b,M,r)}function v(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),f=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),o=M,S(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(b){o=b,S(a,o)},render:g,addToRenderList:_,dispose:v}}function P1(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(D,O,k,G,W){let Y=!1,V=u(D,G,k,O);r!==V&&(r=V,c(r.object)),Y=f(D,G,k,W),Y&&p(D,G,k,W),W!==null&&t.update(W,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,v(D,O,k,G),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(W).buffer))}function l(){return n.createVertexArray()}function c(D){return n.bindVertexArray(D)}function h(D){return n.deleteVertexArray(D)}function u(D,O,k,G){let W=G.wireframe===!0,Y=i[O.id];Y===void 0&&(Y={},i[O.id]=Y);let V=D.isInstancedMesh===!0?D.id:0,et=Y[V];et===void 0&&(et={},Y[V]=et);let q=et[k.id];q===void 0&&(q={},et[k.id]=q);let nt=q[W];return nt===void 0&&(nt=d(l()),q[W]=nt),nt}function d(D){let O=[],k=[],G=[];for(let W=0;W<e;W++)O[W]=0,k[W]=0,G[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:k,attributeDivisors:G,object:D,attributes:{},index:null}}function f(D,O,k,G){let W=r.attributes,Y=O.attributes,V=0,et=k.getAttributes();for(let q in et)if(et[q].location>=0){let gt=W[q],Ct=Y[q];if(Ct===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(Ct=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(Ct=D.instanceColor)),gt===void 0||gt.attribute!==Ct||Ct&&gt.data!==Ct.data)return!0;V++}return r.attributesNum!==V||r.index!==G}function p(D,O,k,G){let W={},Y=O.attributes,V=0,et=k.getAttributes();for(let q in et)if(et[q].location>=0){let gt=Y[q];gt===void 0&&(q==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),q==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor));let Ct={};Ct.attribute=gt,gt&&gt.data&&(Ct.data=gt.data),W[q]=Ct,V++}r.attributes=W,r.attributesNum=V,r.index=G}function y(){let D=r.newAttributes;for(let O=0,k=D.length;O<k;O++)D[O]=0}function m(D){g(D,0)}function g(D,O){let k=r.newAttributes,G=r.enabledAttributes,W=r.attributeDivisors;k[D]=1,G[D]===0&&(n.enableVertexAttribArray(D),G[D]=1),W[D]!==O&&(n.vertexAttribDivisor(D,O),W[D]=O)}function _(){let D=r.newAttributes,O=r.enabledAttributes;for(let k=0,G=O.length;k<G;k++)O[k]!==D[k]&&(n.disableVertexAttribArray(k),O[k]=0)}function S(D,O,k,G,W,Y,V){V===!0?n.vertexAttribIPointer(D,O,k,W,Y):n.vertexAttribPointer(D,O,k,G,W,Y)}function v(D,O,k,G){y();let W=G.attributes,Y=k.getAttributes(),V=O.defaultAttributeValues;for(let et in Y){let q=Y[et];if(q.location>=0){let nt=W[et];if(nt===void 0&&(et==="instanceMatrix"&&D.instanceMatrix&&(nt=D.instanceMatrix),et==="instanceColor"&&D.instanceColor&&(nt=D.instanceColor)),nt!==void 0){let gt=nt.normalized,Ct=nt.itemSize,se=t.get(nt);if(se===void 0)continue;let Z=se.buffer,St=se.type,Lt=se.bytesPerElement,Gt=St===n.INT||St===n.UNSIGNED_INT||nt.gpuType===ah;if(nt.isInterleavedBufferAttribute){let wt=nt.data,Ht=wt.isInterleavedBuffer===!0?wt.stride:wt.itemSize,qe=nt.offset;if(wt.isInstancedInterleavedBuffer||wt.isInstancedBufferAttribute){for(let qt=0;qt<q.locationSize;qt++)g(q.location+qt,wt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let qt=0;qt<q.locationSize;qt++)m(q.location+qt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let qt=0;qt<q.locationSize;qt++)S(q.location+qt,Ct/q.locationSize,St,gt,Ht*Lt,(qe+Ct/q.locationSize*qt)*Lt,Gt)}else{if(nt.isInstancedBufferAttribute){for(let wt=0;wt<q.locationSize;wt++)g(q.location+wt,nt.meshPerAttribute);D.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=nt.meshPerAttribute*nt.count)}else for(let wt=0;wt<q.locationSize;wt++)m(q.location+wt);n.bindBuffer(n.ARRAY_BUFFER,Z);for(let wt=0;wt<q.locationSize;wt++)S(q.location+wt,Ct/q.locationSize,St,gt,Ct*Lt,Ct/q.locationSize*wt*Lt,Gt)}}else if(V!==void 0){let gt=V[et];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(q.location,gt);break;case 3:n.vertexAttrib3fv(q.location,gt);break;case 4:n.vertexAttrib4fv(q.location,gt);break;default:n.vertexAttrib1fv(q.location,gt)}}}}_()}function b(){I();for(let D in i){let O=i[D];for(let k in O){let G=O[k];for(let W in G){let Y=G[W];for(let V in Y)h(Y[V].object),delete Y[V];delete G[W]}}delete i[D]}}function M(D){if(i[D.id]===void 0)return;let O=i[D.id];for(let k in O){let G=O[k];for(let W in G){let Y=G[W];for(let V in Y)h(Y[V].object),delete Y[V];delete G[W]}}delete i[D.id]}function x(D){for(let O in i){let k=i[O];for(let G in k){let W=k[G];if(W[D.id]===void 0)continue;let Y=W[D.id];for(let V in Y)h(Y[V].object),delete Y[V];delete W[D.id]}}}function T(D){for(let O in i){let k=i[O],G=D.isInstancedMesh===!0?D.id:0,W=k[G];if(W!==void 0){for(let Y in W){let V=W[Y];for(let et in V)h(V[et].object),delete V[et];delete W[Y]}delete k[G],Object.keys(k).length===0&&delete i[O]}}}function I(){P(),a=!0,r!==s&&(r=s,c(r.object))}function P(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:P,dispose:b,releaseStatesOfGeometry:M,releaseStatesOfObject:T,releaseStatesOfProgram:x,initAttributes:y,enableAttribute:m,disableUnusedAttributes:_}}function C1(n,t,e){let i;function s(l){i=l}function r(l,c){n.drawArrays(i,l,c),e.update(c,i,1)}function a(l,c,h){h!==0&&(n.drawArraysInstanced(i,l,c,h),e.update(c,i,h))}function o(l,c,h){if(h===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,h);let d=0;for(let f=0;f<h;f++)d+=c[f];e.update(d,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function I1(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let x=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(x.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(x){return!(x!==Ni&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(x){let T=x===Di&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(x!==Qn&&x!==ui&&!T&&i.convert(x)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(x){if(x==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";x="mediump"}return x==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(Jt("WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),d=e.logarithmicDepthBuffer===!0&&u===!1;e.reversedDepthBuffer===!0&&u===!1&&Jt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&u===!0&&Jt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=n.getParameter(n.MAX_SAMPLES),M=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reversedDepthBuffer:u,maxTextures:f,maxVertexTextures:p,maxTextureSize:y,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:_,maxVaryings:S,maxFragmentUniforms:v,maxSamples:b,samples:M}}function L1(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Rn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let p=u.clippingPlanes,y=u.clipIntersection,m=u.clipShadows,g=n.get(u);if(!s||p===null||p.length===0||r&&!m)r?h(null):c();else{let _=r?0:i,S=_*4,v=g.clippingState||null;l.value=v,v=h(p,d,S,f);for(let b=0;b!==S;++b)v[b]=e[b];g.clippingState=v,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,p){let y=u!==null?u.length:0,m=null;if(y!==0){if(m=l.value,p!==!0||m===null){let g=f+y*4,_=d.matrixWorldInverse;o.getNormalMatrix(_),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,v=f;S!==y;++S,v+=4)a.copy(u[S]).applyMatrix4(_,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=y,t.numIntersection=0,m}}var I0=256,D1=3,N1=20,K0=256,j0=16,k1=3,U1=new L,F1=new ae,Vr=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Xh(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=U1}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),h=this._getSourceTarget(!0);e>0&&(h.texture.mipmapsAutoUpdate=!1);let u=l.autoClear,d=l.autoClearColor,f=l.autoClearDepth,p=l.autoClearStencil,y=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,y===null&&(t.background=l.getClearColor(F1));let m=new Da(i,s,h);return m.position.copy(o),m.update(l,t),l.autoClear=u,l.autoClearColor=d,l.autoClearDepth=f,l.autoClearStencil=p,t.background=y,e>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(I0,ll(t))}_fromTexture(t,e){t.mapping===Ms||t.mapping===tr?this._setSize(t.image.length===0?I0:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=qh(t,!1,!1),i=Math.log2(t)-D1;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=qh(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=O1(),this._integrationMaterial=B1());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/j0);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-k1)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(K0*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=z1());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function O1(){return Ga("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${K0}u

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
	`)}function B1(){return Ga("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:j0}},`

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
	`)}function z1(){return Ga("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${N1}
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
	`)}function G1(n){let t=new WeakMap,e=new WeakMap,i=null;function s(d,f=!1){return d==null?null:f?a(d):r(d)}function r(d){if(d&&d.isTexture){let f=d.mapping;if(f===Qo||f===tl)if(t.has(d)){let p=t.get(d).texture;return o(p,d.mapping)}else{let p=d.image;if(p&&p.height>0){let y=new ul(p.height);return y.fromEquirectangularTexture(n,d),t.set(d,y),d.addEventListener("dispose",c),o(y.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture&&d.isPMREMTexture!==!0){let f=d.mapping,p=f===Qo||f===tl,y=f===Ms||f===tr;if(p||y){let m=e.get(d),g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new Vr(n)),m=p?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),m.texture;if(m!==void 0)return m.texture;{let _=d.image;return p&&_&&_.height>0||y&&_&&l(_)?(i===null&&(i=new Vr(n)),m=p?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,e.set(d,m),d.addEventListener("dispose",h),m.texture):null}}}return d}function o(d,f){return f===Qo?d.mapping=Ms:f===tl&&(d.mapping=tr),d}function l(d){let f=0,p=6;for(let y=0;y<p;y++)d[y]!==void 0&&f++;return f===p}function c(d){let f=d.target;f.removeEventListener("dispose",c);let p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function h(d){let f=d.target;f.removeEventListener("dispose",h);let p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function u(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:u}}function H1(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&mi("WebGLRenderer: "+i+" extension not supported."),s}}}function V1(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let m in p.attributes)t.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let y=r.get(p);y&&(t.remove(y),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,y){return s[y.id]!==void 0||(y.addEventListener("dispose",o),s[y.id]=new WeakRef(y),a.register(y,y.id,y),e.memory.geometries++),y}function h(p){let y=p.attributes;for(let m in y)t.update(y[m],n.ARRAY_BUFFER)}function u(p){let y=p.index,m=p.attributes.position,g=0;if(m===void 0)return;let _=y!==null?y.count:m.count-1,S=m.count>=65535?Ao:To,v=new S(Math.ceil(_/3)*6,1),b=v.array;if(y!==null){let x=y.array;g=y.version;for(let T=0,I=0;T<_;T+=3){let P=x[T+0],D=x[T+1],O=x[T+2];b[I++]=P,b[I++]=D,b[I++]=D,b[I++]=O,b[I++]=O,b[I++]=P}}else{g=m.version;for(let x=0,T=0;x<_;x+=3){let I=x+0,P=x+1,D=x+2;b[T++]=I,b[T++]=P,b[T++]=P,b[T++]=D,b[T++]=D,b[T++]=I}}v.version=g;let M=r.get(p);M&&t.remove(M),r.set(p,v)}function d(p){let y=r.get(p);if(y){let m=p.index;m!==null&&y.version<m.version&&u(p)}else u(p);return r.get(p)}function f(){for(let p in s){let y=s[p].deref();y!==void 0&&l(y)}}return{get:c,update:h,getWireframeAttribute:d,dispose:f}}function W1(n,t,e){let i;function s(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,d){n.drawElements(i,d,r,u*a),e.update(d,i,1)}function c(u,d,f){f!==0&&(n.drawElementsInstanced(i,d,r,u*a,f),e.update(d,i,f))}function h(u,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,r,u,0,f);let y=0;for(let m=0;m<f;m++)y+=d[m];e.update(y,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h}function X1(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:Yt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function q1(n,t,e){let i=new WeakMap,s=new Xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let I=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",I)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,y=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],S=0;f===!0&&(S=1),p===!0&&(S=2),y===!0&&(S=3);let v=o.attributes.position.count*S,b=1;v>t.maxTextureSize&&(b=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let M=new Float32Array(v*b*4*u),x=new So(M,v,b,u);x.type=ui,x.needsUpdate=!0;let T=S*4;for(let P=0;P<u;P++){let D=m[P],O=g[P],k=_[P],G=v*b*4*P;for(let W=0;W<D.count;W++){let Y=W*T;f===!0&&(s.fromBufferAttribute(D,W),M[G+Y+0]=s.x,M[G+Y+1]=s.y,M[G+Y+2]=s.z,M[G+Y+3]=0),p===!0&&(s.fromBufferAttribute(O,W),M[G+Y+4]=s.x,M[G+Y+5]=s.y,M[G+Y+6]=s.z,M[G+Y+7]=0),y===!0&&(s.fromBufferAttribute(k,W),M[G+Y+8]=s.x,M[G+Y+9]=s.y,M[G+Y+10]=s.z,M[G+Y+11]=k.itemSize===4?s.w:1)}}d={count:u,texture:x,size:new it(v,b)},i.set(o,d),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let y=0;y<c.length;y++)f+=c[y];let p=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function $1(n,t,e,i,s){let r=new WeakMap;function a(c){let h=s.render.frame,u=c.geometry,d=t.get(c,u);if(r.get(d)!==h&&(t.update(d),r.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return d}function o(){r=new WeakMap}function l(c){let h=c.target;h.removeEventListener("dispose",l),i.releaseStatesOfObject(h),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:a,dispose:o}}var Y1={[Ld]:"LINEAR_TONE_MAPPING",[Dd]:"REINHARD_TONE_MAPPING",[Nd]:"CINEON_TONE_MAPPING",[Oa]:"ACES_FILMIC_TONE_MAPPING",[Ud]:"AGX_TONE_MAPPING",[Fd]:"NEUTRAL_TONE_MAPPING",[kd]:"CUSTOM_TONE_MAPPING"};function Z1(n,t,e,i,s,r){let a=new oi(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,h=new Cn;h.setAttribute("position",new ve([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new ve([0,2,0,0,2,0],2));let u=new Vc({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),d=new le(h,u),f=new Jo(-1,1,1,-1,0,1),p=null,y=null,m=!1,g,_=null,S=[],v=!1,b=performance.now();this.setSize=function(M,x){a.setSize(M,x),o!==null&&o.setSize(M,x),l!==null&&l.setSize(M,x);for(let T=0;T<S.length;T++){let I=S[T];I.setSize&&I.setSize(M,x)}},this.setEffects=function(M){S=M,v=S.length>0&&S[0].isRenderPass===!0;let x=a.width,T=a.height;S.length>0&&o===null&&(o=new oi(x,T,{type:Di,depthBuffer:!1,stencilBuffer:!1}),l=new oi(x,T,{type:Di,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&S.some(P=>P.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new vs(x,T),r===!0&&(c.format=Ki,c.type=zr)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let P=0;P<S.length;P++){let D=S[P];D.setSize&&D.setSize(x,T),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(M,x){if(m||M.toneMapping===Ji&&S.length===0)return!1;if(_=x,x!==null){let T=x.width,I=x.height;(a.width!==T||a.height!==I)&&this.setSize(T,I)}return v===!1&&M.setRenderTarget(a),g=M.toneMapping,M.toneMapping=Ji,!0},this.hasRenderPass=function(){return v},this.end=function(M){M.toneMapping=g,m=!0;let x=performance.now(),T=(x-b)/1e3;b=x;let I=a,P=o;for(let D=0;D<S.length;D++){let O=S[D];O.enabled!==!1&&(O.render(M,P,I,T),O.needsSwap!==!1&&(I=P,P=P===o?l:o))}if(p!==M.outputColorSpace||y!==M.toneMapping){p=M.outputColorSpace,y=M.toneMapping,u.defines={},Ae.getTransfer(p)===Oe&&(u.defines.SRGB_TRANSFER="");let D=Y1[y];D&&(u.defines[D]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=I.texture,M.setRenderTarget(_),M.render(d,f),_=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),h.dispose(),u.dispose()}}var Q0=new Yn,tg=new vs(1,1),eg=new Co(1),ng=new So,ig=new Uc,sg=new Po,L0=[],D0=[],N0=new Float32Array(16),k0=new Float32Array(9),U0=new Float32Array(4);function Ha(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=L0[s];if(r===void 0&&(r=new Float32Array(s),L0[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function yn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function _n(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function $h(n,t){let e=D0[t];e===void 0&&(e=new Int32Array(t),D0[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function J1(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function K1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2fv(this.addr,t),_n(e,t)}}function j1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(yn(e,t))return;n.uniform3fv(this.addr,t),_n(e,t)}}function Q1(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4fv(this.addr,t),_n(e,t)}}function tb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;U0.set(i),n.uniformMatrix2fv(this.addr,!1,U0),_n(e,i)}}function eb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;k0.set(i),n.uniformMatrix3fv(this.addr,!1,k0),_n(e,i)}}function nb(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(yn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),_n(e,t)}else{if(yn(e,i))return;N0.set(i),n.uniformMatrix4fv(this.addr,!1,N0),_n(e,i)}}function ib(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function sb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2iv(this.addr,t),_n(e,t)}}function rb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3iv(this.addr,t),_n(e,t)}}function ab(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4iv(this.addr,t),_n(e,t)}}function ob(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function lb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(yn(e,t))return;n.uniform2uiv(this.addr,t),_n(e,t)}}function cb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(yn(e,t))return;n.uniform3uiv(this.addr,t),_n(e,t)}}function hb(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(yn(e,t))return;n.uniform4uiv(this.addr,t),_n(e,t)}}function Yh(n){return n.version===0&&(n.compareFunction=Yd,n.needsUpdate=!0),n}function ub(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=Yh(tg):r=Q0,e.setTexture2D(t||r,s)}function db(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ig,s)}function fb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=Yh(eg):r=sg,e.setTextureCube(t||r,s)}function pb(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||ng,s)}function mb(n){switch(n){case 5126:return J1;case 35664:return K1;case 35665:return j1;case 35666:return Q1;case 35674:return tb;case 35675:return eb;case 35676:return nb;case 5124:case 35670:return ib;case 35667:case 35671:return sb;case 35668:case 35672:return rb;case 35669:case 35673:return ab;case 5125:return ob;case 36294:return lb;case 36295:return cb;case 36296:return hb;case 35678:case 36198:case 36298:case 36306:case 35682:return ub;case 35679:case 36299:case 36307:return db;case 35680:case 36300:case 36308:case 36293:return fb;case 36289:case 36303:case 36311:case 36292:return pb}}function gb(n,t){n.uniform1fv(this.addr,t)}function xb(n,t){let e=Ha(t,this.size,2);n.uniform2fv(this.addr,e)}function yb(n,t){let e=Ha(t,this.size,3);n.uniform3fv(this.addr,e)}function _b(n,t){let e=Ha(t,this.size,4);n.uniform4fv(this.addr,e)}function vb(n,t){let e=Ha(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function bb(n,t){let e=Ha(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Mb(n,t){let e=Ha(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Sb(n,t){n.uniform1iv(this.addr,t)}function wb(n,t){n.uniform2iv(this.addr,t)}function Tb(n,t){n.uniform3iv(this.addr,t)}function Ab(n,t){n.uniform4iv(this.addr,t)}function Eb(n,t){n.uniform1uiv(this.addr,t)}function Rb(n,t){n.uniform2uiv(this.addr,t)}function Pb(n,t){n.uniform3uiv(this.addr,t)}function Cb(n,t){n.uniform4uiv(this.addr,t)}function Ib(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=Yh(tg):a=Q0;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Lb(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ig,r[a])}function Db(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=Yh(eg):a=sg;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function Nb(n,t,e){let i=this.cache,s=t.length,r=$h(e,s);yn(i,r)||(n.uniform1iv(this.addr,r),_n(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||ng,r[a])}function kb(n){switch(n){case 5126:return gb;case 35664:return xb;case 35665:return yb;case 35666:return _b;case 35674:return vb;case 35675:return bb;case 35676:return Mb;case 5124:case 35670:return Sb;case 35667:case 35671:return wb;case 35668:case 35672:return Tb;case 35669:case 35673:return Ab;case 5125:return Eb;case 36294:return Rb;case 36295:return Pb;case 36296:return Cb;case 35678:case 36198:case 36298:case 36306:case 35682:return Ib;case 35679:case 36299:case 36307:return Lb;case 35680:case 36300:case 36308:case 36293:return Db;case 36289:case 36303:case 36311:case 36292:return Nb}}var mf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=mb(e.type)}},gf=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kb(e.type)}},xf=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},df=/(\w+)(\])?(\[|\.)?/g;function F0(n,t){n.seq.push(t),n.map[t.id]=t}function Ub(n,t,e){let i=n.name,s=i.length;for(df.lastIndex=0;;){let r=df.exec(i),a=df.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){F0(e,c===void 0?new mf(o,n,t):new gf(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new xf(o),F0(e,u)),e=u}}}var za=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);Ub(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function O0(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Fb=37297,Ob=0;function Bb(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var B0=new ie;function zb(n){Ae._getMatrix(B0,Ae.workingColorSpace,n);let t=`mat3( ${B0.elements.map(e=>e.toFixed(4))} )`;switch(Ae.getTransfer(n)){case bo:return[t,"LinearTransferOETF"];case Oe:return[t,"sRGBTransferOETF"];default:return Jt("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function z0(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+Bb(n.getShaderSource(t),o)}else return r}function Gb(n,t){let e=zb(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var Hb={[Ld]:"Linear",[Dd]:"Reinhard",[Nd]:"Cineon",[Oa]:"ACESFilmic",[Ud]:"AgX",[Fd]:"Neutral",[kd]:"Custom"};function Vb(n,t){let e=Hb[t];return e===void 0?(Jt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Wh=new L;function Wb(){Ae.getLuminanceCoefficients(Wh);let n=Wh.x.toFixed(4),t=Wh.y.toFixed(4),e=Wh.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Xb(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hl).join(`
`)}function qb(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function $b(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function hl(n){return n!==""}function G0(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function H0(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Yb=/^[ \t]*#include +<([\w\d./]+)>/gm;function yf(n){return n.replace(Yb,Zb)}function Zb(n,t){let e=de[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return yf(e)}var Jb=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function V0(n){return n.replace(Jb,Kb)}function Kb(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function W0(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var jb={[Ur]:"SHADOWMAP_TYPE_PCF",[ka]:"SHADOWMAP_TYPE_VSM"};function Qb(n){return jb[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var tM={[tr]:"ENVMAP_MODE_REFRACTION"};function eM(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":tM[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var nM={[sh]:"ENVMAP_BLENDING_MULTIPLY",[n0]:"ENVMAP_BLENDING_MIX",[i0]:"ENVMAP_BLENDING_ADD"};function iM(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":nM[n.combine]||"ENVMAP_BLENDING_NONE"}function sM(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Qb(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=eM(e),u=iM(e),d=Xb(e),f=qb(r),p=s.createProgram(),y,m,g=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(y=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hl).join(`
`),y.length>0&&(y+=`
`),m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f].filter(hl).join(`
`),m.length>0&&(m+=`
`)):(y=[W0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hl).join(`
`),m=[W0(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,f,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ji?"#define TONE_MAPPING":"",e.toneMapping!==Ji?de.tonemapping_pars_fragment:"",e.toneMapping!==Ji?Vb("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",de.colorspace_pars_fragment,Gb("linearToOutputTexel",e.outputColorSpace),Wb(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(hl).join(`
`)),a=yf(a),a=G0(a,e),a=H0(a,e),o=yf(o),o=G0(o,e),o=H0(o,e),a=V0(a),o=V0(o),e.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,y=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+y,m=["#define varying in",e.glslVersion===Jd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);let _=g+y+a,S=g+m+o,v=O0(s,s.VERTEX_SHADER,_),b=O0(s,s.FRAGMENT_SHADER,S);s.attachShader(p,v),s.attachShader(p,b),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function M(P){if(n.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",O=s.getShaderInfoLog(v)||"",k=s.getShaderInfoLog(b)||"",G=D.trim(),W=O.trim(),Y=k.trim(),V=!0,et=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(V=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,v,b);else{let q=z0(s,v,"vertex"),nt=z0(s,b,"fragment");Yt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+G+`
`+q+`
`+nt)}else G!==""?Jt("WebGLProgram: Program Info Log:",G):(W===""||Y==="")&&(et=!1);et&&(P.diagnostics={runnable:V,programLog:G,vertexShader:{log:W,prefix:y},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(v),s.deleteShader(b),x=new za(s,p),T=$b(s,p)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let T;this.getAttributes=function(){return T===void 0&&M(this),T};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,Fb)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Ob++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=v,this.fragmentShader=b,this}var rM=0,_f=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vf(t),e.set(t,i)),i}},vf=class{constructor(t){this.id=rM++,this.code=t,this.usedTimes=0}};function aM(n){return n===er||n===rl||n===al}function oM(n,t,e,i,s,r){let a=new Sa,o=new _f,l=new Set,c=[],h=new Map,u=i.logarithmicDepthBuffer,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function p(x,T,I,P,D,O){let k=P.fog,G=D.geometry,W=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,Y=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,V=t.get(x.envMap||W,Y),et=d[x.type],q=i.precision;x.precision!==null&&(q=i.getMaxPrecision(x.precision),q!==x.precision&&Jt("WebGLProgram.getParameters:",x.precision,"not supported, using",q,"instead."));let nt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,gt=nt!==void 0?nt.length:0,Ct=0;G.morphAttributes.position!==void 0&&(Ct=1),G.morphAttributes.normal!==void 0&&(Ct=2),G.morphAttributes.color!==void 0&&(Ct=3);let se,Z,St,Lt;if(et){let At=Qi[et];se=At.vertexShader,Z=At.fragmentShader}else{se=x.vertexShader,Z=x.fragmentShader;let At=o.getVertexShaderStage(x),ue=o.getFragmentShaderStage(x);o.update(x,At,ue),St=At.id,Lt=ue.id}let Gt=n.getRenderTarget(),wt=n.state.buffers.depth.getReversed(),Ht=D.isInstancedMesh===!0,qe=D.isBatchedMesh===!0,qt=!!x.map,fe=!!x.matcap,Ce=!!V,tt=Ce&&V.isPMREMTexture===!0,pt=!!x.aoMap,ut=!!x.lightMap,It=!!x.bumpMap&&x.wireframe===!1,bt=!!x.normalMap,re=!!x.displacementMap,Bt=!!x.emissiveMap,xe=!!x.metalnessMap,we=!!x.roughnessMap,Ne=x.anisotropy>0,U=x.clearcoat>0,hn=x.diffuseRoughness>0,ye=x.dispersion>0,He=x.retroreflectivity>0,dt=x.iridescence>0,rn=x.sheen>0,$t=x.transmission>0,te=Ne&&!!x.anisotropyMap,R=U&&!!x.clearcoatMap,A=U&&!!x.clearcoatNormalMap,B=U&&!!x.clearcoatRoughnessMap,rt=hn&&!!x.diffuseRoughnessMap,j=dt&&!!x.iridescenceMap,ft=dt&&!!x.iridescenceThicknessMap,xt=rn&&!!x.sheenColorMap,J=rn&&!!x.sheenRoughnessMap,K=!!x.specularMap,mt=!!x.specularColorMap,Dt=!!x.specularIntensityMap,C=$t&&!!x.transmissionMap,$=$t&&!!x.thicknessMap,at=!!x.gradientMap,ht=!!x.alphaMap,Mt=x.alphaTest>0,Tt=!!x.alphaHash,Kt=!!x.extensions,ot=Ji;x.toneMapped&&(Gt===null||Gt.isXRRenderTarget===!0)&&(ot=n.toneMapping);let he=tt?V.isCompressedCubeTexture?V.image[0].mipmaps:V.mipmaps:null,Ft={shaderID:et,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:Z,defines:x.defines,customVertexShaderID:St,customFragmentShaderID:Lt,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:q,batching:qe,batchingColor:qe&&D._colorsTexture!==null,instancing:Ht,instancingColor:Ht&&D.instanceColor!==null,instancingMorph:Ht&&D.morphTexture!==null,outputColorSpace:Gt===null?n.outputColorSpace:Gt.isXRRenderTarget===!0?Gt.texture.colorSpace:Ae.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:qt,matcap:fe,envMap:Ce,envMapMode:Ce&&V.mapping,envMapPMREM:tt,envMapMaxLod:tt?he.length-1:null,envMapSize:tt?he[0].width:null,aoMap:pt,lightMap:ut,bumpMap:It,normalMap:bt,displacementMap:re,emissiveMap:Bt,normalMapObjectSpace:bt&&x.normalMapType===a0,normalMapTangentSpace:bt&&x.normalMapType===ol,packedNormalMap:bt&&x.normalMapType===ol&&aM(x.normalMap.format),metalnessMap:xe,roughnessMap:we,anisotropy:Ne,anisotropyMap:te,clearcoat:U,clearcoatMap:R,clearcoatNormalMap:A,clearcoatRoughnessMap:B,diffuseRoughness:hn,diffuseRoughnessMap:rt,dispersion:ye,retroreflection:He,iridescence:dt,iridescenceMap:j,iridescenceThicknessMap:ft,sheen:rn,sheenColorMap:xt,sheenRoughnessMap:J,specularMap:K,specularColorMap:mt,specularIntensityMap:Dt,transmission:$t,transmissionMap:C,thicknessMap:$,gradientMap:at,opaque:x.transparent===!1&&x.blending===Ua&&x.alphaToCoverage===!1,alphaMap:ht,alphaTest:Mt,alphaHash:Tt,combine:x.combine,mapUv:qt&&f(x.map.channel),aoMapUv:pt&&f(x.aoMap.channel),lightMapUv:ut&&f(x.lightMap.channel),bumpMapUv:It&&f(x.bumpMap.channel),normalMapUv:bt&&f(x.normalMap.channel),displacementMapUv:re&&f(x.displacementMap.channel),emissiveMapUv:Bt&&f(x.emissiveMap.channel),metalnessMapUv:xe&&f(x.metalnessMap.channel),roughnessMapUv:we&&f(x.roughnessMap.channel),anisotropyMapUv:te&&f(x.anisotropyMap.channel),clearcoatMapUv:R&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:A&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:B&&f(x.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:rt&&f(x.diffuseRoughnessMap.channel),iridescenceMapUv:j&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:J&&f(x.sheenRoughnessMap.channel),specularMapUv:K&&f(x.specularMap.channel),specularColorMapUv:mt&&f(x.specularColorMap.channel),specularIntensityMapUv:Dt&&f(x.specularIntensityMap.channel),transmissionMapUv:C&&f(x.transmissionMap.channel),thicknessMapUv:$&&f(x.thicknessMap.channel),alphaMapUv:ht&&f(x.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(bt||Ne),vertexNormals:!!G.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!G.attributes.uv&&(qt||ht),fog:!!k,useFog:x.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||G.attributes.normal===void 0&&bt===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:wt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ct,numSunLights:T.sun.length,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numSunLightShadows:T.sunShadowMap.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbeGrids:O.filter(At=>At.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:ot,decodeVideoTexture:qt&&x.map.isVideoTexture===!0&&Ae.getTransfer(x.map.colorSpace)===Oe,decodeVideoTextureEmissive:Bt&&x.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(x.emissiveMap.colorSpace)===Oe,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===xn,flipSided:x.side===In,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:Kt&&x.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Kt&&x.extensions.multiDraw===!0||qe)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ft.vertexUv1s=l.has(1),Ft.vertexUv2s=l.has(2),Ft.vertexUv3s=l.has(3),l.clear(),Ft}function y(x){let T=[];if(x.shaderID?T.push(x.shaderID):(T.push(x.customVertexShaderID),T.push(x.customFragmentShaderID)),x.defines!==void 0)for(let I in x.defines)T.push(I),T.push(x.defines[I]);return x.isRawShaderMaterial===!1&&(m(T,x),g(T,x)),T.push(x.customProgramCacheKey),T.join()}function m(x,T){x.push(T.precision),x.push(T.outputColorSpace),x.push(T.envMapMode),x.push(T.envMapPMREM),x.push(T.envMapMaxLod),x.push(T.envMapSize),x.push(T.mapUv),x.push(T.alphaMapUv),x.push(T.lightMapUv),x.push(T.aoMapUv),x.push(T.bumpMapUv),x.push(T.normalMapUv),x.push(T.displacementMapUv),x.push(T.emissiveMapUv),x.push(T.metalnessMapUv),x.push(T.roughnessMapUv),x.push(T.anisotropyMapUv),x.push(T.clearcoatMapUv),x.push(T.clearcoatNormalMapUv),x.push(T.clearcoatRoughnessMapUv),x.push(T.diffuseRoughnessMapUv),x.push(T.iridescenceMapUv),x.push(T.iridescenceThicknessMapUv),x.push(T.sheenColorMapUv),x.push(T.sheenRoughnessMapUv),x.push(T.specularMapUv),x.push(T.specularColorMapUv),x.push(T.specularIntensityMapUv),x.push(T.transmissionMapUv),x.push(T.thicknessMapUv),x.push(T.combine),x.push(T.fogExp2),x.push(T.sizeAttenuation),x.push(T.morphTargetsCount),x.push(T.numSunLights),x.push(T.numDirLights),x.push(T.numPointLights),x.push(T.numSpotLights),x.push(T.numSpotLightMaps),x.push(T.numHemiLights),x.push(T.numRectAreaLights),x.push(T.numSunLightShadows),x.push(T.numDirLightShadows),x.push(T.numPointLightShadows),x.push(T.numSpotLightShadows),x.push(T.numSpotLightShadowsWithMaps),x.push(T.numLightProbeGrids),x.push(T.shadowMapType),x.push(T.toneMapping),x.push(T.numClippingPlanes),x.push(T.numClipIntersection),x.push(T.depthPacking)}function g(x,T){a.disableAll(),T.instancing&&a.enable(0),T.instancingColor&&a.enable(1),T.instancingMorph&&a.enable(2),T.matcap&&a.enable(3),T.envMap&&a.enable(4),T.normalMapObjectSpace&&a.enable(5),T.normalMapTangentSpace&&a.enable(6),T.clearcoat&&a.enable(7),T.iridescence&&a.enable(8),T.alphaTest&&a.enable(9),T.vertexColors&&a.enable(10),T.vertexAlphas&&a.enable(11),T.vertexUv1s&&a.enable(12),T.vertexUv2s&&a.enable(13),T.vertexUv3s&&a.enable(14),T.vertexTangents&&a.enable(15),T.anisotropy&&a.enable(16),T.alphaHash&&a.enable(17),T.batching&&a.enable(18),T.dispersion&&a.enable(19),T.retroreflection&&a.enable(24),T.diffuseRoughness&&a.enable(25),T.batchingColor&&a.enable(20),T.gradientMap&&a.enable(21),T.packedNormalMap&&a.enable(22),T.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),T.numLightProbeGrids>0&&a.enable(22),T.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function _(x){let T=d[x.type],I;if(T){let P=Qi[T];I=T0.clone(P.uniforms)}else I=x.uniforms;return I}function S(x,T){let I=h.get(T);return I!==void 0?++I.usedTimes:(I=new sM(n,T,x,s),c.push(I),h.set(T,I)),I}function v(x){if(--x.usedTimes===0){let T=c.indexOf(x);c[T]=c[c.length-1],c.pop(),h.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function M(){o.dispose()}return{getParameters:p,getProgramCacheKey:y,getUniforms:_,acquireProgram:S,releaseProgram:v,releaseShaderCache:b,programs:c,dispose:M}}function lM(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function cM(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function X0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function q0(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d){let f=0;return d.isInstancedMesh&&(f+=2),d.isSkinnedMesh&&(f+=1),f}function o(d,f,p,y,m,g){let _=n[t];return _===void 0?(_={id:d.id,object:d,geometry:f,material:p,materialVariant:a(d),groupOrder:y,renderOrder:d.renderOrder,z:m,group:g},n[t]=_):(_.id=d.id,_.object=d,_.geometry=f,_.material=p,_.materialVariant=a(d),_.groupOrder=y,_.renderOrder=d.renderOrder,_.z=m,_.group=g),t++,_}function l(d,f,p,y,m,g,_){_.reversedDepth===!0&&(m=-m);let S=o(d,f,p,y,m,g);p.transmission>0?i.push(S):p.transparent===!0?s.push(S):e.push(S)}function c(d,f,p,y,m,g){let _=o(d,f,p,y,m,g);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function h(d,f){e.length>1&&e.sort(d||cM),i.length>1&&i.sort(f||X0),s.length>1&&s.sort(f||X0)}function u(){for(let d=t,f=n.length;d<f;d++){let p=n[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:c,finish:u,sort:h}}function hM(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new q0,n.set(i,[a])):s>=r.length?(a=new q0,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function uM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new L,color:new ae};break;case"SpotLight":e={position:new L,direction:new L,color:new ae,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new ae,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new ae,groundColor:new ae};break;case"RectAreaLight":e={color:new ae,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function dM(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var fM=0;function pM(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function mM(n){let t=new uM,e=dM(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new L,r=new ke,a=new ke;function o(c){let h=0,u=0,d=0,f=0,p=0,y=0,m=0,g=0,_=0,S=0,v=0,b=0,M=0,x=0,T=0,I=0;c.sort(pM);for(let D=0,O=c.length;D<O;D++){let k=c[D],G=k.color,W=k.intensity,Y=k.distance,V=null;if(k.shadow&&k.shadow.map&&(k.shadow.map.texture.format===er?V=k.shadow.map.texture:V=k.shadow.map.depthTexture||k.shadow.map.texture),k.isAmbientLight)h+=G.r*W,u+=G.g*W,d+=G.b*W;else if(k.isSunLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,nt=e.get(k);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[p]=nt,i.sunShadowMap[p]=V;let gt=q.getViewportCount();for(let Ct=0;Ct<gt;Ct++)i.sunShadowMatrix[y+Ct]=q.getMatrix(Ct),i.sunShadowCascade[y+Ct]=q._cascadeData[Ct];y+=gt,p++}i.sun[f]=et,f++}else if(k.isDirectionalLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),k.castShadow){let q=k.shadow,nt=e.get(k);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,i.directionalShadow[m]=nt,i.directionalShadowMap[m]=V,i.directionalShadowMatrix[m]=k.shadow.matrix,b++}i.directional[m]=et,m++}else if(k.isSpotLight){let et=t.get(k);et.position.setFromMatrixPosition(k.matrixWorld),et.color.copy(G).multiplyScalar(W),et.distance=Y,et.coneCos=Math.cos(k.angle),et.penumbraCos=Math.cos(k.angle*(1-k.penumbra)),et.decay=k.decay,i.spot[_]=et;let q=k.shadow;if(k.map&&(i.spotLightMap[T]=k.map,T++,q.updateMatrices(k),k.castShadow&&I++),i.spotLightMatrix[_]=q.matrix,k.castShadow){let nt=e.get(k);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,i.spotShadow[_]=nt,i.spotShadowMap[_]=V,x++}_++}else if(k.isRectAreaLight){let et=t.get(k);et.color.copy(G).multiplyScalar(W),et.halfWidth.set(k.width*.5,0,0),et.halfHeight.set(0,k.height*.5,0),i.rectArea[S]=et,S++}else if(k.isPointLight){let et=t.get(k);if(et.color.copy(k.color).multiplyScalar(k.intensity),et.distance=k.distance,et.decay=k.decay,k.castShadow){let q=k.shadow,nt=e.get(k);nt.shadowIntensity=q.intensity,nt.shadowBias=q.bias,nt.shadowNormalBias=q.normalBias,nt.shadowRadius=q.radius,nt.shadowMapSize=q.mapSize,nt.shadowCameraNear=q.camera.near,nt.shadowCameraFar=q.camera.far,i.pointShadow[g]=nt,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=k.shadow.matrix,M++}i.point[g]=et,g++}else if(k.isHemisphereLight){let et=t.get(k);et.skyColor.copy(k.color).multiplyScalar(W),et.groundColor.copy(k.groundColor).multiplyScalar(W),i.hemi[v]=et,v++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Rt.LTC_FLOAT_1,i.rectAreaLTC2=Rt.LTC_FLOAT_2):(i.rectAreaLTC1=Rt.LTC_HALF_1,i.rectAreaLTC2=Rt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==_||P.rectAreaLength!==S||P.hemiLength!==v||P.numSunShadows!==p||P.numDirectionalShadows!==b||P.numPointShadows!==M||P.numSpotShadows!==x||P.numSpotMaps!==T)&&(i.sun.length=f,i.directional.length=m,i.spot.length=_,i.rectArea.length=S,i.point.length=g,i.hemi.length=v,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=y,i.sunShadowCascade.length=y,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.directionalShadowMatrix.length=b,i.pointShadow.length=M,i.pointShadowMap.length=M,i.pointShadowMatrix.length=M,i.spotShadow.length=x,i.spotShadowMap.length=x,i.spotLightMatrix.length=x+T-I,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=I,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=_,P.rectAreaLength=S,P.hemiLength=v,P.numSunShadows=p,P.numDirectionalShadows=b,P.numPointShadows=M,P.numSpotShadows=x,P.numSpotMaps=T,i.version=fM++)}function l(c,h){let u=0,d=0,f=0,p=0,y=0,m=0,g=h.matrixWorldInverse;for(let _=0,S=c.length;_<S;_++){let v=c[_];if(v.isSunLight){let b=i.sun[u];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),u++}else if(v.isDirectionalLight){let b=i.directional[d];b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),d++}else if(v.isSpotLight){let b=i.spot[p];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),b.direction.setFromMatrixPosition(v.matrixWorld),s.setFromMatrixPosition(v.target.matrixWorld),b.direction.sub(s),b.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let b=i.rectArea[y];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),b.halfWidth.set(v.width*.5,0,0),b.halfHeight.set(0,v.height*.5,0),b.halfWidth.applyMatrix4(a),b.halfHeight.applyMatrix4(a),y++}else if(v.isPointLight){let b=i.point[f];b.position.setFromMatrixPosition(v.matrixWorld),b.position.applyMatrix4(g),f++}else if(v.isHemisphereLight){let b=i.hemi[m];b.direction.setFromMatrixPosition(v.matrixWorld),b.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function $0(n){let t=new mM(n),e=[],i=[],s=[];function r(u){h.camera=u,e.length=0,i.length=0,s.length=0}function a(u){u.isLightProbeGrid?s.push(u):e.push(u)}function o(u){i.push(u)}function l(){t.setup(e),s.sort((u,d)=>u.priority-d.priority||u.id-d.id)}function c(u){t.setupView(e,u)}let h={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function gM(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new $0(n),t.set(s,[o])):r>=a.length?(o=new $0(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var xM=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,yM=`uniform sampler2D shadow_pass;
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
}`,_M=[new L(1,0,0),new L(-1,0,0),new L(0,1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1)],vM=[new L(0,-1,0),new L(0,-1,0),new L(0,0,1),new L(0,0,-1),new L(0,-1,0),new L(0,-1,0)],Y0=new ke,cl=new L,ff=new L;function bM(n,t,e){let i=new Ys,s=new it,r=new it,a=new Xe,o=new Wc,l=new Xc,c={},h=e.maxTextureSize,u={[Qs]:In,[In]:Qs,[xn]:xn},d=new ci({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:xM,fragmentShader:yM}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let p=new Cn;p.setAttribute("position",new Ri(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new le(p,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let g=this.type;this.render=function(M,x,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||M.length===0)return;this.type===Fm&&(Jt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);let I=n.getRenderTarget(),P=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),O=n.state;O.setBlending(Fr),O.buffers.depth.getReversed()===!0?O.buffers.color.setClear(0,0,0,0):O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let k=g!==this.type;k&&x.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(W=>W.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,W=M.length;G<W;G++){let Y=M[G],V=Y.shadow;if(V===void 0){Jt("WebGLShadowMap:",Y,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let et=V.getFrameExtents();s.multiply(et),r.copy(V.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/et.x),s.x=r.x*et.x,V.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/et.y),s.y=r.y*et.y,V.mapSize.y=r.y));let q=n.state.buffers.depth.getReversed();if(V.camera._reversedDepth=q,V.map===null||k===!0){if(V.map!==null&&(V.map.depthTexture!==null&&(V.map.depthTexture.dispose(),V.map.depthTexture=null),V.map.dispose()),this.type===ka){if(Y.isPointLight){Jt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}V.map=new oi(s.x,s.y,{format:er,type:Di,minFilter:$n,magFilter:$n,generateMipmaps:!1}),V.map.texture.name=Y.name+".shadowMap",V.map.depthTexture=new vs(s.x,s.y,ui),V.map.depthTexture.name=Y.name+".shadowMapDepth",V.map.depthTexture.format=qi,V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn}else Y.isPointLight?(V.map=new ul(s.x),V.map.depthTexture=new Co(s.x,Li)):(V.map=new oi(s.x,s.y),V.map.depthTexture=new vs(s.x,s.y,Li)),V.map.depthTexture.name=Y.name+".shadowMap",V.map.depthTexture.format=qi,this.type===Ur?(V.map.depthTexture.compareFunction=q?$d:qd,V.map.depthTexture.minFilter=$n,V.map.depthTexture.magFilter=$n):(V.map.depthTexture.compareFunction=null,V.map.depthTexture.minFilter=nn,V.map.depthTexture.magFilter=nn);V.camera.updateProjectionMatrix()}V.map.isWebGLCubeRenderTarget!==!0&&(V.map.width!==s.x||V.map.height!==s.y)&&V.map.setSize(s.x,s.y);let nt=V.map.isWebGLCubeRenderTarget?6:V.getViewportCount();Y.isPointLight!==!0&&V.updateMatrices(Y,T);let gt=(V.camera.layers.mask&4294967294)!==0?V.camera.layers:T.layers;for(let Ct=0;Ct<nt;Ct++){let se=V.getCamera(Ct);if(Y.isPointLight){let Z=V.camera,St=V.matrix,Lt=Y.distance||Z.far;Lt!==Z.far&&(Z.far=Lt,Z.updateProjectionMatrix()),cl.setFromMatrixPosition(Y.matrixWorld),Z.position.copy(cl),ff.copy(Z.position),ff.add(_M[Ct]),Z.up.copy(vM[Ct]),Z.lookAt(ff),Z.updateMatrixWorld(),St.makeTranslation(-cl.x,-cl.y,-cl.z),Y0.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),V._frustum.setFromProjectionMatrix(Y0,Z.coordinateSystem,Z.reversedDepth)}if(V.map.isWebGLCubeRenderTarget)n.setRenderTarget(V.map,Ct),n.clear();else{Ct===0&&(n.setRenderTarget(V.map),n.clear());let Z=V.getViewport(Ct);a.set(r.x*Z.x,r.y*Z.y,r.x*Z.z,r.y*Z.w),O.viewport(a)}i=V.getFrustum(Ct),v(x,T,se,Y,gt,this.type)}V.isPointLightShadow!==!0&&this.type===ka&&_(V,T),V.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(I,P,D)};function _(M,x){let T=t.update(y);d.defines.VSM_SAMPLES!==M.blurSamples&&(d.defines.VSM_SAMPLES=M.blurSamples,f.defines.VSM_SAMPLES=M.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),M.mapPass===null?M.mapPass=new oi(s.x,s.y,{format:er,type:Di}):(M.mapPass.width!==M.map.width||M.mapPass.height!==M.map.height)&&M.mapPass.setSize(M.map.width,M.map.height),d.uniforms.shadow_pass.value=M.map.depthTexture,d.uniforms.resolution.value.set(M.map.width,M.map.height),d.uniforms.radius.value=M.radius,n.setRenderTarget(M.mapPass),n.clear(),n.renderBufferDirect(x,null,T,d,y,null),f.uniforms.shadow_pass.value=M.mapPass.texture,f.uniforms.resolution.value.set(M.map.width,M.map.height),f.uniforms.radius.value=M.radius,n.setRenderTarget(M.map),n.clear(),n.renderBufferDirect(x,null,T,f,y,null)}function S(M,x,T,I){let P=null,D=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(D!==void 0)P=D;else if(P=T.isPointLight===!0?l:o,n.localClippingEnabled&&x.clipShadows===!0&&Array.isArray(x.clippingPlanes)&&x.clippingPlanes.length!==0||x.displacementMap&&x.displacementScale!==0||x.alphaMap&&x.alphaTest>0||x.map&&x.alphaTest>0||x.alphaToCoverage===!0){let O=P.uuid,k=x.uuid,G=c[O];G===void 0&&(G={},c[O]=G);let W=G[k];W===void 0&&(W=P.clone(),G[k]=W,x.addEventListener("dispose",b)),P=W}if(P.visible=x.visible,P.wireframe=x.wireframe,I===ka?P.side=x.shadowSide!==null?x.shadowSide:x.side:P.side=x.shadowSide!==null?x.shadowSide:u[x.side],P.alphaMap=x.alphaMap,P.alphaTest=x.alphaToCoverage===!0?.5:x.alphaTest,P.map=x.map,P.clipShadows=x.clipShadows,P.clippingPlanes=x.clippingPlanes,P.clipIntersection=x.clipIntersection,P.displacementMap=x.displacementMap,P.displacementScale=x.displacementScale,P.displacementBias=x.displacementBias,P.wireframeLinewidth=x.wireframeLinewidth,P.linewidth=x.linewidth,T.isPointLight===!0&&P.isMeshDistanceMaterial===!0){let O=n.properties.get(P);O.light=T}return P}function v(M,x,T,I,P,D){if(M.visible===!1)return;if(M.layers.test(P)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&D===ka)&&(!M.frustumCulled||M.intersectsFrustum(i))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let G=t.update(M),W=M.material;if(Array.isArray(W)){let Y=G.groups;for(let V=0,et=Y.length;V<et;V++){let q=Y[V],nt=W[q.materialIndex];if(nt&&nt.visible){let gt=S(M,nt,I,D);M.onBeforeShadow(n,M,x,T,G,gt,q),n.renderBufferDirect(T,null,G,gt,M,q),M.onAfterShadow(n,M,x,T,G,gt,q)}}}else if(W.visible){let Y=S(M,W,I,D);M.onBeforeShadow(n,M,x,T,G,Y,null),n.renderBufferDirect(T,null,G,Y,M,null),M.onAfterShadow(n,M,x,T,G,Y,null)}}let k=M.children;for(let G=0,W=k.length;G<W;G++)v(k[G],x,T,I,P,D)}function b(M){M.target.removeEventListener("dispose",b);for(let T in c){let I=c[T],P=M.target.uuid;P in I&&(I[P].dispose(),delete I[P])}}}function MM(n,t){function e(){let C=!1,$=new Xe,at=null,ht=new Xe(0,0,0,0);return{setMask:function(Mt){at!==Mt&&!C&&(n.colorMask(Mt,Mt,Mt,Mt),at=Mt)},setLocked:function(Mt){C=Mt},setClear:function(Mt,Tt,Kt,ot,he){he===!0&&(Mt*=ot,Tt*=ot,Kt*=ot),$.set(Mt,Tt,Kt,ot),ht.equals($)===!1&&(n.clearColor(Mt,Tt,Kt,ot),ht.copy($))},reset:function(){C=!1,at=null,ht.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,at=null,ht=null,Mt=null;return{setReversed:function(Tt){if($!==Tt){let Kt=t.get("EXT_clip_control");Tt?Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.ZERO_TO_ONE_EXT):Kt.clipControlEXT(Kt.LOWER_LEFT_EXT,Kt.NEGATIVE_ONE_TO_ONE_EXT),$=Tt;let ot=Mt;Mt=null,this.setClear(ot)}},getReversed:function(){return $},setTest:function(Tt){Tt?wt(n.DEPTH_TEST):Ht(n.DEPTH_TEST)},setMask:function(Tt){at!==Tt&&!C&&(n.depthMask(Tt),at=Tt)},setFunc:function(Tt){if($&&(Tt=x0[Tt]),ht!==Tt){switch(Tt){case Tc:n.depthFunc(n.NEVER);break;case Ac:n.depthFunc(n.ALWAYS);break;case Ec:n.depthFunc(n.LESS);break;case xa:n.depthFunc(n.LEQUAL);break;case Rc:n.depthFunc(n.EQUAL);break;case Pc:n.depthFunc(n.GEQUAL);break;case Cc:n.depthFunc(n.GREATER);break;case Ic:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}ht=Tt}},setLocked:function(Tt){C=Tt},setClear:function(Tt){Mt!==Tt&&(Mt=Tt,$&&(Tt=1-Tt),n.clearDepth(Tt))},reset:function(){C=!1,at=null,ht=null,Mt=null,$=!1}}}function s(){let C=!1,$=null,at=null,ht=null,Mt=null,Tt=null,Kt=null,ot=null,he=null;return{setTest:function(Ft){C||(Ft?wt(n.STENCIL_TEST):Ht(n.STENCIL_TEST))},setMask:function(Ft){$!==Ft&&!C&&(n.stencilMask(Ft),$=Ft)},setFunc:function(Ft,At,ue){(at!==Ft||ht!==At||Mt!==ue)&&(n.stencilFunc(Ft,At,ue),at=Ft,ht=At,Mt=ue)},setOp:function(Ft,At,ue){(Tt!==Ft||Kt!==At||ot!==ue)&&(n.stencilOp(Ft,At,ue),Tt=Ft,Kt=At,ot=ue)},setLocked:function(Ft){C=Ft},setClear:function(Ft){he!==Ft&&(n.clearStencil(Ft),he=Ft)},reset:function(){C=!1,$=null,at=null,ht=null,Mt=null,Tt=null,Kt=null,ot=null,he=null}}}let r=new e,a=new i,o=new s,l={},c=new WeakMap,h={},u={},d={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,v=null,b=null,M=null,x=null,T=new ae(0,0,0),I=0,P=!1,D=null,O=null,k=null,G=null,W=null,Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,et=0,q=n.getParameter(n.VERSION);q.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(q)[1]),V=et>=1):q.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(q)[1]),V=et>=2);let nt=null,gt={},Ct=n.getParameter(n.SCISSOR_BOX),se=n.getParameter(n.VIEWPORT),Z=new Xe().fromArray(Ct),St=new Xe().fromArray(se);function Lt(C,$,at,ht){let Mt=new Uint8Array(4),Tt=n.createTexture();n.bindTexture(C,Tt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Kt=0;Kt<at;Kt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,Mt):n.texImage2D($+Kt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Mt);return Tt}let Gt={};Gt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Gt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),Gt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Gt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),wt(n.DEPTH_TEST),a.setFunc(xa),bt(!1),re(Ed),wt(n.CULL_FACE),ut(Fr);function wt(C){h[C]!==!0&&(n.enable(C),h[C]=!0)}function Ht(C){h[C]!==!1&&(n.disable(C),h[C]=!1)}function qe(C,$){return C===n.FRAMEBUFFER?d[n.DRAW_FRAMEBUFFER]===$&&d[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),d[n.DRAW_FRAMEBUFFER]=$,d[n.READ_FRAMEBUFFER]=$,!0):d[C]===$?!1:(n.bindFramebuffer(C,$),d[C]=$,!0)}function qt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),d[C]||null}function fe(C,$){let at=p,ht=!1;if(C){at=f.get($),at===void 0&&(at=[],f.set($,at));let Mt=C.textures;if(at.length!==Mt.length||at[0]!==n.COLOR_ATTACHMENT0){for(let Tt=0,Kt=Mt.length;Tt<Kt;Tt++)at[Tt]=n.COLOR_ATTACHMENT0+Tt;at.length=Mt.length,ht=!0}}else at[0]!==n.BACK&&(at[0]=n.BACK,ht=!0);ht&&n.drawBuffers(at)}function Ce(C){return y!==C?(n.useProgram(C),y=C,!0):!1}let tt={[Or]:n.FUNC_ADD,[Bm]:n.FUNC_SUBTRACT,[zm]:n.FUNC_REVERSE_SUBTRACT};tt[Gm]=n.MIN,tt[Hm]=n.MAX;let pt={[Vm]:n.ZERO,[Wm]:n.ONE,[Xm]:n.SRC_COLOR,[Cd]:n.SRC_ALPHA,[Km]:n.SRC_ALPHA_SATURATE,[Zm]:n.DST_COLOR,[$m]:n.DST_ALPHA,[qm]:n.ONE_MINUS_SRC_COLOR,[Id]:n.ONE_MINUS_SRC_ALPHA,[Jm]:n.ONE_MINUS_DST_COLOR,[Ym]:n.ONE_MINUS_DST_ALPHA,[jm]:n.CONSTANT_COLOR,[Qm]:n.ONE_MINUS_CONSTANT_COLOR,[t0]:n.CONSTANT_ALPHA,[e0]:n.ONE_MINUS_CONSTANT_ALPHA};function ut(C,$,at,ht,Mt,Tt,Kt,ot,he,Ft){if(C===Fr){m===!0&&(Ht(n.BLEND),m=!1);return}if(m===!1&&(wt(n.BLEND),m=!0),C!==Om){if(C!==g||Ft!==P){if((_!==Or||b!==Or)&&(n.blendEquation(n.FUNC_ADD),_=Or,b=Or),Ft)switch(C){case Ua:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fa:n.blendFunc(n.ONE,n.ONE);break;case Rd:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Pd:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:Yt("WebGLState: Invalid blending: ",C);break}else switch(C){case Ua:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Fa:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Rd:Yt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Pd:Yt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Yt("WebGLState: Invalid blending: ",C);break}S=null,v=null,M=null,x=null,T.set(0,0,0),I=0,g=C,P=Ft}return}Mt=Mt||$,Tt=Tt||at,Kt=Kt||ht,($!==_||Mt!==b)&&(n.blendEquationSeparate(tt[$],tt[Mt]),_=$,b=Mt),(at!==S||ht!==v||Tt!==M||Kt!==x)&&(n.blendFuncSeparate(pt[at],pt[ht],pt[Tt],pt[Kt]),S=at,v=ht,M=Tt,x=Kt),(ot.equals(T)===!1||he!==I)&&(n.blendColor(ot.r,ot.g,ot.b,he),T.copy(ot),I=he),g=C,P=!1}function It(C,$){C.side===xn?Ht(n.CULL_FACE):wt(n.CULL_FACE);let at=C.side===In;$&&(at=!at),bt(at),C.blending===Ua&&C.transparent===!1?ut(Fr):ut(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let ht=C.stencilWrite;o.setTest(ht),ht&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),xe(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?wt(n.SAMPLE_ALPHA_TO_COVERAGE):Ht(n.SAMPLE_ALPHA_TO_COVERAGE)}function bt(C){D!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),D=C)}function re(C){C!==km?(wt(n.CULL_FACE),C!==O&&(C===Ed?n.cullFace(n.BACK):C===Um?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ht(n.CULL_FACE),O=C}function Bt(C){C!==k&&(V&&n.lineWidth(C),k=C)}function xe(C,$,at){C?(wt(n.POLYGON_OFFSET_FILL),(G!==$||W!==at)&&(G=$,W=at,a.getReversed()&&($=-$,at=-at),n.polygonOffset($,at))):Ht(n.POLYGON_OFFSET_FILL)}function we(C){C?wt(n.SCISSOR_TEST):Ht(n.SCISSOR_TEST)}function Ne(C){C===void 0&&(C=n.TEXTURE0+Y-1),nt!==C&&(n.activeTexture(C),nt=C)}function U(C,$,at){at===void 0&&(nt===null?at=n.TEXTURE0+Y-1:at=nt);let ht=gt[at];ht===void 0&&(ht={type:void 0,texture:void 0},gt[at]=ht),(ht.type!==C||ht.texture!==$)&&(nt!==at&&(n.activeTexture(at),nt=at),n.bindTexture(C,$||Gt[C]),ht.type=C,ht.texture=$)}function hn(){let C=gt[nt];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function ye(){try{n.compressedTexImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function He(){try{n.compressedTexImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function dt(){try{n.texSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function rn(){try{n.texSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function $t(){try{n.compressedTexSubImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function te(){try{n.compressedTexSubImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function R(){try{n.texStorage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function A(){try{n.texStorage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function B(){try{n.texImage2D(...arguments)}catch(C){Yt("WebGLState:",C)}}function rt(){try{n.texImage3D(...arguments)}catch(C){Yt("WebGLState:",C)}}function j(C){return u[C]!==void 0?u[C]:n.getParameter(C)}function ft(C,$){u[C]!==$&&(n.pixelStorei(C,$),u[C]=$)}function xt(C){Z.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Z.copy(C))}function J(C){St.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),St.copy(C))}function K(C,$){let at=c.get($);at===void 0&&(at=new WeakMap,c.set($,at));let ht=at.get(C);ht===void 0&&(ht=n.getUniformBlockIndex($,C.name),n.uniformBlockBinding($,ht,ht),at.set(C,ht))}function mt(C,$,at){let Mt=c.get($).get(C);l[Mt]!==at&&(n.bindBufferBase(n.UNIFORM_BUFFER,Mt,at),l[Mt]=at)}function Dt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},u={},nt=null,gt={},d={},l={},f=new WeakMap,p=[],y=null,m=!1,g=null,_=null,S=null,v=null,b=null,M=null,x=null,T=new ae(0,0,0),I=0,P=!1,D=null,O=null,k=null,G=null,W=null,Z.set(0,0,n.canvas.width,n.canvas.height),St.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:wt,disable:Ht,bindFramebuffer:qe,getBoundFramebuffer:qt,drawBuffers:fe,useProgram:Ce,setBlending:ut,setMaterial:It,setFlipSided:bt,setCullFace:re,setLineWidth:Bt,setPolygonOffset:xe,setScissorTest:we,activeTexture:Ne,bindTexture:U,unbindTexture:hn,compressedTexImage2D:ye,compressedTexImage3D:He,texImage2D:B,texImage3D:rt,pixelStorei:ft,getParameter:j,updateUBOMapping:K,uniformBlockBinding:mt,texStorage2D:R,texStorage3D:A,texSubImage2D:dt,texSubImage3D:rn,compressedTexSubImage2D:$t,compressedTexSubImage3D:te,scissor:xt,viewport:J,reset:Dt}}function SM(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,h=new WeakMap,u=new Set,d,f=new WeakMap,p=new Set,y=new FinalizationRegistry(R=>p.delete(R)),m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,A){return m?new OffscreenCanvas(R,A):Mo("canvas")}function _(R,A,B){let rt=1,j=te(R);if((j.width>B||j.height>B)&&(rt=B/Math.max(j.width,j.height)),rt<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let ft=Math.floor(rt*j.width),xt=Math.floor(rt*j.height);d===void 0&&(d=g(ft,xt));let J=A?g(ft,xt):d;return J.width=ft,J.height=xt,J.getContext("2d").drawImage(R,0,0,ft,xt),Jt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+ft+"x"+xt+")."),J}else return"data"in R&&Jt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function S(R){return R.type===ui&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:R.generateMipmaps}function v(R){n.generateMipmap(R)}function b(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function M(R,A,B,rt,j,ft=!1){if(R!==null){if(n[R]!==void 0)return n[R];Jt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let xt;rt&&(xt=t.get("EXT_texture_norm16"),xt||Jt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=A;if(A===n.RED&&(B===n.FLOAT&&(J=n.R32F),B===n.HALF_FLOAT&&(J=n.R16F),B===n.UNSIGNED_BYTE&&(J=n.R8),B===n.UNSIGNED_SHORT&&xt&&(J=xt.R16_EXT),B===n.SHORT&&xt&&(J=xt.R16_SNORM_EXT)),A===n.RED_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.R8UI),B===n.UNSIGNED_SHORT&&(J=n.R16UI),B===n.UNSIGNED_INT&&(J=n.R32UI),B===n.BYTE&&(J=n.R8I),B===n.SHORT&&(J=n.R16I),B===n.INT&&(J=n.R32I)),A===n.RG&&(B===n.FLOAT&&(J=n.RG32F),B===n.HALF_FLOAT&&(J=n.RG16F),B===n.UNSIGNED_BYTE&&(J=n.RG8),B===n.UNSIGNED_SHORT&&xt&&(J=xt.RG16_EXT),B===n.SHORT&&xt&&(J=xt.RG16_SNORM_EXT)),A===n.RG_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RG8UI),B===n.UNSIGNED_SHORT&&(J=n.RG16UI),B===n.UNSIGNED_INT&&(J=n.RG32UI),B===n.BYTE&&(J=n.RG8I),B===n.SHORT&&(J=n.RG16I),B===n.INT&&(J=n.RG32I)),A===n.RGB_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGB8UI),B===n.UNSIGNED_SHORT&&(J=n.RGB16UI),B===n.UNSIGNED_INT&&(J=n.RGB32UI),B===n.BYTE&&(J=n.RGB8I),B===n.SHORT&&(J=n.RGB16I),B===n.INT&&(J=n.RGB32I)),A===n.RGBA_INTEGER&&(B===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),B===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),B===n.UNSIGNED_INT&&(J=n.RGBA32UI),B===n.BYTE&&(J=n.RGBA8I),B===n.SHORT&&(J=n.RGBA16I),B===n.INT&&(J=n.RGBA32I)),A===n.RGB&&(B===n.UNSIGNED_SHORT&&xt&&(J=xt.RGB16_EXT),B===n.SHORT&&xt&&(J=xt.RGB16_SNORM_EXT),B===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),B===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),A===n.RGBA){let K=ft?bo:Ae.getTransfer(j);B===n.FLOAT&&(J=n.RGBA32F),B===n.HALF_FLOAT&&(J=n.RGBA16F),B===n.UNSIGNED_BYTE&&(J=K===Oe?n.SRGB8_ALPHA8:n.RGBA8),B===n.UNSIGNED_SHORT&&xt&&(J=xt.RGBA16_EXT),B===n.SHORT&&xt&&(J=xt.RGBA16_SNORM_EXT),B===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),B===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function x(R,A){let B;return R?A===null||A===Li||A===zr?B=n.DEPTH24_STENCIL8:A===ui?B=n.DEPTH32F_STENCIL8:A===Ba&&(B=n.DEPTH24_STENCIL8,Jt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):A===null||A===Li||A===zr?B=n.DEPTH_COMPONENT24:A===ui?B=n.DEPTH_COMPONENT32F:A===Ba&&(B=n.DEPTH_COMPONENT16),B}function T(R,A){return S(R)===!0||R.isFramebufferTexture&&R.minFilter!==nn&&R.minFilter!==$n?Math.log2(Math.max(A.width,A.height))+1:R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?A.mipmaps.length:1}function I(R){let A=new WeakRef(R);i.get(R).__ref=A,p.add(A),y.register(R,A,A)}function P(R){let A=i.get(R).__ref;A!==void 0&&(p.delete(A),y.unregister(A))}function D(R){k(R.target)}function O(R){G(R.target)}function k(R){R.removeEventListener("dispose",D),P(R),Y(R),R.isVideoTexture&&h.delete(R),R.isHTMLTexture&&u.delete(R)}function G(R){R.removeEventListener("dispose",O),P(R),et(R)}function W(){for(let R of p){let A=R.deref();A!==void 0&&(A.isRenderTarget===!0?G(A):k(A))}p.clear(),u.clear()}function Y(R){let A=i.get(R);if(A.__webglInit===void 0)return;let B=R.source,rt=f.get(B);if(rt){let j=rt[A.__cacheKey];j.usedTimes--,j.usedTimes===0&&V(R),Object.keys(rt).length===0&&f.delete(B)}i.remove(R)}function V(R){let A=i.get(R);n.deleteTexture(A.__webglTexture);let B=R.source,rt=f.get(B);delete rt[A.__cacheKey],a.memory.textures--}function et(R){let A=i.get(R);A.__depthDisposeCallback&&A.__depthDisposeCallback();let B=R.depthTexture;if(B&&B.renderTarget===R&&k(B),R.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(A.__webglFramebuffer[j]))for(let ft=0;ft<A.__webglFramebuffer[j].length;ft++)n.deleteFramebuffer(A.__webglFramebuffer[j][ft]);else n.deleteFramebuffer(A.__webglFramebuffer[j]);A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer[j])}else{if(Array.isArray(A.__webglFramebuffer))for(let j=0;j<A.__webglFramebuffer.length;j++)n.deleteFramebuffer(A.__webglFramebuffer[j]);else n.deleteFramebuffer(A.__webglFramebuffer);if(A.__webglDepthbuffer&&n.deleteRenderbuffer(A.__webglDepthbuffer),A.__webglMultisampledFramebuffer&&n.deleteFramebuffer(A.__webglMultisampledFramebuffer),A.__webglColorRenderbuffer)for(let j=0;j<A.__webglColorRenderbuffer.length;j++)A.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(A.__webglColorRenderbuffer[j]);A.__webglDepthRenderbuffer&&n.deleteRenderbuffer(A.__webglDepthRenderbuffer)}let rt=R.textures;for(let j=0,ft=rt.length;j<ft;j++){let xt=i.get(rt[j]);xt.__webglTexture&&(n.deleteTexture(xt.__webglTexture),a.memory.textures--),i.remove(rt[j])}i.remove(R)}let q=0;function nt(){q=0}function gt(){return q}function Ct(R){q=R}function se(){let R=q;return R>=s.maxTextures&&Jt("WebGLTextures: Trying to use "+(R+1)+" texture units while this GPU supports only "+s.maxTextures),q+=1,R}function Z(R){let A=[];return A.push(R.wrapS),A.push(R.wrapT),A.push(R.wrapR||0),A.push(R.magFilter),A.push(R.minFilter),A.push(R.anisotropy),A.push(R.internalFormat),A.push(R.format),A.push(R.type),A.push(R.generateMipmaps),A.push(R.mipmapsAutoUpdate),A.push(R.premultiplyAlpha),A.push(R.flipY),A.push(R.unpackAlignment),A.push(R.colorSpace),A.join()}function St(R,A){let B=i.get(R);if(R.isVideoTexture&&rn(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&B.__version!==R.version){let rt=R.image;if(rt===null)Jt("WebGLRenderer: Texture marked for update but no image data found.");else if(rt.complete===!1)Jt("WebGLRenderer: Texture marked for update but image is incomplete");else{ut(B,R,A);return}}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,B.__webglTexture,n.TEXTURE0+A)}function Lt(R,A){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ut(B,R,A);return}else R.isExternalTexture&&(B.__webglTexture=R.sourceTexture?R.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,B.__webglTexture,n.TEXTURE0+A)}function Gt(R,A){let B=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&B.__version!==R.version){ut(B,R,A);return}e.bindTexture(n.TEXTURE_3D,B.__webglTexture,n.TEXTURE0+A)}function wt(R,A){let B=i.get(R);if(R.version>0&&B.__version!==R.version){It(B,R,A);return}e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture,n.TEXTURE0+A)}let Ht={[ya]:n.REPEAT,[Xi]:n.CLAMP_TO_EDGE,[Lc]:n.MIRRORED_REPEAT},qe={[nn]:n.NEAREST,[rh]:n.NEAREST_MIPMAP_NEAREST,[Bd]:n.NEAREST_MIPMAP_LINEAR,[$n]:n.LINEAR,[s0]:n.LINEAR_MIPMAP_NEAREST,[Br]:n.LINEAR_MIPMAP_LINEAR},qt={[l0]:n.NEVER,[Yd]:n.ALWAYS,[c0]:n.LESS,[qd]:n.LEQUAL,[h0]:n.EQUAL,[$d]:n.GEQUAL,[u0]:n.GREATER,[d0]:n.NOTEQUAL};function fe(R,A){let B=A.magFilter,rt=A.minFilter;if(A.type===ui&&A.format!==qi&&A.format!==Ki&&t.has("OES_texture_float_linear")===!1&&((B!==nn||rt!==nn&&rt!==rh)&&mi("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),B=nn,rt=rt!==nn&&rt!==$n&&A.mipmaps.length>0?rh:nn),n.texParameteri(R,n.TEXTURE_WRAP_S,Ht[A.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Ht[A.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Ht[A.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,qe[B]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,qe[rt]),A.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,qt[A.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(A.magFilter===nn||A.minFilter!==Bd&&A.minFilter!==Br||A.type===ui&&t.has("OES_texture_float_linear")===!1)return;if(A.anisotropy>1||i.get(A).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");n.texParameterf(R,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(A.anisotropy,s.getMaxAnisotropy())),i.get(A).__currentAnisotropy=A.anisotropy}}}function Ce(R,A){let B=!1;R.__webglInit===void 0&&(R.__webglInit=!0,A.addEventListener("dispose",D),I(A));let rt=A.source,j=f.get(rt);j===void 0&&(j={},f.set(rt,j));let ft=Z(A);if(ft!==R.__cacheKey){j[ft]===void 0&&(j[ft]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[ft].usedTimes++;let xt=j[R.__cacheKey];xt!==void 0&&(j[R.__cacheKey].usedTimes--,xt.usedTimes===0&&V(A)),R.__cacheKey=ft,R.__webglTexture=j[ft].texture}return B}function tt(R,A,B){return Math.floor(Math.floor(R/B)/A)}function pt(R,A,B,rt){let ft=R.updateRanges;if(ft.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,A.width,A.height,B,rt,A.data);else{ft.sort((Dt,C)=>Dt.start-C.start);let xt=0;for(let Dt=1;Dt<ft.length;Dt++){let C=ft[xt],$=ft[Dt],at=C.start+C.count,ht=tt($.start,A.width,4),Mt=tt(C.start,A.width,4);$.start<=at+1&&ht===Mt&&tt($.start+$.count-1,A.width,4)===ht?C.count=Math.max(C.count,$.start+$.count-C.start):(++xt,ft[xt]=$)}ft.length=xt+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),K=e.getParameter(n.UNPACK_SKIP_PIXELS),mt=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,A.width);for(let Dt=0,C=ft.length;Dt<C;Dt++){let $=ft[Dt],at=Math.floor($.start/4),ht=Math.ceil($.count/4),Mt=at%A.width,Tt=Math.floor(at/A.width),Kt=ht,ot=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,Mt),e.pixelStorei(n.UNPACK_SKIP_ROWS,Tt),e.texSubImage2D(n.TEXTURE_2D,0,Mt,Tt,Kt,ot,B,rt,A.data)}R.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,K),e.pixelStorei(n.UNPACK_SKIP_ROWS,mt)}}function ut(R,A,B){let rt=n.TEXTURE_2D;(A.isDataArrayTexture||A.isCompressedArrayTexture)&&(rt=n.TEXTURE_2D_ARRAY),A.isData3DTexture&&(rt=n.TEXTURE_3D);let j=Ce(R,A),ft=A.source;e.bindTexture(rt,R.__webglTexture,n.TEXTURE0+B);let xt=i.get(ft);if(ft.version!==xt.__version||j===!0){if(e.activeTexture(n.TEXTURE0+B),(typeof ImageBitmap<"u"&&A.image instanceof ImageBitmap)===!1){let ot=Ae.getPrimaries(Ae.workingColorSpace),he=A.colorSpace===Ss?null:Ae.getPrimaries(A.colorSpace),Ft=A.colorSpace===Ss||ot===he?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ft)}e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment);let K=_(A.image,!1,s.maxTextureSize);K=$t(A,K);let mt=r.convert(A.format,A.colorSpace),Dt=r.convert(A.type),C=M(A.internalFormat,mt,Dt,A.normalized,A.colorSpace,A.isVideoTexture);fe(rt,A);let $,at=A.mipmaps,ht=A.isVideoTexture!==!0,Mt=xt.__version===void 0||j===!0,Tt=ft.dataReady,Kt=T(A,K);if(A.isDepthTexture)C=x(A.format===Ki,A.type),Mt&&(ht?e.texStorage2D(n.TEXTURE_2D,1,C,K.width,K.height):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,mt,Dt,null));else if(A.isDataTexture)if(at.length>0){ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,Kt,C,at[0].width,at[0].height);for(let ot=0,he=at.length;ot<he;ot++)$=at[ot],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,Dt,$.data):e.texImage2D(n.TEXTURE_2D,ot,C,$.width,$.height,0,mt,Dt,$.data);A.generateMipmaps=!1}else ht?(Mt&&e.texStorage2D(n.TEXTURE_2D,Kt,C,K.width,K.height),Tt&&pt(A,K,mt,Dt)):e.texImage2D(n.TEXTURE_2D,0,C,K.width,K.height,0,mt,Dt,K.data);else if(A.isCompressedTexture)if(A.isCompressedArrayTexture){ht&&Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,C,at[0].width,at[0].height,K.depth);for(let ot=0,he=at.length;ot<he;ot++)if($=at[ot],A.format!==Ni)if(mt!==null)if(ht){if(Tt)if(A.layerUpdates.size>0){let Ft=af($.width,$.height,A.format,A.type);for(let At of A.layerUpdates){let ue=$.data.subarray(At*Ft/$.data.BYTES_PER_ELEMENT,(At+1)*Ft/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,At,$.width,$.height,1,mt,ue)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,K.depth,mt,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ot,C,$.width,$.height,K.depth,0,$.data,0,0);else Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else ht?Tt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,ot,0,0,0,$.width,$.height,K.depth,mt,Dt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,ot,C,$.width,$.height,K.depth,0,mt,Dt,$.data);A.layerUpdates.size>0&&A.clearLayerUpdates()}else{ht&&Mt&&e.texStorage2D(n.TEXTURE_2D,Kt,C,at[0].width,at[0].height);for(let ot=0,he=at.length;ot<he;ot++)$=at[ot],A.format!==Ni?mt!==null?ht?Tt&&e.compressedTexSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,$.data):e.compressedTexImage2D(n.TEXTURE_2D,ot,C,$.width,$.height,0,$.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,$.width,$.height,mt,Dt,$.data):e.texImage2D(n.TEXTURE_2D,ot,C,$.width,$.height,0,mt,Dt,$.data)}else if(A.isDataArrayTexture)if(ht){if(Mt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,Kt,C,K.width,K.height,K.depth),Tt)if(A.layerUpdates.size>0){let ot=af(K.width,K.height,A.format,A.type);for(let he of A.layerUpdates){let Ft=K.data.subarray(he*ot/K.data.BYTES_PER_ELEMENT,(he+1)*ot/K.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,he,K.width,K.height,1,mt,Dt,Ft)}A.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,K.width,K.height,K.depth,mt,Dt,K.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,K.width,K.height,K.depth,0,mt,Dt,K.data);else if(A.isData3DTexture)ht?(Mt&&e.texStorage3D(n.TEXTURE_3D,Kt,C,K.width,K.height,K.depth),Tt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,K.width,K.height,K.depth,mt,Dt,K.data)):e.texImage3D(n.TEXTURE_3D,0,C,K.width,K.height,K.depth,0,mt,Dt,K.data);else if(A.isFramebufferTexture){if(Mt)if(ht)e.texStorage2D(n.TEXTURE_2D,Kt,C,K.width,K.height);else{let ot=K.width,he=K.height;for(let Ft=0;Ft<Kt;Ft++)e.texImage2D(n.TEXTURE_2D,Ft,C,ot,he,0,mt,Dt,null),ot>>=1,he>>=1}}else if(A.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let ot=n.canvas;if(ot.getAttribute("content")!=="drawable"&&ot.setAttribute("content","drawable"),K.hasAttribute("drawable")||K.setAttribute("drawable",""),K.parentNode!==ot){ot.appendChild(K),u.add(A),ot.onpaint=ue=>{let un=ue.changedElements;for(let _i of u)un.includes(_i.image)&&(_i.needsUpdate=!0)},ot.requestPaint();return}let he;try{he=ot.getElementImageDefaultSize(K)}catch(ue){if(ue.name!=="InvalidStateError")throw ue;ot.requestPaint();return}let Ft=Math.ceil(he.width),At=Math.ceil(he.height);if(Ft===0||At===0)return;(Mt||R.__width!==Ft||R.__height!==At)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,Ft,At,0,n.RGBA,n.UNSIGNED_BYTE,null),R.__width=Ft,R.__height=At),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,K,{width:Ft,height:At}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(at.length>0){if(ht&&Mt){let ot=te(at[0]);e.texStorage2D(n.TEXTURE_2D,Kt,C,ot.width,ot.height)}for(let ot=0,he=at.length;ot<he;ot++)$=at[ot],ht?Tt&&e.texSubImage2D(n.TEXTURE_2D,ot,0,0,mt,Dt,$):e.texImage2D(n.TEXTURE_2D,ot,C,mt,Dt,$);A.generateMipmaps=!1}else if(ht){if(Mt){let ot=te(K);e.texStorage2D(n.TEXTURE_2D,Kt,C,ot.width,ot.height)}Tt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt,Dt,K)}else e.texImage2D(n.TEXTURE_2D,0,C,mt,Dt,K);S(A)&&A.mipmapsAutoUpdate===!0&&v(rt),xt.__version=ft.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function It(R,A,B){if(A.image.length!==6)return;let rt=Ce(R,A),j=A.source;e.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+B);let ft=i.get(j);if(j.version!==ft.__version||rt===!0){e.activeTexture(n.TEXTURE0+B);let xt=Ae.getPrimaries(Ae.workingColorSpace),J=A.colorSpace===Ss?null:Ae.getPrimaries(A.colorSpace),K=A.colorSpace===Ss||xt===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,A.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,A.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,A.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let mt=A.isCompressedTexture||A.image[0].isCompressedTexture,Dt=A.image[0]&&A.image[0].isDataTexture,C=[];for(let At=0;At<6;At++)!mt&&!Dt?C[At]=_(A.image[At],!0,s.maxCubemapSize):C[At]=Dt?A.image[At].image:A.image[At],C[At]=$t(A,C[At]);let $=C[0],at=r.convert(A.format,A.colorSpace),ht=r.convert(A.type),Mt=M(A.internalFormat,at,ht,A.normalized,A.colorSpace),Tt=A.isVideoTexture!==!0,Kt=ft.__version===void 0||rt===!0,ot=j.dataReady,he=T(A,$);fe(n.TEXTURE_CUBE_MAP,A);let Ft;if(A.isDepthTexture){if(Mt=x(A.format===Ki,A.type),Kt)if(Tt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,Mt,$.width,$.height);else for(let At=0;At<6;At++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,$.width,$.height,0,at,ht,null)}else if(mt){Tt&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Mt,$.width,$.height);for(let At=0;At<6;At++){Ft=C[At].mipmaps;for(let ue=0;ue<Ft.length;ue++){let un=Ft[ue];A.format!==Ni?at!==null?Tt?ot&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue,0,0,un.width,un.height,at,un.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue,Mt,un.width,un.height,0,un.data):Jt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue,0,0,un.width,un.height,at,ht,un.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue,Mt,un.width,un.height,0,at,ht,un.data)}}}else{if(Ft=A.mipmaps,Tt&&Kt){Ft.length>0&&he++;let At=te(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,he,Mt,At.width,At.height)}for(let At=0;At<6;At++)if(Dt){Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,C[At].width,C[At].height,at,ht,C[At].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,C[At].width,C[At].height,0,at,ht,C[At].data);for(let ue=0;ue<Ft.length;ue++){let _i=Ft[ue].image[At].image;Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue+1,0,0,_i.width,_i.height,at,ht,_i.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue+1,Mt,_i.width,_i.height,0,at,ht,_i.data)}}else{Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,0,0,at,ht,C[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,0,Mt,at,ht,C[At]);for(let ue=0;ue<Ft.length;ue++){let un=Ft[ue];Tt?ot&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue+1,0,0,at,ht,un.image[At]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+At,ue+1,Mt,at,ht,un.image[At])}}}S(A)&&A.mipmapsAutoUpdate===!0&&v(n.TEXTURE_CUBE_MAP),ft.__version=j.version,A.onUpdate&&A.onUpdate(A)}R.__version=A.version}function bt(R,A,B,rt,j,ft){let xt=r.convert(B.format,B.colorSpace),J=r.convert(B.type),K=M(B.internalFormat,xt,J,B.normalized,B.colorSpace),mt=i.get(A),Dt=i.get(B);if(Dt.__renderTarget=A,!mt.__hasExternalTextures){let C=Math.max(1,A.width>>ft),$=Math.max(1,A.height>>ft);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?e.texImage3D(j,ft,K,C,$,A.depth,0,xt,J,null):e.texImage2D(j,ft,K,C,$,0,xt,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,R),dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,rt,j,Dt.__webglTexture,0,He(A)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,rt,j,Dt.__webglTexture,ft),e.bindFramebuffer(n.FRAMEBUFFER,null)}function re(R,A,B){if(n.bindRenderbuffer(n.RENDERBUFFER,R),A.depthBuffer){let rt=A.depthTexture,j=rt&&rt.isDepthTexture?rt.type:null,ft=x(A.stencilBuffer,j),xt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(A),ft,A.width,A.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(A),ft,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,ft,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,xt,n.RENDERBUFFER,R)}else{let rt=A.textures;for(let j=0;j<rt.length;j++){let ft=rt[j],xt=r.convert(ft.format,ft.colorSpace),J=r.convert(ft.type),K=M(ft.internalFormat,xt,J,ft.normalized,ft.colorSpace);dt(A)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,He(A),K,A.width,A.height):B?n.renderbufferStorageMultisample(n.RENDERBUFFER,He(A),K,A.width,A.height):n.renderbufferStorage(n.RENDERBUFFER,K,A.width,A.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Bt(R,A,B){let rt=A.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,R),!(A.depthTexture&&A.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=i.get(A.depthTexture);j.__renderTarget=A;let ft=rt?A.depthTexture.image[0]:A.depthTexture.image;(!j.__webglTexture||ft.width!==A.width||ft.height!==A.height)&&(ft.width=A.width,ft.height=A.height,A.depthTexture.needsUpdate=!0),rt?wt(A.depthTexture,0):St(A.depthTexture,0);let xt=j.__webglTexture,J=He(A),K=rt?n.TEXTURE_CUBE_MAP_POSITIVE_X+B:n.TEXTURE_2D,mt=A.depthTexture.format===Ki?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(A.depthTexture.format===qi)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,K,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,K,xt,0);else if(A.depthTexture.format===Ki)dt(A)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,mt,K,xt,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,mt,K,xt,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function xe(R){let A=i.get(R),B=R.isWebGLCubeRenderTarget===!0;if(A.__boundDepthTexture!==R.depthTexture){let rt=R.depthTexture;if(A.__depthDisposeCallback&&A.__depthDisposeCallback(),rt){let j=()=>{delete A.__boundDepthTexture,delete A.__depthDisposeCallback,rt.removeEventListener("dispose",j)};rt.addEventListener("dispose",j),A.__depthDisposeCallback=j}A.__boundDepthTexture=rt}if(R.depthTexture&&!A.__autoAllocateDepthBuffer)if(B)for(let rt=0;rt<6;rt++)Bt(A.__webglFramebuffer[rt],R,rt);else R.texture.mipmaps.length>0?Bt(A.__webglFramebuffer[0],R,0):Bt(A.__webglFramebuffer,R,0);else if(B){A.__webglDepthbuffer=[];for(let rt=0;rt<6;rt++)if(e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[rt]),A.__webglDepthbuffer[rt]===void 0)A.__webglDepthbuffer[rt]=n.createRenderbuffer(),re(A.__webglDepthbuffer[rt],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer[rt];n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ft)}}else if(R.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,A.__webglFramebuffer),A.__webglDepthbuffer===void 0)A.__webglDepthbuffer=n.createRenderbuffer(),re(A.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ft=A.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ft),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,ft)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function we(R,A,B){let rt=i.get(R);A!==void 0&&bt(rt.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),B!==void 0&&xe(R)}function Ne(R){let A=R.texture,B=i.get(R),rt=i.get(A);R.addEventListener("dispose",O),I(R);let j=R.textures,ft=R.isWebGLCubeRenderTarget===!0,xt=j.length>1;if(xt||(rt.__webglTexture===void 0&&(rt.__webglTexture=n.createTexture()),rt.__version=A.version,a.memory.textures++),ft){B.__webglFramebuffer=[];for(let J=0;J<6;J++)if(A.mipmaps.length>0){B.__webglFramebuffer[J]=[];for(let K=0;K<A.mipmaps.length;K++)B.__webglFramebuffer[J][K]=n.createFramebuffer()}else B.__webglFramebuffer[J]=n.createFramebuffer()}else{if(A.mipmaps.length>0){B.__webglFramebuffer=[];for(let J=0;J<A.mipmaps.length;J++)B.__webglFramebuffer[J]=n.createFramebuffer()}else B.__webglFramebuffer=n.createFramebuffer();if(xt)for(let J=0,K=j.length;J<K;J++){let mt=i.get(j[J]);mt.__webglTexture===void 0&&(mt.__webglTexture=n.createTexture(),a.memory.textures++)}if(R.samples>0&&dt(R)===!1){B.__webglMultisampledFramebuffer=n.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let K=j[J];B.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,B.__webglColorRenderbuffer[J]);let mt=r.convert(K.format,K.colorSpace),Dt=r.convert(K.type),C=M(K.internalFormat,mt,Dt,K.normalized,K.colorSpace,R.isXRRenderTarget===!0),$=He(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,C,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,B.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(B.__webglDepthRenderbuffer=n.createRenderbuffer(),re(B.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ft){e.bindTexture(n.TEXTURE_CUBE_MAP,rt.__webglTexture),fe(n.TEXTURE_CUBE_MAP,A);for(let J=0;J<6;J++)if(A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)bt(B.__webglFramebuffer[J][K],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,K);else bt(B.__webglFramebuffer[J],R,A,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);S(A)?v(n.TEXTURE_CUBE_MAP):A.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}else if(xt){for(let J=0,K=j.length;J<K;J++){let mt=j[J],Dt=i.get(mt),C=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(C=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,Dt.__webglTexture),fe(C,mt),bt(B.__webglFramebuffer,R,mt,n.COLOR_ATTACHMENT0+J,C,0),S(mt)&&v(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(J=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,rt.__webglTexture),fe(J,A),A.mipmaps.length>0)for(let K=0;K<A.mipmaps.length;K++)bt(B.__webglFramebuffer[K],R,A,n.COLOR_ATTACHMENT0,J,K);else bt(B.__webglFramebuffer,R,A,n.COLOR_ATTACHMENT0,J,0);S(A)?v(J):A.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,A.mipmaps.length-1),e.unbindTexture()}R.depthBuffer&&xe(R)}function U(R){let A=R.textures;for(let B=0,rt=A.length;B<rt;B++){let j=A[B];if(S(j)&&j.mipmapsAutoUpdate===!0){let ft=b(R),xt=i.get(j).__webglTexture;e.bindTexture(ft,xt),v(ft),e.unbindTexture()}}}let hn=[];function ye(R){if(R.samples>0){if(dt(R)===!1){let A=R.textures,B=R.width,rt=R.height,j=n.COLOR_BUFFER_BIT,ft=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,xt=i.get(R),J=A.length>1;if(J)for(let mt=0;mt<A.length;mt++)e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),R.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let mt=0;mt<A.length;mt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Dt=i.get(A[mt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Dt,0)}n.blitFramebuffer(0,0,B,rt,0,0,B,rt,j,n.NEAREST),l===!0&&(hn.length=0,hn.push(n.COLOR_ATTACHMENT0+mt),R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&hn.push(ft),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,hn))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let mt=0;mt<A.length;mt++){e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.RENDERBUFFER,xt.__webglColorRenderbuffer[mt]);let Dt=i.get(A[mt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,xt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+mt,n.TEXTURE_2D,Dt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.storeMultisampledDepthBuffer===!1&&l){let A=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[A])}}}function He(R){return Math.min(s.maxSamples,R.samples)}function dt(R){let A=i.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&A.__useRenderToTexture!==!1}function rn(R){let A=a.render.frame;h.get(R)!==A&&(h.set(R,A),R.update())}function $t(R,A){let B=R.colorSpace,rt=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||B!==vo&&B!==Ss&&(Ae.getTransfer(B)===Oe?(rt!==Ni||j!==Qn)&&Jt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Yt("WebGLTextures: Unsupported texture color space:",B)),A}function te(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=se,this.resetTextureUnits=nt,this.getTextureUnits=gt,this.setTextureUnits=Ct,this.setTexture2D=St,this.setTexture2DArray=Lt,this.setTexture3D=Gt,this.setTextureCube=wt,this.rebindTextures=we,this.setupRenderTarget=Ne,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=xe,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=dt,this.dispose=W}function wM(n,t){function e(i,s=Ss){let r,a=Ae.getTransfer(s);if(i===Qn)return n.UNSIGNED_BYTE;if(i===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(i===lh)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hd)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Vd)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===zd)return n.BYTE;if(i===Gd)return n.SHORT;if(i===Ba)return n.UNSIGNED_SHORT;if(i===ah)return n.INT;if(i===Li)return n.UNSIGNED_INT;if(i===ui)return n.FLOAT;if(i===Di)return n.HALF_FLOAT;if(i===Wd)return n.ALPHA;if(i===Xd)return n.RGB;if(i===Ni)return n.RGBA;if(i===qi)return n.DEPTH_COMPONENT;if(i===Ki)return n.DEPTH_STENCIL;if(i===ch)return n.RED;if(i===hh)return n.RED_INTEGER;if(i===er)return n.RG;if(i===uh)return n.RG_INTEGER;if(i===dh)return n.RGBA_INTEGER;if(i===el||i===nl||i===il||i===sl)if(a===Oe)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===el)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===el)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===nl)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===il)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===sl)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===fh||i===ph||i===mh||i===gh)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===fh)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ph)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===mh)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===gh)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===xh||i===yh||i===_h||i===vh||i===bh||i===rl||i===Mh)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===xh||i===yh)return a===Oe?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===_h)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===vh)return r.COMPRESSED_R11_EAC;if(i===bh)return r.COMPRESSED_SIGNED_R11_EAC;if(i===rl)return r.COMPRESSED_RG11_EAC;if(i===Mh)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Sh||i===wh||i===Th||i===Ah||i===Eh||i===Rh||i===Ph||i===Ch||i===Ih||i===Lh||i===Dh||i===Nh||i===kh||i===Uh)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Sh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===wh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Th)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ah)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Eh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Rh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ph)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ch)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ih)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Lh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Dh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Nh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===kh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Uh)return a===Oe?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Fh||i===Oh||i===Bh)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Fh)return a===Oe?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Oh)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Bh)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===zh||i===Gh||i===al||i===Hh)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===zh)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Gh)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===al)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Hh)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===zr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var TM=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,AM=`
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

}`,bf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Io(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ci({vertexShader:TM,fragmentShader:AM,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new le(new Zi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Mf=class extends Pi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,p=null,y=typeof XRWebGLBinding<"u",m=new bf,g={},_=e.getContextAttributes(),S=null,v=null,b=[],M=[],x=new it,T=null,I=null,P=new Pn;P.viewport=new Xe;let D=new Pn;D.viewport=new Xe;let O=[P,D],k=new nh,G=null,W=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let St=b[Z];return St===void 0&&(St=new wa,b[Z]=St),St.getTargetRaySpace()},this.getControllerGrip=function(Z){let St=b[Z];return St===void 0&&(St=new wa,b[Z]=St),St.getGripSpace()},this.getHand=function(Z){let St=b[Z];return St===void 0&&(St=new wa,b[Z]=St),St.getHandSpace()};function Y(Z){let St=M.indexOf(Z.inputSource);if(St===-1)return;let Lt=b[St];Lt!==void 0&&(Lt.update(Z.inputSource,Z.frame,c||a),Lt.dispatchEvent({type:Z.type,data:Z.inputSource}))}function V(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",V),s.removeEventListener("inputsourceschange",et);for(let Z=0;Z<b.length;Z++){let St=M[Z];St!==null&&(M[Z]=null,b[Z].disconnect(St))}G=null,W=null,m.reset();for(let Z in g)delete g[Z];if(t.setRenderTarget(S),f=null,d=null,u=null,s=null,v=null,se.stop(),i.isPresenting=!1,t.setPixelRatio(T),t.setSize(x.width,x.height,!1),I!==null){let Z=I.camera;Z.fov=I.fov,Z.zoom=I.zoom,Z.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&Jt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&Jt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u===null&&y&&(u=new XRWebGLBinding(s,e)),u},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(S=t.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",V),s.addEventListener("inputsourceschange",et),_.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(x),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let Lt=null,Gt=null,wt=null;_.depth&&(wt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Lt=_.stencil?Ki:qi,Gt=_.stencil?zr:Li);let Ht={colorFormat:e.RGBA8,depthFormat:wt,scaleFactor:r};u=this.getBinding(),d=u.createProjectionLayer(Ht),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new oi(d.textureWidth,d.textureHeight,{format:Ni,type:Qn,depthTexture:new vs(d.textureWidth,d.textureHeight,Gt,void 0,void 0,void 0,void 0,void 0,void 0,Lt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let Lt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,Lt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),v=new oi(f.framebufferWidth,f.framebufferHeight,{format:Ni,type:Qn,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),se.setContext(s),se.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function et(Z){for(let St=0;St<Z.removed.length;St++){let Lt=Z.removed[St],Gt=M.indexOf(Lt);Gt>=0&&(M[Gt]=null,b[Gt].disconnect(Lt))}for(let St=0;St<Z.added.length;St++){let Lt=Z.added[St],Gt=M.indexOf(Lt);if(Gt===-1){for(let Ht=0;Ht<b.length;Ht++)if(Ht>=M.length){M.push(Lt),Gt=Ht;break}else if(M[Ht]===null){M[Ht]=Lt,Gt=Ht;break}if(Gt===-1)break}let wt=b[Gt];wt&&wt.connect(Lt)}}function q(Z,St){St===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(St.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let St=Z.near,Lt=Z.far;m.texture!==null&&(m.depthNear>0&&(St=m.depthNear),m.depthFar>0&&(Lt=m.depthFar)),k.near=D.near=P.near=St,k.far=D.far=P.far=Lt,(G!==k.near||W!==k.far)&&(s.updateRenderState({depthNear:k.near,depthFar:k.far}),G=k.near,W=k.far),k.layers.mask=Z.layers.mask|6,P.layers.mask=k.layers.mask&-5,D.layers.mask=k.layers.mask&-3;let Gt=Z.parent,wt=k.cameras;q(k,Gt);for(let Ht=0;Ht<wt.length;Ht++)q(wt[Ht],Gt);k.projectionMatrix.copy(P.projectionMatrix),k.projectionMatrixInverse.copy(P.projectionMatrixInverse),I===null&&Z.isPerspectiveCamera&&(I={camera:Z,fov:Z.fov,zoom:Z.zoom}),nt(Z,k,Gt)};function nt(Z,St,Lt){Lt===null?Z.matrix.copy(St.matrixWorld):(Z.matrix.copy(Lt.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(St.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(St.projectionMatrix),Z.projectionMatrixInverse.copy(St.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=ba*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return k},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(k)},this.getCameraTexture=function(Z){return g[Z]};let gt=null;function Ct(Z,St){if(h=St.getViewerPose(c||a),p=St,h!==null){let Lt=h.views;f!==null&&(t.setRenderTargetFramebuffer(v,f.framebuffer),t.setRenderTarget(v));let Gt=!1;Lt.length!==k.cameras.length&&(k.cameras.length=0,Gt=!0);for(let qt=0;qt<Lt.length;qt++){let fe=Lt[qt],Ce=null;if(f!==null)Ce=f.getViewport(fe);else{let pt=u.getViewSubImage(d,fe);Ce=pt.viewport,qt===0&&(t.setRenderTargetTextures(v,pt.colorTexture,pt.depthStencilTexture),t.setRenderTarget(v))}let tt=O[qt];tt===void 0&&(tt=new Pn,tt.layers.enable(qt),tt.viewport=new Xe,O[qt]=tt),tt.matrix.fromArray(fe.transform.matrix),tt.matrix.decompose(tt.position,tt.quaternion,tt.scale),tt.projectionMatrix.fromArray(fe.projectionMatrix),tt.projectionMatrixInverse.copy(tt.projectionMatrix).invert(),tt.viewport.set(Ce.x,Ce.y,Ce.width,Ce.height),qt===0&&(k.matrix.copy(tt.matrix),k.matrix.decompose(k.position,k.quaternion,k.scale)),Gt===!0&&k.cameras.push(tt)}let wt=s.enabledFeatures;if(wt&&wt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&y){u=i.getBinding();let qt=u.getDepthInformation(Lt[0]);qt&&qt.isValid&&qt.texture&&m.init(qt,s.renderState)}if(wt&&wt.includes("camera-access")&&y){t.state.unbindTexture(),u=i.getBinding();for(let qt=0;qt<Lt.length;qt++){let fe=Lt[qt].camera;if(fe){let Ce=g[fe];Ce||(Ce=new Io,g[fe]=Ce);let tt=u.getCameraImage(fe);Ce.sourceTexture=tt}}}}for(let Lt=0;Lt<b.length;Lt++){let Gt=M[Lt],wt=b[Lt];Gt!==null&&wt!==void 0&&wt.update(Gt,St,c||a)}gt&&gt(Z,St),St.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:St}),p=null}let se=new Z0;se.setAnimationLoop(Ct),this.setAnimationLoop=function(Z){gt=Z},this.dispose=function(){}}},EM=new ke,rg=new ie;rg.set(-1,0,0,0,1,0,0,0,1);function RM(n,t){function e(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,nf(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,_,S,v){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),u(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),d(m,g),g.isMeshPhysicalMaterial&&f(m,g,v)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),y(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,_,S):g.isSpriteMaterial?c(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,e(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===In&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,e(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===In&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,e(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,e(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,e(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);let _=t.get(g),S=_.envMap,v=_.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(EM.makeRotationFromEuler(v)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(rg),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,e(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,e(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,_,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*_,m.scale.value=S*.5,g.map&&(m.map.value=g.map,e(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function c(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,e(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,e(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function u(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,e(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,e(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,_){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,e(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,e(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,e(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,e(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,e(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,e(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===In&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,e(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,e(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,e(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,e(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,e(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,e(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,e(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function y(m,g){let _=t.get(g).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function PM(n,t,e,i){let s={},r={};function a(_,S){let v=S.program;i.uniformBlockBinding(_,v,s[_.id])}function o(_,S){let v=s[_.id];v===void 0&&(p(_),v=l(_),s[_.id]=v,_.addEventListener("dispose",m));let b=S.program;i.updateUBOMapping(_,b);let M=t.render.frame;r[_.id]!==M&&(c(_),r[_.id]=M)}function l(_){let S=n.createBuffer(),v=_.__size,b=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,S),n.bufferData(n.UNIFORM_BUFFER,v,b),n.bindBuffer(n.UNIFORM_BUFFER,null),S}function c(_){let S=s[_.id],v=_.uniforms,b=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let M=0,x=v.length;M<x;M++){let T=v[M];if(Array.isArray(T))for(let I=0,P=T.length;I<P;I++)h(T[I],M,I,b);else h(T,M,0,b)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(_,S,v,b){if(d(_,S,v,b)===!0){let M=_.__offset,x=_.value;if(Array.isArray(x)){let T=0;for(let I=0;I<x.length;I++){let P=x[I],D=y(P,!0);u(P,_.__data,T),T+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else u(x,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,M,_.__data)}}function u(_,S,v){typeof _=="number"||typeof _=="boolean"?S[v]=_:_.isMatrix3?(S[v]=_.elements[0],S[v+1]=_.elements[1],S[v+2]=_.elements[2],S[v+3]=0,S[v+4]=_.elements[3],S[v+5]=_.elements[4],S[v+6]=_.elements[5],S[v+7]=0,S[v+8]=_.elements[6],S[v+9]=_.elements[7],S[v+10]=_.elements[8],S[v+11]=0):ArrayBuffer.isView(_)?S.set(_.subarray(0,S.length-v),v):_.toArray(S,v)}function d(_,S,v,b){let M=_.value,x=S+"_"+v;if(Array.isArray(M)){b[x]===void 0&&(b[x]=[]);let T=b[x],I=!1;for(let P=0;P<M.length;P++)f(M[P],T,P)===!0&&(I=!0);return I}return f(M,b,x)}function f(_,S,v){if(S[v]===void 0)return typeof _=="number"||typeof _=="boolean"?S[v]=_:ArrayBuffer.isView(_)?S[v]=_.slice():S[v]=_.clone(),!0;{let b=S[v];if(typeof _=="number"||typeof _=="boolean"){if(b!==_)return S[v]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(b.equals(_)===!1)return b.copy(_),!0}}return!1}function p(_){let S=_.uniforms,v=0,b=16;for(let x=0,T=S.length;x<T;x++){let I=Array.isArray(S[x])?S[x]:[S[x]];for(let P=0,D=I.length;P<D;P++){let O=I[P],k=Array.isArray(O.value)?O.value:[O.value],G=Array.isArray(S[x])||Array.isArray(O.value),W=v;for(let V=0,et=k.length;V<et;V++){let q=k[V],nt=y(q,G),gt=v%b,Ct=gt%nt.boundary,se=gt+Ct;v+=Ct,se!==0&&b-se<nt.storage&&(v+=b-se),V===0&&(W=v),v+=nt.storage}let Y=O.type==="int"?Int32Array:O.type==="uint"?Uint32Array:Float32Array;O.__data=new Y((v-W)/Float32Array.BYTES_PER_ELEMENT),O.__offset=W}}let M=v%b;return M>0&&(v+=b-M),_.__size=v,_.__cache={},this}function y(_,S){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=16,v.storage=48):_.isMatrix4?(v.boundary=16,v.storage=64):_.isTexture?Jt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(v.boundary=16,v.storage=_.byteLength):Jt("WebGLRenderer: Unsupported uniform value type.",_),S===!0&&(v.boundary=16,v.storage=Math.ceil(v.storage/16)*16),v}function m(_){let S=_.target;S.removeEventListener("dispose",m),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function g(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:g}}var CM=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ji=null;function IM(){return ji===null&&(ji=new Eo(CM,16,16,er,Di),ji.name="DFG_LUT",ji.minFilter=$n,ji.magFilter=$n,ji.wrapS=Xi,ji.wrapT=Xi,ji.generateMipmaps=!1,ji.needsUpdate=!0),ji}var dl=class{constructor(t={}){let{canvas:e=p0(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=Qn}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let y=f,m=new Set([dh,uh,hh]),g=new Set([Qn,Li,Ba,zr,oh,lh]),_=new Uint32Array(4),S=new Int32Array(4),v={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,M=null,x=[],T=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ji,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let P=this,D=!1,O=null,k=null,G=null,W=null;this._outputColorSpace=gn;let Y=0,V=0,et=null,q=-1,nt=null,gt=new Xe,Ct=new Xe,se=null,Z=new ae(0),St=0,Lt=e.width,Gt=e.height,wt=1,Ht=null,qe=null,qt=new Xe(0,0,Lt,Gt),fe=new Xe(0,0,Lt,Gt),Ce=!1,tt=new Ys,pt=new Fc,ut=!1,It=!1,bt=new ke,re=new L,Bt=new Xe,xe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},we=!1;function Ne(){return et===null?wt:1}let U=i;function hn(E,N){return e.getContext(E,N)}let ye,He,dt,rn,$t,te,R,A,B,rt,j,ft,xt,J,K,mt,Dt,C,$,at,ht,Mt,Tt;try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",he,!1),e.addEventListener("webglcontextrestored",Ft,!1),e.addEventListener("webglcontextcreationerror",At,!1),U===null){let N="webgl2";if(U=hn(N,E),U===null)throw hn(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Kt()}catch(E){throw e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),Yt("WebGLRenderer: "+E.message),E}function Kt(){ye=new H1(U),ye.init(),ht=new wM(U,ye),He=new I1(U,ye,t,ht),dt=new MM(U,ye),He.reversedDepthBuffer&&d&&dt.buffers.depth.setReversed(!0),k=U.createFramebuffer(),G=U.createFramebuffer(),W=U.createFramebuffer(),rn=new X1(U),$t=new lM,te=new SM(U,ye,dt,$t,He,ht,rn),R=new G1(P),A=new Wy(U),Mt=new P1(U,A),B=new V1(U,A,rn,Mt),rt=new $1(U,B,A,Mt,rn),C=new q1(U,He,te),K=new L1($t),j=new oM(P,R,ye,He,Mt,K),ft=new RM(P,$t),xt=new hM,J=new gM(ye),Dt=new R1(P,R,dt,rt,p,l),mt=new bM(P,rt,He),Tt=new PM(U,rn,He,dt),$=new C1(U,ye,rn),at=new W1(U,ye,rn),rn.programs=j.programs,P.capabilities=He,P.extensions=ye,P.properties=$t,P.renderLists=xt,P.shadowMap=mt,P.state=dt,P.info=rn}y!==Qn&&(I=new Z1(y,e.width,e.height,o,s,r));let ot=new Mf(P,U);this.xr=ot,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let E=ye.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ye.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return wt},this.setPixelRatio=function(E){E===void 0||E===wt||(wt=E,this.setSize(Lt,Gt,!1))},this.getSize=function(E){return E.set(Lt,Gt)},this.setSize=function(E,N,X=!0){if(ot.isPresenting){Jt("WebGLRenderer: Can't change size while VR device is presenting.");return}Lt=E,Gt=N,e.width=Math.floor(E*wt),e.height=Math.floor(N*wt),X===!0&&(e.style.width=E+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.getDrawingBufferSize=function(E){return E.set(Lt*wt,Gt*wt).floor()},this.setDrawingBufferSize=function(E,N,X){Lt=E,Gt=N,wt=X,e.width=Math.floor(E*X),e.height=Math.floor(N*X),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,E,N)},this.setEffects=function(E){if(y===Qn){Yt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(E){for(let N=0;N<E.length;N++)if(E[N].isOutputPass===!0){Jt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(E||[])},this.getCurrentViewport=function(E){return E.copy(gt)},this.getViewport=function(E){return E.copy(qt)},this.setViewport=function(E,N,X,z){E.isVector4?qt.set(E.x,E.y,E.z,E.w):qt.set(E,N,X,z),dt.viewport(gt.copy(qt).multiplyScalar(Ne()).round())},this.getScissor=function(E){return E.copy(fe)},this.setScissor=function(E,N,X,z){E.isVector4?fe.set(E.x,E.y,E.z,E.w):fe.set(E,N,X,z),dt.scissor(Ct.copy(fe).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return Ce},this.setScissorTest=function(E){dt.setScissorTest(Ce=E)},this.setOpaqueSort=function(E){Ht=E},this.setTransparentSort=function(E){qe=E},this.getClearColor=function(E){return E.copy(Dt.getClearColor())},this.setClearColor=function(){Dt.setClearColor(...arguments)},this.getClearAlpha=function(){return Dt.getClearAlpha()},this.setClearAlpha=function(){Dt.setClearAlpha(...arguments)},this.clear=function(E=!0,N=!0,X=!0){let z=0;if(E){let H=!1;if(et!==null){let yt=et.texture.format;H=m.has(yt)}if(H){let yt=et.texture.type,Nt=g.has(yt),_t=Dt.getClearColor(),Pt=Dt.getClearAlpha(),zt=_t.r,Qt=_t.g,Te=_t.b;Nt?(_[0]=zt,_[1]=Qt,_[2]=Te,_[3]=Pt,U.clearBufferuiv(U.COLOR,0,_)):(S[0]=zt,S[1]=Qt,S[2]=Te,S[3]=Pt,U.clearBufferiv(U.COLOR,0,S))}else z|=U.COLOR_BUFFER_BIT}N&&(z|=U.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),X&&(z|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),z!==0&&U.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(E){E.setRenderer(this),O=E},this.dispose=function(){e.removeEventListener("webglcontextlost",he,!1),e.removeEventListener("webglcontextrestored",Ft,!1),e.removeEventListener("webglcontextcreationerror",At,!1),I!==null&&I.dispose(),Dt.dispose(),xt.dispose(),J.dispose(),te.dispose(),$t.dispose(),R.dispose(),rt.dispose(),B.dispose(),Mt.dispose(),Tt.dispose(),j.dispose(),ot.dispose(),ot.removeEventListener("sessionstart",sp),ot.removeEventListener("sessionend",rp),hr.stop()};function he(E){E.preventDefault(),Kd("WebGLRenderer: Context Lost."),D=!0}function Ft(){Kd("WebGLRenderer: Context Restored."),D=!1;let E=rn.autoReset,N=mt.enabled,X=mt.autoUpdate,z=mt.needsUpdate,H=mt.type;Kt(),rn.autoReset=E,mt.enabled=N,mt.autoUpdate=X,mt.needsUpdate=z,mt.type=H}function At(E){Yt("WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function ue(E){let N=E.target;N.removeEventListener("dispose",ue),un(N)}function un(E){_i(E),$t.remove(E)}function _i(E){let N=$t.get(E).programs;N!==void 0&&(N.forEach(function(X){j.releaseProgram(X)}),(E.isShaderMaterial||E.isNodeMaterial)&&j.releaseShaderCache(E))}this.renderBufferDirect=function(E,N,X,z,H,yt){N===null&&(N=xe);let Nt=H.isMesh&&H.matrixWorld.determinantAffine()<0,_t=Yg(E,N,X,z,H);dt.setMaterial(z,Nt);let Pt=X.index,zt=1;if(z.wireframe===!0){if(Pt=B.getWireframeAttribute(X),Pt===void 0)return;zt=2}let Qt=X.drawRange,Te=X.attributes.position,Ut=Qt.start*zt,_e=(Qt.start+Qt.count)*zt;yt!==null&&(Ut=Math.max(Ut,yt.start*zt),_e=Math.min(_e,(yt.start+yt.count)*zt)),Pt!==null?(Ut=Math.max(Ut,0),_e=Math.min(_e,Pt.count)):Te!=null&&(Ut=Math.max(Ut,0),_e=Math.min(_e,Te.count));let an=_e-Ut;if(an<0||an===1/0)return;Mt.setup(H,z,_t,X,Pt);let We,Ve=$;if(Pt!==null&&(We=A.get(Pt),Ve=at,Ve.setIndex(We)),H.isMesh)z.wireframe===!0?(dt.setLineWidth(z.wireframeLinewidth*Ne()),Ve.setMode(U.LINES)):Ve.setMode(U.TRIANGLES);else if(H.isLine){let Dn=z.linewidth;Dn===void 0&&(Dn=1),dt.setLineWidth(Dn*Ne()),H.isLineSegments?Ve.setMode(U.LINES):H.isLineLoop?Ve.setMode(U.LINE_LOOP):Ve.setMode(U.LINE_STRIP)}else H.isPoints?Ve.setMode(U.POINTS):H.isSprite&&Ve.setMode(U.TRIANGLES);if(H.isBatchedMesh)if(ye.get("WEBGL_multi_draw"))Ve.renderMultiDraw(H._multiDrawStarts,H._multiDrawCounts,H._multiDrawCount);else{let Dn=H._multiDrawStarts,kt=H._multiDrawCounts,Wn=H._multiDrawCount,Ue=Pt?A.get(Pt).bytesPerElement:1,ur=$t.get(z).currentProgram.getUniforms();for(let Nn=0;Nn<Wn;Nn++)ur.setValue(U,"_gl_DrawID",Nn),Ve.render(Dn[Nn]/Ue,kt[Nn])}else if(H.isInstancedMesh)Ve.renderInstances(Ut,an,H.count);else if(X.isInstancedBufferGeometry){let Dn=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,kt=Math.min(X.instanceCount,Dn);Ve.renderInstances(Ut,an,kt)}else Ve.render(Ut,an)};function ip(E,N,X,z){O!==null&&E.isNodeMaterial&&O.setObject(z,E),ut===!0&&K.setState(E,X,!1),E.transparent===!0&&E.side===xn&&E.forceSinglePass===!1?(E.side=In,E.needsUpdate=!0,Za(E,N,z),E.side=Qs,E.needsUpdate=!0,Za(E,N,z),E.side=xn):Za(E,N,z)}this.compile=function(E,N,X=null){X===null&&(X=E),O!==null&&O.renderStart(E,N,X),M=J.get(X),M.init(N),T.push(M),X.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),E!==X&&E.traverseVisible(function(H){H.isLight&&H.layers.test(N.layers)&&(M.pushLight(H),H.castShadow&&M.pushShadow(H))}),M.setupLights(),O!==null&&O.updateLights(M.state.lightsArray),It=this.localClippingEnabled,ut=K.init(this.clippingPlanes,It),ut===!0&&K.setGlobalState(this.clippingPlanes,N),O!==null&&mt.render(M.state.shadowsArray,X,N);let z=new Set;return E.traverse(function(H){if(!(H.isMesh||H.isPoints||H.isLine||H.isSprite))return;let yt=H.material;if(yt)if(Array.isArray(yt))for(let Nt=0;Nt<yt.length;Nt++){let _t=yt[Nt];ip(_t,X,N,H),z.add(_t)}else ip(yt,X,N,H),z.add(yt)}),M=T.pop(),O!==null&&O.renderEnd(),z},this.compileAsync=function(E,N,X=null){let z=this.compile(E,N,X);return new Promise(H=>{function yt(){if(z.forEach(function(Nt){let Pt=$t.get(Nt).currentProgram;(Pt===void 0||Pt.isReady())&&z.delete(Nt)}),z.size===0){H(E);return}setTimeout(yt,10)}ye.get("KHR_parallel_shader_compile")!==null?yt():setTimeout(yt,10)})};let gu=null;function qg(E){gu&&gu(E)}function sp(){hr.stop()}function rp(){hr.start()}let hr=new Z0;hr.setAnimationLoop(qg),typeof self<"u"&&hr.setContext(self),this.setAnimationLoop=function(E){gu=E,ot.setAnimationLoop(E),E===null?hr.stop():hr.start()},ot.addEventListener("sessionstart",sp),ot.addEventListener("sessionend",rp),this.render=function(E,N){if(N!==void 0&&N.isCamera!==!0){Yt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;O!==null&&O.renderStart(E,N);let X=ot.enabled===!0&&ot.isPresenting===!0,z=I!==null&&(et===null||X)&&I.begin(P,et);if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ot.enabled===!0&&ot.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(ot.cameraAutoUpdate===!0&&ot.updateCamera(N),N=ot.getCamera()),E.isScene===!0&&E.onBeforeRender(P,E,N,et),M=J.get(E,T.length),M.init(N),M.state.textureUnits=te.getTextureUnits(),T.push(M),bt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?pt.setFromArrayCamera(N):tt.setFromProjectionMatrix(bt,pi,N.reversedDepth),It=this.localClippingEnabled,ut=K.init(this.clippingPlanes,It),b=xt.get(E,x.length),b.init(),x.push(b),this.info.render.frame++,ot.enabled===!0&&ot.isPresenting===!0){let Nt=P.xr.getDepthSensingMesh();Nt!==null&&xu(Nt,N,-1/0,P.sortObjects)}xu(E,N,0,P.sortObjects),b.finish(),O!==null&&O.updateLights(M.state.lightsArray),P.sortObjects===!0&&b.sort(Ht,qe),we=ot.enabled===!1||ot.isPresenting===!1||ot.hasDepthSensing()===!1,we&&Dt.addToRenderList(b,E),this.info.autoReset===!0&&this.info.reset(),ut===!0&&K.beginShadows();let H=M.state.shadowsArray;if(mt.render(H,E,N),ut===!0&&K.endShadows(),(z&&I.hasRenderPass())===!1){let Nt=b.opaque,_t=b.transmissive;if(M.setupLights(),N.isArrayCamera){let Pt=N.cameras;if(_t.length>0)for(let zt=0,Qt=Pt.length;zt<Qt;zt++){let Te=Pt[zt];op(Nt,_t,E,Te)}we&&Dt.render(E);for(let zt=0,Qt=Pt.length;zt<Qt;zt++){let Te=Pt[zt];ap(b,E,Te,Te.viewport)}}else _t.length>0&&op(Nt,_t,E,N),we&&Dt.render(E),ap(b,E,N)}et!==null&&V===0&&(te.updateMultisampleRenderTarget(et),te.updateRenderTargetMipmap(et)),z&&I.end(P),E.isScene===!0&&E.onAfterRender(P,E,N),Mt.resetDefaultState(),q=-1,nt=null,T.pop(),T.length>0?(M=T[T.length-1],te.setTextureUnits(M.state.textureUnits),ut===!0&&K.setGlobalState(P.clippingPlanes,M.state.camera)):M=null,x.pop(),x.length>0?b=x[x.length-1]:b=null,O!==null&&O.renderEnd()};function xu(E,N,X,z){if(E.visible===!1)return;if(E.layers.test(N.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(N);else if(E.isLight)M.pushLight(E),E.castShadow&&M.pushShadow(E);else if(E.isSprite){let Nt=N.isArrayCamera?pt:tt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){z&&Bt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(bt);let _t=rt.update(E),Pt=E.material;Pt.visible&&b.push(E,_t,Pt,X,Bt.z,null,N)}}else if(E.isMesh||E.isLine||E.isPoints){let Nt=N.isArrayCamera?pt:tt;if(!E.frustumCulled||E.intersectsFrustum(Nt)){let _t=rt.update(E),Pt=E.material;if(z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),Bt.copy(E.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Bt.copy(_t.boundingSphere.center)),Bt.applyMatrix4(E.matrixWorld).applyMatrix4(bt)),Array.isArray(Pt)){let zt=_t.groups;for(let Qt=0,Te=zt.length;Qt<Te;Qt++){let Ut=zt[Qt],_e=Pt[Ut.materialIndex];_e&&_e.visible&&b.push(E,_t,_e,X,Bt.z,Ut,N)}}else Pt.visible&&b.push(E,_t,Pt,X,Bt.z,null,N)}}}let yt=E.children;for(let Nt=0,_t=yt.length;Nt<_t;Nt++)xu(yt[Nt],N,X,z)}function ap(E,N,X,z){let{opaque:H,transmissive:yt,transparent:Nt}=E;M.setupLightsView(X),ut===!0&&K.setGlobalState(P.clippingPlanes,X),z&&dt.viewport(gt.copy(z)),H.length>0&&Pl(H,N,X),yt.length>0&&Pl(yt,N,X),Nt.length>0&&Pl(Nt,N,X),dt.buffers.depth.setTest(!0),dt.buffers.depth.setMask(!0),dt.buffers.color.setMask(!0),dt.setPolygonOffset(!1)}function op(E,N,X,z){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;if(M.state.transmissionRenderTarget[z.id]===void 0){let Ut=ye.has("EXT_color_buffer_half_float")||ye.has("EXT_color_buffer_float");M.state.transmissionRenderTarget[z.id]=new oi(1,1,{generateMipmaps:!0,type:Ut?Di:Qn,minFilter:Br,samples:Math.max(4,He.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ae.workingColorSpace})}let yt=M.state.transmissionRenderTarget[z.id],Nt=z.viewport||gt;yt.setSize(Nt.z*P.transmissionResolutionScale,Nt.w*P.transmissionResolutionScale);let _t=P.getRenderTarget(),Pt=P.getActiveCubeFace(),zt=P.getActiveMipmapLevel();P.setRenderTarget(yt),P.getClearColor(Z),St=P.getClearAlpha(),St<1&&P.setClearColor(16777215,.5),P.clear(),we&&Dt.render(X);let Qt=P.toneMapping;P.toneMapping=Ji;let Te=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),M.setupLightsView(z),ut===!0&&K.setGlobalState(P.clippingPlanes,z),Pl(E,X,z),te.updateMultisampleRenderTarget(yt),te.updateRenderTargetMipmap(yt),ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ut=!1;for(let _e=0,an=N.length;_e<an;_e++){let We=N[_e],{object:Ve,geometry:Dn,material:kt,group:Wn}=We;if(kt.side===xn&&Ve.layers.test(z.layers)){let Ue=kt.side;kt.side=In,kt.needsUpdate=!0,lp(Ve,X,z,Dn,kt,Wn),kt.side=Ue,kt.needsUpdate=!0,Ut=!0}}Ut===!0&&(te.updateMultisampleRenderTarget(yt),te.updateRenderTargetMipmap(yt))}P.setRenderTarget(_t,Pt,zt),P.setClearColor(Z,St),Te!==void 0&&(z.viewport=Te),P.toneMapping=Qt}function Pl(E,N,X){let z=N.isScene===!0?N.overrideMaterial:null;for(let H=0,yt=E.length;H<yt;H++){let Nt=E[H],{object:_t,geometry:Pt,group:zt}=Nt,Qt=Nt.material;Qt.allowOverride===!0&&z!==null&&(Qt=z),_t.layers.test(X.layers)&&lp(_t,N,X,Pt,Qt,zt)}}function lp(E,N,X,z,H,yt){O!==null&&H.isNodeMaterial&&O.setObject(E,H),E.onBeforeRender(P,N,X,z,H,yt),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),H.onBeforeRender(P,N,X,z,E,yt),H.transparent===!0&&H.side===xn&&H.forceSinglePass===!1?(H.side=In,H.needsUpdate=!0,P.renderBufferDirect(X,N,z,H,E,yt),H.side=Qs,H.needsUpdate=!0,P.renderBufferDirect(X,N,z,H,E,yt),H.side=xn):P.renderBufferDirect(X,N,z,H,E,yt),E.onAfterRender(P,N,X,z,H,yt)}function cp(E){let N=0;for(let X of E)X.texture!==null&&N++;return N}function Za(E,N,X){N.isScene!==!0&&(N=xe);let z=$t.get(E),H=M.state.lights,yt=M.state.shadowsArray,Nt=H.state.version,_t=j.getParameters(E,H.state,yt,N,X,M.state.lightProbeGridArray),Pt=j.getProgramCacheKey(_t),zt=z.programs;z.environment=E.isMeshStandardMaterial||E.isMeshLambertMaterial||E.isMeshPhongMaterial?N.environment:null,z.fog=N.fog;let Qt=E.isMeshStandardMaterial||E.isMeshLambertMaterial&&!E.envMap||E.isMeshPhongMaterial&&!E.envMap;z.envMap=R.get(E.envMap||z.environment,Qt),z.envMapRotation=z.environment!==null&&E.envMap===null?N.environmentRotation:E.envMapRotation,zt===void 0&&(E.addEventListener("dispose",ue),zt=new Map,z.programs=zt,z.programVariants=new Map);let Te=zt.get(Pt);if(Te!==void 0){if(z.currentProgram===Te&&z.lightsStateVersion===Nt)return up(E,_t),Te}else _t.uniforms=j.getUniforms(E),O!==null&&E.isNodeMaterial&&O.build(E,X,_t),E.onBeforeCompile(_t,P),Te=j.acquireProgram(_t,Pt),zt.set(Pt,Te),z.uniforms=_t.uniforms;let Ut=z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ut.clippingPlanes=K.uniform),up(E,_t),z.needsLights=Jg(E),z.lightsStateVersion=Nt,z.needsLights&&(Ut.ambientLightColor.value=H.state.ambient,Ut.sunLights.value=H.state.sun,Ut.sunLightShadows.value=H.state.sunShadow,Ut.directionalLights.value=H.state.directional,Ut.directionalLightShadows.value=H.state.directionalShadow,Ut.spotLights.value=H.state.spot,Ut.spotLightShadows.value=H.state.spotShadow,Ut.rectAreaLights.value=H.state.rectArea,Ut.ltc_1.value=H.state.rectAreaLTC1,Ut.ltc_2.value=H.state.rectAreaLTC2,Ut.pointLights.value=H.state.point,Ut.pointLightShadows.value=H.state.pointShadow,Ut.hemisphereLights.value=H.state.hemi,Ut.sunShadowMatrix.value=H.state.sunShadowMatrix,Ut.sunShadowCascade.value=H.state.sunShadowCascade,Ut.directionalShadowMatrix.value=H.state.directionalShadowMatrix,Ut.spotLightMatrix.value=H.state.spotLightMatrix,Ut.spotLightMap.value=H.state.spotLightMap,Ut.pointShadowMatrix.value=H.state.pointShadowMatrix),z.numLightProbeGrids=cp(M.state.lightProbeGridArray),z.currentProgram=Te,z.uniformsList=null,Te}function $g(E,N,X,z,H){let yt=$t.get(E),Nt=yt.currentProgram.id+","+z+","+H,_t=yt.programVariants.get(Nt);return _t===void 0?(_t=Za(E,N,X),yt.programVariants.set(Nt,_t)):(yt.currentProgram=_t,yt.uniformsList=null,yt.outputColorSpace=z,yt.toneMapping=H),_t}function hp(E){if(E.uniformsList===null){let N=E.currentProgram.getUniforms();E.uniformsList=za.seqWithValue(N.seq,E.uniforms)}return E.uniformsList}function up(E,N){let X=$t.get(E);X.outputColorSpace=N.outputColorSpace,X.batching=N.batching,X.batchingColor=N.batchingColor,X.instancing=N.instancing,X.instancingColor=N.instancingColor,X.instancingMorph=N.instancingMorph,X.skinning=N.skinning,X.morphTargets=N.morphTargets,X.morphNormals=N.morphNormals,X.morphColors=N.morphColors,X.morphTargetsCount=N.morphTargetsCount,X.numClippingPlanes=N.numClippingPlanes,X.numIntersection=N.numClipIntersection,X.vertexAlphas=N.vertexAlphas,X.vertexTangents=N.vertexTangents,X.toneMapping=N.toneMapping}function Yg(E,N,X,z,H){N.isScene!==!0&&(N=xe),te.resetTextureUnits();let yt=N.fog,Nt=z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial?N.environment:null,_t=et===null?P.outputColorSpace:et.isXRRenderTarget===!0?et.texture.colorSpace:Ae.workingColorSpace,Pt=z.isMeshStandardMaterial||z.isMeshLambertMaterial&&!z.envMap||z.isMeshPhongMaterial&&!z.envMap,zt=R.get(z.envMap||Nt,Pt),Qt=z.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,Te=!!X.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),Ut=!!X.morphAttributes.position,_e=!!X.morphAttributes.normal,an=!!X.morphAttributes.color,We=Ji;z.toneMapped&&(et===null||et.isXRRenderTarget===!0)&&(We=P.toneMapping);let Ve=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,Dn=Ve!==void 0?Ve.length:0,kt=$t.get(z),Wn=M.state.lights;if(ut===!0&&(It===!0||E!==nt)){let $e=E===nt&&z.id===q;K.setState(z,E,$e)}let Ue=!1,ur=!1;z.version===kt.__version?kt.needsLights&&kt.lightsStateVersion!==Wn.state.version||H.isBatchedMesh&&kt.batching===!1||!H.isBatchedMesh&&kt.batching===!0||H.isBatchedMesh&&kt.batchingColor===!0&&H._colorsTexture===null||H.isBatchedMesh&&kt.batchingColor===!1&&H._colorsTexture!==null||H.isInstancedMesh&&kt.instancing===!1||!H.isInstancedMesh&&kt.instancing===!0||H.isSkinnedMesh&&kt.skinning===!1||!H.isSkinnedMesh&&kt.skinning===!0||H.isInstancedMesh&&kt.instancingColor===!0&&H.instanceColor===null||H.isInstancedMesh&&kt.instancingColor===!1&&H.instanceColor!==null||H.isInstancedMesh&&kt.instancingMorph===!0&&H.morphTexture===null||H.isInstancedMesh&&kt.instancingMorph===!1&&H.morphTexture!==null||kt.envMap!==zt||z.fog===!0&&kt.fog!==yt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==K.numPlanes||kt.numIntersection!==K.numIntersection)||kt.vertexAlphas!==Qt||kt.vertexTangents!==Te||kt.morphTargets!==Ut||kt.morphNormals!==_e||kt.morphColors!==an||kt.morphTargetsCount!==Dn||kt.numLightProbeGrids!==cp(M.state.lightProbeGridArray)?Ue=!0:(kt.outputColorSpace!==_t||kt.toneMapping!==We)&&(ur=!0):(Ue=!0,kt.__version=z.version);let Nn=kt.currentProgram;(Ue===!0||ur===!0)&&(Nn=ur===!0?$g(z,N,H,_t,We):Za(z,N,H),O&&z.isNodeMaterial&&O.onUpdateProgram(z,Nn,kt));let Cl=!1,Cs=!1,dr=!1,Le=Nn.getUniforms(),bn=kt.uniforms;if(dt.useProgram(Nn.program)&&(Cl=!0,Cs=!0,dr=!0),z.id!==q&&(q=z.id,Cs=!0),Cl||nt!==E){dt.buffers.depth.getReversed()&&E.reversedDepth!==!0&&(E._reversedDepth=!0,E.updateProjectionMatrix()),Le.setValue(U,"projectionMatrix",E.projectionMatrix),Le.setValue(U,"viewMatrix",E.matrixWorldInverse);let mn=Le.map.cameraPosition;mn!==void 0&&mn.setValue(U,re.setFromMatrixPosition(E.matrixWorld)),He.logarithmicDepthBuffer&&Le.setValue(U,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&Le.setValue(U,"isOrthographic",E.isOrthographicCamera===!0),nt!==E&&(nt=E,Cs=!0,dr=!0)}if(kt.needsLights&&(Wn.state.sunShadowMap.length>0&&Le.setValue(U,"sunShadowMap",Wn.state.sunShadowMap,te),Wn.state.directionalShadowMap.length>0&&Le.setValue(U,"directionalShadowMap",Wn.state.directionalShadowMap,te),Wn.state.spotShadowMap.length>0&&Le.setValue(U,"spotShadowMap",Wn.state.spotShadowMap,te),Wn.state.pointShadowMap.length>0&&Le.setValue(U,"pointShadowMap",Wn.state.pointShadowMap,te)),H.isSkinnedMesh){Le.setOptional(U,H,"bindMatrix"),Le.setOptional(U,H,"bindMatrixInverse");let $e=H.skeleton;$e&&($e.boneTexture===null&&$e.computeBoneTexture(),Le.setValue(U,"boneTexture",$e.boneTexture,te))}H.isBatchedMesh&&(Le.setOptional(U,H,"batchingTexture"),Le.setValue(U,"batchingTexture",H._matricesTexture,te),Le.setOptional(U,H,"batchingIdTexture"),Le.setValue(U,"batchingIdTexture",H._indirectTexture,te),Le.setOptional(U,H,"batchingColorTexture"),H._colorsTexture!==null&&Le.setValue(U,"batchingColorTexture",H._colorsTexture,te));let vi=X.morphAttributes;if((vi.position!==void 0||vi.normal!==void 0||vi.color!==void 0)&&C.update(H,X,Nn),(Cs||kt.receiveShadow!==H.receiveShadow)&&(kt.receiveShadow=H.receiveShadow,Le.setValue(U,"receiveShadow",H.receiveShadow)),(z.isMeshStandardMaterial||z.isMeshLambertMaterial||z.isMeshPhongMaterial)&&z.envMap===null&&N.environment!==null&&(bn.envMapIntensity.value=N.environmentIntensity),bn.dfgLUT!==void 0&&(bn.dfgLUT.value=IM()),Cs){if(Le.setValue(U,"toneMappingExposure",P.toneMappingExposure),kt.needsLights&&Zg(bn,dr),yt&&z.fog===!0&&ft.refreshFogUniforms(bn,yt),ft.refreshMaterialUniforms(bn,z,wt,Gt,M.state.transmissionRenderTarget[E.id]),kt.needsLights&&kt.numLightProbeGrids>0){let $e=v,mn=0;for(let zi of M.state.lightProbeGridArray)zi.texture!==null&&($e.textures[mn]=zi.texture,$e.min[mn]=zi.boundingBox.min,$e.max[mn]=zi.boundingBox.max,$e.resolution[mn]=zi.resolution,$e.intensity[mn]=zi.intensity,mn++);for(let zi in $e)$e[zi].length=mn;bn.probesSH.value=$e.textures,bn.probesMin.value=$e.min,bn.probesMax.value=$e.max,bn.probesResolution.value=$e.resolution,bn.probesIntensity.value=$e.intensity}za.upload(U,hp(kt),bn,te)}if(z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(za.upload(U,hp(kt),bn,te),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&Le.setValue(U,"center",H.center),Le.setValue(U,"modelViewMatrix",H.modelViewMatrix),Le.setValue(U,"normalMatrix",H.normalMatrix),Le.setValue(U,"modelMatrix",H.matrixWorld),z.uniformsGroups!==void 0){let $e=z.uniformsGroups;for(let mn=0,zi=$e.length;mn<zi;mn++){let fp=$e[mn];Tt.update(fp,Nn),Tt.bind(fp,Nn)}}return Nn}function Zg(E,N){E.ambientLightColor.needsUpdate=N,E.sunLights.needsUpdate=N,E.sunLightShadows.needsUpdate=N,E.directionalLights.needsUpdate=N,E.directionalLightShadows.needsUpdate=N,E.pointLights.needsUpdate=N,E.pointLightShadows.needsUpdate=N,E.spotLights.needsUpdate=N,E.spotLightShadows.needsUpdate=N,E.rectAreaLights.needsUpdate=N,E.hemisphereLights.needsUpdate=N}function Jg(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return V},this.getRenderTarget=function(){return et},this.setRenderTargetTextures=function(E,N,X){let z=$t.get(E);z.__autoAllocateDepthBuffer=E.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),$t.get(E.texture).__webglTexture=N,$t.get(E.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:X,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(E,N){let X=$t.get(E);X.__webglFramebuffer=N,X.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(E,N=0,X=0){et=E,Y=N,V=X;let z=null,H=!1,yt=!1;if(E){let _t=$t.get(E);if(_t.__useDefaultFramebuffer!==void 0){dt.bindFramebuffer(U.FRAMEBUFFER,_t.__webglFramebuffer),gt.copy(E.viewport),Ct.copy(E.scissor),se=E.scissorTest,dt.viewport(gt),dt.scissor(Ct),dt.setScissorTest(se),q=-1;return}else if(_t.__webglFramebuffer===void 0)te.setupRenderTarget(E);else if(_t.__hasExternalTextures)te.rebindTextures(E,$t.get(E.texture).__webglTexture,$t.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Qt=E.depthTexture;if(_t.__boundDepthTexture!==Qt){if(Qt!==null&&$t.has(Qt)&&(E.width!==Qt.image.width||E.height!==Qt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");te.setupDepthRenderbuffer(E)}}let Pt=E.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(yt=!0);let zt=$t.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(zt[N])?z=zt[N][X]:z=zt[N],H=!0):E.samples>0&&te.useMultisampledRTT(E)===!1?z=$t.get(E).__webglMultisampledFramebuffer:Array.isArray(zt)?z=zt[X]:z=zt,gt.copy(E.viewport),Ct.copy(E.scissor),se=E.scissorTest}else gt.copy(qt).multiplyScalar(wt).round(),Ct.copy(fe).multiplyScalar(wt).round(),se=Ce;if(X!==0&&(z=k),dt.bindFramebuffer(U.FRAMEBUFFER,z)&&dt.drawBuffers(E,z),dt.viewport(gt),dt.scissor(Ct),dt.setScissorTest(se),H){let _t=$t.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+N,_t.__webglTexture,X)}else if(yt){let _t=N;for(let Pt=0;Pt<E.textures.length;Pt++){let zt=$t.get(E.textures[Pt]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Pt,zt.__webglTexture,X,_t)}}else if(E!==null&&X!==0){let _t=$t.get(E.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,_t.__webglTexture,X)}q=-1};function dp(E){let N=$t.get(E);return(N.__readFormat!==E.format||N.__readType!==E.type)&&(N.__readFormat=E.format,N.__readType=E.type,N.__formatReadable=He.textureFormatReadable(E.format),N.__typeReadable=He.textureTypeReadable(E.type)),N}this.readRenderTargetPixels=function(E,N,X,z,H,yt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget)){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt){let zt=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);try{let Qt=E.textures[_t],Te=Qt.format,Ut=Qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let _e=dp(Qt);if(_e.__formatReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(_e.__typeReadable===!1){Yt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=E.width-z&&X>=0&&X<=E.height-H&&U.readPixels(N,X,z,H,ht.convert(Te),ht.convert(Ut),yt)}finally{dt.bindFramebuffer(U.READ_FRAMEBUFFER,zt)}}},this.readRenderTargetPixelsAsync=async function(E,N,X,z,H,yt,Nt,_t=0){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Pt=$t.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Nt!==void 0&&(Pt=Pt[Nt]),Array.isArray(Pt)&&(Pt=Pt[0]),Pt)if(N>=0&&N<=E.width-z&&X>=0&&X<=E.height-H){let zt=dt.getBoundFramebuffer(U.READ_FRAMEBUFFER);dt.bindFramebuffer(U.READ_FRAMEBUFFER,Pt);let Qt=E.textures[_t],Te=Qt.format,Ut=Qt.type;E.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+_t);let _e=dp(Qt);if(_e.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(_e.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let an=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,an),U.bufferData(U.PIXEL_PACK_BUFFER,yt.byteLength,U.STREAM_READ),U.readPixels(N,X,z,H,ht.convert(Te),ht.convert(Ut),0),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),dt.bindFramebuffer(U.READ_FRAMEBUFFER,zt);let We=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await g0(U,We,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,an),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,yt),U.bindBuffer(U.PIXEL_PACK_BUFFER,null),U.deleteBuffer(an),U.deleteSync(We),yt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(E,N=null,X=0){let z=Math.pow(2,-X),H=Math.floor(E.image.width*z),yt=Math.floor(E.image.height*z),Nt=N!==null?N.x:0,_t=N!==null?N.y:0;te.setTexture2D(E,0),dt.activeTexture(U.TEXTURE0),U.copyTexSubImage2D(U.TEXTURE_2D,X,0,0,Nt,_t,H,yt),dt.unbindTexture()},this.copyTextureToTexture=function(E,N,X=null,z=null,H=0,yt=0){let Nt,_t,Pt,zt,Qt,Te,Ut,_e,an,We=E.isCompressedTexture?E.mipmaps[yt]:E.image;if(X!==null)Nt=X.max.x-X.min.x,_t=X.max.y-X.min.y,Pt=X.isBox3?X.max.z-X.min.z:1,zt=X.min.x,Qt=X.min.y,Te=X.isBox3?X.min.z:0;else{let Le=Math.pow(2,-H);Nt=Math.floor(E.width*Le),_t=Math.floor(E.height*Le),E.isDataArrayTexture?Pt=We.depth:E.isData3DTexture?Pt=Math.floor(We.depth*Le):Pt=1,zt=0,Qt=0,Te=0}z!==null?(Ut=z.x,_e=z.y,an=z.z):(Ut=0,_e=0,an=0);let Ve=ht.convert(N.format),Dn=ht.convert(N.type),kt;N.isData3DTexture?(te.setTexture3D(N,0),kt=U.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(te.setTexture2DArray(N,0),kt=U.TEXTURE_2D_ARRAY):(te.setTexture2D(N,0),kt=U.TEXTURE_2D),dt.activeTexture(U.TEXTURE0),dt.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,N.flipY),dt.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),dt.pixelStorei(U.UNPACK_ALIGNMENT,N.unpackAlignment);let Wn=dt.getParameter(U.UNPACK_ROW_LENGTH),Ue=dt.getParameter(U.UNPACK_IMAGE_HEIGHT),ur=dt.getParameter(U.UNPACK_SKIP_PIXELS),Nn=dt.getParameter(U.UNPACK_SKIP_ROWS),Cl=dt.getParameter(U.UNPACK_SKIP_IMAGES);dt.pixelStorei(U.UNPACK_ROW_LENGTH,We.width),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,We.height),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,zt),dt.pixelStorei(U.UNPACK_SKIP_ROWS,Qt),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,Te);let Cs=E.isDataArrayTexture||E.isData3DTexture,dr=N.isDataArrayTexture||N.isData3DTexture;if(E.isDepthTexture){let Le=$t.get(E),bn=$t.get(N),vi=$t.get(Le.__renderTarget),$e=$t.get(bn.__renderTarget);dt.bindFramebuffer(U.READ_FRAMEBUFFER,vi.__webglFramebuffer),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,$e.__webglFramebuffer);for(let mn=0;mn<Pt;mn++)Cs&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(E).__webglTexture,H,Te+mn),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,$t.get(N).__webglTexture,yt,an+mn)),U.blitFramebuffer(zt,Qt,zt+Nt,Qt+_t,Ut,_e,Ut+Nt,_e+_t,U.DEPTH_BUFFER_BIT,U.NEAREST);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(H!==0||E.isRenderTargetTexture||$t.has(E)){let Le=$t.get(E),bn=$t.get(N);dt.bindFramebuffer(U.READ_FRAMEBUFFER,G),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,W);for(let vi=0;vi<Pt;vi++)Cs?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Le.__webglTexture,H,Te+vi):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Le.__webglTexture,H),dr?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,bn.__webglTexture,yt,an+vi):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,bn.__webglTexture,yt),H!==0?U.blitFramebuffer(zt,Qt,zt+Nt,Qt+_t,Ut,_e,Ut+Nt,_e+_t,U.COLOR_BUFFER_BIT,U.NEAREST):dr?U.copyTexSubImage3D(kt,yt,Ut,_e,an+vi,zt,Qt,Nt,_t):U.copyTexSubImage2D(kt,yt,Ut,_e,zt,Qt,Nt,_t);dt.bindFramebuffer(U.READ_FRAMEBUFFER,null),dt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else dr?E.isDataTexture||E.isData3DTexture?U.texSubImage3D(kt,yt,Ut,_e,an,Nt,_t,Pt,Ve,Dn,We.data):N.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,yt,Ut,_e,an,We.width,We.height,Pt,Ve,We.data):U.texSubImage3D(kt,yt,Ut,_e,an,Nt,_t,Pt,Ve,Dn,We):E.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,yt,Ut,_e,Nt,_t,Ve,Dn,We.data):E.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,yt,Ut,_e,We.width,We.height,Ve,We.data):U.texSubImage2D(U.TEXTURE_2D,yt,Ut,_e,Nt,_t,Ve,Dn,We);dt.pixelStorei(U.UNPACK_ROW_LENGTH,Wn),dt.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Ue),dt.pixelStorei(U.UNPACK_SKIP_PIXELS,ur),dt.pixelStorei(U.UNPACK_SKIP_ROWS,Nn),dt.pixelStorei(U.UNPACK_SKIP_IMAGES,Cl),yt===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&U.generateMipmap(kt),dt.unbindTexture()},this.initRenderTarget=function(E){$t.get(E).__webglFramebuffer===void 0&&te.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?te.setTextureCube(E,0):E.isData3DTexture?te.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?te.setTexture2DArray(E,0):te.setTexture2D(E,0),dt.unbindTexture()},this.resetState=function(){Y=0,V=0,et=null,dt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return pi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ae._getUnpackColorSpace()}};var og={type:"change"},wf={type:"start"},cg={type:"end"},Zh=new Ir,lg=new Rn,LM=Math.cos(70*tf.DEG2RAD),vn=new L,ti=2*Math.PI,Fe={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Sf=1e-6,Jh=class extends jo{constructor(t,e=null){super(t,e),this.state=Fe.NONE,this.target=new L,this.cursor=new L,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},this.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle="",this._domElementKeyEvents=null,this._lastPosition=new L,this._lastQuaternion=new ai,this._lastTargetPosition=new L,this._quat=new ai().setFromUnitVectors(t.up,new L(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Na,this._sphericalDelta=new Na,this._scale=1,this._panOffset=new L,this._rotateStart=new it,this._rotateEnd=new it,this._rotateDelta=new it,this._panStart=new it,this._panEnd=new it,this._panDelta=new it,this._dollyStart=new it,this._dollyEnd=new it,this._dollyDelta=new it,this._dollyDirection=new L,this._mouse=new it,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=NM.bind(this),this._onPointerDown=DM.bind(this),this._onPointerUp=kM.bind(this),this._onContextMenu=HM.bind(this),this._onMouseWheel=OM.bind(this),this._onKeyDown=BM.bind(this),this._onTouchStart=zM.bind(this),this._onTouchMove=GM.bind(this),this._onMouseDown=UM.bind(this),this._onMouseMove=FM.bind(this),this._interceptControlDown=VM.bind(this),this._interceptControlUp=WM.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(t){this._cursorStyle=t,t==="grab"?this.domElement.style.cursor="grab":this.domElement.style.cursor=""}get cursorStyle(){return this._cursorStyle}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.state=Fe.NONE,this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction="",this._cursorStyle==="grab"&&(this.domElement.style.cursor="")}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0),this.object.updateProjectionMatrix(),this.dispatchEvent(og),this.update(),this.state=Fe.NONE}pan(t,e){this._pan(t,e),this.update()}dollyIn(t){this._dollyIn(t),this.update()}dollyOut(t){this._dollyOut(t),this.update()}rotateLeft(t){this._rotateLeft(t),this.update()}rotateUp(t){this._rotateUp(t),this.update()}update(t=null){let e=this.object.position;vn.copy(e).sub(this.target),vn.applyQuaternion(this._quat),this._spherical.setFromVector3(vn),this.autoRotate&&this.state===Fe.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,s=this.maxAzimuthAngle;isFinite(i)&&isFinite(s)&&(i<-Math.PI?i+=ti:i>Math.PI&&(i-=ti),s<-Math.PI?s+=ti:s>Math.PI&&(s-=ti),i<=s?this._spherical.theta=Math.max(i,Math.min(s,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+s)/2?Math.max(i,this._spherical.theta):Math.min(s,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let r=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let a=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),r=a!=this._spherical.radius}if(vn.setFromSpherical(this._spherical),vn.applyQuaternion(this._quatInverse),e.copy(this.target).add(vn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let a=null;if(this.object.isPerspectiveCamera){let o=vn.length();a=this._clampDistance(o*this._scale);let l=o-a;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),r=!!l}else if(this.object.isOrthographicCamera){let o=new L(this._mouse.x,this._mouse.y,0);o.unproject(this.object);let l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),r=l!==this.object.zoom;let c=new L(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),a=vn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;a!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(a).add(this.object.position):(Zh.origin.copy(this.object.position),Zh.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Zh.direction))<LM?this.object.lookAt(this.target):(lg.setFromNormalAndCoplanarPoint(this.object.up,this.target),Zh.intersectPlane(lg,this.target))))}else if(this.object.isOrthographicCamera){let a=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),a!==this.object.zoom&&(this.object.updateProjectionMatrix(),r=!0)}return this._scale=1,this._performCursorZoom=!1,r||this._lastPosition.distanceToSquared(this.object.position)>Sf||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Sf||this._lastTargetPosition.distanceToSquared(this.target)>Sf?(this.dispatchEvent(og),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?ti/60*this.autoRotateSpeed*t:ti/60/60*this.autoRotateSpeed}_getZoomScale(t){let e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){vn.setFromMatrixColumn(e,0),vn.multiplyScalar(-t),this._panOffset.add(vn)}_panUp(t,e){this.screenSpacePanning===!0?vn.setFromMatrixColumn(e,1):(vn.setFromMatrixColumn(e,0),vn.crossVectors(this.object.up,vn)),vn.multiplyScalar(t),this._panOffset.add(vn)}_pan(t,e){let i=this.domElement;if(this.object.isPerspectiveCamera){let s=this.object.position;vn.copy(s).sub(this.target);let r=vn.length();r*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*r/i.clientHeight,this.object.matrix),this._panUp(2*e*r/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let i=this.domElement.getBoundingClientRect(),s=t-i.left,r=e-i.top,a=i.width,o=i.height;this._mouse.x=s/a*2-1,this._mouse.y=-(r/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientY),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-ti*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._rotateStart.set(i,s)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panStart.set(i,s)}}_handleTouchStartDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyStart.set(0,r)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{let i=this._getSecondPointerPosition(t),s=.5*(t.pageX+i.x),r=.5*(t.pageY+i.y);this._rotateEnd.set(s,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let e=this.domElement;this._rotateLeft(ti*this._rotateDelta.x/e.clientHeight),this._rotateUp(ti*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{let e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),s=.5*(t.pageY+e.y);this._panEnd.set(i,s)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){let e=this._getSecondPointerPosition(t),i=t.pageX-e.x,s=t.pageY-e.y,r=Math.sqrt(i*i+s*s);this._dollyEnd.set(0,r),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new it,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){let e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){let e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}};function DM(n){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(n.pointerId),this.domElement.ownerDocument.addEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(n)&&(this._addPointer(n),n.pointerType==="touch"?this._onTouchStart(n):this._onMouseDown(n),this._cursorStyle==="grab"&&(this.domElement.style.cursor="grabbing")))}function NM(n){this.enabled!==!1&&(n.pointerType==="touch"?this._onTouchMove(n):this._onMouseMove(n))}function kM(n){switch(this._removePointer(n),this._pointers.length){case 0:this.domElement.releasePointerCapture(n.pointerId),this.domElement.ownerDocument.removeEventListener("pointermove",this._onPointerMove),this.domElement.ownerDocument.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(cg),this.state=Fe.NONE,this._cursorStyle==="grab"&&(this.domElement.style.cursor="grab");break;case 1:let t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function UM(n){let t;switch(n.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case gi.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(n),this.state=Fe.DOLLY;break;case gi.ROTATE:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}break;case gi.PAN:if(n.ctrlKey||n.metaKey||n.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(n),this.state=Fe.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(n),this.state=Fe.PAN}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(wf)}function FM(n){switch(this.state){case Fe.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(n);break;case Fe.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(n);break;case Fe.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(n);break}}function OM(n){this.enabled===!1||this.enableZoom===!1||this.state!==Fe.NONE||(n.preventDefault(),this.dispatchEvent(wf),this._handleMouseWheel(this._customWheelEvent(n)),this.dispatchEvent(cg))}function BM(n){this.enabled!==!1&&this._handleKeyDown(n)}function zM(n){switch(this._trackPointer(n),this._pointers.length){case 1:switch(this.touches.ONE){case Ii.ROTATE:if(this.enableRotate===!1){this.state=Fe.NONE;break}this._handleTouchStartRotate(n),this.state=Fe.TOUCH_ROTATE;break;case Ii.PAN:if(this.enablePan===!1){this.state=Fe.NONE;break}this._handleTouchStartPan(n),this.state=Fe.TOUCH_PAN;break;default:this.state=Fe.NONE}break;case 2:switch(this.touches.TWO){case Ii.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(n),this.state=Fe.TOUCH_DOLLY_PAN;break;case Ii.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(n),this.state=Fe.TOUCH_DOLLY_ROTATE;break;default:this.state=Fe.NONE}break;default:this.state=Fe.NONE}this.state!==Fe.NONE&&this.dispatchEvent(wf)}function GM(n){switch(this._trackPointer(n),this.state){case Fe.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(n),this.update();break;case Fe.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(n),this.update();break;case Fe.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(n),this.update();break;case Fe.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(n),this.update();break;default:this.state=Fe.NONE}}function HM(n){this.enabled!==!1&&n.preventDefault()}function VM(n){n.key==="Control"&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function WM(n){n.key==="Control"&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}var fl=class extends Xs{constructor(){super(),this.name="RoomEnvironment",this.position.y=-3.5;let t=new Bn;t.deleteAttribute("uv");let e=new pn({side:In}),i=new pn,s=new Zo(16777215,900,28,2);s.position.set(.418,16.199,.3),this.add(s);let r=new le(t,e);r.position.set(-.757,13.219,.717),r.scale.set(31.713,28.305,28.591),this.add(r);let a=new Ro(t,i,6),o=new On;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let l=new le(t,Va(50));l.position.set(-16.116,14.37,8.208),l.scale.set(.1,2.428,2.739),this.add(l);let c=new le(t,Va(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let h=new le(t,Va(17));h.position.set(14.904,12.198,-1.832),h.scale.set(.15,4.265,6.331),this.add(h);let u=new le(t,Va(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new le(t,Va(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new le(t,Va(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let t=new Set;this.traverse(e=>{e.isMesh&&(t.add(e.geometry),t.add(e.material))});for(let e of t)e.dispose()}};function Va(n){return new Xo({color:0,emissive:16777215,emissiveIntensity:n})}var F=70,ws={},ce=(n,t)=>ws[n]||(ws[n]=new pn(t)),Ot=()=>ce("black",{color:1776929,metalness:.55,roughness:.48}),Re=()=>ce("black2",{color:2830134,metalness:.6,roughness:.4}),Ee=()=>ce("steel",{color:12172996,metalness:.95,roughness:.28}),Jn=()=>ce("brass",{color:13081157,metalness:.9,roughness:.3}),pl=()=>ce("silver",{color:15922422,metalness:1,roughness:.04});var ki=()=>ce("white",{color:15131868,metalness:.05,roughness:.6}),nr=()=>ce("blue",{color:2512027,metalness:.3,roughness:.45}),Gn=()=>ce("dark",{color:328966,metalness:0,roughness:.95}),ir=()=>ce("red",{color:11018268,metalness:.3,roughness:.4}),hg=()=>ce("copper",{color:11887151,metalness:.8,roughness:.35}),ug=()=>ce("yellow",{color:15909376,metalness:0,roughness:.6}),je=(n=12575743,t=.32)=>ce("glass"+n+t,{color:n,metalness:.15,roughness:.03,transparent:!0,opacity:t,side:xn,depthWrite:!1}),dg={},Hn=(n,t)=>dg[n]||(dg[n]=t()),ei=(n,t,e=0,i=0,s=0)=>{let r=new le(n,t);return r.position.set(e,i,s),r.castShadow=!t.transparent,r.receiveShadow=!0,r},st=(n,t,e,i,s,r,a)=>ei(Hn(`b${n},${t},${e}`,()=>new Bn(n,t,e)),i,s,r,a),Q=(n,t,e,i,s,r,a="y",o=n,l=28)=>ei(Hn(`c${n},${t},${a},${o},${l}`,()=>{let h=new bs(o,n,t,l);return a==="x"&&h.rotateZ(Math.PI/2),a==="z"&&h.rotateX(Math.PI/2),h}),e,i,s,r),Ui=(n,t,e,i=0,s=F)=>ei(Hn(`r${n},${t}`,()=>{let a=new kr(n,t,10,40);return a.rotateY(Math.PI/2),a}),e,i,s,0),Ge=(n,t,e=0)=>{n.add(st(26,8,44,Ot(),e,4,0),Q(9,Math.max(6,t*.55),Re(),e,8+t*.27,0),Q(6,t-8,Ee(),e,8+(t-8)/2,0),Q(2.6,4,Ee(),e,9.5,15),Q(2.6,4,Ee(),e,9.5,-15))},yg=(n,t,e=12.7,i=5,s=-i/2)=>{n.add(Q(e,i,t,s,F,0,"x",e,40))};function sr(n,t,e=12.7){Ge(n,F-e-5,-9);let i=2*e+10;n.add(Ui(e+2.6,2.6,Re(),-3)),n.add(st(6,i,i*.42,Ot(),-9,F,-i*.29),st(6,i*.42,i,Ot(),-9,F-i*.29,0),st(5,i,i*.36,Re(),-17,F,-i*.32),st(5,i*.36,i,Re(),-17,F-i*.32,0));for(let[s,r]of[[i*.36,-i*.36],[-i*.36,i*.36]])n.add(Q(1.6,16,Jn(),-20,F+s,r,"x"),Q(5,9,Ot(),-31,F+s,r,"x",5,14),Q(4.2,1,Jn(),-36,F+s,r,"x"));yg(n,t,e)}function Xa(n,t,e=12.7,i=3,s=Re()){Ge(n,F-e-5),n.add(Ui(e+2.8,3,s,0)),yg(n,t,e,i,0)}function fg(n,t){return Hn("lens"+n+t,()=>{let e=[];for(let s=0;s<=14;s++){let r=t*s/14,a=5*(1-(s/14)**2);e.push(new it(r,n?1.6+(5-a):.8+a))}for(let s=14;s>=0;s--){let r=t*s/14,a=5*(1-(s/14)**2);e.push(new it(r,-(n?1.6+(5-a):.8+a)))}let i=new Nr(e,40);return i.rotateZ(Math.PI/2),i})}var XM=()=>{if(ws.warn)return ws.warn;let n=document.createElement("canvas");n.width=n.height=128;let t=n.getContext("2d");t.fillStyle="#f2c200",t.beginPath(),t.moveTo(64,8),t.lineTo(122,114),t.lineTo(6,114),t.closePath(),t.lineJoin="round",t.lineWidth=8,t.strokeStyle="#111",t.fill(),t.stroke(),t.strokeStyle="#111",t.lineWidth=3;for(let i=0;i<12;i++){let s=i*Math.PI/6;t.beginPath(),t.moveTo(52,80),t.lineTo(52+Math.cos(s)*20,80+Math.sin(s)*20),t.stroke()}t.lineWidth=4,t.beginPath(),t.moveTo(52,80),t.lineTo(98,80),t.stroke(),t.beginPath(),t.arc(52,80,7,0,7),t.fillStyle="#111",t.fill();let e=new _s(n);return e.colorSpace=gn,ws.warn=new Zn({map:e,transparent:!0,toneMapped:!1,color:11579568})},Wa=(n,t,e,i,s,r="z")=>{let a=new le(Hn("st"+t,()=>new Zi(t,t)),XM());a.position.set(e,i,s),r==="y"&&(a.rotation.x=-Math.PI/2),n.add(a)},qM=()=>Hn("wheel",()=>{let n=new Zs,t=10,e=34,i=20;for(let r=0;r<t;r++){let a=r/t*2*Math.PI,o=(r+.5)/t*2*Math.PI,l=(r+1)/t*2*Math.PI;r||n.moveTo(e,0),n.absarc(0,0,e,a,o,!1),n.lineTo(i*Math.cos(o),i*Math.sin(o)),n.absarc(0,0,i,o,l,!1),n.lineTo(e*Math.cos(l),e*Math.sin(l))}let s=new Dr(n,{depth:1.2,bevelEnabled:!1,curveSegments:6});return s.rotateY(Math.PI/2),s}),_g={hene(n){n.add(Q(19,232,ki(),0,F,0,"x",19,40),Q(20,8,Ot(),113,F,0,"x"),Q(20,8,Ot(),-113,F,0,"x"),Q(3,3,Gn(),117.5,F,0,"x"));for(let t of[-70,70])Ge(n,F-20,t),n.add(Ui(20.5,2.5,Ot(),t));Wa(n,20,20,F+19.4,0,"y")},diode(n){n.add(st(66,30,30,Ot(),0,F,0),Q(8,6,Jn(),33,F,0,"x"),Q(2.5,3,Gn(),35,F,0,"x"));for(let t=-4;t<=4;t++)n.add(st(2,5,30,Re(),t*6,F+17,0));Ge(n,F-15)},fs(n){n.add(st(280,88,110,ki(),0,58,0),st(281,14,111,nr(),0,26,0),st(4,60,90,Ot(),140,60,0),Q(7,5,Ee(),143,F,0,"x"),Q(3.5,2,Gn(),145.4,F,0,"x"));for(let t of[-120,120])for(let e of[-42,42])n.add(Q(8,14,Ot(),t,7,e));for(let t=0;t<7;t++)n.add(st(1.5,.8,70,Ot(),-118+t*7,102.4,0));Wa(n,44,80,102.6,0,"y")},white(n){n.add(st(120,60,56,Ot(),0,58,0),st(121,5,57,ki(),0,78,0),Q(6,6,Ee(),61,F,0,"x"),Q(3,2,Gn(),64,F,0,"x"));for(let t of[-45,45])n.add(st(16,28,50,Re(),t,14,0));Wa(n,26,10,88.4,0,"y")},mirror(n){sr(n,pl())},chirped(n){sr(n,ce("chirp",{color:10473664,metalness:.9,roughness:.05}))},bs(n){Tf(n,je(14272410,.45))},dich(n){Tf(n,je(11897855,.5))},ito(n){Tf(n,je(10479816,.35),25.4)},retro(n,t){Kh(n,100,60);let e=mg(n,60),i=25;for(let s of[-1,1]){let r=st(3,40,34,pl(),0,F,0);r.position.set(-.5*24+12,F,s*12.5),r.rotation.y=s*Math.PI/4,e.add(r);let a=st(26,44,6,Re(),12,F,s*27);e.add(a)}e.add(st(6,44,60,Ot(),-13,F,0),st(40,6,60,Ot(),6,F-25,0)),n.userData.slide=s=>-s.p.pos},piezo(n){Kh(n,24,40);let t=mg(n,40,-6),e=new Je;sr(e,pl()),e.children.splice(0,3),t.add(e),t.add(st(14,10,14,ir(),-28,F-16,0)),n.userData.slide=i=>-i.p.pos},lens(n,t){Ge(n,F-30),n.add(Ui(27.6,3,Re(),0));let e=ei(fg(t.p.f<0,25.4),je(13625855,.34),0,F,0);n.add(e),n.userData.key=i=>i.p.f<0},oap(n){Ge(n,F-30,-14),n.add(Q(25.4,22,ce("al",{color:10133155,metalness:.9,roughness:.45}),-13,F,0,"x",25.4,40));let t=ei(Hn("dish",()=>{let e=[];for(let s=0;s<=12;s++)e.push(new it(25.2*s/12,5*(s/12)**2-4.6));let i=new Nr(e,44);return i.rotateZ(-Math.PI/2),i}),ce("goldD",{color:15776597,metalness:1,roughness:.1,side:xn}),0,F,0);n.add(t)},iris(n){Ge(n,F-25),n.add(Ui(20,4,Ot(),0));let t=ei(Hn("irisd",()=>{let e=new Ra(.25,1,36);return e.rotateY(Math.PI/2),e}),ce("blade",{color:3356477,metalness:.7,roughness:.35,side:xn}),0,F,0);t.scale.setScalar(19),n.add(t),n.add(Q(1.5,14,Ee(),0,F+28,0)),n.userData.upd=e=>{t.geometry=Hn("iris"+e.p.d.toFixed(1),()=>{let i=new Ra(Math.min(.95,e.p.d/2/19),1,36);return i.rotateY(Math.PI/2),i})}},knife(n){Kh(n,20,34,!0);let t=new Je;t.add(st(1.2,34,22,Ee(),0,F,-11),st(6,40,8,Ot(),-1,F,-24),st(10,F-22,12,Re(),-1,(F-22)/2+12,-24)),n.add(t),n.userData.upd=e=>{t.position.z=e.p.pos}},prism(n){let t=ei(Hn("prism",()=>{let e=new Zs;[60,180,300].forEach((s,r)=>e[r?"lineTo":"moveTo"](18*Math.cos(s*ee),18*Math.sin(s*ee))),e.closePath();let i=new Dr(e,{depth:34,bevelEnabled:!1});return i.rotateX(-Math.PI/2),i}),je(13954303,.42),0,F-17,0);n.add(t,Q(21,4,Ot(),0,F-19,0),Q(6,F-21,Ee(),0,(F-21)/2,0),st(34,8,34,Ot(),0,4,0))},grating(n){sr(n,Ot(),12.7),n.children.pop();let t=document.createElement("canvas");t.width=128,t.height=128;let e=t.getContext("2d"),i=e.createLinearGradient(0,0,128,40);["#7a2bd0","#2a58e8","#22b8a0","#6fd03a","#f0d030","#f07a28","#d02a3a"].forEach((r,a)=>i.addColorStop(a/6,r)),e.fillStyle=i,e.fillRect(0,0,128,128),e.fillStyle="rgba(255,255,255,.35)";for(let r=0;r<128;r+=3)e.fillRect(r,0,1,128);let s=new _s(t);s.colorSpace=gn,n.add(st(6,30,30,ws.gr||(ws.gr=new pn({map:s,metalness:.7,roughness:.25})),-3,F,0))},nd(n){Xa(n,je(3159098,.78))},band(n,t){let e=new pn({color:4219135,transparent:!0,opacity:.62,metalness:.2,roughness:.05,side:xn,depthWrite:!1});Xa(n,e),n.userData.upd=i=>{let s=i.p.c;e.color.set(s>700?5902358:s>620?13639708:s>560?14721040:s>490?3190848:3820799)}},pol(n){Af(n,je(8028812,.6),Jn())},hwp(n){Af(n,je(16767468,.35),nr())},qwp(n){Af(n,je(14286816,.35),ir())},pbs(n){n.add(st(25,25,25,je(13625087,.36),0,F,0)),n.children[0].rotation.y=-Math.PI/4;let e=st(.6,25,25*1.4,je(16761707,.55),0,F,0);n.add(e,Q(16,4,Ot(),0,F-15,0),Q(6,F-17,Ee(),0,(F-17)/2,0),st(34,8,34,Ot(),0,4,0))},chopper(n){let t=ei(qM(),ce("whl",{color:3948872,metalness:.75,roughness:.35}),0,F-27,0);n.add(t,Q(11,18,Ot(),-12,F-27,0,"x"),st(24,14,40,Ot(),-8,7,0),st(12,F-36,10,Re(),-12,(F-36)/2+6,0),Q(4,3,Jn(),2,F-27,0,"x")),n.userData.spin=t},block(n){n.add(st(26,34,32,Ot(),0,F,0),Q(11,1,Gn(),13.4,F,0,"x"));for(let t=-3;t<=3;t++)n.add(st(24,3,38,Re(),-1,F+t*5,0));Ge(n,F-17)},card(n){n.add(st(1.5,90,120,ki(),-1,F,0),st(10,12,60,Ot(),-4,20,0)),Ge(n,20,-4)},glass(n,t){let e=ei(new Bn(1,24,24),je(12576988,.4),0,F,0);n.add(e,st(30,4,30,Ot(),0,F-14,0),Q(6,F-16,Ee(),0,(F-16)/2,0),st(34,8,34,Ot(),0,4,0)),n.userData.upd=i=>{e.visible=i.p.d>0,e.scale.x=Math.max(1,i.p.d)}},bbo(n){Wr(n,je(15266047,.6),Re())},emitter(n){Wr(n,ce("znte",{color:14254110,metalness:.2,roughness:.15}),Re()),n.add(st(1,18,18,Gn(),6,F,0))},eo(n){Wr(n,ce("znte2",{color:14715428,metalness:.2,roughness:.12,transparent:!0,opacity:.85}),Re())},film(n,t){let e=new pn({metalness:.8,roughness:.12,transparent:!0,opacity:.88});Wr(n,e,Ee()),n.userData.upd=i=>e.color.set({GaAs:5922920,Gold:15315532,Bismuth:12619688}[i.p.film])},magnet(n){sr(n,ce("mfilm",{color:10134445,metalness:1,roughness:.12}),8);for(let t of[-1,1])n.add(Q(13,18,hg(),-2,F,t*26,"z"),Q(6,26,Ee(),-2,F,t*24,"z",6),Q(14,2,Ot(),-2,F,t*16.5,"z"),Q(14,2,Ot(),-2,F,t*35,"z"));n.add(st(10,10,84,Ee(),-14,F-30,0),st(10,34,8,Ee(),-14,F-14,39),st(10,34,8,Ee(),-14,F-14,-39))},wafer(n,t){Ge(n,F-30),n.add(Ui(27.6,2.4,Re(),0));let e=new pn({metalness:.9,roughness:.1,transparent:!0}),i=Q(25.4,1.4,e,0,F,0,"x",25.4,44);n.add(i),n.userData.upd=s=>{i.visible=s.p.d>0,e.color.set({Silicon:7042176,"Doped silicon":5463160,Quartz:14216447,Teflon:16053488,Paper:15327951,"Metal film":15777888}[s.p.m]),e.opacity=s.p.m==="Quartz"?.4:.96,e.metalness=/Teflon|Paper|Quartz/.test(s.p.m)?0:.9}},green(n){n.add(st(180,50,60,Re(),0,63,0),st(181,8,61,ce("grn",{color:2067020,metalness:.3,roughness:.4}),0,48,0),Q(6,5,Ee(),91,F,0,"x"),Q(3,2,Gn(),94,F,0,"x"));for(let t of[-60,60])n.add(st(20,38,50,Ot(),t,19,0));for(let t=-7;t<=7;t++)n.add(st(3,6,58,Ot(),t*11,91,0));Wa(n,24,-70,88.4,0,"y")},led(n){n.add(Q(18,30,Ot(),-6,F,0,"x",18,32),Q(14,14,Re(),14,F,0,"x",14,32),Q(11,1.5,je(15267071,.7),21.5,F,0,"x",11,32));for(let t=-2;t<=2;t++)n.add(Q(21,2,Re(),-8+t*5,F,0,"x",21,32));Ge(n,F-18)},amp(n){n.add(st(340,96,140,ki(),0,60,0),st(341,10,141,ir(),0,24,0),st(4,70,110,Ot(),170,62,0),Q(11,5,Ee(),173,F,0,"x"),Q(8,2,Gn(),175.4,F,0,"x"),st(90,2,90,Ot(),-90,108.5,0));for(let t of[-140,140])for(let e of[-54,54])n.add(Q(10,14,Ot(),t,7,e));Wa(n,56,60,109,0,"y")},qsw(n){n.add(st(220,56,72,nr(),0,64,0),st(221,6,73,ki(),0,80,0),Q(7,5,Ee(),111,F,0,"x"),Q(4,2,Gn(),114,F,0,"x"));for(let t of[-80,80])n.add(st(20,36,60,Ot(),t,18,0));Wa(n,32,40,92.4,0,"y")},concave(n){sr(n,ce("silverC",{color:15922422,metalness:1,roughness:.05})),n.children.pop();let t=ei(Hn("cdish",()=>{let e=[];for(let s=0;s<=12;s++)e.push(new it(12.6*s/12,3*(s/12)**2-2.8));let i=new Nr(e,40);return i.rotateZ(-Math.PI/2),i}),ce("silverD",{color:15922422,metalness:1,roughness:.05,side:xn}),0,F,0);n.add(t)},fibin(n){Kh(n,14,34,!0);let t=new Je;t.add(st(16,18,18,Ee(),-9,F,0),Q(2,6,ki(),0,F,0,"x"),st(14,F-24,14,Re(),-9,(F-24)/2+12,0),Q(5,10,Ot(),-9,F+14,0),Q(5,10,Ot(),-9,F,14,"z")),t.add(pg(-17,0)),n.add(t),n.userData.upd=e=>{t.position.x=-e.p.pos,t.children.at(-1).material=ce("fib"+e.p.ch,{color:{Yellow:15909376,Blue:3112920,Orange:15234850}[e.p.ch],roughness:.6})}},fibout(n){Ge(n,F-12,-2),n.add(Q(8,22,Ot(),0,F,0,"x"),Q(6,1.5,je(15267071,.6),11.6,F,0,"x"));let t=pg(-12,0);n.add(t),n.userData.upd=e=>{t.material=ce("fib"+e.p.ch,{color:{Yellow:15909376,Blue:3112920,Orange:15234850}[e.p.ch],roughness:.6})}},objective(n){Ge(n,F-20),n.add(Q(13,14,Ot(),-12,F,0,"x",13,32),Q(11,8,Ee(),-2,F,0,"x",11,32),Q(6,7,Jn(),4,F,0,"x",9,32),Ui(15,2.6,Re(),-10));let t=Q(11.2,1.6,ug(),-1,F,0,"x",11.2,32);n.add(t)},singlet(n,t){Ge(n,F-30),n.add(Ui(27.6,3,Ee(),0)),n.add(ei(fg(!1,25.4),je(14284252,.4),0,F,0))},slits(n){Xa(n,ce("foil",{color:9202234,metalness:.9,roughness:.35})),n.add(st(3.6,12,.5,Gn(),0,F,-1.6),st(3.6,12,.5,Gn(),0,F,1.6))},edge(n){let t=new pn({color:15769632,transparent:!0,opacity:.6,metalness:.2,roughness:.05,side:xn,depthWrite:!1});Xa(n,t),n.userData.upd=e=>t.color.set(e.p.m==="Longer waves"?e.p.c>600?9049104:e.p.c>500?14703124:15777824:5818584)},notch(n){Xa(n,je(16751312,.5),12.7,4,Ee())},mono(n){n.add(st(46,40,54,ki(),0,F,0),Q(6,4,Ot(),23,F,0,"x"),Q(6,4,Ot(),-23,F,0,"x"),Q(9,8,Ot(),0,F+23,0)),Ge(n,F-20)},etalon(n){n.add(Q(16,60,Re(),0,F,0,"x",16,36),Q(17.5,6,Jn(),26,F,0,"x",17.5,36),Q(17.5,6,Jn(),-26,F,0,"x",17.5,36),Q(7,1,pl(),30.3,F,0,"x"),Q(7,1,pl(),-30.3,F,0,"x"),Q(2,26,ir(),0,F+22,0)),Ge(n,F-16)},faraday(n){n.add(Q(20,40,Ee(),0,F,0,"x",20,40),Q(21,5,ir(),-16,F,0,"x",21,40),Q(21,5,nr(),16,F,0,"x",21,40),Q(5,1,je(16769162,.8),20.4,F,0,"x")),Ge(n,F-20)},pockels(n){n.add(Q(13,44,ki(),0,F,0,"x",13,36),Q(14,5,Jn(),18,F,0,"x",14,36),Q(14,5,Jn(),-18,F,0,"x",14,36),Q(5,1,je(15266047,.7),22.4,F,0,"x"),Q(3,14,ir(),8,F+17,0),Q(3,14,Ot(),-8,F+17,0)),Ge(n,F-13)},cuvette(n){let t=new pn({transparent:!0,opacity:.75,roughness:.05,metalness:0,depthWrite:!1});n.add(st(13,44,13,je(15004927,.25),0,F+2,0));let e=st(10,34,10,t,0,F-1,0);n.add(e,Q(6,F-22,Ee(),0,(F-22)/2,0),st(22,6,22,Ot(),0,F-22,0),st(34,8,34,Ot(),0,4,0)),n.userData.upd=i=>{t.color.set({"Blue dye":2056160,"Red dye":14694960,Fluorescein:12120122,"Gold nanoparticles":11540536,"Mystery bottle":4161512}[i.p.dye]),t.opacity=i.p.dye==="Mystery bottle"?.6:.12+.75*Math.min(1,i.p.c/20)}},oxide(n){let t=new pn({metalness:.95,roughness:.08});sr(n,t),n.children.pop(),n.add(st(1.2,24,24,t,0,F,0)),n.userData.upd=e=>{let i=e.p.s==="Known thickness"?e.p.d:412,s=(r,a)=>.42+.38*Math.cos(4*Math.PI*1.46*i*.9/r+a);t.color.setRGB(s(620,0),s(540,0),s(460,0))}},tisa(n){Wr(n,ce("pink",{color:15755922,metalness:.1,roughness:.05,transparent:!0,opacity:.8}),hg()),n.add(st(12,13,13,ce("pink"),0,F,0))},wlg(n){Wr(n,je(15660799,.7),Ee())},opa(n){Wr(n,je(14674175,.7),nr())},fast(n){n.add(st(22,20,20,Re(),0,F,0),Q(2.5,1,ce("si"),11.4,F,0,"x"),Q(4,10,Jn(),-15,F,0,"x")),Ge(n,F-14)},apd(n){n.add(st(26,30,30,nr(),0,F,0),Q(9,3,Re(),13,F,0,"x"),Q(3,1,ce("si"),14.4,F,0,"x"),Q(4,8,Jn(),-4,F-18,0)),Ge(n,F-20)},pmt(n){n.add(Q(18,64,Ot(),-4,F,0,"x",18,40),Q(12,1,ce("cath",{color:10123834,metalness:.5,roughness:.15}),28.4,F,0,"x",12,36),Ui(14,2.4,Ee(),28),Q(4,10,Jn(),-40,F,6,"x"),Q(4,10,ir(),-40,F,-6,"x")),Ge(n,F-18,-4)},pyro(n){n.add(Q(15,24,Ee(),0,F,0,"x",15,36),Q(4.5,1,ce("crys",{color:2892848,metalness:.2,roughness:.3}),12.6,F,0,"x")),Ge(n,F-15)},spechr(n){n.add(st(140,56,90,ki(),0,F-6,0),st(141,8,91,nr(),0,F+16,0),Q(7,4,Ee(),70,F,0,"x"),Q(3,1,Gn(),72.4,F,0,"x"));for(let t of[-50,50])n.add(st(16,38,80,Ot(),t,19,0))},pd(n){n.add(st(26,30,30,Ot(),0,F,0),Q(9,3,Re(),13,F,0,"x"),Q(5,1,ce("si",{color:2112092,metalness:.6,roughness:.1}),14.4,F,0,"x"),Q(4,8,Jn(),-4,F-18,0)),Ge(n,F-20)},meter(n){n.add(Q(20,16,Ot(),0,F,0,"x",20,36),Q(9,1,Gn(),8.6,F,0,"x",9,36),Ui(10.5,1.4,ug(),8.5)),Ge(n,F-20)},cam(n){n.add(st(38,32,32,ir(),0,F,0),Q(11,4,Ot(),19,F,0,"x"),st(1,10,12,ce("ccd",{color:1845312,metalness:.7,roughness:.1}),21,F,0)),Ge(n,F-16)},spec(n){n.add(st(80,40,64,nr(),0,F,0),Q(7,4,Ee(),40,F,0,"x"),Q(3,1,Gn(),42.4,F,0,"x")),Ge(n,F-20,-20),Ge(n,F-20,22)}},pg=(n,t)=>{let e=[];for(let i=0;i<=60;i++){let s=i/60,r=s*14;e.push(new L(n-4-34*Math.min(1,s*3)-0*r,F*(1-Math.min(1,s*1.6))**1.6+1.5+s*4,t+(s>.35?15*Math.sin(r)*Math.min(1,(s-.35)*5):0))),s>.35&&(e.at(-1).x+=15*(Math.cos(r)-1)*Math.min(1,(s-.35)*5))}return ei(Hn("coil"+n,()=>new Vo(new Aa(e),120,1.3,7)),ce("fibYellow",{color:15909376,roughness:.6}),0,0,0)};function Tf(n,t,e=12.7){sr(n,t,e)}function Af(n,t,e){Xa(n,t,12.7,2,e);let i=st(3,5,1.4,ki(),0,0,0),s=new Je;i.position.y=17.5,s.add(i),s.position.y=F,n.add(s),n.userData.upd=r=>{s.rotation.x=(r.p.t-90)*ee}}function Wr(n,t,e){Ge(n,F-16),n.add(Ui(12,3.4,e,0),st(2.4,15,15,t,0,F,0))}function Kh(n,t,e,i){let s=i?0:-t/2;if(n.add(st(i?e:t+40,12,i?t+60:e,Ot(),s,6,0)),!i)for(let r of[-e*.3,e*.3])n.add(st(t+34,3,3,Ee(),s,13,r));i||n.add(Q(8,26,Re(),-t-30,10,0,"x"))}function mg(n,t,e=0){let i=new Je;return i.add(st(44,7,t*.92,Re(),e-2,17,0)),i.add(Q(6,F-44,Ee(),e+2,20+(F-44)/2,0)),n.add(i),n.userData.car=i,i}var gg=()=>Hn("wafer6",()=>{let n=new Zs,t=Math.asin(28.75/Ls),e=Math.asin(18.75/Ls),i=-Math.PI/2,s=l=>[Ls*Math.cos(l),Ls*Math.sin(l)],r=[];for(let l=0;l<=120;l++)r.push(i+t+(2*Math.PI-2*t)*l/120);let a=!0;for(let l of r){if(Math.abs(l-Math.PI)<e-.001)continue;let[c,h]=s(l);n[a?"moveTo":"lineTo"](c,h),a=!1}n.closePath();let o=new Dr(n,{depth:1.2,bevelEnabled:!1,curveSegments:1});return o.translate(0,0,-.6),o.rotateY(Math.PI/2),o});Object.assign(_g,{siwafer(n){let t=ce("siback",{color:4936284,metalness:.85,roughness:.42}),e=new Wo({metalness:1,roughness:.09,clearcoat:.6,clearcoatRoughness:.05}),i=ei(gg(),e),s=ei(gg(),t,-.9);n.add(i,s);let r=new Je;r.add(st(46,8,70,Ot(),0,-Xn+4,0),st(10,22,12,Re(),0,-Xn+18,-22),st(10,22,12,Re(),0,-Xn+18,22)),n.add(r),n.userData.upd=a=>{e.color.set(jr[a.p.film][2]),r.visible=!a.at}},holder(n){n.add(st(54,10,214,Ot(),0,5,0),st(4,3,206,Ee(),0,11,0));let t=new Je;for(let e of[-50,50])t.add(st(30,12,22,Re(),0,16,e),st(4,40,12,Re(),-5,38,e),st(4,40,12,Re(),5,38,e),Q(3,13,Jn(),0,52,e,"x"));n.add(t),n.userData.upd=e=>{t.position.z=e.p.u}},rack(n){let t=ce("rackp",{color:3108742,metalness:.1,roughness:.5}),e=mr(Mi-1)+22;n.add(st(160,10,176,Ot(),0,5,0),st(160,3,176,je(10475238,.16),0,e,0),st(160,5,8,t,0,e,84),st(160,5,8,t,0,e,-84),st(8,5,176,t,-76,e,0));for(let i of[-1,1]){n.add(st(152,e-10,4,je(10475238,.2),0,10+(e-10)/2,i*84));for(let s of[-72,72])n.add(st(10,e-10,10,t,s,10+(e-10)/2,i*82));for(let s=0;s<Mi;s++)n.add(st(140,1.6,13,Re(),0,mr(s)-2,i*76))}n.add(st(4,e-10,60,t,-76,10+(e-10)/2,0)),n.add(st(8,3,60,ce("haz",{color:16238080,roughness:.6}),76,11,0))},slide(n,t){let e=t.p.L,i=bi[1];n.add(st(e+bi[0]+16,5,i-12,Ot(),0,2.5,0));for(let r of[-34,34])n.add(st(e+bi[0]+10,3,6,Ee(),0,5.5,r));n.add(Q(2.6,e+bi[0],Ee(),0,5.4,0,"x"),st(30,34,46,Re(),-(e+bi[0])/2-22,17,0),Q(17,34,Ot(),-(e+bi[0])/2-52,18,0,"x"));let s=new Je;s.add(st(bi[0],5,i,ce("plate",{color:5858158,metalness:.7,roughness:.42}),0,8.5,0));for(let r of[-37.5,-12.5,12.5,37.5])for(let a of[-37.5,-12.5,12.5,37.5])s.add(Q(2.8,.4,Gn(),r,11.1,a));for(let r of[-1,1])s.add(st(3,5.4,i,ce("haz",{color:16238080,roughness:.6}),r*(bi[0]/2-1.5),8.5,0));n.add(s),n.userData.upd=r=>{s.position.x=kl(r)},n.userData.key=r=>r.p.L},robot(n){let t=ce("robw",{color:15000282,metalness:.15,roughness:.42}),e=Re(),i=ce("haz",{color:16238080,roughness:.6});n.add(Q(66,12,Ot(),0,6,0),Q(54,44,t,0,34,0,"y",48,40),Q(49,5,i,0,58,0));let s=new Je;s.add(Q(46,40,t,0,81,0,"y",40,40),st(56,74,44,t,0,128,0),Q(37,60,t,0,Mr,0,"z",37,36),Q(30,66,e,0,Mr,0,"z",30,36)),n.add(s);let r=new Je;r.add(st(kn,46,30,t,kn/2,0,42),Q(33,34,t,0,0,42,"z",33,32),Q(31,34,t,kn,0,42,"z",31,32),Q(23,38,e,kn,0,42,"z",23,32),st(120,4,31,i,kn/2,0,42)),s.add(r);let a=new Je;a.add(Q(28,36,t,0,0,8,"z",28,32),st(kn-14,38,30,t,kn/2-4,0,4),Q(24,40,t,kn,0,0,"z",24,32),Q(17,45,e,kn,0,0,"z",17,28)),s.add(a);let o=new Je,l=Ee();o.add(Q(20,26,t,14,0,0,"x",20,32),Q(23,6,e,28,0,0,"x",23,32),st(26,10,40,e,42,-4,0),st(66,2.4,40,l,84,-2.6,0));for(let d of[-15,15])o.add(st(58,2.4,10,l,142,-2.6,d),Q(4,1,Gn(),160,-1.2,d));let c=new le(Hn("led",()=>new Ci(3.4,14,10)),new Zn({color:6279306,toneMapped:!1}));c.position.set(42,3,0),o.add(c),n.add(o);let h=new ke,u=L;n.userData.upd=d=>{let f=Wl(d.pose||Sr),p=Nl(f.d,f.n);s.rotation.y=-f.yaw,r.position.set(0,Mr,0),r.rotation.z=f.t1,a.position.set(kn*Math.cos(f.t1),Mr+kn*Math.sin(f.t1),0),a.rotation.z=f.t2,o.position.set(...f.w),o.quaternion.setFromRotationMatrix(h.makeBasis(new u(...f.d),new u(...f.n),new u(...p))),c.material.color.set(d.held?16238080:6279306)}}});var ts=n=>({siwafer:[24,150],holder:[60,214],rack:[164,176],slide:[430,112],robot:[134,134],hene:[240,48],green:[186,62],amp:[350,146],qsw:[226,76],led:[50,44],pmt:[80,42],spechr:[146,94],etalon:[64,42],mono:[50,58],faraday:[44,46],pockels:[48,40],objective:[34,36],singlet:[30,62],fibin:[30,36],fibout:[34,30],fs:[290,116],white:[130,62],diode:[74,40],spec:[88,70],card:[30,124],retro:[70,66],lens:[30,62],oap:[54,60],wafer:[30,62],iris:[30,60],ito:[52,64],magnet:[56,90],cam:[48,46]})[n]||[48,48],xg={siwafer:()=>[14,150,150,0],holder:()=>[56,42,206,21],rack:()=>[164,162,178,81],slide:n=>[n.p.L+130,13,112,6.5],robot:()=>[130,190,130,95]};function Ef(n){let t=new Je;_g[n.type](t,n),t.userData.type=n.type;let[e,i]=ts(n.type),s=new le(Hn(`hit${e},${i}`,()=>new Bn(e,104,i)),ws.hit||(ws.hit=new Zn({visible:!1})));if(s.position.set(n.type==="mirror"||n.type==="oap"?-8:0,52,0),xg[n.type]){let[r,a,o,l,c=0]=xg[n.type](n);s.geometry=Hn(`hb${r},${a},${o}`,()=>new Bn(r,a,o)),s.position.set(c,l,0)}return s.userData.hit=1,t.add(s),t.userData.hitbox=s,Rf(t,n),t}var $M=new ke;function Rf(n,t){if(t.type==="siwafer"){let i=t.w3||{p:[t.x,Xn,t.y],X:[1,0,0],Y:[0,1,0]},s=r=>new L(...r);n.position.set(...i.p),n.quaternion.setFromRotationMatrix($M.makeBasis(s(i.X),s(i.Y),s(Nl(i.X,i.Y)))),n.userData.upd?.(t);return}n.position.set(t.x,0,t.y),n.rotation.y=-(t.a+(t.p.fine||0)*.0573)*ee;let e=n.userData;if(e.slide&&(e.car.position.x=e.slide(t),e.hitbox.position.x=e.slide(t)),e.upd?.(t),e.key){let i=e.key(t);e.kv===void 0?e.kv=i:e.kv!==i&&(e.stale=1)}}var es=L,jh=28,Qh=2*Math.tan(16*Math.PI/180)/840,tu=class{constructor(t){this.c=t;let e=this.r=new dl({canvas:t,antialias:!0,powerPreference:"high-performance"});e.toneMapping=Oa,e.shadowMap.enabled=!0,e.shadowMap.type=Ur,e.shadowMap.autoUpdate=!1,this.s=new Xs,this.cam=new Pn(32,1,20,12e3),this.pr=Math.min(devicePixelRatio||1,1.6),this.maxpr=this.pr;let i=new Vr(e);this.s.environment=i.fromScene(new fl,.04).texture,i.dispose(),this.hemi=new Ca(13623551,1711138,1),this.sun=new Ia(16777215,1),this.sun.position.set(-520,1100,380),this.sun.castShadow=!0;let s=this.sun.shadow;s.mapSize.set(2048,2048),s.camera.left=-900,s.camera.right=900,s.camera.top=640,s.camera.bottom=-640,s.camera.far=2600,s.bias=-6e-4,s.normalBias=1.2,s.radius=3,this.s.add(this.hemi,this.sun),this.parts=new Map,this.group=new Je,this.s.add(this.group),this.table(),this.beams(),this.spots(),this.gizmo(),this.labels=new Map;let r=this.orbit=new Jh(this.cam,t);r.enableDamping=!0,r.dampingFactor=.12,r.minDistance=160,r.maxDistance=6500,r.maxPolarAngle=1.45,r.mouseButtons={LEFT:gi.ROTATE,MIDDLE:gi.DOLLY,RIGHT:gi.PAN},r.touches={ONE:Ii.ROTATE,TWO:Ii.DOLLY_PAN},r.addEventListener("change",()=>{this.need=!0,r.target.y=Vt(r.target.y,0,90),r.target.x=Vt(r.target.x,-900,900),r.target.z=Vt(r.target.z,-600,600)}),this.ray=new Ko,this.plane=new Rn(new es(0,1,0),-F),this.time=0,this.need=!0,this.slow=!0,this.anim=null,this.pad={l:0,r:0,t:0,b:0},this.lights()}table(){let t=document.createElement("canvas");t.width=t.height=128;let e=t.getContext("2d");e.fillStyle="#23272d",e.fillRect(0,0,128,128);for(let o=0;o<900;o++)e.fillStyle=`rgba(${Math.random()<.5?"255,255,255":"0,0,0"},${Math.random()*.05})`,e.fillRect(Math.random()*128,Math.random()*128,1+Math.random()*14,1);e.fillStyle="#4b525b",e.beginPath(),e.arc(64,64,18,0,7),e.fill(),e.fillStyle="#060708",e.beginPath(),e.arc(64,64,14.5,0,7),e.fill();let i=new _s(t);i.wrapS=i.wrapT=ya,i.repeat.set(Be.w/25,Be.h/25),i.offset.set(.5,.5),i.anisotropy=8,i.colorSpace=gn;let s=new le(new Zi(Be.w,Be.h),new pn({map:i,metalness:.45,roughness:.62}));s.rotation.x=-Math.PI/2,s.receiveShadow=!0;let r=new le(new Bn(Be.w,58,Be.h),new pn({color:1382171,metalness:.4,roughness:.6}));r.position.y=-29.3,this.s.add(s,r);for(let o of[-1,1])for(let l of[-1,1]){let c=new le(new bs(48,48,700,28),new pn({color:2764598,metalness:.5,roughness:.5}));c.position.set(o*(Be.w/2-130),-408,l*(Be.h/2-110)),this.s.add(c)}let a=this.floor=new le(new Lo(4200,48),new Zn({color:658448}));a.rotation.x=-Math.PI/2,a.position.y=-760,this.s.add(a)}lights(){let t=w.env.lights;this.s.background=new ae(t?9278617:1053979),this.floor.material.color.set(t?8094343:790549),this.s.environmentIntensity=t?.95:.42,this.hemi.intensity=t?1.4:.9,this.sun.intensity=t?2.4:1.5,this.sun.color.set(t?16774888:11847918),this.r.toneMappingExposure=t?.95:1,this.bm.uniforms.gain.value=t?.55:1,this.sm.uniforms.gain.value=t?.6:1,this.need=this.shadow=!0}beams(){let t=this.bg=new La,e=[],i=[];for(let r=0;r<=jh;r++)e.push(r/jh,-1,0,r/jh,1,0);for(let r=0;r<jh;r++){let a=r*2;i.push(a,a+1,a+2,a+1,a+3,a+2)}t.setAttribute("position",new ve(e,3)),t.setIndex(i),this.cap=1500,this.ba={};for(let[r,a]of[["p0",4],["p1",4],["ga",4],["co",4],["pu",4]]){let o=new $s(new Float32Array(this.cap*a),a);o.setUsage(Zd),t.setAttribute(r,o),this.ba[r]=o}t.instanceCount=0,this.bm=new ci({transparent:!0,depthWrite:!1,blending:Fa,side:xn,uniforms:{time:{value:0},mag:{value:1.6},px:{value:1},gain:{value:1},slow:{value:1}},vertexShader:`attribute vec4 p0,p1,ga,co,pu; uniform float mag,px; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk;
        void main(){ float t=position.x; vec3 a=mix(p0.xyz,p1.xyz,t); float len=p0.w; float z=ga.x+t*len; float w=ga.z*sqrt(1.+z*z/(ga.y*ga.y)); vec4 mv=viewMatrix*vec4(a,1.); vec3 d=normalize((viewMatrix*vec4(p1.xyz-p0.xyz,0.)).xyz+vec3(1e-6,0,0)); vec3 sd=normalize(cross(d,normalize(mv.xyz)));
        float hw=max(w*mag,px*-mv.z*1.25); vk=clamp(w*mag/hw,.25,1.); mv.xyz+=sd*position.y*hw*1.9; s=position.y*1.9; L=pu.x+t*len*p1.w; col=co.rgb; br=co.a*clamp(pow(1.1/max(w,.01),.55),.22,1.); wp=a; vpu=pu; gl_Position=projectionMatrix*mv; }`,fragmentShader:`uniform float time,gain,slow; varying float s,L; varying vec3 col,wp; varying float br; varying vec4 vpu; varying float vk; float h(vec3 p){ p=fract(p*.3183+.1); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
        void main(){ float g=exp(-2.*s*s); float I=br*g; float dust=h(floor(wp*.55+vec3(time*3.,time*1.3,-time*2.))+floor(s*3.)); I*=.86+.5*smoothstep(.93,1.,dust);
        if(vpu.y>.5){ float x=mod(L-time*900.*slow+vpu.w*.5,vpu.w)-vpu.w*.5; float pk=exp(-x*x/(2.*vpu.z*vpu.z)); I=I*(.62+0.*pk)+br*g*pk*2.6; }
        vec3 c=col*I+vec3(1.)*pow(I,3.)*.28*g; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
        }`});let s=this.bmesh=new le(t,this.bm);s.frustumCulled=!1,s.renderOrder=5,this.s.add(s)}spots(){let t=this.sg=new La;t.setAttribute("position",new ve([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),t.setIndex([0,1,2,0,2,3]),this.sa={};for(let[i,s]of[["c",4],["co",4]]){let r=new $s(new Float32Array(1200*s),s);t.setAttribute(i,r),this.sa[i]=r}t.instanceCount=0,this.sm=new ci({transparent:!0,depthWrite:!1,blending:Fa,uniforms:{gain:{value:1}},vertexShader:"attribute vec4 c,co; varying vec2 u; varying vec4 k; void main(){ u=position.xy; k=co; vec4 m=viewMatrix*vec4(c.xyz,1.); m.xyz+=normalize(-m.xyz)*7.; m.xy+=u*c.w; gl_Position=projectionMatrix*m; }",fragmentShader:`uniform float gain; varying vec2 u; varying vec4 k; void main(){ float r=length(u); float g=exp(-r*r*22.)*1.3+exp(-r*r*5.)*.22*(1.-r); if(r>1.) discard; vec3 c=k.rgb*g*k.a+vec3(1.)*exp(-r*r*60.)*k.a*k.a*.7; gl_FragColor=vec4(c*gain,1.);
        #include <colorspace_fragment>
      }`});let e=new le(t,this.sm);e.frustumCulled=!1,e.renderOrder=6,this.s.add(e)}gizmo(){let t=this.gz=new Je;this.gm=new Zn({color:16238080,toneMapped:!1}),this.rg=new le(new kr(1,.012,8,90),this.gm),this.rg.rotation.x=Math.PI/2,this.hd=new le(new Ci(5.5,20,14),this.gm),this.arm=new le(new Bn(1,.8,1.2),this.gm),this.hit=new le(new Ci(17,8,6),new Zn({visible:!1})),t.add(this.rg,this.hd,this.arm,this.hit),t.visible=!1,this.s.add(t);let e=this.tg=new Je,i=new Zn({visible:!1});this.tb=new le(new Ci(10,22,16),this.gm),this.tu=new le(new Do(8,20,20),this.gm),this.tu.position.y=62;let s=new le(new bs(1.4,1.4,48,8),this.gm);s.position.y=30,this.hb=new le(new Ci(20,8,6),i),this.hu=new le(new Ci(20,8,6),i),this.hu.position.y=62,e.add(this.tb,this.tu,s,this.hb,this.hu),e.visible=!1,this.s.add(e),this.hv=new le(this.rg.geometry,new Zn({color:16777215,transparent:!0,opacity:.35,toneMapped:!1})),this.hv.rotation.x=Math.PI/2,this.hv.visible=!1,this.s.add(this.hv)}rad(t){if(t.type==="slide")return t.p.L/2+90;let[e,i]=ts(t.at?.k==="holder"?"holder":t.type);return Math.min(170,Math.max(e,i)/2+16)}label(t){let e=this.labels.get(t.id);if(e&&e.text===t.label)return e.m;e&&(e.m.material.map.dispose(),e.m.material.dispose(),e.m.removeFromParent());let i=document.createElement("canvas"),s=i.getContext("2d"),r='700 44px "B612 Mono", monospace',a=String(t.label).slice(0,18);s.font=r;let o=Math.ceil(s.measureText(a).width)+44;i.width=o,i.height=72,s.fillStyle="#0a0b0d",s.fillRect(0,0,o,72),s.fillStyle="rgba(255,255,255,.14)",s.fillRect(0,0,o,3),s.fillRect(0,69,o,3),s.font=r,s.textBaseline="middle",s.fillStyle="#ece9e0",s.fillText(a,22,39);let l=new _s(i);l.colorSpace=gn,l.anisotropy=8;let c=13,h=new le(new Zi(o/72*c,c),new Zn({map:l,toneMapped:!1,color:13619151}));return h.userData.w=o/72*c,this.s.add(h),this.labels.set(t.id,{text:t.label,m:h}),h}sync(){let t=new Set;for(let e of w.els){t.add(e.id);let i=this.parts.get(e.id);if(i&&(i.userData.type!==e.type||i.userData.stale)&&(i.removeFromParent(),i=null),i||(i=Ef(e),i.userData.id=e.id,i.userData.hitbox.userData.id=e.id,this.parts.set(e.id,i),this.group.add(i)),Rf(i,e),i.userData.stale){i.removeFromParent(),this.parts.delete(e.id),this.sync();return}this.label(e)}for(let[e,i]of this.parts)t.has(e)||(i.removeFromParent(),this.parts.delete(e));for(let[e,i]of this.labels)t.has(e)||(i.m.removeFromParent(),this.labels.delete(e));this.layout(),this.need=this.shadow=!0}layout(){let t=Math.round(this.orbit?.getAzimuthalAngle()/(Math.PI/2)||0)*Math.PI/2,e=[Math.round(Math.sin(t)),Math.round(Math.cos(t))],i=this.cam.position.distanceTo(this.orbit?.target||new es),s=Vt(i/900,.8,1.7);for(let a of w.els){let o=this.labels.get(a.id);if(!o)continue;if(a.at&&a.at.k!=="holder"||a.type==="holder"&&Mn(w.els,a.id)){o.m.visible=!1;continue}let l=this.parts.get(a.id),c=l?.userData.slide?l.userData.slide(a):0,h=a.type==="slide"?(a.p.L+130)/2-215:0,u=Math.cos(a.a*ee),d=Math.sin(a.a*ee),[f,p]=ts(a.at?"holder":a.type),y=f+2*h,g=Math.abs(u*e[0]+d*e[1])*y/2+Math.abs(-d*e[0]+u*e[1])*p/2+5+6.5*s;o.m.position.set(a.x+u*c+e[0]*g,1.2,a.y+d*c+e[1]*g),o.m.scale.setScalar(s),o.m.rotation.set(-Math.PI/2,0,t,"YXZ"),o.m.rotation.set(0,0,0),o.m.rotation.order="YXZ",o.m.rotation.y=t,o.m.rotation.x=-Math.PI/2,o.m.visible=this.showLabels!==!1}let r=w.el(w.sel);if(this.tg.visible=r?.type==="robot"&&!cn.has(r.id),this.tg.visible){let a=Si(r);this.tg.position.set(a.x,a.y+12,a.z)}if(this.gz.visible=!!r&&r.at?.k!=="robot",this.gz.visible){let a=this.rad(r);this.gz.position.set(r.x,2,r.y),this.gz.rotation.y=-r.a*ee,this.rg.scale.set(a,a,a*.8),this.hd.position.set(a,2,0),this.hit.position.set(a,4,0),this.arm.scale.set(a-6,1,1),this.arm.position.set((a-6)/2,0,0),this.arm.visible=ge[r.type].emit||a<40}}light(t){let e=t.open.beams,i=Math.min(e.length,this.cap),{p0:s,p1:r,ga:a,co:o,pu:l}=this.ba,c=0,h=w.els.some(y=>y.type==="nd"&&y.p.od>6)?1e-17:3e-10,u=w.env.eyes;for(let y=0;y<i;y++){let m=e[y],g=m.r0,_=Vt(.115*(Math.log10(g.P)+9.2),.03,1);if(g.kind==="thz"&&(_=.2),g.P<h)continue;if(u&&Au(g.lam)){if(g.kind==="thz"||g.lam>820||g.P<.002)continue;_*=.22}let[S,v,b]=Is(g.lam),M=F+g.v,x=M+g.vs*m.L,T=Math.sqrt(g.lam*1e-6*g.zR/Math.PI),I=g.kind==="thz"?.62:1;g.coh.includes(":")&&/:\d+$/.test(g.coh)&&g.bw===10&&(_*=.3),s.setXYZW(c,g.x,M,g.y,m.L),r.setXYZW(c,m.x2,x,m.y2,m.n),a.setXYZW(c,g.z,g.zR,T*I,0),o.setXYZW(c,S,v,b,_),l.setXYZW(c,g.gl,g.tau?1:0,g.kind==="thz"?16:11,3747),c++}this.bg.instanceCount=c;for(let y of[s,r,a,o,l])y.needsUpdate=!0;let{c:d,co:f}=this.sa,p=0;for(let y of t.open.spots){if(p>=1180)break;if(y.lam>2e4||y.P<1e-8||y.tag==="p0"||u&&Au(y.lam))continue;let m=Vt(.12*(Math.log10(y.P)+8),.03,.9)*(y.el.type==="card"?1.1:y.tag==="det"?.9:.55),[g,_,S]=Is(y.lam);d.setXYZW(p,y.x+(y.front?y.nx:-y.nx)*1.2,F+y.v,y.y+(y.front?y.ny:-y.ny)*1.2,Vt(y.w*5+7,9,34)),f.setXYZW(p,g,_,S,y.lam>414&&t.open.spots.length>25&&y.el.type==="card"?m*.6:m),p++}this.sg.instanceCount=p,d.needsUpdate=f.needsUpdate=!0,this.need=!0,this.pulsed=w.els.some(y=>["fs","amp","qsw"].includes(y.type)&&!y.off)&&this.slow,this.moving=w.els.some(y=>y.type==="chopper")}resize(){let t=this.c.clientWidth,e=this.c.clientHeight;if(!t||!e)return;this.r.setPixelRatio(this.pr),this.r.setSize(t,e,!1),this.cam.aspect=t/e,this.cam.fov=2*Math.atan(Qh*e/2)/ee;let{l:i,r:s,t:r,b:a}=this.pad,o=(s-i)/2,l=(a-r)/2;this.cam.setViewOffset(t,e,o,l,t,e),this.cam.updateProjectionMatrix(),this.bm.uniforms.px.value=Qh,this.need=!0}look(t,e,i,s,r=!1,a=!1){let o=Math.max(200,this.c.clientWidth-this.pad.l-this.pad.r),l=Math.max(160,this.c.clientHeight-this.pad.t-this.pad.b),c=r?.001:.8,h=Math.max((i+(r?0:s*.12))/(Qh*o),(r?s:s*.74+80)/(Qh*l))+(r?0:s*.22),u=new es(t,r?0:34,e),d=new es(t,Math.cos(c)*h+34,e+Math.sin(c)*h);if(a||matchMedia("(prefers-reduced-motion: reduce)").matches){this.cam.position.copy(d),this.orbit.target.copy(u),this.orbit.update(),this.anim=null,this.need=!0,this.layout();return}this.anim={t:0,p0:this.cam.position.clone(),p1:d,q0:this.orbit.target.clone(),q1:u}}ndc(t){let e=this.c.getBoundingClientRect();return new it((t.clientX-e.left)/e.width*2-1,-(t.clientY-e.top)/e.height*2+1)}onTable(t,e=0){this.ray.setFromCamera(this.ndc(t),this.cam);let i=new Rn(new es(0,1,0),-e),s=new es;return this.ray.ray.intersectPlane(i,s)?{x:s.x,y:s.z}:null}pick(t){if(this.ray.setFromCamera(this.ndc(t),this.cam),this.tg.visible){let s=this.ray.intersectObjects([this.hb,this.hu])[0];if(s)return{tool:s.object===this.hu?"up":"flat"}}if(this.gz.visible&&this.ray.intersectObject(this.hit).length)return{handle:!0};let e=this.ray.intersectObjects([...this.parts.values()].map(s=>s.userData.hitbox)),i=e.find(s=>s.object.userData.id===w.sel);return i&&w.el(w.sel).at?.k==="rack"?{id:w.sel,p:i.point}:e.length?{id:e[0].object.userData.id,p:e[0].point}:null}onWall(t,e,i){this.ray.setFromCamera(this.ndc(t),this.cam);let s=this.cam.getWorldDirection(new es).setY(0);if(s.lengthSq()<1e-6)return null;let r=new Rn().setFromNormalAndCoplanarPoint(s.normalize(),new es(e,0,i)),a=new es;return this.ray.ray.intersectPlane(r,a)?a.y:null}project(t,e,i=F){let s=new es(t,i,e).project(this.cam),r=this.c.getBoundingClientRect();return[(s.x+1)/2*r.width+r.left,(1-s.y)/2*r.height+r.top,s.z]}beamAt(t,e=9){let i=null;for(let s of w.ev.open.beams){if(s.L<1||s.r0.P<3e-10)continue;let[r,a,o]=this.project(s.r0.x,s.r0.y,F+s.r0.v),[l,c,h]=this.project(s.x2,s.y2,F+s.r0.v+s.r0.vs*s.L);if(o>1||h>1)continue;let u=l-r,d=c-a,f=u*u+d*d||1,p=Vt(((t.clientX-r)*u+(t.clientY-a)*d)/f,0,1),y=Math.hypot(t.clientX-r-p*u,t.clientY-a-p*d);y<e&&(!i||y<i.d-1.5||Math.abs(y-i.d)<=1.5&&s.r0.P>i.b.r0.P)&&(i={b:s,t:p,d:y})}return i}hover(t){if(this.hid===t)return;this.hid=t;let e=w.el(t);if(this.hv.visible=!!e&&t!==w.sel,e){let i=this.rad(e)-6;this.hv.position.set(e.x,1.5,e.y),this.hv.scale.set(i,i,i)}this.need=!0}frame(t){if(this.anim){let s=this.anim;s.t=Math.min(1,s.t+t/.7);let r=1-(1-s.t)**3;this.cam.position.lerpVectors(s.p0,s.p1,r),this.orbit.target.lerpVectors(s.q0,s.q1,r),s.t>=1&&(this.anim=null),this.need=!0}this.orbit.update();let e=this.pulsed||this.moving;if(!this.need&&!e)return!1;if(this.need&&this.layout(),this.time+=t,this.bm.uniforms.time.value=this.time,this.moving){for(let s of w.els)if(s.type==="chopper"){let r=this.parts.get(s.id);r?.userData.spin&&(r.userData.spin.rotation.x+=t*(.5+s.p.f/700))}}this.shadow&&(this.r.shadowMap.needsUpdate=!0,this.shadow=!1),this.need=!1;let i=performance.now();return this.r.render(this.s,this.cam),this.speed(t,performance.now()-i),!0}speed(t){t>.2||(this.av=(this.av??.02)*.95+t*.05,this.cnt=(this.cnt||0)+1,this.cnt>90&&this.av>(this.pr>1.2?.026:.036)&&this.pr>.75&&(this.pr=Math.max(.75,this.pr*.82),this.cnt=0,this.av=.02,this.resize()))}};function vg(n){let t=document.createElement("canvas");t.width=t.height=144;let e=new dl({canvas:t,antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),i=new Xs,s=new Pn(24,1,10,3e3),r={};e.setSize(144,144,!1),e.toneMapping=Oa;let a=new Vr(e);i.environment=a.fromScene(new fl,.04).texture,i.environmentIntensity=1.1;let o=new Ia(16777215,2.4);o.position.set(200,500,300),i.add(o,new Ca(16777215,5595248,1.2));for(let l of n){let c={id:"t",type:l,x:0,y:0,a:0,p:{...ge[l].def,...l==="glass"?{d:25}:l==="retro"?{pos:30}:{}}},h=Ef(c);h.rotation.y=-.62,i.add(h);let[u,d]=ts(l),f=l==="robot"?262:l==="slide"?175:l==="rack"?118:l==="siwafer"?84:Math.max(u*.52,d*.5,47),p=l==="robot"?175:l==="siwafer"?88:l==="rack"?72:0;s.position.set(f*1.4,60+f*2.1,f*4.6),p&&(s.position.y+=p*.3),s.lookAt(l==="robot"?70:0,p||l==="slide"?p:l==="fs"||l==="amp"?45:50,0),e.render(i,s),r[l]=t.toDataURL(),i.remove(h)}return a.dispose(),e.dispose(),e.forceContextLoss?.(),r}var Ya={};Il(Ya,{$:()=>ze,$$:()=>rs,QUERY:()=>ru,answer:()=>Yf,beamTip:()=>ou,checkSteps:()=>Zf,dock:()=>Es,draw:()=>Jf,esc:()=>Ke,guide:()=>$a,ic:()=>Oi,inspector:()=>As,live:()=>au,mark:()=>Sl,mobile:()=>xi,numRow:()=>bl,pads:()=>Bi,picker:()=>ar,redrawRes:()=>lu,save:()=>Ml,setTab:()=>lr,sheet:()=>or,shelf:()=>wl,toast:()=>Se,ui:()=>sn,wireRow:()=>su});var vl={};Il(vl,{FITS:()=>Vf,HUES:()=>If,STAGES:()=>xl,beamWafer:()=>eu,cur:()=>Qe,doFit:()=>Wf,drawCam:()=>Uf,drawLock:()=>kf,drawMeter:()=>Of,drawResults:()=>Gf,drawSa:()=>Df,drawScan:()=>zf,drawScope:()=>Lf,drawSpec:()=>Ff,keepResult:()=>_l,lk:()=>Ie,param:()=>qa,peak:()=>nu,ph:()=>ln,randn:()=>Ln,resultsCsv:()=>Hf,scanner:()=>Wt,scopeTrace:()=>Mg,si:()=>De,spectrumData:()=>Ag,spm:()=>be,startScan:()=>yl,stepLock:()=>Nf,stepScan:()=>Bf,stopScan:()=>Ts,toPs:()=>wg,xOf:()=>Kn,zeroOf:()=>Sg});var Ln=()=>Math.sqrt(-2*Math.log(1-Math.random()))*Math.cos(2*Math.PI*Math.random());function De(n,t,e=3){if(!Number.isFinite(n))return"\u2013";let i=Math.abs(n);if(i<1e-16)return"0 "+t;let s=Vt(Math.floor(Math.log10(i)/3+1e-9),-5,2),r=(n/10**(3*s)).toPrecision(e);return(r.includes("e")?String(Number(r)):r)+" "+{"-5":"f","-4":"p","-3":"n","-2":"\xB5","-1":"m",0:"",1:"k",2:"M"}[s]+t}var YM=n=>{let t=n.toPrecision(2);return t.includes("e")&&n>=1e3?t.replace(/e\+?(\d+)/,(e,i)=>" \xD7 10"+[...i].map(s=>"\u2070\xB9\xB2\xB3\u2074\u2075\u2076\u2077\u2078\u2079"[s]).join("")):String(+(+t).toFixed(2))},Pe={a:"#ffd84a",b:"#5fd4ff",grid:"rgba(170,200,220,.13)",txt:"#9fb2be",keep:"#8295a3",hot:"#ff7a5c"};function rr(n){let t=Math.min(devicePixelRatio||1,2),e=n.clientWidth,i=n.clientHeight;(n.width!==Math.round(e*t)||n.height!==Math.round(i*t))&&(n.width=Math.round(e*t),n.height=Math.round(i*t));let s=n.getContext("2d");return s.setTransform(t,0,0,t,0,0),s.clearRect(0,0,e,i),s.font='12px "B612 Mono", monospace',s.lineJoin="round",[s,e,i]}var ns=(n,t,e,i)=>{n.fillStyle=Pe.txt,n.font="13px B612, sans-serif",n.textAlign="center",i.split(`
`).forEach((s,r,a)=>n.fillText(s,t/2,e/2+(r-(a.length-1)/2)*19+4)),n.textAlign="left"},ml={a:null,b:null};var ZM=()=>{let n=1/0;for(let t of["a","b"])for(let e of w.ev.det[w.inst.scope[t]]?.hits||[])e.r.tau&&(n=Math.min(n,e.r.gl));return n/tn*1e-15},Qe={scope:null,mark:null,scan:null};function Mg(n,t,e){let i=w.ev.det[n];if(!i||!wn(i.el))return null;let s=i.el,r=w.ev.choppers,a=e/t,o=1/(2*Math.PI*vr(s)),l=Math.exp(-a/o),c=Us(s,w.env),h=new Float32Array(t),u=Math.min(400,Math.ceil(6*o/a)+2),d=Math.random(),f=Math.random(),p=i.v[i.v.length-1],y=i.hits.filter(b=>b.r.tau),m=y[0]?.r.rep,g=1/m;if(y.length&&e<12*g&&s.type==="fast"){let M=Math.sqrt(_r(s,0,1e6,w.env)*vr(s)*1.57),x=ZM()-e*.12;for(let T=0;T<t;T++){let I=T*a,P=0;for(let D of y){let O=(I-(D.r.gl/tn*1e-15-x))%g;O<0&&(O+=g),O<14*11e-11&&(P+=D.r.P*Nu(s,D.r.lam)/m*O/(11e-11*11e-11)*Math.exp(-O/11e-11))}h[T]=Vt(P+M*Ln()+4e-4*Ln(),-10,10)}return h}let _=_r(s,Math.max(...i.v)/2,2e3,w.env),S=Math.sqrt(_*Math.min(vr(s)*1.57,.5/a)),v=Math.sqrt(1e-13*4e3*6)*Math.max(...i.v)*Ln();for(let b=-u;b<t;b++){let M=b*a,x=0;r.forEach((I,P)=>{((M*I.p.f+.02+(P?f:0))%1+1)%1<.5&&(x|=1<<P)});let T=i.v[x];p=T+(p-T)*l,!(b<0)&&(h[b]=Vt(p+c*(1+.35*Math.cos(2*Math.PI*(100*M+d)))+28e-5*Math.sin(2*Math.PI*(50*M+f))+v+S*Ln(),-10,10))}return h}function Lf(n){let[t,e,i]=rr(n),s=w.inst.scope,r=Math.max(200,Math.round(e)),a=e/10,o=i/8;t.strokeStyle=Pe.grid,t.lineWidth=1,t.beginPath();for(let c=1;c<10;c++)t.moveTo(Math.round(c*a)+.5,0),t.lineTo(Math.round(c*a)+.5,i);for(let c=1;c<8;c++)t.moveTo(0,Math.round(c*o)+.5),t.lineTo(e,Math.round(c*o)+.5);t.stroke(),t.strokeStyle="rgba(170,200,220,.3)",t.beginPath(),t.moveTo(0,i/2),t.lineTo(e,i/2),t.stroke();let l=!1;for(let[c,h]of[["b","vb"],["a","va"]]){let u=s[c]?Mg(s[c],r,s.tdiv*10):null;if(!u){ml[c]=null;continue}if(l=!0,s.avg&&ml[c]?.length===r)for(let m=0;m<r;m++)u[m]=ml[c][m]+(u[m]-ml[c][m])*.06;ml[c]=u;let d=0;if(s.ac){for(let m of u)d+=m;d/=r}t.strokeStyle=Pe[c],t.lineWidth=1.5,t.shadowColor=Pe[c],t.shadowBlur=5,t.beginPath();for(let m=0;m<r;m++){let g=Vt(i*(s.ac?.5:.875)-(u[m]-d)/s[h]*o,-4,i+4);m?t.lineTo(m*e/r,g):t.moveTo(0,g)}t.stroke(),t.shadowBlur=0;let f=1e9,p=-1e9;for(let m of u)m<f&&(f=m),m>p&&(p=m);t.fillStyle=Pe[c];let y=`${c.toUpperCase()} ${De(p-f,"V")} p-p${p>9.98?"  too much light":""}`;t.fillText(y,8,c==="a"?16:32)}if(l&&Qe.scope!=null){t.strokeStyle="rgba(255,255,255,.45)",t.lineWidth=1,t.beginPath();for(let h of[Qe.scope,Qe.mark])h!=null&&(t.moveTo(h*e,0),t.lineTo(h*e,i));t.stroke(),t.fillStyle="#fff";let c=Qe.mark!=null&&Math.abs(Qe.mark-Qe.scope)>.004?"\u0394t "+De(Math.abs(Qe.scope-Qe.mark)*s.tdiv*10,"s"):"t "+De(Qe.scope*s.tdiv*10,"s");t.fillText(c,Vt(Qe.scope*e+7,4,e-92),i-8)}l||ns(t,e,i,`Choose a photodiode for channel A.
If there is none, take one from the shelf.`)}var Pf={y:null,key:""};function Df(n){let[t,e,i]=rr(n),s=w.inst.sa,r=w.ev.det[s.a];if(!r||!wn(r.el))return ns(t,e,i,"Choose a photodiode.");let a=56,o=22,l=e-a-8,c=i-o-6,h=1,u=5,d=Math.round(l),f=x=>Math.max(1,x*.012),p=br(w.ev,s.a,w.env),y=Us(r.el,w.env),m=[],g=r.v.reduce((x,T)=>x+T,0)/r.v.length;w.ev.choppers.forEach((x,T)=>{let I=0,P=0,D=r.v.length/2;r.v.forEach((O,k)=>k>>T&1?I+=Vt(O+y,-10,10)/D:P+=Vt(O+y,-10,10)/D);for(let O=1;O<16;O+=2)m.push([x.p.f*O,Math.abs(I-P)*Math.SQRT2/Math.PI/O/Math.sqrt(1+(x.p.f*O/vr(r.el))**2)])}),m.push([50,2e-4],[150,7e-5],[250,3e-5]),y&&m.push([100,.35*y*.707],[200,.1*y],[300,.04*y],[400,.02*y]);let _=new Float64Array(d);for(let x=0;x<d;x++){let T=10**(h+(u-h)*x/d),I=f(T),P=_r(r.el,p,T,w.env,g);P*=Math.max(.05,1+.55*Ln()*Math.sqrt(Math.min(1,40/Math.sqrt(T))));for(let[D,O]of m){let k=(T-D)/I;Math.abs(k)<4&&(P+=O*O/I*Math.exp(-k*k))}_[x]=Math.sqrt(P)}if(Pf.y?.length===d)for(let x=0;x<d;x++)_[x]=Math.exp(Math.log(Pf.y[x])*.72+Math.log(_[x])*.28);Pf.y=_;let S=Math.ceil(Math.log10(Math.max(..._))+.1),v=Math.floor(Math.log10(Math.min(..._))-.1),b=x=>6+c*(S-Math.log10(x))/(S-v),M=x=>a+l*(Math.log10(x)-h)/(u-h);t.strokeStyle=Pe.grid,t.fillStyle=Pe.txt,t.font='11px "B612 Mono", monospace',t.beginPath();for(let x=h;x<=u;x++)t.moveTo(M(10**x),6),t.lineTo(M(10**x),6+c),t.textAlign="center",t.fillText(x<3?10**x:10**(x-3)+"k",Math.min(M(10**x),e-14),i-7);for(let x=v;x<=S;x++)t.moveTo(a,b(10**x)),t.lineTo(e-8,b(10**x)),t.textAlign="right",(S-v<7||(S-x)%2===0)&&t.fillText(De(10**x,"V",1),a-4,b(10**x)+4);t.stroke(),t.textAlign="right",t.fillStyle="#d5e0e6",t.fillText("V/\u221AHz, against Hz",e-12,18),t.textAlign="left",t.strokeStyle=Pe.a,t.lineWidth=1.3,t.beginPath();for(let x=0;x<d;x++)x?t.lineTo(a+x,b(_[x])):t.moveTo(a,b(_[0]));t.stroke()}var Ie={X:0,n:0,hist:[],last:0,m:null};function Nf(n){let t=w.inst.lock,e=Ie.m=zl(w.ev,t,w.env);if(!e){Ie.hist.length=0;return}let i=Math.exp(-n/t.tau);Ie.X=e.X+(Ie.X-e.X)*i,Ie.n=Ie.n*i+Math.sqrt(1-i*i)*e.s*Ln(),Ie.ph=(Ie.ph||0)+n*2*Math.PI*Math.min(Math.abs((e.f+25)%50-25),3)*.7,Ie.out=Ie.X+Ie.n+e.pick*Math.cos(Ie.ph+.6),Ie.hist.push(Ie.out),Ie.hist.length>420&&Ie.hist.shift()}function kf(n){let[t,e,i]=rr(n);if(!Ie.m)return ns(t,e,i,w.els.some(h=>h.type==="chopper")?`Choose a photodiode for input A
and a chopper as reference.`:`The lock-in needs a chopper in the beam
to know the rhythm of the signal.`);let s=Ie.hist,r=Math.min(...s),a=Math.max(...s),o=Math.max((a-r)*.6,Math.abs(Ie.out)*.004,1e-9),l=(r+a)/2,c=64;t.fillStyle=Pe.a,t.font='700 34px "B612 Mono", monospace',t.fillText(De(Ie.out,"V",4),12,42),t.font='12px "B612 Mono", monospace',t.fillStyle=Pe.txt,t.fillText(`noise ${De(Math.hypot(Ie.m.s,Ie.m.pick),"V",2)}`,12,60),t.textAlign="right",t.fillText(`S/N ${YM(Math.abs(Ie.m.X)/Math.hypot(Ie.m.s,Ie.m.pick))}`,e-10,60),t.fillText(`ref ${Ie.m.f} Hz`,e-10,20),t.textAlign="left",t.strokeStyle=Pe.grid,t.beginPath();for(let h=0;h<=3;h++){let u=c+8+(i-c-16)*h/3;t.moveTo(0,u),t.lineTo(e,u)}t.stroke(),t.strokeStyle=Pe.a,t.lineWidth=1.4,t.beginPath(),s.forEach((h,u)=>{let d=e*u/420,f=c+8+(i-c-16)*(.5-(h-l)/(2*o));u?t.lineTo(d,f):t.moveTo(d,f)}),t.stroke()}var ln={key:"",n:0,rate:0,im:null,t:0};function JM(n,t,e,i){let s=n.hits.map(d=>[d.r.P,d.s,d.v,d.r.lam,d.r.mask?.B,d.r.mask?.d,d.r.mask?.a,d.r.mask?.n,d.r.opl].map(f=>(f||0).toPrecision(6))).join()+i,r=performance.now();s!==ln.key&&(ln.key=s,ln.n=0,ln.im=new Float32Array(e*e),ln.t=r);let a=2*i/e,o=0,l=new Float64Array(e*e);t.forEach((d,f)=>{o+=d,l[f]=o}),ln.rate=o*a*a/(198645e-21/n.hits[0].r.lam)*1;let c=Math.min(.3,(r-ln.t)/1e3);ln.t=r;let h=ln.rate*c,u=h>60?Math.round(h+Math.sqrt(h)*Ln()):(()=>{let d=Math.exp(-h),f=1,p=0;do p++,f*=Math.random();while(f>d);return p-1})();u=Math.min(u,5e3);for(let d=0;d<u;d++){let f=Math.random()*o,p=0,y=e*e-1;for(;p<y;){let m=p+y>>1;l[m]<f?p=m+1:y=m}ln.im[p]++}return ln.n+=u,ln.im}var gl=null,Cf=(()=>{let n=new Uint8Array(1024),t=[[0,4,8,20],[.15,25,20,90],[.35,110,20,120],[.55,215,45,70],[.75,250,140,30],[.92,255,230,90],[1,255,255,245]];for(let e=0;e<256;e++){let i=e/255,s=1;for(;t[s][0]<i;)s++;let r=(i-t[s-1][0])/(t[s][0]-t[s-1][0]);for(let a=0;a<3;a++)n[e*4+a]=t[s-1][a+1]+r*(t[s][a+1]-t[s-1][a+1])}return n})();function Uf(n){let[t,e,i]=rr(n),s=w.ev.det[w.inst.cam.d];if(!s||s.el.type!=="cam")return ns(t,e,i,"Put a beam camera on the table.");if(!s.hits.length)return ns(t,e,i,"No light on the camera.");let r=132,a=6/s.el.p.exp,o=Np(s.hits,a,r,r),l=0,c=null;s.el.p.mode==="One photon at a time"&&(o=JM(s,o,r,a),c=ln.n);for(let S of o)S>l&&(l=S);gl||=document.createElement("canvas"),gl.width=gl.height=r;let h=gl.getContext("2d"),u=h.createImageData(r,r);for(let S=0;S<r*r;S++){let v=Math.min(255,o[S]/l*255|0)*4;u.data[S*4]=Cf[v],u.data[S*4+1]=Cf[v+1],u.data[S*4+2]=Cf[v+2],u.data[S*4+3]=255}h.putImageData(u,0,0);let d=Math.min(i,e-116);t.imageSmoothingEnabled=!0,t.drawImage(gl,0,0,d,d),t.strokeStyle="rgba(255,255,255,.55)";let f=[5,2,1,.5,.2,.1].find(S=>S/(2*a)*d<d*.42)||.1;t.beginPath(),t.moveTo(10,d-12),t.lineTo(10+f/(2*a)*d,d-12),t.stroke(),t.fillStyle="#fff",t.fillText(f+" mm",10,d-18);let p=s.hits.reduce((S,v)=>v.r.P>S.r.P?v:S),y=d+12,m=2*a/r,g=0,_=0;for(let S=0;S<r;S++)for(let v=0;v<r;v++)_+=o[S*r+v];if(t.fillStyle=Pe.txt,(c===null?[["w",De(pe(p.r)*.001,"m")],["power",De(_*m*m,"W")],["beams",s.hits.length]]:[["photons",c],["per second",ln.rate>2e5?"too many":ln.rate<10?ln.rate.toFixed(1):Math.round(ln.rate)]]).forEach(([S,v],b)=>{t.fillStyle=Pe.txt,t.fillText(S,y,20+b*40),t.fillStyle="#eef3f5",t.fillText(v,y,37+b*40)}),i>150){t.strokeStyle=Pe.a,t.beginPath();for(let S=0;S<r;S++){let v=o[(r/2|0)*r+S]/l,b=i-6-v*Math.min(50,i-140);S?t.lineTo(y+S*(e-y-6)/r,b):t.moveTo(y,b)}t.stroke()}}function Ff(n){let[t,e,i]=rr(n),s=w.inst.spec,r=w.ev.det[s.d];if(!r||!ks(r.el))return ns(t,e,i,"Put a spectrometer on the table.");if(!r.hits.length)return ns(t,e,i,"No light in the spectrometer.");let a=s.l0,o=s.l1;if(s.zoom){let _=r.hits.reduce((v,b)=>b.r.P>v.r.P?b:v).r,S=_.tau>1e5||!_.tau&&ge[r.el.type].res<.1?ge[r.el.type].res<.1?1:12:_.tau?Math.max(12,940*(_.lam/800)**2/_.tau*2.2*1):12;a=_.lam-S,o=_.lam+S}let l=Math.min(900,Math.round(e)),c=kp(r.hits,a,o,l,ge[r.el.type].res),h=0,u=0;c.forEach((_,S)=>{_>h&&(h=_,u=S)}),be.now={l0:a,l1:o,S:c,n:l};let d=i-20,f=e/l,p=_=>a+(o-a)*(_+.5)/l,y=()=>{t.fillStyle=Pe.txt,t.strokeStyle=Pe.grid,t.lineWidth=1;let _=[.1,.2,.5,1,2,5,10,20,50,100,200].find(S=>(o-a)/S<e/62);for(let S=Math.ceil(a/_)*_;S<o;S+=_){let v=(S-a)/(o-a)*e;t.beginPath(),t.moveTo(v,0),t.lineTo(v,d),t.stroke(),t.fillText(+S.toFixed(1),Vt(v-11,0,e-30),i-5)}},m=be.ref&&Math.abs(be.ref.l0-a)<1e-6&&be.ref.n===l?be.ref.S:null,g=m?s.mode:"";if(g==="abs"||g==="ratio"){let _=Math.max(...m),S=Array.from(c,(x,T)=>m[T]<_*.02?NaN:g==="abs"?-Math.log10(Math.max(x/m[T],1e-5))+.0015*Ln():x/m[T]*(1+.003*Ln()));be.y=S;let v=Math.max(g==="abs"?1:1.05,...[...S,...be.hold?.mode===g?be.hold.y:[]].filter(Number.isFinite).map(x=>x*1.08)),b=x=>6+(d-10)*(1-Math.max(-.02,x)/v);y(),t.fillStyle=Pe.txt;for(let x=1;x<=4;x++){let T=v*x/5;t.beginPath(),t.moveTo(0,b(T)),t.lineTo(e,b(T)),t.stroke(),t.fillText(T.toFixed(2),3,b(T)-3)}let M=(x,T)=>{t.strokeStyle=T,t.lineWidth=1.6,t.beginPath();let I=!1;x.forEach((P,D)=>{if(!Number.isFinite(P)){I=!1;return}I?t.lineTo(D*f,b(P)):t.moveTo(D*f,b(P)),I=!0}),t.stroke()};be.hold?.mode===g&&be.hold.n===l&&M(be.hold.y,Pe.keep),M(S,Pe.a)}else{for(let _=0;_<l;_++){let S=c[_]/h,[v,b,M]=Is(p(_));t.fillStyle=`rgb(${v*255|0},${b*255|0},${M*255|0})`,S>.004&&t.fillRect(_*f,d-S*(d-22),Math.max(1,f),S*(d-22))}y(),be.y=null}if(t.fillStyle="#eef3f5",be.cur!=null){let _=Vt(Math.floor(be.cur*l),0,l-1);t.strokeStyle="rgba(255,255,255,.5)",t.beginPath(),t.moveTo(_*f,0),t.lineTo(_*f,d),t.stroke();let S=`${p(_).toFixed(o-a<40?2:0)} nm${be.y?"  "+(g==="abs"?"A = ":"R = ")+(Number.isFinite(be.y[_])?be.y[_].toFixed(3):"\u2013"):""}`;t.fillText(S,Vt(_*f+6,4,e-t.measureText(S).width-6),16)}else g||t.fillText(`peak ${p(u).toFixed(o-a<40?2:1)} nm`,8,16)}var be={ref:null,hold:null,now:null,cur:null,y:null};function Of(n){let[t,e,i]=rr(n),s=w.ev.det[w.inst.meter.d];if(!s)return ns(t,e,i,"Put a power meter on the table.");let r=br(w.ev,w.inst.meter.d),a=wn(s.el),o=r*(1+6e-4*Ln())+(a?0:2e-8*Ln());Ie.pm=(Ie.pm??o)+(o-(Ie.pm??o))*.25,t.fillStyle=Pe.a,t.font=`700 ${Math.min(46,e/7.5)}px "B612 Mono", monospace`,t.textAlign="center",t.fillText(De(Math.max(0,Ie.pm),a?"V":"W",4),e/2,i/2+6);let l=Math.max(1e-9,Ie.pm),c=Vt((Math.log10(l)+9)/9,0,1);t.fillStyle=Pe.grid,t.fillRect(16,i-26,e-32,6),t.fillStyle=Pe.a,t.fillRect(16,i-26,(e-32)*c,6),t.fillStyle=Pe.txt,t.font='11px "B612 Mono", monospace',["1 nW","1 \xB5W","1 mW","1 W"].forEach((h,u)=>{t.textAlign=u===0?"left":u===3?"right":"center",t.fillText(h,16+(e-32)*u/3,i-7)}),t.textAlign="left"}var Wt={run:null,view:"time",keep:[],cursor:null},Sg=n=>n.zero??(w.el(n.el)?.type==="retro"?50:w.el(n.el)?.type==="slide"?w.el(n.el).p.L/2:0),xl=["retro","piezo","slide"],wg=(n,t)=>(n.rev?-1:1)*2*(n.fac||1)*(t-Sg(n))*(n.k==="pz"?.001:1)/tn/1e3;function qa(n,t){return n?t==="a"?{k:t,label:"Angle",unit:"\xB0",min:-360,max:360,step:.1}:ge[n.type].params.find(e=>e.k===t&&!e.opts)||null:null}function KM(n,t){if(t.src==="lock"){let s=zl(n,w.inst.lock,w.env);return s?(s.X+s.s*Ln()+s.pick*Math.cos(6.28*Math.random()))*(t.flip?-1:1):0}let e=n.det[t.d];if(!e)return 0;if(e.el.type==="cam"&&t.spot)return Lu(e.hits,.25)*(1+.004*Ln());let i=br(n,t.d,w.env);return wn(e.el)?i+Math.sqrt(_r(e.el,i,3,w.env)*8)*Ln():Math.max(0,i*(1+.0015*Ln())+2e-8*Ln())}function yl(){let n=w.inst.scan,t=w.el(n.el),e=qa(t,n.k);if(!t||!e)return"Choose a part and what to move.";if(n.src==="lock"&&!zl(w.ev,w.inst.lock,w.env))return"The lock-in has no signal: choose its input and its reference.";if(n.src==="dc"&&!w.ev.det[n.d])return"Choose the detector to record.";if(!(n.n>2)||n.a===n.b)return"Give a start and an end that are different.";let i=Math.min(4e3,Math.round(n.n)),s=Array.from({length:i},(o,l)=>n.a+(n.b-n.a)*l/(i-1));n.loop&&s.push(...s.slice().reverse());let r=w.els.find(o=>o.type==="film"||o.type==="magnet")||eu(),a=w.els.find(o=>o.type==="wafer");if(n.rev=n.ps&&["pos","pz"].includes(n.k)&&jM(t,n.k),t.type==="slide"&&n.ps){let o=Tg(t,n.k);n.fac=o?Math.abs(o)*tn*500:1,n.rev=o<0}else delete n.fac;return t.type==="magnet"&&(t.M=-1,w.set(t.id,"H",n.a)),w.fit=null,Wt.view="time",Wt.cursor=null,w.scan={q:{...n},el:n.el,k:n.k,xs:s,x:[],y:[],done:!1,back:QM(t,n.k),unit:e.unit,label:e.label,film:r?.p.film,wafer:eu()?.label,d:a?.p.d,src:{...Object.assign({},...w.els.filter(o=>["led","etalon","wafer"].includes(o.type)).map(o=>o.p))},humid:w.env.humid,yu:n.src==="lock"||wn(w.ev.det[n.d].el)?"V":"W",ps:n.ps&&xl.includes(t.type)&&["pos","pz"].includes(n.k),lab:s.length*(n.src==="lock"?5*w.inst.lock.tau:.05)},Wt.run=w.scan,Wt.acc=0,null}function jM(n,t){return Tg(n,t)<0}var eu=()=>w.els.find(n=>n.type==="siwafer"&&n.info?.dt!==void 0&&n.info)||w.els.find(n=>n.type==="siwafer"&&n.at?.k==="holder");function Tg(n,t){let e=w.els.find(l=>["film","eo","siwafer"].includes(l.type)&&l.info?.dt!==void 0);if(!e)return 0;let i=n.p[t],s=l=>(n.p[t]=l,ro(w.els,w.env),e.info?.dt),r=s(i),a=s(i+(t==="pz"?1:.01));if(s(i),r===void 0||a===void 0)return 0;let o=(a-r)/(t==="pz"?1:.01);return Math.abs(o)<1e-4?0:o}var QM=(n,t)=>t==="a"?n.a:n.p[t];function Bf(n){let t=Wt.run;if(!t)return;let e=w.el(t.el);if(!e){Ts();return}Wt.acc+=Math.min(n,.1)*Math.max(45,t.xs.length/(t.q.fast?5:6.5));let i=performance.now();for(;Wt.acc>=1&&t.x.length<t.xs.length;){Wt.acc--;let s=t.xs[t.x.length];if(t.k==="a"?w.put(e,"a",s):e.p[t.k]=s,ge[e.type].change?.(e),t.x.push(s),t.y.push(KM(ro(w.els,w.env),t.q)),performance.now()-i>14){Wt.acc=Math.min(Wt.acc,2);break}}w.dirty=!0,t.x.length>=t.xs.length&&Ts(!0)}function Ts(n){let t=Wt.run;if(!t)return;Wt.run=null;let e=w.el(t.el);t.done=!!n,e&&w.set(t.el,t.k,t.back),w.emit("scan")}var Kn=(n,t)=>n.ps?wg({...n.q,zero:w.inst.scan.zero??n.q.zero},t):t;function Ag(n){let t=n.x.map(a=>Kn(n,a)),e=n.y;if(n.film&&n.ps){let a=t.findIndex(o=>o>.25);e=e.slice(Math.max(0,a)),e=e.slice(1).map((o,l)=>o-e[l])}let i=yp(t,e),s=n.ps?4:i.f.at(-1),r=i.f.findIndex(a=>a>s);return{x:i.f.slice(1,r>0?r:void 0),y:i.A.slice(1,r>0?r:void 0)}}function zf(n){let[t,e,i]=rr(n),s=w.scan;if(!s||!s.x.length)return ns(t,e,i,`The recorder moves one thing
and writes down what the detector says.
Press Start.`);let r=Wt.view==="freq",a=[...Wt.keep.map(b=>[b,Pe.keep]),[s,Pe.a]].filter(([b])=>b.yu===s.yu&&b.ps===s.ps&&b.unit===s.unit).map(([b,M])=>({...r?Ag(b):{x:b.x.map(T=>Kn(b,T)),y:b.y},col:M})),o=1/0,l=-1/0,c=1/0,h=-1/0;if(!r&&Wt.run){let b=Kn(s,s.q.a),M=Kn(s,s.q.b);o=Math.min(b,M),l=Math.max(b,M)}for(let b of a)for(let M=0;M<b.x.length;M++)b.x[M]<o&&(o=b.x[M]),b.x[M]>l&&(l=b.x[M]),b.y[M]<c&&(c=b.y[M]),b.y[M]>h&&(h=b.y[M]);r&&(c=0),h-c<1e-30&&(h=c+(Math.abs(c)||1)*.1);let u=(h-c)*.08;h+=u,r||(c-=u);let d=58,f=24,p=e-d-8,y=i-f-8,m=b=>d+(b-o)/(l-o)*p,g=b=>8+y*(1-(b-c)/(h-c));Wt.map={x0:o,x1:l,L:d,W:p,y0:c,y1:h};let _=(b,M,x)=>{let T=(M-b)/x,I=10**Math.floor(Math.log10(T)),P=T/I;return(P<1.5?1:P<3.5?2:P<7.5?5:10)*I};t.strokeStyle=Pe.grid,t.fillStyle=Pe.txt,t.lineWidth=1,t.font='11px "B612 Mono", monospace';let S=_(o,l,e/70),v=_(c,h,Math.max(2,y/38));t.beginPath();for(let b=Math.ceil(o/S)*S;b<=l+1e-12;b+=S)t.moveTo(m(b),8),t.lineTo(m(b),8+y),t.textAlign="center",t.fillText(+b.toFixed(6)+"",Math.min(m(b),e-14),i-9);if(!r)for(let b=Math.ceil(c/v)*v;b<=h;b+=v)t.moveTo(d,g(b)),t.lineTo(e-8,g(b)),t.textAlign="right",t.fillText(Math.abs(b)<v*1e-6?"0":De(b,s.yu,2),d-5,g(b)+4);t.stroke(),t.textAlign="right",t.fillStyle="#d5e0e6",t.fillText(r?s.ps?"THz":"1/"+s.unit:s.ps?"ps":s.unit,e-10,20),t.textAlign="left",r&&(t.save(),t.translate(14,i/2+24),t.rotate(-Math.PI/2),t.fillText("amplitude",0,0),t.restore()),t.save(),t.beginPath(),t.rect(d,0,p+6,i),t.clip();for(let b of a)t.strokeStyle=b.col,t.lineWidth=b.col===Pe.a?1.6:1.2,t.beginPath(),b.x.forEach((M,x)=>x?t.lineTo(m(M),g(b.y[x])):t.moveTo(m(M),g(b.y[x]))),t.stroke();if(!r&&w.fit?.curve&&(t.strokeStyle=Pe.hot,t.lineWidth=1.6,t.setLineDash([5,4]),t.beginPath(),w.fit.curve.forEach(([b,M],x)=>x?t.lineTo(m(Kn(s,b)),g(M)):t.moveTo(m(Kn(s,b)),g(M))),t.stroke(),t.setLineDash([])),Wt.cursor!=null){let b=Vt(Wt.cursor,o,l),M=a.at(-1),x=0;M.x.forEach((P,D)=>{Math.abs(P-b)<Math.abs(M.x[x]-b)&&(x=D)}),t.strokeStyle="rgba(255,255,255,.5)",t.beginPath(),t.moveTo(m(M.x[x]),8),t.lineTo(m(M.x[x]),8+y),t.stroke(),t.fillStyle="#fff";let T=`${+M.x[x].toFixed(3)} ${r?s.ps?"THz":"":s.ps?"ps":s.unit}${r?"":"  "+De(M.y[x],s.yu)}`,I=t.measureText(T).width;if(t.fillText(T,Vt(m(M.x[x])+6,d,e-I-12),20),Qe.scan!=null&&Math.abs(Qe.scan-Wt.cursor)>(l-o)*.004){t.strokeStyle=Pe.hot,t.beginPath(),t.moveTo(m(Qe.scan),8),t.lineTo(m(Qe.scan),8+y),t.stroke(),t.fillStyle=Pe.hot;let P=`\u0394 ${+Math.abs(Wt.cursor-Qe.scan).toPrecision(4)} ${r?s.ps?"THz":"1/"+s.unit:s.ps?"ps":s.unit}`;t.fillText(P,Vt(m(M.x[x])+6,d,e-t.measureText(P).width-12),36)}}t.restore()}var If=["#338ced","#e76624","#00a888","#d28e05","#e24d8b","#0aac23","#9887ef","#eb6263"];function _l(){let n=w.scan;if(!n?.done)return"The scan was stopped.";let t=eu();return(w.results||=[]).push({name:t?.label||"No wafer",what:t?.p.film||"",x:n.x.map(e=>+Kn(n,e).toPrecision(7)),y:n.y.map(e=>+e.toPrecision(5)),unit:n.ps?"ps":n.unit,yu:n.yu}),w.results.length>24&&w.results.shift(),null}function Gf(n){let[t,e,i]=rr(n),s=(w.results||[]).slice(-8);if(!s.length)return ns(t,e,i,`Here you find one curve for each wafer.
The robot adds it after each scan,
or press Add the last scan.`);let r=s.at(-1).unit,a=s.filter(p=>p.unit===r),o=1/0,l=-1/0;for(let p of a)o=Math.min(o,p.x[0],p.x.at(-1)),l=Math.max(l,p.x[0],p.x.at(-1));let c=10,h=e-122,u=p=>c+(p-o)/(l-o||1)*h,d=(i-30)/a.length,f=[1,2,5,10,20,50,100,200,.5,.2,.1,.05,.02,.01,.005,.002,.001].sort((p,y)=>p-y).find(p=>(l-o)/p<h/48)||500;t.font='11px "B612 Mono", monospace',t.lineWidth=1,t.strokeStyle=Pe.grid,t.fillStyle=Pe.txt,t.textAlign="center",t.beginPath();for(let p=Math.ceil(o/f)*f;p<=l+1e-9;p+=f)t.moveTo(u(p),6),t.lineTo(u(p),i-22),t.fillText(+p.toFixed(5)+"",Math.max(u(p),14),i-8);t.stroke(),t.textAlign="left",t.fillText(r,c+h+8,i-8),a.forEach((p,y)=>{let m=Math.min(...p.y),g=Math.max(...p.y),_=b=>8+d*y+(d-8)*(1-(b-m)/(g-m||1)),S=w.results.indexOf(p);t.strokeStyle=If[S%8],t.lineWidth=2,t.lineJoin="round",t.beginPath(),p.x.forEach((b,M)=>M?t.lineTo(u(b),_(p.y[M])):t.moveTo(u(b),_(p.y[M]))),t.stroke();let v=8+d*y+d/2;t.fillStyle=If[S%8],t.fillRect(c+h+8,v-11,8,8),t.fillStyle="#d5e0e6",t.fillText(p.name.slice(0,12),c+h+21,v-3),d>26&&(t.fillStyle=Pe.txt,t.fillText((p.what||"").slice(0,13),c+h+21,v+11))})}var Hf=()=>{let n=w.results||[],t=Math.max(...n.map(e=>e.x.length));return n.map(e=>`${e.name} (${e.unit}),${e.name} (${e.yu})`).join(",")+`
`+Array.from({length:t},(e,i)=>n.map(s=>`${s.x[i]??""},${s.y[i]??""}`).join(",")).join(`
`)};function bg(n,t,e){let i=[t,...t.map((s,r)=>t.map((a,o)=>r===o?a+e[o]:a))].map(s=>[s,n(s)]);for(let s=0;s<500;s++){i.sort((h,u)=>h[1]-u[1]);let r=t.length,a=t.map((h,u)=>i.slice(0,r).reduce((d,f)=>d+f[0][u],0)/r),o=i[r],l=h=>{let u=a.map((d,f)=>d+h*(o[0][f]-d));return[u,n(u)]},c=l(-1);if(c[1]<i[0][1]){let h=l(-2);i[r]=h[1]<c[1]?h:c}else if(c[1]<i[r-1][1])i[r]=c;else{let h=l(c[1]<o[1]?-.5:.5);h[1]<Math.min(c[1],o[1])?i[r]=h:i=i.map((u,d)=>d?(()=>{let f=u[0].map((p,y)=>(p+i[0][0][y])/2);return[f,n(f)]})():u)}if(Math.abs(i.at(-1)[1]-i[0][1])<1e-13*Math.abs(i[0][1]))break}return i.sort((s,r)=>s[1]-r[1]),i[0][0]}var tS=n=>{let t=1/(1+.3275911*Math.abs(n)),e=1-((((1.061405429*t-1.453152027)*t+1.421413741)*t-.284496736)*t+.254829592)*t*Math.exp(-n*n);return n<0?-e:e},Vf={blade:"Blade (beam radius)",fringes:"Fringes (period)",pulse:"Pulse (length)",decay:"Decay (two times)",index:"Refractive index",loop:"Coercive field"};function Wf(n){let t=w.scan;if(!t||!t.done)return"Record a scan first.";let e=t.x,i=t.y,s=e.length,r=Math.max(...i),a=Math.min(...i),o=null;if(n==="blade"){if(r-a<.5*r)return"The blade must cross the whole beam.";let l=i.findIndex((f,p)=>p&&(f-(r+a)/2)*(i[0]-(r+a)/2)<0),c=(f,p)=>p[2]+p[3]*.5*(1-tS(Math.SQRT2*(f-p[0])/p[1])),h=Math.abs(e[s-1]-e[0]),u=bg(f=>e.reduce((p,y,m)=>p+((i[m]-c(y,f))/r)**2,0),[e[Math.max(0,l)],h/8,a,r-a],[h/20,h/20,r/50,r/50]),d=Math.abs(u[1]);o={kind:n,w:d,text:`w = ${De(d*.001,"m")} at the blade`,curve:e.map(f=>[f,c(f,u)])}}if(n==="fringes"){let l=(r+a)/2,c=[],h=i[0]>l;for(let m=1;m<s;m++){let g=l+(h?-1:1)*(r-a)*.12;if(h?i[m]<g:i[m]>g){h=!h;let _=m;for(;_>0&&(i[_]-l)*(i[_-1]-l)>0;)_--;c.push(e[_-1]+(e[_]-e[_-1])*(l-i[_-1])/(i[_]-i[_-1]||1))}}if(c.length<3)return"Fewer than two fringes in this scan: make it longer.";let u=2*(c.at(-1)-c[0])/(c.length-1),d=(r-a)/2,f=(m,g)=>g[2]+g[3]*Math.cos(2*Math.PI*(m-g[1])/g[0]),p=bg(m=>e.reduce((g,_,S)=>g+((i[S]-f(_,m))/d)**2,0),[u,e[i.indexOf(r)],l,d],[u*.01,u*.05,d*.1,d*.1]);u=Math.abs(p[0]);let y=t.k==="pz"||t.k==="pos";o={kind:n,period:u,text:`period ${u.toPrecision(4)} ${t.unit}${y?`, so \u03BB = 2 \xD7 ${u.toPrecision(4)} = ${(2*u*(t.k==="pz"?1e3:1e6)).toFixed(0)} nm`:""}`,curve:e.map(m=>[m,f(m,p)])}}if(n==="pulse"){if(!t.ps)return"This needs a scan of the delay.";let l=e.map(v=>Kn(t,v)*1e3),c=Math.abs(l[1]-l[0]),h=800/299.792,u=Math.max(1,Math.round(h/c)),d=i.map((v,b)=>{let M=0,x=0;for(let T=-u;T<=u;T++)if(i[b+T]!==void 0){let I=1-Math.abs(T)/(u+1);M+=I*i[b+T],x+=I}return M/x}),f=Math.max(4,s*.04|0),p=[...d.slice(0,f),...d.slice(-f)].sort((v,b)=>v-b)[f],y=Math.max(...d),m=(y+p)/2;if(y<p*1.6)return"No clear peak: check that the arms are equal.";let g=d.map((v,b)=>v>m?b:-1).filter(v=>v>=0),_=Math.abs(l[g.at(-1)]-l[g[0]])+c,S=Math.sqrt(Math.max(1,_*_-(h*.8)**2))/Math.SQRT2;o={kind:n,tau:S,ratio:r/p,text:`pulse ${S.toFixed(0)} fs, peak : flat = ${(r/p).toFixed(1)} : 1`,curve:e.map((v,b)=>[v,d[b]])}}if(n==="decay"){if(!t.ps)return"This needs a scan of the delay.";let l=e.map(y=>Kn(t,y)),c=Math.abs(r)>=Math.abs(a)?1:-1,h=i.indexOf(c>0?r:a),u=l[h],d=l.map((y,m)=>y>=u?m:-1).filter(y=>y>=0);if(d.length<10)return"Scan further after time zero.";let f=null,p=r-a;for(let y=.2;y<12;y*=1.12)for(let m=y*2.5;m<400;m*=1.5){let g=0,_=0,S=0,v=0,b=0;for(let P of d){let D=l[P]-u,O=Math.exp(-D/y),k=Math.exp(-D/m);g+=O*O,_+=O*k,S+=k*k,v+=O*i[P],b+=k*i[P]}let M=g*S-_*_,x=(v*S-b*_)/M,T=(g*b-_*v)/M,I=0;for(let P of d){let D=l[P]-u;I+=(i[P]-x*Math.exp(-D/y)-T*Math.exp(-D/m))**2}(!f||I<f.e)&&(f={e:I,a:y,b:m,c1:x,c2:T})}o={kind:n,t1:f.a,t2:f.b,text:`${f.a.toPrecision(2)} ps, and a slow part ${f.b>60?"longer than 50 ps":"of "+f.b.toPrecision(2)+" ps"}`,curve:d.map(y=>[e[y],f.c1*Math.exp(-(l[y]-u)/f.a)+f.c2*Math.exp(-(l[y]-u)/f.b)])}}if(n==="index"){let l=Wt.keep.filter(d=>d.ps&&!d.d).at(-1);if(!l)return"First record a scan without sample and press Keep.";if(!t.d)return"This scan has no sample in it.";let c=d=>{let f=0;d.y.forEach((_,S)=>{Math.abs(_)>Math.abs(d.y[f])&&(f=S)});let p=d.y[f-1]??0,y=d.y[f],m=d.y[f+1]??0,g=(p-m)/(2*(p-2*y+m)||1);return Kn(d,d.x[f])+g*(Kn(d,d.x[1])-Kn(d,d.x[0]))},h=c(t)-c(l),u=1+.299792*h/t.d;o={kind:n,n:u,text:`\u0394t = ${h.toFixed(2)} ps, so n = 1 + c\xB7\u0394t/d = ${u.toFixed(2)}`}}if(n==="loop"){let l=(r+a)/2,c=[];for(let u=1;u<s;u++)(i[u]-l)*(i[u-1]-l)<0&&c.push(e[u]);if(c.length<2)return"The film does not flip in this range.";let h=Math.abs(c.at(-1)-c[0])/2;o={kind:n,H:h,text:`coercive field ${h.toFixed(1)} mT`}}return w.fit=o,w.emit("scan"),null}var nu=n=>{let t=w.ev.det[n];return t?Vt(Math.max(...t.v)+Us(t.el,w.env),0,10):0};var ze=(n,t=document)=>t.querySelector(n),rs=(n,t=document)=>[...t.querySelectorAll(n)],Ke=n=>String(n).replace(/[&<>"]/g,t=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"})[t]),eS={undo:"M9 7L4 12l5 5M4 12h10a6 6 0 010 12",redo:"M15 7l5 5-5 5M20 12H10a6 6 0 000 12",light:"M9 20h6M10 23h4M12 2a7 7 0 00-4 12.700V17h8v-2.300A7 7 0 0012 2z",eye:"M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 100 6 3 3 0 000-6z",cube:"M12 2l9 5v10l-9 5-9-5V7zM3 7l9 5 9-5M12 12v10",more:"M5 12h.01M12 12h.01M19 12h.01",x:"M5 5l14 14M19 5L5 19",trash:"M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14",copy:"M8 8h12v12H8zM4 16V4h12",power:"M12 3v9M6.500 7a8 8 0 1011 0",aim:"M12 2v5M12 17v5M2 12h5M17 12h5M12 8a4 4 0 100 8 4 4 0 000-8z",turn:"M20 5v6h-6M19 11a8 8 0 10-1 6",list:"M4 6h16M4 12h16M4 18h16",check:"M4 12.500l5 5L20 6.500",book:"M4 4h6a3 3 0 012 1 3 3 0 012-1h6v15h-6a3 3 0 00-2 1 3 3 0 00-2-1H4zM12 5v15",box:"M3 8l9-5 9 5v8l-9 5-9-5zM3 8l9 5 9-5",wave:"M2 12h4l2-7 4 14 3-9 2 4h5",play:"M7 4v17l12-8.500z",up:"M12 20V5M6 11l6-6 6 6",plus:"M12 5v15M4.500 12.500h15",knob:"M12 4a8 8 0 100 16 8 8 0 000-16zM12 4v6"},Oi=n=>`<svg viewBox="0 0 24 26" aria-hidden="true"><path d="${eS[n]}"/></svg>`,sn={view:null,tab:"guide",sheet:null,thumbs:{}},xi=()=>innerWidth<860,nS=ii.get("-set",{});sn.done=new Set(nS.done||[]);var iS=()=>ii.set("-set",{done:[...sn.done],seen:1});function Se(n){let t=ze("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(Se.t),Se.t=setTimeout(()=>t.classList.remove("on"),3200)}var sS=n=>Math.max(0,Math.min(6,Math.ceil(-Math.log10(n)-1e-9))),qf=(n,t)=>String(+n.toFixed(sS(t.step)));function bl(n,t,e){let i=n.stage||n.fine;return`<div class="row" data-k="${e}"><label for="f-${e}">${Ke(n.label)}</label><span class="val"><input id="f-${e}" inputmode="decimal" value="${qf(t,n)}" autocomplete="off"><i>${Ke(n.unit||"")}</i></span>${i?`<div class="jog" tabindex="0" role="slider" aria-label="${Ke(n.label)}" aria-valuemin="${n.min}" aria-valuemax="${n.max}" aria-valuenow="${t}"><span></span></div>`:`<input class="sl" type="range" min="0" max="1000" value="${Math.round((t-n.min)/(n.max-n.min)*1e3)}" aria-label="${Ke(n.label)}">`}</div>`}function su(n,t,e,i){let s=ze("input:not(.sl)",n),r=ze(".sl",n),a=ze(".jog",n),o=null,l=(h,u)=>{h=Vt(Math.round(h/t.step)*t.step,t.min,t.max),i(+h.toFixed(7),u),c()},c=()=>{let h=e();document.activeElement!==s&&(s.value=qf(h,t)),r&&document.activeElement!==r&&(r.value=(h-t.min)/(t.max-t.min)*1e3),r&&r.style.setProperty("--p",(h-t.min)/(t.max-t.min)*100+"%"),a&&(a.firstChild.style.backgroundPositionX=h/t.step*1.5%3e3+"px",a.setAttribute("aria-valuenow",h))};if(s.addEventListener("change",()=>{let h=parseFloat(s.value.replace(",","."));w.mark(),Number.isFinite(h)&&l(h),s.blur(),c()}),s.addEventListener("keydown",h=>{h.key==="Enter"&&s.blur(),(h.key==="ArrowUp"||h.key==="ArrowDown")&&(h.preventDefault(),l(e()+(h.key==="ArrowUp"?1:-1)*t.step*(h.shiftKey?10:1)),s.value=qf(e(),t))}),s.addEventListener("focus",()=>s.select()),r&&(r.addEventListener("pointerdown",()=>w.mark()),r.addEventListener("input",()=>l(t.min+r.value/1e3*(t.max-t.min)))),a){let h=0,u=0;a.addEventListener("pointerdown",f=>{w.mark(),a.setPointerCapture(f.pointerId),h=f.clientX,u=e(),o=1}),a.addEventListener("pointermove",f=>{if(!o)return;let p=f.clientX-h,y=Math.abs(p);l(u+Math.sign(p)*(y<40?y:40+(y-40)**1.7/3+(y-40))*t.step*(f.shiftKey?10:1)*.7)});let d=()=>o=null;a.addEventListener("pointerup",d),a.addEventListener("pointercancel",d),a.addEventListener("wheel",f=>{f.preventDefault(),l(e()+(f.deltaY<0?1:-1)*t.step)},{passive:!1}),a.addEventListener("keydown",f=>{let p={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[f.key];p&&(f.preventDefault(),f.stopPropagation(),l(e()+p*t.step*(f.shiftKey?10:1)))})}return c(),c}var An=(n,t,e,i)=>`<label class="pick"><span>${i}</span><select data-s="${n}">${t.map(([s,r])=>`<option value="${Ke(s)}"${String(s)===String(e)?" selected":""}>${Ke(r)}</option>`).join("")}</select></label>`,rS=()=>({sel:w.sel,P:n=>br(w.ev,n),p:(n,t)=>w.el(n)?.p[t],el:n=>w.el(n)||{x:1e9,y:1e9,p:{},a:0},hits:n=>w.ev.det[n]?.hits||[],peak:nu,has:n=>w.els.some(t=>t.type===n),anyHit:n=>Object.values(w.ev.det).some(t=>t.el.type===n&&t.hits.length),moved:n=>{let t=w.el(n),e=w.preset.find(i=>i.id===n);return t&&e&&(Math.abs(t.a-e.a)>1||Math.hypot(t.x-e.x,t.y-e.y)>3)},scan:w.scan,results:w.results,at:n=>w.el(n)?.at,on:n=>w.el(n)?.on?.id,riders:n=>w.els.filter(t=>t.on?.id===n).length,fit:w.fit,photons:ln.n,held:!!be.hold,env:w.env,inst:w.inst,flag:w.flags,time:(performance.now()-w.t0)/1e3});function $a(){let n=jn.find(i=>i.id===w.exp)||jn.at(-1),t=jn.indexOf(n),e=jn[t+1];ze("#guide").innerHTML=`<h2>${Ke(n.name)}</h2><p class="in">${n.intro}</p>${n.steps.length?`<ol class="steps">${n.steps.map((i,s)=>`<li data-i="${s}" class="${w.done?.has(s)?"ok":""}"><span class="ck">${Oi("check")}</span><div>${i.t}${i.ask?`<form class="ask" data-q="${s}">${i.ask.opts?`<select aria-label="Your answer"><option value="">Choose\u2026</option>${i.ask.opts.map(r=>`<option>${r}</option>`).join("")}</select>`:`<input inputmode="decimal" autocomplete="off" aria-label="Your answer"><i>${i.ask.unit}</i>`}<button class="btn">Check</button></form>`:""}${i.hint?`<details><summary>Hint</summary><p>${i.hint}</p></details>`:""}</div></li>`).join("")}</ol>`:'<button class="btn" data-go="parts">Open the shelf</button>'}${n.see?`<div class="see"><h3>What to take away</h3><p>${n.see}</p>${n.course?`<p class="course">In your courses: ${n.course}.</p>`:""}</div>`:""}<div class="foot">${n.steps.length?'<button class="btn" data-again>Set the table again</button>':""}${e?`<button class="btn hi" data-next="${e.id}">Next: ${Ke(e.name)}</button>`:""}</div>`}function Yf(n){let t=jn.find(a=>a.id===w.exp),e=+n.dataset.q,i=t.steps[e].ask,s=n.elements[0].value,r=i.opts?s:parseFloat(s.replace(",","."));if(s===""||!i.opts&&!Number.isFinite(r))return Se(i.opts?"Choose an answer first.":"Write a number first.");i.ok(r)?(w.flags["a"+e]=1,Se(i.yes||"Right.")):Se(i.no||"Not yet. Look at the measurement again.")}function Zf(){let n=jn.find(r=>r.id===w.exp);if(!n||!n.steps.length||!w.ev)return;let t=rS(),e=w.done||=new Set,i=0;for(;e.has(i);)i++;if(i>=n.steps.length)return;let s=!1;try{s=n.steps[i].ask?!!w.flags["a"+i]:!!n.steps[i].ok(t)}catch{}s&&(e.add(i),ze(`#guide li[data-i="${i}"]`)?.classList.add("ok"),w.t0=performance.now()-(n.steps[i+1],0),w.flags.beam=0,Sl(),e.size===n.steps.length&&(sn.done.add(n.id),iS(),Se(`${n.name}: done`)))}function Sl(){let n=jn.find(i=>i.id===w.exp),t=w.done||new Set,e=0;for(;t.has(e);)e++;rs("#guide li").forEach(i=>i.classList.toggle("now",+i.dataset.i===e))}var ru={q:""};function wl(){let n=ru.q.toLowerCase();ze("#shelf").innerHTML=Ip.map(t=>{let e=Object.entries(ge).filter(([,i])=>i.group===t&&(!n||(i.name+" "+i.info).toLowerCase().includes(n)));return e.length?`<section><h3>${t}</h3><div class="grid">${e.map(([i,s])=>`<button class="part" data-t="${i}" title="${Ke(s.info)}">${sn.thumbs[i]?`<img src="${sn.thumbs[i]}" alt="" draggable="false">`:"<i></i>"}<span>${Ke(s.name)}</span></button>`).join("")}</div></section>`:""}).join("")||'<p class="in">No part with this name.</p>'}var iu=[];function As(){let n=w.el(w.sel),t=ze("#insp");if(iu=[],document.body.classList.toggle("has-sel",!!n),!n){t.innerHTML="";return}let e=ge[n.type],i=["mirror","bs","dich","ito","oap","chirped","piezo","magnet","concave","oxide"].includes(n.type),s=!!n.at,r=e.params.map(a=>a.opts?`<div class="row" data-o="${a.k}">${An(a.k,a.opts.map(o=>[o,a.fmt?a.fmt(o):o]),n.p[a.k],a.label)}</div>`:bl(a,n.p[a.k],a.k)).join("");t.innerHTML=`<header><input class="tape" id="lab-name" value="${Ke(n.label)}" maxlength="18" aria-label="Label of this part" spellcheck="false"><button class="ib" data-x aria-label="Close">${Oi("x")}</button></header><p class="kind">${Ke(e.name)}</p><p class="in">${e.info}</p><div id="live"></div>${sn.panel?.(n)||""}${r}${s?"":bl({label:"Angle",unit:"\xB0",min:-180,max:360,step:.1},n.a,"a")}${s?"":`<div class="xy">${["x","y"].map(a=>`<label>${a}<input data-c="${a}" inputmode="decimal" value="${+n[a].toFixed(2)}"> mm</label>`).join("")}</div>`}
  <div class="acts">${s?'<button class="btn" data-out>Take it out</button>':""}<button class="btn" data-r${s?" hidden":""}>${Oi("turn")}Turn 45\xB0</button>${i?`<label class="btn aim">${Oi("aim")}Aim at\u2026<select data-aim aria-label="Aim the beam at"><option value="">Aim at\u2026</option>${w.els.filter(a=>a.id!==n.id).map(a=>`<option value="${Ke(a.id)}">${Ke(a.label)}</option>`).join("")}</select></label>`:""}${e.emit?`<button class="btn" data-off>${Oi("power")}${n.off?"Turn on":"Turn off"}</button>`:""}<button class="btn" data-dup>${Oi("copy")}Duplicate</button><button class="btn" data-del>${Oi("trash")}Remove</button></div>`,sn.wirePanel?.(n,t,iu),rs(".row[data-k]:not([data-k^=q])",t).forEach(a=>{let o=a.dataset.k,l=o==="a"?{unit:"\xB0",min:-360,max:360,step:.1}:e.params.find(c=>c.k===o);iu.push(su(a,l,()=>o==="a"?n.a:n.p[o],c=>w.set(n.id,o,c)))}),rs("select[data-s]",t).forEach(a=>a.onchange=()=>{w.mark();let o=e.params.find(l=>l.k===a.dataset.s);w.set(n.id,o.k,typeof o.opts[0]=="number"?+a.value:a.value)}),rs("[data-c]",t).forEach(a=>a.onchange=()=>{let o=parseFloat(a.value.replace(",","."));Number.isFinite(o)&&(w.mark(),w.set(n.id,a.dataset.c,Vt(o,-Be.w/2,Be.w/2)))}),ze("#lab-name").onchange=a=>{w.mark(),n.label=a.target.value.trim()||e.name,w.emit("load")},au()}function au(){iu.forEach(o=>o());let n=w.el(w.sel);n&&rs("#insp select[data-s]").forEach(o=>{document.activeElement!==o&&String(n.p[o.dataset.s])!==o.value&&(o.value=String(n.p[o.dataset.s]))});let t=ze("#live");if(!n||!t||!w.ev)return;rs("#insp [data-c]").forEach(o=>{document.activeElement!==o&&(o.value=+n[o.dataset.c].toFixed(2))});let e=[],i=w.ev.open.spots.find(o=>o.el===n),s=n.info,r=w.ev.open.beams.filter(o=>Math.hypot(o.x2-n.x,o.y2-n.y)<60&&w.ev.open.spots.some(l=>l.el===n&&Math.hypot(l.x-o.x2,l.y-o.y2)<1e-6)).sort((o,l)=>l.r0.P-o.r0.P)[0];if(["film","siwafer"].includes(n.type)&&s?.dt!==void 0?e.push(["Pulses",Math.abs(s.dt)<.02?"arrive together":s.dt>0?`probe ${De(s.dt*1e-12,"s")} after pump`:`probe ${De(-s.dt*1e-12,"s")} before pump`],["Pump",`${s.F.toFixed(0)} \xB5J/cm\xB2`],["Overlap",`${(s.over*100).toFixed(0)} %`]):n.type==="film"&&!s&&e.push(["Pulses","needs two beams on the film"]),n.type==="eo"&&e.push(["Probe",s?`${Math.abs(s.dt).toFixed(2)} ps ${s.dt>=0?"after":"before"} THz`:"needs a THz beam and a probe"]),n.type==="bbo"&&s&&e.push(["Blue light",De(s.shg,"W")]),n.type==="magnet"&&e.push(["Magnetisation",`${((n.M??0)*100).toFixed(0)} %`]),n.on&&e.push(["Stands on",Ke(w.el(n.on.id)?.label||"")]),n.at&&e.push(["It is",n.at.k==="rack"?`${Ke(w.el(n.at.id)?.label||"")}, slot ${n.at.slot+1}`:`on ${Ke(w.el(n.at.id)?.label||"")}`]),n.type==="slide"){let o=w.els.filter(l=>l.on?.id===n.id);e.push(["Carries",o.length?o.map(l=>Ke(l.label)).join(", "):"nothing yet"])}if(n.type==="robot"){let o=w.els.find(l=>l.at?.k==="robot"&&l.at.id===n.id);e.push(["Holds",o?Ke(o.label):"nothing"])}(s?.burn||s?.state==="burn")&&e.push(["Careful","the beam is burning it"]),n.type==="fibin"&&e.push(["Light that enters",s?.eta>.001?(s.eta*100).toFixed(1)+" %":s?.eta>1e-9?(s.eta*100).toExponential(1)+" %":"none"]),n.type==="tisa"&&s&&e.push(["Pump absorbed",De(s.pump,"W")],["Amplified",s.gain?"\xD7 "+s.gain.toPrecision(3):"no red beam"]),n.type==="wlg"&&s&&s.state!=="burn"&&e.push(["Pulse energy",De(s.E*1e-6,"J")],["White light",s.state==="white"?"yes":"not intense enough"]),n.type==="opa"&&e.push(["White pulse",s?s.dt===null?"missing":Math.abs(s.dt)<40?"arrives with the pump":`${De(Math.abs(s.dt)*1e-15,"s")} ${s.dt>0?"after":"before"} the pump`:"needs a 400 nm pump"],["Amplified light",s?De(s.out,"W"):"\u2013"]);let a=wn(n);if(ge[n.type].det&&e.push([a?"Voltage":"Light",De(br(w.ev,n.id,a?w.env:null),a?"V":"W")]),["robot","rack","slide","holder"].includes(n.type)){t.innerHTML=e.map(([o,l])=>`<div><span>${o}</span><b>${l}</b></div>`).join("");return}i&&!ge[n.type].emit?(e.push(["Beam here",`w = ${De(i.w*.001,"m")}`]),Math.abs(Eg(n,i))>.3&&e.push(["Off centre",`${Math.abs(Eg(n,i)).toFixed(1)} mm`]),r&&e.push(["From the part before",`${r.L.toFixed(1)} mm`])):ge[n.type].emit||e.push(["Beam here","none"]),t.innerHTML=e.map(([o,l])=>`<div><span>${o}</span><b>${l}</b></div>`).join("")}var Eg=(n,t)=>-(t.x-n.x)*Math.sin(n.a*ee)+(t.y-n.y)*Math.cos(n.a*ee);function ou(n,t){let e=ze("#tip");if(!t){e.hidden=!0;return}w.flags.beam=1;let i={...t.b.r0};Ka(i,t.b.L*t.t);let s=i.kind==="thz",r=Is(i.lam).map(_=>Math.round(_*255)),a=i.J,o=Math.hypot(a[0],a[1]),l=Math.hypot(a[2],a[3]),c=Math.atan2(a[3],a[2])-Math.atan2(a[1],a[0]),h=2*o*l*Math.sin(c),u=.5*Math.atan2(2*o*l*Math.cos(c),o*o-l*l)/ee,d=$r(i),f=s?"THz wave":i.lam>760?"infrared, false colour":i.lam<385?"ultraviolet, false colour":"",p=s?"":Math.abs(h)>.985?"circular":Math.abs(h)>.05?"elliptical":Math.abs(u)<3?"horizontal":Math.abs(Math.abs(u)-90)<3?"vertical":`linear at ${u.toFixed(0)}\xB0`,y="";for(let _=0;_<=36;_++){let S=_/36*6.2832,v=a[0]*Math.cos(S)-a[1]*Math.sin(S),b=a[2]*Math.cos(S)-a[3]*Math.sin(S);y+=`${_?"L":"M"}${(18+v*14).toFixed(1)} ${(18-b*14).toFixed(1)}`}e.innerHTML=`<div class="th"><i style="background:rgb(${r})"></i><b>${s?"1 THz":i.lam.toFixed(0)+" nm"}</b><span>${f}</span></div><dl><dt>Power</dt><dd>${De(i.P,"W")}</dd><dt>Radius w</dt><dd>${De(pe(i)*.001,"m")}</dd><dt>Curvature</dt><dd>${Math.abs(d)>2e4?"flat":(d>0?"opening, ":"closing, ")+De(Math.abs(d)*.001,"m")}</dd>${i.tau&&!s?`<dt>Pulse</dt><dd>${Gi(i).toFixed(0)} fs</dd>`:""}<dt>Travelled</dt><dd>${De(i.gl*.001,"m",4)}</dd>${p?`<dt>Polarisation</dt><dd>${p}</dd>`:""}</dl>${p?`<svg viewBox="0 0 36 36"><circle cx="18" cy="18" r="16"/><path d="${y}Z"/></svg>`:""}`,e.hidden=!1;let m=e.offsetWidth,g=e.offsetHeight;e.style.left=Vt(n.clientX+18,8,innerWidth-m-8)+"px",e.style.top=Vt(n.clientY+18+g>innerHeight?n.clientY-g-14:n.clientY+18,8,innerHeight-g-8)+"px"}var Xf={scope:"Oscilloscope",lock:"Lock-in amplifier",sa:"Spectrum analyser",scan:"Scan recorder",cam:"Beam camera",spec:"Spectrometer",meter:"Power meter",robot:"Wafer results"},is=(...n)=>w.els.filter(t=>n.includes(t.type)||n.includes("pd")&&wn(t)||n.includes("spec")&&ks(t)).map(t=>[t.id,t.label]),ss=(n,t="none")=>[["",t],...n],Pg=[1e-9,2e-9,5e-9,1e-8,2e-8,1e-6,1e-5,2e-5,5e-5,1e-4,2e-4,5e-4,.001,.002,.005,.01],$f=[1e-5,1e-4,.001,.005,.02,.05,.1,.2,.5,1,2],aS=[.003,.01,.03,.1,.3,1,3,10];function Cg(n){if(n==="robot")return'<button class="tg" data-b="addres">Add the last scan</button><button class="tg" data-b="rescsv">Save data</button><button class="tg" data-b="resclear">Clear</button>';let t=w.inst[n];if(n==="scope")return An("a",ss(is("pd")),t.a,"A")+An("va",$f.map(o=>[o,De(o,"V",1)]),t.va,"per div")+An("b",ss(is("pd")),t.b,"B")+An("vb",$f.map(o=>[o,De(o,"V",1)]),t.vb,"per div")+An("tdiv",Pg.map(o=>[o,De(o,"s",1)]),t.tdiv,"time per div")+`<button class="tg" data-b="ac" aria-pressed="${!!t.ac}">AC</button><button class="tg" data-b="avg" aria-pressed="${!!t.avg}">Average</button><button class="tg" data-b="auto">Auto</button>`;if(n==="lock")return An("a",ss(is("pd")),t.a,"Input A")+An("b",ss(is("pd")),t.b,"minus B")+An("ref",ss(is("chopper")),t.ref,"Reference")+An("tau",aS.map(o=>[o,De(o,"s",1)]),t.tau,"Time constant");if(n==="cam")return An("d",ss(is("cam")),t.d,"Camera");if(n==="sa")return An("a",ss(is("pd")),t.a,"Input");if(n==="spec")return An("d",ss(is("spec")),t.d,"Input")+`<button class="tg" data-b="zoom" aria-pressed="${!!t.zoom}">Zoom on the peak</button><button class="tg" data-b="ref" aria-pressed="${!!be.ref}">Set reference</button><button class="tg" data-b="abs" aria-pressed="${t.mode==="abs"}">Absorbance</button><button class="tg" data-b="ratio" aria-pressed="${t.mode==="ratio"}">Ratio</button><button class="tg" data-b="hold" aria-pressed="${!!be.hold}">Hold curve</button>`;if(n==="meter")return An("d",ss(is("meter","pd","cam")),t.d,"Head");let e=w.el(t.el),i=e?[...ge[e.type].params.filter(o=>!o.opts),qa(e,"a")]:[],s=qa(e,t.k),r=[...w.els.some(o=>o.type==="chopper")?[["lock","Lock-in"]]:[],...is("pd","meter","cam").map(([o,l])=>["dc:"+o,l])],a=e&&xl.includes(e.type)&&["pos","pz"].includes(t.k);return`<div class="line">${An("el",ss(w.els.filter(o=>!["block","card","rack","robot","siwafer"].includes(o.type)).map(o=>[o.id,o.label]),"choose"),t.el,"Move")}${An("k",i.map(o=>[o.k,o.label]),t.k,"its")}</div><div class="line">${An("src",r,t.src==="lock"?"lock":"dc:"+t.d,"and record")}<button class="btn hi" data-b="run">${Wt.run?"Stop":"Start"}</button></div><div class="line">${[["a","from"],["b","to"],["n","points"]].map(([o,l])=>`<label class="num"><span>${l}</span><input data-n="${o}" inputmode="decimal" value="${t[o]}"></label>`).join("")}<span class="u">${s?s.unit:""}</span></div><div class="line">${a?`<button class="tg" data-b="ps" aria-pressed="${!!t.ps}">Show as time</button>`:""}<button class="tg" data-b="view" aria-pressed="${Wt.view==="freq"}">Spectrum</button><button class="tg" data-b="keep">Keep</button>${Wt.keep.length?'<button class="tg" data-b="clear">Clear kept</button>':""}${An("fit",[["","Fit\u2026"],...Object.entries(Vf)],"","")}<button class="tg" data-b="csv">Save data</button></div><p class="res" role="status">${Ig()}</p>`}var Ig=()=>w.fit?Ke(w.fit.text):w.scan?w.scan.done?`In a real lab this scan takes ${w.scan.lab>90?(w.scan.lab/60).toFixed(1)+" minutes":w.scan.lab.toFixed(0)+" seconds"}.`:Wt.run?"Recording\u2026":"Stopped.":"";function Es(){let n=w.inst.open;ze("#dockbar").innerHTML=Object.entries(Xf).map(([e,i])=>`<button data-i="${e}" aria-pressed="${n.includes(e)}">${i}</button>`).join("");let t=ze("#dock");rs(".ins",t).forEach(e=>{n.includes(e.dataset.i)||e.remove()});for(let e of n){let i=ze(`.ins[data-i="${e}"]`,t);i||(i=document.createElement("section"),i.className="ins",i.dataset.i=e,i.innerHTML=`<header><h3>${Xf[e]}</h3><button class="ib" data-close aria-label="Close the ${Xf[e].toLowerCase()}">${Oi("x")}</button></header><canvas></canvas><div class="ctl"></div>`,t.append(i),oS(i,e)),ze(".ctl",i).innerHTML=Cg(e)}Bi()}function lu(){let n=ze(".ins[data-i=scan] .res");n&&(n.innerHTML=Ig());let t=ze(".ins[data-i=scan] [data-b=run]");t&&(t.textContent=Wt.run?"Stop":"Start")}var Fi=n=>{let t=ze(`.ins[data-i="${n}"] .ctl`);t&&(t.innerHTML=Cg(n))};function oS(n,t){let e=ze(".ctl",n);if(ze("[data-close]",n).onclick=()=>{w.inst.open=w.inst.open.filter(i=>i!==t),Es()},e.addEventListener("change",i=>{let s=i.target,r=w.inst[t];if(s.dataset.n){let o=parseFloat(s.value.replace(",","."));Number.isFinite(o)&&(r[s.dataset.n]=o),s.value=r[s.dataset.n];return}let a=s.dataset.s;if(a){if(a==="fit"){if(s.value){let o=Wf(s.value);o&&Se(o),Fi("scan")}return}if(t==="scan"){if(a==="src")s.value==="lock"?r.src="lock":(r.src="dc",r.d=s.value.slice(3));else{r[a]=s.value;let o=w.el(r.el);if(a==="el"){let c=o&&ge[o.type].params.find(h=>!h.opts);r.k=c?c.k:"a"}let l=qa(o,r.k);if(l){let c=r.k==="a"?o.a:o.p[r.k],h=l.stage||l.fine?Math.min((l.max-l.min)/2,l.k==="pz"?2:1):0;r.a=+(h?Math.max(l.min,c-h):r.k==="a"?c-10:l.min).toFixed(4),r.b=+(h?Math.min(l.max,c+h):r.k==="a"?c+10:l.max).toFixed(4),r.n=200,r.ps=l.stage&&["retro","slide"].includes(o.type),delete r.flip,delete r.loop,delete r.spot,o.type==="magnet"&&(r.loop=1)}}Fi("scan");return}r[a]=s.value===""?"":isNaN(s.value)?s.value:+s.value,w.emit("inst")}}),e.addEventListener("click",i=>{let s=i.target.closest("[data-b]");if(!s)return;let r=s.dataset.b,a=w.inst[t];if(["ac","avg","zoom","ps"].includes(r)){a[r]=!a[r],s.setAttribute("aria-pressed",a[r]),r==="ps"&&(w.scan&&(w.scan.ps=a.ps&&xl.includes(w.el(w.scan.el)?.type)),Wt.cursor=null);return}if(r==="ref"){if(!w.ev.det[a.d]?.hits.length)return Se("No light in the spectrometer.");be.ref=be.now,be.hold=null,w.flags.ref=1,Se("This light is now the reference."),Fi("spec")}if(r==="abs"||r==="ratio"){if(!be.ref)return Se("First press Set reference, with nothing in the way.");a.mode=a.mode===r?"":r,be.hold=null,Fi("spec")}if(r==="hold"){if(be.hold)be.hold=null;else{if(!be.y)return Se("Hold works on the absorbance or on the ratio.");be.hold={y:be.y.slice(),n:be.now.n,mode:a.mode}}Fi("spec")}if(r==="auto"){for(let[c,h]of[["a","va"],["b","vb"]]){if(!w.ev.det[a[c]])continue;let d=Math.max(nu(a[c]),5e-4);a[h]=$f.find(f=>f*5.5>=d)||2}let o=w.ev.choppers[0]?.p.f;if([a.a,a.b].map(c=>w.ev.det[c]).find(c=>c?.el.type==="fast"&&c.hits[0]?.r.tau)){a.tdiv=2e-9,a.va=a.vb=1,Fi("scope");return}a.tdiv=w.env.lights&&!o?.005:o?Pg.reduce((c,h)=>Math.abs(h*10*o-3)<Math.abs(c*10*o-3)?h:c):.001,Fi("scope")}if(r==="addres"){if(!w.scan?.done)return Se("Record a scan first.");_l();return}if(r==="resclear"){w.results=[];return}if(r==="rescsv"){if(!w.results.length)return Se("No results yet.");Ml("wafers.csv",Hf(),"text/csv");return}if(r==="run"){if(Wt.run)Ts();else{let o=yl();o?Se(o):w.flags.fft=0}lu(),Fi("scan")}if(r==="view"){if(!w.scan?.done)return Se("Record a scan first.");Wt.view=Wt.view==="freq"?"time":"freq",Wt.cursor=null,Wt.view==="freq"&&(w.flags.fft=1),Fi("scan")}if(r==="keep"){if(!w.scan?.done)return Se("Record a scan first.");Wt.keep.push(w.scan),Wt.keep.length>4&&Wt.keep.shift(),w.flags.keep=1,Se("Kept. The next scan is drawn on top of it."),Fi("scan")}if(r==="clear"&&(Wt.keep.length=0,Fi("scan")),r==="csv"){let o=w.scan;if(!o?.x.length)return Se("Record a scan first.");Ml("scan.csv",`${o.label} (${o.unit})${o.ps?",delay (ps)":""},signal (${o.yu})
`+o.x.map((l,c)=>`${l}${o.ps?","+Kn(o,l).toFixed(5):""},${o.y[c]}`).join(`
`),"text/csv")}}),t==="scope"||t==="spec"){let i=ze("canvas",n),s=r=>{let a=i.getBoundingClientRect();return Vt((r.clientX-a.left)/a.width,0,1)};i.style.cursor="crosshair",i.style.touchAction="none",i.addEventListener("pointerdown",r=>{t==="scope"?Qe.mark=Qe.scope=s(r):be.cur=s(r)}),i.addEventListener("pointermove",r=>{t==="scope"?Qe.scope=s(r):be.cur=s(r)}),i.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&(t==="scope"?Qe.scope=null:be.cur=null)})}if(t==="scan"){let i=ze("canvas",n),s=r=>{let a=Wt.map;if(!a||!w.scan)return;let o=i.getBoundingClientRect();Wt.cursor=a.x0+(r.clientX-o.left-a.L)/a.W*(a.x1-a.x0)};i.style.touchAction="none",i.addEventListener("pointermove",s),i.addEventListener("pointerdown",r=>{s(r),Qe.scan=Wt.cursor}),i.addEventListener("pointerleave",r=>{r.pointerType==="mouse"&&(Wt.cursor=null)})}}var lS={robot:Gf,sa:Df,scope:Lf,cam:Uf,spec:Ff,meter:Of,lock:kf,scan:zf};function Jf(n){if(w.inst.open.includes("lock")&&Nf(n),!(xi()&&sn.sheet!=="inst"))for(let t of w.inst.open){let e=ze(`.ins[data-i="${t}"] canvas`);e?.clientWidth&&lS[t](e)}}function Ml(n,t,e="application/json"){let i=document.createElement("a");i.href=URL.createObjectURL(new Blob([t],{type:e})),i.download=n,i.click(),setTimeout(()=>URL.revokeObjectURL(i.href),2e3)}function Rg(n){let t=Bl(n.map(h=>({...h})),{}),e=1e9,i=-1e9,s=1e9,r=-1e9;for(let h of n){let[u]=ts(h.type);e=Math.min(e,h.x-u/2),i=Math.max(i,h.x+u/2),s=Math.min(s,h.y-40),r=Math.max(r,h.y+40)}n.length||(e=-700,i=700,s=-400,r=400);let a=Math.max(i-e,(r-s)*1.7)*1.06,o=a/1.7,l=(e+i)/2,c=(s+r)/2;return`<svg viewBox="${l-a/2} ${c-o/2} ${a} ${o}" aria-hidden="true">${n.map(h=>{let[u,d]=ts(h.type);return`<rect x="${-u/2}" y="${-d/2}" width="${Math.max(u*(u>100?1:.4),12)}" height="${d}" transform="translate(${h.x} ${h.y}) rotate(${h.a})"/>`}).join("")}${t.beams.filter(h=>h.r0.P>(n.some(u=>u.type==="nd"&&u.p.od>6)?1e-16:1e-7)&&h.L>1).map(h=>`<line x1="${h.r0.x.toFixed(0)}" y1="${h.r0.y.toFixed(0)}" x2="${h.x2.toFixed(0)}" y2="${h.y2.toFixed(0)}" stroke="${h.r0.bw===10&&!h.r0.depth?"#fff":`rgb(${Is(h.r0.lam).map(u=>u*255|0)})`}" stroke-width="${a/130}"/>`).join("")}</svg>`}function ar(n=!0){let t=ze("#picker");if(!n){t.close?.();return}let e=ii.get("-mine",[]);ze("#plist").innerHTML=Hp.map(([i,s])=>`<h3>${s}</h3>`+jn.filter(r=>r.g===i).map(r=>`<button data-e="${r.id}" class="${r.id===w.exp?"cur":""}">${Rg(r.els.map(a=>({...a,p:{...ge[a.type].def,...a.p}})))}<span><b>${Ke(r.name)}</b><small>${[r.time,r.tag].filter(Boolean).map(Ke).join(". ")}</small></span>${sn.done.has(r.id)?`<i class="dn" title="Done">${Oi("check")}</i>`:""}</button>`).join("")).join(""),ze("#mine").innerHTML=e.length?`<h3>Your tables</h3>${e.map((i,s)=>`<div class="my"><button data-m="${s}">${Rg(i.els)}<span><b>${Ke(i.name)}</b></span></button><button class="ib" data-mx="${s}" aria-label="Delete ${Ke(i.name)}">${Oi("trash")}</button></div>`).join("")}`:"",t.showModal(),t.focus()}function Bi(){let n=sn.view;if(!n)return;let t=xi(),e=w.inst.open.length;document.body.classList.toggle("has-ins",e>0),t?n.pad={l:0,r:0,t:54,b:0}:n.pad={l:innerWidth<=1380?300:330,r:sn.right||0,t:54,b:ze("#rack").offsetHeight+8},n.resize();let i=w.el(w.sel);!t&&i&&!sn.right&&n.project(i.x,i.y)[0]>innerWidth-340&&(sn.right=300,n.pad.r=300,n.resize())}function or(n){sn.sheet=sn.sheet===n?null:n,document.body.dataset.sheet=sn.sheet||"",rs("#tabs button").forEach(t=>t.setAttribute("aria-pressed",t.dataset.sh===sn.sheet)),(sn.sheet==="guide"||sn.sheet==="parts")&&lr(sn.sheet),Bi(),sn.refit?.()}function lr(n){sn.tab=n,document.body.dataset.tab=n||"",rs("#left [data-tab]").forEach(t=>t.setAttribute("aria-selected",t.dataset.tab===n)),n==="parts"&&!ze("#shelf").childElementCount&&wl(),n==="guide"&&Sl(),Bi()}var Qf={};Il(Qf,{busy:()=>Kf,dragTool:()=>du,hooks:()=>uu,html:()=>kg,mark:()=>Al,moveTo:()=>jf,wire:()=>Ug});var{$:cr,$$:cu,ui:Dg,ic:Tl,esc:El}=Ya,Xr=(n,t,e)=>(e?`<option value="">${e}</option>`:"")+n.map(([i,s])=>`<option value="${El(i)}"${String(i)===String(t)?" selected":""}>${El(s)}</option>`).join(""),hu=(...n)=>w.els.filter(t=>n.includes(t.type)).map(t=>[t.id,t.label]),Ng=[{k:"x",label:"Forward",unit:"mm",min:-600,max:600,step:1},{k:"z",label:"Sideways",unit:"mm",min:-600,max:600,step:1},{k:"y",label:"Height",unit:"mm",min:15,max:620,step:1},{k:"h",label:"Direction of the hand",unit:"\xB0",min:-180,max:180,step:1},{k:"e",label:"Hand up or down",unit:"\xB0",min:-90,max:90,step:1},{k:"r",label:"Turn of the wrist",unit:"\xB0",min:-180,max:180,step:1}],uu={scanStart(){w.inst.open.includes("scan")||w.inst.open.push("scan"),w.inst.open.includes("robot")||w.inst.open.push("robot"),w.refresh();let n=yl();return n?"The scan did not start. "+n:(Wt.keep.length=0,Es(),null)},scanBusy:()=>!!Wt.run,scanDone(){let n=_l();return w.flags.results=(w.flags.results||0)+1,Es(),n},changed(){w.dirty=!0,w.emit("robot")},step(){Al()},ended(n,t){let e=w.el(n);t&&(Se(t),w.flags.ended=t,/finished|done/.test(t)&&(w.flags.program=1)),e&&w.sel===n&&As(),w.emit("robot")}},Kf=()=>cn.size>0;function cS(n,t,e){let i=a=>`<select data-f="o" aria-label="Where">${Xr(a,t.o,"choose\u2026")}</select>`,s=w.el(t.o)?.type==="rack"?`<select data-f="n" aria-label="Slot">${Xr([["next",t.t==="take"?"next wafer":"next free slot"],...Array.from({length:Mi},(a,o)=>[o,"slot "+(o+1)])],t.n??"next")}</select>`:"",r={take:()=>i(hu("rack","holder"))+s,put:()=>i(hu("holder","rack"))+s,scan:()=>"<small>and wait until it ends</small>",slide:()=>i(hu("slide"))+`<label><input data-f="v" inputmode="decimal" value="${t.v??0}" aria-label="Position in millimetres"> mm</label>`,goto:()=>`<select data-f="pt" aria-label="Position">${Xr((n.pts||[]).map(a=>[a.name,a.name]),t.pt,"choose\u2026")}</select>`,vac:()=>`<select data-f="on" aria-label="Vacuum">${Xr([["1","on: take the wafer"],["0","off: let it go"]],t.on===!1?"0":"1")}</select>`,wait:()=>`<label><input data-f="s" inputmode="decimal" value="${t.s??1}" aria-label="Seconds"> s</label>`}[t.t]();return`<li data-i="${e}"><b>${Xl[t.t]}</b><span class="mv"><button data-up aria-label="Move this step up"${e?"":" disabled"}>${Tl("up")}</button><button data-rm aria-label="Remove this step">${Tl("x")}</button></span><div>${r}</div></li>`}function hS(n){let t=cn.get(n.id);return`<section class="rb"><h3>Program</h3><div class="acts">${t&&!t.only?`<button class="btn hi" data-pause>${t.pause?"Continue":"Pause"}</button><button class="btn" data-stop>Stop</button>`:`<button class="btn hi" data-run>${Tl("play")}Run</button><button class="btn" data-auto>Write it for me</button>`}</div>
  ${n.prog.length?`<ol class="prog">${n.prog.map((i,s)=>cS(n,i,s)).join("")}</ol>`:'<p class="in">No steps yet. Add the first one here, or let me write the usual program: from one shelf, to the holder, a scan, to the other shelf.</p>'}
  <div class="add"><select data-add aria-label="Add a step">${Xr(Object.entries(Xl),"","Add a step\u2026")}</select><select data-rep aria-label="Repeat">${Xr([["Once","Run once"],["Until the shelf is empty","Repeat until the shelf is empty"]],n.p.rep)}</select></div></section>
  <section class="rb"><h3>Move it by hand</h3><p class="in">Drag the yellow ball on its hand, or the cone to go up and down.</p>${Ng.map(i=>bl(i,n.pose[i.k],"q"+i.k)).join("")}<div class="acts"><button class="btn" data-vac>${wr(w.els,n)?"Let the wafer go":"Take the wafer"}</button><button class="btn" data-home>Rest position</button></div></section>
  <section class="rb"><h3>Saved positions</h3>${n.pts.length?`<ul class="pts">${n.pts.map((i,s)=>`<li data-p="${s}"><input value="${El(i.name)}" maxlength="16" aria-label="Name of the position"><button class="btn" data-goto>Go</button><button class="ib" data-del-pt aria-label="Delete this position">${Tl("x")}</button></li>`).join("")}</ul>`:""}<button class="btn" data-save>${Tl("plus")}Save this position</button></section>`}var uS=n=>`<section class="rb"><h3>Slots</h3><ul class="slots">${Array.from({length:Mi},(t,e)=>Mi-1-e).map(t=>{let e=Mn(w.els,n.id,t);return`<li data-s="${t}"><span>${t+1}</span><select data-slot aria-label="What is in slot ${t+1}">${Xr(Object.keys(jr).map(i=>[i,i]),e?.p.film,"empty")}</select>${e?`<button class="btn" data-open="${El(e.id)}" title="Select this wafer">${El(e.label)}</button>`:""}</li>`}).join("")}</ul></section>`;function kg(n){return n.type==="robot"?hS(n):n.type==="rack"?uS(n):""}function Al(){let n=w.el(w.sel),t=n&&cn.get(n.id);cu("#insp .prog li").forEach(e=>e.classList.toggle("now",!!t&&!t.only&&+e.dataset.i===t.now))}function jf(n,t){let e=n.pose;for(let i of[1,.7,.4,.15]){let s={};for(let r in e)s[r]=e[r]+(t[r]-e[r])*i;if(zs(s))return n.pose=s,w.flags.hand=1,w.dirty=!0,w.emit("param"),i===1}return!1}function du(n,t){let e=Si(n);return jf(n,{...Ul(n,{...e,...t}),h:n.pose.h})}function Ug(n,t,e){if(n.type==="rack"){t.querySelectorAll("[data-slot]").forEach(o=>o.onchange=()=>{let l=+o.closest("li").dataset.s,c=Mn(w.els,n.id,l);if(w.mark(),!o.value)w.els=w.els.filter(h=>h!==c);else if(c)c.p.film=o.value;else{let h=1;for(;w.els.some(u=>u.id==="W"+h||u.label==="W"+h);)h++;w.els.push({id:"W"+h,type:"siwafer",x:n.x,y:n.y,a:0,p:{film:o.value},label:"W"+h,at:{k:"rack",id:n.id,slot:l}})}w.flags.slot=1,w.dirty=!0,w.emit("load")}),t.querySelectorAll("[data-open]").forEach(o=>o.onclick=()=>w.select(o.dataset.open));return}if(n.type!=="robot")return;let i=()=>{As(),w.emit("robot")},s=o=>n.prog[o],r=()=>cn.has(n.id)?(Se("The robot is moving. Stop it first."),!1):!0;t.querySelectorAll(".row[data-k^=q]").forEach(o=>{let l=Ng.find(c=>"q"+c.k===o.dataset.k);e.push(su(o,l,()=>n.pose[l.k],c=>{cn.has(n.id)||jf(n,{...n.pose,[l.k]:c})||dS()}))});let a=(o,l)=>{let c=cr(o,t);c&&(c.onclick=l)};a("[data-run]",()=>{if(!r())return;w.mark(),w.flags.ended="";let o=zu(w.els,n,uu);if(o)return Se(o);w.flags.run=1,As(),Al()}),a("[data-stop]",()=>{Wt.run&&Ts(),Os(n.id,"The robot has stopped.")}),a("[data-pause]",()=>{let o=cn.get(n.id);o&&(o.pause=!o.pause),As(),Al()}),a("[data-auto]",()=>{w.mark();let o=Hu(w.els,n);if(o)return Se(o);i()}),a("[data-home]",()=>{r()&&(w.mark(),$l(w.els,n,{...Sr},uu))}),a("[data-vac]",()=>{if(!r())return;w.mark();let o=ql(w.els,n,!wr(w.els,n));if(o)return Se(o);w.flags.vac=(w.flags.vac||0)+1,w.dirty=!0,w.emit("param"),i()}),a("[data-save]",()=>{w.mark();let o=1;for(;n.pts.some(l=>l.name==="P"+o);)o++;n.pts.push({name:"P"+o,q:{...n.pose}}),w.flags.saved=1,i()}),cu("[data-p]",t).forEach(o=>{let l=+o.dataset.p;cr("[data-goto]",o).onclick=()=>{r()&&(w.mark(),w.flags.went=1,$l(w.els,n,{...n.pts[l].q},uu))},cr("[data-del-pt]",o).onclick=()=>{w.mark(),n.pts.splice(l,1),i()},cr("input",o).onchange=c=>{let h=c.target.value.trim(),u=n.pts[l].name;if(!h||n.pts.some((d,f)=>f!==l&&d.name===h))return c.target.value=u,h&&Se("Another position has this name.");w.mark(),n.pts[l].name=h,n.prog.forEach(d=>{d.pt===u&&(d.pt=h)}),i()}}),cr("[data-rep]",t).onchange=o=>{w.mark(),n.p.rep=o.target.value,i()},cr("[data-add]",t).onchange=o=>{let l=o.target.value;if(!l)return;w.mark();let c=(...u)=>hu(...u)[0]?.[0]||"",h={t:l};l==="take"&&(h.o=c("rack","holder"),h.n="next"),l==="put"&&(h.o=c("holder","rack"),h.n="next"),l==="slide"&&(h.o=c("slide"),h.v=0),l==="goto"&&(h.pt=n.pts.at(-1)?.name||""),l==="wait"&&(h.s=1),l==="vac"&&(h.on=!0),n.prog.push(h),i()},cu(".prog li",t).forEach(o=>{let l=+o.dataset.i;cr("[data-up]",o).onclick=()=>{l&&(w.mark(),n.prog.splice(l-1,0,...n.prog.splice(l,1)),i())},cr("[data-rm]",o).onclick=()=>{w.mark(),n.prog.splice(l,1),i()},cu("[data-f]",o).forEach(c=>c.onchange=()=>{w.mark();let h=c.dataset.f,u=c.value;if(h==="on")s(l).on=u==="1";else if(h==="s"||h==="v"){let d=parseFloat(u.replace(",","."));Number.isFinite(d)&&(s(l)[h]=d)}else h==="n"?s(l).n=u==="next"?u:+u:s(l)[h]=u;i()})}),Al()}var Lg=0,dS=()=>{performance.now()-Lg>2500&&(Lg=performance.now(),Se("The arm does not reach further."))};Dg.panel=kg;Dg.wirePanel=Ug;var{$:Xt,$$:Bg,ui:yi,ic:fS}=Ya;document.querySelectorAll("[data-ic]").forEach(n=>n.insertAdjacentHTML("afterbegin",fS(n.dataset.ic)));var jt;try{jt=yi.view=new tu(Xt("#scene"))}catch(n){throw Xt("#fatal").hidden=!1,n}document.fonts?.ready.then(()=>{for(let n of jt.labels.values())n.text=null;jt.sync()});var qr=!1;function Ps(n){if(!w.els.length)return jt.look(0,0,1150,640,qr,n);let t=1e9,e=-1e9,i=1e9,s=-1e9;for(let r of w.els){let[a,o]=ts(r.type);r.type==="slide"&&(a=r.p.L+130);let l=Math.abs(Math.cos(r.a*ee)),c=Math.abs(Math.sin(r.a*ee)),h=(a*l+o*c)/2,u=(a*c+o*l)/2;t=Math.min(t,r.x-h),e=Math.max(e,r.x+h),i=Math.min(i,r.y-u-(r.type==="robot"&&!qr?250:0)),s=Math.max(s,r.y+u)}jt.look((t+e)/2,(i+s)/2,Math.max(e-t+60,420),Math.max(s-i+90,200),qr,n)}yi.refit=()=>requestAnimationFrame(()=>{xi()&&!w.touched&&Ps(!0)});var np=()=>{w.refresh(),jt.light(w.ev),pS()};function pS(){let n=w.ev.open.lost,t=Xt("#safety");if(t.hidden=!n.length,n.length){let e=n.reduce((i,s)=>i+s.P,0);Xt("span",t).textContent=`${n.length>1?n.length+" beams leave":"A beam leaves"} the table (${De(e,"W",2)}). Stop ${n.length>1?"them":"it"} with a beam dump.`}}function Rl(){document.documentElement.dataset.room=w.env.lights?"on":"off",Xt("#b-light").setAttribute("aria-pressed",w.env.lights),Bg("#menu [data-env]").forEach(n=>n.setAttribute("aria-checked",!!w.env[n.dataset.env])),Xt("#menu [data-slow]").setAttribute("aria-checked",jt.slow),Xt("#menu [data-names]").setAttribute("aria-checked",jt.showLabels!==!1),jt.lights()}w.on(n=>{(n==="load"||n==="experiment")&&(np(),jt.sync(),Rl(),As(),Es(),Xt("#expname").textContent=(jn.find(t=>t.id===w.exp)||{}).name,n==="experiment"&&(Wt.keep.length=0,Ts(),w.scan=w.fit=null,w.touched=!1,yi.right=0,Wt.view="time",Object.assign(be,{ref:null,hold:null,cur:null}),Object.assign(Qe,{scope:null,mark:null,scan:null}),ln.key="",Ie.hist.length=0,$a(),lr("guide"),Ps(),Es())),n==="param"&&jt.sync(),n==="select"&&(!xi()&&!yi.right&&!w.touched&&w.el(w.sel)?.type==="robot"&&(yi.right=300,Bi(),Ps()),jt.layout(),jt.need=!0,As(),xi()&&w.sel?yi.sheet!=="part"&&or("part"):xi()&&yi.sheet==="part"?or("part"):Me||Bi()),n==="scan"&&lu(),n==="robot"&&(w.dirty=!0,jt.sync()),mu()});var Fg=null,mu=()=>{clearTimeout(Fg),Fg=setTimeout(()=>ii.save(),600)},as=Xt("#scene"),Me=null,Rs=null,pu=(n,t)=>t.altKey?n:Math.round(n/12.5)*12.5;as.addEventListener("pointerdown",n=>{if(n.button>0||Wt.run||Kf())return;document.activeElement!==document.body&&document.activeElement.blur?.();let t=jt.pick(n);if(Rs=[n.clientX,n.clientY],!t||n.pointerType==="touch"&&Me){Me=null;return}if(jt.orbit.enabled=!1,as.setPointerCapture(n.pointerId),t.tool){let s=w.el(w.sel),r=Si(s),a=r.y+12,o=jt.onTable(n,a),l=jt.onWall(n,r.x,r.z);Me={tool:t.tool,id:s.id,hh:a,dx:r.x-(o?.x??r.x),dy:r.z-(o?.y??r.z),dh:r.y-(l??r.y),tx:r.x,tz:r.z,moved:!1};return}let e=w.el(t.handle?w.sel:t.id),i=jt.onTable(n,t.handle?4:t.p.y);Me={turn:!!t.handle,id:e.id,dx:e.x-(i?.x??e.x),dy:e.y-(i?.y??e.y),h:t.handle?4:t.p.y,moved:!1,x0:e.x,y0:e.y},Xt("#tip").hidden=!0},{capture:!0});as.addEventListener("pointermove",n=>{if(Me?.tool){let i=w.el(Me.id);if(!i)return;if(!Me.moved){if(Math.hypot(n.clientX-Rs[0],n.clientY-Rs[1])<3)return;Me.moved=!0,w.mark()}if(Me.tool==="up"){let s=jt.onWall(n,Me.tx,Me.tz);s!==null&&du(i,{y:Math.max(16,s+Me.dh)})}else{let s=jt.onTable(n,Me.hh);s&&du(i,{x:s.x+Me.dx,z:s.y+Me.dy})}Og(n,`${Si(i).y.toFixed(0)} mm high`);return}if(Me){let i=Math.hypot(n.clientX-Rs[0],n.clientY-Rs[1]);if(!Me.moved&&i<(n.pointerType==="touch"?9:4))return;let s=w.el(Me.id),r=jt.onTable(n,Me.h);if(!s||!r)return;if(Me.moved||(Me.moved=!0,w.mark(),s.type==="siwafer"&&s.at&&!Me.turn&&(s.at.k!=="holder"&&(s.a=90),delete s.at),!Me.turn&&!xi()&&w.select(s.id)),Me.turn){let a=Math.atan2(r.y-s.y,r.x-s.x)/ee;a=n.altKey?Math.round(a*10)/10:Math.round(a/2.5)*2.5;for(let o=-360;o<=360;o+=45)Math.abs(a-o)<3.2&&!n.altKey&&(a=o);a=+((a+720)%360).toFixed(1),a!==s.a&&w.set(s.id,"a",a),Og(n,`${+a.toFixed(1)}\xB0`)}else{let a=Vt(pu(r.x+Me.dx,n),-Be.w/2+12,Be.w/2-12),o=Vt(pu(r.y+Me.dy,n),-Be.h/2+12,Be.h/2-12);(a!==s.x||o!==s.y)&&(s.x=a,w.set(s.id,"y",o))}return}if(n.pointerType==="touch"||n.buttons)return;let t=jt.pick(n);jt.hover(t&&!t.handle?t.id:null),as.style.cursor=t?t.handle?"grab":"pointer":"";let e=!t&&w.ev?jt.beamAt(n):null;ou(n,e),e&&(as.style.cursor="crosshair")});var mS=n=>{if(Me)!Me.moved&&!Me.turn?!Me.tool&&w.select(Me.id):Me.moved&&!Me.tool&&zg(w.el(Me.id)),Me=null,jt.orbit.enabled=!0,Xt("#bub").hidden=!0,Bi();else if(Rs&&Math.hypot(n.clientX-Rs[0],n.clientY-Rs[1])<6){let t=jt.beamAt(n,n.pointerType==="touch"?18:9);n.pointerType==="touch"&&ou(n,t),t||w.select(null)}Rs=null};as.addEventListener("pointerup",mS);as.addEventListener("pointercancel",()=>{Me=null,jt.orbit.enabled=!0,Xt("#bub").hidden=!0});as.addEventListener("pointerleave",n=>{!Me&&n.pointerType==="mouse"&&(Xt("#tip").hidden=!0,jt.hover(null))});jt.orbit.addEventListener("start",()=>{Xt("#tip").hidden=!0,jt.anim=null,w.touched=!0});as.addEventListener("contextmenu",n=>n.preventDefault());function zg(n){if(n?.type==="siwafer"&&!n.at&&bp(w.els,n)&&(w.flags.drop=1,w.emit("load")),n?.type==="slide"){for(let t of w.els)t.on||yr(w.els,t);w.emit("load")}}var Og=(n,t)=>{let e=Xt("#bub");e.hidden=!1,e.textContent=t,e.style.left=n.clientX+16+"px",e.style.top=n.clientY-34+"px"},gS=()=>{let[n,t]=[jt.orbit.target.x,jt.orbit.target.z].map(e=>Math.round(e/25)*25);for(let e=0;e<14;e++)for(let[i,s]of[[0,1],[1,1],[-1,1],[1,0],[-1,0],[0,-1],[1,-1],[-1,-1]]){let r=Vt(n+i*e*50,-650,650),a=Vt(t+s*e*50,-375,375);if(!w.els.some(o=>Math.hypot(o.x-r,o.y-a)<62))return[r,a]}return[n,t]},Vn=null;Xt("#shelf").addEventListener("pointerdown",n=>{let t=n.target.closest(".part");!t||n.pointerType==="touch"||(n.preventDefault(),Vn={t:t.dataset.t,x:n.clientX,y:n.clientY,img:null})});addEventListener("pointermove",n=>{Vn&&(!Vn.img&&Math.hypot(n.clientX-Vn.x,n.clientY-Vn.y)>6&&(Vn.img=document.createElement("img"),Vn.img.className="ghost",Vn.img.src=yi.thumbs[Vn.t]||"",document.body.append(Vn.img)),Vn.img&&(Vn.img.style.left=n.clientX+"px",Vn.img.style.top=n.clientY+"px"))});addEventListener("pointerup",n=>{if(!Vn)return;let t=Vn;if(Vn=null,!t.img||(t.img.remove(),t.used=!0,Gg=performance.now(),document.elementFromPoint(n.clientX,n.clientY)!==as))return;let e=jt.onTable(n,30);e&&Math.abs(e.x)<Be.w/2&&Math.abs(e.y)<Be.h/2&&(w.sel=null,zg(w.add(t.t,pu(e.x,n),pu(e.y,n))))});var Gg=0;Xt("#shelf").addEventListener("click",n=>{let t=n.target.closest(".part");if(!t||performance.now()-Gg<80)return;let[e,i]=gS();w.add(t.dataset.t,e,i),xi()&&(yi.sheet=null,or("part"))});Xt("#find").addEventListener("input",n=>{ru.q=n.target.value,wl()});Xt("#left").addEventListener("click",n=>{let t=n.target.closest("[data-tab],[data-go]");t&&lr(t.dataset.tab||t.dataset.go);let e=n.target.closest("[data-next]");e&&w.load(e.dataset.next),n.target.closest("[data-again]")&&(w.load(w.exp),Se("The table is as at the start. Undo brings yours back."))});Xt("#guide").addEventListener("submit",n=>{n.preventDefault(),Yf(n.target)});Xt("#insp").addEventListener("click",n=>{let t=i=>n.target.closest(i),e=w.el(w.sel);if(e){if(t("[data-x]")&&w.select(null),t("[data-r]")&&(w.mark(),w.set(e.id,"a",(e.a+45)%360)),t("[data-out]")){w.mark();let i=e.at;delete e.at,e.a=90;let s=w.el(i?.id);s&&(e.x=Vt(s.x+130,-700,700),e.y=Vt(s.y+130,-360,360)),w.dirty=!0,w.emit("load")}t("[data-dup]")&&w.copy(e.id),t("[data-del]")&&Hg(),t("[data-off]")&&(w.mark(),e.off=!e.off,w.emit("load"))}});Xt("#insp").addEventListener("change",n=>{n.target.matches("[data-aim]")&&n.target.value&&(w.aim(w.sel,n.target.value)||Se("No beam arrives on this part yet."),n.target.value="")});var Hg=()=>{let n=w.el(w.sel)?.label;n&&(w.remove(w.sel),Se(`${n} removed. Undo brings it back.`),xi()&&yi.sheet==="part"&&or("part"))};Xt("#dockbar").addEventListener("click",n=>{let t=n.target.closest("[data-i]");if(!t)return;let e=w.inst.open,i=t.dataset.i;w.inst.open=e.includes(i)?e.filter(s=>s!==i):[...e,i],e.includes(i)||xS(i),Es(),mu()});function xS(n){let t=w.inst[n],e=(...i)=>w.els.find(s=>i.includes(s.type)||i.includes("pd")&&wn(s)||i.includes("spec")&&ks(s))?.id||"";n==="sa"&&!w.el(t.a)&&(t.a=e("pd")),n==="scope"&&!w.el(t.a)&&(t.a=e("pd")),n==="lock"&&(w.el(t.a)||(t.a=e("pd")),w.el(t.ref)||(t.ref=e("chopper"))),n==="cam"&&!w.el(t.d)&&(t.d=e("cam")),n==="spec"&&!w.el(t.d)&&(t.d=e("spec")),n==="meter"&&!w.el(t.d)&&(t.d=e("meter","pd")),n==="scan"&&!w.ev.det[t.d]&&(t.d=e("pd","meter","cam"))}var Vg=()=>{qr=!qr,Xt("#b-view").setAttribute("aria-pressed",qr),jt.orbit.enableRotate=!qr,Ps()},Wg=()=>{w.env.lights=!w.env.lights,Rl(),w.dirty=!0,mu()};Xt("#b-undo").onclick=()=>{w.back()||Se("Nothing to undo.")};Xt("#b-redo").onclick=()=>{w.forward()||Se("Nothing to redo.")};Xt("#b-view").onclick=Vg;Xt("#b-light").onclick=Wg;Xt("#b-exp").onclick=()=>ar();Xt("#b-menu").onclick=n=>{let t=Xt("#menu");t.hidden=!t.hidden,Xt("#b-menu").setAttribute("aria-expanded",!t.hidden)};addEventListener("pointerdown",n=>{n.target.closest("#menu,#b-menu")||(Xt("#menu").hidden=!0,Xt("#b-menu").setAttribute("aria-expanded",!1))},!0);Xt("#menu").addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;if(t.dataset.env){w.env[t.dataset.env]=!w.env[t.dataset.env],Rl(),w.dirty=!0,mu();return}if("slow"in t.dataset){jt.slow=!jt.slow,jt.bm.uniforms.slow.value=jt.slow?1:0,Rl(),np();return}if("names"in t.dataset){jt.showLabels=jt.showLabels===!1,jt.sync(),Rl();return}Xt("#menu").hidden=!0;let e=t.dataset.a;if(e==="frame"&&Ps(),e==="bump"){w.mark();let i=0;for(let s of w.els)"fine"in s.p&&(s.p.fine=+Vt(s.p.fine+(Math.random()-.5)*6,-20,20).toFixed(2),s.p.tip=+Vt(s.p.tip+(Math.random()-.5)*6,-20,20).toFixed(2),i++);w.flags.bump=1,w.dirty=!0,w.emit("param"),Se(i?"Somebody bumped into the table. Bring the mirrors back with their knobs.":"No mirrors on the table to misalign.")}if(e==="save"){let i=Xt("#ask");Xt("#askn").value=w.exp==="empty"?"My table":"My "+Xt("#expname").textContent.toLowerCase(),i.showModal(),Xt("#askn").select()}if(e==="export"&&Ml("laser-lab-table.json",JSON.stringify(w.snap(),null,1)),e==="import"&&Xt("#file").click(),e==="link"){let i=location.href.split("#")[0]+"#t="+ii.pack(w.snap());(navigator.clipboard?.writeText(i)||Promise.reject()).then(()=>Se("Link copied."),()=>prompt("Copy this link",i))}e==="pic"&&(jt.r.render(jt.s,jt.cam),Xt("#scene").toBlob(i=>{let s=document.createElement("a");s.href=URL.createObjectURL(i),s.download="laser-lab.png",s.click()})),e==="keys"&&Xt("#keys").showModal()});Xt("#ask form").onsubmit=()=>{let n=ii.get("-mine",[]);n.unshift({name:Xt("#askn").value.trim()||"My table",...w.snap(),exp:"empty"}),ii.set("-mine",n.slice(0,40)),Se("Saved. You find it in the list of experiments.")};Xt("#file").onchange=async n=>{try{let t=JSON.parse(await n.target.files[0].text());if(!Vu(t))throw 0;w.mark(),w.done=new Set,w.restore(t),$a(),Ps()}catch{Se("This file is not a table of the laser lab.")}n.target.value=""};Xt("#picker").addEventListener("click",n=>{if(n.target===Xt("#picker")||n.target.closest("[data-shut]"))return ar(!1);let t=n.target.closest("[data-e]"),e=n.target.closest("[data-m]"),i=n.target.closest("[data-mx]"),s=ii.get("-mine",[]);t&&(ar(!1),w.load(t.dataset.e)),e&&(ar(!1),w.mark(),w.done=new Set,w.restore(s[+e.dataset.m]),w.preset=[],$a(),Ps()),i&&(s.splice(+i.dataset.mx,1),ii.set("-mine",s),Xt("#picker").close(),ar())});Bg("dialog [data-shut]").forEach(n=>n.addEventListener("click",()=>n.closest("dialog").close()));Xt("#tabs").addEventListener("click",n=>{let t=n.target.closest("[data-sh]");t&&or(t.dataset.sh)});addEventListener("keydown",n=>{if(/^(INPUT|SELECT|TEXTAREA)$/.test(n.target.tagName)||document.querySelector("dialog[open]"))return;let t=n.metaKey||n.ctrlKey,e=w.el(w.sel),i=n.key.toLowerCase();if(t&&i==="z"){n.preventDefault(),n.shiftKey?w.forward():w.back();return}if(t&&i==="d"&&e){n.preventDefault(),w.copy(e.id);return}if(t)return;let s={arrowleft:[-1,0],arrowright:[1,0],arrowup:[0,-1],arrowdown:[0,1]}[i];if(s&&e){n.preventDefault(),n.repeat||w.mark();let r=n.altKey?.1:n.shiftKey?1:12.5;e.x=Vt(+(e.x+s[0]*r).toFixed(3),-740,740),w.set(e.id,"y",Vt(+(e.y+s[1]*r).toFixed(3),-440,440));return}i==="r"&&e&&(w.mark(),w.set(e.id,"a",(e.a+(n.shiftKey?315:45))%360)),(i==="delete"||i==="backspace")&&e&&(n.preventDefault(),Hg()),i==="escape"&&w.select(null),i==="t"&&Vg(),i==="l"&&Wg(),i==="f"&&Ps(),i==="e"&&ar(),i==="p"&&lr("parts"),i==="g"&&lr("guide"),i==="?"&&Xt("#keys").showModal()});addEventListener("resize",()=>{Bi()});new ResizeObserver(()=>Bi()).observe(Xt("#scene"));var tp=performance.now(),fu=0,ep=0;function Xg(n){if(requestAnimationFrame(Xg),document.hidden){tp=n;return}let t=Math.min(.25,(n-tp)/1e3);tp=n,cn.size&&Gu(w.els,t)&&(w.dirty=!0,jt.sync()),Wt.run&&Bf(t),w.env.vib&&(w.dirty=!0),w.dirty&&(np(),Wt.run&&jt.sync()),jt.frame(t),fu+=t,ep+=t,fu>.066&&(Jf(fu),fu=0),ep>.25&&(ep=0,au(),Zf())}(()=>{lr("guide");let n=null,t=location.hash.match(/#t=(.+)/);if(t){try{n=ii.unpack(t[1])}catch{}history.replaceState(null,"",location.pathname+location.search)}let e=location.hash.match(/#e=(\w+)/);n=n||!e&&ii.get("-table",null),n&&Vu(n)&&(n.els.length||n.exp==="empty")?(w.t0=performance.now(),w.done=new Set(n.done||[]),w.preset=n.preset||[],w.results=Array.isArray(n.results)?n.results.filter(i=>Array.isArray(i?.x)&&Array.isArray(i?.y)):[],w.restore(n),$a(),Sl()):w.load(e?e[1]:"first"),Bi(),Ps(!0),requestAnimationFrame(Xg),setTimeout(()=>{yi.thumbs=vg(Object.keys(ge)),wl()},250),xi()&&or("guide")})();Object.assign(window,{LAB:{lab:w,view:jt,ui:yi,I:vl,U:Ya,TABLE:Be,R:Yl,RU:Qf}});})();
