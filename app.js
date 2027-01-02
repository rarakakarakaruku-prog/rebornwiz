var Np=Object.defineProperty;var Up=(n,t,e)=>()=>{if(e)throw e[0];try{return n&&(t=n(n=0)),t}catch(i){throw e=[i],i}};var fu=(n,t)=>{for(var e in t)Np(n,e,{get:t[e],enumerable:!0})};var Hd={};fu(Hd,{AsyncCompress:()=>u_,AsyncDecompress:()=>m_,AsyncDeflate:()=>Ed,AsyncGunzip:()=>Rd,AsyncGzip:()=>u_,AsyncInflate:()=>wh,AsyncUnzipInflate:()=>E_,AsyncUnzlib:()=>Id,AsyncZipDeflate:()=>M_,AsyncZlib:()=>d_,Compress:()=>hh,DecodeUTF8:()=>x_,Decompress:()=>ph,Deflate:()=>En,EncodeUTF8:()=>__,FlateErrorCode:()=>c_,Gunzip:()=>xl,Gzip:()=>hh,Inflate:()=>nn,Unzip:()=>A_,UnzipInflate:()=>T_,UnzipPassThrough:()=>kd,Unzlib:()=>yl,Zip:()=>S_,ZipDeflate:()=>y_,ZipPassThrough:()=>Jr,Zlib:()=>fh,compress:()=>f_,compressSync:()=>uh,decompress:()=>g_,decompressSync:()=>v_,deflate:()=>Ad,deflateSync:()=>jr,gunzip:()=>Cd,gunzipSync:()=>_l,gzip:()=>f_,gzipSync:()=>uh,inflate:()=>Th,inflateSync:()=>nr,strFromU8:()=>gh,strToU8:()=>Bi,unzip:()=>R_,unzipSync:()=>C_,unzlib:()=>Pd,unzlibSync:()=>Ml,zip:()=>b_,zipSync:()=>w_,zlib:()=>p_,zlibSync:()=>dh});function os(n,t){return typeof n=="function"&&(t=n,n={}),this.ondata=t,n}function Ad(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[js],function(i){return zi(jr(i.data[0],i.data[1]))},0,e)}function jr(n,t){return as(n,t||{},0,0)}function Th(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[Qs],function(i){return zi(nr(i.data[0],xh(i.data[1])))},1,e)}function nr(n,t){return Qr(n,{i:2},t&&t.out,t&&t.dictionary)}function f_(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[js,Md,function(){return[uh]}],function(i){return zi(uh(i.data[0],i.data[1]))},2,e)}function uh(n,t){t||(t={});var e=Js(),i=n.length;e.p(n);var s=as(n,t,Mh(t),8),r=s.length;return _h(s,t),ae(s,r-8,e.d()),ae(s,r-4,i),s}function Cd(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[Qs,Sd,function(){return[_l]}],function(i){return zi(_l(i.data[0],i.data[1]))},3,e)}function _l(n,t){var e=yh(n),i=n.length-e-8,s=Td(n);return(i<0||s>i*1032)&&Tt(6,"invalid gzip data"),Qr(n.subarray(e,-8),{i:2},t&&t.out||new Xt(s),t&&t.dictionary)}function p_(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[js,bd,function(){return[dh]}],function(i){return zi(dh(i.data[0],i.data[1]))},4,e)}function dh(n,t){t||(t={});var e=bl();e.p(n);var i=as(n,t,t.dictionary?6:2,4);return Sh(i,t),ae(i,i.length-4,e.d()),i}function Pd(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),tr(n,t,[Qs,wd,function(){return[Ml]}],function(i){return zi(Ml(i.data[0],xh(i.data[1])))},5,e)}function Ml(n,t){return Qr(n.subarray(bh(n,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function g_(n,t,e){return e||(e=t,t={}),typeof e!="function"&&Tt(7),n[0]==31&&n[1]==139&&n[2]==8?Cd(n,t,e):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?Th(n,t,e):Pd(n,t,e)}function v_(n,t){return n[0]==31&&n[1]==139&&n[2]==8?_l(n,t):(n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31?nr(n,t):Ml(n,t)}function Bi(n,t){if(t){for(var e=new Xt(n.length),i=0;i<n.length;++i)e[i]=n.charCodeAt(i);return e}if(od)return od.encode(n);for(var s=n.length,r=new Xt(n.length+(n.length>>1)),a=0,o=function(f){r[a++]=f},i=0;i<s;++i){if(a+5>r.length){var l=new Xt(a+8+(s-i<<1));l.set(r),r=l}var h=n.charCodeAt(i);h<128||t?o(h):h<2048?(o(192|h>>6),o(128|h&63)):h>55295&&h<57344?(h=65536+((h&1023)<<10)|n.charCodeAt(++i)&1023,o(240|h>>18),o(128|h>>12&63),o(128|h>>6&63),o(128|h&63)):(o(224|h>>12),o(128|h>>6&63),o(128|h&63))}return An(r,0,a)}function gh(n,t){if(t){for(var e="",i=0;i<n.length;i+=16384)e+=String.fromCharCode.apply(null,n.subarray(i,i+16384));return e}else{if(mh)return mh.decode(n);var s=Dd(n),r=s.s,e=s.r;return e.length&&Tt(8),r}}function b_(n,t,e){e||(e=t,t={}),typeof e!="function"&&Tt(7);var i=Object.create(null);Eh(n,"",i,t);var s=Object.keys(i),r=s.length,a=0,o=0,l=r,h=new Array(r),f=[],d=function(){for(var m=0;m<f.length;++m)f[m]()},c=function(m,_){rs(function(){e(m,_)})};rs(function(){c=e});var u=function(){for(var m=new Xt(o+Ah(l,a)),_=a,b=o-a,T=0;T<l;++T){var E=h[T];try{m.set(E.c,qs(m,E.o,E,E.f,E.u,E.c.length,-1)),a=qs(m,a,E,E.f,E.u,E.c.length,E.o,E.m)}catch(w){return c(w,null)}}Rh(m,a,0,h.length,b,_),c(null,m)};r||u();for(var p=function(m){var _=s[m],b=i[_],T=b[0],E=b[1],w=Js(),v=T.length;w.p(T);var M=Bi(_),I=M.length,R=E.comment,L=R&&Bi(R),N=L?L.length:0,P,U=E.level==0?0:8,O=function(W,B){if(W)m=l,d(),c(W,null);else{var Z=B.length;h[m]=Ks(E,{size:v,crc:w.d(),c:B,f:M,m:L,u:I!=_.length||L&&R.length!=N,o:a,compression:U});var H=30+I+P+Xs(v,Z,-1)+Z;o+=H+46+I+P+Xs(v,Z,a)+N,a+=H,--r||u()}};try{P=Zr(E.extra),I>65535&&Tt(11),N>65535&&Tt(15),U?v<16e4?rs(function(){try{O(null,jr(T,E))}catch(W){O(W,null)}}):f.push(Ad(T,E,O)):O(null,T)}catch(W){O(W,null)}x=m},x,g=0;g<l;++g)p(g),g=x;return d}function w_(n,t){t||(t={});var e=Object.create(null),i=[];Eh(n,"",e,t);var s=0,r=0;for(var a in e){var o=e[a],l=o[0],h=o[1],f=h.level==0?0:8,d=Bi(a),c=d.length,u=h.comment,p=u&&Bi(u),x=p?p.length:0,g=Zr(h.extra);c>65535&&Tt(11),x>65535&&Tt(15);var m=f?jr(l,h):l,_=m.length,b=Js();b.p(l),i.push(Ks(h,{size:l.length,crc:b.d(),c:m,f:d,m:p,u:c!=a.length||p&&u.length!=x,o:s,compression:f}));var T=30+c+g+Xs(l.length,_,-1)+_;r+=T+46+c+g+Xs(l.length,_,s)+x,s+=T}for(var E=new Xt(r+Ah(i.length,s)),w=s,v=r-s,M=0;M<i.length;++M){var d=i[M];E.set(d.c,qs(E,d.o,d,d.f,d.u,d.c.length,-1)),s=qs(E,s,d,d.f,d.u,d.c.length,d.o,d.m)}return Rh(E,s,0,i.length,v,w),E}function R_(n,t,e){e||(e=t,t={}),typeof e!="function"&&Tt(7);var i=[],s=function(){for(var _=0;_<i.length;++_)i[_]()},r=Object.create(null),a=function(_,b){rs(function(){e(_,b)})};rs(function(){a=e});for(var o=n.length,l=o-22;be(n,l)!=101010256;--l)if(l<0||o-l>65558)return a(Tt(13,0,1),null),s;var h=tn(n,l+8),f=be(n,l+16);if(be(n,l-20)==117853008){var d=ss(n,l-12);be(n,d)==101075792&&(h=be(n,d+32),f=ss(n,d+48))}if(h)for(var c=h,u=t&&t.filter,p=t&&t.filenameDecoder,x=function(_){var b,T=function(O,W){O?(_=c,s(),a(O,null)):(W&&(r[b]=W),--h||a(null,r))};try{var E=Bd(n,f,p),w=E[0],v=E[1],M=E[2],I=E[3],R=E[4],L=E[5],N=E[6],P=E[7],U=Ud(n,P);b=R,f=L,(f>o||U+M>o||w==8&&I>M*1032)&&Tt(13),!u||u({name:b,compression:w,mtime:v,attrs:N,size:M,originalSize:I})?w?w==8?I<524288||M>.8*I?rs(function(){try{T(null,nr(n.subarray(U,U+M),{out:new Xt(I)}))}catch(O){T(O,null)}}):i.push(Th(An(n,U,U+M),{size:I,consume:!0},T)):Tt(14,"unknown compression type "+w):T(null,An(n,U,U+M)):T(null,null)}catch(O){T(O,null)}g=_},g,m=0;m<c;++m)x(m),m=g;else a(null,r);return s}function C_(n,t){for(var e=Object.create(null),i=n.length,s=i-22;be(n,s)!=101010256;--s)(s<0||i-s>65558)&&Tt(13);var r=tn(n,s+8),a=be(n,s+16);if(be(n,s-20)==117853008){var o=ss(n,s-12);be(n,o)==101075792&&(r=be(n,o+32),a=ss(n,o+48))}if(!r)return e;for(var l=t&&t.filter,h=t&&t.filenameDecoder,f=0;f<r;++f){var d=Bd(n,a,h),c=d[0],u=d[1],p=d[2],x=d[3],g=d[4],m=d[5],_=d[6],b=d[7],T=Ud(n,b);a=m,(a>i||T+p>i||c==8&&x>p*1032)&&Tt(13),(!l||l({name:g,compression:c,mtime:u,attrs:_,size:p,originalSize:x}))&&(c?c==8?e[g]=nr(n.subarray(T,T+p),{out:new Xt(x)}):Tt(14,"unknown compression type "+c):e[g]=An(n,T,T+p))}return e}var ad,l_,Xt,en,Kr,Ys,$s,Yr,ld,cd,vh,gl,hd,ud,oh,$r,gi,oe,Tn,xi,oe,oe,oe,oe,Ws,oe,fd,dd,pd,md,dl,wn,pl,Zs,An,c_,gd,Tt,Qr,ti,Vs,ml,vl,lh,Gs,Sl,ch,vd,vi,xd,_d,Js,bl,as,Ks,h_,fl,yd,Qs,js,Md,Sd,bd,wd,zi,xh,tr,er,tn,be,ss,ae,ei,_h,yh,Td,Mh,Sh,bh,En,Ed,nn,wh,hh,u_,xl,Rd,fh,d_,yl,Id,ph,m_,Eh,od,mh,Ld,Dd,x_,__,Nd,Ud,Fd,Od,Bd,zd,Zr,Xs,qs,Ah,Rh,Jr,y_,M_,S_,kd,T_,E_,A_,rs,Vd=Up(()=>{ad={},l_=(function(n,t,e,i){var s=new Worker(ad[t]||(ad[t]=URL.createObjectURL(new Blob([n+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(r){var a=r.data,o=a.$e$;if(o){var l=new Error(o[0]);l.code=o[1],l.stack=o[2],i(l,null)}else i(null,a)},s.postMessage(e),s}),Xt=Uint8Array,en=Uint16Array,Kr=Int32Array,Ys=new Xt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$s=new Xt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Yr=new Xt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),ld=function(n,t){for(var e=new en(31),i=0;i<31;++i)e[i]=t+=1<<n[i-1];for(var s=new Kr(e[30]),i=1;i<30;++i)for(var r=e[i];r<e[i+1];++r)s[r]=r-e[i]<<5|i;return{b:e,r:s}},cd=ld(Ys,2),vh=cd.b,gl=cd.r;vh[28]=258,gl[258]=28;hd=ld($s,0),ud=hd.b,oh=hd.r,$r=new en(32768);for(oe=0;oe<32768;++oe)gi=(oe&43690)>>1|(oe&21845)<<1,gi=(gi&52428)>>2|(gi&13107)<<2,gi=(gi&61680)>>4|(gi&3855)<<4,$r[oe]=((gi&65280)>>8|(gi&255)<<8)>>1;Tn=(function(n,t,e){for(var i=n.length,s=0,r=new en(t);s<i;++s)n[s]&&++r[n[s]-1];var a=new en(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new en(1<<t);var l=15-t;for(s=0;s<i;++s)if(n[s])for(var h=s<<4|n[s],f=t-n[s],d=a[n[s]-1]++<<f,c=d|(1<<f)-1;d<=c;++d)o[$r[d]>>l]=h}else for(o=new en(i),s=0;s<i;++s)n[s]&&(o[s]=$r[a[n[s]-1]++]>>15-n[s]);return o}),xi=new Xt(288);for(oe=0;oe<144;++oe)xi[oe]=8;for(oe=144;oe<256;++oe)xi[oe]=9;for(oe=256;oe<280;++oe)xi[oe]=7;for(oe=280;oe<288;++oe)xi[oe]=8;Ws=new Xt(32);for(oe=0;oe<32;++oe)Ws[oe]=5;fd=Tn(xi,9,0),dd=Tn(xi,9,1),pd=Tn(Ws,5,0),md=Tn(Ws,5,1),dl=function(n){for(var t=n[0],e=1;e<n.length;++e)n[e]>t&&(t=n[e]);return t},wn=function(n,t,e){var i=t/8|0;return(n[i]|n[i+1]<<8)>>(t&7)&e},pl=function(n,t){var e=t/8|0;return(n[e]|n[e+1]<<8|n[e+2]<<16)>>(t&7)},Zs=function(n){return(n+7)/8|0},An=function(n,t,e){return(t==null||t<0)&&(t=0),(e==null||e>n.length)&&(e=n.length),new Xt(n.subarray(t,e))},c_={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15},gd=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],Tt=function(n,t,e){var i=new Error(t||gd[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Tt),!e)throw i;return i},Qr=function(n,t,e,i){var s=n.length,r=i?i.length:0,a=s*8,o=!e,l=t.i,h=o||l!=2,f=t.f||0,d=t.p||0,c=t.b||0,u=t.l,p=t.d,x=t.m,g=t.n;if(!s||f&&!u)return o?new Xt(0):e.subarray(0,t.b||0);o&&(e=new Xt(s*3));var m=function(Rt){var Jt=e.length;if(Rt>Jt){var Wt=new Xt(Math.max(Jt*2,Rt));Wt.set(e),e=Wt}};do{if(!u){f=wn(n,d,1);var _=wn(n,d+1,3);if(d+=3,_)if(_==1)u=dd,p=md,x=9,g=5;else if(_==2){var w=wn(n,d,31)+257,v=wn(n,d+10,15)+4,M=w+wn(n,d+5,31)+1;d+=14;for(var I=new Xt(M),R=new Xt(19),L=0;L<v;++L)R[Yr[L]]=wn(n,d+L*3,7);d+=v*3;for(var N=dl(R),P=(1<<N)-1,U=Tn(R,N,1),L=0;L<M;){var O=U[wn(n,d,P)];d+=O&15;var b=O>>4;if(b<16)I[L++]=b;else{var W=0,B=0;for(b==16?(B=3+wn(n,d,3),d+=2,W=I[L-1]):b==17?(B=3+wn(n,d,7),d+=3):b==18&&(B=11+wn(n,d,127),d+=7);B--;)I[L++]=W}}var Z=I.subarray(0,w),H=I.subarray(w);x=dl(Z),g=dl(H),u=Tn(Z,x,1),p=Tn(H,g,1)}else Tt(1);else{var b=Zs(d)+4,T=n[b-4]|n[b-3]<<8,E=b+T;if(E>s){l&&Tt(0);break}h&&m(c+T),e.set(n.subarray(b,Math.min(E,b+e.length-c)),c),t.b=c+=T,t.p=d=E*8,t.f=f;continue}if(d>a){l&&Tt(0);break}}h&&m(c+131072);for(var K=(1<<x)-1,ct=(1<<g)-1,vt=d;;vt=d){var W=u[pl(n,d)&K],Dt=W>>4;if(d+=W&15,d>a){l&&Tt(0);break}if(W||Tt(2),Dt<256)e[c++]=Dt;else if(Dt==256){vt=d,u=null;break}else{var Y=Dt-254;if(Dt>264){var L=Dt-257,z=Ys[L];Y=wn(n,d,(1<<z)-1)+vh[L],d+=z}var xt=p[pl(n,d)&ct],At=xt>>4;xt||Tt(3),d+=xt&15;var H=ud[At];if(At>3){var z=$s[At];H+=pl(n,d)&(1<<z)-1,d+=z}if(d>a){l&&Tt(0);break}h&&m(c+131072);var ft=c+Y;if(c<H){var Bt=r-H,ce=Math.min(H,ft);for(Bt+c<0&&Tt(3);c<ce;++c)e[c]=i[Bt+c]}for(;c<ft;++c)e[c]=e[c-H]}}t.l=u,t.p=vt,t.b=c,t.f=f,u&&(f=1,t.m=x,t.d=p,t.n=g)}while(!f&&(h||c<e.length));return c!=e.length&&o?An(e,0,c):e.subarray(0,c)},ti=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8},Vs=function(n,t,e){e<<=t&7;var i=t/8|0;n[i]|=e,n[i+1]|=e>>8,n[i+2]|=e>>16},ml=function(n,t){for(var e=[],i=0;i<n.length;++i)n[i]&&e.push({s:i,f:n[i]});var s=e.length,r=e.slice();if(s<=1){var a=s&&e[0].s,o=new Xt(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(w,v){return w.f-v.f}),e.push({s:-1,f:25001});var l=e[0],h=e[1],f=0,d=1,c=2;for(e[0]={s:-1,f:l.f+h.f,l,r:h};d!=s-1;)l=e[e[f].f<e[c].f?f++:c++],h=e[f!=d&&e[f].f<e[c].f?f++:c++],e[d++]={s:-1,f:l.f+h.f,l,r:h};for(var u=r[0].s,i=1;i<s;++i)r[i].s>u&&(u=r[i].s);var p=new en(u+1),x=vl(e[d-1],p,0);if(x>t){var i=0,g=0,m=x-t,_=1<<m;for(r.sort(function(v,M){return p[M.s]-p[v.s]||v.f-M.f});i<s;++i){var b=r[i].s;if(p[b]>t)g+=_-(1<<x-p[b]),p[b]=t;else break}for(g>>=m;g>0;){var T=r[i].s;p[T]<t?g-=1<<t-p[T]++-1:++i}for(;i>=0&&g;--i){var E=r[i].s;p[E]==t&&(--p[E],++g)}x=t}return{t:new Xt(p),l:x}},vl=function(n,t,e){return n.s==-1?Math.max(vl(n.l,t,e+1),vl(n.r,t,e+1)):t[n.s]=e},lh=function(n){for(var t=n.length;t&&!n[--t];);for(var e=new en(++t),i=0,s=n[0],r=1,a=function(l){e[i++]=l},o=1;o<=t;++o)if(n[o]==s&&o!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=n[o]}return{c:e.subarray(0,i),n:t}},Gs=function(n,t){for(var e=0,i=0;i<t.length;++i)e+=n[i]*t[i];return e},Sl=function(n,t,e){var i=e.length,s=Zs(t+2);n[s]=i,n[s+1]=i>>8,n[s+2]=n[s]^255,n[s+3]=n[s+1]^255;for(var r=0;r<i;++r)n[s+r+4]=e[r];return(s+4+i)*8},ch=function(n,t,e,i,s,r,a,o,l,h,f){ti(t,f++,e),++s[256];for(var d=ml(s,15),c=d.t,u=d.l,p=ml(r,15),x=p.t,g=p.l,m=lh(c),_=m.c,b=m.n,T=lh(x),E=T.c,w=T.n,v=new en(19),M=0;M<_.length;++M)++v[_[M]&31];for(var M=0;M<E.length;++M)++v[E[M]&31];for(var I=ml(v,7),R=I.t,L=I.l,N=19;N>4&&!R[Yr[N-1]];--N);var P=h+5<<3,U=Gs(s,xi)+Gs(r,Ws)+a,O=Gs(s,c)+Gs(r,x)+a+14+3*N+Gs(v,R)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&P<=U&&P<=O)return Sl(t,f,n.subarray(l,l+h));var W,B,Z,H;if(ti(t,f,1+(O<U)),f+=2,O<U){W=Tn(c,u,0),B=c,Z=Tn(x,g,0),H=x;var K=Tn(R,L,0);ti(t,f,b-257),ti(t,f+5,w-1),ti(t,f+10,N-4),f+=14;for(var M=0;M<N;++M)ti(t,f+3*M,R[Yr[M]]);f+=3*N;for(var ct=[_,E],vt=0;vt<2;++vt)for(var Dt=ct[vt],M=0;M<Dt.length;++M){var Y=Dt[M]&31;ti(t,f,K[Y]),f+=R[Y],Y>15&&(ti(t,f,Dt[M]>>5&127),f+=Dt[M]>>12)}}else W=fd,B=xi,Z=pd,H=Ws;for(var M=0;M<o;++M){var z=i[M];if(z>255){var Y=z>>18&31;Vs(t,f,W[Y+257]),f+=B[Y+257],Y>7&&(ti(t,f,z>>23&31),f+=Ys[Y]);var xt=z&31;Vs(t,f,Z[xt]),f+=H[xt],xt>3&&(Vs(t,f,z>>5&8191),f+=$s[xt])}else Vs(t,f,W[z]),f+=B[z]}return Vs(t,f,W[256]),f+B[256]},vd=new Kr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),vi=new Xt(0),xd=function(n,t,e,i,s,r){var a=r.z==null?n.length:r.z,o=new Xt(i+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(i,o.length-s),h=r.l,f=(r.r||0)&7,d=r.w||0;if(t){f&&(l[0]=r.r>>3);for(var c=vd[t-1],u=c>>13,p=c&8191,x=(1<<e)-1,g=r.p||new en(32768),m=r.h||new en(x+1),_=Math.ceil(e/3),b=2*_,T=function(fe){return(n[fe]^n[fe+1]<<_^n[fe+2]<<b)&x},E=new Kr(25e3),w=new en(288),v=new en(32),M=0,I=0,R=r.i||0,L=0,N=d;R+2<a;++R){var P=T(R),U=R&32767,O=m[P];if(g[U]=O,m[P]=U,d<=R){var W=a-R;if((M>7e3||L>24576)&&(W>423||!h)){f=ch(n,l,0,E,w,v,I,L,N,R-N,f),L=M=I=0,N=R;for(var B=0;B<286;++B)w[B]=0;for(var B=0;B<30;++B)v[B]=0}var Z=2,H=0,K=p,ct=U-O&32767;if(W>2&&P==T(R-ct))for(var vt=Math.min(u,W)-1,Dt=Math.min(32767,R),Y=Math.min(258,W);ct<=Dt&&--K&&U!=O;){if(n[R+Z]==n[R+Z-ct]){for(var z=0;z<Y&&n[R+z]==n[R+z-ct];++z);if(z>Z){if(Z=z,H=ct,z>vt)break;for(var xt=Math.min(ct,z-2),At=0,B=0;B<xt;++B){var ft=R-ct+B&32767,Bt=g[ft],ce=ft-Bt&32767;ce>At&&(At=ce,O=ft)}}}U=O,O=g[U],ct+=U-O&32767}if(H){E[L++]=268435456|gl[Z]<<18|oh[H];var Rt=gl[Z]&31,Jt=oh[H]&31;I+=Ys[Rt]+$s[Jt],++w[257+Rt],++v[Jt],d=R+Z,++M}else E[L++]=n[R],++w[n[R]]}}for(R=Math.max(R,d);R<a;++R)E[L++]=n[R],++w[n[R]];f=ch(n,l,h,E,w,v,I,L,N,R-N,f),h||(r.r=f&7|l[f/8|0]<<3,f-=7,r.h=m,r.p=g,r.i=R)}else{for(var Wt=Math.max(a,d+h),R=d;R<Wt;R+=65535){var qt=R+65535;qt>=a&&(l[f/8|0]=h,qt=a),f=Sl(l,f+1,n.subarray(R,qt))}r.i=a}return An(o,0,i+Zs(f)+s)},_d=(function(){for(var n=new Int32Array(256),t=0;t<256;++t){for(var e=t,i=9;--i;)e=(e&1&&-306674912)^e>>>1;n[t]=e}return n})(),Js=function(){var n=-1;return{p:function(t){for(var e=n,i=0;i<t.length;++i)e=_d[e&255^t[i]]^e>>>8;n=e},d:function(){return~n}}},bl=function(){var n=1,t=0;return{p:function(e){for(var i=n,s=t,r=e.length|0,a=0;a!=r;){for(var o=Math.min(a+2655,r);a<o;++a)s+=i+=e[a];i=(i&65535)+15*(i>>16),s=(s&65535)+15*(s>>16)}n=i,t=s},d:function(){return n%=65521,t%=65521,(n&255)<<24|(n&65280)<<8|(t&255)<<8|t>>8}}},as=function(n,t,e,i,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new Xt(r.length+n.length);a.set(r),a.set(n,r.length),n=a,s.w=r.length}return xd(n,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+t.mem,e,i,s)},Ks=function(n,t){var e={};for(var i in n)e[i]=n[i];for(var i in t)e[i]=t[i];return e},h_=function(n,t,e){for(var i=n(),s=n.toString(),r=s.slice(s.indexOf("[")+1,s.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<i.length;++a){var o=i[a],l=r[a];if(typeof o=="function"){t+=";"+l+"=";var h=o.toString();if(o.prototype)if(h.indexOf("[native code]")!=-1){var f=h.indexOf(" ",8)+1;t+=h.slice(f,h.indexOf("(",f))}else{t+=h;for(var d in o.prototype)t+=";"+l+".prototype."+d+"="+o.prototype[d].toString()}else t+=h}else e[l]=o}return t},fl=[],yd=function(n,t,e,i,s){if(!fl[i]){for(var r="",a={},o=0;o<n.length;++o)r=h_(n[o],r,a);fl[i]={c:r,e:a}}var l=Ks({},fl[i].e);return l_(fl[i].c+";$x$="+e.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+t+"}",i,l,s)},Qs=function(){return[Xt,en,Kr,Ys,$s,Yr,vh,ud,dd,md,$r,gd,Tn,dl,wn,pl,Zs,An,Tt,Qr,nr,zi,xh]},js=function(){return[Xt,en,Kr,Ys,$s,Yr,gl,oh,fd,xi,pd,Ws,$r,vd,vi,Tn,ti,Vs,ml,vl,lh,Gs,Sl,ch,Zs,An,xd,as,jr,zi]},Md=function(){return[_h,Mh,ae,Js,_d]},Sd=function(){return[yh,Td]},bd=function(){return[Sh,ae,bl]},wd=function(){return[bh]},zi=function(n){return postMessage(n,[n.buffer])},xh=function(n){return n&&{out:n.size&&new Xt(n.size),dictionary:n.dictionary}},tr=function(n,t,e,i,s,r){var a=yd(e,"onmessage=$x$",i,s,function(o,l){a.terminate(),r(o,l)});return a.postMessage([n,t],t.consume?[n.buffer]:[]),function(){a.terminate()}},er=function(n,t,e,i,s,r,a){var o=0,l=yd(n,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",i,s,function(h,f){t.ondata||Tt(5),h?(l.terminate(),t.ondata(h,null,null)):Array.isArray(f)?f.length==1?(t.queuedSize-=f[0],t.ondrain&&t.ondrain(f[0]),o==3&&!t.queuedSize&&l.terminate()):(f[1]&&(o|=2),t.ondata(h,f[0],f[1])):a(f)});l.postMessage(e),t.queuedSize=0,t.push=function(h,f){t.ondata||Tt(5),o&&t.ondata(Tt(4,0,1),null,null),t.queuedSize+=h.length,f&&(o|=1),l.postMessage([h,f],Object.prototype.toString.call(h.buffer)=="[object ArrayBuffer]"?[h.buffer]:[])},t.terminate=function(){l.terminate()},r&&(t.flush=function(h){l.postMessage([0,h])})},tn=function(n,t){return n[t]|n[t+1]<<8},be=function(n,t){return(n[t]|n[t+1]<<8|n[t+2]<<16|n[t+3]<<24)>>>0},ss=function(n,t){return be(n,t)+be(n,t+4)*4294967296},ae=function(n,t,e){for(;e;++t)n[t]=e,e>>>=8},ei=function(n,t,e){for(;e;++t)e-=n[t]=e%256,e/=256},_h=function(n,t){var e=t.filename;if(n[0]=31,n[1]=139,n[2]=8,n[8]=t.level<2?4:t.level==9?2:0,n[9]=3,t.mtime!=0&&ae(n,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),e){n[3]=8;for(var i=0;i<=e.length;++i)n[i+10]=e.charCodeAt(i)}},yh=function(n){(n[0]!=31||n[1]!=139||n[2]!=8)&&Tt(6,"invalid gzip data");var t=n[3],e=10;t&4&&(e+=(n[10]|n[11]<<8)+2);for(var i=(t>>3&1)+(t>>4&1);i>0;i-=!n[e++]);return e+(t&2)},Td=function(n){var t=n.length;return(n[t-4]|n[t-3]<<8|n[t-2]<<16|n[t-1]<<24)>>>0},Mh=function(n){return 10+(n.filename?n.filename.length+1:0)},Sh=function(n,t){var e=t.level,i=e==0?0:e<6?1:e==9?3:2;if(n[0]=120,n[1]=i<<6|(t.dictionary&&32),n[1]|=31-(n[0]<<8|n[1])%31,t.dictionary){var s=bl();s.p(t.dictionary),ae(n,2,s.d())}},bh=function(n,t){return((n[0]&15)!=8||n[0]>>4>7||(n[0]<<8|n[1])%31)&&Tt(6,"invalid zlib data"),(n[1]>>5&1)==+!t&&Tt(6,"invalid zlib data: "+(n[1]&32?"need":"unexpected")+" dictionary"),(n[1]>>3&4)+2};En=(function(){function n(t,e){if(typeof t=="function"&&(e=t,t={}),this.ondata=e,this.o=t||{},this.s={l:0,z:0},this.b=new Xt(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i),this.s.z=this.s.w=i.length}}return n.prototype.p=function(t,e){this.ondata(as(t,this.o,0,0,this.s),e)},n.prototype.push=function(t,e){this.ondata||Tt(5),this.s.l&&Tt(4);var i=t.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var s=new Xt(i&-32768);s.set(this.b.subarray(0,this.s.z)),this.b=s}var r=this.b.length-this.s.z;this.b.set(t.subarray(0,r),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(r),32768),this.s.z=t.length-r+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=e&1,(this.s.z>this.s.w+8191||e)&&(this.p(this.b,e||!1),this.s.w=this.s.i,this.s.i-=2),e&&(this.s=this.o={l:1},this.b=vi)},n.prototype.flush=function(t){if(this.ondata||Tt(5),this.s.l&&Tt(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var e=new Xt(6);e[0]=this.s.r>>3;var i=Sl(e,(this.s.r&7)+1,vi);this.s.r=0,this.ondata(e.subarray(0,i>>3),!1)}},n})(),Ed=(function(){function n(t,e){er([js,function(){return[En]}],this,os.call(this,t,e),function(i){return new En(i)},6,1)}return n})();nn=(function(){function n(t,e){typeof t=="function"&&(e=t,t={}),this.ondata=e;var i=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:i?i.length:0},this.o=new Xt(32768),this.p=new Xt(0),i&&this.o.set(i)}return n.prototype.e=function(t){if(this.ondata||Tt(5),this.d&&Tt(4),!this.p.length)this.p=t;else if(t.length){var e=new Xt(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}},n.prototype.c=function(t){this.s.i=+(this.d=t||!1);var e=this.s.b,i=Qr(this.p,this.s,this.o);if(this.ondata(An(i,e,this.s.b),this.d),this.o=new Xt(i.buffer,i.byteOffset),this.s.b>262144){var s=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Xt(524288)),this.o.set(s),this.s.b=32768}this.p=An(this.p,this.s.p/8|0),this.s.p&=7},n.prototype.push=function(t,e){this.e(t),this.c(e)},n})(),wh=(function(){function n(t,e){er([Qs,function(){return[nn]}],this,os.call(this,t,e),function(i){return new nn(i)},7,0)}return n})();hh=(function(){function n(t,e){this.c=Js(),this.l=0,this.v=1,En.call(this,t,e)}return n.prototype.push=function(t,e){this.c.p(t),this.l+=t.length,En.prototype.push.call(this,t,e)},n.prototype.p=function(t,e){var i=as(t,this.o,this.v&&Mh(this.o),e&&8,this.s);this.v&&(_h(i,this.o),this.v=0),e&&(ae(i,i.length-8,this.c.d()),ae(i,i.length-4,this.l)),this.ondata(i,e)},n.prototype.flush=function(t){En.prototype.flush.call(this,t)},n})(),u_=(function(){function n(t,e){er([js,Md,function(){return[En,hh]}],this,os.call(this,t,e),function(i){return new hh(i)},8,1)}return n})();xl=(function(){function n(t,e){this.v=1,this.r=0,nn.call(this,t,e)}return n.prototype.push=function(t,e){for(;;){if(nn.prototype.e.call(this,t),this.r+=t.length,this.v){var i=this.p.subarray(this.v-1),s=i.length>3?yh(i):4;if(s>i.length){if(!e)return}else this.v>1&&this.onmember&&this.onmember(this.r-i.length);this.p=i.subarray(s),this.v=0}if(nn.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=Zs(this.s.p)+9,this.s={i:0},this.o=new Xt(0),t=new Xt(0)}e&&nn.prototype.c.call(this,e)},n})(),Rd=(function(){function n(t,e){var i=this;er([Qs,Sd,function(){return[nn,xl]}],this,os.call(this,t,e),function(s){var r=new xl(s);return r.onmember=function(a){return postMessage(a)},r},9,0,function(s){return i.onmember&&i.onmember(s)})}return n})();fh=(function(){function n(t,e){this.c=bl(),this.v=1,En.call(this,t,e)}return n.prototype.push=function(t,e){this.c.p(t),En.prototype.push.call(this,t,e)},n.prototype.p=function(t,e){var i=as(t,this.o,this.v&&(this.o.dictionary?6:2),e&&4,this.s);this.v&&(Sh(i,this.o),this.v=0),e&&ae(i,i.length-4,this.c.d()),this.ondata(i,e)},n.prototype.flush=function(t){En.prototype.flush.call(this,t)},n})(),d_=(function(){function n(t,e){er([js,bd,function(){return[En,fh]}],this,os.call(this,t,e),function(i){return new fh(i)},10,1)}return n})();yl=(function(){function n(t,e){nn.call(this,t,e),this.v=t&&t.dictionary?2:1}return n.prototype.push=function(t,e){if(nn.prototype.e.call(this,t),this.v){if(this.p.length<6&&!e)return;this.p=this.p.subarray(bh(this.p,this.v-1)),this.v=0}e&&(this.p.length<4&&Tt(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),nn.prototype.c.call(this,e)},n})(),Id=(function(){function n(t,e){er([Qs,wd,function(){return[nn,yl]}],this,os.call(this,t,e),function(i){return new yl(i)},11,0)}return n})();ph=(function(){function n(t,e){this.o=os.call(this,t,e)||{},this.G=xl,this.I=nn,this.Z=yl}return n.prototype.i=function(){var t=this;this.s.ondata=function(e,i){t.ondata(e,i)}},n.prototype.push=function(t,e){if(this.ondata||Tt(5),this.s)this.s.push(t,e);else{if(this.p&&this.p.length){var i=new Xt(this.p.length+t.length);i.set(this.p),i.set(t,this.p.length),this.p=i}else this.p=t;(this.p.length>2||e)&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,e),this.p=null)}},n})(),m_=(function(){function n(t,e){ph.call(this,t,e),this.queuedSize=0,this.G=Rd,this.I=wh,this.Z=Id}return n.prototype.i=function(){var t=this;this.s.ondata=function(e,i,s){t.ondata(e,i,s)},this.s.ondrain=function(e){t.queuedSize-=e,t.ondrain&&t.ondrain(e)}},n.prototype.push=function(t,e){this.queuedSize+=t.length,ph.prototype.push.call(this,t,e)},n})();Eh=function(n,t,e,i){for(var s in n){var r=n[s],a=t+s,o=i;Array.isArray(r)&&(o=Ks(i,r[1]),r=r[0]),ArrayBuffer.isView(r)?e[a]=[r,o]:(e[a+="/"]=[new Xt(0),o],Eh(r,a,e,i))}},od=typeof TextEncoder<"u"&&new TextEncoder,mh=typeof TextDecoder<"u"&&new TextDecoder,Ld=0;try{mh.decode(vi,{stream:!0}),Ld=1}catch{}Dd=function(n){for(var t="",e=0;;){var i=n[e++],s=(i>127)+(i>223)+(i>239);if(e+s>n.length)return{s:t,r:An(n,e-1)};s?s==3?(i=((i&15)<<18|(n[e++]&63)<<12|(n[e++]&63)<<6|n[e++]&63)-65536,t+=String.fromCharCode(55296|i>>10,56320|i&1023)):s&1?t+=String.fromCharCode((i&31)<<6|n[e++]&63):t+=String.fromCharCode((i&15)<<12|(n[e++]&63)<<6|n[e++]&63):t+=String.fromCharCode(i)}},x_=(function(){function n(t){this.ondata=t,Ld?this.t=new TextDecoder:this.p=vi}return n.prototype.push=function(t,e){if(this.ondata||Tt(5),e=!!e,this.t){this.ondata(this.t.decode(t,{stream:!0}),e),e&&(this.t.decode().length&&Tt(8),this.t=null);return}this.p||Tt(4);var i=new Xt(this.p.length+t.length);i.set(this.p),i.set(t,this.p.length);var s=Dd(i),r=s.s,a=s.r;e?(a.length&&Tt(8),this.p=null):this.p=a,this.ondata(r,e)},n})(),__=(function(){function n(t){this.ondata=t,this.p=""}return n.prototype.push=function(t,e){if(this.ondata||Tt(5),this.d&&Tt(4),t=this.p+t,t&&!e){var i=t.length-((t.charCodeAt(t.length-1)&64512)==55296);this.p=t.slice(i),t=t.slice(0,i)}this.ondata(Bi(t),this.d=e||!1)},n})();Nd=function(n){return n==1?3:n<6?2:n==9?1:0},Ud=function(n,t){return t+30+tn(n,t+26)+tn(n,t+28)},Fd=function(n,t,e){return t?gh(n):e?e(n):gh(n,!0)},Od=function(n){return new Date((n>>25)+1980,(n>>21&15)-1,n>>16&31,n>>11&31,n>>5&63,(n&31)<<1)},Bd=function(n,t,e){var i=tn(n,t+28),s=tn(n,t+30),r=Fd(n.subarray(t+46,t+46+i),tn(n,t+8)&2048,e),a=t+46+i,o=zd(n,a,s,be(n,t+20),be(n,t+24),be(n,t+42)),l=o[0],h=o[1],f=o[2];return[tn(n,t+10),Od(be(n,t+12)),l,h,r,a+s+tn(n,t+32),be(n,t+38),f]},zd=function(n,t,e,i,s,r){var a=i==4294967295,o=s==4294967295,l=r==4294967295,h=t+e,f=a+o+l;if(f){for(;t+4<h;t+=4+tn(n,t+2))if(tn(n,t)==1)return[a?ss(n,t+4+8*o):i,o?ss(n,t+4):s,l?ss(n,t+4+8*(o+a)):r,1]}return[i,s,r,0]},Zr=function(n){var t=0;if(n)for(var e in n){var i=n[e].length;t+=i+4}return t>65535&&Tt(9),t},Xs=function(n,t,e){return Math.max(n,t,e)>4294967295?e<0?20:28:0},qs=function(n,t,e,i,s,r,a,o){var l=i.length,h=o&&o.length,f=e.extra,d=e.size;f&&f[1]&&Tt(9),ae(n,t,a>=0?33639248:67324752),t+=4,a>=0&&(n[t++]=20,n[t++]=e.os),n[t]=20,t+=2,n[t++]=e.flag<<1|(r<0&&8),n[t++]=s&&8,n[t++]=e.compression,n[t++]=e.compression>>8;var c=new Date(e.mtime==null?Date.now():e.mtime),u=c.getFullYear()-1980;if((u<0||u>119)&&Tt(10),ae(n,t,u<<25|c.getMonth()+1<<21|c.getDate()<<16|c.getHours()<<11|c.getMinutes()<<5|c.getSeconds()>>1),t+=4,r>=0){var p=Xs(d,r,a);if(p){var x=new Xt(p-4);f=Ks(f||{},{1:x}),ei(x,0,d),ei(x,8,r),a>=0&&(ei(x,16,a),a=4294967295),d=r=4294967295}ae(n,t,e.crc),ae(n,t+4,r),ae(n,t+8,d)}ae(n,t+12,l),ae(n,t+14,Zr(f)),t+=16,a>=0&&(ae(n,t,h),ae(n,t+6,e.attrs),ae(n,t+10,a),t+=14),n.set(i,t),t+=l;for(var g in f){var m=f[g],_=m.length;ae(n,t,+g),ae(n,t+2,_),n.set(m,t+4),t+=4+_}return h&&(n.set(o,t),t+=h),t},Ah=function(n,t){return n>65535||t>4294967295?98:22},Rh=function(n,t,e,i,s,r){(i>65535||r>4294967295)&&(ae(n,t,101075792),n[t+4]=44,n[t+12]=n[t+14]=45,ei(n,t+24,i),ei(n,t+32,i),ei(n,t+40,s),ei(n,t+48,r),ae(n,t+56,117853008),ei(n,t+64,t+e),n[t+72]=1,i=65535,s=r=4294967295,t+=76),ae(n,t,101010256),ae(n,t+8,i),ae(n,t+10,i),ae(n,t+12,s),ae(n,t+16,r)},Jr=(function(){function n(t){this.filename=t,this.c=Js(),this.size=0,this.compression=0}return n.prototype.process=function(t,e){this.ondata(null,t,e)},n.prototype.push=function(t,e){this.ondata||Tt(5),this.c.p(t),this.size+=t.length,e&&(this.crc=this.c.d()),this.process(t,e||!1)},n})(),y_=(function(){function n(t,e){var i=this;e||(e={}),Jr.call(this,t),this.d=new En(e,function(s,r){i.ondata(null,s,r)}),this.compression=8,this.flag=Nd(e.level)}return n.prototype.process=function(t,e){try{this.d.push(t,e)}catch(i){this.ondata(i,null,null)}},n.prototype.push=function(t,e){Jr.prototype.push.call(this,t,e)},n})(),M_=(function(){function n(t,e){var i=this;e||(e={}),Jr.call(this,t),this.d=new Ed(e,function(s,r,a){i.ondata(s,r,a)}),this.compression=8,this.flag=Nd(e.level),this.terminate=this.d.terminate}return n.prototype.process=function(t,e){this.d.push(t,e)},n.prototype.push=function(t,e){Jr.prototype.push.call(this,t,e)},n})(),S_=(function(){function n(t){this.ondata=t,this.u=[],this.d=1}return n.prototype.add=function(t){var e=this;this.ondata||Tt(5);try{this.d&2&&Tt(4+(this.d&1)*8);var i=Bi(t.filename),s=i.length,r=t.comment,a=r&&Bi(r),o=a?a.length:0,l=s!=t.filename.length||a&&r.length!=o,h=s+Zr(t.extra)+30;s>65535&&Tt(11),o>65535&&Tt(15);var f=new Xt(h);qs(f,0,t,i,l,-1,-1);var d=[f],c=function(){for(var m=0,_=d;m<_.length;m++){var b=_[m];e.ondata(null,b,!1)}d=[]},u=this.d;this.d=0;var p=this.u.length,x=Ks(t,{f:i,u:l,o:a,t:function(){t.terminate&&t.terminate()},r:function(){if(c(),u){var m=e.u[p+1];m?rs(m.r):e.d=1}u=1}}),g=0;t.ondata=function(m,_,b){if(m)e.ondata(m,_,b),e.terminate();else if(g+=_.length,d.push(_),b){var T=Math.max(g,t.size)>4294967295,E=new Xt(T?24:16);ae(E,0,134695760),ae(E,4,t.crc),ei(E,8,g),ei(E,T?16:12,t.size),d.push(E),x.c=g,x.b=h+g+E.length,x.crc=t.crc,x.size=t.size,u&&x.r(),u=1}else u&&c()},this.u.push(x)}catch(m){this.ondata(m,null,null)}},n.prototype.end=function(){var t=this;if(this.d&2){this.ondata(Tt(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){t.d&1&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var t=0,e=0,i=0,s=0,r=0,a=this.u;r<a.length;r++){var o=a[r];i+=46+o.f.length+Zr(o.extra)+Xs(o.size,o.c,s)+(o.o?o.o.length:0),s+=o.b}for(var l=new Xt(i+Ah(this.u.length,s)),h=0,f=this.u;h<f.length;h++){var o=f[h];t=qs(l,t,o,o.f,o.u,o.c,e,o.o),e+=o.b}Rh(l,t,s,this.u.length,i,e),this.ondata(null,l,!0),this.d=2},n.prototype.terminate=function(){for(var t=0,e=this.u;t<e.length;t++){var i=e[t];i.t()}this.d=2},n})();kd=(function(){function n(){}return n.prototype.push=function(t,e){this.ondata(null,t,e)},n.compression=0,n})(),T_=(function(){function n(){var t=this;this.i=new nn(function(e,i){t.ondata(null,e,i)})}return n.prototype.push=function(t,e){try{this.i.push(t,e)}catch(i){this.ondata(i,null,null)}},n.compression=8,n})(),E_=(function(){function n(t,e){var i=this;e<32e4?this.i=new nn(function(s,r){i.ondata(null,s,r)}):(this.i=new wh(function(s,r,a){i.ondata(s,r,a)}),this.terminate=this.i.terminate)}return n.prototype.push=function(t,e){this.i.terminate&&(t=An(t,0));try{this.i.push(t,e)}catch(i){this.ondata(i,null,null)}},n.compression=8,n})(),A_=(function(){function n(t){this.onfile=t,this.k=[[]],this.o={0:kd},this.c=0,this.p=vi}return n.prototype.push=function(t,e){var i=this;for(this.onfile||Tt(5),this.p||Tt(4);;)if(this.c>0){var s=Math.min(this.c,t.length),r=t.subarray(0,s);if(this.c-=s,this.d?this.d.push(r,!this.c):this.k[0].push(r),t=t.subarray(s),!t.length)break}else{var a=0,o=0,l=void 0,h=void 0;this.p.length?t.length?(h=new Xt(this.p.length+t.length),h.set(this.p),h.set(t,this.p.length)):h=this.p:h=t;for(var f=h.length,d=this.c,c=d&&this.d,u=function(){var m=be(h,o);if(m==67324752){a=1,l=o,p.d=null,p.c=0;var _=tn(h,o+6),b=tn(h,o+8),T=_&2048,E=_&8,w=tn(h,o+26),v=tn(h,o+28);if(f>o+30+w+v){var M=[];p.k[1]=p.k[0],p.k[0]=M,a=2;var I=Od(be(h,o+10)),R=be(h,o+18),L=be(h,o+22),N=Fd(h.subarray(o+30,o+=30+w),T,p.filenameDecoder),P=zd(h,o,v,R,L,0),U=P[0],O=P[1],W=P[3];E&&(U=-1-W),o+=v,p.c=U;var B,Z={name:N,compression:b,mtime:I,start:function(){if(Z.ondata||Tt(5),!U)Z.ondata(null,vi,!0);else{var H=i.o[b];H||Z.ondata(Tt(14,"unknown compression type "+b,1),null,null),B=U<0?new H(N):new H(N,U,O),B.ondata=function(Dt,Y,z){Z.ondata(Dt,Y,z)};for(var K=0,ct=M;K<ct.length;K++){var vt=ct[K];B.push(vt,!1)}i.k[0]==M&&i.c?i.d=B:B.push(vi,!0)}},terminate:function(){B&&B.terminate&&B.terminate()}};U>=0&&(Z.size=U,Z.originalSize=O),p.onfile(Z)}return"break"}else if(d){if(m==134695760)return l=o+=12+(d==-2&&8),a=3,p.c=0,"break";if(m==33639248)return l=o,a=3,p.c=0,"break"}},p=this;o<f-4;++o){var x=u();if(x==="break")break}if(this.p=vi,d<0){var g=a?h.subarray(0,l-12-(d==-2&&8)-(be(h,l-16)==134695760&&4)):h.subarray(0,o);c?c.push(g,!!a):this.k[+(a==2)].push(g)}if(t=h.subarray(o),a<2){this.p=t;break}}e&&(this.c&&Tt(13),this.p=null)},n.prototype.register=function(t){this.o[t.compression]=t},n})(),rs=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(n){n()}});var Hu=0,xc=1,Vu=2;var Dr=1,Gu=2,Us=3,Zn=0,ze=1,on=2,ji=0,Fs=1,_c=2,yc=3,Mc=4,xo=5;var ts=100,Wu=101,Xu=102,qu=103,Yu=104,$u=200,Nr=201,Zu=202,Ju=203,Sc=204,Ur=205,Ku=206,Qu=207,ju=208,tf=209,ef=210,nf=211,sf=212,rf=213,af=214,ka=0,Ha=1,Va=2,Es=3,Ga=4,Wa=5,Xa=6,qa=7,bc=0,of=1,lf=2,Jn=0,wc=1,Tc=2,Ec=3,Ac=4,Rc=5,Cc=6,Ic=7;var Pc=300,di=301,Ni=302,Fr=303,Or=304,As=1e3,Vn=1001,Ya=1002,xe=1003,_o=1004;var Lc=1005;var Re=1006,cf=1007;var pi=1008;var Qe=1009,Dc=1010,Nc=1011,Os=1012,yo=1013,On=1014,bn=1015,ln=1016,Mo=1017,So=1018,es=1020,Uc=35902,Fc=35899,Oc=1021,Bc=1022,je=1023,Wn=1026,Kn=1027,zc=1028,bo=1029,Ui=1030,wo=1031;var To=1033,Br=33776,zr=33777,kr=33778,Hr=33779,Eo=35840,Ao=35841,Ro=35842,Co=35843,Io=36196,Po=37492,Lo=37496,Do=37488,No=37489,Vr=37490,Uo=37491,Fo=37808,Oo=37809,Bo=37810,zo=37811,ko=37812,Ho=37813,Vo=37814,Go=37815,Wo=37816,Xo=37817,qo=37818,Yo=37819,$o=37820,Zo=37821,Jo=36492,Ko=36494,Qo=36495,jo=36283,tl=36284,Gr=36285,el=36286;var dr=2300,$a=2301,Oa=2302,uc=2303,fc=2400,dc=2401,pc=2402;var hf=3200;var kc=0,uf=1,mi="",Fe="srgb",pr="srgb-linear",mr="linear",le="srgb";var Ba=7680;var ff=519,df=512,pf=513,mf=514,Hc=515,gf=516,vf=517,Vc=518,Gc=519,Wc=35044,Xc=35048;var mn="300 es",Mn=2e3,gr=2001;function Fp(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}var Op={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Op.Float16Array=Float16Array);function Bp(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}function Rs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function xf(){let n=Rs("canvas");return n.style.display="block",n}var du={},Cs=null;function vr(...n){let t="THREE."+n.shift();Cs?Cs("log",t,...n):console.log(t,...n)}function _f(n){let t=n[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=n[1];e&&e.isStackTrace?n[0]+=" "+e.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function Ht(...n){n=_f(n);let t="THREE."+n.shift();if(Cs)Cs("warn",t,...n);else{let e=n[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...n)}}function zt(...n){n=_f(n);let t="THREE."+n.shift();if(Cs)Cs("error",t,...n);else{let e=n[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...n)}}function Gn(...n){let t=n.join(" ");t in du||(du[t]=!0,Ht(...n))}function yf(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}var Mf={[ka]:ka,[Va]:Xa,[Ga]:Ga,[Es]:Wa,[Ha]:Ha,[Xa]:Va,[qa]:qa,[Wa]:Es},Xn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){let i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){let i=this._listeners;if(i===void 0)return;let s=i[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let i=e[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Vl=Math.PI/180,Za=180/Math.PI;function ns(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]).toLowerCase()}function ee(n,t,e){return Math.max(t,Math.min(e,n))}function zp(n,t){return(n%t+t)%t}function Gl(n,t,e){return(1-e)*n+e*t}function nl(n){return Math.pow(2,Math.floor(Math.log2(n)))}function il(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Sf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/e,-1)}function bf(n,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return n;let e=il(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*e)}var $t=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Sn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],f=i[s+2],d=i[s+3],c=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==c||h!==u||f!==p){let g=l*c+h*u+f*p+d*x;g<0&&(c=-c,u=-u,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+c*o,h=h*m+u*o,f=f*m+p*o,d=d*m+x*o}else{l=l*m+c*o,h=h*m+u*o,f=f*m+p*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+h*h+f*f+d*d);l*=_,h*=_,f*=_,d*=_}}t[e]=l,t[e+1]=h,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],f=i[s+3],d=r[a],c=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+f*d+l*u-h*c,t[e+1]=l*p+f*c+h*d-o*u,t[e+2]=h*p+f*u+o*c-l*d,t[e+3]=f*p-o*d-l*c-h*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),f=o(s/2),d=o(r/2),c=l(i/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=c*f*d+h*u*p,this._y=h*u*d-c*f*p,this._z=h*f*p+c*u*d,this._w=h*f*d-c*u*p;break;case"YXZ":this._x=c*f*d+h*u*p,this._y=h*u*d-c*f*p,this._z=h*f*p-c*u*d,this._w=h*f*d+c*u*p;break;case"ZXY":this._x=c*f*d-h*u*p,this._y=h*u*d+c*f*p,this._z=h*f*p+c*u*d,this._w=h*f*d-c*u*p;break;case"ZYX":this._x=c*f*d-h*u*p,this._y=h*u*d+c*f*p,this._z=h*f*p-c*u*d,this._w=h*f*d+c*u*p;break;case"YZX":this._x=c*f*d+h*u*p,this._y=h*u*d+c*f*p,this._z=h*f*p-c*u*d,this._w=h*f*d-c*u*p;break;case"XZY":this._x=c*f*d-h*u*p,this._y=h*u*d-c*f*p,this._z=h*f*p+c*u*d,this._w=h*f*d+c*u*p;break;default:Ht("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],f=e[6],d=e[10],c=i+o+d;if(c>0){let u=.5/Math.sqrt(c+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-h)*u,this._z=(a-s)*u}else if(i>o&&i>d){let u=2*Math.sqrt(1+i-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+h)/u}else if(o>d){let u=2*Math.sqrt(1+o-i-d);this._w=(r-h)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-i-o);this._w=(a-s)/u,this._x=(r+h)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<1e-8?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ee(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,f=e._w;return this._x=i*f+a*o+s*h-r*l,this._y=s*f+a*l+r*o-i*h,this._z=r*f+a*h+i*l-s*o,this._w=a*f-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let h=Math.acos(o),f=Math.sin(h);l=Math.sin(l*h)/f,e=Math.sin(e*h)/f,this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+i*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,i=0){this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pu.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pu.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),f=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*h+a*d-o*f,this.y=i+l*f+o*h-r*d,this.z=s+l*d+r*f-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Wl.copy(this).projectOnVector(t),this.sub(Wl)}reflect(t){return this.sub(Wl.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(ee(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Wl=new G,pu=new Sn,Vt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,i,s,r,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=i,f[7]=a,f[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],f=i[4],d=i[7],c=i[2],u=i[5],p=i[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],T=s[7],E=s[2],w=s[5],v=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*b+l*w,r[6]=a*m+o*T+l*v,r[1]=h*x+f*_+d*E,r[4]=h*g+f*b+d*w,r[7]=h*m+f*T+d*v,r[2]=c*x+u*_+p*E,r[5]=c*g+u*b+p*w,r[8]=c*m+u*T+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8];return e*a*f-e*o*h-i*r*f+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],d=f*a-o*h,c=o*l-f*r,u=h*r-a*l,p=e*d+i*c+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*h-f*i)*x,t[2]=(o*i-s*a)*x,t[3]=c*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(i*l-h*e)*x,t[8]=(a*e-i*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return Gn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Xl.makeScale(t,e)),this}rotate(t){return Gn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Xl.makeRotation(-t)),this}translate(t,e){return Gn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Xl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xl=new Vt,mu=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),gu=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function kp(){let n={enabled:!0,workingColorSpace:pr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=ci(s.r),s.g=ci(s.g),s.b=ci(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ts(s.r),s.g=Ts(s.g),s.b=Ts(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===mi?mr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[pr]:{primaries:t,whitePoint:i,transfer:mr,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:i,transfer:le,toXYZ:mu,fromXYZ:gu,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),n}var te=kp();function ci(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ts(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var us,Ja=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{us===void 0&&(us=Rs("canvas")),us.width=t.width,us.height=t.height;let s=us.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),i=us}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ci(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ci(e[i]/255)*255):e[i]=ci(e[i]);return{data:e,width:t.width,height:t.height}}else return Ht("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hp=0,Is=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Hp++}),this.uuid=ns(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ql(s[a].image)):r.push(ql(s[a]))}else r=ql(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ql(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(Ht("Texture: Unable to serialize Texture."),{})}var Vp=0,Yl=new G,Je=class n extends Xn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Vn,s=Vn,r=Re,a=pi,o=je,l=Qe,h=n.DEFAULT_ANISOTROPY,f=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ns(),this.name="",this.source=new Is(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(Yl).x}get height(){return this.source.getSize(Yl).y}get depth(){return this.source.getSize(Yl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let i=t[e];if(i===void 0){Ht(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case As:t.x=t.x-Math.floor(t.x);break;case Vn:t.x=t.x<0?0:1;break;case Ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case As:t.y=t.y-Math.floor(t.y);break;case Vn:t.y=t.y<0?0:1;break;case Ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=Pc;Je.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,i=0,s=1){this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ee(t.w,-1,1);this.w=2*Math.acos(e);let i=Math.sqrt(1-e*e);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],f=l[4],d=l[8],c=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-c)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+c)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(h+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,T=(u+1)/2,E=(m+1)/2,w=(f+c)/4,v=(d+x)/4,M=(p+g)/4;return b>T&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=w/i,r=v/i):T>E?T<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),i=w/s,r=M/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=v/r,s=M/r),this.set(i,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(c-f)*(c-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(c-f)/_,this.w=Math.acos((h+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ee(this.x,t.x,e.x),this.y=ee(this.y,t.y,e.y),this.z=ee(this.z,t.z,e.z),this.w=ee(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ee(this.x,t,e),this.y=ee(this.y,t,e),this.z=ee(this.z,t,e),this.w=ee(this.w,t,e),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(ee(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ka=class extends Xn{constructor(t=1,e=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=i.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=i.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=i,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=i),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Is(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ji=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Je{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=xe,this.minFilter=xe,this.wrapR=Vn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class n{static{this.prototype.isMatrix4=!0}constructor(t,e,i,s,r,a,o,l,h,f,d,c,u,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,f,d,c,u,p,x,g)}set(t,e,i,s,r,a,o,l,h,f,d,c,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=f,m[10]=d,m[14]=c,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),i.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,i=t.elements,s=1/fs.setFromMatrixColumn(t,0).length(),r=1/fs.setFromMatrixColumn(t,1).length(),a=1/fs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let c=a*f,u=a*d,p=o*f,x=o*d;e[0]=l*f,e[4]=-l*d,e[8]=h,e[1]=u+p*h,e[5]=c-x*h,e[9]=-o*l,e[2]=x-c*h,e[6]=p+u*h,e[10]=a*l}else if(t.order==="YXZ"){let c=l*f,u=l*d,p=h*f,x=h*d;e[0]=c+x*o,e[4]=p*o-u,e[8]=a*h,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-p,e[6]=x+c*o,e[10]=a*l}else if(t.order==="ZXY"){let c=l*f,u=l*d,p=h*f,x=h*d;e[0]=c-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*f,e[9]=x-c*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let c=a*f,u=a*d,p=o*f,x=o*d;e[0]=l*f,e[4]=p*h-u,e[8]=c*h+x,e[1]=l*d,e[5]=x*h+c,e[9]=u*h-p,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let c=a*l,u=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=x-c*d,e[8]=p*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-h*f,e[6]=u*d+p,e[10]=c-x*d}else if(t.order==="XZY"){let c=a*l,u=a*h,p=o*l,x=o*h;e[0]=l*f,e[4]=-d,e[8]=h*f,e[1]=c*d+x,e[5]=a*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*f,e[10]=x*d+c}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Gp,t,Wp)}lookAt(t,e,i){let s=this.elements;return fn.subVectors(t,e),fn.lengthSq()===0&&(fn.z=1),fn.normalize(),bi.crossVectors(i,fn),bi.lengthSq()===0&&(Math.abs(i.z)===1?fn.x+=1e-4:fn.z+=1e-4,fn.normalize(),bi.crossVectors(i,fn)),bi.normalize(),ha.crossVectors(fn,bi),s[0]=bi.x,s[4]=ha.x,s[8]=fn.x,s[1]=bi.y,s[5]=ha.y,s[9]=fn.y,s[2]=bi.z,s[6]=ha.z,s[10]=fn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],f=i[1],d=i[5],c=i[9],u=i[13],p=i[2],x=i[6],g=i[10],m=i[14],_=i[3],b=i[7],T=i[11],E=i[15],w=s[0],v=s[4],M=s[8],I=s[12],R=s[1],L=s[5],N=s[9],P=s[13],U=s[2],O=s[6],W=s[10],B=s[14],Z=s[3],H=s[7],K=s[11],ct=s[15];return r[0]=a*w+o*R+l*U+h*Z,r[4]=a*v+o*L+l*O+h*H,r[8]=a*M+o*N+l*W+h*K,r[12]=a*I+o*P+l*B+h*ct,r[1]=f*w+d*R+c*U+u*Z,r[5]=f*v+d*L+c*O+u*H,r[9]=f*M+d*N+c*W+u*K,r[13]=f*I+d*P+c*B+u*ct,r[2]=p*w+x*R+g*U+m*Z,r[6]=p*v+x*L+g*O+m*H,r[10]=p*M+x*N+g*W+m*K,r[14]=p*I+x*P+g*B+m*ct,r[3]=_*w+b*R+T*U+E*Z,r[7]=_*v+b*L+T*O+E*H,r[11]=_*M+b*N+T*W+E*K,r[15]=_*I+b*P+T*B+E*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],f=t[2],d=t[6],c=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*u-h*c,b=o*u-h*d,T=o*c-l*d,E=a*u-h*f,w=a*c-l*f,v=a*d-o*f;return e*(x*_-g*b+m*T)-i*(p*_-g*E+m*w)+s*(p*b-x*E+m*v)-r*(p*T-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],h=t[6],f=t[10];return e*(a*f-o*h)-i*(r*f-o*l)+s*(r*h-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],f=t[8],d=t[9],c=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-i*a,b=e*l-s*a,T=e*h-r*a,E=i*l-s*o,w=i*h-r*o,v=s*h-r*l,M=f*x-d*p,I=f*g-c*p,R=f*m-u*p,L=d*g-c*x,N=d*m-u*x,P=c*m-u*g,U=_*P-b*N+T*L+E*R-w*I+v*M;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/U;return t[0]=(o*P-l*N+h*L)*O,t[1]=(s*N-i*P-r*L)*O,t[2]=(x*v-g*w+m*E)*O,t[3]=(c*w-d*v-u*E)*O,t[4]=(l*R-a*P-h*I)*O,t[5]=(e*P-s*R+r*I)*O,t[6]=(g*T-p*v-m*b)*O,t[7]=(f*v-c*T+u*b)*O,t[8]=(a*N-o*R+h*M)*O,t[9]=(i*R-e*N-r*M)*O,t[10]=(p*w-x*T+m*_)*O,t[11]=(d*T-f*w-u*_)*O,t[12]=(o*I-a*L-l*M)*O,t[13]=(e*L-i*I+s*M)*O,t[14]=(x*b-p*E-g*_)*O,t[15]=(f*E-d*b+c*_)*O,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,f=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,f*o+i,f*l-s*a,0,h*l-s*o,f*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,f=a+a,d=o+o,c=r*h,u=r*f,p=r*d,x=a*f,g=a*d,m=o*d,_=l*h,b=l*f,T=l*d,E=i.x,w=i.y,v=i.z;return s[0]=(1-(x+m))*E,s[1]=(u+T)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(u-T)*w,s[5]=(1-(c+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+b)*v,s[9]=(g-_)*v,s[10]=(1-(c+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return i.set(1,1,1),e.identity(),this;let a=fs.set(s[0],s[1],s[2]).length(),o=fs.set(s[4],s[5],s[6]).length(),l=fs.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Pn.copy(this);let h=1/a,f=1/o,d=1/l;return Pn.elements[0]*=h,Pn.elements[1]*=h,Pn.elements[2]*=h,Pn.elements[4]*=f,Pn.elements[5]*=f,Pn.elements[6]*=f,Pn.elements[8]*=d,Pn.elements[9]*=d,Pn.elements[10]*=d,e.setFromRotationMatrix(Pn),i.x=a,i.y=o,i.z=l,this}makePerspective(t,e,i,s,r,a,o=Mn,l=!1){let h=this.elements,f=2*r/(e-t),d=2*r/(i-s),c=(e+t)/(e-t),u=(i+s)/(i-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===Mn)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===gr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=c,h[12]=0,h[1]=0,h[5]=d,h[9]=u,h[13]=0,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Mn,l=!1){let h=this.elements,f=2/(e-t),d=2/(i-s),c=-(e+t)/(e-t),u=-(i+s)/(i-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===Mn)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===gr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=f,h[4]=0,h[8]=0,h[12]=c,h[1]=0,h[5]=d,h[9]=0,h[13]=u,h[2]=0,h[6]=0,h[10]=p,h[14]=x,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},fs=new G,Pn=new ie,Gp=new G(0,0,0),Wp=new G(1,1,1),bi=new G,ha=new G,fn=new G,vu=new ie,xu=new Sn,qn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],f=s[9],d=s[2],c=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ee(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(c,h),this._z=0);break;case"YXZ":this._x=Math.asin(-ee(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ee(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ee(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(c,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(ee(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ee(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(c,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:Ht("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return vu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(vu,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return xu.setFromEuler(this),this.setFromQuaternion(xu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};qn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xp=0,_u=new G,ds=new Sn,ii=new ie,ua=new G,cr=new G,qp=new G,Yp=new Sn,yu=new G(1,0,0),Mu=new G(0,1,0),Su=new G(0,0,1),bu={type:"added"},$p={type:"removed"},ps={type:"childadded",child:null},$l={type:"childremoved",child:null},Zl=!0,Jl=!0,Fn=class n extends Xn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ns(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new G,e=new qn,i=new Sn,s=new G(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new Vt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Zl,this.matrixWorldAutoUpdate=Jl,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.multiply(ds),this}rotateOnWorldAxis(t,e){return ds.setFromAxisAngle(t,e),this.quaternion.premultiply(ds),this}rotateX(t){return this.rotateOnAxis(yu,t)}rotateY(t){return this.rotateOnAxis(Mu,t)}rotateZ(t){return this.rotateOnAxis(Su,t)}translateOnAxis(t,e){return _u.copy(t).applyQuaternion(this.quaternion),this.position.add(_u.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(yu,t)}translateY(t){return this.translateOnAxis(Mu,t)}translateZ(t){return this.translateOnAxis(Su,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ua.copy(t):ua.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(cr,ua,this.up):ii.lookAt(ua,cr,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ds.setFromRotationMatrix(ii),this.quaternion.premultiply(ds.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(zt("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(bu),ps.child=t,this.dispatchEvent(ps),ps.child=null):zt("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($p),$l.child=t,this.dispatchEvent($l),$l.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(bu),ps.child=t,this.dispatchEvent(ps),ps.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,t,qp),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(cr,Yp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,i=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*i-r[8]*s,r[13]+=i-r[1]*e-r[5]*i-r[9]*s,r[14]+=s-r[2]*e-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e,i=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(i=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}return i}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,f=l.length;h<f;h++){let d=l[h];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),f=a(t.images),d=a(t.shapes),c=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),f.length>0&&(i.images=f),d.length>0&&(i.shapes=d),c.length>0&&(i.skeletons=c),u.length>0&&(i.animations=u),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){let l=[];for(let h in o){let f=o[h];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Zl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){Gn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Jl=t}};Fn.DEFAULT_UP=new G(0,1,0);var li=class extends Fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Zp={type:"move"},Ps=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new li,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new li,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new li,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,i),m=this._getHandJoint(h,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],c=f.position.distanceTo(d.position),u=.02,p=.005;h.inputState.pinching&&c>u+p?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&c<=u-p&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Zp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new li;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},wf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ln={h:0,s:0,l:0},Xi={h:0,s:0,l:0};function Kl(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Nt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,te.colorSpaceToWorking(this,e),this}setRGB(t,e,i,s=te.workingColorSpace){return this.r=t,this.g=e,this.b=i,te.colorSpaceToWorking(this,s),this}setHSL(t,e,i,s=te.workingColorSpace){if(t=zp(t,1),e=ee(e,0,1),i=ee(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kl(a,r,t+1/3),this.g=Kl(a,r,t),this.b=Kl(a,r,t-1/3)}return te.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&Ht("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:Ht("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);Ht("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=wf[t.toLowerCase()];return i!==void 0?this.setHex(i,e):Ht("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ci(t.r),this.g=ci(t.g),this.b=ci(t.b),this}copyLinearToSRGB(t){return this.r=Ts(t.r),this.g=Ts(t.g),this.b=Ts(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return te.workingToColorSpace(Xe.copy(this),t),Math.round(ee(Xe.r*255,0,255))*65536+Math.round(ee(Xe.g*255,0,255))*256+Math.round(ee(Xe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=te.workingColorSpace){te.workingToColorSpace(Xe.copy(this),e);let i=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,f=(o+a)/2;if(o===a)l=0,h=0;else{let d=a-o;switch(h=f<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=h,t.l=f,t}getRGB(t,e=te.workingColorSpace){return te.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Fe){te.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,i=Xe.g,s=Xe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ln),this.setHSL(Ln.h+t,Ln.s+e,Ln.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ln),t.getHSL(Xi),Ln.s===0&&(Ln.h=Xi.h),Xi.s===0&&(Xi.h=Ln.h);let i=Gl(Ln.h,Xi.h,e),s=Gl(Ln.s,Xi.s,e),r=Gl(Ln.l,Xi.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Nt;Nt.NAMES=wf;var hi=class extends Fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new qn,this.environmentIntensity=1,this.environmentRotation=new qn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Dn=new G,si=new G,Ql=new G,ri=new G,ms=new G,gs=new G,wu=new G,jl=new G,tc=new G,ec=new G,nc=new ue,ic=new ue,sc=new ue,_r=class n{constructor(t=new G,e=new G,i=new G){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Dn.subVectors(t,e),s.cross(Dn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Dn.subVectors(s,e),si.subVectors(i,e),Ql.subVectors(t,e);let a=Dn.dot(Dn),o=Dn.dot(si),l=Dn.dot(Ql),h=si.dot(si),f=si.dot(Ql),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let c=1/d,u=(h*l-o*f)*c,p=(a*f-o*l)*c;return r.set(1-u-p,p,u)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return nc.setScalar(0),ic.setScalar(0),sc.setScalar(0),nc.fromBufferAttribute(t,e),ic.fromBufferAttribute(t,i),sc.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(nc,r.x),a.addScaledVector(ic,r.y),a.addScaledVector(sc,r.z),a}static isFrontFacing(t,e,i,s){return Dn.subVectors(i,e),si.subVectors(t,e),Dn.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Dn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Dn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;ms.subVectors(s,i),gs.subVectors(r,i),jl.subVectors(t,i);let l=ms.dot(jl),h=gs.dot(jl);if(l<=0&&h<=0)return e.copy(i);tc.subVectors(t,s);let f=ms.dot(tc),d=gs.dot(tc);if(f>=0&&d<=f)return e.copy(s);let c=l*d-f*h;if(c<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(i).addScaledVector(ms,a);ec.subVectors(t,r);let u=ms.dot(ec),p=gs.dot(ec);if(p>=0&&u<=p)return e.copy(r);let x=u*h-l*p;if(x<=0&&h>=0&&p<=0)return o=h/(h-p),e.copy(i).addScaledVector(gs,o);let g=f*p-u*d;if(g<=0&&d-f>=0&&u-p>=0)return wu.subVectors(r,s),o=(d-f)/(d-f+(u-p)),e.copy(s).addScaledVector(wu,o);let m=1/(g+x+c);return a=x*m,o=c*m,e.copy(i).addScaledVector(ms,a).addScaledVector(gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Yn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Nn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Nn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Nn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Nn):Nn.fromBufferAttribute(r,a),Nn.applyMatrix4(t.matrixWorld),this.expandByPoint(Nn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fa.copy(i.boundingBox)),fa.applyMatrix4(t.matrixWorld),this.union(fa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,Nn),Nn.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(hr),da.subVectors(this.max,hr),vs.subVectors(t.a,hr),xs.subVectors(t.b,hr),_s.subVectors(t.c,hr),!rc(Jp,vs,xs,_s,da)))return!1;wi.subVectors(xs,vs),Ti.subVectors(_s,xs),qi.subVectors(vs,_s);let e=[0,-wi.z,wi.y,0,-Ti.z,Ti.y,0,-qi.z,qi.y,wi.z,0,-wi.x,Ti.z,0,-Ti.x,qi.z,0,-qi.x,-wi.y,wi.x,0,-Ti.y,Ti.x,0,-qi.y,qi.x,0];return rc(e,vs,xs,_s,da)?(pa.crossVectors(wi,Ti),e=[pa.x,pa.y,pa.z],rc(e,vs,xs,_s,da)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Nn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Nn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ai=[new G,new G,new G,new G,new G,new G,new G,new G],Nn=new G,fa=new Yn,vs=new G,xs=new G,_s=new G,wi=new G,Ti=new G,qi=new G,hr=new G,da=new G,pa=new G,Yi=new G,Jp=[1,0,0,0,1,0,0,0,1];function rc(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Yi.fromArray(n,r);let o=s.x*Math.abs(Yi.x)+s.y*Math.abs(Yi.y)+s.z*Math.abs(Yi.z),l=t.dot(Yi),h=e.dot(Yi),f=i.dot(Yi);if(Math.max(-Math.max(l,h,f),Math.min(l,h,f))>o)return!1}return!0}var Ae=new G,ma=new $t,Kp=0,we=class extends Xn{constructor(t,e,i=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Wc,this.updateRanges=[],this.gpuType=bn,this.version=0,this._normalizationScale=t!==void 0?il(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ma.fromBufferAttribute(this,e),ma.applyMatrix3(t),this.setXY(e,ma.x,ma.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.array)}};var yr=class extends we{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mr=class extends we{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ie=class extends we{constructor(t,e,i){super(new Float32Array(t),e,i)}},Qp=new Yn,ur=new G,ac=new G,ui=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Qp.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ur.subVectors(t,this.center);let e=ur.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(ur,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ur.copy(t.center).add(ac)),this.expandByPoint(ur.copy(t.center).sub(ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},jp=0,yn=new ie,oc=new Fn,ys=new G,dn=new Yn,fr=new Yn,kn=new G,ga=new G,va=new G,Ke=class n extends Xn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jp++}),this.uuid=ns(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Fp(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Vt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return yn.makeRotationFromQuaternion(t),this.applyMatrix4(yn),this}rotateX(t){return yn.makeRotationX(t),this.applyMatrix4(yn),this}rotateY(t){return yn.makeRotationY(t),this.applyMatrix4(yn),this}rotateZ(t){return yn.makeRotationZ(t),this.applyMatrix4(yn),this}translate(t,e,i){return yn.makeTranslation(t,e,i),this.applyMatrix4(yn),this}scale(t,e,i){return yn.makeScale(t,e,i),this.applyMatrix4(yn),this}lookAt(t){return oc.lookAt(t),oc.updateMatrix(),this.applyMatrix4(oc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ys).negate(),this.translate(ys.x,ys.y,ys.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ie(i,3))}else{let i=Math.min(t.length,e.count);for(let s=0;s<i;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&Ht("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Yn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];dn.setFromBufferAttribute(r),this.morphTargetsRelative?(ga.addVectors(this.boundingBox.min,dn.min),va.addVectors(this.boundingBox.max,dn.max),this.boundingBox.expandByPoint(ga),this.boundingBox.expandByPoint(va)):(this.boundingBox.expandByPoint(dn.min),this.boundingBox.expandByPoint(dn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&zt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ui);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){zt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let i=this.boundingSphere.center;if(dn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fr.setFromBufferAttribute(o),this.morphTargetsRelative?(ga.addVectors(dn.min,fr.min),va.addVectors(dn.max,fr.max),dn.expandByPoint(ga),dn.expandByPoint(va)):(dn.expandByPoint(fr.min),dn.expandByPoint(fr.max))}dn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)kn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(kn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,f=o.count;h<f;h++)kn.fromBufferAttribute(o,h),l&&(ys.fromBufferAttribute(t,h),kn.add(ys)),s=Math.max(s,i.distanceToSquared(kn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&zt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){zt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new we(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));let o=[],l=[],h=new Uint8Array(i.count);for(let I=0;I<i.count;I++)o[I]=new G,l[I]=new G;let f=new G,d=new G,c=new G,u=new $t,p=new $t,x=new $t,g=new G,m=new G;function _(I,R,L){h[I]=h[R]=h[L]=1,f.fromBufferAttribute(i,I),d.fromBufferAttribute(i,R),c.fromBufferAttribute(i,L),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,L),d.sub(f),c.sub(f),p.sub(u),x.sub(u);let N=1/(p.x*x.y-x.x*p.y);isFinite(N)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(c,-p.y).multiplyScalar(N),m.copy(c).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(N),o[I].add(g),o[R].add(g),o[L].add(g),l[I].add(m),l[R].add(m),l[L].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,R=b.length;I<R;++I){let L=b[I],N=L.start,P=L.count;for(let U=N,O=Math.min(t.count,N+P);U<O;U+=3)_(t.getX(U+0),t.getX(U+1),t.getX(U+2))}let T=new G,E=new G,w=new G,v=new G;function M(I){w.fromBufferAttribute(s,I),v.copy(w);let R=o[I];T.copy(R),T.sub(w.multiplyScalar(w.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),E.crossVectors(v,R);let N=E.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,N)}for(let I=0,R=i.count;I<R;++I)h[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==e.count)i=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let c=0,u=i.count;c<u;c++)i.setXYZ(c,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,h=new G,f=new G,d=new G;if(t)for(let c=0,u=t.count;c<u;c+=3){let p=t.getX(c+0),x=t.getX(c+1),g=t.getX(c+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(i,p),l.fromBufferAttribute(i,x),h.fromBufferAttribute(i,g),o.add(f),l.add(f),h.add(f),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let c=0,u=e.count;c<u;c+=3)s.fromBufferAttribute(e,c+0),r.fromBufferAttribute(e,c+1),a.fromBufferAttribute(e,c+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),i.setXYZ(c+0,f.x,f.y,f.z),i.setXYZ(c+1,f.x,f.y,f.z),i.setXYZ(c+2,f.x,f.y,f.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)kn.fromBufferAttribute(t,e),kn.normalize(),t.setXYZ(e,kn.x,kn.y,kn.z)}toNonIndexed(){function t(o,l){let h=o.array,f=o.itemSize,d=o.normalized,c=new h.constructor(l.length*f),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let m=0;m<f;m++)c[p++]=h[u++]}return new we(c,f,d)}if(this.index===null)return Ht("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let f=0,d=h.length;f<d;f++){let c=h[f],u=t(c,i);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],f=[];for(let d=0,c=h.length;d<c;d++){let u=h[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone());let s=t.attributes;for(let h in s){let f=s[h];this.setAttribute(h,f.clone(e))}let r=t.morphAttributes;for(let h in r){let f=[],d=r[h];for(let c=0,u=d.length;c<u;c++)f.push(d[c].clone(e));this.morphAttributes[h]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,f=a.length;h<f;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},ja=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Wc,this.updateRanges=[],this.version=0,this.uuid=ns()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let i=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(i,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=Tu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let i={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return i.usage=this.usage,i}};function Tu(n){return n.buffer._uuid===void 0&&(n.buffer._uuid=ns()),n.byteOffset===0&&n.byteLength===n.buffer.byteLength?n.buffer._uuid:n.buffer._uuid+":"+n.byteOffset+":"+n.byteLength}var Ze=new G,Sr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s,this._normalizationScale=t!==void 0?il(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=this._denormalize(i)),i}setComponent(t,e,i){return this.normalized&&(i=this._normalize(i)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){vr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){vr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):Sf(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):bf(t,this.data.array)}},lc=new G,tm=new G,em=new Vt,Un=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=lc.subVectors(i,e).cross(tm.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,i=!0){let s=t.delta(lc),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||em.getNormalMatrix(t),s=this.coplanarPoint(lc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},nm=0,Ai=class extends Xn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=ns(),this.name="",this.type="Material",this.blending=Fs,this.side=Zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Sc,this.blendDst=Ur,this.blendEquation=ts,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=Es,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ba,this.stencilZFail=Ba,this.stencilZPass=Ba,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){Ht(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){Ht(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Nt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(i=>new Un().fromJSON(i))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let i=t.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new $t().fromArray(i)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new $t().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var oi=new G,cc=new G,xa=new G,_a=new G,br=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){cc.copy(t).add(e).multiplyScalar(.5),xa.copy(e).sub(t).normalize(),_a.copy(this.origin).sub(cc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xa),o=_a.dot(this.direction),l=-_a.dot(xa),h=_a.lengthSq(),f=Math.abs(1-a*a),d,c,u,p;if(f>0)if(d=a*l-o,c=a*o-l,p=r*f,d>=0)if(c>=-p)if(c<=p){let x=1/f;d*=x,c*=x,u=d*(d+a*c+2*o)+c*(a*d+c+2*l)+h}else c=r,d=Math.max(0,-(a*c+o)),u=-d*d+c*(c+2*l)+h;else c=-r,d=Math.max(0,-(a*c+o)),u=-d*d+c*(c+2*l)+h;else c<=-p?(d=Math.max(0,-(-a*r+o)),c=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+c*(c+2*l)+h):c<=p?(d=0,c=Math.min(Math.max(-r,-l),r),u=c*(c+2*l)+h):(d=Math.max(0,-(a*r+o)),c=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+c*(c+2*l)+h);else c=a>0?-r:r,d=Math.max(0,-(a*c+o)),u=-d*d+c*(c+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(cc).addScaledVector(xa,c),u}intersectSphere(t,e){if(t.radius<0)return null;oi.subVectors(t.center,this.origin);let i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,c=this.origin;return h>=0?(i=(t.min.x-c.x)*h,s=(t.max.x-c.x)*h):(i=(t.max.x-c.x)*h,s=(t.min.x-c.x)*h),f>=0?(r=(t.min.y-c.y)*f,a=(t.max.y-c.y)*f):(r=(t.max.y-c.y)*f,a=(t.min.y-c.y)*f),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-c.z)*d,l=(t.max.z-c.z)*d):(o=(t.max.z-c.z)*d,l=(t.min.z-c.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){let a=this.origin,o=this.direction,l=o.x,h=o.y,f=o.z,d=t.x-a.x,c=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=i.x-a.x,_=i.y-a.y,b=i.z-a.z,T=Math.abs(l),E=Math.abs(h),w=Math.abs(f),v,M,I,R,L,N,P,U,O,W,B,Z;if(T>=E&&T>=w?(I=l,N=d,O=p,Z=m,l>=0?(v=h,M=f,R=c,L=u,P=x,U=g,W=_,B=b):(v=f,M=h,R=u,L=c,P=g,U=x,W=b,B=_)):E>=w?(I=h,N=c,O=x,Z=_,h>=0?(v=f,M=l,R=u,L=d,P=g,U=p,W=b,B=m):(v=l,M=f,R=d,L=u,P=p,U=g,W=m,B=b)):(I=f,N=u,O=g,Z=b,f>=0?(v=l,M=h,R=d,L=c,P=p,U=x,W=m,B=_):(v=h,M=l,R=c,L=d,P=x,U=p,W=_,B=m)),I===0)return null;let H=v/I,K=M/I,ct=1/I,vt=R-H*N,Dt=L-K*N,Y=P-H*O,z=U-K*O,xt=W-H*Z,At=B-K*Z,ft=xt*z-At*Y,Bt=vt*At-Dt*xt,ce=Y*Dt-z*vt;if(s){if(ft<0||Bt<0||ce<0)return null}else if((ft<0||Bt<0||ce<0)&&(ft>0||Bt>0||ce>0))return null;let Rt=ft+Bt+ce;if(Rt===0)return null;let Jt=ct*(ft*N+Bt*O+ce*Z);return(Rt>0?Jt<0:Jt>0)?null:this.at(Jt/Rt,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},to=class extends Ai{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new qn,this.combine=bc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},Eu=new ie,$i=new br,ya=new ui,Au=new G,Ma=new G,Sa=new G,ba=new G,Ru=new G,Cu=new G,Iu=new G,wa=new $t,Ta=new $t,Ea=new $t,hc=new ue,Aa=new ue,Pu=new G,Ra=new G,Se=class extends Fn{constructor(t=new Ke,e=new to){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,i){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;i.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Aa.setScalar(0);for(let h=0,f=a.length;h<f;h++){let d=l[h];d!==0&&(hc.fromBufferAttribute(a[h],e),o?Aa.addScaledVector(hc,d):Aa.addScaledVector(hc.sub(i),d))}i.add(Aa)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ya.copy(i.boundingSphere),ya.applyMatrix4(r),$i.copy(t.ray).recast(t.near),!(ya.containsPoint($i.origin)===!1&&($i.intersectSphere(ya,Au)===null||$i.origin.distanceToSquared(Au)>(t.far-t.near)**2))&&(Eu.copy(r).invert(),$i.copy(t.ray).applyMatrix4(Eu),!(i.boundingBox!==null&&$i.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,$i)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,c=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let T=_,E=b;T<E;T+=3){let w=o.getX(T),v=o.getX(T+1),M=o.getX(T+2);s=Ca(this,m,t,i,h,f,d,w,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),T=o.getX(g+2);s=Ca(this,a,t,i,h,f,d,_,b,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=c.length;p<x;p++){let g=c[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let T=_,E=b;T<E;T+=3){let w=T,v=T+1,M=T+2;s=Ca(this,m,t,i,h,f,d,w,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,T=g+2;s=Ca(this,a,t,i,h,f,d,_,b,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function im(n,t,e,i,s,r,a,o){let l;if(t.side===ze?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Zn,o),l===null)return null;Ra.copy(o),Ra.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(Ra);return h<e.near||h>e.far?null:{distance:h,point:Ra.clone(),object:n}}function Ca(n,t,e,i,s,r,a,o,l,h){n.getVertexAttribute("position",o,Ma),n.getVertexAttribute("position",l,Sa),n.getVertexAttribute("position",h,ba);let f=im(n,t,e,i,Ma,Sa,ba,Pu);if(f){let d=new G;_r.getBarycoord(Pu,Ma,Sa,ba,d),s&&(n.getVertexAttribute("uv",o,wa),n.getVertexAttribute("uv",l,Ta),n.getVertexAttribute("uv",h,Ea),f.uv=new $t().addScaledVector(wa,d.x).addScaledVector(Ta,d.y).addScaledVector(Ea,d.z)),r&&(n.getVertexAttribute("uv1",o,wa),n.getVertexAttribute("uv1",l,Ta),n.getVertexAttribute("uv1",h,Ea),f.uv1=new $t().addScaledVector(wa,d.x).addScaledVector(Ta,d.y).addScaledVector(Ea,d.z)),a&&(n.getVertexAttribute("normal",o,Ru),n.getVertexAttribute("normal",l,Cu),n.getVertexAttribute("normal",h,Iu),f.normal=new G().addScaledVector(Ru,d.x).addScaledVector(Cu,d.y).addScaledVector(Iu,d.z),f.normal.dot(i.direction)>0&&f.normal.multiplyScalar(-1));let c={a:o,b:l,c:h,normal:new G,materialIndex:0};_r.getNormal(Ma,Sa,ba,c.normal),f.face=c,f.barycoord=d}return f}var eo=class extends Je{constructor(t=null,e=1,i=1,s,r,a,o,l,h=xe,f=xe,d,c){super(null,a,o,l,h,f,s,r,d,c),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ri=class extends we{constructor(t,e,i,s=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Zi=new ui,sm=new $t(.5,.5),Ia=new G,Ki=class{constructor(t=new Un,e=new Un,i=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mn,i=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],h=r[3],f=r[4],d=r[5],c=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],T=r[14],E=r[15];if(s[0].setComponents(h-a,u-f,m-p,E-_).normalize(),s[1].setComponents(h+a,u+f,m+p,E+_).normalize(),s[2].setComponents(h+o,u+d,m+x,E+b).normalize(),s[3].setComponents(h-o,u-d,m-x,E-b).normalize(),i)s[4].setComponents(l,c,g,T).normalize(),s[5].setComponents(h-l,u-c,m-g,E-T).normalize();else if(s[4].setComponents(h-l,u-c,m-g,E-T).normalize(),e===Mn)s[5].setComponents(h+l,u+c,m+g,E+T).normalize();else if(e===gr)s[5].setComponents(l,c,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zi)}intersectsSprite(t){Zi.center.set(0,0,0);let e=sm.distanceTo(t.center);return Zi.radius=.7071067811865476+e,Zi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ia.x=s.normal.x>0?t.max.x:t.min.x,Ia.y=s.normal.y>0?t.max.y:t.min.y,Ia.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ia)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Lu=new ie,no=class n{constructor(){this.coordinateSystem=Mn,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,i=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];Lu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new Ki),i[s].setFromProjectionMatrix(Lu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let i=0;i<this._count;i++)if(e[i].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,i=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Ki),e[s].copy(i[s]);return this._count=t._count,this}clone(){return new n().copy(this)}};var io=class extends Ai{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Du=new ie,mc=new br,Pa=new ui,La=new G,wr=class extends Fn{constructor(t=new Ke,e=new io){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let i=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Pa.copy(i.boundingSphere),Pa.applyMatrix4(s),Pa.radius+=r,t.ray.intersectsSphere(Pa)===!1)return;Du.copy(s).invert(),mc.copy(t.ray).applyMatrix4(Du);let o=r/s.getMaxScaleOnAxis(),l=o*o,h=i.index,d=i.attributes.position;if(h!==null){let c=Math.max(0,a.start),u=Math.min(h.count,a.start+a.count);for(let p=c,x=u;p<x;p++){let g=h.getX(p);La.fromBufferAttribute(d,g),Nu(La,g,l,s,t,e,this)}}else{let c=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=c,x=u;p<x;p++)La.fromBufferAttribute(d,p),Nu(La,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Nu(n,t,e,i,s,r,a){let o=mc.distanceSqToPoint(n);if(o<e){let l=new G;mc.closestPointToPoint(n,l),l.applyMatrix4(i);let h=s.ray.origin.distanceTo(l);if(h<s.near||h>s.far)return;r.push({distance:h,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var Tr=class extends Je{constructor(t=[],e=di,i,s,r,a,o,l,h,f){super(t,e,i,s,r,a,o,l,h,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var fi=class extends Je{constructor(t,e,i=On,s,r,a,o=xe,l=xe,h,f=Wn,d=1){if(f!==Wn&&f!==Kn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let c={width:t,height:e,depth:d};super(c,s,r,a,o,l,f,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Is(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},Er=class extends fi{constructor(t,e=On,i=di,s,r,a=xe,o=xe,l,h=Wn){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,i,s,r,a,o,l,h),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},Ar=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ci=class n extends Ke{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],f=[],d=[],c=0,u=0;p("z","y","x",-1,-1,i,e,t,a,r,0),p("z","y","x",1,-1,i,e,-t,a,r,1),p("x","z","y",1,1,t,i,e,s,a,2),p("x","z","y",1,-1,t,i,-e,s,a,3),p("x","y","z",1,-1,t,e,i,s,r,4),p("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Ie(h,3)),this.setAttribute("normal",new Ie(f,3)),this.setAttribute("uv",new Ie(d,2));function p(x,g,m,_,b,T,E,w,v,M,I){let R=T/v,L=E/M,N=T/2,P=E/2,U=w/2,O=v+1,W=M+1,B=0,Z=0,H=new G;for(let K=0;K<W;K++){let ct=K*L-P;for(let vt=0;vt<O;vt++){let Dt=vt*R-N;H[x]=Dt*_,H[g]=ct*b,H[m]=U,h.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=w>0?1:-1,f.push(H.x,H.y,H.z),d.push(vt/v),d.push(1-K/M),B+=1}}for(let K=0;K<M;K++)for(let ct=0;ct<v;ct++){let vt=c+ct+O*K,Dt=c+ct+O*(K+1),Y=c+(ct+1)+O*(K+1),z=c+(ct+1)+O*K;l.push(vt,Dt,z),l.push(Dt,Y,z),Z+=6}o.addGroup(u,Z,I),u+=Z,c+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Rr=class n extends Ke{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],c=[],u=[],p=0,x=[],g=i/2,m=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Ie(d,3)),this.setAttribute("normal",new Ie(c,3)),this.setAttribute("uv",new Ie(u,2));function _(){let T=new G,E=new G,w=0,v=(e-t)/i;for(let M=0;M<=r;M++){let I=[],R=M/r,L=R*(e-t)+t;for(let N=0;N<=s;N++){let P=N/s,U=P*l+o,O=Math.sin(U),W=Math.cos(U);E.x=L*O,E.y=-R*i+g,E.z=L*W,d.push(E.x,E.y,E.z),T.set(O,v,W).normalize(),c.push(T.x,T.y,T.z),u.push(P,1-R),I.push(p++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=x[I][M],L=x[I+1][M],N=x[I+1][M+1],P=x[I][M+1];(t>0||I!==0)&&(f.push(R,L,P),w+=3),(e>0||I!==r-1)&&(f.push(L,N,P),w+=3)}h.addGroup(m,w,0),m+=w}function b(T){let E=p,w=new $t,v=new G,M=0,I=T===!0?t:e,R=T===!0?1:-1;for(let N=1;N<=s;N++)d.push(0,g*R,0),c.push(0,R,0),u.push(.5,.5),p++;let L=p;for(let N=0;N<=s;N++){let U=N/s*l+o,O=Math.cos(U),W=Math.sin(U);v.x=I*W,v.y=g*R,v.z=I*O,d.push(v.x,v.y,v.z),c.push(0,R,0),w.x=O*.5+.5,w.y=W*.5*R+.5,u.push(w.x,w.y),p++}for(let N=0;N<s;N++){let P=E+N,U=L+N;T===!0?f.push(U,U+1,P):f.push(U+1,U,P),M+=3}h.addGroup(m,M,T===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ii=class n extends Ke{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,f=l+1,d=t/o,c=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let _=m*c-a;for(let b=0;b<h;b++){let T=b*d-r;p.push(T,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+h*m,T=_+h*(m+1),E=_+1+h*(m+1),w=_+1+h*m;u.push(b,T,w),u.push(T,E,w)}this.setIndex(u),this.setAttribute("position",new Ie(p,3)),this.setAttribute("normal",new Ie(x,3)),this.setAttribute("uv",new Ie(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}};function is(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];if(Uu(s))s.isRenderTargetTexture?(Ht("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone();else if(Array.isArray(s))if(Uu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][i]=r}else t[e][i]=s.slice();else t[e][i]=s}}return t}function qe(n){let t={};for(let e=0;e<n.length;e++){let i=is(n[e]);for(let s in i)t[s]=i[s]}return t}function Uu(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function rm(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function qc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:te.workingColorSpace}var Tf={clone:is,merge:qe},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,om=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,$n=class extends Ai{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=om,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=is(t.uniforms),this.uniformsGroups=rm(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let i in t.uniforms){let s=t.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=e[s.value]||null;break;case"c":this.uniforms[i].value=new Nt().setHex(s.value);break;case"v2":this.uniforms[i].value=new $t().fromArray(s.value);break;case"v3":this.uniforms[i].value=new G().fromArray(s.value);break;case"v4":this.uniforms[i].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[i].value=new Vt().fromArray(s.value);break;case"m4":this.uniforms[i].value=new ie().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let i in t.extensions)this.extensions[i]=t.extensions[i];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},an=class extends $n{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var so=class extends Ai{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ro=class extends Ai{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Ms(n,t){return!n||n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Da(n){return n!==void 0&&n.inTangents!==void 0&&n.outTangents!==void 0}var Pi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},ao=class extends Pi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:fc,endingEnd:fc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case dc:r=t,o=2*e-i;break;case pc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case dc:a=t,l=2*i-e;break;case pc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,f=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this._offsetPrev,d=this._offsetNext,c=this._weightPrev,u=this._weightNext,p=(i-e)/(s-e),x=p*p,g=x*p,m=-c*g+2*c*x-c*p,_=(1+c)*g+(-1.5-2*c)*x+(-.5+c)*p+1,b=(-1-u)*g+(1.5+u)*x+.5*p,T=u*g-u*x;for(let E=0;E!==o;++E)r[E]=m*a[f+E]+_*a[h+E]+b*a[l+E]+T*a[d+E];return r}},oo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=(i-e)/(s-e),d=1-f;for(let c=0;c!==o;++c)r[c]=a[h+c]*d+a[l+c]*f;return r}},lo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},co=class extends Pi{interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(i-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[h+g]*x+a[l+g]*p;return r}let c=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[h+p],g=a[l+p],m=u*c+p*2,_=d[m],b=d[m+1],T=t*c+p*2,E=f[T],w=f[T+1],v=cm(i,e,_,E,s);r[p]=Ef(v,x,b,w,g)}return r}};function Ef(n,t,e,i,s){let r=1-n;return r*r*r*t+3*r*r*n*e+3*r*n*n*i+n*n*n*s}function lm(n,t,e,i,s){let r=1-n;return 3*r*r*(e-t)+6*r*n*(i-e)+3*n*n*(s-i)}function cm(n,t,e,i,s){let r=(n-t)/(s-t);for(let a=0;a<8;a++){let o=Ef(r,t,e,i,s)-n;if(Math.abs(o)<1e-10)break;let l=lm(r,t,e,i,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var pn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ms(e,this.TimeBufferType),this.values=Ms(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ms(t.times,Array),values:Ms(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s),Da(t.settings)&&(i.settings={inTangents:Ms(t.settings.inTangents,Array),outTangents:Ms(t.settings.outTangents,Array)})}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new co(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case $a:e=this.InterpolantFactoryMethodLinear;break;case Oa:e=this.InterpolantFactoryMethodSmooth;break;case uc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return Ht("KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return $a;case this.InterpolantFactoryMethodSmooth:return Oa;case this.InterpolantFactoryMethodBezier:return uc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t;Da(this.settings)&&(Fu(this.settings.inTangents,t),Fu(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t;Da(this.settings)&&(Ou(this.settings.inTangents,t),Ou(this.settings.outTangents,t))}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(zt("KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(zt("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){zt("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){zt("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Bp(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){zt("KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],f=t[o+1];if(h!==f&&(o!==1||h!==t[0]))if(s)l=!0;else{let d=o*i,c=d-i,u=d+i;for(let p=0;p!==i;++p){let x=e[d+p];if(x!==e[c+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,c=a*i;for(let u=0;u!==i;++u)e[c+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,Da(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Fu(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]+=t}function Ou(n,t){for(let e=0,i=n.length;e!==i;e+=2)n[e]*=t}pn.prototype.ValueTypeName="";pn.prototype.TimeBufferType=Float32Array;pn.prototype.ValueBufferType=Float32Array;pn.prototype.DefaultInterpolation=$a;var Li=class extends pn{constructor(t,e,i){super(t,e,i)}};Li.prototype.ValueTypeName="bool";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=dr;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var ho=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};ho.prototype.ValueTypeName="color";var uo=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};uo.prototype.ValueTypeName="number";var fo=class extends Pi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let f=h+o;h!==f;h+=4)Sn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Cr=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}InterpolantFactoryMethodLinear(t){return new fo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var Di=class extends pn{constructor(t,e,i){super(t,e,i)}};Di.prototype.ValueTypeName="string";Di.prototype.ValueBufferType=Array;Di.prototype.DefaultInterpolation=dr;Di.prototype.InterpolantFactoryMethodLinear=void 0;Di.prototype.InterpolantFactoryMethodSmooth=void 0;var po=class extends pn{constructor(t,e,i,s){super(t,e,i,s)}};po.prototype.ValueTypeName="vector";var za={enabled:!1,files:{},add:function(n,t){this.enabled!==!1&&(Bu(n)||(this.files[n]=t))},get:function(n){if(this.enabled!==!1&&!Bu(n))return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};function Bu(n){try{let t=n.slice(n.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var mo=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return h.push(f,d),this},this.removeHandler=function(f){let d=h.indexOf(f);return d!==-1&&h.splice(d,2),this},this.getHandler=function(f){for(let d=0,c=h.length;d<c;d+=2){let u=h[d],p=h[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},Af=new mo,Ls=class{constructor(t){this.manager=t!==void 0?t:Af,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Ls.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ss=new WeakMap,go=class extends Ls{constructor(t){super(t)}load(t,e,i,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=za.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=Ss.get(a);d===void 0&&(d=[],Ss.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=Rs("img");function l(){f(),e&&e(this);let d=Ss.get(this)||[];for(let c=0;c<d.length;c++){let u=d[c];u.onLoad&&u.onLoad(this)}Ss.delete(this),r.manager.itemEnd(t)}function h(d){f(),s&&s(d),za.remove(`image:${t}`);let c=Ss.get(this)||[];for(let u=0;u<c.length;u++){let p=c[u];p.onError&&p.onError(d)}Ss.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",h,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",h,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),za.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var Ir=class extends Ls{constructor(t){super(t)}load(t,e,i,s){let r=new Je,a=new go(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},i,s),r}};var Na=new G,Ua=new Sn,Hn=new G,Pr=class extends Fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=Mn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Na,Ua,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Hn.set(1,1,1)).invert()}updateWorldMatrix(t,e,i=!1){let s=super.updateWorldMatrix(t,e,i);return this.matrixWorld.decompose(Na,Ua,Hn),Hn.x===1&&Hn.y===1&&Hn.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Na,Ua,Hn.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ei=new G,zu=new $t,ku=new $t,Oe=class extends Pr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Vl*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(Vl*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z),Ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ei.x,Ei.y).multiplyScalar(-t/Ei.z)}getViewSize(t,e){return this.getViewBounds(t,zu,ku),e.subVectors(ku,zu)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Vl*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Ds=class extends Pr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Qi=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Lr=class extends ja{constructor(t,e,i=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var bs=-90,ws=1,Ns=class extends Fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(bs,ws,t,e);s.layers=this.layers,this.add(s);let r=new Oe(bs,ws,t,e);r.layers=this.layers,this.add(r);let a=new Oe(bs,ws,t,e);a.layers=this.layers,this.add(a);let o=new Oe(bs,ws,t,e);o.layers=this.layers,this.add(o);let l=new Oe(bs,ws,t,e);l.layers=this.layers,this.add(l);let h=new Oe(bs,ws,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Mn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===gr)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,f]=this.children,d=t.getRenderTarget(),c=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(i,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(i,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(i,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(i,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(i,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,h),i.texture.mipmapsAutoUpdate=x,t.setRenderTarget(i,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,c,u),t.xr.enabled=p,i.texture.needsPMREMUpdate=!0}},vo=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var Yc="\\[\\]\\.:\\/",hm=new RegExp("["+Yc+"]","g"),$c="[^"+Yc+"]",um="[^"+Yc.replace("\\.","")+"]",fm=/((?:WC+[\/:])*)/.source.replace("WC",$c),dm=/(WCOD+)?/.source.replace("WCOD",um),pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",$c),mm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",$c),gm=new RegExp("^"+fm+dm+pm+mm+"$"),vm=["material","materials","bones","map"],Fa=["__proto__","constructor","prototype"],gc=class{constructor(t,e,i){let s=i||ve.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ve=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hm,"")}static parseTrackName(t){let e=gm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){Ht("PropertyBinding: No target node found for track: "+this.path+".");return}if(Fa.includes(i)||Fa.includes(e.objectIndex)||Fa.includes(s)||Fa.includes(r)){zt("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){zt("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){zt("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===h){h=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){zt("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){zt("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){zt("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){zt("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;zt("PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){zt("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){zt("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ve.Composite=gc;ve.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ve.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ve.prototype.GetterByBindingType=[ve.prototype._getValue_direct,ve.prototype._getValue_array,ve.prototype._getValue_arrayElement,ve.prototype._getValue_toArray];ve.prototype.SetterByBindingTypeAndVersioning=[[ve.prototype._setValue_direct,ve.prototype._setValue_direct_setNeedsUpdate,ve.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_array,ve.prototype._setValue_array_setNeedsUpdate,ve.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_arrayElement,ve.prototype._setValue_arrayElement_setNeedsUpdate,ve.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ve.prototype._setValue_fromArray,ve.prototype._setValue_fromArray_setNeedsUpdate,ve.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var j_=new Float32Array(1);var vc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,i,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,i,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let i=0;i<4;i++)this.elements[i]=t[i+e];return this}set(t,e,i,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=i,r[3]=s,this}};function Zc(n,t,e,i){let s=xm(i);switch(e){case Oc:return n*t;case zc:return n*t/s.components*s.byteLength;case bo:return n*t/s.components*s.byteLength;case Ui:return n*t*2/s.components*s.byteLength;case wo:return n*t*2/s.components*s.byteLength;case Bc:return n*t*3/s.components*s.byteLength;case je:return n*t*4/s.components*s.byteLength;case To:return n*t*4/s.components*s.byteLength;case Br:case zr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case kr:case Hr:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(n,16)*Math.max(t,8)/4;case Eo:case Ro:return Math.max(n,8)*Math.max(t,8)/2;case Io:case Po:case Do:case No:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Lo:case Vr:case Uo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fo:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Bo:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case zo:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case ko:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Go:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case qo:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Yo:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Jo:case Ko:case Qo:return Math.ceil(n/4)*Math.ceil(t/4)*16;case jo:case tl:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Gr:case el:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xm(n){switch(n){case Qe:case Dc:return{byteLength:1,components:1};case Os:case Nc:case ln:return{byteLength:2,components:1};case Mo:case So:return{byteLength:2,components:4};case On:case yo:case bn:return{byteLength:4,components:1};case Uc:case Fc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?Ht("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function Zf(){let n=null,t=!1,e=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&n!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function ym(n){let t=new WeakMap;function e(l,h){let f=l.array,d=l.usage,c=f.byteLength,u=n.createBuffer();n.bindBuffer(h,u),n.bufferData(h,f,d),l.onUploadCallback();let p;if(f instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=n.HALF_FLOAT;else if(f instanceof Uint16Array)p=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=n.SHORT;else if(f instanceof Uint32Array)p=n.UNSIGNED_INT;else if(f instanceof Int32Array)p=n.INT;else if(f instanceof Int8Array)p=n.BYTE;else if(f instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:c}}function i(l,h,f){let d=h.array,c=h.updateRanges;if(n.bindBuffer(f,l),c.length===0)n.bufferSubData(f,0,d);else{c.sort(s);let u=0;for(let p=1;p<c.length;p++){let x=c[u],g=c[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,c[u]=g)}c.length=u+1;for(let p=0,x=c.length;p<x;p++){let g=c[p];n.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}h.clearUpdateRanges()}h.onUploadCallback()}function s(l,h){return l.start-h.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let h=t.get(l);h&&(n.deleteBuffer(h.buffer),t.delete(l))}function o(l,h){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,h));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(f.buffer,l,h),f.version=l.version}}return{get:r,remove:a,update:o}}var Mm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Sm=`#ifdef USE_ALPHAHASH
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
#endif`,bm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Tm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Em=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Am=`#ifdef USE_AOMAP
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
#endif`,Rm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Cm=`#ifdef USE_BATCHING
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
#endif`,Im=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Pm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Lm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Dm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nm=`#ifdef USE_IRIDESCENCE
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
#endif`,Um=`#ifdef USE_BUMPMAP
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
#endif`,Fm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,km=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Hm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Wm=`#define PI 3.141592653589793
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
} // validated`,Xm=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ym=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,$m=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Jm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qm=`#ifdef USE_ENVMAP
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
#endif`,jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,tg=`#ifdef USE_ENVMAP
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
#endif`,eg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ng=`#ifdef USE_ENVMAP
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
#endif`,ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,sg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,rg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ag=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,og=`#ifdef USE_GRADIENTMAP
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
}`,lg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,cg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ug=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,fg=`#ifdef USE_ANISOTROPY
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
#endif`,dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,mg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,gg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,vg=`PhysicalMaterial material;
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
#endif`,xg=`uniform sampler2D dfgLUT;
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
}`,_g=`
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
#endif`,yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Mg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Sg=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Tg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Eg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Ag=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Rg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Cg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ig=`#if defined( USE_POINTS_UV )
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
#endif`,Pg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Ng=`#if defined( USE_MORPHCOLORS )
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
#endif`,Ug=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Fg=`#ifdef USE_MORPHTARGETS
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
#endif`,Og=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,zg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Hg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Gg=`#ifdef USE_NORMALMAP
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
#endif`,Wg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Xg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Yg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,$g=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Zg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Jg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,t0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,n0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,i0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,s0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,r0=`float getShadowMask() {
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
}`,a0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,o0=`#ifdef USE_SKINNING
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
#endif`,l0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,c0=`#ifdef USE_SKINNING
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
#endif`,h0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,p0=`#ifdef USE_TRANSMISSION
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
#endif`,m0=`#ifdef USE_TRANSMISSION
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
#endif`,g0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,v0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,x0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,y0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,M0=`uniform sampler2D t2D;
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
}`,S0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b0=`uniform float backgroundBlurriness;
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,T0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E0=`#include <common>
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
}`,A0=`#if DEPTH_PACKING == 3200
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
}`,R0=`#define DISTANCE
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
}`,C0=`#define DISTANCE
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
}`,I0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,P0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,L0=`uniform float scale;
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
}`,D0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 diffuse;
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
}`,F0=`#define LAMBERT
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
}`,O0=`#define LAMBERT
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
}`,B0=`#define MATCAP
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
}`,z0=`#define MATCAP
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
}`,k0=`#define NORMAL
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
}`,H0=`#define NORMAL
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
}`,V0=`#define PHONG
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
}`,G0=`#define PHONG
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
}`,W0=`#define STANDARD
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
}`,X0=`#define STANDARD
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
}`,q0=`#define TOON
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
}`,Y0=`#define TOON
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
}`,$0=`uniform float size;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,J0=`#include <common>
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
}`,K0=`uniform vec3 color;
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
}`,Q0=`uniform float rotation;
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
}`,j0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:Mm,alphahash_pars_fragment:Sm,alphamap_fragment:bm,alphamap_pars_fragment:wm,alphatest_fragment:Tm,alphatest_pars_fragment:Em,aomap_fragment:Am,aomap_pars_fragment:Rm,batching_pars_vertex:Cm,batching_vertex:Im,begin_vertex:Pm,beginnormal_vertex:Lm,bsdfs:Dm,iridescence_fragment:Nm,bumpmap_pars_fragment:Um,clipping_planes_fragment:Fm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Bm,clipping_planes_vertex:zm,color_fragment:km,color_pars_fragment:Hm,color_pars_vertex:Vm,color_vertex:Gm,common:Wm,defaultnormal_vertex:Xm,displacementmap_pars_vertex:qm,displacementmap_vertex:Ym,emissivemap_fragment:$m,emissivemap_pars_fragment:Zm,colorspace_fragment:Jm,colorspace_pars_fragment:Km,envmap_fragment:Qm,envmap_common_pars_fragment:jm,envmap_pars_fragment:tg,envmap_pars_vertex:eg,envmap_physical_pars_fragment:fg,envmap_vertex:ng,fog_vertex:ig,fog_pars_vertex:sg,fog_fragment:rg,fog_pars_fragment:ag,gradientmap_pars_fragment:og,lightmap_pars_fragment:lg,lights_lambert_fragment:cg,lights_lambert_pars_fragment:hg,lights_pars_begin:ug,lights_toon_fragment:dg,lights_toon_pars_fragment:pg,lights_phong_fragment:mg,lights_phong_pars_fragment:gg,lights_physical_fragment:vg,lights_physical_pars_fragment:xg,lights_fragment_begin:_g,lights_fragment_maps:yg,lights_fragment_end:Mg,lightprobes_pars_fragment:Sg,logdepthbuf_fragment:bg,logdepthbuf_pars_fragment:wg,logdepthbuf_pars_vertex:Tg,logdepthbuf_vertex:Eg,map_fragment:Ag,map_pars_fragment:Rg,map_particle_fragment:Cg,map_particle_pars_fragment:Ig,metalnessmap_fragment:Pg,metalnessmap_pars_fragment:Lg,morphinstance_vertex:Dg,morphcolor_vertex:Ng,morphnormal_vertex:Ug,morphtarget_pars_vertex:Fg,morphtarget_vertex:Og,normal_fragment_begin:Bg,normal_fragment_maps:zg,normal_pars_fragment:kg,normal_pars_vertex:Hg,normal_vertex:Vg,normalmap_pars_fragment:Gg,clearcoat_normal_fragment_begin:Wg,clearcoat_normal_fragment_maps:Xg,clearcoat_pars_fragment:qg,iridescence_pars_fragment:Yg,opaque_fragment:$g,packing:Zg,premultiplied_alpha_fragment:Jg,project_vertex:Kg,dithering_fragment:Qg,dithering_pars_fragment:jg,roughnessmap_fragment:t0,roughnessmap_pars_fragment:e0,shadowmap_pars_fragment:n0,shadowmap_pars_vertex:i0,shadowmap_vertex:s0,shadowmask_pars_fragment:r0,skinbase_vertex:a0,skinning_pars_vertex:o0,skinning_vertex:l0,skinnormal_vertex:c0,specularmap_fragment:h0,specularmap_pars_fragment:u0,tonemapping_fragment:f0,tonemapping_pars_fragment:d0,transmission_fragment:p0,transmission_pars_fragment:m0,uv_pars_fragment:g0,uv_pars_vertex:v0,uv_vertex:x0,worldpos_vertex:_0,background_vert:y0,background_frag:M0,backgroundCube_vert:S0,backgroundCube_frag:b0,cube_vert:w0,cube_frag:T0,depth_vert:E0,depth_frag:A0,distance_vert:R0,distance_frag:C0,equirect_vert:I0,equirect_frag:P0,linedashed_vert:L0,linedashed_frag:D0,meshbasic_vert:N0,meshbasic_frag:U0,meshlambert_vert:F0,meshlambert_frag:O0,meshmatcap_vert:B0,meshmatcap_frag:z0,meshnormal_vert:k0,meshnormal_frag:H0,meshphong_vert:V0,meshphong_frag:G0,meshphysical_vert:W0,meshphysical_frag:X0,meshtoon_vert:q0,meshtoon_frag:Y0,points_vert:$0,points_frag:Z0,shadow_vert:J0,shadow_frag:K0,sprite_vert:Q0,sprite_frag:j0},qr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Tr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ci(5,5,5),r=new $n({name:"CubemapFromEquirect",uniforms:is(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ze,blending:ji});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===pi&&(e.minFilter=Re),new Ns(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,i=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},al=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Ns(1,10,null),this._boxMesh=new Se(new Ci(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let i;return t.mapping===di||t.mapping===Ni?(this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name)),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name)),i=this._equirectMaterial),i.uniforms.envMap.value=t,this.render(e,0,i),e}render(t,e,i){let s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Cf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rf(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function ol(n,t,e){return new qr(n,{minFilter:pi,generateMipmaps:t,type:ln,colorSpace:pr,depthBuffer:e})}function ks(n,t,e){return new $n({name:n,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ze,blending:ji,depthTest:!1,depthWrite:!1})}function Rf(n){return ks(n+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function Cf(n){return ks(n+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var tv=256,If=256,ev=512,Qc=class{constructor(t){this._cubeMapGenerator=new al(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,i=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(nl(6/r),16),tv),o=Math.min(2*a,If),l=2/o,h=2/a,f=Math.max(Math.sqrt(Math.max(r*r-h*h/3-l*l/6,0)),.25*h);i!==null&&i.width!==a&&(i.dispose(),i=null),i===null&&(i=ol(a,!1,!1),i.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=nv());let c=this._blurMaterial.uniforms;return c.envMap.value=d.texture,c.falloff.value=-.5/(f*f),c.level.value=Math.log2(d.width/o),c.sourceSize.value=o,c.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(i,0,this._blurMaterial),i}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===di||t.mapping===Ni?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(nl(s),If),ev);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=ol(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function nv(){return ks("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var _t={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},jn={basic:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([_t.common,_t.specularmap,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([_t.common,_t.envmap,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.roughnessmap,_t.metalnessmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([_t.common,_t.aomap,_t.lightmap,_t.emissivemap,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.gradientmap,_t.fog,_t.lights,{emissive:{value:new Nt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,_t.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([_t.points,_t.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([_t.common,_t.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([_t.common,_t.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([_t.common,_t.bumpmap,_t.normalmap,_t.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([_t.sprite,_t.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:qe([_t.common,_t.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:qe([_t.lights,_t.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};jn.physical={uniforms:qe([jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new Vt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var sl={r:0,b:0,g:0},iv=new ie,Jf=new Vt;Jf.set(-1,0,0,0,1,0,0,0,1);function sv(n,t,e,i,s,r){let a=new Nt(0),o=s===!0?0:1,l,h,f=null,d=0,c=null,u=new WeakMap,p=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let v=w.mapping;(v===di||v===Ni||v===Fr||v===Or)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=t.get(w)}return w}function g(E){let w=E.background,v=u.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Qc(n)),v.renderTarget=p.fromTexture(w,M,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(E){let w=!1,v=x(E);v===null?b(a,o):v&&v.isColor&&(b(v,1),w=!0);let M=n.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(n.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function _(E,w){let v=x(w);v&&v.isCubeTexture?(h===void 0&&(h=new Se(new Ci(1,1,1),new $n({name:"BackgroundCubeMaterial",uniforms:is(jn.backgroundCube.uniforms),vertexShader:jn.backgroundCube.vertexShader,fragmentShader:jn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=v,h.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(iv.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(Jf),h.material.toneMapped=te.getTransfer(v.colorSpace)!==le,(f!==v||d!==v.version||c!==n.toneMapping)&&(h.material.needsUpdate=!0,f=v,d=v.version,c=n.toneMapping),h.layers.enableAll(),E.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Se(new Ii(2,2),new $n({name:"BackgroundMaterial",uniforms:is(jn.background.uniforms),vertexShader:jn.background.vertexShader,fragmentShader:jn.background.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=te.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||c!==n.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,c=n.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,w){E.getRGB(sl,qc(n)),e.buffers.color.setClear(sl.r,sl.g,sl.b,w,r)}function T(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:_,dispose:T}}function rv(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=c(null),r=s,a=!1;function o(L,N,P,U,O){let W=!1,B=d(L,U,P,N);r!==B&&(r=B,h(r.object)),W=u(L,U,P,O),W&&p(L,U,P,O),O!==null&&t.update(O,n.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(L,N,P,U),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return n.createVertexArray()}function h(L){return n.bindVertexArray(L)}function f(L){return n.deleteVertexArray(L)}function d(L,N,P,U){let O=U.wireframe===!0,W=i[N.id];W===void 0&&(W={},i[N.id]=W);let B=L.isInstancedMesh===!0?L.id:0,Z=W[B];Z===void 0&&(Z={},W[B]=Z);let H=Z[P.id];H===void 0&&(H={},Z[P.id]=H);let K=H[O];return K===void 0&&(K=c(l()),H[O]=K),K}function c(L){let N=[],P=[],U=[];for(let O=0;O<e;O++)N[O]=0,P[O]=0,U[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:N,enabledAttributes:P,attributeDivisors:U,object:L,attributes:{},index:null}}function u(L,N,P,U){let O=r.attributes,W=N.attributes,B=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=O[H],vt=W[H];if(vt===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(vt=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(vt=L.instanceColor)),ct===void 0||ct.attribute!==vt||vt&&ct.data!==vt.data)return!0;B++}return r.attributesNum!==B||r.index!==U}function p(L,N,P,U){let O={},W=N.attributes,B=0,Z=P.getAttributes();for(let H in Z)if(Z[H].location>=0){let ct=W[H];ct===void 0&&(H==="instanceMatrix"&&L.instanceMatrix&&(ct=L.instanceMatrix),H==="instanceColor"&&L.instanceColor&&(ct=L.instanceColor));let vt={};vt.attribute=ct,ct&&ct.data&&(vt.data=ct.data),O[H]=vt,B++}r.attributes=O,r.attributesNum=B,r.index=U}function x(){let L=r.newAttributes;for(let N=0,P=L.length;N<P;N++)L[N]=0}function g(L){m(L,0)}function m(L,N){let P=r.newAttributes,U=r.enabledAttributes,O=r.attributeDivisors;P[L]=1,U[L]===0&&(n.enableVertexAttribArray(L),U[L]=1),O[L]!==N&&(n.vertexAttribDivisor(L,N),O[L]=N)}function _(){let L=r.newAttributes,N=r.enabledAttributes;for(let P=0,U=N.length;P<U;P++)N[P]!==L[P]&&(n.disableVertexAttribArray(P),N[P]=0)}function b(L,N,P,U,O,W,B){B===!0?n.vertexAttribIPointer(L,N,P,O,W):n.vertexAttribPointer(L,N,P,U,O,W)}function T(L,N,P,U){x();let O=U.attributes,W=P.getAttributes(),B=N.defaultAttributeValues;for(let Z in W){let H=W[Z];if(H.location>=0){let K=O[Z];if(K===void 0&&(Z==="instanceMatrix"&&L.instanceMatrix&&(K=L.instanceMatrix),Z==="instanceColor"&&L.instanceColor&&(K=L.instanceColor)),K!==void 0){let ct=K.normalized,vt=K.itemSize,Dt=t.get(K);if(Dt===void 0)continue;let Y=Dt.buffer,z=Dt.type,xt=Dt.bytesPerElement,At=z===n.INT||z===n.UNSIGNED_INT||K.gpuType===yo;if(K.isInterleavedBufferAttribute){let ft=K.data,Bt=ft.isInterleavedBuffer===!0?ft.stride:ft.itemSize,ce=K.offset;if(ft.isInstancedInterleavedBuffer||ft.isInstancedBufferAttribute){for(let Rt=0;Rt<H.locationSize;Rt++)m(H.location+Rt,ft.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ft.meshPerAttribute*ft.count)}else for(let Rt=0;Rt<H.locationSize;Rt++)g(H.location+Rt);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let Rt=0;Rt<H.locationSize;Rt++)b(H.location+Rt,vt/H.locationSize,z,ct,Bt*xt,(ce+vt/H.locationSize*Rt)*xt,At)}else{if(K.isInstancedBufferAttribute){for(let ft=0;ft<H.locationSize;ft++)m(H.location+ft,K.meshPerAttribute);L.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ft=0;ft<H.locationSize;ft++)g(H.location+ft);n.bindBuffer(n.ARRAY_BUFFER,Y);for(let ft=0;ft<H.locationSize;ft++)b(H.location+ft,vt/H.locationSize,z,ct,vt*xt,vt/H.locationSize*ft*xt,At)}}else if(B!==void 0){let ct=B[Z];if(ct!==void 0)switch(ct.length){case 2:n.vertexAttrib2fv(H.location,ct);break;case 3:n.vertexAttrib3fv(H.location,ct);break;case 4:n.vertexAttrib4fv(H.location,ct);break;default:n.vertexAttrib1fv(H.location,ct)}}}}_()}function E(){I();for(let L in i){let N=i[L];for(let P in N){let U=N[P];for(let O in U){let W=U[O];for(let B in W)f(W[B].object),delete W[B];delete U[O]}}delete i[L]}}function w(L){if(i[L.id]===void 0)return;let N=i[L.id];for(let P in N){let U=N[P];for(let O in U){let W=U[O];for(let B in W)f(W[B].object),delete W[B];delete U[O]}}delete i[L.id]}function v(L){for(let N in i){let P=i[N];for(let U in P){let O=P[U];if(O[L.id]===void 0)continue;let W=O[L.id];for(let B in W)f(W[B].object),delete W[B];delete O[L.id]}}}function M(L){for(let N in i){let P=i[N],U=L.isInstancedMesh===!0?L.id:0,O=P[U];if(O!==void 0){for(let W in O){let B=O[W];for(let Z in B)f(B[Z].object),delete B[Z];delete O[W]}delete P[U],Object.keys(P).length===0&&delete i[N]}}}function I(){R(),a=!0,r!==s&&(r=s,h(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function av(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,f){f!==0&&(n.drawArraysInstanced(i,l,h,f),e.update(h,i,f))}function o(l,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,f);let c=0;for(let u=0;u<f;u++)c+=h[u];e.update(c,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function ov(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==je&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Qe&&v!==bn&&!M&&i.convert(v)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",f=l(h);f!==h&&(Ht("WebGLRenderer:",h,"not supported, using",f,"instead."),h=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),c=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&Ht("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&Ht("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),m=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),T=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),w=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:T,maxSamples:E,samples:w}}function lv(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Un,o=new Vt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,c){let u=d.length!==0||c||i!==0||s;return s=c,i=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,c){e=f(d,c,0)},this.setState=function(d,c,u){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=n.get(d);if(!s||p===null||p.length===0||r&&!g)r?f(null):h();else{let _=r?0:i,b=_*4,T=m.clippingState||null;l.value=T,T=f(p,c,b,u);for(let E=0;E!==b;++E)T[E]=e[E];m.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function f(d,c,u,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,_=c.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,T=u;b!==x;++b,T+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Pf=256,cv=3,hv=20,Kf=256,Qf=16,uv=3,fv=new G,dv=new Nt,ll=class n{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new al(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,i=.1,s=100,r={}){let{size:a=256,position:o=fv}=r,l=this._renderer;this._setSize(a);let h=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,c=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(dv));let g=new Ns(i,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=c,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(h,e)),this._applyPMREM(h),h}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Pf,nl(t))}_fromTexture(t,e){t.mapping===di||t.mapping===Ni?this._setSize(t.image.length===0?Pf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let i=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(i),i}_allocateTarget(){let t=this._cubeSize,e=ol(t,!1,!1),i=Math.log2(t)-cv;for(let s=0;s<=i;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==e||t&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=ol(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=pv(),this._integrationMaterial=mv());let e=this._cubeSize,i=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Qf);for(let a=0;a<=i;a++){let o=n.lodToRoughness(a,i);if(a>i-uv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Kf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=gv());let i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,i),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,i)}};function pv(){return ks("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Kf}u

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
	`)}function mv(){return ks("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Qf}},`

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
	`)}function gv(){return ks("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hv}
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
	`)}function vv(n){let t=new WeakMap,e=new WeakMap,i=null;function s(c,u=!1){return c==null?null:u?a(c):r(c)}function r(c){if(c&&c.isTexture){let u=c.mapping;if(u===Fr||u===Or)if(t.has(c)){let p=t.get(c).texture;return o(p,c.mapping)}else{let p=c.image;if(p&&p.height>0){let x=new qr(p.height);return x.fromEquirectangularTexture(n,c),t.set(c,x),c.addEventListener("dispose",h),o(x.texture,c.mapping)}else return null}}return c}function a(c){if(c&&c.isTexture&&c.isPMREMTexture!==!0){let u=c.mapping,p=u===Fr||u===Or,x=u===di||u===Ni;if(p||x){let g=e.get(c),m=g!==void 0?g.texture.pmremVersion:0;if(c.isRenderTargetTexture&&c.pmremVersion!==m)return i===null&&(i=new ll(n)),g=p?i.fromEquirectangular(c,g):i.fromCubemap(c,g),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),g.texture;if(g!==void 0)return g.texture;{let _=c.image;return p&&_&&_.height>0||x&&_&&l(_)?(i===null&&(i=new ll(n)),g=p?i.fromEquirectangular(c):i.fromCubemap(c),g.texture.pmremVersion=c.pmremVersion,e.set(c,g),c.addEventListener("dispose",f),g.texture):null}}}return c}function o(c,u){return u===Fr?c.mapping=di:u===Or&&(c.mapping=Ni),c}function l(c){let u=0,p=6;for(let x=0;x<p;x++)c[x]!==void 0&&u++;return u===p}function h(c){let u=c.target;u.removeEventListener("dispose",h);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(c){let u=c.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function xv(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s=n.getExtension(i);return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&Gn("WebGLRenderer: "+i+" extension not supported."),s}}}function _v(n,t,e,i){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function h(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let g in x)t.update(x[g],n.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?Mr:yr,T=new b(Math.ceil(_/3)*6,1),E=T.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,I=0;M<_;M+=3){let R=v[M+0],L=v[M+1],N=v[M+2];E[I++]=R,E[I++]=L,E[I++]=L,E[I++]=N,E[I++]=N,E[I++]=R}}else{m=g.version;for(let v=0,M=0;v<_;v+=3){let I=v+0,R=v+1,L=v+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=L,E[M++]=L,E[M++]=I}}T.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,T)}function c(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:h,update:f,getWireframeAttribute:c,dispose:u}}function yv(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,c){n.drawElements(i,c,r,d*a),e.update(c,i,1)}function h(d,c,u){u!==0&&(n.drawElementsInstanced(i,c,r,d*a,u),e.update(c,i,u))}function f(d,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,c,0,r,d,0,u);let x=0;for(let g=0;g<u;g++)x+=c[g];e.update(x,i,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=f}function Mv(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:zt("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Sv(n,t,e){let i=new WeakMap,s=new ue;function r(a,o,l){let h=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,c=i.get(o);if(c===void 0||c.count!==d){let I=function(){v.dispose(),i.delete(o),o.removeEventListener("dispose",I)};c!==void 0&&c.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let T=o.attributes.position.count*b,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*E*4*d),v=new Ji(w,T,E,d);v.type=bn,v.needsUpdate=!0;let M=b*4;for(let R=0;R<d;R++){let L=g[R],N=m[R],P=_[R],U=T*E*4*R;for(let O=0;O<L.count;O++){let W=O*M;u===!0&&(s.fromBufferAttribute(L,O),w[U+W+0]=s.x,w[U+W+1]=s.y,w[U+W+2]=s.z,w[U+W+3]=0),p===!0&&(s.fromBufferAttribute(N,O),w[U+W+4]=s.x,w[U+W+5]=s.y,w[U+W+6]=s.z,w[U+W+7]=0),x===!0&&(s.fromBufferAttribute(P,O),w[U+W+8]=s.x,w[U+W+9]=s.y,w[U+W+10]=s.z,w[U+W+11]=P.itemSize===4?s.w:1)}}c={count:d,texture:v,size:new $t(T,E)},i.set(o,c),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<h.length;x++)u+=h[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(n,"morphTargetBaseInfluence",p),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",c.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",c.size)}return{update:r}}function bv(n,t,e,i,s){let r=new WeakMap;function a(h){let f=s.render.frame,d=h.geometry,c=t.get(h,d);if(r.get(c)!==f&&(t.update(c),r.set(c,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),r.get(h)!==f&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),r.set(h,f))),h.isSkinnedMesh){let u=h.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return c}function o(){r=new WeakMap}function l(h){let f=h.target;f.removeEventListener("dispose",l),i.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var wv={[wc]:"LINEAR_TONE_MAPPING",[Tc]:"REINHARD_TONE_MAPPING",[Ec]:"CINEON_TONE_MAPPING",[Ac]:"ACES_FILMIC_TONE_MAPPING",[Cc]:"AGX_TONE_MAPPING",[Ic]:"NEUTRAL_TONE_MAPPING",[Rc]:"CUSTOM_TONE_MAPPING"};function Tv(n,t,e,i,s,r){let a=new Be(t,e,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,h=null,f=new Ke;f.setAttribute("position",new Ie([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Ie([0,2,0,0,2,0],2));let d=new an({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new Se(f,d),u=new Ds(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],T=!1,E=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let M=0;M<b.length;M++){let I=b[M];I.setSize&&I.setSize(w,v)}},this.setEffects=function(w){b=w,T=b.length>0&&b[0].isRenderPass===!0;let v=a.width,M=a.height;b.length>0&&o===null&&(o=new Be(v,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Be(v,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&h===null&&(h=new fi(v,M),r===!0&&(h.format=Kn,h.type=es)),a.dispose(),a.depthTexture=I?h:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let L=b[R];L.setSize&&L.setSize(v,M),I&&L.needsDepthTexture===!0&&L.setDepthTexture&&L.setDepthTexture(h)}},this.begin=function(w,v){if(g||w.toneMapping===Jn&&b.length===0)return!1;if(_=v,v!==null){let M=v.width,I=v.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return T===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Jn,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=m,g=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let I=a,R=o;for(let L=0;L<b.length;L++){let N=b[L];N.enabled!==!1&&(N.render(w,R,I,M),N.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},te.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let L=wv[x];L&&(d.defines[L]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(_),w.render(c,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h!==null&&h.dispose(),f.dispose(),d.dispose()}}var jf=new Je,td=new fi(1,1),ed=new Er(1),nd=new Ji,id=new Qa,sd=new Tr,Lf=[],Df=[],Nf=new Float32Array(16),Uf=new Float32Array(9),Ff=new Float32Array(4);function Hs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Lf[s];if(r===void 0&&(r=new Float32Array(s),Lf[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Pe(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function cl(n,t){let e=Df[t];e===void 0&&(e=new Int32Array(t),Df[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Ev(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function Av(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function Rv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function Cv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function Iv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Ff.set(i),n.uniformMatrix2fv(this.addr,!1,Ff),Le(e,i)}}function Pv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Uf.set(i),n.uniformMatrix3fv(this.addr,!1,Uf),Le(e,i)}}function Lv(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Pe(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Pe(e,i))return;Nf.set(i),n.uniformMatrix4fv(this.addr,!1,Nf),Le(e,i)}}function Dv(n,t){let e=this.cache;t=Number(t),e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Nv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function Uv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function Fv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function Ov(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Bv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function zv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function kv(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function hl(n){return n.version===0&&(n.compareFunction=Gc,n.needsUpdate=!0),n}function Hv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=hl(td):r=jf,e.setTexture2D(t||r,s)}function Vv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||id,s)}function Gv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=hl(ed):r=sd,e.setTextureCube(t||r,s)}function Wv(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||nd,s)}function Xv(n){switch(n){case 5126:return Ev;case 35664:return Av;case 35665:return Rv;case 35666:return Cv;case 35674:return Iv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Nv;case 35668:case 35672:return Uv;case 35669:case 35673:return Fv;case 5125:return Ov;case 36294:return Bv;case 36295:return zv;case 36296:return kv;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return Vv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Wv}}function qv(n,t){n.uniform1fv(this.addr,t)}function Yv(n,t){let e=Hs(t,this.size,2);n.uniform2fv(this.addr,e)}function $v(n,t){let e=Hs(t,this.size,3);n.uniform3fv(this.addr,e)}function Zv(n,t){let e=Hs(t,this.size,4);n.uniform4fv(this.addr,e)}function Jv(n,t){let e=Hs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Kv(n,t){let e=Hs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Qv(n,t){let e=Hs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function jv(n,t){n.uniform1iv(this.addr,t)}function tx(n,t){n.uniform2iv(this.addr,t)}function ex(n,t){n.uniform3iv(this.addr,t)}function nx(n,t){n.uniform4iv(this.addr,t)}function ix(n,t){n.uniform1uiv(this.addr,t)}function sx(n,t){n.uniform2uiv(this.addr,t)}function rx(n,t){n.uniform3uiv(this.addr,t)}function ax(n,t){n.uniform4uiv(this.addr,t)}function ox(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=hl(td):a=jf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function lx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||id,r[a])}function cx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=hl(ed):a=sd;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function hx(n,t,e){let i=this.cache,s=t.length,r=cl(e,s);Pe(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||nd,r[a])}function ux(n){switch(n){case 5126:return qv;case 35664:return Yv;case 35665:return $v;case 35666:return Zv;case 35674:return Jv;case 35675:return Kv;case 35676:return Qv;case 5124:case 35670:return jv;case 35667:case 35671:return tx;case 35668:case 35672:return ex;case 35669:case 35673:return nx;case 5125:return ix;case 36294:return sx;case 36295:return rx;case 36296:return ax;case 35678:case 36198:case 36298:case 36306:case 35682:return ox;case 35679:case 36299:case 36307:return lx;case 35680:case 36300:case 36308:case 36293:return cx;case 36289:case 36303:case 36311:case 36292:return hx}}var jc=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Xv(e.type)}},th=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=ux(e.type)}},eh=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Jc=/(\w+)(\])?(\[|\.)?/g;function Of(n,t){n.seq.push(t),n.map[t.id]=t}function fx(n,t,e){let i=n.name,s=i.length;for(Jc.lastIndex=0;;){let r=Jc.exec(i),a=Jc.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){Of(e,h===void 0?new jc(o,n,t):new th(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new eh(o),Of(e,d)),e=d}}}var Bs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);fx(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bf(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var dx=37297,px=0;function mx(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var zf=new Vt;function gx(n){te._getMatrix(zf,te.workingColorSpace,n);let t=`mat3( ${zf.elements.map(e=>e.toFixed(4))} )`;switch(te.getTransfer(n)){case mr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return Ht("WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function kf(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),r=(n.getShaderInfoLog(t)||"").trim();if(i&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+mx(n.getShaderSource(t),o)}else return r}function vx(n,t){let e=gx(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var xx={[wc]:"Linear",[Tc]:"Reinhard",[Ec]:"Cineon",[Ac]:"ACESFilmic",[Cc]:"AgX",[Ic]:"Neutral",[Rc]:"Custom"};function _x(n,t){let e=xx[t];return e===void 0?(Ht("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var rl=new G;function yx(){te.getLuminanceCoefficients(rl);let n=rl.x.toFixed(4),t=rl.y.toFixed(4),e=rl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Xr).join(`
`)}function Sx(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function bx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Xr(n){return n!==""}function Hf(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Vf(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var wx=/^[ \t]*#include +<([\w\d./]+)>/gm;function nh(n){return n.replace(wx,Tx)}function Tx(n,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return nh(e)}var Ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gf(n){return n.replace(Ex,Ax)}function Ax(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Wf(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}var Rx={[Dr]:"SHADOWMAP_TYPE_PCF",[Us]:"SHADOWMAP_TYPE_VSM"};function Cx(n){return Rx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var Ix={[Ni]:"ENVMAP_MODE_REFRACTION"};function Px(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Ix[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Lx={[bc]:"ENVMAP_BLENDING_MULTIPLY",[of]:"ENVMAP_BLENDING_MIX",[lf]:"ENVMAP_BLENDING_ADD"};function Dx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Lx[n.combine]||"ENVMAP_BLENDING_NONE"}function Nx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Cx(e),h=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=Px(e),d=Dx(e),c=Mx(e),u=Sx(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xr).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Xr).join(`
`),g.length>0&&(g+=`
`)):(x=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Xr).join(`
`),g=[Wf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?_x("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,vx("linearToOutputTexel",e.outputColorSpace),yx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Xr).join(`
`)),a=nh(a),a=Hf(a,e),a=Vf(a,e),o=nh(o),o=Hf(o,e),o=Vf(o,e),a=Gf(a),o=Gf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[c,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===mn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===mn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,b=m+g+o,T=Bf(s,s.VERTEX_SHADER,_),E=Bf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,T),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(n.debug.checkShaderErrors){let L=s.getProgramInfoLog(p)||"",N=s.getShaderInfoLog(T)||"",P=s.getShaderInfoLog(E)||"",U=L.trim(),O=N.trim(),W=P.trim(),B=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,T,E);else{let H=kf(s,T,"vertex"),K=kf(s,E,"fragment");zt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+U+`
`+H+`
`+K)}else U!==""?Ht("WebGLProgram: Program Info Log:",U):(O===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:B,programLog:U,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(T),s.deleteShader(E),v=new Bs(s,p),M=bx(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,dx)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=px++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=E,this}var Ux=0,ih=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,i){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new sh(t),e.set(t,i)),i}},sh=class{constructor(t){this.id=Ux++,this.code=t,this.usedTimes=0}};function Fx(n){return n===Ui||n===Vr||n===Gr}function Ox(n,t,e,i,s,r){let a=new xr,o=new ih,l=new Set,h=[],f=new Map,d=i.logarithmicDepthBuffer,c={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,I,R,L,N){let P=R.fog,U=L.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||O,W),Z=c[v.type],H=i.precision;v.precision!==null&&(H=i.getMaxPrecision(v.precision),H!==v.precision&&Ht("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let K=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,ct=K!==void 0?K.length:0,vt=0;U.morphAttributes.position!==void 0&&(vt=1),U.morphAttributes.normal!==void 0&&(vt=2),U.morphAttributes.color!==void 0&&(vt=3);let Dt,Y,z,xt;if(Z){let dt=jn[Z];Dt=dt.vertexShader,Y=dt.fragmentShader}else{Dt=v.vertexShader,Y=v.fragmentShader;let dt=o.getVertexShaderStage(v),Yt=o.getFragmentShaderStage(v);o.update(v,dt,Yt),z=dt.id,xt=Yt.id}let At=n.getRenderTarget(),ft=n.state.buffers.depth.getReversed(),Bt=L.isInstancedMesh===!0,ce=L.isBatchedMesh===!0,Rt=!!v.map,Jt=!!v.matcap,Wt=!!B,qt=Wt&&B.isPMREMTexture===!0,fe=!!v.aoMap,_e=!!v.lightMap,He=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,sn=!!v.displacementMap,ye=!!v.emissiveMap,De=!!v.metalnessMap,Ye=!!v.roughnessMap,rn=v.anisotropy>0,F=v.clearcoat>0,St=v.diffuseRoughness>0,st=v.dispersion>0,at=v.retroreflectivity>0,rt=v.iridescence>0,ne=v.sheen>0,Et=v.transmission>0,Ot=rn&&!!v.anisotropyMap,A=F&&!!v.clearcoatMap,y=F&&!!v.clearcoatNormalMap,k=F&&!!v.clearcoatRoughnessMap,j=St&&!!v.diffuseRoughnessMap,tt=rt&&!!v.iridescenceMap,ot=rt&&!!v.iridescenceThicknessMap,ht=ne&&!!v.sheenColorMap,J=ne&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ut=!!v.specularColorMap,yt=!!v.specularIntensityMap,C=Et&&!!v.transmissionMap,$=Et&&!!v.thicknessMap,it=!!v.gradientMap,lt=!!v.alphaMap,pt=v.alphaTest>0,nt=!!v.alphaHash,bt=!!v.extensions,et=Jn;v.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(et=n.toneMapping);let Ut=qt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,wt={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:Dt,fragmentShader:Y,defines:v.defines,customVertexShaderID:z,customFragmentShaderID:xt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:ce,batchingColor:ce&&L._colorsTexture!==null,instancing:Bt,instancingColor:Bt&&L.instanceColor!==null,instancingMorph:Bt&&L.morphTexture!==null,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:te.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:Rt,matcap:Jt,envMap:Wt,envMapMode:Wt&&B.mapping,envMapPMREM:qt,envMapMaxLod:qt?Ut.length-1:null,envMapSize:qt?Ut[0].width:null,aoMap:fe,lightMap:_e,bumpMap:He,normalMap:he,displacementMap:sn,emissiveMap:ye,normalMapObjectSpace:he&&v.normalMapType===uf,normalMapTangentSpace:he&&v.normalMapType===kc,packedNormalMap:he&&v.normalMapType===kc&&Fx(v.normalMap.format),metalnessMap:De,roughnessMap:Ye,anisotropy:rn,anisotropyMap:Ot,clearcoat:F,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:k,diffuseRoughness:St,diffuseRoughnessMap:j,dispersion:st,retroreflection:at,iridescence:rt,iridescenceMap:tt,iridescenceThicknessMap:ot,sheen:ne,sheenColorMap:ht,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ut,specularIntensityMap:yt,transmission:Et,transmissionMap:C,thicknessMap:$,gradientMap:it,opaque:v.transparent===!1&&v.blending===Fs&&v.alphaToCoverage===!1,alphaMap:lt,alphaTest:pt,alphaHash:nt,combine:v.combine,mapUv:Rt&&u(v.map.channel),aoMapUv:fe&&u(v.aoMap.channel),lightMapUv:_e&&u(v.lightMap.channel),bumpMapUv:He&&u(v.bumpMap.channel),normalMapUv:he&&u(v.normalMap.channel),displacementMapUv:sn&&u(v.displacementMap.channel),emissiveMapUv:ye&&u(v.emissiveMap.channel),metalnessMapUv:De&&u(v.metalnessMap.channel),roughnessMapUv:Ye&&u(v.roughnessMap.channel),anisotropyMapUv:Ot&&u(v.anisotropyMap.channel),clearcoatMapUv:A&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:k&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:j&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:tt&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ht&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(v.sheenRoughnessMap.channel),specularMapUv:Q&&u(v.specularMap.channel),specularColorMapUv:ut&&u(v.specularColorMap.channel),specularIntensityMapUv:yt&&u(v.specularIntensityMap.channel),transmissionMapUv:C&&u(v.transmissionMap.channel),thicknessMapUv:$&&u(v.thicknessMap.channel),alphaMapUv:lt&&u(v.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(he||rn),vertexNormals:!!U.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!U.attributes.uv&&(Rt||lt),fog:!!P,useFog:v.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||U.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:ft,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:U.attributes.position!==void 0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:ct,morphTextureStride:vt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:N.filter(dt=>dt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:et,decodeVideoTexture:Rt&&v.map.isVideoTexture===!0&&te.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:ye&&v.emissiveMap.isVideoTexture===!0&&te.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:bt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(bt&&v.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return wt.vertexUv1s=l.has(1),wt.vertexUv2s=l.has(2),wt.vertexUv3s=l.has(3),l.clear(),wt}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let M=c[v.type],I;if(M){let R=jn[M];I=Tf.clone(R.uniforms)}else I=v.uniforms;return I}function b(v,M){let I=f.get(M);return I!==void 0?++I.usedTimes:(I=new Nx(n,M,v,s),h.push(I),f.set(M,I)),I}function T(v){if(--v.usedTimes===0){let M=h.indexOf(v);h[M]=h[h.length-1],h.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:h,dispose:w}}function Bx(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function zx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.materialVariant!==t.materialVariant?n.materialVariant-t.materialVariant:n.z!==t.z?n.z-t.z:n.id-t.id}function Xf(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function qf(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(c){let u=0;return c.isInstancedMesh&&(u+=2),c.isSkinnedMesh&&(u+=1),u}function o(c,u,p,x,g,m){let _=n[t];return _===void 0?(_={id:c.id,object:c,geometry:u,material:p,materialVariant:a(c),groupOrder:x,renderOrder:c.renderOrder,z:g,group:m},n[t]=_):(_.id=c.id,_.object=c,_.geometry=u,_.material=p,_.materialVariant=a(c),_.groupOrder=x,_.renderOrder=c.renderOrder,_.z=g,_.group=m),t++,_}function l(c,u,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(c,u,p,x,g,m);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):e.push(b)}function h(c,u,p,x,g,m){let _=o(c,u,p,x,g,m);p.transmission>0?i.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(c,u){e.length>1&&e.sort(c||zx),i.length>1&&i.sort(u||Xf),s.length>1&&s.sort(u||Xf)}function d(){for(let c=t,u=n.length;c<u;c++){let p=n[c];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:l,unshift:h,finish:d,sort:f}}function kx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new qf,n.set(i,[a])):s>=r.length?(a=new qf,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Hx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Nt};break;case"SpotLight":e={position:new G,direction:new G,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new G,halfWidth:new G,halfHeight:new G};break}return n[t.id]=e,e}}}function Vx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Gx=0;function Wx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Xx(n){let t=new Hx,e=Vx(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ie,a=new ie;function o(h){let f=0,d=0,c=0,u=0,p=0,x=0,g=0,m=0,_=0,b=0,T=0,E=0,w=0,v=0,M=0,I=0;h.sort(Wx);for(let L=0,N=h.length;L<N;L++){let P=h[L],U=P.color,O=P.intensity,W=P.distance,B=null;if(P.shadow&&P.shadow.map&&(P.shadow.map.texture.format===Ui?B=P.shadow.map.texture:B=P.shadow.map.depthTexture||P.shadow.map.texture),P.isAmbientLight)f+=U.r*O,d+=U.g*O,c+=U.b*O;else if(P.isSunLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,K=e.get(P);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),i.sunShadow[p]=K,i.sunShadowMap[p]=B;let ct=H.getViewportCount();for(let vt=0;vt<ct;vt++)i.sunShadowMatrix[x+vt]=H.getMatrix(vt),i.sunShadowCascade[x+vt]=H._cascadeData[vt];x+=ct,p++}i.sun[u]=Z,u++}else if(P.isDirectionalLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let H=P.shadow,K=e.get(P);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.directionalShadow[g]=K,i.directionalShadowMap[g]=B,i.directionalShadowMatrix[g]=P.shadow.matrix,E++}i.directional[g]=Z,g++}else if(P.isSpotLight){let Z=t.get(P);Z.position.setFromMatrixPosition(P.matrixWorld),Z.color.copy(U).multiplyScalar(O),Z.distance=W,Z.coneCos=Math.cos(P.angle),Z.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),Z.decay=P.decay,i.spot[_]=Z;let H=P.shadow;if(P.map&&(i.spotLightMap[M]=P.map,M++,H.updateMatrices(P),P.castShadow&&I++),i.spotLightMatrix[_]=H.matrix,P.castShadow){let K=e.get(P);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,i.spotShadow[_]=K,i.spotShadowMap[_]=B,v++}_++}else if(P.isRectAreaLight){let Z=t.get(P);Z.color.copy(U).multiplyScalar(O),Z.halfWidth.set(P.width*.5,0,0),Z.halfHeight.set(0,P.height*.5,0),i.rectArea[b]=Z,b++}else if(P.isPointLight){let Z=t.get(P);if(Z.color.copy(P.color).multiplyScalar(P.intensity),Z.distance=P.distance,Z.decay=P.decay,P.castShadow){let H=P.shadow,K=e.get(P);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,i.pointShadow[m]=K,i.pointShadowMap[m]=B,i.pointShadowMatrix[m]=P.shadow.matrix,w++}i.point[m]=Z,m++}else if(P.isHemisphereLight){let Z=t.get(P);Z.skyColor.copy(P.color).multiplyScalar(O),Z.groundColor.copy(P.groundColor).multiplyScalar(O),i.hemi[T]=Z,T++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=_t.LTC_FLOAT_1,i.rectAreaLTC2=_t.LTC_FLOAT_2):(i.rectAreaLTC1=_t.LTC_HALF_1,i.rectAreaLTC2=_t.LTC_HALF_2)),i.ambient[0]=f,i.ambient[1]=d,i.ambient[2]=c;let R=i.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==T||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==M)&&(i.sun.length=u,i.directional.length=g,i.spot.length=_,i.rectArea.length=b,i.point.length=m,i.hemi.length=T,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=x,i.sunShadowCascade.length=x,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=w,i.pointShadowMap.length=w,i.pointShadowMatrix.length=w,i.spotShadow.length=v,i.spotShadowMap.length=v,i.spotLightMatrix.length=v+M-I,i.spotLightMap.length=M,i.numSpotLightShadowsWithMaps=I,R.sunLength=u,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=T,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=M,i.version=Gx++)}function l(h,f){let d=0,c=0,u=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let _=0,b=h.length;_<b;_++){let T=h[_];if(T.isSunLight){let E=i.sun[d];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let E=i.directional[c];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),c++}else if(T.isSpotLight){let E=i.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let E=i.point[u];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let E=i.hemi[g];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:i}}function Yf(n){let t=new Xx(n),e=[],i=[],s=[];function r(d){f.camera=d,e.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){i.push(d)}function l(){t.setup(e),s.sort((d,c)=>d.priority-c.priority||d.id-c.id)}function h(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function qx(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Yf(n),t.set(s,[o])):r>=a.length?(o=new Yf(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Yx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,$x=`uniform sampler2D shadow_pass;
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
}`,Zx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],Jx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],$f=new ie,Wr=new G,Kc=new G;function Kx(n,t,e){let i=new Ki,s=new $t,r=new $t,a=new ue,o=new so,l=new ro,h={},f=e.maxTextureSize,d={[Zn]:ze,[ze]:Zn,[on]:on},c=new $n({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:Yx,fragmentShader:$x}),u=c.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,c),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Dr;let m=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Gu&&(Ht("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Dr);let I=n.getRenderTarget(),R=n.getActiveCubeFace(),L=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ji),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let P=m!==this.type;P&&v.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(O=>O.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,O=w.length;U<O;U++){let W=w[U],B=W.shadow;if(B===void 0){Ht("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let H=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||P===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Us){if(W.isPointLight){Ht("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Be(s.x,s.y,{format:Ui,type:ln,minFilter:Re,magFilter:Re,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new fi(s.x,s.y,bn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=Wn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe}else W.isPointLight?(B.map=new qr(s.x),B.map.depthTexture=new Er(s.x,On)):(B.map=new Be(s.x,s.y),B.map.depthTexture=new fi(s.x,s.y,On)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=Wn,this.type===Dr?(B.map.depthTexture.compareFunction=H?Vc:Hc,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=xe,B.map.depthTexture.magFilter=xe);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,M);let ct=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let vt=0;vt<K;vt++){let Dt=B.getCamera(vt);if(W.isPointLight){let Y=B.camera,z=B.matrix,xt=W.distance||Y.far;xt!==Y.far&&(Y.far=xt,Y.updateProjectionMatrix()),Wr.setFromMatrixPosition(W.matrixWorld),Y.position.copy(Wr),Kc.copy(Y.position),Kc.add(Zx[vt]),Y.up.copy(Jx[vt]),Y.lookAt(Kc),Y.updateMatrixWorld(),z.makeTranslation(-Wr.x,-Wr.y,-Wr.z),$f.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),B._frustum.setFromProjectionMatrix($f,Y.coordinateSystem,Y.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,vt),n.clear();else{vt===0&&(n.setRenderTarget(B.map),n.clear());let Y=B.getViewport(vt);a.set(r.x*Y.x,r.y*Y.y,r.x*Y.z,r.y*Y.w),N.viewport(a)}i=B.getFrustum(vt),T(v,M,Dt,W,ct,this.type)}B.isPointLightShadow!==!0&&this.type===Us&&_(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(I,R,L)};function _(w,v){let M=t.update(x);c.defines.VSM_SAMPLES!==w.blurSamples&&(c.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,c.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Be(s.x,s.y,{format:Ui,type:ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),c.uniforms.shadow_pass.value=w.map.depthTexture,c.uniforms.resolution.value.set(w.map.width,w.map.height),c.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(v,null,M,c,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(v,null,M,u,x,null)}function b(w,v,M,I){let R=null,L=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(L!==void 0)R=L;else if(R=M.isPointLight===!0?l:o,n.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let N=R.uuid,P=v.uuid,U=h[N];U===void 0&&(U={},h[N]=U);let O=U[P];O===void 0&&(O=R.clone(),U[P]=O,v.addEventListener("dispose",E)),R=O}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Us?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let N=n.properties.get(R);N.light=M}return R}function T(w,v,M,I,R,L){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&L===Us)&&(!w.frustumCulled||w.intersectsFrustum(i))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let U=t.update(w),O=w.material;if(Array.isArray(O)){let W=U.groups;for(let B=0,Z=W.length;B<Z;B++){let H=W[B],K=O[H.materialIndex];if(K&&K.visible){let ct=b(w,K,I,L);w.onBeforeShadow(n,w,v,M,U,ct,H),n.renderBufferDirect(M,null,U,ct,w,H),w.onAfterShadow(n,w,v,M,U,ct,H)}}}else if(O.visible){let W=b(w,O,I,L);w.onBeforeShadow(n,w,v,M,U,W,null),n.renderBufferDirect(M,null,U,W,w,null),w.onAfterShadow(n,w,v,M,U,W,null)}}let P=w.children;for(let U=0,O=P.length;U<O;U++)T(P[U],v,M,I,R,L)}function E(w){w.target.removeEventListener("dispose",E);for(let M in h){let I=h[M],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Qx(n,t){function e(){let C=!1,$=new ue,it=null,lt=new ue(0,0,0,0);return{setMask:function(pt){it!==pt&&!C&&(n.colorMask(pt,pt,pt,pt),it=pt)},setLocked:function(pt){C=pt},setClear:function(pt,nt,bt,et,Ut){Ut===!0&&(pt*=et,nt*=et,bt*=et),$.set(pt,nt,bt,et),lt.equals($)===!1&&(n.clearColor(pt,nt,bt,et),lt.copy($))},reset:function(){C=!1,it=null,lt.set(-1,0,0,0)}}}function i(){let C=!1,$=!1,it=null,lt=null,pt=null;return{setReversed:function(nt){if($!==nt){let bt=t.get("EXT_clip_control");nt?bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.ZERO_TO_ONE_EXT):bt.clipControlEXT(bt.LOWER_LEFT_EXT,bt.NEGATIVE_ONE_TO_ONE_EXT),$=nt;let et=pt;pt=null,this.setClear(et)}},getReversed:function(){return $},setTest:function(nt){nt?ft(n.DEPTH_TEST):Bt(n.DEPTH_TEST)},setMask:function(nt){it!==nt&&!C&&(n.depthMask(nt),it=nt)},setFunc:function(nt){if($&&(nt=Mf[nt]),lt!==nt){switch(nt){case ka:n.depthFunc(n.NEVER);break;case Ha:n.depthFunc(n.ALWAYS);break;case Va:n.depthFunc(n.LESS);break;case Es:n.depthFunc(n.LEQUAL);break;case Ga:n.depthFunc(n.EQUAL);break;case Wa:n.depthFunc(n.GEQUAL);break;case Xa:n.depthFunc(n.GREATER);break;case qa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}lt=nt}},setLocked:function(nt){C=nt},setClear:function(nt){pt!==nt&&(pt=nt,$&&(nt=1-nt),n.clearDepth(nt))},reset:function(){C=!1,it=null,lt=null,pt=null,$=!1}}}function s(){let C=!1,$=null,it=null,lt=null,pt=null,nt=null,bt=null,et=null,Ut=null;return{setTest:function(wt){C||(wt?ft(n.STENCIL_TEST):Bt(n.STENCIL_TEST))},setMask:function(wt){$!==wt&&!C&&(n.stencilMask(wt),$=wt)},setFunc:function(wt,dt,Yt){(it!==wt||lt!==dt||pt!==Yt)&&(n.stencilFunc(wt,dt,Yt),it=wt,lt=dt,pt=Yt)},setOp:function(wt,dt,Yt){(nt!==wt||bt!==dt||et!==Yt)&&(n.stencilOp(wt,dt,Yt),nt=wt,bt=dt,et=Yt)},setLocked:function(wt){C=wt},setClear:function(wt){Ut!==wt&&(n.clearStencil(wt),Ut=wt)},reset:function(){C=!1,$=null,it=null,lt=null,pt=null,nt=null,bt=null,et=null,Ut=null}}}let r=new e,a=new i,o=new s,l={},h=new WeakMap,f={},d={},c={},u=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,T=null,E=null,w=null,v=null,M=new Nt(0,0,0),I=0,R=!1,L=null,N=null,P=null,U=null,O=null,W=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,H=n.getParameter(n.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Z>=2);let K=null,ct={},vt=n.getParameter(n.SCISSOR_BOX),Dt=n.getParameter(n.VIEWPORT),Y=new ue().fromArray(vt),z=new ue().fromArray(Dt);function xt(C,$,it,lt){let pt=new Uint8Array(4),nt=n.createTexture();n.bindTexture(C,nt),n.texParameteri(C,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(C,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let bt=0;bt<it;bt++)C===n.TEXTURE_3D||C===n.TEXTURE_2D_ARRAY?n.texImage3D($,0,n.RGBA,1,1,lt,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D($+bt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return nt}let At={};At[n.TEXTURE_2D]=xt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=xt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[n.TEXTURE_2D_ARRAY]=xt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=xt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ft(n.DEPTH_TEST),a.setFunc(Es),he(!1),sn(xc),ft(n.CULL_FACE),_e(ji);function ft(C){f[C]!==!0&&(n.enable(C),f[C]=!0)}function Bt(C){f[C]!==!1&&(n.disable(C),f[C]=!1)}function ce(C,$){return C===n.FRAMEBUFFER?c[n.DRAW_FRAMEBUFFER]===$&&c[n.READ_FRAMEBUFFER]===$?!1:(n.bindFramebuffer(n.FRAMEBUFFER,$),c[n.DRAW_FRAMEBUFFER]=$,c[n.READ_FRAMEBUFFER]=$,!0):c[C]===$?!1:(n.bindFramebuffer(C,$),c[C]=$,!0)}function Rt(C){return C===n.FRAMEBUFFER&&(C=n.DRAW_FRAMEBUFFER),c[C]||null}function Jt(C,$){let it=p,lt=!1;if(C){it=u.get($),it===void 0&&(it=[],u.set($,it));let pt=C.textures;if(it.length!==pt.length||it[0]!==n.COLOR_ATTACHMENT0){for(let nt=0,bt=pt.length;nt<bt;nt++)it[nt]=n.COLOR_ATTACHMENT0+nt;it.length=pt.length,lt=!0}}else it[0]!==n.BACK&&(it[0]=n.BACK,lt=!0);lt&&n.drawBuffers(it)}function Wt(C){return x!==C?(n.useProgram(C),x=C,!0):!1}let qt={[ts]:n.FUNC_ADD,[Wu]:n.FUNC_SUBTRACT,[Xu]:n.FUNC_REVERSE_SUBTRACT};qt[qu]=n.MIN,qt[Yu]=n.MAX;let fe={[$u]:n.ZERO,[Nr]:n.ONE,[Zu]:n.SRC_COLOR,[Sc]:n.SRC_ALPHA,[ef]:n.SRC_ALPHA_SATURATE,[ju]:n.DST_COLOR,[Ku]:n.DST_ALPHA,[Ju]:n.ONE_MINUS_SRC_COLOR,[Ur]:n.ONE_MINUS_SRC_ALPHA,[tf]:n.ONE_MINUS_DST_COLOR,[Qu]:n.ONE_MINUS_DST_ALPHA,[nf]:n.CONSTANT_COLOR,[sf]:n.ONE_MINUS_CONSTANT_COLOR,[rf]:n.CONSTANT_ALPHA,[af]:n.ONE_MINUS_CONSTANT_ALPHA};function _e(C,$,it,lt,pt,nt,bt,et,Ut,wt){if(C===ji){g===!0&&(Bt(n.BLEND),g=!1);return}if(g===!1&&(ft(n.BLEND),g=!0),C!==xo){if(C!==m||wt!==R){if((_!==ts||E!==ts)&&(n.blendEquation(n.FUNC_ADD),_=ts,E=ts),wt)switch(C){case Fs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFunc(n.ONE,n.ONE);break;case yc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Mc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:zt("WebGLState: Invalid blending: ",C);break}else switch(C){case Fs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case _c:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case yc:zt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Mc:zt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:zt("WebGLState: Invalid blending: ",C);break}b=null,T=null,w=null,v=null,M.set(0,0,0),I=0,m=C,R=wt}return}pt=pt||$,nt=nt||it,bt=bt||lt,($!==_||pt!==E)&&(n.blendEquationSeparate(qt[$],qt[pt]),_=$,E=pt),(it!==b||lt!==T||nt!==w||bt!==v)&&(n.blendFuncSeparate(fe[it],fe[lt],fe[nt],fe[bt]),b=it,T=lt,w=nt,v=bt),(et.equals(M)===!1||Ut!==I)&&(n.blendColor(et.r,et.g,et.b,Ut),M.copy(et),I=Ut),m=C,R=!1}function He(C,$){C.side===on?Bt(n.CULL_FACE):ft(n.CULL_FACE);let it=C.side===ze;$&&(it=!it),he(it),C.blending===Fs&&C.transparent===!1?_e(ji):_e(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let lt=C.stencilWrite;o.setTest(lt),lt&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),De(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?ft(n.SAMPLE_ALPHA_TO_COVERAGE):Bt(n.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){L!==C&&(C?n.frontFace(n.CW):n.frontFace(n.CCW),L=C)}function sn(C){C!==Hu?(ft(n.CULL_FACE),C!==N&&(C===xc?n.cullFace(n.BACK):C===Vu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Bt(n.CULL_FACE),N=C}function ye(C){C!==P&&(B&&n.lineWidth(C),P=C)}function De(C,$,it){C?(ft(n.POLYGON_OFFSET_FILL),(U!==$||O!==it)&&(U=$,O=it,a.getReversed()&&($=-$,it=-it),n.polygonOffset($,it))):Bt(n.POLYGON_OFFSET_FILL)}function Ye(C){C?ft(n.SCISSOR_TEST):Bt(n.SCISSOR_TEST)}function rn(C){C===void 0&&(C=n.TEXTURE0+W-1),K!==C&&(n.activeTexture(C),K=C)}function F(C,$,it){it===void 0&&(K===null?it=n.TEXTURE0+W-1:it=K);let lt=ct[it];lt===void 0&&(lt={type:void 0,texture:void 0},ct[it]=lt),(lt.type!==C||lt.texture!==$)&&(K!==it&&(n.activeTexture(it),K=it),n.bindTexture(C,$||At[C]),lt.type=C,lt.texture=$)}function St(){let C=ct[K];C!==void 0&&C.type!==void 0&&(n.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function st(){try{n.compressedTexImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function at(){try{n.compressedTexImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function rt(){try{n.texSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function ne(){try{n.texSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function Et(){try{n.compressedTexSubImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function Ot(){try{n.compressedTexSubImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function A(){try{n.texStorage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function y(){try{n.texStorage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function k(){try{n.texImage2D(...arguments)}catch(C){zt("WebGLState:",C)}}function j(){try{n.texImage3D(...arguments)}catch(C){zt("WebGLState:",C)}}function tt(C){return d[C]!==void 0?d[C]:n.getParameter(C)}function ot(C,$){d[C]!==$&&(n.pixelStorei(C,$),d[C]=$)}function ht(C){Y.equals(C)===!1&&(n.scissor(C.x,C.y,C.z,C.w),Y.copy(C))}function J(C){z.equals(C)===!1&&(n.viewport(C.x,C.y,C.z,C.w),z.copy(C))}function Q(C,$){let it=h.get($);it===void 0&&(it=new WeakMap,h.set($,it));let lt=it.get(C);lt===void 0&&(lt=n.getUniformBlockIndex($,C.name),n.uniformBlockBinding($,lt,lt),it.set(C,lt))}function ut(C,$,it){let pt=h.get($).get(C);l[pt]!==it&&(n.bindBufferBase(n.UNIFORM_BUFFER,pt,it),l[pt]=it)}function yt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),f={},d={},K=null,ct={},c={},l={},u=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,T=null,E=null,w=null,v=null,M=new Nt(0,0,0),I=0,R=!1,L=null,N=null,P=null,U=null,O=null,Y.set(0,0,n.canvas.width,n.canvas.height),z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:ft,disable:Bt,bindFramebuffer:ce,getBoundFramebuffer:Rt,drawBuffers:Jt,useProgram:Wt,setBlending:_e,setMaterial:He,setFlipSided:he,setCullFace:sn,setLineWidth:ye,setPolygonOffset:De,setScissorTest:Ye,activeTexture:rn,bindTexture:F,unbindTexture:St,compressedTexImage2D:st,compressedTexImage3D:at,texImage2D:k,texImage3D:j,pixelStorei:ot,getParameter:tt,updateUBOMapping:Q,uniformBlockBinding:ut,texStorage2D:A,texStorage3D:y,texSubImage2D:rt,texSubImage3D:ne,compressedTexSubImage2D:Et,compressedTexSubImage3D:Ot,scissor:ht,viewport:J,reset:yt}}function jx(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new $t,f=new WeakMap,d=new Set,c,u=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):Rs("canvas")}function _(A,y,k){let j=1,tt=Ot(A);if((tt.width>k||tt.height>k)&&(j=k/Math.max(tt.width,tt.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let ot=Math.floor(j*tt.width),ht=Math.floor(j*tt.height);c===void 0&&(c=m(ot,ht));let J=y?m(ot,ht):c;return J.width=ot,J.height=ht,J.getContext("2d").drawImage(A,0,0,ot,ht),Ht("WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+ot+"x"+ht+")."),J}else return"data"in A&&Ht("WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),A;return A}function b(A){return A.type===bn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function w(A,y,k,j,tt,ot=!1){if(A!==null){if(n[A]!==void 0)return n[A];Ht("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ht;j&&(ht=t.get("EXT_texture_norm16"),ht||Ht("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===n.RED&&(k===n.FLOAT&&(J=n.R32F),k===n.HALF_FLOAT&&(J=n.R16F),k===n.UNSIGNED_BYTE&&(J=n.R8),k===n.UNSIGNED_SHORT&&ht&&(J=ht.R16_EXT),k===n.SHORT&&ht&&(J=ht.R16_SNORM_EXT)),y===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.R8UI),k===n.UNSIGNED_SHORT&&(J=n.R16UI),k===n.UNSIGNED_INT&&(J=n.R32UI),k===n.BYTE&&(J=n.R8I),k===n.SHORT&&(J=n.R16I),k===n.INT&&(J=n.R32I)),y===n.RG&&(k===n.FLOAT&&(J=n.RG32F),k===n.HALF_FLOAT&&(J=n.RG16F),k===n.UNSIGNED_BYTE&&(J=n.RG8),k===n.UNSIGNED_SHORT&&ht&&(J=ht.RG16_EXT),k===n.SHORT&&ht&&(J=ht.RG16_SNORM_EXT)),y===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RG8UI),k===n.UNSIGNED_SHORT&&(J=n.RG16UI),k===n.UNSIGNED_INT&&(J=n.RG32UI),k===n.BYTE&&(J=n.RG8I),k===n.SHORT&&(J=n.RG16I),k===n.INT&&(J=n.RG32I)),y===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGB8UI),k===n.UNSIGNED_SHORT&&(J=n.RGB16UI),k===n.UNSIGNED_INT&&(J=n.RGB32UI),k===n.BYTE&&(J=n.RGB8I),k===n.SHORT&&(J=n.RGB16I),k===n.INT&&(J=n.RGB32I)),y===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),k===n.UNSIGNED_INT&&(J=n.RGBA32UI),k===n.BYTE&&(J=n.RGBA8I),k===n.SHORT&&(J=n.RGBA16I),k===n.INT&&(J=n.RGBA32I)),y===n.RGB&&(k===n.UNSIGNED_SHORT&&ht&&(J=ht.RGB16_EXT),k===n.SHORT&&ht&&(J=ht.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(J=n.R11F_G11F_B10F)),y===n.RGBA){let Q=ot?mr:te.getTransfer(tt);k===n.FLOAT&&(J=n.RGBA32F),k===n.HALF_FLOAT&&(J=n.RGBA16F),k===n.UNSIGNED_BYTE&&(J=Q===le?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&ht&&(J=ht.RGBA16_EXT),k===n.SHORT&&ht&&(J=ht.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,y){let k;return A?y===null||y===On||y===es?k=n.DEPTH24_STENCIL8:y===bn?k=n.DEPTH32F_STENCIL8:y===Os&&(k=n.DEPTH24_STENCIL8,Ht("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===On||y===es?k=n.DEPTH_COMPONENT24:y===bn?k=n.DEPTH_COMPONENT32F:y===Os&&(k=n.DEPTH_COMPONENT16),k}function M(A,y){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==xe&&A.minFilter!==Re?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);i.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){let y=i.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function L(A){P(A.target)}function N(A){U(A.target)}function P(A){A.removeEventListener("dispose",L),R(A),W(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&d.delete(A)}function U(A){A.removeEventListener("dispose",N),R(A),Z(A)}function O(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?U(y):P(y))}p.clear(),d.clear()}function W(A){let y=i.get(A);if(y.__webglInit===void 0)return;let k=A.source,j=u.get(k);if(j){let tt=j[y.__cacheKey];tt.usedTimes--,tt.usedTimes===0&&B(A),Object.keys(j).length===0&&u.delete(k)}i.remove(A)}function B(A){let y=i.get(A);n.deleteTexture(y.__webglTexture);let k=A.source,j=u.get(k);delete j[y.__cacheKey],a.memory.textures--}function Z(A){let y=i.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let k=A.depthTexture;if(k&&k.renderTarget===A&&P(k),A.isWebGLCubeRenderTarget)for(let tt=0;tt<6;tt++){if(Array.isArray(y.__webglFramebuffer[tt]))for(let ot=0;ot<y.__webglFramebuffer[tt].length;ot++)n.deleteFramebuffer(y.__webglFramebuffer[tt][ot]);else n.deleteFramebuffer(y.__webglFramebuffer[tt]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[tt])}else{if(Array.isArray(y.__webglFramebuffer))for(let tt=0;tt<y.__webglFramebuffer.length;tt++)n.deleteFramebuffer(y.__webglFramebuffer[tt]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let tt=0;tt<y.__webglColorRenderbuffer.length;tt++)y.__webglColorRenderbuffer[tt]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[tt]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let j=A.textures;for(let tt=0,ot=j.length;tt<ot;tt++){let ht=i.get(j[tt]);ht.__webglTexture&&(n.deleteTexture(ht.__webglTexture),a.memory.textures--),i.remove(j[tt])}i.remove(A)}let H=0;function K(){H=0}function ct(){return H}function vt(A){H=A}function Dt(){let A=H;return A>=s.maxTextures&&Ht("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function Y(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function z(A,y){let k=i.get(A);if(A.isVideoTexture&&ne(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&k.__version!==A.version){let j=A.image;if(j===null)Ht("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Ht("WebGLRenderer: Texture marked for update but image is incomplete");else{_e(k,A,y);return}}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+y)}function xt(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){_e(k,A,y);return}else A.isExternalTexture&&(k.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+y)}function At(A,y){let k=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&k.__version!==A.version){_e(k,A,y);return}e.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+y)}function ft(A,y){let k=i.get(A);if(A.version>0&&k.__version!==A.version){He(k,A,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+y)}let Bt={[As]:n.REPEAT,[Vn]:n.CLAMP_TO_EDGE,[Ya]:n.MIRRORED_REPEAT},ce={[xe]:n.NEAREST,[_o]:n.NEAREST_MIPMAP_NEAREST,[Lc]:n.NEAREST_MIPMAP_LINEAR,[Re]:n.LINEAR,[cf]:n.LINEAR_MIPMAP_NEAREST,[pi]:n.LINEAR_MIPMAP_LINEAR},Rt={[df]:n.NEVER,[Gc]:n.ALWAYS,[pf]:n.LESS,[Hc]:n.LEQUAL,[mf]:n.EQUAL,[Vc]:n.GEQUAL,[gf]:n.GREATER,[vf]:n.NOTEQUAL};function Jt(A,y){let k=y.magFilter,j=y.minFilter;if(y.type===bn&&y.format!==Wn&&y.format!==Kn&&t.has("OES_texture_float_linear")===!1&&((k!==xe||j!==xe&&j!==_o)&&Gn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),k=xe,j=j!==xe&&j!==Re&&y.mipmaps.length>0?_o:xe),n.texParameteri(A,n.TEXTURE_WRAP_S,Bt[y.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,Bt[y.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,Bt[y.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ce[k]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ce[j]),y.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,Rt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===xe||y.minFilter!==Lc&&y.minFilter!==pi||y.type===bn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let tt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(A,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Wt(A,y){let k=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",L),I(y));let j=y.source,tt=u.get(j);tt===void 0&&(tt={},u.set(j,tt));let ot=Y(y);if(ot!==A.__cacheKey){tt[ot]===void 0&&(tt[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),tt[ot].usedTimes++;let ht=tt[A.__cacheKey];ht!==void 0&&(tt[A.__cacheKey].usedTimes--,ht.usedTimes===0&&B(y)),A.__cacheKey=ot,A.__webglTexture=tt[ot].texture}return k}function qt(A,y,k){return Math.floor(Math.floor(A/k)/y)}function fe(A,y,k,j){let ot=A.updateRanges;if(ot.length===0)e.texSubImage2D(n.TEXTURE_2D,0,0,0,y.width,y.height,k,j,y.data);else{ot.sort((yt,C)=>yt.start-C.start);let ht=0;for(let yt=1;yt<ot.length;yt++){let C=ot[ht],$=ot[yt],it=C.start+C.count,lt=qt($.start,y.width,4),pt=qt(C.start,y.width,4);$.start<=it+1&&lt===pt&&qt($.start+$.count-1,y.width,4)===lt?C.count=Math.max(C.count,$.start+$.count-C.start):(++ht,ot[ht]=$)}ot.length=ht+1;let J=e.getParameter(n.UNPACK_ROW_LENGTH),Q=e.getParameter(n.UNPACK_SKIP_PIXELS),ut=e.getParameter(n.UNPACK_SKIP_ROWS);e.pixelStorei(n.UNPACK_ROW_LENGTH,y.width);for(let yt=0,C=ot.length;yt<C;yt++){let $=ot[yt],it=Math.floor($.start/4),lt=Math.ceil($.count/4),pt=it%y.width,nt=Math.floor(it/y.width),bt=lt,et=1;e.pixelStorei(n.UNPACK_SKIP_PIXELS,pt),e.pixelStorei(n.UNPACK_SKIP_ROWS,nt),e.texSubImage2D(n.TEXTURE_2D,0,pt,nt,bt,et,k,j,y.data)}A.clearUpdateRanges(),e.pixelStorei(n.UNPACK_ROW_LENGTH,J),e.pixelStorei(n.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(n.UNPACK_SKIP_ROWS,ut)}}function _e(A,y,k){let j=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=n.TEXTURE_3D);let tt=Wt(A,y),ot=y.source;e.bindTexture(j,A.__webglTexture,n.TEXTURE0+k);let ht=i.get(ot);if(ot.version!==ht.__version||tt===!0){if(e.activeTexture(n.TEXTURE0+k),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let et=te.getPrimaries(te.workingColorSpace),Ut=y.colorSpace===mi?null:te.getPrimaries(y.colorSpace),wt=y.colorSpace===mi||et===Ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,wt)}e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=_(y.image,!1,s.maxTextureSize);Q=Et(y,Q);let ut=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),C=w(y.internalFormat,ut,yt,y.normalized,y.colorSpace,y.isVideoTexture);Jt(j,y);let $,it=y.mipmaps,lt=y.isVideoTexture!==!0,pt=ht.__version===void 0||tt===!0,nt=ot.dataReady,bt=M(y,Q);if(y.isDepthTexture)C=v(y.format===Kn,y.type),pt&&(lt?e.texStorage2D(n.TEXTURE_2D,1,C,Q.width,Q.height):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,ut,yt,null));else if(y.isDataTexture)if(it.length>0){lt&&pt&&e.texStorage2D(n.TEXTURE_2D,bt,C,it[0].width,it[0].height);for(let et=0,Ut=it.length;et<Ut;et++)$=it[et],lt?nt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,$.width,$.height,ut,yt,$.data):e.texImage2D(n.TEXTURE_2D,et,C,$.width,$.height,0,ut,yt,$.data);y.generateMipmaps=!1}else lt?(pt&&e.texStorage2D(n.TEXTURE_2D,bt,C,Q.width,Q.height),nt&&fe(y,Q,ut,yt)):e.texImage2D(n.TEXTURE_2D,0,C,Q.width,Q.height,0,ut,yt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){lt&&pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,C,it[0].width,it[0].height,Q.depth);for(let et=0,Ut=it.length;et<Ut;et++)if($=it[et],y.format!==je)if(ut!==null)if(lt){if(nt)if(y.layerUpdates.size>0){let wt=Zc($.width,$.height,y.format,y.type);for(let dt of y.layerUpdates){let Yt=$.data.subarray(dt*wt/$.data.BYTES_PER_ELEMENT,(dt+1)*wt/$.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,dt,$.width,$.height,1,ut,Yt)}}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,Q.depth,ut,$.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,et,C,$.width,$.height,Q.depth,0,$.data,0,0);else Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?nt&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,et,0,0,0,$.width,$.height,Q.depth,ut,yt,$.data):e.texImage3D(n.TEXTURE_2D_ARRAY,et,C,$.width,$.height,Q.depth,0,ut,yt,$.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{lt&&pt&&e.texStorage2D(n.TEXTURE_2D,bt,C,it[0].width,it[0].height);for(let et=0,Ut=it.length;et<Ut;et++)$=it[et],y.format!==je?ut!==null?lt?nt&&e.compressedTexSubImage2D(n.TEXTURE_2D,et,0,0,$.width,$.height,ut,$.data):e.compressedTexImage2D(n.TEXTURE_2D,et,C,$.width,$.height,0,$.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?nt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,$.width,$.height,ut,yt,$.data):e.texImage2D(n.TEXTURE_2D,et,C,$.width,$.height,0,ut,yt,$.data)}else if(y.isDataArrayTexture)if(lt){if(pt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,bt,C,Q.width,Q.height,Q.depth),nt)if(y.layerUpdates.size>0){let et=Zc(Q.width,Q.height,y.format,y.type);for(let Ut of y.layerUpdates){let wt=Q.data.subarray(Ut*et/Q.data.BYTES_PER_ELEMENT,(Ut+1)*et/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Ut,Q.width,Q.height,1,ut,yt,wt)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ut,yt,Q.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,ut,yt,Q.data);else if(y.isData3DTexture)lt?(pt&&e.texStorage3D(n.TEXTURE_3D,bt,C,Q.width,Q.height,Q.depth),nt&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ut,yt,Q.data)):e.texImage3D(n.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,ut,yt,Q.data);else if(y.isFramebufferTexture){if(pt)if(lt)e.texStorage2D(n.TEXTURE_2D,bt,C,Q.width,Q.height);else{let et=Q.width,Ut=Q.height;for(let wt=0;wt<bt;wt++)e.texImage2D(n.TEXTURE_2D,wt,C,et,Ut,0,ut,yt,null),et>>=1,Ut>>=1}}else if(y.isHTMLTexture){if(typeof n.texElementSubImage2D=="function"){let et=n.canvas;if(et.getAttribute("content")!=="drawable"&&et.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==et){et.appendChild(Q),d.add(y),et.onpaint=Yt=>{let Ee=Yt.changedElements;for(let Cn of d)Ee.includes(Cn.image)&&(Cn.needsUpdate=!0)},et.requestPaint();return}let Ut;try{Ut=et.getElementImageDefaultSize(Q)}catch(Yt){if(Yt.name!=="InvalidStateError")throw Yt;et.requestPaint();return}let wt=Math.ceil(Ut.width),dt=Math.ceil(Ut.height);if(wt===0||dt===0)return;(pt||A.__width!==wt||A.__height!==dt)&&(e.texImage2D(n.TEXTURE_2D,0,n.RGBA8,wt,dt,0,n.RGBA,n.UNSIGNED_BYTE,null),A.__width=wt,A.__height=dt),n.texElementSubImage2D(n.TEXTURE_2D,0,0,0,Q,{width:wt,height:dt}),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(it.length>0){if(lt&&pt){let et=Ot(it[0]);e.texStorage2D(n.TEXTURE_2D,bt,C,et.width,et.height)}for(let et=0,Ut=it.length;et<Ut;et++)$=it[et],lt?nt&&e.texSubImage2D(n.TEXTURE_2D,et,0,0,ut,yt,$):e.texImage2D(n.TEXTURE_2D,et,C,ut,yt,$);y.generateMipmaps=!1}else if(lt){if(pt){let et=Ot(Q);e.texStorage2D(n.TEXTURE_2D,bt,C,et.width,et.height)}nt&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut,yt,Q)}else e.texImage2D(n.TEXTURE_2D,0,C,ut,yt,Q);b(y)&&y.mipmapsAutoUpdate===!0&&T(j),ht.__version=ot.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function He(A,y,k){if(y.image.length!==6)return;let j=Wt(A,y),tt=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+k);let ot=i.get(tt);if(tt.version!==ot.__version||j===!0){e.activeTexture(n.TEXTURE0+k);let ht=te.getPrimaries(te.workingColorSpace),J=y.colorSpace===mi?null:te.getPrimaries(y.colorSpace),Q=y.colorSpace===mi||ht===J?n.NONE:n.BROWSER_DEFAULT_WEBGL;e.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ut=y.isCompressedTexture||y.image[0].isCompressedTexture,yt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let dt=0;dt<6;dt++)!ut&&!yt?C[dt]=_(y.image[dt],!0,s.maxCubemapSize):C[dt]=yt?y.image[dt].image:y.image[dt],C[dt]=Et(y,C[dt]);let $=C[0],it=r.convert(y.format,y.colorSpace),lt=r.convert(y.type),pt=w(y.internalFormat,it,lt,y.normalized,y.colorSpace),nt=y.isVideoTexture!==!0,bt=ot.__version===void 0||j===!0,et=tt.dataReady,Ut=M(y,$);Jt(n.TEXTURE_CUBE_MAP,y);let wt;if(y.isDepthTexture){if(pt=v(y.format===Kn,y.type),bt)if(nt)e.texStorage2D(n.TEXTURE_CUBE_MAP,1,pt,$.width,$.height);else for(let dt=0;dt<6;dt++)e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,pt,$.width,$.height,0,it,lt,null)}else if(ut){nt&&bt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,pt,$.width,$.height);for(let dt=0;dt<6;dt++){wt=C[dt].mipmaps;for(let Yt=0;Yt<wt.length;Yt++){let Ee=wt[Yt];y.format!==je?it!==null?nt?et&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt,0,0,Ee.width,Ee.height,it,Ee.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt,pt,Ee.width,Ee.height,0,Ee.data):Ht("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):nt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt,0,0,Ee.width,Ee.height,it,lt,Ee.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt,pt,Ee.width,Ee.height,0,it,lt,Ee.data)}}}else{if(wt=y.mipmaps,nt&&bt){wt.length>0&&Ut++;let dt=Ot(C[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,Ut,pt,dt.width,dt.height)}for(let dt=0;dt<6;dt++)if(yt){nt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,C[dt].width,C[dt].height,it,lt,C[dt].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,pt,C[dt].width,C[dt].height,0,it,lt,C[dt].data);for(let Yt=0;Yt<wt.length;Yt++){let Cn=wt[Yt].image[dt].image;nt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt+1,0,0,Cn.width,Cn.height,it,lt,Cn.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt+1,pt,Cn.width,Cn.height,0,it,lt,Cn.data)}}else{nt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,0,0,it,lt,C[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0,pt,it,lt,C[dt]);for(let Yt=0;Yt<wt.length;Yt++){let Ee=wt[Yt];nt?et&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt+1,0,0,it,lt,Ee.image[dt]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,Yt+1,pt,it,lt,Ee.image[dt])}}}b(y)&&y.mipmapsAutoUpdate===!0&&T(n.TEXTURE_CUBE_MAP),ot.__version=tt.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function he(A,y,k,j,tt,ot){let ht=r.convert(k.format,k.colorSpace),J=r.convert(k.type),Q=w(k.internalFormat,ht,J,k.normalized,k.colorSpace),ut=i.get(y),yt=i.get(k);if(yt.__renderTarget=y,!ut.__hasExternalTextures){let C=Math.max(1,y.width>>ot),$=Math.max(1,y.height>>ot);tt===n.TEXTURE_3D||tt===n.TEXTURE_2D_ARRAY?e.texImage3D(tt,ot,Q,C,$,y.depth,0,ht,J,null):e.texImage2D(tt,ot,Q,C,$,0,ht,J,null)}e.bindFramebuffer(n.FRAMEBUFFER,A),rt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,tt,yt.__webglTexture,0,at(y)):(tt===n.TEXTURE_2D||tt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&tt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,tt,yt.__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function sn(A,y,k){if(n.bindRenderbuffer(n.RENDERBUFFER,A),y.depthBuffer){let j=y.depthTexture,tt=j&&j.isDepthTexture?j.type:null,ot=v(y.stencilBuffer,tt),ht=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;rt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(y),ot,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(y),ot,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ot,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ht,n.RENDERBUFFER,A)}else{let j=y.textures;for(let tt=0;tt<j.length;tt++){let ot=j[tt],ht=r.convert(ot.format,ot.colorSpace),J=r.convert(ot.type),Q=w(ot.internalFormat,ht,J,ot.normalized,ot.colorSpace);rt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at(y),Q,y.width,y.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,at(y),Q,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,Q,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ye(A,y,k){let j=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(n.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let tt=i.get(y.depthTexture);tt.__renderTarget=y;let ot=j?y.depthTexture.image[0]:y.depthTexture.image;(!tt.__webglTexture||ot.width!==y.width||ot.height!==y.height)&&(ot.width=y.width,ot.height=y.height,y.depthTexture.needsUpdate=!0),j?ft(y.depthTexture,0):z(y.depthTexture,0);let ht=tt.__webglTexture,J=at(y),Q=j?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,ut=y.depthTexture.format===Kn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(y.depthTexture.format===Wn)rt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Q,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ut,Q,ht,0);else if(y.depthTexture.format===Kn)rt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ut,Q,ht,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,ut,Q,ht,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function De(A){let y=i.get(A),k=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let j=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){let tt=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",tt)};j.addEventListener("dispose",tt),y.__depthDisposeCallback=tt}y.__boundDepthTexture=j}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(k)for(let j=0;j<6;j++)ye(y.__webglFramebuffer[j],A,j);else A.texture.mipmaps.length>0?ye(y.__webglFramebuffer[0],A,0):ye(y.__webglFramebuffer,A,0);else if(k){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=n.createRenderbuffer(),sn(y.__webglDepthbuffer[j],A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),sn(y.__webglDepthbuffer,A,!1);else{let tt=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ot=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ot),n.framebufferRenderbuffer(n.FRAMEBUFFER,tt,n.RENDERBUFFER,ot)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Ye(A,y,k){let j=i.get(A);y!==void 0&&he(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&De(A)}function rn(A){let y=A.texture,k=i.get(A),j=i.get(y);A.addEventListener("dispose",N),I(A);let tt=A.textures,ot=A.isWebGLCubeRenderTarget===!0,ht=tt.length>1;if(ht||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=y.version,a.memory.textures++),ot){k.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){k.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)k.__webglFramebuffer[J][Q]=n.createFramebuffer()}else k.__webglFramebuffer[J]=n.createFramebuffer()}else{if(y.mipmaps.length>0){k.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)k.__webglFramebuffer[J]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(ht)for(let J=0,Q=tt.length;J<Q;J++){let ut=i.get(tt[J]);ut.__webglTexture===void 0&&(ut.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let J=0;J<tt.length;J++){let Q=tt[J];k.__webglColorRenderbuffer[J]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[J]);let ut=r.convert(Q.format,Q.colorSpace),yt=r.convert(Q.type),C=w(Q.internalFormat,ut,yt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),$=at(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,$,C,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+J,n.RENDERBUFFER,k.__webglColorRenderbuffer[J])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),sn(k.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),Jt(n.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(k.__webglFramebuffer[J][Q],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else he(k.__webglFramebuffer[J],A,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(y)?T(n.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ht){for(let J=0,Q=tt.length;J<Q;J++){let ut=tt[J],yt=i.get(ut),C=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(C,yt.__webglTexture),Jt(C,ut),he(k.__webglFramebuffer,A,ut,n.COLOR_ATTACHMENT0+J,C,0),b(ut)&&T(C)}e.unbindTexture()}else{let J=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(J,j.__webglTexture),Jt(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(k.__webglFramebuffer[Q],A,y,n.COLOR_ATTACHMENT0,J,Q);else he(k.__webglFramebuffer,A,y,n.COLOR_ATTACHMENT0,J,0);b(y)?T(J):y.mipmaps.length>0&&n.texParameteri(J,n.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&De(A)}function F(A){let y=A.textures;for(let k=0,j=y.length;k<j;k++){let tt=y[k];if(b(tt)&&tt.mipmapsAutoUpdate===!0){let ot=E(A),ht=i.get(tt).__webglTexture;e.bindTexture(ot,ht),T(ot),e.unbindTexture()}}}let St=[];function st(A){if(A.samples>0){if(rt(A)===!1){let y=A.textures,k=A.width,j=A.height,tt=n.COLOR_BUFFER_BIT,ot=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=i.get(A),J=y.length>1;if(J)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,ht.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer[0]):e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(tt|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(tt|=n.STENCIL_BUFFER_BIT)),J){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ut]);let yt=i.get(y[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,yt,0)}n.blitFramebuffer(0,0,k,j,0,0,k,j,tt,n.NEAREST),l===!0&&(St.length=0,St.push(n.COLOR_ATTACHMENT0+ut),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&St.push(ot),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,St))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),J)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,ht.__webglColorRenderbuffer[ut]);let yt=i.get(y[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,ht.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,ht.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function at(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let y=i.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function ne(A){let y=a.render.frame;f.get(A)!==y&&(f.set(A,y),A.update())}function Et(A,y){let k=A.colorSpace,j=A.format,tt=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||k!==pr&&k!==mi&&(te.getTransfer(k)===le?(j!==je||tt!==Qe)&&Ht("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):zt("WebGLTextures: Unsupported texture color space:",k)),y}function Ot(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=Dt,this.resetTextureUnits=K,this.getTextureUnits=ct,this.setTextureUnits=vt,this.setTexture2D=z,this.setTexture2DArray=xt,this.setTexture3D=At,this.setTextureCube=ft,this.rebindTextures=Ye,this.setupRenderTarget=rn,this.updateRenderTargetMipmap=F,this.updateMultisampleRenderTarget=st,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=O}function t_(n,t){function e(i,s=mi){let r,a=te.getTransfer(s);if(i===Qe)return n.UNSIGNED_BYTE;if(i===Mo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===So)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Uc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Fc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dc)return n.BYTE;if(i===Nc)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===yo)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===bn)return n.FLOAT;if(i===ln)return n.HALF_FLOAT;if(i===Oc)return n.ALPHA;if(i===Bc)return n.RGB;if(i===je)return n.RGBA;if(i===Wn)return n.DEPTH_COMPONENT;if(i===Kn)return n.DEPTH_STENCIL;if(i===zc)return n.RED;if(i===bo)return n.RED_INTEGER;if(i===Ui)return n.RG;if(i===wo)return n.RG_INTEGER;if(i===To)return n.RGBA_INTEGER;if(i===Br||i===zr||i===kr||i===Hr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Br)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Br)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===zr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===kr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Eo||i===Ao||i===Ro||i===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Eo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Io||i===Po||i===Lo||i===Do||i===No||i===Vr||i===Uo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Io||i===Po)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===Do)return r.COMPRESSED_R11_EAC;if(i===No)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Vr)return r.COMPRESSED_RG11_EAC;if(i===Uo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Fo||i===Oo||i===Bo||i===zo||i===ko||i===Ho||i===Vo||i===Go||i===Wo||i===Xo||i===qo||i===Yo||i===$o||i===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===qo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Yo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===$o)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Jo||i===Ko||i===Qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Jo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===jo||i===tl||i===Gr||i===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===jo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===tl)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Gr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===es?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var e_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,n_=`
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

}`,rh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let i=new Ar(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new $n({vertexShader:e_,fragmentShader:n_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ii(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ah=class extends Xn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,f=null,d=null,c=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new rh,m={},_=e.getContextAttributes(),b=null,T=null,E=[],w=[],v=new $t,M=null,I=null,R=new Oe;R.viewport=new ue;let L=new Oe;L.viewport=new ue;let N=[R,L],P=new vo,U=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let z=E[Y];return z===void 0&&(z=new Ps,E[Y]=z),z.getTargetRaySpace()},this.getControllerGrip=function(Y){let z=E[Y];return z===void 0&&(z=new Ps,E[Y]=z),z.getGripSpace()},this.getHand=function(Y){let z=E[Y];return z===void 0&&(z=new Ps,E[Y]=z),z.getHandSpace()};function W(Y){let z=w.indexOf(Y.inputSource);if(z===-1)return;let xt=E[z];xt!==void 0&&(xt.update(Y.inputSource,Y.frame,h||a),xt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<E.length;Y++){let z=w[Y];z!==null&&(w[Y]=null,E[Y].disconnect(z))}U=null,O=null,g.reset();for(let Y in m)delete m[Y];if(t.setRenderTarget(b),u=null,c=null,d=null,s=null,T=null,Dt.stop(),i.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),I!==null){let Y=I.camera;Y.fov=I.fov,Y.zoom=I.zoom,Y.updateProjectionMatrix(),I=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ht("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(Y){h=Y},this.getBaseLayer=function(){return c!==null?c:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(Y){if(s=Y,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let xt=null,At=null,ft=null;_.depth&&(ft=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,xt=_.stencil?Kn:Wn,At=_.stencil?es:On);let Bt={colorFormat:e.RGBA8,depthFormat:ft,scaleFactor:r};d=this.getBinding(),c=d.createProjectionLayer(Bt),s.updateRenderState({layers:[c]}),t.setPixelRatio(1),t.setSize(c.textureWidth,c.textureHeight,!1),T=new Be(c.textureWidth,c.textureHeight,{format:je,type:Qe,depthTexture:new fi(c.textureWidth,c.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,xt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:c.ignoreDepthValues===!1,resolveStencilBuffer:c.ignoreDepthValues===!1,storeMultisampledDepthBuffer:c.ignoreDepthValues===!1,storeMultisampledStencilBuffer:c.ignoreDepthValues===!1})}else{let xt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,xt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Be(u.framebufferWidth,u.framebufferHeight,{format:je,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Dt.setContext(s),Dt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z(Y){for(let z=0;z<Y.removed.length;z++){let xt=Y.removed[z],At=w.indexOf(xt);At>=0&&(w[At]=null,E[At].disconnect(xt))}for(let z=0;z<Y.added.length;z++){let xt=Y.added[z],At=w.indexOf(xt);if(At===-1){for(let Bt=0;Bt<E.length;Bt++)if(Bt>=w.length){w.push(xt),At=Bt;break}else if(w[Bt]===null){w[Bt]=xt,At=Bt;break}if(At===-1)break}let ft=E[At];ft&&ft.connect(xt)}}function H(Y,z){z===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(z.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(s===null)return;let z=Y.near,xt=Y.far;g.texture!==null&&(g.depthNear>0&&(z=g.depthNear),g.depthFar>0&&(xt=g.depthFar)),P.near=L.near=R.near=z,P.far=L.far=R.far=xt,(U!==P.near||O!==P.far)&&(s.updateRenderState({depthNear:P.near,depthFar:P.far}),U=P.near,O=P.far),P.layers.mask=Y.layers.mask|6,R.layers.mask=P.layers.mask&-5,L.layers.mask=P.layers.mask&-3;let At=Y.parent,ft=P.cameras;H(P,At);for(let Bt=0;Bt<ft.length;Bt++)H(ft[Bt],At);P.projectionMatrix.copy(R.projectionMatrix),P.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&Y.isPerspectiveCamera&&(I={camera:Y,fov:Y.fov,zoom:Y.zoom}),K(Y,P,At)};function K(Y,z,xt){xt===null?Y.matrix.copy(z.matrixWorld):(Y.matrix.copy(xt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(z.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(z.projectionMatrix),Y.projectionMatrixInverse.copy(z.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Za*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(c===null&&u===null))return l},this.setFoveation=function(Y){l=Y,c!==null&&(c.fixedFoveation=Y),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(P)},this.getCameraTexture=function(Y){return m[Y]};let ct=null;function vt(Y,z){if(f=z.getViewerPose(h||a),p=z,f!==null){let xt=f.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let At=!1;xt.length!==P.cameras.length&&(P.cameras.length=0,At=!0);for(let Rt=0;Rt<xt.length;Rt++){let Jt=xt[Rt],Wt=null;if(u!==null)Wt=u.getViewport(Jt);else{let fe=d.getViewSubImage(c,Jt);Wt=fe.viewport,Rt===0&&(t.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(T))}let qt=N[Rt];qt===void 0&&(qt=new Oe,qt.layers.enable(Rt),qt.viewport=new ue,N[Rt]=qt),qt.matrix.fromArray(Jt.transform.matrix),qt.matrix.decompose(qt.position,qt.quaternion,qt.scale),qt.projectionMatrix.fromArray(Jt.projectionMatrix),qt.projectionMatrixInverse.copy(qt.projectionMatrix).invert(),qt.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Rt===0&&(P.matrix.copy(qt.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),At===!0&&P.cameras.push(qt)}let ft=s.enabledFeatures;if(ft&&ft.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=i.getBinding();let Rt=d.getDepthInformation(xt[0]);Rt&&Rt.isValid&&Rt.texture&&g.init(Rt,s.renderState)}if(ft&&ft.includes("camera-access")&&x){t.state.unbindTexture(),d=i.getBinding();for(let Rt=0;Rt<xt.length;Rt++){let Jt=xt[Rt].camera;if(Jt){let Wt=m[Jt];Wt||(Wt=new Ar,m[Jt]=Wt);let qt=d.getCameraImage(Jt);Wt.sourceTexture=qt}}}}for(let xt=0;xt<E.length;xt++){let At=w[xt],ft=E[xt];At!==null&&ft!==void 0&&ft.update(At,z,h||a)}ct&&ct(Y,z),z.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:z}),p=null}let Dt=new Zf;Dt.setAnimationLoop(vt),this.setAnimationLoop=function(Y){ct=Y},this.dispose=function(){}}},i_=new ie,rd=new Vt;rd.set(-1,0,0,0,1,0,0,0,1);function s_(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,qc(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),c(g,m),m.isMeshPhysicalMaterial&&u(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,T=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(i_.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(rd),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function c(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function r_(n,t,e,i){let s={},r={};function a(_,b){let T=b.program;i.uniformBlockBinding(_,T,s[_.id])}function o(_,b){let T=s[_.id];T===void 0&&(p(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",g));let E=b.program;i.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(h(_),r[_.id]=w)}function l(_){let b=n.createBuffer(),T=_.__size,E=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,T,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function h(_){let b=s[_.id],T=_.uniforms,E=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let w=0,v=T.length;w<v;w++){let M=T[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)f(M[I],w,I,E);else f(M,w,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(_,b,T,E){if(c(_,b,T,E)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let I=0;I<v.length;I++){let R=v[I],L=x(R,!0);d(R,_.__data,M),M+=L.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,w,_.__data)}}function d(_,b,T){typeof _=="number"||typeof _=="boolean"?b[T]=_:_.isMatrix3?(b[T]=_.elements[0],b[T+1]=_.elements[1],b[T+2]=_.elements[2],b[T+3]=0,b[T+4]=_.elements[3],b[T+5]=_.elements[4],b[T+6]=_.elements[5],b[T+7]=0,b[T+8]=_.elements[6],b[T+9]=_.elements[7],b[T+10]=_.elements[8],b[T+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-T),T):_.toArray(b,T)}function c(_,b,T,E){let w=_.value,v=b+"_"+T;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let M=E[v],I=!1;for(let R=0;R<w.length;R++)u(w[R],M,R)===!0&&(I=!0);return I}return u(w,E,v)}function u(_,b,T){if(b[T]===void 0)return typeof _=="number"||typeof _=="boolean"?b[T]=_:ArrayBuffer.isView(_)?b[T]=_.slice():b[T]=_.clone(),!0;{let E=b[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,T=0,E=16;for(let v=0,M=b.length;v<M;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,L=I.length;R<L;R++){let N=I[R],P=Array.isArray(N.value)?N.value:[N.value],U=Array.isArray(b[v])||Array.isArray(N.value),O=T;for(let B=0,Z=P.length;B<Z;B++){let H=P[B],K=x(H,U),ct=T%E,vt=ct%K.boundary,Dt=ct+vt;T+=vt,Dt!==0&&E-Dt<K.storage&&(T+=E-Dt),B===0&&(O=T),T+=K.storage}let W=N.type==="int"?Int32Array:N.type==="uint"?Uint32Array:Float32Array;N.__data=new W((T-O)/Float32Array.BYTES_PER_ELEMENT),N.__offset=O}}let w=T%E;return w>0&&(T+=E-w),_.__size=T,_.__cache={},this}function x(_,b){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?Ht("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):Ht("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(_){let b=_.target;b.removeEventListener("dispose",g),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)n.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var a_=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Qn=null;function o_(){return Qn===null&&(Qn=new eo(a_,16,16,Ui,ln),Qn.name="DFG_LUT",Qn.minFilter=Re,Qn.magFilter=Re,Qn.wrapS=Vn,Qn.wrapT=Vn,Qn.generateMipmaps=!1,Qn.needsUpdate=!0),Qn}var zs=class{constructor(t={}){let{canvas:e=xf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:c=!1,outputBufferType:u=Qe}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let x=u,g=new Set([To,wo,bo]),m=new Set([Qe,On,Os,es,Mo,So]),_=new Uint32Array(4),b=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,v=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Jn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,L=!1,N=null,P=null,U=null,O=null;this._outputColorSpace=Fe;let W=0,B=0,Z=null,H=-1,K=null,ct=new ue,vt=new ue,Dt=null,Y=new Nt(0),z=0,xt=e.width,At=e.height,ft=1,Bt=null,ce=null,Rt=new ue(0,0,xt,At),Jt=new ue(0,0,xt,At),Wt=!1,qt=new Ki,fe=new no,_e=!1,He=!1,he=new ie,sn=new G,ye=new ue,De={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Ye=!1;function rn(){return Z===null?ft:1}let F=i;function St(S,D){return e.getContext(S,D)}let st,at,rt,ne,Et,Ot,A,y,k,j,tt,ot,ht,J,Q,ut,yt,C,$,it,lt,pt,nt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Ut,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),F===null){let D="webgl2";if(F=St(D,S),F===null)throw St(D)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}bt()}catch(S){throw e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),zt("WebGLRenderer: "+S.message),S}function bt(){st=new xv(F),st.init(),lt=new t_(F,st),at=new ov(F,st,t,lt),rt=new Qx(F,st),at.reversedDepthBuffer&&c&&rt.buffers.depth.setReversed(!0),P=F.createFramebuffer(),U=F.createFramebuffer(),O=F.createFramebuffer(),ne=new Mv(F),Et=new Bx,Ot=new jx(F,st,rt,Et,at,lt,ne),A=new vv(R),y=new ym(F),pt=new rv(F,y),k=new _v(F,y,ne,pt),j=new bv(F,k,y,pt,ne),C=new Sv(F,at,Ot),Q=new lv(Et),tt=new Ox(R,A,st,at,pt,Q),ot=new s_(R,Et),ht=new kx,J=new qx(st),yt=new sv(R,A,rt,j,p,l),ut=new Kx(R,j,at),nt=new r_(F,ne,at,rt),$=new av(F,st,ne),it=new yv(F,st,ne),ne.programs=tt.programs,R.capabilities=at,R.extensions=st,R.properties=Et,R.renderLists=ht,R.shadowMap=ut,R.state=rt,R.info=ne}x!==Qe&&(I=new Tv(x,e.width,e.height,o,s,r));let et=new ah(R,F);this.xr=et,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let S=st.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=st.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return ft},this.setPixelRatio=function(S){S===void 0||S===ft||(ft=S,this.setSize(xt,At,!1))},this.getSize=function(S){return S.set(xt,At)},this.setSize=function(S,D,q=!0){if(et.isPresenting){Ht("WebGLRenderer: Can't change size while VR device is presenting.");return}xt=S,At=D,e.width=Math.floor(S*ft),e.height=Math.floor(D*ft),q===!0&&(e.style.width=S+"px",e.style.height=D+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.getDrawingBufferSize=function(S){return S.set(xt*ft,At*ft).floor()},this.setDrawingBufferSize=function(S,D,q){xt=S,At=D,ft=q,e.width=Math.floor(S*q),e.height=Math.floor(D*q),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,D)},this.setEffects=function(S){if(x===Qe){zt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let D=0;D<S.length;D++)if(S[D].isOutputPass===!0){Ht("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(ct)},this.getViewport=function(S){return S.copy(Rt)},this.setViewport=function(S,D,q,V){S.isVector4?Rt.set(S.x,S.y,S.z,S.w):Rt.set(S,D,q,V),rt.viewport(ct.copy(Rt).multiplyScalar(rn()).round())},this.getScissor=function(S){return S.copy(Jt)},this.setScissor=function(S,D,q,V){S.isVector4?Jt.set(S.x,S.y,S.z,S.w):Jt.set(S,D,q,V),rt.scissor(vt.copy(Jt).multiplyScalar(rn()).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(S){rt.setScissorTest(Wt=S)},this.setOpaqueSort=function(S){Bt=S},this.setTransparentSort=function(S){ce=S},this.getClearColor=function(S){return S.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(S=!0,D=!0,q=!0){let V=0;if(S){let X=!1;if(Z!==null){let mt=Z.texture.format;X=g.has(mt)}if(X){let mt=Z.texture.type,Ct=m.has(mt),gt=yt.getClearColor(),Mt=yt.getClearAlpha(),Ft=gt.r,kt=gt.g,jt=gt.b;Ct?(_[0]=Ft,_[1]=kt,_[2]=jt,_[3]=Mt,F.clearBufferuiv(F.COLOR,0,_)):(b[0]=Ft,b[1]=kt,b[2]=jt,b[3]=Mt,F.clearBufferiv(F.COLOR,0,b))}else V|=F.COLOR_BUFFER_BIT}D&&(V|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),q&&(V|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&F.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),N=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Ut,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),I!==null&&I.dispose(),yt.dispose(),ht.dispose(),J.dispose(),Ot.dispose(),Et.dispose(),A.dispose(),j.dispose(),k.dispose(),pt.dispose(),nt.dispose(),tt.dispose(),et.dispose(),et.removeEventListener("sessionstart",nu),et.removeEventListener("sessionend",iu),Vi.stop()};function Ut(S){S.preventDefault(),vr("WebGLRenderer: Context Lost."),L=!0}function wt(){vr("WebGLRenderer: Context Restored."),L=!1;let S=ne.autoReset,D=ut.enabled,q=ut.autoUpdate,V=ut.needsUpdate,X=ut.type;bt(),ne.autoReset=S,ut.enabled=D,ut.autoUpdate=q,ut.needsUpdate=V,ut.type=X}function dt(S){zt("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Yt(S){let D=S.target;D.removeEventListener("dispose",Yt),Ee(D)}function Ee(S){Cn(S),Et.remove(S)}function Cn(S){let D=Et.get(S).programs;D!==void 0&&(D.forEach(function(q){tt.releaseProgram(q)}),(S.isShaderMaterial||S.isNodeMaterial)&&tt.releaseShaderCache(S))}this.renderBufferDirect=function(S,D,q,V,X,mt){D===null&&(D=De);let Ct=X.isMesh&&X.matrixWorld.determinantAffine()<0,gt=Pp(S,D,q,V,X);rt.setMaterial(V,Ct);let Mt=q.index,Ft=1;if(V.wireframe===!0){if(Mt=k.getWireframeAttribute(q),Mt===void 0)return;Ft=2}let kt=q.drawRange,jt=q.attributes.position,Lt=kt.start*Ft,Kt=(kt.start+kt.count)*Ft;mt!==null&&(Lt=Math.max(Lt,mt.start*Ft),Kt=Math.min(Kt,(mt.start+mt.count)*Ft)),Mt!==null?(Lt=Math.max(Lt,0),Kt=Math.min(Kt,Mt.count)):jt!=null&&(Lt=Math.max(Lt,0),Kt=Math.min(Kt,jt.count));let Me=Kt-Lt;if(Me<0||Me===1/0)return;pt.setup(X,V,gt,q,Mt);let pe,de=$;if(Mt!==null&&(pe=y.get(Mt),de=it,de.setIndex(pe)),X.isMesh)V.wireframe===!0?(rt.setLineWidth(V.wireframeLinewidth*rn()),de.setMode(F.LINES)):de.setMode(F.TRIANGLES);else if(X.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),rt.setLineWidth(Ve*rn()),X.isLineSegments?de.setMode(F.LINES):X.isLineLoop?de.setMode(F.LINE_LOOP):de.setMode(F.LINE_STRIP)}else X.isPoints?de.setMode(F.POINTS):X.isSprite&&de.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(st.get("WEBGL_multi_draw"))de.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,It=X._multiDrawCounts,$e=X._multiDrawCount,re=Mt?y.get(Mt).bytesPerElement:1,Gi=Et.get(V).currentProgram.getUniforms();for(let Ge=0;Ge<$e;Ge++)Gi.setValue(F,"_gl_DrawID",Ge),de.render(Ve[Ge]/re,It[Ge])}else if(X.isInstancedMesh)de.renderInstances(Lt,Me,X.count);else if(q.isInstancedBufferGeometry){let Ve=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,It=Math.min(q.instanceCount,Ve);de.renderInstances(Lt,Me,It)}else de.render(Lt,Me)};function eu(S,D,q,V){N!==null&&S.isNodeMaterial&&N.setObject(V,S),_e===!0&&Q.setState(S,q,!1),S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=ze,S.needsUpdate=!0,lr(S,D,V),S.side=Zn,S.needsUpdate=!0,lr(S,D,V),S.side=on):lr(S,D,V)}this.compile=function(S,D,q=null){q===null&&(q=S),N!==null&&N.renderStart(S,D,q),w=J.get(q),w.init(D),M.push(w),q.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),S!==q&&S.traverseVisible(function(X){X.isLight&&X.layers.test(D.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),N!==null&&N.updateLights(w.state.lightsArray),He=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,He),_e===!0&&Q.setGlobalState(this.clippingPlanes,D),N!==null&&ut.render(w.state.shadowsArray,q,D);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let mt=X.material;if(mt)if(Array.isArray(mt))for(let Ct=0;Ct<mt.length;Ct++){let gt=mt[Ct];eu(gt,q,D,X),V.add(gt)}else eu(mt,q,D,X),V.add(mt)}),w=M.pop(),N!==null&&N.renderEnd(),V},this.compileAsync=function(S,D,q=null){let V=this.compile(S,D,q);return new Promise(X=>{function mt(){if(V.forEach(function(Ct){let Mt=Et.get(Ct).currentProgram;(Mt===void 0||Mt.isReady())&&V.delete(Ct)}),V.size===0){X(S);return}setTimeout(mt,10)}st.get("KHR_parallel_shader_compile")!==null?mt():setTimeout(mt,10)})};let kl=null;function Cp(S){kl&&kl(S)}function nu(){Vi.stop()}function iu(){Vi.start()}let Vi=new Zf;Vi.setAnimationLoop(Cp),typeof self<"u"&&Vi.setContext(self),this.setAnimationLoop=function(S){kl=S,et.setAnimationLoop(S),S===null?Vi.stop():Vi.start()},et.addEventListener("sessionstart",nu),et.addEventListener("sessionend",iu),this.render=function(S,D){if(D!==void 0&&D.isCamera!==!0){zt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;N!==null&&N.renderStart(S,D);let q=et.enabled===!0&&et.isPresenting===!0,V=I!==null&&(Z===null||q)&&I.begin(R,Z);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),D.parent===null&&D.matrixWorldAutoUpdate===!0&&D.updateMatrixWorld(),et.enabled===!0&&et.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(et.cameraAutoUpdate===!0&&et.updateCamera(D),D=et.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,D,Z),w=J.get(S,M.length),w.init(D),w.state.textureUnits=Ot.getTextureUnits(),M.push(w),he.multiplyMatrices(D.projectionMatrix,D.matrixWorldInverse),D.isArrayCamera?fe.setFromArrayCamera(D):qt.setFromProjectionMatrix(he,Mn,D.reversedDepth),He=this.localClippingEnabled,_e=Q.init(this.clippingPlanes,He),E=ht.get(S,v.length),E.init(),v.push(E),this.info.render.frame++,et.enabled===!0&&et.isPresenting===!0){let Ct=R.xr.getDepthSensingMesh();Ct!==null&&Hl(Ct,D,-1/0,R.sortObjects)}Hl(S,D,0,R.sortObjects),E.finish(),N!==null&&N.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Bt,ce),Ye=et.enabled===!1||et.isPresenting===!1||et.hasDepthSensing()===!1,Ye&&yt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),_e===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(ut.render(X,S,D),_e===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Ct=E.opaque,gt=E.transmissive;if(w.setupLights(),D.isArrayCamera){let Mt=D.cameras;if(gt.length>0)for(let Ft=0,kt=Mt.length;Ft<kt;Ft++){let jt=Mt[Ft];ru(Ct,gt,S,jt)}Ye&&yt.render(S);for(let Ft=0,kt=Mt.length;Ft<kt;Ft++){let jt=Mt[Ft];su(E,S,jt,jt.viewport)}}else gt.length>0&&ru(Ct,gt,S,D),Ye&&yt.render(S),su(E,S,D)}Z!==null&&B===0&&(Ot.updateMultisampleRenderTarget(Z),Ot.updateRenderTargetMipmap(Z)),V&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,D),pt.resetDefaultState(),H=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],Ot.setTextureUnits(w.state.textureUnits),_e===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,N!==null&&N.renderEnd()};function Hl(S,D,q,V){if(S.visible===!1)return;if(S.layers.test(D.layers)){if(S.isGroup)q=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(D);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Ct=D.isArrayCamera?fe:qt;if(!S.frustumCulled||S.intersectsFrustum(Ct)){V&&ye.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let gt=j.update(S),Mt=S.material;Mt.visible&&E.push(S,gt,Mt,q,ye.z,null,D)}}else if(S.isMesh||S.isLine||S.isPoints){let Ct=D.isArrayCamera?fe:qt;if(!S.frustumCulled||S.intersectsFrustum(Ct)){let gt=j.update(S),Mt=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),ye.copy(S.boundingSphere.center)):(gt.boundingSphere===null&&gt.computeBoundingSphere(),ye.copy(gt.boundingSphere.center)),ye.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(Mt)){let Ft=gt.groups;for(let kt=0,jt=Ft.length;kt<jt;kt++){let Lt=Ft[kt],Kt=Mt[Lt.materialIndex];Kt&&Kt.visible&&E.push(S,gt,Kt,q,ye.z,Lt,D)}}else Mt.visible&&E.push(S,gt,Mt,q,ye.z,null,D)}}}let mt=S.children;for(let Ct=0,gt=mt.length;Ct<gt;Ct++)Hl(mt[Ct],D,q,V)}function su(S,D,q,V){let{opaque:X,transmissive:mt,transparent:Ct}=S;w.setupLightsView(q),_e===!0&&Q.setGlobalState(R.clippingPlanes,q),V&&rt.viewport(ct.copy(V)),X.length>0&&la(X,D,q),mt.length>0&&la(mt,D,q),Ct.length>0&&la(Ct,D,q),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function ru(S,D,q,V){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Lt=st.has("EXT_color_buffer_half_float")||st.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Be(1,1,{generateMipmaps:!0,type:Lt?ln:Qe,minFilter:pi,samples:Math.max(4,at.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:te.workingColorSpace})}let mt=w.state.transmissionRenderTarget[V.id],Ct=V.viewport||ct;mt.setSize(Ct.z*R.transmissionResolutionScale,Ct.w*R.transmissionResolutionScale);let gt=R.getRenderTarget(),Mt=R.getActiveCubeFace(),Ft=R.getActiveMipmapLevel();R.setRenderTarget(mt),R.getClearColor(Y),z=R.getClearAlpha(),z<1&&R.setClearColor(16777215,.5),R.clear(),Ye&&yt.render(q);let kt=R.toneMapping;R.toneMapping=Jn;let jt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),_e===!0&&Q.setGlobalState(R.clippingPlanes,V),la(S,q,V),Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt),st.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let Kt=0,Me=D.length;Kt<Me;Kt++){let pe=D[Kt],{object:de,geometry:Ve,material:It,group:$e}=pe;if(It.side===on&&de.layers.test(V.layers)){let re=It.side;It.side=ze,It.needsUpdate=!0,au(de,q,V,Ve,It,$e),It.side=re,It.needsUpdate=!0,Lt=!0}}Lt===!0&&(Ot.updateMultisampleRenderTarget(mt),Ot.updateRenderTargetMipmap(mt))}R.setRenderTarget(gt,Mt,Ft),R.setClearColor(Y,z),jt!==void 0&&(V.viewport=jt),R.toneMapping=kt}function la(S,D,q){let V=D.isScene===!0?D.overrideMaterial:null;for(let X=0,mt=S.length;X<mt;X++){let Ct=S[X],{object:gt,geometry:Mt,group:Ft}=Ct,kt=Ct.material;kt.allowOverride===!0&&V!==null&&(kt=V),gt.layers.test(q.layers)&&au(gt,D,q,Mt,kt,Ft)}}function au(S,D,q,V,X,mt){N!==null&&X.isNodeMaterial&&N.setObject(S,X),S.onBeforeRender(R,D,q,V,X,mt),S.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,D,q,V,S,mt),X.transparent===!0&&X.side===on&&X.forceSinglePass===!1?(X.side=ze,X.needsUpdate=!0,R.renderBufferDirect(q,D,V,X,S,mt),X.side=Zn,X.needsUpdate=!0,R.renderBufferDirect(q,D,V,X,S,mt),X.side=on):R.renderBufferDirect(q,D,V,X,S,mt),S.onAfterRender(R,D,q,V,X,mt)}function ou(S){let D=0;for(let q of S)q.texture!==null&&D++;return D}function lr(S,D,q){D.isScene!==!0&&(D=De);let V=Et.get(S),X=w.state.lights,mt=w.state.shadowsArray,Ct=X.state.version,gt=tt.getParameters(S,X.state,mt,D,q,w.state.lightProbeGridArray),Mt=tt.getProgramCacheKey(gt),Ft=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?D.environment:null,V.fog=D.fog;let kt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,kt),V.envMapRotation=V.environment!==null&&S.envMap===null?D.environmentRotation:S.envMapRotation,Ft===void 0&&(S.addEventListener("dispose",Yt),Ft=new Map,V.programs=Ft,V.programVariants=new Map);let jt=Ft.get(Mt);if(jt!==void 0){if(V.currentProgram===jt&&V.lightsStateVersion===Ct)return cu(S,gt),jt}else gt.uniforms=tt.getUniforms(S),N!==null&&S.isNodeMaterial&&N.build(S,q,gt),S.onBeforeCompile(gt,R),jt=tt.acquireProgram(gt,Mt),Ft.set(Mt,jt),V.uniforms=gt.uniforms;let Lt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Lt.clippingPlanes=Q.uniform),cu(S,gt),V.needsLights=Dp(S),V.lightsStateVersion=Ct,V.needsLights&&(Lt.ambientLightColor.value=X.state.ambient,Lt.sunLights.value=X.state.sun,Lt.sunLightShadows.value=X.state.sunShadow,Lt.directionalLights.value=X.state.directional,Lt.directionalLightShadows.value=X.state.directionalShadow,Lt.spotLights.value=X.state.spot,Lt.spotLightShadows.value=X.state.spotShadow,Lt.rectAreaLights.value=X.state.rectArea,Lt.ltc_1.value=X.state.rectAreaLTC1,Lt.ltc_2.value=X.state.rectAreaLTC2,Lt.pointLights.value=X.state.point,Lt.pointLightShadows.value=X.state.pointShadow,Lt.hemisphereLights.value=X.state.hemi,Lt.sunShadowMatrix.value=X.state.sunShadowMatrix,Lt.sunShadowCascade.value=X.state.sunShadowCascade,Lt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Lt.spotLightMatrix.value=X.state.spotLightMatrix,Lt.spotLightMap.value=X.state.spotLightMap,Lt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=ou(w.state.lightProbeGridArray),V.currentProgram=jt,V.uniformsList=null,jt}function Ip(S,D,q,V,X){let mt=Et.get(S),Ct=mt.currentProgram.id+","+V+","+X,gt=mt.programVariants.get(Ct);return gt===void 0?(gt=lr(S,D,q),mt.programVariants.set(Ct,gt)):(mt.currentProgram=gt,mt.uniformsList=null,mt.outputColorSpace=V,mt.toneMapping=X),gt}function lu(S){if(S.uniformsList===null){let D=S.currentProgram.getUniforms();S.uniformsList=Bs.seqWithValue(D.seq,S.uniforms)}return S.uniformsList}function cu(S,D){let q=Et.get(S);q.outputColorSpace=D.outputColorSpace,q.batching=D.batching,q.batchingColor=D.batchingColor,q.instancing=D.instancing,q.instancingColor=D.instancingColor,q.instancingMorph=D.instancingMorph,q.skinning=D.skinning,q.morphTargets=D.morphTargets,q.morphNormals=D.morphNormals,q.morphColors=D.morphColors,q.morphTargetsCount=D.morphTargetsCount,q.numClippingPlanes=D.numClippingPlanes,q.numIntersection=D.numClipIntersection,q.vertexAlphas=D.vertexAlphas,q.vertexTangents=D.vertexTangents,q.toneMapping=D.toneMapping}function Pp(S,D,q,V,X){D.isScene!==!0&&(D=De),Ot.resetTextureUnits();let mt=D.fog,Ct=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?D.environment:null,gt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:te.workingColorSpace,Mt=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Ft=A.get(V.envMap||Ct,Mt),kt=V.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,jt=!!q.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Lt=!!q.morphAttributes.position,Kt=!!q.morphAttributes.normal,Me=!!q.morphAttributes.color,pe=Jn;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(pe=R.toneMapping);let de=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Ve=de!==void 0?de.length:0,It=Et.get(V),$e=w.state.lights;if(_e===!0&&(He===!0||S!==K)){let ge=S===K&&V.id===H;Q.setState(V,S,ge)}let re=!1,Gi=!1;V.version===It.__version?It.needsLights&&It.lightsStateVersion!==$e.state.version||X.isBatchedMesh&&It.batching===!1||!X.isBatchedMesh&&It.batching===!0||X.isBatchedMesh&&It.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&It.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&It.instancing===!1||!X.isInstancedMesh&&It.instancing===!0||X.isSkinnedMesh&&It.skinning===!1||!X.isSkinnedMesh&&It.skinning===!0||X.isInstancedMesh&&It.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&It.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&It.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&It.instancingMorph===!1&&X.morphTexture!==null||It.envMap!==Ft||V.fog===!0&&It.fog!==mt||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==Q.numPlanes||It.numIntersection!==Q.numIntersection)||It.vertexAlphas!==kt||It.vertexTangents!==jt||It.morphTargets!==Lt||It.morphNormals!==Kt||It.morphColors!==Me||It.morphTargetsCount!==Ve||It.numLightProbeGrids!==ou(w.state.lightProbeGridArray)?re=!0:(It.outputColorSpace!==gt||It.toneMapping!==pe)&&(Gi=!0):(re=!0,It.__version=V.version);let Ge=It.currentProgram;(re===!0||Gi===!0)&&(Ge=Gi===!0?Ip(V,D,X,gt,pe):lr(V,D,X),N&&V.isNodeMaterial&&N.onUpdateProgram(V,Ge,It));let ca=!1,Si=!1,Wi=!1,se=Ge.getUniforms(),Ne=It.uniforms;if(rt.useProgram(Ge.program)&&(ca=!0,Si=!0,Wi=!0),V.id!==H&&(H=V.id,Si=!0),ca||K!==S){rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),se.setValue(F,"projectionMatrix",S.projectionMatrix),se.setValue(F,"viewMatrix",S.matrixWorldInverse);let Ce=se.map.cameraPosition;Ce!==void 0&&Ce.setValue(F,sn.setFromMatrixPosition(S.matrixWorld)),at.logarithmicDepthBuffer&&se.setValue(F,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(F,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Si=!0,Wi=!0)}if(It.needsLights&&($e.state.sunShadowMap.length>0&&se.setValue(F,"sunShadowMap",$e.state.sunShadowMap,Ot),$e.state.directionalShadowMap.length>0&&se.setValue(F,"directionalShadowMap",$e.state.directionalShadowMap,Ot),$e.state.spotShadowMap.length>0&&se.setValue(F,"spotShadowMap",$e.state.spotShadowMap,Ot),$e.state.pointShadowMap.length>0&&se.setValue(F,"pointShadowMap",$e.state.pointShadowMap,Ot)),X.isSkinnedMesh){se.setOptional(F,X,"bindMatrix"),se.setOptional(F,X,"bindMatrixInverse");let ge=X.skeleton;ge&&(ge.boneTexture===null&&ge.computeBoneTexture(),se.setValue(F,"boneTexture",ge.boneTexture,Ot))}X.isBatchedMesh&&(se.setOptional(F,X,"batchingTexture"),se.setValue(F,"batchingTexture",X._matricesTexture,Ot),se.setOptional(F,X,"batchingIdTexture"),se.setValue(F,"batchingIdTexture",X._indirectTexture,Ot),se.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&se.setValue(F,"batchingColorTexture",X._colorsTexture,Ot));let In=q.morphAttributes;if((In.position!==void 0||In.normal!==void 0||In.color!==void 0)&&C.update(X,q,Ge),(Si||It.receiveShadow!==X.receiveShadow)&&(It.receiveShadow=X.receiveShadow,se.setValue(F,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&D.environment!==null&&(Ne.envMapIntensity.value=D.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=o_()),Si){if(se.setValue(F,"toneMappingExposure",R.toneMappingExposure),It.needsLights&&Lp(Ne,Wi),mt&&V.fog===!0&&ot.refreshFogUniforms(Ne,mt),ot.refreshMaterialUniforms(Ne,V,ft,At,w.state.transmissionRenderTarget[S.id]),It.needsLights&&It.numLightProbeGrids>0){let ge=T,Ce=0;for(let zn of w.state.lightProbeGridArray)zn.texture!==null&&(ge.textures[Ce]=zn.texture,ge.min[Ce]=zn.boundingBox.min,ge.max[Ce]=zn.boundingBox.max,ge.resolution[Ce]=zn.resolution,ge.intensity[Ce]=zn.intensity,Ce++);for(let zn in ge)ge[zn].length=Ce;Ne.probesSH.value=ge.textures,Ne.probesMin.value=ge.min,Ne.probesMax.value=ge.max,Ne.probesResolution.value=ge.resolution,Ne.probesIntensity.value=ge.intensity}Bs.upload(F,lu(It),Ne,Ot)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Bs.upload(F,lu(It),Ne,Ot),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(F,"center",X.center),se.setValue(F,"modelViewMatrix",X.modelViewMatrix),se.setValue(F,"normalMatrix",X.normalMatrix),se.setValue(F,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let ge=V.uniformsGroups;for(let Ce=0,zn=ge.length;Ce<zn;Ce++){let uu=ge[Ce];nt.update(uu,Ge),nt.bind(uu,Ge)}}return Ge}function Lp(S,D){S.ambientLightColor.needsUpdate=D,S.sunLights.needsUpdate=D,S.sunLightShadows.needsUpdate=D,S.directionalLights.needsUpdate=D,S.directionalLightShadows.needsUpdate=D,S.pointLights.needsUpdate=D,S.pointLightShadows.needsUpdate=D,S.spotLights.needsUpdate=D,S.spotLightShadows.needsUpdate=D,S.rectAreaLights.needsUpdate=D,S.hemisphereLights.needsUpdate=D}function Dp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(S,D,q){let V=Et.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Et.get(S.texture).__webglTexture=D,Et.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:q,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,D){let q=Et.get(S);q.__webglFramebuffer=D,q.__useDefaultFramebuffer=D===void 0},this.setRenderTarget=function(S,D=0,q=0){Z=S,W=D,B=q;let V=null,X=!1,mt=!1;if(S){let gt=Et.get(S);if(gt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(F.FRAMEBUFFER,gt.__webglFramebuffer),ct.copy(S.viewport),vt.copy(S.scissor),Dt=S.scissorTest,rt.viewport(ct),rt.scissor(vt),rt.setScissorTest(Dt),H=-1;return}else if(gt.__webglFramebuffer===void 0)Ot.setupRenderTarget(S);else if(gt.__hasExternalTextures)Ot.rebindTextures(S,Et.get(S.texture).__webglTexture,Et.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let kt=S.depthTexture;if(gt.__boundDepthTexture!==kt){if(kt!==null&&Et.has(kt)&&(S.width!==kt.image.width||S.height!==kt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ot.setupDepthRenderbuffer(S)}}let Mt=S.texture;(Mt.isData3DTexture||Mt.isDataArrayTexture||Mt.isCompressedArrayTexture)&&(mt=!0);let Ft=Et.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Ft[D])?V=Ft[D][q]:V=Ft[D],X=!0):S.samples>0&&Ot.useMultisampledRTT(S)===!1?V=Et.get(S).__webglMultisampledFramebuffer:Array.isArray(Ft)?V=Ft[q]:V=Ft,ct.copy(S.viewport),vt.copy(S.scissor),Dt=S.scissorTest}else ct.copy(Rt).multiplyScalar(ft).round(),vt.copy(Jt).multiplyScalar(ft).round(),Dt=Wt;if(q!==0&&(V=P),rt.bindFramebuffer(F.FRAMEBUFFER,V)&&rt.drawBuffers(S,V),rt.viewport(ct),rt.scissor(vt),rt.setScissorTest(Dt),X){let gt=Et.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+D,gt.__webglTexture,q)}else if(mt){let gt=D;for(let Mt=0;Mt<S.textures.length;Mt++){let Ft=Et.get(S.textures[Mt]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Mt,Ft.__webglTexture,q,gt)}}else if(S!==null&&q!==0){let gt=Et.get(S.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,gt.__webglTexture,q)}H=-1};function hu(S){let D=Et.get(S);return(D.__readFormat!==S.format||D.__readType!==S.type)&&(D.__readFormat=S.format,D.__readType=S.type,D.__formatReadable=at.textureFormatReadable(S.format),D.__typeReadable=at.textureTypeReadable(S.type)),D}this.readRenderTargetPixels=function(S,D,q,V,X,mt,Ct,gt=0){if(!(S&&S.isWebGLRenderTarget)){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Mt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt){let Ft=rt.getBoundFramebuffer(F.READ_FRAMEBUFFER);rt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);try{let kt=S.textures[gt],jt=kt.format,Lt=kt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Kt=hu(kt);if(Kt.__formatReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Kt.__typeReadable===!1){zt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}D>=0&&D<=S.width-V&&q>=0&&q<=S.height-X&&F.readPixels(D,q,V,X,lt.convert(jt),lt.convert(Lt),mt)}finally{rt.bindFramebuffer(F.READ_FRAMEBUFFER,Ft)}}},this.readRenderTargetPixelsAsync=async function(S,D,q,V,X,mt,Ct,gt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Mt=Et.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Ct!==void 0&&(Mt=Mt[Ct]),Array.isArray(Mt)&&(Mt=Mt[0]),Mt)if(D>=0&&D<=S.width-V&&q>=0&&q<=S.height-X){let Ft=rt.getBoundFramebuffer(F.READ_FRAMEBUFFER);rt.bindFramebuffer(F.READ_FRAMEBUFFER,Mt);let kt=S.textures[gt],jt=kt.format,Lt=kt.type;S.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+gt);let Kt=hu(kt);if(Kt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Kt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.bufferData(F.PIXEL_PACK_BUFFER,mt.byteLength,F.STREAM_READ),F.readPixels(D,q,V,X,lt.convert(jt),lt.convert(Lt),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(F.READ_FRAMEBUFFER,Ft);let pe=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await yf(F,pe,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,Me),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,mt),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(Me),F.deleteSync(pe),mt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,D=null,q=0){let V=Math.pow(2,-q),X=Math.floor(S.image.width*V),mt=Math.floor(S.image.height*V),Ct=D!==null?D.x:0,gt=D!==null?D.y:0;Ot.setTexture2D(S,0),rt.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,q,0,0,Ct,gt,X,mt),rt.unbindTexture()},this.copyTextureToTexture=function(S,D,q=null,V=null,X=0,mt=0){let Ct,gt,Mt,Ft,kt,jt,Lt,Kt,Me,pe=S.isCompressedTexture?S.mipmaps[mt]:S.image;if(q!==null)Ct=q.max.x-q.min.x,gt=q.max.y-q.min.y,Mt=q.isBox3?q.max.z-q.min.z:1,Ft=q.min.x,kt=q.min.y,jt=q.isBox3?q.min.z:0;else{let se=Math.pow(2,-X);Ct=Math.floor(S.width*se),gt=Math.floor(S.height*se),S.isDataArrayTexture?Mt=pe.depth:S.isData3DTexture?Mt=Math.floor(pe.depth*se):Mt=1,Ft=0,kt=0,jt=0}V!==null?(Lt=V.x,Kt=V.y,Me=V.z):(Lt=0,Kt=0,Me=0);let de=lt.convert(D.format),Ve=lt.convert(D.type),It;D.isData3DTexture?(Ot.setTexture3D(D,0),It=F.TEXTURE_3D):D.isDataArrayTexture||D.isCompressedArrayTexture?(Ot.setTexture2DArray(D,0),It=F.TEXTURE_2D_ARRAY):(Ot.setTexture2D(D,0),It=F.TEXTURE_2D),rt.activeTexture(F.TEXTURE0),rt.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,D.flipY),rt.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),rt.pixelStorei(F.UNPACK_ALIGNMENT,D.unpackAlignment);let $e=rt.getParameter(F.UNPACK_ROW_LENGTH),re=rt.getParameter(F.UNPACK_IMAGE_HEIGHT),Gi=rt.getParameter(F.UNPACK_SKIP_PIXELS),Ge=rt.getParameter(F.UNPACK_SKIP_ROWS),ca=rt.getParameter(F.UNPACK_SKIP_IMAGES);rt.pixelStorei(F.UNPACK_ROW_LENGTH,pe.width),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,pe.height),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,Ft),rt.pixelStorei(F.UNPACK_SKIP_ROWS,kt),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,jt);let Si=S.isDataArrayTexture||S.isData3DTexture,Wi=D.isDataArrayTexture||D.isData3DTexture;if(S.isDepthTexture){let se=Et.get(S),Ne=Et.get(D),In=Et.get(se.__renderTarget),ge=Et.get(Ne.__renderTarget);rt.bindFramebuffer(F.READ_FRAMEBUFFER,In.__webglFramebuffer),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ce=0;Ce<Mt;Ce++)Si&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(S).__webglTexture,X,jt+Ce),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Et.get(D).__webglTexture,mt,Me+Ce)),F.blitFramebuffer(Ft,kt,Ft+Ct,kt+gt,Lt,Kt,Lt+Ct,Kt+gt,F.DEPTH_BUFFER_BIT,F.NEAREST);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Et.has(S)){let se=Et.get(S),Ne=Et.get(D);rt.bindFramebuffer(F.READ_FRAMEBUFFER,U),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,O);for(let In=0;In<Mt;In++)Si?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,se.__webglTexture,X,jt+In):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,se.__webglTexture,X),Wi?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ne.__webglTexture,mt,Me+In):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ne.__webglTexture,mt),X!==0?F.blitFramebuffer(Ft,kt,Ft+Ct,kt+gt,Lt,Kt,Lt+Ct,Kt+gt,F.COLOR_BUFFER_BIT,F.NEAREST):Wi?F.copyTexSubImage3D(It,mt,Lt,Kt,Me+In,Ft,kt,Ct,gt):F.copyTexSubImage2D(It,mt,Lt,Kt,Ft,kt,Ct,gt);rt.bindFramebuffer(F.READ_FRAMEBUFFER,null),rt.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else Wi?S.isDataTexture||S.isData3DTexture?F.texSubImage3D(It,mt,Lt,Kt,Me,Ct,gt,Mt,de,Ve,pe.data):D.isCompressedArrayTexture?F.compressedTexSubImage3D(It,mt,Lt,Kt,Me,pe.width,pe.height,Mt,de,pe.data):F.texSubImage3D(It,mt,Lt,Kt,Me,Ct,gt,Mt,de,Ve,pe):S.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,mt,Lt,Kt,Ct,gt,de,Ve,pe.data):S.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,mt,Lt,Kt,pe.width,pe.height,de,pe.data):F.texSubImage2D(F.TEXTURE_2D,mt,Lt,Kt,Ct,gt,de,Ve,pe);rt.pixelStorei(F.UNPACK_ROW_LENGTH,$e),rt.pixelStorei(F.UNPACK_IMAGE_HEIGHT,re),rt.pixelStorei(F.UNPACK_SKIP_PIXELS,Gi),rt.pixelStorei(F.UNPACK_SKIP_ROWS,Ge),rt.pixelStorei(F.UNPACK_SKIP_IMAGES,ca),mt===0&&D.generateMipmaps===!0&&D.mipmapsAutoUpdate===!0&&F.generateMipmap(It),rt.unbindTexture()},this.initRenderTarget=function(S){Et.get(S).__webglFramebuffer===void 0&&Ot.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ot.setTextureCube(S,0):S.isData3DTexture?Ot.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ot.setTexture2DArray(S,0):Ot.setTexture2D(S,0),rt.unbindTexture()},this.resetState=function(){W=0,B=0,Z=null,rt.reset(),pt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=te._getDrawingBufferColorSpace(t),e.unpackColorSpace=te._getUnpackColorSpace()}};var Te={uTime:{value:0},uCam:{value:new G},uZen:{value:new Nt(.01,.02,.075)},uHorL:{value:new Nt(.5,.27,.24)},uHorR:{value:new Nt(.52,.045,.016)},uHorC:{value:new Nt(.045,.14,.36)},uSky:{value:new Nt(.2,.27,.54)},uDir:{value:new Nt(.34,.42,.72)},uAlt:{value:new Nt(.4,.86,1.28)},uLocL:{value:new Nt(1.25,.66,.25)},uLocR:{value:new Nt(1.9,.42,.11)},uLocC:{value:new Nt(.62,.72,.8)},uSun:{value:new G(0,1,0)},uDawn:{value:0},uPower:{value:1},uFog:{value:.0046},uSide:{value:0},uGate:{value:new G(.5,23.5,-3.5)},uTint:{value:new Nt(1,1,1)},uExp:{value:1},uTx:{value:new ue(21,28,81,86)},uSC:{value:new ue(1,1.15,1.6,2.6)}},Oi=`
float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*vn(p);p=p*2.03+17.3;a*=.5;}return r;}`,ul=`
uniform vec3 uZen,uHorL,uHorR,uHorC,uSun,uGate,uTint;uniform float uDawn,uPower,uTime,uSide;
vec3 skyBase(vec3 d){
 float s=d.x*(d.z<0.?1.:.8)/max(.25,length(d.xz));
 float r=sst(-.05,.62,s),l=sst(-.05,.62,-s);
 vec3 hor=uHorC*(1.-max(l,r))+uHorL*l+uHorR*r;
 hor*=1.+.35*uSide*(r-l);
 float h=max(0.,d.y);
 vec3 c=mix(hor,uZen,1.-exp(-h*3.4));
 // \u0440\u0430\u0441\u0441\u0432\u0435\u0442 \u0432\u043F\u0435\u0440\u0435\u0434\u0438, \u0442\u0430\u043C, \u043E\u0442\u043A\u0443\u0434\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u0441\u0432\u0435\u0442
 float sd=max(0.,dot(normalize(vec3(uSun.x*.55,.10,uSun.z)),d));
 c+=uDawn*(vec3(1.5,.62,.22)*pow(sd,5.)*.55*exp(-h*2.2)+vec3(1.9,1.05,.5)*pow(sd,42.)*.8);
 return c;}
// \u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435 \u0432\u043E\u043A\u0440\u0443\u0433 \u0441\u0442\u043E\u043B\u0431\u0430 \u0441\u0432\u0435\u0442\u0430 \u043D\u0430\u0434 \u0432\u0440\u0430\u0442\u0430\u043C\u0438
vec3 beamGlow(vec3 ro,vec3 rd,float tmax){
 vec2 o=ro.xz-uGate.xz,dv=rd.xz;float a=dot(dv,dv)+1e-5;float t=clamp(-dot(o,dv)/a,0.,tmax);
 vec3 p=ro+rd*t;float dist=length(p.xz-uGate.xz);float y=sst(14.,52.,p.y);
 float g=exp(-dist*.16)*.085+exp(-dist*.62)*.30;
 return vec3(.42,.86,1.25)*g*y*uPower*sst(0.,30.,t);}
`;async function Gd(n){if("DecompressionStream"in window)try{return await new Response(new Blob([n]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{}let{gunzipSync:t}=await Promise.resolve().then(()=>(Vd(),Hd)),e=t(new Uint8Array(n));return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}async function Ch(n,t){let e=await fetch(n);if(!e.ok)throw Error(n+" "+e.status);let i=+e.headers.get("content-length")||0;if(!e.body||!t)return Gd(await e.arrayBuffer());let s=e.body.getReader(),r=[],a=0;for(;;){let{done:h,value:f}=await s.read();if(h)break;r.push(f),a+=f.length,t(a,i)}let o=new Uint8Array(a),l=0;for(let h of r)o.set(h,l),l+=h.length;return o[0]===31&&o[1]===139?Gd(o.buffer):o.buffer}var I_=`precision highp float;precision highp int;
in vec3 position;in vec4 a0,a1,l0,l1,l2,l3;uniform mat4 viewMatrix,projectionMatrix;uniform float uTime;
out vec3 vW;out vec2 vUv,vQ;flat out vec4 vL0,vL1,vL2,vL3;flat out float vTex,vVar;flat out int vFl;flat out vec3 vN;
const vec3 UU[8]=vec3[8](vec3(0,0,-1),vec3(0,0,1),vec3(1,0,0),vec3(1,0,0),vec3(1,0,0),vec3(-1,0,0),vec3(1,0,1),vec3(1,0,-1));
const vec3 VV[8]=vec3[8](vec3(0,1,0),vec3(0,1,0),vec3(0,0,-1),vec3(0,0,1),vec3(0,1,0),vec3(0,1,0),vec3(0,1,0),vec3(0,1,0));
const vec3 NN[8]=vec3[8](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,1,0),vec3(0,1,0));
void main(){int p=int(a0.w+.5);int d=p&7;vFl=(p>>3)&31;vTex=float(p>>8);vec2 q=position.xy;
 vec3 P=a0.xyz/16.-vec3(128.,0.,128.)+UU[d]*q.x*a1.x/16.+VV[d]*q.y*a1.y/16.;
 vUv=d<6?vec2(dot(P,UU[d]),-dot(P,VV[d])):vec2(q.x,1.-q.y);vQ=q;vN=NN[d];vVar=a1.z/255.;vL0=l0;vL1=l1;vL2=l2;vL3=l3;
 if((vFl&8)!=0){float k=d>5?q.y:.35;float w=sin(uTime*1.3+P.x*.35+P.z*.27)+.5*sin(uTime*2.9+P.x*.9-P.z*.6);P.x+=w*.055*k;P.z+=w*.035*k;}
 vW=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,P_=`precision highp float;precision highp int;precision highp sampler2DArray;
in vec3 vW;in vec2 vUv,vQ;flat in vec4 vL0,vL1,vL2,vL3;flat in float vTex,vVar;flat in int vFl;flat in vec3 vN;
uniform sampler2DArray tBlk;uniform vec3 uCam,uSky,uDir,uAlt,uLocL,uLocR,uLocC;uniform vec4 uSC,uTx;uniform float uFog;out vec4 o;
${Oi}${ul}
void main(){
 vec2 uv=vUv;bool lava=(vFl&4)!=0,water=(vFl&2)!=0,cut=(vFl&1)!=0;
 if(lava){float s=vN.y>.5?.05:.42;uv+=vN.y>.5?vec2(uTime*.03,uTime*s):vec2(0.,-uTime*s);}
 if(water){uv+=vN.y>.5?vec2(uTime*.04,-uTime*.10):vec2(0.,-uTime*1.1);}
 vec4 t=texture(tBlk,vec3(uv,vTex));
 if(cut&&t.a<.42)discard;
 vec4 L=mix(mix(vL0,vL1,vQ.x),mix(vL3,vL2,vQ.x),vQ.y);L*=L*uSC;L.w=L.w/(1.+.30*L.w);
 float side=vW.x;float wr=sst(-5.,7.,side);float wc=sst(30.,15.,length(vW.xz-vec2(.5,-3.)))*.75;
 vec3 loc=mix(mix(uLocL,uLocR,wr),uLocC,wc);
 float fl=1.+.13*sin(uTime*5.1+vW.x*.31)*sin(uTime*3.3+vW.z*.23);
 vec3 amb=uSky*mix(vec3(1.08,1.,.92),vec3(1.05,.72,.74),sst(-20.,26.,side))*(.82+.18*vN.y);
 vec3 li=L.x*amb+L.y*uDir+L.z*uAlt*uPower+L.w*loc*mix(1.,fl,wr);
 vec3 al=t.rgb*(.88+.24*vVar);
 vec3 c=al*li;
 float e=cut?((vFl&16)!=0?1.:0.):1.-t.a;
 vec3 V=normalize(vW-uCam);float dist=length(vW-uCam);
 if(e>.01){float k=lava?1.35+.3*sin(uTime*.8+vW.x*.4+vW.z*.3):(vTex>uTx.z-.5&&vTex<uTx.w+.5?.55:.95);if((vFl&16)!=0)k=2.2*(.8+.2*sin(uTime*9.+vW.x*3.));c+=t.rgb*e*k*(vTex>uTx.x-.5&&vTex<uTx.y+.5?.22+.85*uPower:1.);}
 if(water){vec3 n=normalize(vec3(vn(vW.xz*1.6+uTime*.7)-.5,vN.y>.5?2.4:.6,vn(vW.zx*1.6-uTime*.6)-.5)+vN);vec3 r=reflect(V,n);r.y=abs(r.y);float f=.10+.90*pow(1.-max(0.,dot(-V,n)),4.);vec3 rc=skyBase(r)*1.5+beamGlow(vW,r,300.)*2.2;c=mix(c*.75,rc,f);float sp=vn(vW.xz*3.5+vec2(uTime*.6,-uTime*1.4));c+=sst(.80,.93,sp)*(L.x*amb*.7+L.z*uAlt*uPower*1.6+L.w*loc*.5);}
 // \u0442\u0443\u043C\u0430\u043D \u0442\u043E\u0433\u043E \u0436\u0435 \u0446\u0432\u0435\u0442\u0430, \u0447\u0442\u043E \u043D\u0435\u0431\u043E \u0437\u0430 \u043D\u0438\u043C
 float hf=exp(-max(0.,vW.y-6.)*.022);float fa=1.-exp(-pow(dist*uFog*(.55+.75*hf),1.45));
 vec3 fc=skyBase(normalize(vec3(V.x,max(V.y,.015)*.8,V.z)));
 c=mix(c,fc,fa);c+=beamGlow(uCam,V,dist);
 o=vec4(c*uTint,1.);}`;function Wd(n){let t=new Uint8Array(n),e=t.length/1024,i=new Ji(t,16,16,e);return i.format=je,i.type=Qe,i.colorSpace=Fe,i.wrapS=i.wrapT=As,i.magFilter=xe,i.minFilter=pi,i.generateMipmaps=!0,i.anisotropy=8,i.needsUpdate=!0,i}function Xd(n,t){let i=new DataView(n).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(n,8,i))),r=8+i,a=new li,o=new we(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3),l=new we(new Uint16Array([0,1,2,0,2,3]),1),h={...Te,tBlk:{value:t}};Te.uSC.value.fromArray(s.sc),Te.uSun.value.fromArray(s.sun),Te.uTx.value.fromArray(s.tx);let f=m=>new an({glslVersion:mn,vertexShader:I_,fragmentShader:P_,uniforms:h,side:m?on:Zn}),d=[f(0),f(1)],c=s.chunks.reduce((m,_)=>m+_.n,0),u=new Uint8Array(n,r),p=new Uint8Array(c*8),x=new Uint8Array(c*4);for(let m=0;m<8;m++)for(let _=0,b=m*c;_<c;_++)p[_*8+m]=u[b+_];for(let m=0;m<4;m++)for(let _=0,b=(8+m)*c;_<c;_++)x[_*4+m]=u[b+_];let g=0;for(let m of s.chunks){let _=m.n,b=g;g+=_;let T=new Uint16Array(p.buffer,b*8,_*4),E=x.subarray(b*4,(b+_)*4),w=u.subarray(c*12+b*16,c*12+(b+_)*16),v=new Qi;v.setAttribute("position",o),v.setIndex(l),v.instanceCount=_,v.setAttribute("a0",new Ri(T,4)),v.setAttribute("a1",new Ri(E,4));let M=new Lr(w,16,1);for(let N=0;N<4;N++)v.setAttribute("l"+N,new Sr(M,4,N*4,!0));let I=new G(...m.mn),R=new G(...m.mx);v.boundingBox=new Yn(I,R),v.boundingSphere=v.boundingBox.getBoundingSphere(new ui);let L=new Se(v,d[m.cut]);L.matrixAutoUpdate=!1,L.renderOrder=m.cut?1:0,a.add(L)}return{group:a,head:s,faces:g}}function qd(){let n=new an({glslVersion:mn,depthWrite:!1,depthTest:!0,side:ze,uniforms:{...Te},vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;in vec3 vD;uniform vec3 uCam;out vec4 o;${Oi}${ul}
 float cell(vec2 c){float n=fbm(c*.115+vec2(3.1,uTime*.004));return n;}
 void main(){vec3 d=normalize(vD);vec3 c=skyBase(d);
  // \u0437\u0432\u0451\u0437\u0434\u044B
  if(d.y>.0){vec3 a=abs(d);vec2 q=a.y>a.x&&a.y>a.z?d.xz/a.y:a.x>a.z?d.yz/a.x+7.:d.xy/a.z+13.;vec2 g=q*110.;vec2 i=floor(g),f=fract(g);float h=h21(i);if(h>.9875){float s=.20+.5*fract(h*917.);float on=step(abs(f.x-.5),s*.5)*step(abs(f.y-.5),s*.5);float tw=.55+.45*sin(uTime*(1.+3.*fract(h*331.))+h*90.);c+=on*tw*vec3(.8,.92,1.15)*sst(.02,.35,d.y)*1.2*(1.-uDawn*.8);}}
  // \u043A\u0432\u0430\u0434\u0440\u0430\u0442\u043D\u043E\u0435 \u0441\u0432\u0435\u0442\u0438\u043B\u043E
  {vec3 s=normalize(vec3(uSun.x*.55,mix(.42,.115,uDawn),uSun.z));vec3 r=normalize(cross(vec3(0,1,0),s)),u=cross(s,r);float k=dot(d,s);if(k>.0){vec2 p=vec2(dot(d,r),dot(d,u))/k;vec2 q=floor(p*120.)/120.;float b=step(max(abs(p.x),abs(p.y)),.072);c=mix(c,mix(vec3(.85,.95,1.2),vec3(3.2,2.1,1.1),uDawn)*(.8+.35*h21(q*37.)),b);c+=exp(-length(p)*7.)*mix(vec3(.10,.16,.3),vec3(.9,.45,.18),uDawn)*.6;}}
  // \u0432\u043E\u043A\u0441\u0435\u043B\u044C\u043D\u044B\u0435 \u043E\u0431\u043B\u0430\u043A\u0430: \u0448\u0430\u0433\u0430\u0435\u043C \u043F\u043E \u043A\u043B\u0435\u0442\u043A\u0430\u043C \u0432 \u0441\u043B\u043E\u0435
  if(d.y>.012){float y0=104.,y1=110.;float t0=(y0-uCam.y)/d.y,t1=(y1-uCam.y)/d.y;if(t0<1500.&&t0>0.){vec2 S=vec2(9.);vec3 p0=uCam+d*t0;vec2 p=p0.xz/S;vec2 dir=d.xz/S;vec2 st=sign(dir);vec2 inv=1./max(abs(dir),1e-5);vec2 ip=floor(p);vec2 tm=((step(0.,st)-fract(p))*st)*inv;tm=abs(tm);float t=0.,T=t1-t0;float hit=-1.;vec2 nrm=vec2(0.);
    for(int k=0;k<14;k++){vec2 w=ip*S-uGate.xz;float R=length(w);float ang=atan(w.y,w.x);float n=cell(ip+vec2(uTime*.25,0.));float th=.53-.12*sst(150.,40.,abs(R-95.))+.35*sst(46.,26.,R);if(n>th){hit=t;break;}if(tm.x<tm.y){t=tm.x;tm.x+=inv.x;ip.x+=st.x;nrm=vec2(-st.x,0.);}else{t=tm.y;tm.y+=inv.y;ip.y+=st.y;nrm=vec2(0.,-st.y);}if(t>T)break;}
    if(hit>=0.&&hit<=T){vec3 P=uCam+d*(t0+hit);float R=length(P.xz-uGate.xz);vec3 base=skyBase(normalize(vec3(d.x,.06,d.z)));float under=hit<=0.?1.:0.;vec3 cc=mix(base*1.15+vec3(.05,.07,.12),base*.7+vec3(.03,.04,.08),under);cc+=vec3(.35,.8,1.2)*uPower*exp(-R*.022)*(under>.5?1.05:.55);cc+=(1.-under)*max(0.,dot(normalize(vec3(nrm.x,0.,nrm.y)+vec3(0.,.001,0.)),normalize(uSun)))*mix(vec3(.16,.22,.38),vec3(1.2,.65,.3),uDawn);float fa=sst(1100.,220.,t0);c=mix(c,cc,fa*.92);}}}
  c+=beamGlow(uCam,d,420.);o=vec4(c*uTint,1.);}`}),t=new Se(new Ci(2,2,2),n);return t.frustumCulled=!1,t.renderOrder=5,t}var L_="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",wl=class{constructor(t,e){this.r=t,this.q=e,this.cam=new Ds(-1,1,1,-1,0,1),this.sc=new hi;let i=new Ke;i.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Se(i),this.m.frustumCulled=!1,this.sc.add(this.m);let s=(r,a)=>new an({glslVersion:mn,vertexShader:L_,fragmentShader:"precision highp float;in vec2 vU;out vec4 o;"+r,uniforms:a,depthTest:!1,depthWrite:!1});this.down=s("uniform sampler2D t;uniform vec2 px;uniform float first;vec3 s(vec2 d){vec3 c=min(texture(t,vU+d*px).rgb,vec3(24.));return c;}void main(){vec3 a=s(vec2(0)),b=s(vec2(-1,-1)),c=s(vec2(1,-1)),d=s(vec2(-1,1)),e=s(vec2(1,1));if(first>.5){float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wc=1./(1.+max(c.r,max(c.g,c.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));vec3 q=(a*4.*wa+b*wb+c*wc+d*wd+e*we)/(4.*wa+wb+wc+wd+we);float l=max(q.r,max(q.g,q.b));float k=smoothstep(.85,2.2,l);o=vec4(q*k,1.);}else o=vec4((a*4.+b+c+d+e)/8.,1.);}",{t:{value:null},px:{value:new $t},first:{value:0}}),this.up=s("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);c+=texture(t,vU+px*vec2(-1,0)).rgb*2.;c+=texture(t,vU+px*vec2(1,0)).rgb*2.;c+=texture(t,vU+px*vec2(0,1)).rgb*2.;c+=texture(t,vU+px*vec2(0,-1)).rgb*2.;c+=texture(t,vU+px*vec2(-1,-1)).rgb;c+=texture(t,vU+px*vec2(1,-1)).rgb;c+=texture(t,vU+px*vec2(-1,1)).rgb;c+=texture(t,vU+px*vec2(1,1)).rgb;c+=texture(t,vU).rgb*4.;o=vec4(texture(b,vU).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new $t},k:{value:.9}}),this.u={t:{value:null},b:{value:null},uBloom:{value:.55},uExp:{value:1.12},uFlash:{value:0},uFlashC:{value:new Nt(1,1,1)},uDim:{value:0},uDimC:{value:new Nt(.012,.016,.035)},uDead:{value:0},uWarp:{value:0},uTime:{value:0},uAsp:{value:1},uVig:{value:1}},this.fin=s(`uniform sampler2D t,b;uniform float uBloom,uExp,uFlash,uDim,uDead,uWarp,uTime,uAsp,uVig;uniform vec3 uFlashC,uDimC;
   vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
   float h(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
   void main(){vec2 u=vU;vec2 c=u-.5;float r=length(c*vec2(uAsp,1.));vec3 col;
    if(uWarp>.001){float k=uWarp*.10;vec3 a=vec3(0);for(int i=0;i<6;i++){float f=float(i)/5.;vec2 q=.5+c*(1.-k*f);a.r+=texture(t,q+c*k*.18).r;a.g+=texture(t,q).g;a.b+=texture(t,q-c*k*.18).b;}col=a/6.;}else col=texture(t,u).rgb;
    col+=texture(b,u).rgb*uBloom;
    if(uDead>.001){float l=dot(col,vec3(.3,.55,.15));col=mix(col,vec3(l*1.25,l*.16,l*.13)+vec3(.05,.0,.0),uDead);}
    col*=uExp;col=mix(col,uDimC,uDim);
    col*=1.-uVig*smoothstep(.45,1.25,r)*.62;
    col=aces(col);col=mix(col,col*col*(3.-2.*col),.22);
    col=mix(col,uFlashC,clamp(uFlash,0.,1.));
    col=pow(col,vec3(1./2.2));col+=(h(vU*1931.+fract(uTime)*17.)-.5)/255.*1.6;o=vec4(col,1.);}`,this.u),this.rt=null,this.ch=[]}size(t,e){let i={type:ln,format:je,minFilter:Re,magFilter:Re,depthBuffer:!0,samples:this.q.msaa};this.rt&&this.rt.dispose(),this.ch.forEach(a=>{a.d.dispose(),a.u.dispose()}),this.rt=new Be(t,e,i),this.ch=[];let s=t>>1,r=e>>1;for(let a=0;a<this.q.bloom&&s>4&&r>4;a++){let o={type:ln,minFilter:Re,magFilter:Re,depthBuffer:!1};this.ch.push({d:new Be(s,r,o),u:new Be(s,r,o),w:s,h:r}),s>>=1,r>>=1}this.u.uAsp.value=t/e}pass(t,e){this.m.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e){let i=this.r;i.setRenderTarget(this.rt),i.clear(),i.render(t,e);let s=this.rt.texture,r=this.rt.width,a=this.rt.height,o=this.down.uniforms;this.ch.forEach((f,d)=>{o.t.value=s,o.px.value.set(1/r,1/a),o.first.value=d?0:1,this.pass(this.down,f.d),s=f.d.texture,r=f.w,a=f.h});let l=this.up.uniforms,h=this.ch[this.ch.length-1].d;for(let f=this.ch.length-2;f>=0;f--){let d=this.ch[f];l.t.value=h.texture,l.b.value=d.d.texture,l.px.value.set(1/h.width,1/h.height),this.pass(this.up,d.u),h=d.u}this.u.t.value=this.rt.texture,this.u.b.value=h.texture,this.pass(this.fin,null)}};var Tl=(n,t,e,i={})=>new an({glslVersion:mn,vertexShader:"precision highp float;float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}"+n,fragmentShader:"precision highp float;out vec4 o;"+Oi+t,uniforms:{...Te,...e},transparent:!0,depthWrite:!1,blending:xo,blendSrc:Nr,blendDst:i.over?Ur:Nr,side:on,...i.m||{}});function Yd(n){let e=Tl("in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;out vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`in vec2 p;uniform float uTime,uPower,uOpen;void main(){vec2 q=(floor(p*5.)+.5)/5.;float r=length(q)/${12.1.toFixed(2)};if(r>1.02)discard;float a=atan(q.y,q.x);float tw=a*2.+log(r+.06)*4.6+uTime*.9;float n=fbm(vec2(cos(tw),sin(tw))*(1.2+r*2.)+vec2(uTime*.12,r*5.-uTime*.35));float arm=pow(.5+.5*sin(tw*1.+n*5.5),2.2);float s=sst(-.75,.75,q.x/${12.1.toFixed(2)}+(n-.5)*.7);vec3 L=vec3(1.5,.92,.34),C=vec3(.42,1.05,1.7),D=vec3(1.75,.26,.10);vec3 c=s<.5?mix(L,C,sst(.12,.5,s)):mix(C,D,sst(.5,.88,s));float core=exp(-r*r*9.);float rim=sst(.80,1.,r);float v=arm*(.20+.55*(1.-r))+n*.13+rim*.55;float k=uOpen;c=c*v*.36+vec3(.6,1.05,1.4)*core*(.40+.14*sin(uTime*2.));float al=clamp((.40+.45*arm+core)*sst(1.02,.97,r),0.,1.)*k;o=vec4(c*k*(.55+.6*uPower),al*.78);}`,{uOpen:{value:1}},{over:!0}),i=new Se(new Ii(12.1*2.05,12.1*2.05),e);return i.position.set(n[0],n[1],n[2]),i.renderOrder=20,i}function El(n,t,e,i,s,r,a=1){let o=Tl("in vec3 position;in vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix,modelMatrix;out vec2 u;out float f;uniform vec3 uCam;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(vec3(position.x,0.,position.z));vec3 v=uCam-w.xyz;v.y=0.;f=clamp(abs(dot(n,normalize(v+vec3(1e-4)))),.001,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","in vec2 u;in float f;uniform float uTime,uK;uniform vec3 uCol;void main(){vec2 q=vec2(floor(u.x*28.)/28.,floor(u.y*140.)/140.);float n=vn(vec2(q.x*28.,q.y*36.-uTime*7.));float n2=vn(vec2(q.x*14.+3.,q.y*12.-uTime*3.5));float a=pow(clamp(f,0.,1.),2.2)*(.35+.9*n*n2+.25*n)*sst(1.,.62,u.y)*sst(0.,.015,u.y);o=vec4(uCol*a*uK,0.);}",{uK:{value:a},uCol:{value:new Nt(...r)}}),l=new Se(new Rr(s,s,i-e,28,1,!0),o);return l.position.set(n,(e+i)/2,t),l.renderOrder=22,l}function $d(n,t,e){let i=new Ke,s=new Float32Array(n*4),r=new Float32Array(n);for(let l=0;l<n;l++){for(let f=0;f<4;f++)s[l*4+f]=Math.random();let h=l/n;r[l]=h<.42?0:h<.8?1:2}i.setAttribute("position",new we(new Float32Array(n*3),3)),i.setAttribute("s",new we(s,4)),i.setAttribute("k",new we(r,1));let a=Tl(`in vec3 position;in vec4 s;in float k;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uCam,uGate;uniform float uTime,uPx,uPower;out vec4 vC;void main(){vec3 P;float a=1.;vec3 c;float sz=1.;float t=uTime*(.6+.8*s.w);
  if(k<1.5){vec3 B=vec3(58.,34.,58.);vec3 v=k<.5?vec3(.55,-.95,.35):vec3(-.25,1.5,.2);vec3 p=s.xyz*B+v*t+vec3(sin(t*.9+s.x*40.),sin(t*.5+s.y*30.)*.3,cos(t*.7+s.z*50.))*1.3;P=mod(p-uCam,B)-B*.5+uCam;float d=P.x;if(k<.5){a=sst(5.,-7.,d);float f=.55+.45*sin(t*3.+s.x*60.);c=mix(vec3(.95,.45,.66),vec3(1.1,.78,.9),s.y)*(.5+.5*f);sz=.13+.09*s.w;}else{a=sst(-4.,7.,d);float f=.4+.6*abs(sin(t*4.+s.y*70.));c=mix(vec3(2.6,.55,.10),vec3(3.2,1.5,.4),s.z)*f*1.2;sz=.06+.09*s.w*s.w;}a*=sst(.5,3.,P.y-5.);}
  else{float y=fract(s.y+uTime*(.025+.05*s.w));float an=s.x*6.283+uTime*(.35+.5*s.w)+y*7.;float r=mix(17.,1.2,pow(y,.65))*(.55+.6*s.z);P=vec3(uGate.x+cos(an)*r,9.+y*74.,uGate.z+sin(an)*r*.75);c=vec3(.7,1.5,2.3)*(1.+s.z);a=sst(0.,.08,y)*sst(1.,.75,y)*uPower;sz=.10+.14*s.w;}
  vec4 mv=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*mv;float D=-mv.z;gl_PointSize=clamp(uPx*sz/max(D,.3),1.,26.);a*=sst(.6,2.4,D)*sst(70.,42.,k<1.5?D:0.);vC=vec4(c,a);}`,"in vec4 vC;void main(){if(vC.a<.02)discard;o=vec4(vC.rgb*vC.a,vC.a*.35);}",{uPx:{value:900}},{over:!0}),o=new wr(i,a);return o.frustumCulled=!1,o.renderOrder=30,o}function Ih(n,t,e,i=1){let s=Tl("in vec3 position;in vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix;out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","in vec2 u;uniform sampler2D tC;uniform vec3 uCol;uniform float uK,uRev;void main(){vec4 t=texture(tC,u);float l=max(t.r,max(t.g,t.b))*t.a;float d=length(u-.5)*2.;float rv=sst(uRev*1.15,uRev*1.15-.12,d);o=vec4(uCol*l*uK*rv,0.);}",{tC:{value:n},uCol:{value:new Nt(...e)},uK:{value:i},uRev:{value:1}}),r=new Se(new Ii(t*2,t*2),s);return r.renderOrder=21,r}var Al={};fu(Al,{chest:()=>Dh,column:()=>Fh,dragon:()=>O_,emblem:()=>k_,extrude:()=>Nh,flower:()=>B_,hero:()=>Ph,phoenix:()=>F_,rnd:()=>gn,scatter:()=>Oh,snow:()=>Uh,title:()=>Lh,tornado:()=>z_,wings:()=>U_});var Gt=n=>[parseInt(n.slice(1,3),16)/255,parseInt(n.slice(3,5),16)/255,parseInt(n.slice(5,7),16)/255],ke=(n,t,e)=>[n[0]+(t[0]-n[0])*e,n[1]+(t[1]-n[1])*e,n[2]+(t[2]-n[2])*e],cn=(n,t)=>{t=Math.max(0,Math.min(.9999,t))*(n.length-1);let e=Math.floor(t);return ke(n[e],n[e+1],t-e)},gn=(n=>()=>{n|=0,n=n+1831565813|0;let t=Math.imul(n^n>>>15,1|n);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296})(77),ta=n=>Object.fromEntries(Object.entries(n).map(([t,e])=>[t,Gt(e)])),vn=class{constructor(t){this.cell=t,this.v=[],this.m=new Map}k(t,e,i,s){return((t+512)*1024+(e+512))*1024+(i+512)+s*4294967296}set(t,e,i,s,r=0,a=0){t=Math.round(t),e=Math.round(e),i=Math.round(i);let o=this.k(t,e,i,a),l=this.m.get(o),h={x:t,y:e,z:i,c:s,e:r,p:a,s:1};return l!==void 0?this.v[l]=h:(this.m.set(o,this.v.length),this.v.push(h)),h}has(t,e,i,s=0){return this.m.has(this.k(t,e,i,s))}pack(){let t=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e=this.v.filter(i=>!t.every(s=>this.has(i.x+s[0],i.y+s[1],i.z+s[2],i.p)));for(let i of e){let s=0;for(let r=0;r<8;r++){let a=r&1?1:-1,o=r&2?1:-1,l=r&4?1:-1,h=0;this.has(i.x+a,i.y+o,i.z,i.p)&&h++,this.has(i.x+a,i.y,i.z+l,i.p)&&h++,this.has(i.x,i.y+o,i.z+l,i.p)&&h++,this.has(i.x+a,i.y+o,i.z+l,i.p)&&(h+=.6),s+=Math.min(3,Math.round(h))*Math.pow(4,r)}i.ao=s}return{cell:this.cell,v:e}}};function Ph(n={}){let t=new vn(.0875),e=ta({sk:"#eab893",sk2:"#d79b76",hair:"#2c2146",hair2:"#4a3a78",hair3:"#6d58a8",w:"#ffffff",rb:"#2c3488",rb2:"#1f2464",rb3:"#4656c0",go:"#f4bc40",go2:"#b97a1c",cy:"#9ff0ff",st:"#a4adbf",st2:"#dfe5f0",st3:"#626b80",cr:"#a01e2a",cr2:"#6a121c",cr3:"#d23a40",le:"#5a3a26",bk:"#20202c",re:"#ff5a3a"}),i=n.rank,s=n.lv||0;if(i){let c=Gt(i.a),u=Gt(i.b),p=[.02,.02,.05];e.rb=ke(c,p,.3),e.rb2=ke(c,p,.55),e.rb3=u,e.cr=ke(c,p,.3),e.cr2=ke(c,p,.6),e.cr3=u,e.re=u}let r=(c,u,p,x,g,m,_,b)=>{for(let T=x;T<=g;T++)for(let E=m;E<=_;E++)for(let w=u;w<=p;w++){if(!(w===u||w===p||T===x||T===g||E===m||E===_))continue;let M=b(w,T,E);M&&t.set(w,T,E,Array.isArray(M[0])?M[0]:M,Array.isArray(M[0])?M[1]:0,c)}},a=(c,u,p)=>{let x=Math.sin(c*12.9898+u*78.233+p*37.719)*43758.5453;return x-Math.floor(x)},o=(c,u,p,x,g=.1)=>{let m=1-g/2+g*a(u,p,x);return[c[0]*m,c[1]*m,c[2]*m]},l=n.kind==="mage"?()=>!0:n.kind==="warrior"?()=>!1:c=>c<0,h=["HHHHHHHH","HHHHHHHH","HHHsHHsH","HssssssH","sWCssAWs","ssssssss","sssmmsss","ssssssss"];r(1,-4,3,24,31,-4,3,(c,u,p)=>{let x=31-u,g=c+4;if(p===3){let m=h[x][g];return m==="H"?o(a(c,u,1)>.6?e.hair2:e.hair,c,u,p):m==="W"?[e.w,0]:m==="C"?[l(c)?Gt("#1f9dff"):e.re,.45]:m==="A"?[l(c)?Gt("#1f9dff"):e.re,.45]:o(m==="m"?e.sk2:e.sk,c,u,p,.05)}return u===24?o(e.sk2,c,u,p,.05):(c===-4||c===3)&&p>0&&u<28?o(e.sk,c,u,p,.05):u<26&&p<2&&p>-3?o(e.sk2,c,u,p,.05):o(a(c,u,p)>.7?e.hair2:e.hair,c,u,p)});for(let c=-5;c<=4;c++)for(let u=-5;u<=4;u++)for(let p=26;p<=33;p++){let x=c===-5||c===4,g=u===-5||u===4,m=p>=32;if(!(x||g||m))continue;let _=a(c*3,p*2,u*5);if(m){let b=Math.hypot(c+.5,u+.5);(p===32&&b<5.2&&_<.86||p===33&&b<3.6&&_<.5)&&t.set(c,p,u,o(_>.55?e.hair3:e.hair2,c,p,u),0,1);continue}if(u===4){p>=29&&_<(p===29?.42:.78)&&!(p===29&&(c===-3||c===2))&&t.set(c,p,u,o(_>.5?e.hair2:e.hair,c,p,u),0,1);continue}(u===-5||x&&u<2)&&p>27-(u===-5?2:0)+_*2.4&&t.set(c,p,u,o(_>.6?e.hair3:e.hair,c,p,u),0,1)}for(let[c,u,p]of[[-2,34,0],[-1,34,1],[1,34,-1],[2,33,3],[-4,33,2],[3,33,-2],[-5,30,-6],[-3,29,-6],[0,30,-6],[2,28,-6],[4,31,-5],[5,30,-1],[-6,30,0]])t.set(c,u,p,e.hair3,0,1);for(let c=-4;c<=3;c++)t.set(c,30,4,c===-1||c===0?e.cy:e.go,c===-1||c===0?.7:.05,1);r(0,-4,3,12,23,-2,1,(c,u,p)=>{let x=l(c),g=p===1;return g&&(c===-1||c===0)&&(u===19||u===20)?[e.cy,.9]:u===13||u===14?u===14&&g&&(c===-1||c===0)?[e.go,.15]:o(x?e.go2:e.le,c,u,p):x?g&&c===-1?o(e.go,c,u,p):g&&(c===-3&&u===21||c===-3&&u===17||c===-2&&u===16)?[e.cy,1]:u===23?o(e.go,c,u,p):o(u%5===0?e.rb3:a(c,u,p)>.55?e.rb:e.rb2,c,u,p,.16):u<13?o(e.cr,c,u,p):u<17?o(u===16?e.go2:e.cr,c,u,p):g&&c===0?o(e.go,c,u,p):u===23?o(e.st2,c,u,p):o((c+u)%4===0?e.st2:a(c,u,p)>.5?e.st:e.st3,c,u,p,.12)});for(let c=1;c<=3;c++)for(let u=18;u<=22;u++)!l(c)&&!(c===3&&u===18)&&t.set(c,u,2,o(u===22||c===1?e.st2:e.st,c,u,2),0,0);for(let c=-4;c<=-2;c++)for(let u=12;u<=22;u++)l(c)&&(c===-4||u>20)&&t.set(c,u,2,o(c===-4?e.rb:e.rb3,c,u,2,.15),0,0);let f=(c,u,p)=>{let x=u+3;r(c,u,x,12,23,-2,1,(_,b,T)=>p?b<14?o(e.sk,_,b,T,.05):b===14||b===15?b===15?o(e.go,_,b,T):[e.cy,.9]:b===19&&(_+T)%2===0?[e.cy,.7]:o(a(_,b,T)>.5?e.rb:e.rb2,_,b,T,.16):b<17?o(b===16?e.go:b%2?e.st:e.st3,_,b,T):b<20?o(e.cr,_,b,T,.15):o(e.st,_,b,T));let g=u<0?-1:1,m=u<0?u-1:x+1;if(p){for(let _=-3;_<=2;_++)for(let b=14;b<=17;b++)(b===14||Math.abs(_+.5)>2)&&a(m,b,_)<.95&&t.set(m,b,_,o(b===14?e.go:e.rb,m,b,_),0,c);for(let _=u;_<=x;_++)for(let b=14;b<=16;b++)t.set(_,b,2,o(b===14?e.go:e.rb,_,b,2),0,c),t.set(_,b,-3,o(e.rb2,_,b,-3),0,c)}else{for(let _=-3;_<=2;_++)for(let b=20;b<=25;b++){let T=m+(b===23?g:0);b<25&&!(b===20&&Math.abs(_+.5)>2)&&t.set(T,b,_,o(b===20?e.go:b===23?e.st2:e.st,T,b,_),0,c)}for(let _=u;_<=x;_++)for(let b=-3;b<=2;b++){if(b===-3||b===2)for(let T=21;T<=24;T++)t.set(_,T,b,o(T===21?e.go2:T===24?e.st2:e.st,_,T,b),0,c);t.set(_,24,b,o(e.st2,_,24,b),0,c),(b===-1||b===0)&&t.set(_,25,b,o(e.go,_,25,b),0,c)}for(let _=0;_<4;_++)t.set(m+g*Math.min(_,2)*.6,25+_,-1,_>2?e.st2:e.st3,0,c)}};f(2,-8,l(-8)),f(3,4,l(4));let d=(c,u,p)=>{if(r(c,u,u+3,0,11,-2,1,(x,g,m)=>p?g<3?o(g===2?e.go2:e.le,x,g,m):o(g===3?e.go:a(x,g,m)>.5?e.rb:e.rb2,x,g,m,.16):g<4?o(g===3?e.go:e.st3,x,g,m):g<9?o(m===1&&(x===u+1||x===u+2)?e.st2:e.st,x,g,m):o(e.cr2,x,g,m)),p)for(let x=3;x<=11;x++){for(let g=-2;g<=1;g++)t.set(u-(u<0?1:-4),x,g,o(x===3?e.go:e.rb2,u,x,g,.15),0,c);for(let g=u;g<=u+3;g++)x<10&&t.set(g,x,2,o(x===3||g===u+3&&u<0||g===u&&u>=0?e.go:e.rb,g,x,2,.15),0,c)}else for(let x=7;x<=8;x++)for(let g=u;g<=u+3;g++)t.set(g,x,2,o(e.st2,g,x,2),0,c)};d(4,-4,l(-4)),d(5,0,l(3));for(let c=2;c<=23;c++){let u=4+(23-c)*.11;for(let p=-Math.round(u)-1;p<=Math.round(u);p++){let x=(p+u)/(2*u),g=n.kind==="mage"?e.rb:n.kind==="warrior"?e.cr:ke(e.rb,e.cr,Math.max(0,Math.min(1,(x-.35)/.3))),m=c===2||c===3&&a(p,1,1)>.5;c<5&&a(p,0,9)>.4+c*.13||t.set(p,c,-4,o(m?e.go:g,p,c,-4,.18),m?.05:0,6)}}if(n.kind!=="warrior"){for(let c=-6;c<=30;c++)t.set(-7,c+2,1,o(c%6===0?e.go:e.le,0,c,0,.2),0,7),t.set(-6,c+2,1,o(c%6===0?e.go2:e.le,1,c,0,.2),0,7);for(let[c,u]of[[-3,0],[-4,1],[-4,2],[-4,3],[-3,4],[2,0],[3,1],[3,2],[3,3],[2,4]])t.set(-7+c+1,33+u,1,e.go,.1,7);for(let c=0;c<=6;c++){let u=[0,1,2,2,1,1,0][c];for(let p=-u;p<=u;p++)for(let x=-u;x<=u;x++)Math.abs(p)+Math.abs(x)<=u&&t.set(-6.5+p,34+c,1+x,ke(e.cy,e.w,c/8),1.7,7)}}if(s&&D_(t,e,s,n.kind==="mage",o),s>=3)for(let c of[-4,-2,-1,0,1,3])for(let u=0;u<(c===-1||c===0?4:2)+(s>4?1:0);u++)t.set(c,31+u,4,u?e.go:e.go2,.12,1);if(s>=4){let c=s>4?11:9.5;for(let u=0;u<360;u+=3){let p=u/57.3;t.set(Math.cos(p)*c-.5,28+Math.sin(p)*c,-7,u%45<6?e.w:e.rb3,.45,1)}if(s>4)for(let u=0;u<12;u++){let p=u/12*6.283;for(let x=2;x<(u%3?4:7);x++)t.set(Math.cos(p)*(c+x)-.5,28+Math.sin(p)*(c+x),-7,e.go,.35,1)}}if(n.kind!=="mage"){for(let u=0;u<4;u++)t.set(5.5,12+u-2,2,u%2?e.le:e.go2,0,8);t.set(5.5,14,2,e.go,0,8),t.set(5.5,15,2,e.re,1.6,8);for(let u=-3;u<=3;u++)t.set(5.5+u,9,2,e.go,.05,8);t.set(5.5-3,8,2,e.go2,0,8),t.set(5.5+3,8,2,e.go2,0,8);for(let u=0;u<21;u++){let p=u<19?1:0;for(let x=-p;x<=p;x++)t.set(5.5+x,8-u,2,x===0?ke(e.st3,e.re,.25+.35*(u%5===0)):x<0?e.st:e.st2,x===0?.35:0,8)}}return t.pack()}function D_(n,t,e,i,s){let r=Gt("#6b4528"),a=Gt("#8a5d36"),o=(l,h,f,d=2)=>{for(let c=-d-1;c<=d+1;c++){let u=Math.max(0,d-Math.abs(c));for(let p=-u;p<=u;p++)for(let x=-u;x<=u;x++)Math.abs(p)+Math.abs(x)<=u&&n.set(l+p,h+c,f+x,ke(t.rb3,t.w,(c+d+1)/(2*d+2)*.7),.9,0)}};if(e===1){for(let l=-6;l<=5;l++)for(let h=12;h<=20;h++)for(let f=-9;f<=-5;f++)n.set(l,h,f,s(h===17||l===-3||l===2?a:r,l,h,f,.2),0,0);for(let l=-8;l<=7;l++)for(let h=21;h<=24;h++)for(let f=-9;f<=-6;f++)(h===21||h===24)&&(f===-9||f===-6)||n.set(l,h,f,s(Math.abs(l+.5)>5?t.go2:t.rb3,l,h,f,.18),0,0);for(let l=-5;l<=4;l++)for(let h=-4;h<=3;h++)(l===-5||l===4||h===3||h===-4)&&n.set(l,23,h,s(t.rb3,l,1,h,.2),0,0)}if(e===2)if(i){for(let l=-9;l<=8;l++)for(let h=-9;h<=8;h++){let f=Math.hypot(l+.5,h+.5);f<9&&n.set(l,32,h,s(f>7.8?t.go:t.rb,l,1,h,.16),0,1)}for(let l=33;l<=46;l++){let h=(l-33)/13,f=5.2*(1-h)+.6,d=Math.round(h*h*4),c=-Math.round(h*h*3);for(let u=-6;u<=5;u++)for(let p=-6;p<=5;p++)Math.hypot(u+.5,p+.5)<f&&n.set(u+d,l,p+c,s(l<35?t.go:(u*3+l*5+p*7)%17===0?t.cy:l%4===0?t.rb3:t.rb,u,l,p,.16),(u*3+l*5+p*7)%17===0&&l>35?.8:0,1)}}else{for(let l=-6;l<=5;l++)for(let h=-6;h<=5;h++)for(let f=25;f<=34;f++)!(l===-6||l===5||h===-6||h===5||f===34)||h===5&&f<30&&l>-5&&l<4&&!(f===29&&!1)||h>0&&f<27||n.set(l,f,h,s(f===30?t.go:f===34?t.st2:t.st,l,f,h,.14),0,1);for(let l=-9;l<=5;l++)for(let h=35;h<=39-Math.abs(l+1)*.3;h++)for(let f=-1;f<=0;f++)n.set(f,h,l,s(t.cr3,f,h,l,.3),.1,1)}if(e>=3)for(let l of[-1,1])for(let h=0;h<4;h++)for(let f=-3;f<=2;f++)for(let d=0;d<3;d++)n.set(l<0?-9-h:8+h,22+d+Math.round(h*.8),f,s(d===2||h===3?t.go:t.rb3,h,d,f,.2),d===2?.08:0,0);if(e===3&&(o(-13,38,-4),o(12,38,-4),o(-16,28,-5),o(15,28,-5)),e===4)for(let l=0;l<8;l++){let h=l/8*6.283+.39;o(Math.round(Math.cos(h)*16-.5),Math.round(27+Math.sin(h)*16),-8,l%2?1:2)}if(e>=5)for(let l of[-1,1])for(let h=0;h<9;h++){let f=1.28-h*.24,d=23-Math.abs(h-2)*1.5-h*.5;for(let c=3;c<d;c+=.5){let u=c/d,p=u<.9?1:0,x=Math.cos(f)*c,g=25+Math.sin(f)*c-u*u*2;for(let m=-p;m<=p;m++)n.set(l*(x+2)-.5-Math.sin(f)*m*l*.9,g+Math.cos(f)*m*.9,-6-h%2,ke(u<.35?t.go2:t.go,t.w,Math.max(0,u-.45)*1.3),.12+u*.5,0)}}}var Zd={R:["######.","#######","##...##","##...##","######.","#####..","##.##..","##..##.","##...##"],E:["#######","#######","##.....","##.....","#####..","#####..","##.....","#######","#######"],B:["######.","#######","##...##","##..##.","######.","##...##","##...##","#######","######."],O:[".#####.","#######","##...##","##...##","##...##","##...##","##...##","#######",".#####."],N:["##...##","###..##","###..##","####.##","##.#.##","##.####","##..###","##..###","##...##"],W:["##.....##","##.....##","##..#..##","##..#..##","##.###.##","##.###.##","####.####","###...###","##.....##"],I:["####","####",".##.",".##.",".##.",".##.",".##.","####","####"],Z:["#######","#######","....##.","...##..","..##...",".##....","##.....","#######","#######"]};function Lh(n){let t=new vn(1),e=0,i=11,s=n.map(c=>{let u=0;for(let p of c)u+=Zd[p][0].length+1;return u--,e=Math.max(e,u),u}),r=Gt("#ffc34d"),a=Gt("#f4fbff"),o=Gt("#a9ecff"),l=Gt("#ff4a2e"),h=Gt("#ff9a5a"),f=n.length*i-2;n.forEach((c,u)=>{let p=-s[u]/2,x=0;for(let g of c){let m=Zd[g];for(let _=0;_<9;_++)for(let b=0;b<m[_].length;b++)if(m[_][b]==="#"){let T=p+b,E=f-(u*i+_)-1,w=(T+s[u]/2)/s[u],v=cn([r,ke(r,a,.65),a,o,a,ke(h,a,.35),l],w),M=1.04-.3*(_/9);v=[v[0]*M,v[1]*M,v[2]*M];for(let I=0;I<3;I++){let R=!m[_-1]||m[_-1][b]!=="#",L=!m[_+1]||m[_+1][b]!=="#",N=R?1:L?.62:.82,P=t.set(T,E,-I,I?[v[0]*.3,v[1]*.3,v[2]*.36]:[v[0]*N,v[1]*N,v[2]*N],I?0:R?.52:.24,0);P.li=x}}p+=m[0].length+1,x++}});let d=t.pack();return d.w=e,d.h=f,d}var Ue=[9,13];function Jd(n,t,e,i,s={}){let r=s.sc||1,a=s.e||.1,o=s.te||0,l=t>0?3:2,h=(c,u,p,x,g)=>n.set(t*(c*r+2.2),u*r,p+Math.abs(c)*.07,x,g,l),f=(c,u,p,x,g,m,_,b)=>{for(let T=0;T<=x;T+=.55){let E=T/x,w=p-E*E*.16,v=c+Math.cos(w)*T,M=u+Math.sin(w)*T,I=g*(E>.8?Math.sqrt(Math.max(0,(1-E)/.2)):.82+.18*E);for(let R=-I;R<=I;R+=.75){let L=v-Math.sin(w)*R,N=M+Math.cos(w)*R,P=cn(e,_+(1-E)*.22+(Math.abs(R)<.4?.16:R>0?.05:-.07)+b%2*.06);E>.8&&(P=ke(P,i,(E-.8)/.2*.45)),h(L,N,m,P,a+o*Math.max(0,(E-.62)/.38))}}},d=8;for(let c=0;c<d;c++){let u=c/(d-1);f(Ue[0]-u*1.5,Ue[1]-u*2.2,1.18-u*2.35,19.5-u*5.5-Math.pow(1-u,3)*2,1.15,c%2*.9,.3,c)}for(let c=0;c<8;c++){let u=c/7;f(7.6-u*7.2,10.8-u*9.8,-1.12-u*.3,10.6-u*4.6,1.7,.5,.34,c)}for(let c=0;c<9;c++){let u=c/8;f(9.4-u*.9,12.6-u*1.6,1.1-u*2.1,8.6-u*1.6,1.6,1.6,.5,c)}for(let c=0;c<8;c++){let u=c/7;f(8-u*7.6,11.6-u*10.4,-1-u*.34,5.8-u*2.2,1.6,2.2,.54,c)}for(let c=0;c<=70;c++){let u=c/70,p=Ue[0]*u,x=Ue[1]*(u+.16*Math.sin(u*Math.PI));for(let g=-1.4;g<=1.4;g+=.7)for(let m=1;m<=4;m++)h(p-g*.75,x+g*.65,m,cn(e,.78+.1*g),a)}}function N_(n,t,e,i,s){let r=t>0?3:2,a=(c,u,p,x,g)=>n.set(t*(c+2.2),u,p+Math.abs(c)*.07,x,g,r),o=[1.16,.55,-.02,-.58,-1.12],l=[17.5,17.5,16,14,12.5],h=c=>[Ue[0]+Math.cos(o[c])*l[c],Ue[1]+Math.sin(o[c])*l[c]],f=(c,u)=>{let p=h(c),x=-Math.sin(o[c]),g=Math.cos(o[c]),m=Math.sin(u*Math.PI)*1.5;return[Ue[0]+(p[0]-Ue[0])*u+x*m,Ue[1]+(p[1]-Ue[1])*u+g*m]};for(let c=0;c<5;c++)for(let u=0;u<=1;u+=.026)for(let p=0;p<=1;p+=.032){let x=f(c,u),g=c<4?f(c+1,u):[Ue[0]*(1-u)*(1-u*.15)+.2,Ue[1]*(1-u)-2.5*u],m=Math.sin(p*Math.PI)*(c<4?.27:.2),_=u*(1-m*Math.pow(u,2.2)),b=f(c,_),T=c<4?f(c+1,_):[Ue[0]*(1-_)+.2,Ue[1]*(1-_)-2.5*_],E=b[0]+(T[0]-b[0])*p,w=b[1]+(T[1]-b[1])*p,v=Math.sin(p*Math.PI),M=(Math.floor(u*22)+Math.floor(p*9))%7===0?-.12:0;a(E,w,.6+v*.8,cn(e,.16+.5*_+.2*v+M),.05+.55*Math.pow(_,4)*v)}let d=(c,u)=>{for(let p=0;p<=1;p+=.02){let x=c(p),g=u*(1-p*.55);for(let m=-g;m<=g;m+=.7)for(let _=1;_<=3;_++)a(x[0]+m*.7,x[1]+m*.7,_,_===3&&m>0?ke(i,[1,1,1],.13):i,.01)}};for(let c=0;c<5;c++)d(u=>f(c,u),.85);d(c=>[Ue[0]*c,Ue[1]*(c+.16*Math.sin(c*Math.PI))],1.7);for(let c=0;c<6;c++)a(Ue[0]-.2+c*.3,Ue[1]+1.5+c*.9,2.5,s,.25);for(let c=0;c<5;c++){let u=h(c);for(let p=0;p<3;p++)a(u[0]+Math.cos(o[c])*p*.8,u[1]+Math.sin(o[c])*p*.8,2,s,.3)}}function U_(){let n=new vn(.34),t=ta({a:"#a27a3e",b:"#d8bf8e",c:"#efe3c8",d:"#fffaf0",t:"#ffc04a",m1:"#23060b",m2:"#5a0d16",m3:"#a81a22",m4:"#ff5a26",bo:"#1d141b",cl:"#ffb14a"});Jd(n,-1,[t.a,t.b,t.c,t.d],t.t,{e:.04,te:.45}),N_(n,1,[t.m1,t.m2,t.m3,t.m4],t.bo,t.cl);let e=Gt("#ffd98a"),i=Gt("#ffffff"),s=Gt("#ff4a2e"),r=Gt("#bff4ff");for(let a=-5;a<=5;a++)for(let o=-6;o<=6;o++)for(let l=-2;l<=2;l++){let h=a/4.6,f=(o+.3)/4.8,d=l/3;h*h+Math.pow(f*1.08-Math.sqrt(Math.abs(h))*.72,2)+d*d<.95&&n.set(a,o+3,l+3,Math.abs(a)<1?r:a<0?ke(e,i,.25):s,Math.abs(a)<1?1.5:.55,1)}return n.pack()}function F_(){let n=new vn(.34),t=[Gt("#b3200a"),Gt("#ff5a12"),Gt("#ff9a22"),Gt("#ffd45a")],e=Gt("#fff0b0");for(let i of[-1,1])Jd(n,i,t,e,{e:.1,te:.35,sc:.86});for(let i=-7;i<=7;i++){let s=i<3?3.2*Math.sqrt(1-Math.pow((i+1)/7.2,2)||0):2.2*(1-(i-3)/9);for(let r=-4;r<=4;r++)for(let a=-3;a<=3;a++)Math.hypot(r,a*1.1)<=s&&n.set(r,i,a+1,cn(t,.15+(i+7)/20+(a>1?.15:0)),.16,1)}for(let i=-2;i<=2;i++)for(let s=8;s<=12;s++)for(let r=-1;r<=3;r++)Math.hypot(i,s-10,r-1)<2.5&&n.set(i,s,r+1,cn(t,.55+.06*(s-8)),.2,1);n.set(-1,10,5,Gt("#ffffff"),2.4,1),n.set(1,10,5,Gt("#ffffff"),2.4,1);for(let i=0;i<3;i++)n.set(0,9-i*.4,5+i,Gt("#7a2a08"),.2,1);for(let[i,s]of[[0,0],[-1,1],[1,1]])for(let r=0;r<5-s*2;r++)n.set(i*(1+r*.4),13+r,1-r,e,1,1);for(let i of[-1,-.5,0,.5,1])for(let s=0;s<20-Math.abs(i)*5;s++){let r=s>13-Math.abs(i)*4?1.6:.8;for(let a=-r;a<=r;a+=.8)n.set(i*(2+s*.62)+a,-7-s*.86,-1-s*.12,cn(t,.05+s/24),.12+(s>13?.35:0),4)}return n.pack()}function O_(){let n=new vn(.34),t=[Gt("#0c3a9a"),Gt("#1f6fe0"),Gt("#4aa6ff"),Gt("#a8e2ff"),Gt("#ffffff")],e=a=>{let o=a*Math.PI*3.3+.4,l=16-7*a;return[Math.cos(o)*l,-13+a*31+Math.sin(a*9)*1.2,Math.sin(o)*l*.62]},i=230;for(let a=0;a<=i;a++){let o=a/i,l=e(o),h=e(Math.min(1,o+.01)),f=[h[0]-l[0],h[1]-l[1],h[2]-l[2]],d=Math.hypot(...f)||1;f.forEach((m,_)=>f[_]=m/d);let c=(o<.25?.7+o*7.2:2.5)*(o>.93?1.05:1),u=[-f[2],0,f[0]],p=Math.hypot(...u)||1;u=u.map(m=>m/p);let x=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],g=Math.ceil(c*6);for(let m=0;m<g;m++){let _=m/g*6.283,b=l[0]+(u[0]*Math.cos(_)+x[0]*Math.sin(_))*c,T=l[1]+(u[1]*Math.cos(_)+x[1]*Math.sin(_))*c,E=l[2]+(u[2]*Math.cos(_)+x[2]*Math.sin(_))*c,w=x[1]*Math.sin(_);n.set(b,T,E,cn(t,.22+.18*Math.sin(a*.9)+(w<-.5?.5:w>.6?-.1:.15)),w<-.5?.12:.06,1)}if(a%7===0&&o>.08)for(let m=0;m<3;m++)n.set(l[0]+(x[1]>0?1:-1)*x[0]*(c+1+m),l[1]+Math.abs(x[1])*(c+1+m),l[2]+(x[1]>0?1:-1)*x[2]*(c+1+m),t[3],.2,1)}let s=e(1),r=(a,o,l,h,f)=>n.set(s[0]+a,s[1]+o,s[2]+l,h,f,1);for(let a=-3;a<=3;a++)for(let o=-2;o<=3;o++)for(let l=-2;l<=6;l++){let h=l>2?2:3;Math.abs(a)<=h&&!(o>1&&l>3)&&!(o===-1&&l>2)&&r(a,o+1,l,cn(t,o<-1?.75:.35+.1*(a+l&1)),.25)}for(let a of[-1,1]){r(a*3,3,3,Gt("#ffffff"),2.6),r(a*2,3,4,Gt("#ffe28a"),2);for(let o=0;o<8;o++)r(a*(2+o*.35),5+o*.55,-1-o*.95,t[4],.6),r(a*(2+o*.7),0+Math.sin(o*.9)*1.1,6+o*.35,t[3],.6)}return n.pack()}function B_(){let n=new vn(.34),t=ta({p1:"#c92f6b",p2:"#ef5a92",p3:"#ff93bb",p4:"#ffc9de",y1:"#e8a020",y2:"#ffcf4a",y3:"#ffe58a",g1:"#2f7a34",g2:"#4fa648",g3:"#86d06a",k:"#4a2408",b:"#ff8a7a"});for(let s=0;s<8;s++){let r=s/8*6.283+.39;for(let a=4;a<=13.5;a+=.5)for(let o=-3.7;o<=3.7;o+=.6){let l=(a-4)/9.5,h=3.7*Math.sqrt(Math.max(0,1-Math.pow((l-.52)/.56,2)));if(Math.abs(o)>h)continue;let f=Math.cos(r)*a-Math.sin(r)*o,d=Math.sin(r)*a+Math.cos(r)*o,c=Math.abs(o)>h-.9||l>.88;for(let u=0;u<2;u++)n.set(f,d+10,u+l*1.8-s%2*.8,c?t.p4:cn([t.p1,t.p2,t.p3],l*.9+.1*(1-Math.abs(o)/4)),.16,1)}}for(let s=-6;s<=6;s++)for(let r=-6;r<=6;r++)for(let a=0;a<=4;a++){let o=Math.hypot(s,r);if(o*o/36+a*a/20<1.02){let l=a>=3&&Math.abs(Math.abs(s)-2.5)<.8&&r>=1&&r<=3,h=-2+Math.abs(s)*.42;n.set(s,r+10,a+1,cn([t.y1,t.y2,t.y3],.9-o/7),.22,1)}}let e=(s,r)=>{for(let a=6;a>=0;a--)if(n.has(s,r,a,1))return a;return 0},i=(s,r,a,o)=>n.set(s,r,e(s,r)+1,a,o,1);for(let s of[-1,1]){for(let r=11;r<=13;r++)for(let a=2;a<=3;a++)i(s*a,r,t.k,0);i(s*(s>0?3:2),13,Gt("#ffffff"),.9),i(s*4,10,t.b,.2),i(s*5,10,t.b,.2)}for(let s=-3;s<=3;s++)i(s,8+(Math.abs(s)===3?1:0)+(Math.abs(s)<2?-1:0),t.k,0);for(let s=-16;s<=3;s++){let r=Math.sin((s+16)*.17)*1.6-.2;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)Math.abs(a)+Math.abs(o)<2&&n.set(r+a,s,o-1,cn([t.g1,t.g2,t.g3],(s+16)/22+(a>0?.2:0)),.05,4)}for(let s of[-1,1])for(let r=0;r<=11;r+=.5){let a=2.6*Math.sin(Math.PI*Math.min(1,r/11));for(let o=-a;o<=a;o+=.6)n.set(s*(1+r*.92),-10+(s>0?3:0)+r*.55+o*.8-Math.pow(r/11,2)*3,-1+r*.12,Math.abs(o)<.5?t.g3:cn([t.g1,t.g2,t.g3],.3+r/16),.06,4)}for(let s=-6;s<=6;s++)for(let r=-5;r<=5;r++)for(let a=0;a<3;a++)Math.hypot(s,r*1.15)+a*-.9+gn()*1.1<5.6-(2-a)*1.4&&n.set(s,-17-(2-a),r-1,a===2?t.g2:Gt("#7a5236"),0,0);return n.pack()}function z_(){let n=new vn(.34),t=[Gt("#4f86a8"),Gt("#7db4d0"),Gt("#b8dcec"),Gt("#eefaff")];for(let e=0;e<34;e++){let i=e/33,s=1.4+Math.pow(i,1.5)*17,r=-17+i*36,a=Math.floor(s*3.4),o=gn()*6.28;for(let l=0;l<a;l++){let h=l/a*6.283;if(!((h+o+e*.55)%2.1<.42+.3*i))for(let f=0;f<(i>.35?2:1);f++){let d=s+f+Math.sin(h*3+e)*.8;n.set(Math.cos(h)*d,r+Math.sin(h*2+e)*.7,Math.sin(h)*d,cn(t,.9*gn()),.04,5)}}}for(let e=0;e<150;e++){let i=gn(),s=4+i*19,r=gn()*6.28;n.set(Math.cos(r)*s,-17+i*36,Math.sin(r)*s,gn()<.4?Gt("#5aa64d"):Gt("#8f8a96"),0,5)}return n.pack()}function Dh(){let n=new vn(.4),t=ta({w1:"#3a2140",w2:"#54305c",w3:"#6e4278",g:"#f4bc40",g2:"#b97a1c",cy:"#a8f0ff",v:"#b07cff"}),e=(s,r,a)=>{let o=Math.sin(s*12.9+r*78.2+a*37.7)*43758.5;return o-Math.floor(o)},i=(s,r,a,o)=>{for(let l=r;l<=a;l++)for(let h=-10;h<=10;h++)for(let f=-7;f<=7;f++){let d=o?Math.max(0,l-r-2)*.9:0;if(Math.abs(f)>7-Math.max(0,d-1)*1)continue;let c=Math.abs(h)===10,u=Math.abs(f)===7||o&&Math.abs(f)>7-Math.max(0,d-1)-1,p=l===r||l===a;if(!(c||u||p))continue;let x=c&&u||(u||p)&&Math.abs(h)===6||l===r&&(c||u)||l===a&&(c||u)&&!o;n.set(h,l,f,x?e(h,l,f)>.5?t.g:t.g2:[t.w1,t.w2,t.w3][Math.floor(e(h,Math.floor(l/2),f)*3)],x?.06:0,s)}};i(0,-9,1,!1),i(1,2,9,!0);for(let s=-9;s<=9;s++)for(let r=-6;r<=6;r++)n.set(s,0,r,ke(t.cy,t.v,Math.min(1,Math.hypot(s,r)/9)),1.6,0);for(let s=-2;s<=2;s++)for(let r=-3;r<=4;r++)Math.abs(s)+Math.abs(r-.5)<4.6&&n.set(s,r,8,Math.abs(s)<2&&Math.abs(r-.5)<2?t.cy:t.g,Math.abs(s)<2&&Math.abs(r-.5)<2?1.8:.1,1);return n.pack()}function k_(){let n=new vn(.36),t=ta({b1:"#1f3f8a",b2:"#2e5cc0",b3:"#5a8af0",g:"#f4bc40",g2:"#b97a1c",st:"#dfe5f0",st2:"#98a2b8",le:"#5a3a26",cy:"#a8f0ff",r:"#c2303a",r2:"#7a1620"}),e=(s,r)=>{if(r>9)return!1;let a=r>-2?10:10*Math.sqrt(Math.max(0,1-Math.pow((-2-r)/12.5,1.7)));return Math.abs(s)<=a&&r>=-14.5};for(let s=-11;s<=11;s++)for(let r=-15;r<=9;r++)if(e(s,r)){let a=!e(s-1.6,r)||!e(s+1.6,r)||!e(s,r-1.6)||r>7,o=Math.round(2-Math.pow(Math.abs(s)/7,2));for(let l=0;l<2;l++)n.set(s,r,o-l,a?s+r&1?t.g:t.g2:s<0?(s+r)%5===0?t.b3:t.b2:(s-r)%5===0?Gt("#e0525a"):t.r,a?.08:.04,1);Math.abs(s)<1&&!a&&n.set(s,r,o+1,t.g,.1,1)}let i=(s,r)=>{let a=Math.hypot(s,r),o=Math.atan2(r,s);return a<2.2+2.9*Math.pow(Math.abs(Math.cos(o*2)),7)};for(let s=-6;s<=6;s++)for(let r=-6;r<=6;r++)if(i(s,r))for(let a=0;a<2;a++)n.set(s,r-1,4+a,Math.hypot(s,r)<1.5?Gt("#ffffff"):t.cy,.35,1);for(let s=-19;s<=19;s+=.5){let r=s;for(let a=-1;a<=1;a++)n.set(r*.72-a*.7,r*.72+a*.7,-2,r<-12?t.le:a===0?t.st2:t.st,r<-12?0:.15,2);if(Math.abs(r+12)<.3)for(let a=-4;a<=4;a++)n.set(r*.72-a*.7,r*.72+a*.7,-2,t.g,.1,2);for(let a=0;a<=1;a++)n.set(-r*.72-a*.7,r*.72-a*.7,-3,(r|0)%5===0?t.g:t.le,0,3)}for(let s=-3;s<=3;s++)for(let r=-3;r<=3;r++)for(let a=-2;a<=2;a++)Math.abs(s)+Math.abs(r)+Math.abs(a)<4&&n.set(-15+s,15+r,-3+a,t.cy,.6,3);return n.set(14.4,14.4,-2,t.st,.3,2),n.pack()}function Nh(n,t,e,i){let s=new vn(1/t*2),r=i&&Gt(i);for(let a=0;a<e;a++)for(let o=0;o<t;o++){let l=(a*t+o)*4;if(n[l+3]<110)continue;let h=[n[l]/255,n[l+1]/255,n[l+2]/255];if(r){let d=.3*h[0]+.59*h[1]+.11*h[2];h=ke(h,[Math.min(1,r[0]*d*1.7),Math.min(1,r[1]*d*1.7),Math.min(1,r[2]*d*1.7)],.72)}let f=t>20?3:2;for(let d=0;d<f;d++)s.set(o-t/2,e/2-a,d-1,h,.05,0)}return s.pack()}function Uh(n){let t=new vn(.1),e=Gt("#2a7fd0"),i=Gt("#5ab8ff"),s=Gt("#f0fbff"),r=Gt("#1a559a"),a=(l,h,f)=>{for(let d=-7;d<=7;d++)for(let c=-7;c<=7;c++){let u=Math.hypot(d,c);if(u>7.4)continue;let p=(Math.abs(d)<.6||Math.abs(c)<.6||Math.abs(Math.abs(d)-Math.abs(c))<.6)&&u<5.6,x=Math.abs(d)===4&&Math.abs(c)===1||Math.abs(c)===4&&Math.abs(d)===1;for(let g=0;g<2;g++)t.set(l+d,h+c,f+g,u>6.2?d+c<0?i:r:p||x?s:e,p||x?.35:.04,0)}},o=[[0,0,0],[-7,-5,-3],[7,-5,-3],[-3,7,-5],[9,5,-6],[-11,3,-6],[0,-10,-5]];for(let l=Math.min(n,o.length)-1;l>=0;l--)a(...o[l]);return t.pack()}function Fh(n){let t=[];for(let e=0;e<n;e++){let i=gn()*6.283,s=gn()*150-20,r=16+gn()*70;t.push({x:Math.cos(i)*r,y:s,z:Math.sin(i)*r,c:[.6,.85,1],e:1,p:0,s:.55,ao:0})}return{cell:.0875,v:t}}function Oh(n){let t=[];for(let e=0;e<n;e++)t.push({x:(gn()-.5)*140,y:(gn()-.5)*60+10,z:-gn()*60,c:[.8,.9,1],e:1,p:0,s:.6,ao:0});return{cell:1,v:t}}var Rl=(()=>{let n=[],t=[],e=[],i=[];return[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach((r,a)=>{let o=r[0]?[0,0,-r[0]]:[r[1]?1:r[2],0,0],l=[r[1]*o[2]-r[2]*o[1],r[2]*o[0]-r[0]*o[2],r[0]*o[1]-r[1]*o[0]];for(let[h,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=[0,1,2].map(c=>(r[c]+o[c]*h+l[c]*f)*.5);n.push(...d),t.push(...r),e.push((d[0]>0?1:0)+(d[1]>0?2:0)+(d[2]>0?4:0))}i.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3)}),{p:n,n:t,c:e,ix:i}})(),H_=`precision highp float;precision highp int;
in vec3 position,normal;in float cid;
in vec4 pA,cA,pB,cB;in vec4 mA,mB; // p: xyz+\u0447\u0430\u0441\u0442\u044C, c: rgb+\u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435, m: \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435, \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0435, \u043F\u043E\u0440\u044F\u0434\u043E\u043A, \u0440\u0430\u0437\u043C\u0435\u0440
uniform vec3 uCam;uniform mat4 viewMatrix,projectionMatrix;uniform mat4 uPartA[9],uPartB[9];uniform mat4 uMA,uMB;uniform float uMix,uTime,uKA,uKB,uSpread,uChaos,uVisA,uVisB,uCellA,uCellB,uOpen;uniform vec3 uVia;
out vec3 vC,vN,vP;out float vE,vA,vHot;
${Oi}
vec3 kindAnim(float kind,vec3 p,float part,float t){
 if(kind<.5)return p;
 if(kind<1.5){// \u043A\u0440\u044B\u043B\u044C\u044F: \u0432\u0437\u043C\u0430\u0445 \u043E\u0442 \u043A\u043E\u0440\u043D\u044F
  if(part<2.5&&part>.5||part>1.5&&part<3.5){float s=part<2.5?-1.:1.;if(part>1.5){float d=abs(p.x);float a=sin(t*1.7-d*.035)*.24+.06;float x=p.x,z=p.z;p.x=x*cos(a*.9)-0.*z;p.z=z-d*sin(a)*.9;p.y+=d*sin(t*1.7-d*.05)*.07;}}
  if(part>.5&&part<1.5)p*=1.+.07*sin(t*3.4);if(part>3.5&&part<4.5){p.x+=sin(t*2.2+p.y*.14)*(-7.-p.y)*.10;p.z+=cos(t*1.8+p.y*.12)*(-7.-p.y)*.08;}return p;}
 if(kind<2.5){p.y+=sin(p.x*.16+t*2.1)*1.3;p.x+=sin(p.y*.14-t*1.7)*1.1;p.z+=cos(p.y*.16+t*1.9)*1.0;return p;}
 if(kind<3.5){float w=p.y+17.;float a=sin(t*1.25)*.055;p.x+=sin(t*1.25)*w*.055;p.z+=cos(t*.9)*w*.025;if(part<1.5&&part>.5){vec2 q=p.xy-vec2(0.,10.);p.xy=q*(1.+.018*sin(t*2.5))+vec2(0.,10.);}return p;}
 if(kind<4.5){float y=(p.y+17.)/36.;float a=t*(3.4-2.1*y);float c=cos(a),s=sin(a);p.xz=mat2(c,s,-s,c)*p.xz;p.x+=sin(t*1.1+y*3.)*2.6*y;p.z+=cos(t*.9+y*2.6)*1.8*y;return p;}
 if(kind<5.5){if(part>.5){p.yz-=vec2(2.,-7.);float a=-uOpen*1.75;p.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*p.yz;p.yz+=vec2(2.,-7.);}return p;}
 return p;}
vec3 kindNorm(float kind,vec3 n,float part,float t,vec3 p){if(kind>3.5&&kind<4.5){float y=(p.y+17.)/36.;float a=t*(3.4-2.1*y);n.xz=mat2(cos(a),sin(a),-sin(a),cos(a))*n.xz;}if(kind>4.5&&kind<5.5&&part>.5){float a=-uOpen*1.75;n.yz=mat2(cos(a),sin(a),-sin(a),cos(a))*n.yz;}return n;}
mat3 rot(vec3 a){vec3 s=sin(a),c=cos(a);return mat3(c.y*c.z,c.y*s.z,-s.y,s.x*s.y*c.z-c.x*s.z,s.x*s.y*s.z+c.x*c.z,s.x*c.y,c.x*s.y*c.z+s.x*s.z,c.x*s.y*s.z-s.x*c.z,c.x*c.y);}
void main(){float r=mA.y;float dl=mix(r,mB.z,.72)*uSpread;float k=clamp(uMix*(1.+uSpread)-dl,0.,1.);
 float e=k*k*(3.-2.*k);
 vec3 a0=kindAnim(uKA,pA.xyz,pA.w,uTime),b0=kindAnim(uKB,pB.xyz,pB.w,uTime);
 mat4 MA=uMA*uPartA[int(pA.w+.5)],MB=uMB*uPartB[int(pB.w+.5)];
 float air=sin(3.14159*k);
 float sa=uCellA*mA.w,sb=uCellB*mB.w;float sc=mix(sa*uVisA,sb*uVisB,e);if(mA.w<.01)sc*=smoothstep(.0,.35,k);if(mB.w<.01)sc*=1.-smoothstep(.55,1.,k);
 mat3 R=rot(vec3(r*17.,r*29.+1.,r*11.)*air*1.3+air*vec3(uTime*2.,uTime*1.4,0.)*(r-.5));
 vec3 lp=R*(position*mix(1.03,.92,air));
 vec3 nA=mat3(MA)*(R*kindNorm(uKA,normal,pA.w,uTime,pA.xyz)),nB=mat3(MB)*(R*kindNorm(uKB,normal,pB.w,uTime,pB.xyz));
 vec3 lA=kindNorm(uKA,lp,pA.w,uTime,pA.xyz),lB=kindNorm(uKB,lp,pB.w,uTime,pB.xyz);
 vec3 wA=(MA*vec4(a0*uCellA,1.)).xyz,wB=(MB*vec4(b0*uCellB,1.)).xyz;
 vec3 P=mix(wA,wB,e);
 // \u0432 \u043F\u043E\u043B\u0451\u0442\u0435 \u043A\u0443\u0431\u0438\u043A\u0438 \u0437\u0430\u043A\u0440\u0443\u0447\u0438\u0432\u0430\u044E\u0442\u0441\u044F \u0432\u043E\u043A\u0440\u0443\u0433 \u043F\u0443\u0442\u0438
 float an=r*6.283+uTime*1.6+k*7.;float rad=air*uChaos*(.35+1.1*fract(r*57.3));vec3 dir=normalize(wB-wA+vec3(.001,.6,.001));vec3 u=normalize(cross(dir,vec3(.13,.2,1.))),v=cross(dir,u);
 P+=(u*cos(an)+v*sin(an))*rad+uVia*air+vec3(sin(uTime+r*40.),cos(uTime*1.2+r*50.),sin(uTime*.8+r*33.))*air*uChaos*.16;
 sc*=mix(1.,smoothstep(3.,15.,length(P-uCam)),clamp(air*3.,0.,1.));
 vec3 off=mix(mat3(MA)*lA,mat3(MB)*lB,e)*sc*(1.+air*.25);
 P+=off;vP=P;vN=normalize(mix(nA,nB,e));vC=mix(cA.rgb,cB.rgb,e);vE=mix(cA.a,cB.a,e);vHot=air;
 float sh=pow(4.,cid);float oa=mod(floor(mA.x/sh),4.),ob=mod(floor(mB.x/sh),4.);vA=1.-mix(oa,ob,e)*.20*(1.-air);
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);if(sc<.0005)gl_Position=vec4(2.,2.,2.,1.);}`,V_=`precision highp float;in vec3 vC,vN,vP;in float vE,vA,vHot;uniform vec3 uCam,uKey,uFill,uRimL,uRimR,uHot;uniform float uPower,uGlow,uFade,uOut;out vec4 o;
void main(){vec3 n=normalize(vN);vec3 v=normalize(uCam-vP);vec3 al=vC*vC;
 float kd=max(0.,dot(n,normalize(vec3(-.35,.75,.75))));float side=smoothstep(-.6,.6,n.x);
 vec3 li=uFill*(.62+.38*n.y)+uKey*kd;float rim=pow(1.-max(0.,dot(n,v)),2.6);
 vec3 rl=mix(uRimL,uRimR,side);li+=rl*(max(0.,-n.x)*(1.-side)+max(0.,n.x)*side)*.55;
 vec3 c=al*li*vA*vA+al*rl*rim*.8+al*max(0.,-n.z)*vec3(.5,1.1,1.6)*uPower*.8;
 c+=al*vE*1.25*uGlow;c=mix(c,uHot*(.55+.8*al),clamp(vHot*1.15,0.,1.)*.62);if(uOut>.5){c=c/(1.+c*.28);c=pow(clamp(c,0.,1.),vec3(1./2.2));}o=vec4(c*uFade,1.);}`,Cl={static:0,wings:1,dragon:2,flower:3,tornado:4,chest:5},ls=class{constructor(t,e={}){this.max=t;let i=this.g=new Qi;i.setAttribute("position",new Ie(Rl.p,3)),i.setAttribute("normal",new Ie(Rl.n,3)),i.setAttribute("cid",new Ie(Rl.c,1)),i.setIndex(Rl.ix),i.instanceCount=t,this.at={};for(let a of["pA","cA","mA","pB","cB","mB"]){let o=new Ri(new Float32Array(t*4),4);o.setUsage(Xc),i.setAttribute(a,o),this.at[a]=o}let s=()=>Array.from({length:9},()=>new ie);this.u={...Te,uPartA:{value:s()},uPartB:{value:s()},uMA:{value:new ie},uMB:{value:new ie},uMix:{value:1},uKA:{value:0},uKB:{value:0},uSpread:{value:1.2},uChaos:{value:3},uVisA:{value:1},uVisB:{value:1},uCellA:{value:1},uCellB:{value:1},uOpen:{value:0},uVia:{value:new G},uKey:{value:new Nt(.78,.8,.9)},uFill:{value:new Nt(.24,.3,.46)},uRimL:{value:new Nt(1.3,.8,.36)},uRimR:{value:new Nt(1.7,.36,.14)},uHot:{value:new Nt(.42,.95,1.5)},uGlow:{value:1},uFade:{value:1},uOut:{value:0}},this.mesh=new Se(i,new an({glslVersion:mn,vertexShader:H_,fragmentShader:V_,uniforms:this.u})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.rand=new Float32Array(t);let r=1;for(let a=0;a<t;a++)r=r*16807%2147483647,this.rand[a]=r/2147483647;this.dust(0),this.dust(1)}dust(t){this.fill(t,{cell:.09,v:[]},{kind:0})}fill(t,e,i={}){let s=t?"B":"A",r=this.at["p"+s],a=this.at["c"+s],o=this.at["m"+s],l=e.v.length,h=1e9,f=-1e9;for(let c of e.v)c.y<h&&(h=c.y),c.y>f&&(f=c.y);let d=f-h||1;for(let c=0;c<this.max;c++){let u=c<l,p=l?e.v[u?c:c*7919%l]:{x:0,y:0,z:0,c:[1,1,1],e:1,p:0,ao:0};r.array.set([p.x,p.y,p.z,p.p],c*4),a.array.set([p.c[0],p.c[1],p.c[2],p.e],c*4),o.array.set([p.ao||0,this.rand[c],(p.y-h)/d,u?p.s||1:0],c*4)}r.needsUpdate=a.needsUpdate=o.needsUpdate=!0,this.u["uCell"+s].value=e.cell,this.u["uK"+s].value=i.kind||0,this["shape"+s]=e}swap(){for(let e of["p","c","m"])this.at[e+"A"].array.set(this.at[e+"B"].array),this.at[e+"A"].needsUpdate=!0;let t=this.u;t.uCellA.value=t.uCellB.value,t.uKA.value=t.uKB.value,t.uMA.value.copy(t.uMB.value),t.uVisA.value=t.uVisB.value;for(let e=0;e<9;e++)t.uPartA.value[e].copy(t.uPartB.value[e]);this.shapeA=this.shapeB}},tp=ie;var Kd=new tp,Qd=new tp,jd=new qn,_i=(n,t,e,i,s,r,a,o)=>(jd.set(s,r,a,"ZYX"),n.makeRotationFromEuler(jd),Kd.makeTranslation(t*o,e*o,i*o),Qd.makeTranslation(-t*o,-e*o,-i*o),n.premultiply(Kd).multiply(Qd));function ea(n,t,e,i={}){let s=i.float??1,r=Math.sin(t*1.3),a=Math.sin(t*1.3+1.1),o=i.stand||0;return _i(n[0],0,12,0,.04*r*s,0,0,e),_i(n[1],0,24,0,-.1*s+.05*a,(i.look||0)+Math.sin(t*.5)*.1,.03*r,e),n[1].premultiply(n[0]),_i(n[2],-4,22,0,-.12*s+.08*a,0,-(.5*s+.12*o)-.06*r,e),n[2].premultiply(n[0]),_i(n[3],4,22,0,.06*s-.08*r,0,.42*s+.1*o+.06*a,e),n[3].premultiply(n[0]),_i(n[4],-2,12,0,.16*s+.08*r,0,-.07*s,e),_i(n[5],2,12,0,-.1*s-.08*a,0,.09*s,e),_i(n[6],0,23,-3,.42*s+.16+.1*Math.sin(t*1.7),0,.05*Math.sin(t*.9),e),n[6].premultiply(n[0]),_i(n[7],-6.5,13,1,.05,0,.5*s+.02*r,e),n[7].premultiply(n[2]),_i(n[8],5.5,13,2,-.35*s,0,-.1*s,e),n[8].premultiply(n[3]),n}var hn=[{id:"hero",p:[.5,10.9,49.2],l:[.5,12.7,20],f:54,s:"hero",power:1,open:1},{id:"fate",p:[.5,20,36],l:[.5,18.5,4],f:56,s:"wings",at:[.5,22.2,8],am:[.5,25,4],power:.8,open:.55},{id:"realm",p:[-6,58,74],l:[2,27,-12],f:58,s:null,power:1,open:1},{id:"guild",p:[6,18.5,33],l:[4,20,-2],f:54,s:"emblem",at:[12,20.5,9],am:[2.5,29.5,6],ak:.5,power:.7,open:.6},{id:"path",p:[-24,15,6],l:[-46,22,-30],f:58,s:null,power:.8,open:.8,dim:.12},{id:"elements",p:[-3,20,36],l:[0,20.5,0],f:56,s:"phoenix",at:[9.5,21,8],am:[0,33.5,4],ak:.5,power:.7,open:.35},{id:"world",p:[26,30,24],l:[47,33,-42],f:58,s:null,power:.8,open:.8,dim:.6},{id:"shop",p:[0,84,70],l:[0,72,-60],f:58,s:null,power:.12,open:.3,dim:.84},{id:"dawn",p:[2.6,11.6,33.2],l:[-3,14.2,70],lm:[-3,3,70],f:58,s:"hero",power:.5,open:1,dawn:1}];var ir=G,yi=n=>(n=Math.max(0,Math.min(1,n)),n*n*(3-2*n)),Rn=(n,t,e)=>n+(t-n)*e;async function ep(n,t){let e=new zs({canvas:n,antialias:!1,powerPreference:"high-performance"});e.autoClear=!1;let i=t.phone,s=Math.min(devicePixelRatio||1,i?1.25:1.5),r=new wl(e,{msaa:i?2:4,bloom:i?5:6}),a=new hi,o=new Oe(54,1,.1,900),[l,h]=await Promise.all([Ch(i?"world/world-m.bin":"world/world.bin",t.progress),Ch("world/blocks.bin")]),f=Xd(l,Wd(h));a.add(f.group,qd());let d=f.head.gate,c=f.head.hero,u=Yd(d),p=El(d[0],d[2],d[1]+18,135,1.7,[.55,1.25,1.9],1),x=El(d[0],d[2],d[1]+18,135,4.2,[.12,.32,.55],.8),g=El(c[0],c[2],8.9,125,2.1,[.8,1.7,2.4],0);a.add(u,p,x,g);let m=new Ir,_=St=>{let st=m.load("world/circle_"+St+".png");return st.colorSpace=Fe,st},b=(St,st,at,rt,ne)=>{let Et=Ih(_(St),st,at,rt);return Et.rotation.x=-Math.PI/2,Et.position.set(...ne),a.add(Et),Et},T=b("air",6.2,[.5,1.1,1.6],.3,[c[0],9.06,c[2]]),E=b("water",13.2,[.45,.9,1.5],.28,[d[0],12.08,d[2]]),w={fire:["phoenix",[2,.75,.25]],water:["dragon",[.35,.95,2]],earth:["flower",[1.5,1.15,.35]],air:["tornado",[1,1.6,1.8]]},v={};for(let St in w){let st=Ih(_(St),7.4,w[St][1],.03);st.frustumCulled=!1,a.add(st),v[St]=st}let M=$d(i?1100:2600,c,d);a.add(M);let I=new ls(2700);a.add(I.mesh);let R={},L=St=>R[St]||(R[St]=St==="column"?Fh(2700):St?Al[St]():{cell:.3,v:[]}),N=St=>Cl[{phoenix:"wings"}[St]||St]||0,P=()=>o.aspect<.95,U=(St,st,at)=>{if(st==="hero"||st==="column"){St.makeTranslation(c[0],c[1]+.4,c[2]);return}let rt=(P()?at.am:at.at)||[.5,24,6];St.makeTranslation(...rt);let ne=(P()?at.ak||.62:1)*(st==="dragon"?.86:st==="tornado"?.8:st==="flower"?.86:1);St.multiply(new ie().makeScale(ne,ne,ne)),(st==="flower"||st==="emblem")&&St.multiply(new ie().makeRotationY(-.28))},O={n:"column",key:hn[0]},W=O,B=1,Z=1.7,H=!1;I.fill(0,L("column")),U(I.u.uMA.value,"column",hn[0]),I.fill(1,L("hero")),U(I.u.uMB.value,"hero",hn[0]),I.u.uMix.value=0;let K=new ls(1250);a.add(K.mesh);let ct=0,vt=()=>{let St=P(),st=St?2:1;if(st!==ct){ct=st;let y=Lh(St?["REBORN","WIZ"]:["REBORNWIZ"]);K.fill(1,y),K.fill(0,Oh(1250)),K.info=y}let at=15.2,rt=at*Math.tan(Dt(hn[0])*Math.PI/360)*o.aspect,Et=Math.min(15.5,rt*2*(St?.8:.76))/K.info.w,A=11.84+at*Math.tan(Dt(hn[0])*Math.PI/360)*.8;K.u.uMB.value.makeTranslation(.5,A-K.info.h*Et,34).multiply(new ie().makeScale(Et,Et,Et)),K.u.uMA.value.copy(K.u.uMB.value)};K.u.uMix.value=0,K.u.uSpread.value=1.4,K.u.uChaos.value=2;let Dt=St=>P()?Math.min(82,St.f*1.28):St.f;function Y(){let St=n.clientWidth,st=n.clientHeight;e.setPixelRatio(1),e.setSize(Math.round(St*s),Math.round(st*s),!1),o.aspect=St/st,r.size(Math.round(St*s),Math.round(st*s)),vt(),U(I.u.uMB.value,O.n==="column"?"hero":O.n,O.key)}let z={s:0,ts:0,nr:0,fly:null,mx:0,my:0,fate:0,fateT:0,el:"fire",born:0,bornT:-1,dead:1,flash:0,warp:0,still:t.still,paused:!1};Y(),addEventListener("resize",Y);let xt=new ir,At=new ir,ft=new ir,Bt=new ir,ce=new ir,Rt=St=>hn[Math.max(0,Math.min(hn.length-1,St))],Jt=(St,st,at,rt)=>{let ne=P()?j=>j[St+"m"]||j[St]:j=>j[St],Et=ne(Rt(st-1)),Ot=ne(Rt(st)),A=ne(Rt(st+1)),y=ne(Rt(st+2)),k=.35;for(let j=0;j<3;j++){let tt=(A[j]-Et[j])*k,ot=(y[j]-Ot[j])*k,ht=at*at,J=ht*at;rt.setComponent(j,(2*J-3*ht+1)*Ot[j]+(J-2*ht+at)*tt+(-2*J+3*ht)*A[j]+(J-ht)*ot)}},Wt={power:.12,open:0,dim:0,dawn:0},qt=0,fe=0,_e=0,He=0,he=0,sn=54,ye=new ir,De=new Sn,Ye=(St,st,at)=>{W={n:St,key:st,dur:at}};function rn(St){if(!z.born)return;let st=I.u;if(H&&(B+=St/Z,st.uMix.value=Math.min(1,B),B>=1&&(H=!1)),!H&&(W.n!==O.n||W.key!==O.key)){let at=O;I.swap(),O=W,I.fill(1,L(O.n),{kind:N(O.n)}),O.n?U(st.uMB.value,O.n,O.key):st.uMB.value.copy(st.uMA.value),st.uMix.value=0,B=0,Z=O.dur||1.6,st.uChaos.value=O.n&&at.n?4:2.4,st.uVia.value.set(0,3,-8),st.uSpread.value=1,H=!0,z.still&&(B=1,st.uMix.value=1,H=!1)}if(O.n==="hero"||!z.once)ea(st.uPartB.value,z.t,.0875);else for(let at=0;at<9;at++)st.uPartB.value[at].identity();if(O.n!=="hero"&&!H)for(let at=0;at<9;at++)st.uPartA.value[at].identity()}function F(St){let st=St/1e3,at=Math.min(.05,st-qt||.016);qt=st,z.t=st,Te.uTime.value=st%3600;let rt=Math.floor(z.s),ne=z.s-rt;Jt("p",rt,yi(ne),xt),Jt("l",rt,yi(ne),At);let Et=Rt(rt),Ot=Rt(rt+1),A=yi(ne),y=Rn(Dt(Et),Dt(Ot),A);z.fateT+=(z.fate-z.fateT)*Math.min(1,at*2.2);let k=Math.max(0,1-Math.abs(z.s-1)*1.6),j=z.fateT*k;if(Math.abs(j)>.001){Bt.set(j<0?-13:17,j<0?18:22,j<0?20:16),ce.set(j<0?-40:44,j<0?21:29,-30);let nt=yi(Math.abs(j))*.86;xt.lerp(Bt,nt),At.lerp(ce,nt)}let tt=0,ot=z.still||!t.top?1:z.born?yi(yi((st-z.bornT-.25)/2.7)):0;He+=(z.mx-He)*Math.min(1,at*3),he+=(z.my-he)*Math.min(1,at*3);let ht=z.still?0:1;if(o.position.copy(xt),o.lookAt(At),o.translateX((He*1.1+Math.sin(st*.35)*.18)*ht*(1+z.s*.25)),o.translateY((-he*.6+Math.sin(st*.5)*.1)*ht),o.lookAt(At),o.rotateZ(tt),ot<1&&z.s<.6){let nt=Math.tan(y*Math.PI/360),bt=n.clientWidth,et=n.clientHeight,Ut=Math.min(bt*.4,et*.335)/(et/2),wt=6.2/(Ut*nt),dt=1-ot;ye.set(c[0],c[1]+wt,c[2]+.06*nt*wt),De.setFromAxisAngle(ft.set(1,0,0),-Math.PI/2),z.fly||(o.position.lerpVectors(ye,o.position.clone(),ot),o.position.z+=Math.sin(Math.PI*ot)*5,o.quaternion.slerpQuaternions(De,o.quaternion.clone(),Math.pow(ot,.85)),o.rotateZ(dt*dt*0))}if(z.fly){let nt=z.fly;nt.t0<0&&(nt.t0=st-at);let bt=Math.min(1,(st-nt.t0)/nt.dur),et=bt<.5?4*bt*bt*bt:1-Math.pow(2-2*bt,3)/2,Ut=Math.sin(Math.PI*et);o.position.lerpVectors(ye,ft.copy(o.position),et),o.position.y+=Ut*nt.arc,o.quaternion.slerpQuaternions(De,o.quaternion.clone(),et),y=Rn(nt.fov,y,et)+Ut*nt.zoom,bt>=1&&(z.fly=null)}sn=y,o.fov=y,o.updateProjectionMatrix(),o.updateMatrixWorld();let J=(nt,bt)=>Rn(Et[nt]??bt,Ot[nt]??bt,A),Q=z.born?1:0,ut=Math.min(1,at*(z.born?1.8:6));Wt.power+=((Q?J("power",1):.12)-Wt.power)*ut,Wt.open+=((Q?J("open",1):0)-Wt.open)*ut,Wt.dim+=(J("dim",0)-Wt.dim)*Math.min(1,at*(z.fly?2.6:5)),Wt.dawn+=(J("dawn",0)-Wt.dawn)*Math.min(1,at*(z.fly?3.5:12)),z.ts+=(z.s-z.ts)*Math.min(1,at*(z.fly?4:14)),z.nr+=(k-z.nr)*Math.min(1,at*5);let yt=z.fateT*z.nr;Te.uPower.value=Wt.power,u.material.uniforms.uOpen.value=Wt.open;let C=Wt.power*(1-Wt.dim);p.material.uniforms.uK.value=C,x.material.uniforms.uK.value=C*.8,Te.uDawn.value=Wt.dawn;let $=Wt.dawn;Te.uDir.value.setRGB(Rn(.34,1.5,$),Rn(.42,.86,$),Rn(.72,.42,$)),Te.uSky.value.setRGB(Rn(.2,.42,$),Rn(.27,.36,$),Rn(.54,.55,$)),Te.uZen.value.setRGB(Rn(.01,.07,$),Rn(.02,.13,$),Rn(.075,.34,$));let it=[1+.16*Math.max(0,yt),1-.1*Math.max(0,yt),1-.16*Math.max(0,yt)];if(yt<0&&(it[0]=1+.1*-yt,it[1]=1+.05*-yt,it[2]=1-.12*-yt),Te.uTint.value.setRGB(...it),Te.uSide.value=yt*1.4,z.dead=0,T.material.uniforms.uK.value=.3+(z.born?1.5*Math.exp(-(st-z.bornT)*1.1):1.5),z.flash*=Math.pow(.1,at),z.flash<.004&&(z.flash=0),z.warp*=Math.pow(.05,at),r.u.uDead.value=z.dead,r.u.uFlash.value=z.flash,r.u.uWarp.value=z.still?0:z.warp,r.u.uDim.value=Wt.dim,r.u.uTime.value=st,r.u.uExp.value=z.born?1.12:.8,z.bornT>=0){let nt=st-z.bornT;if(g.material.uniforms.uK.value=Math.max(0,nt<.9?0:nt<1.5?yi((nt-.9)/.6)*.34:.34*Math.exp(-(nt-1.5)*1.1)),!z.once){let Ut=I.u;Ut.uChaos.value=1.6,Ut.uSpread.value=1.5,Ut.uMix.value=z.still?1:Math.min(1,Math.max(0,(nt-.15)/3.1)),Ut.uMix.value>=1&&(z.once=1,O={n:"hero",key:hn[0]},W.n==="column"&&(W=O))}let bt=z.still?1:yi((nt-1)/2),et=1-yi((z.ts-.05)*2.4);K.u.uMix.value=Math.min(bt,et),K.u.uVisA.value=0,K.mesh.visible=z.ts<.6}z.once?rn(at):z.born&&ea(I.u.uPartB.value,st,.0875),T.rotation.z=st*.12,E.rotation.z=-st*.05;let lt=hn.findIndex(nt=>nt.id==="elements"),pt=Math.max(0,1-Math.abs(z.s-lt)*1.8);for(let nt in v){let bt=v[nt],et=(nt===z.el?1:0)*pt*.55,Ut=bt.material.uniforms.uK;Ut.value+=(et-Ut.value)*Math.min(1,at*3),bt.visible=Ut.value>.004;let wt=hn[lt],dt=P()?wt.am:wt.at;bt.position.set(dt[0],dt[1],dt[2]-4.5),bt.rotation.z=st*.18;let Yt=P()?wt.ak:1;bt.scale.set(Yt,Yt,Yt)}if(Te.uCam.value.copy(o.position),M.material.uniforms.uPx.value=n.height/2/Math.tan(y*Math.PI/360),r.render(a,o),!z.fixed&&z.once){let nt=st-(z.pt||st);z.pt=st,nt>.03?fe++:nt>0&&(fe=Math.max(0,fe-.5)),fe>45&&s>.62&&!z.fly&&(s=Math.max(.6,s*.82),fe=0,Y())}}return{st:z,frame:F,size:Y,fly(St){if(z.still||!z.born)return 0;let st=Rt(St),at=o.position.distanceTo(ft.set(...st.p));ye.copy(o.position),De.copy(o.quaternion);let rt=Math.min(1.55,1.15+at*.006);return z.fly={t0:-1,dur:rt,fov:sn,arc:Math.min(5,at*.07),zoom:Math.min(7,2+at*.08)},z.warp=Math.max(z.warp,.3),z.s=St,rt},async prepare(){let St=()=>new Promise(at=>setTimeout(at,40)),st=at=>Promise.race([at,new Promise(rt=>setTimeout(rt,4e3))]);e.setRenderTarget(r.rt);for(let at of[...a.children]){if(!at.isObject3D)continue;let rt=at.visible;at.visible=!0,await st(e.compileAsync(at,o,a)),at.visible=rt,await St(),e.setRenderTarget(r.rt)}for(let[at,rt]of[[r.down,r.rt],[r.up,r.rt],[r.fin,null]])r.m.material=at,e.setRenderTarget(rt),await st(e.compileAsync(r.sc,r.cam));e.setRenderTarget(null)},warm(){for(let at in v)e.initTexture(v[at].material.uniforms.tC.value);for(let at in v)v[at].visible=!0;e.compile(a,o);let St=["wings","emblem",...Object.values(w).map(at=>at[0])],st=()=>{let at=St.shift();at&&(L(at),setTimeout(st,120))};st()},post:r,KEYS:hn,EL:w,reborn(){z.born||(z.born=1,z.bornT=qt,z.flash=z.still||!t.top?0:.55,z.warp=.5)},section(St){let st=hn[St],at=st.id==="elements"?w[z.el][0]:st.s;(W.n!==at||W.key!==st)&&Ye(at,st,st.id==="dawn"||st.id==="hero"?2:1.6)},element(St){z.el=St;let st=hn.find(at=>at.id==="elements");W.key===st&&Ye(w[St][0],st,1.5)},fate(St){z.fate=St,z.still||(z.warp=.5)},calls:()=>e.info}}var Bn,rr=[],sr=new Oe(30,1,.1,100);function ip(){if(!Bn)try{Bn=new zs({antialias:!0,alpha:!0,premultipliedAlpha:!0}),Bn.setPixelRatio(1),Bn.setClearColor(0,0)}catch{Bn=null}}var np=new IntersectionObserver(n=>n.forEach(t=>{let e=rr.find(i=>i.cv===t.target);e&&(e.on=t.isIntersecting)}),{rootMargin:"80px"});function Pl(n,t,e){let i=new ls(Math.max(1,t.v.length));i.fill(1,t,{kind:e.kind||0});for(let h in i.u)["uCam","uPower","uTime"].includes(h)&&(i.u[h]={value:h==="uCam"?new G(0,0,10):0});i.mesh.material.uniforms=i.u,i.u.uPower.value=.35,i.u.uOut.value=1,i.u.uKey.value.setRGB(1,1,1.05),i.u.uFill.value.setRGB(.42,.46,.6);let s=new hi;s.add(i.mesh);let r=[1e9,1e9],a=[-1e9,-1e9];for(let h of t.v)r=[Math.min(r[0],h.x),Math.min(r[1],h.y)],a=[Math.max(a[0],h.x),Math.max(a[1],h.y)];let o={cv:n,s:i,sc:s,o:e,cx:(r[0]+a[0])/2*t.cell,cy:(r[1]+a[1])/2*t.cell,sz:Math.max(a[0]-r[0],a[1]-r[1])*t.cell,...e.frame||{},on:!1,spin:0,hover:!1,open:0,ph:Math.random()*6,fresh:1};rr=rr.filter(h=>h.cv===n?(h.s.g.dispose(),h.s.mesh.material.dispose(),!1):h.cv.isConnected),rr.push(o),np.unobserve(n),np.observe(n);let l=n.closest("[data-tilt]")||n;return l.onpointerenter=()=>o.hover=!0,l.onpointerleave=()=>o.hover=!1,o}var sp=(n,t,e,i)=>Pl(n,Ph({kind:t,rank:e,lv:i}),{hero:!0,fit:1.04,frame:{cx:-.04,cy:21.5*.0875,sz:51*.0875}}),zh=(n,t)=>{let e=Dh();if(t)for(let i of e.v){let[s,r,a]=i.c;a>r*1.1&&s>r&&(i.c=[r*.5,(s+r)*.62,Math.min(1,a*1.45)])}return Pl(n,e,{kind:Cl.chest,fit:1.5,tilt:.32,yaw:-.5})},Bh={};async function Ll(n,t,e){let i=t+(e||"");Bh[i]||(Bh[i]=new Promise((r,a)=>{let o=new Image;o.onload=()=>{let l=o.width,h=o.height,f=document.createElement("canvas");f.width=l,f.height=h;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(o,0,0),r(Nh(d.getImageData(0,0,l,h).data,l,h,e))},o.onerror=a,o.src="icons/"+t+".png"}));let s=await Bh[i];if(n.isConnected)return Pl(n,s,{fit:1.35})}var rp=(n,t)=>Pl(n,Uh(t),{fit:1.3}),Il=0;function ap(){if(!Bn)return;let n=[...rr],t=()=>{let e=n.shift();e&&(e.cv.isConnected&&lp(e,Il,.03),setTimeout(t,90))};t()}function op(n,t){if(!Bn||n-Il<.03)return;let e=Math.min(.1,n-Il);Il=n;let i=0;for(let s of rr)!s.on||!s.cv.isConnected||t&&!s.fresh||s.fresh&&!t&&i++||lp(s,n,e)}function lp(n,t,e){n.fresh=0;let i=n.cv.clientWidth,s=n.cv.clientHeight;if(!i)return;let r=Math.min(devicePixelRatio||1,1.75),a=Math.round(i*r),o=Math.round(s*r);(n.cv.width!==a||n.cv.height!==o)&&(n.cv.width=a,n.cv.height=o);let l=Bn.getSize(new $t);(l.x!==a||l.y!==o)&&Bn.setSize(a,o,!1),sr.aspect=a/o;let h=n.sz*n.o.fit/2/Math.tan(15*Math.PI/180);sr.position.set(0,0,h/Math.min(1,sr.aspect*(n.o.hero?1.12:1))),sr.updateProjectionMatrix(),n.s.u.uCam.value.copy(sr.position),n.s.u.uTime.value=t,n.spin+=e*(n.hover?3.4:0),n.hover||(n.spin*=Math.pow(.02,e));let f=(n.o.yaw||0)+(n.o.hero?-.28+Math.sin(t*.6+n.ph)*.22:Math.sin(t*.9+n.ph)*.5)+n.spin,d=n.s.u.uMB.value;d.makeRotationY(f),d.premultiply(new ie().makeRotationX(n.o.tilt||.1)),d.multiply(new ie().makeTranslation(-n.cx,-n.cy+Math.sin(t*1.4+n.ph)*n.sz*.012,0)),n.o.hero&&ea(n.s.u.uPartB.value,t+n.ph,n.s.shapeB.cell,{float:.45}),n.s.u.uOpen.value+=((n.open||0)-n.s.u.uOpen.value)*Math.min(1,e*7),Bn.render(n.sc,sr);let c=n.cv.getContext("2d");c.clearRect(0,0,a,o),c.drawImage(Bn.domElement,0,0)}var kh={fire:[[0,"\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[1,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440"],[2,"\u0423\u0433\u043E\u043B\u044C\u043A\u0438"],[3,"\u041E\u0433\u043D\u0435\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C"],[4,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u0438\u0441\u043A\u0440\u044B"],[5,"\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0432\u0441\u043F\u044B\u0448\u043A\u0430"],[6,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434"],[7,"\u0421\u0442\u043E\u043B\u0431 \u043F\u043B\u0430\u043C\u0435\u043D\u0438"],[8,"\u041E\u0433\u043D\u0435\u043D\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435"],[9,"\u0421\u0444\u0435\u0440\u0430 \u043E\u0433\u043D\u044F"],[10,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0432\u0443\u043B\u043A\u0430\u043D"],[11,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u0445\u043B\u044B\u0441\u0442\u044B"],[12,"\u041B\u0430\u0432\u043E\u0432\u0430\u044F \u0432\u043E\u043B\u043D\u0430"],[13,"\u0418\u043D\u0444\u0435\u0440\u043D\u043E"],[14,"\u041B\u0430\u0432\u043E\u0432\u044B\u0439 \u0444\u0435\u043D\u0438\u043A\u0441"],[15,"\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u0412\u0435\u043D\u0435\u0440\u044B"],[16,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0430\u0434"],[17,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u044B\u0436\u043E\u043A"],[18,"\u0422\u0451\u043F\u043B\u044B\u0439 \u043F\u0440\u0438\u0451\u043C"]],water:[[19,"\u0412\u043E\u0434\u044F\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[20,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0440\u0435\u0437"],[21,"\u041F\u0440\u043E\u043C\u043E\u043A\u0448\u0438\u0439 \u0433\u0440\u0443\u0437"],[22,"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0448\u0438\u043F"],[23,"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u044B\u0439 \u043F\u043E\u0442\u043E\u043A"],[24,"\u0421\u0442\u043E\u0439\u043A\u0430 \u043E\u0441\u044C\u043C\u0438\u043D\u043E\u0433\u0430"],[25,"\u0412\u043E\u0434\u044F\u043D\u043E\u0435 \u0449\u0443\u043F\u0430\u043B\u044C\u0446\u0435"],[26,"\u041E\u0431\u043B\u0435\u0434\u0435\u043D\u0435\u043D\u0438\u0435"],[27,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0431"],[28,"\u041C\u043E\u043A\u0440\u044B\u0439 \u043F\u043E\u043B"],[29,"\u041C\u043E\u0440\u043E\u0437\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435"],[30,"\u0412\u043E\u0434\u044F\u043D\u0430\u044F \u0441\u0444\u0435\u0440\u0430"],[31,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0434\u0440\u0430\u043A\u043E\u043D"],[32,"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442"],[33,"\u0425\u0432\u043E\u0441\u0442 \u043F\u0430\u0432\u043B\u0438\u043D\u0430"],[34,"\u041C\u0430\u0441\u0441\u043E\u0432\u0430\u044F \u0437\u0430\u043C\u043E\u0440\u043E\u0437\u043A\u0430"],[35,"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u0430\u044F \u0432\u043E\u043B\u043D\u0430"],[36,"\u041A\u0430\u043F\u0435\u043B\u044C\u043D\u0430\u044F \u0430\u0443\u0440\u0430"]],earth:[[37,"\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[38,"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0448\u0438\u043F"],[39,"\u0412\u0437\u0434\u044B\u0431\u043B\u0435\u043D\u043D\u0430\u044F \u0437\u0435\u043C\u043B\u044F"],[40,"\u0428\u0438\u043F\u0430\u0441\u0442\u044B\u0439 \u0441\u043B\u0435\u0434"],[41,"\u0411\u043B\u043E\u043A\u0438"],[42,"\u041F\u044B\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0432\u0435\u0441\u0430"],[43,"\u0422\u0435\u0440\u0440\u0430-\u0442\u043E\u043B\u0447\u043E\u043A"],[44,"\u0417\u0435\u043C\u043B\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430"],[45,"\u041C\u0438\u043B\u043E\u0441\u0442\u044C \u043F\u0440\u0438\u0440\u043E\u0434\u044B"],[46,"\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u0440\u0443\u043A\u0430"],[47,"\u0410\u0443\u0440\u0430 \u0437\u0435\u043C\u043B\u0438"],[48,"\u0413\u0440\u0443\u0431\u044B\u0439 \u0442\u0430\u043D\u0435\u0446"],[49,"\u0426\u0432\u0435\u0442\u0443\u043D"],[50,"\u0417\u0435\u043C\u043B\u0435\u043C\u043E\u043B\u043E\u0442"],[51,"\u0417\u0430\u043B\u043F \u0441 \u0438\u0433\u043B\u0430\u043C\u0438"],[52,"\u0421\u0442\u0435\u043D\u043A\u0430-\u043A\u0430\u043F\u043A\u0430\u043D"],[53,"\u041B\u0438\u0441\u0442\u043E\u0432\u043E\u0439 \u043A\u0443\u043F\u043E\u043B"]],air:[[54,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[55,"\u041F\u043E\u0440\u044B\u0432"],[56,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0440\u0435\u0437"],[57,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0431\u0440\u0438\u0437"],[58,"\u0428\u0430\u0433 \u0432\u0435\u0442\u0440\u0430"],[59,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0437\u0430\u0441\u043B\u043E\u043D"],[60,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430"],[61,"\u0412\u0435\u0442\u0440\u044F\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430"],[62,"\u0422\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u044B\u0434\u043E\u0445"],[63,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0440\u044B\u0432\u043E\u043A"],[64,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A"],[65,"\u041F\u0430\u0440\u043D\u044B\u0435 \u043B\u0435\u0437\u0432\u0438\u044F"],[66,"\u0412\u0438\u0445\u0440\u0435\u0432\u043E\u0439 \u0434\u0438\u0441\u043A-\u0431\u0443\u043C\u0435\u0440\u0430\u043D\u0433"],[67,"\u0428\u043A\u0432\u0430\u043B \u043A\u043B\u0438\u043D\u043A\u043E\u0432"],[68,"\u041C\u043E\u043B\u043D\u0438\u0435\u043D\u043E\u0441\u043D\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437"],[69,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0431\u0443\u0440\u044F"],[70,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0430\u0440\u0435\u043D\u0430"],[71,"\u0412\u043E\u0440\u043E\u043D\u043A\u0430 \u043F\u0440\u0438\u0442\u044F\u0436\u0435\u043D\u0438\u044F"],[72,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043D\u0430\u0442\u0438\u0441\u043A"],[73,"\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0432\u0434\u043E\u0445"]]};await window.INTRO?.shown;var Qt=window.RW,Pt=n=>document.querySelector(n),ni=n=>[...document.querySelectorAll(n)],Wh=n=>n.toLocaleString("ru-RU")+" \u20BD",aa=n=>String(n).replace(/[&<>"]/g,t=>"&#"+t.charCodeAt(0)+";"),Ul=!1,un=matchMedia("(prefers-reduced-motion:reduce)").matches,or=matchMedia("(max-width:900px)").matches,Xh=new URLSearchParams(location.search),[ra,W_]=location.hash.slice(1).split("-"),me=null,oa=n=>{let t=Pt("#toast");t.textContent=n,t.classList.add("on"),clearTimeout(oa.t),oa.t=setTimeout(()=>t.classList.remove("on"),2200)};Pt("#ver").textContent=Qt.version;Pt("#ip2").textContent=Qt.ip||"(\u0430\u0434\u0440\u0435\u0441 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C)";Pt("#pitch").textContent=Qt.pitch;if(Qt.ip){let n=Pt("#ip");n.hidden=!1,n.onclick=()=>navigator.clipboard.writeText(Qt.ip).then(()=>oa("IP \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D: "+Qt.ip),()=>oa(Qt.ip)),Pt("#ipnote").textContent=Qt.ip+", Minecraft Java "+Qt.version,fetch("https://api.mcsrvstat.us/3/"+encodeURIComponent(Qt.ip)).then(t=>t.json()).then(t=>Pt("#ipnote").textContent=Qt.ip+(t.online?", \u0441\u0435\u0439\u0447\u0430\u0441 \u0438\u0433\u0440\u0430\u044E\u0442: "+t.players.online:", \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438")).catch(()=>{})}else Pt("#go").classList.add("gold"),Pt("#ipnote").textContent=Qt.note+". Minecraft Java "+Qt.version;{let n=[["Discord",Qt.discord],["Telegram",Qt.telegram],["\u0412\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u0435",Qt.vk]].filter(t=>t[1]);Pt("#links").innerHTML=n.length?n.map(([t,e])=>`<a class="btn" rel="noopener" target="_blank" href="${aa(e)}">${t}</a>`).join(""):'<a class="btn gold" href="#elements">\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0438\u0445\u0438\u044E</a><a class="btn" href="#hero">\u0412 \u043D\u0430\u0447\u0430\u043B\u043E</a>'}Pt("#ranks").innerHTML=Qt.guild.map((n,t)=>`<button role="tab" data-g="${t}">${n[0]}</button>`).join("");var Kh=n=>{let t=Qt.guild[n];ni("#ranks button").forEach((e,i)=>{e.setAttribute("aria-selected",n===i),e.classList.toggle("past",i<n)}),Pt("#rn").textContent=t[0],Pt("#rt1").textContent=t[1]?"\u041E\u0442 "+t[1].toLocaleString("ru-RU")+" \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u0438":"\u0421 \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u043D\u0433\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442 \u0432\u0441\u0435",Pt("#rt2").textContent=t[2]+"."};Pt("#ranks").onclick=n=>{let t=n.target.closest("button");t&&Kh(+t.dataset.g)};Pt("#ranks").addEventListener("pointerover",n=>{let t=n.target.closest("button");t&&n.pointerType==="mouse"&&Kh(+t.dataset.g)});Kh(0);ni("[data-fate]").forEach(n=>n.onclick=()=>{let t=+n.dataset.fate;me?.fate(t),Pt("#fatea").textContent=t<0?"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u0430 \u0441\u043E\u0431\u043E\u0440\u0430 \u0437\u0432\u043E\u043D\u044F\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0451\u043D\u043D\u044B\u0439. \u0420\u0430\u0434\u044B \u043B\u0438 \u0442\u0435\u0431\u0435, \u043E\u043D\u0438 \u043D\u0435 \u0433\u043E\u0432\u043E\u0440\u044F\u0442.":"\u041E\u043A\u043E \u043D\u0430\u0434 \u0437\u0430\u043C\u043A\u043E\u043C \u0443\u0436\u0435 \u0437\u0430\u043C\u0435\u0442\u0438\u043B\u043E \u0442\u0435\u0431\u044F. \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0434\u0435\u043C\u043E\u043D\u043E\u0432 \u0442\u043E\u0436\u0435 \u0446\u0435\u043D\u0438\u0442 \u0442\u0435\u0445, \u043A\u0442\u043E \u043D\u0430\u0447\u0430\u043B \u0437\u0430\u043D\u043E\u0432\u043E."});var qh=["\u041E! \u041D\u0430\u043A\u043E\u043D\u0435\u0446-\u0442\u043E \u0442\u044B \u043E\u0447\u043D\u0443\u043B\u0441\u044F.","\u041F\u043E\u0445\u043E\u0436\u0435, \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u043C\u0438\u0440\u0430\u043C\u0438 \u0434\u0430\u043B\u0441\u044F \u0442\u0435\u0431\u0435 \u043D\u0435\u043B\u0435\u0433\u043A\u043E.","\u0422\u0430\u043A\u0438\u0445, \u043A\u0430\u043A \u0442\u044B, \u043D\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0435\u043D\u0446\u0430\u043C\u0438.","\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u043E\u0434\u043D\u0430\u0436\u0434\u044B \u0442\u044B \u0441\u0430\u043C \u043D\u0430\u0439\u0434\u0451\u0448\u044C \u043E\u0442\u0432\u0435\u0442.","\u0422\u044B \u0443\u0436\u0435 \u043D\u0435 \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0435\u043D\u0435\u0446, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u044B\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043D\u044F\u0442\u044C, \u043A\u0443\u0434\u0430 \u043F\u043E\u043F\u0430\u043B. \u0422\u044B \u0441\u0442\u0430\u043B \u0447\u0430\u0441\u0442\u044C\u044E \u044D\u0442\u043E\u0433\u043E \u043C\u0438\u0440\u0430."];Pt("#chap").innerHTML=["\u041D\u043E\u0432\u0430\u044F \u0436\u0438\u0437\u043D\u044C","\u041F\u043E\u0438\u0441\u043A \u0441\u0432\u043E\u0435\u0433\u043E \u0434\u0435\u043B\u0430","\u0413\u0438\u043B\u044C\u0434\u0438\u044F","\u041F\u0443\u0442\u044C \u0441\u0438\u043B\u044B","\u0417\u043D\u0430\u043D\u0438\u044F \u0441\u0442\u0438\u0445\u0438\u0439","\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C","\u041D\u043E\u0432\u044B\u0439 \u043C\u0438\u0440"].map(n=>`<li>${n}</li>`).join("");var Fl=0,Hh,gp=()=>{let n=qh[Fl];if(Pt("#next").textContent=Fl===qh.length-1?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":"\u0414\u0430\u043B\u044C\u0448\u0435",clearInterval(Hh),un){Pt("#say").textContent=n;return}let t=0;Hh=setInterval(()=>{Pt("#say").textContent=n.slice(0,++t),t>=n.length&&clearInterval(Hh)},24)};Pt("#next").onclick=()=>{Fl=(Fl+1)%qh.length,gp()};gp();{let n=new Image;n.onload=()=>{let t=Pt("#face").getContext("2d");t.drawImage(n,8,8,8,8,0,0,8,8),t.drawImage(n,40,8,8,8,0,0,8,8)},n.src="icons/edrian.png"}var vp={fire:["\u041E\u0433\u043E\u043D\u044C","#ff8a4a","\u042F\u0440\u043A\u0430\u044F, \u0440\u0435\u0448\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0438\u0445\u0438\u044F.","\u041B\u0430\u0432\u043E\u0432\u044B\u0439 \u0444\u0435\u043D\u0438\u043A\u0441","fire_phoenix"],water:["\u0412\u043E\u0434\u0430","#5ab8ff","\u0415\u0451 \u0441\u0438\u043B\u0430 \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043D\u0430\u043F\u043E\u0440\u0435, \u043D\u043E \u0438 \u0432 \u0433\u0438\u0431\u043A\u043E\u0441\u0442\u0438.","\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442","water_vortex"],earth:["\u0417\u0435\u043C\u043B\u044F","#d3ab62","\u0421\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C, \u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0441\u0442\u044C \u0438 \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435.","\u0426\u0432\u0435\u0442\u0443\u043D \u0441\u0430\u043C \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0446\u0435\u043B\u044C","earth_flower"],air:["\u0412\u043E\u0437\u0434\u0443\u0445","#c8f2ff","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435, \u0441\u0432\u043E\u0431\u043E\u0434\u0430 \u0438 \u0443\u043C\u0435\u043D\u0438\u0435 \u043C\u0435\u043D\u044F\u0442\u044C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435.","\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0431\u0443\u0440\u044F","air_storm"]};Pt("#els").innerHTML=Object.entries(vp).map(([n,t])=>`<button role="tab" data-e="${n}" style="--c:${t[1]}"><img alt="" src="icons/el_${n}.png">${t[0]}</button>`).join("");var X_="",_n=Pt("#elv"),xp=n=>{X_=n;let t=vp[n];ni("#els button").forEach(e=>e.setAttribute("aria-selected",e.dataset.e===n)),Pt("#eltext").textContent=t[2],Pt("#elcap").textContent="\u0421\u043D\u044F\u0442\u043E \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: "+t[3],_n.poster=`media/${n}.jpg`,_n.src=`media/${n}.mp4`,_n.vis&&!un&&_n.play().catch(()=>{}),Pt("#spells").innerHTML=kh[n].map(([e,i])=>`<button data-s="${aa(i)}" aria-label="${aa(i)}"><i style="background-position:-${e%10*32}px -${(e/10|0)*32}px"></i></button>`).join(""),Pt("#spn").textContent=`${kh[n].length} \u043F\u0440\u0438\u0451\u043C\u043E\u0432 \u0441\u0442\u0438\u0445\u0438\u0438. ${or?"\u041D\u0430\u0436\u043C\u0438":"\u041D\u0430\u0432\u0435\u0434\u0438"} \u043D\u0430 \u0438\u043A\u043E\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435.`,me?.element(n)};Pt("#els").onclick=n=>{let t=n.target.closest("button");t&&xp(t.dataset.e)};for(let n of["pointerover","focusin","click"])Pt("#spells").addEventListener(n,t=>{let e=t.target.closest("button");e&&(Pt("#spn").textContent=e.dataset.s)});var Nl=()=>{if(clearTimeout(Nl.t),!_n.vis||!Ul){_n.pause();return}if(me?.st.fly||document.body.classList.contains("fly")){Nl.t=setTimeout(Nl,120);return}_n.play().catch(()=>{})};new IntersectionObserver(([n])=>{_n.vis=n.isIntersecting,un?_n.controls=!0:Nl()}).observe(_n);var _p=Qt.mechanics;Pt("#mlist").innerHTML=_p.map((n,t)=>`<li><button data-m="${t}"><img loading="lazy" width="300" height="200" alt="" src="media/t_${n[1]}.webp"><span>${n[0]}</span></button></li>`).join("");var yp=n=>{let t=_p[n],e=Pt("#mimg");e.classList.remove("in"),e.src=`media/${t[1]}.webp`,e.alt=t[0],e.offsetWidth,e.classList.add("in"),Pt("#mt").textContent=t[0],Pt("#mp").textContent=t[2],Pt("#mf").innerHTML=t[3].map(i=>`<li>${i}</li>`).join(""),ni("#mlist button").forEach((i,s)=>i.classList.toggle("on",n===s))};Pt("#mlist").onclick=n=>{let t=n.target.closest("button");t&&yp(+t.dataset.m)};Pt("#mimg").loading="lazy";yp(0);var Mi=[];try{Mi=JSON.parse(sessionStorage.rwcart||"[]")}catch{}var Qh=()=>{sessionStorage.rwcart=JSON.stringify(Mi),Pt("#cartn").textContent=Mi.reduce((n,t)=>n+t.n,0),Pt("#cartl").innerHTML=Mi.length?Mi.map((n,t)=>`<div class="ci"><span>${aa(n.t)}${n.n>1?" \xD7 "+n.n:""}</span><span class="price">${Wh(n.p*n.n)}</span><button data-d="${t}">\u0423\u0431\u0440\u0430\u0442\u044C</button></div>`).join("")+`<div class="ci"><b>\u0418\u0442\u043E\u0433\u043E</b><span class="price">${Wh(Mi.reduce((n,t)=>n+t.p*t.n,0))}</span></div><button class="btn gold" disabled style="margin-top:16px">\u041E\u043F\u043B\u0430\u0442\u0430 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F</button>`:"<p>\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E.</p>"},q_=(n,t)=>{let e=Mi.find(i=>i.t===n);e?e.n++:Mi.push({t:n,p:t,n:1}),Qh(),oa("\u0412 \u043A\u043E\u0440\u0437\u0438\u043D\u0435: "+n)};Pt("#cartl").onclick=n=>{let t=n.target.dataset.d;t!=null&&(Mi.splice(+t,1),Qh())};Pt("#cartb").onclick=()=>Pt("#cart").showModal();Pt("#cart").onclick=n=>{n.target===Pt("#cart")&&Pt("#cart").close()};Qh();var ki=(n,t,e)=>`<button data-t="${aa(n)}" data-p="${t}"><span>${e}</span><span class="price">${Wh(t)}</span></button>`,xn=Pt("#panel"),ia=2,Ol=!1;var Mp=n=>`--a:${n.a};--b:${n.b}`,Sp=n=>n.toLocaleString("ru-RU",{maximumFractionDigits:2})+"%",Bl=(n,t,e,i)=>n+" "+(n%10===1&&n%100!==11?t:n%10>1&&n%10<5&&(n%100<10||n%100>20)?e:i);function Y_(){xn.innerHTML=`<div class="path"><p>\u041A\u0430\u0436\u0434\u044B\u0439 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0440\u0430\u043D\u0433 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0432\u0441\u0451 \u0438\u0437 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0445.</p><div class="two" role="group" aria-label="\u0427\u0435\u0439 \u043E\u0431\u043B\u0438\u043A \u0438 \u043F\u0440\u0435\u0444\u0438\u043A\u0441"><button data-w="0">\u041C\u0430\u0433</button><button data-w="1">\u0412\u043E\u0438\u043D</button></div></div><div class="stage">${Qt.ranks.map((n,t)=>`<button class="fig" data-r="${t}" style="${Mp(n)};--n:${t}"><canvas class="f"></canvas><span class="ped"><span class="pre"></span><b>${n.name}</b></span></button>`).join("")}</div><div class="box det" id="det"></div>`,wp(),Yh(),bp()}var bp=()=>{if(or){let n=xn.querySelector(".fig.on"),t=n.parentNode;t.scrollTo({left:n.offsetLeft-(t.clientWidth-n.offsetWidth)/2,behavior:"smooth"})}},wp=()=>{ni(".path [data-w]").forEach(n=>n.classList.toggle("on",n.dataset.w==="1"===Ol)),Qt.ranks.forEach((n,t)=>{let e=xn.querySelector(`[data-r="${t}"]`),i=Ol&&n.warrior;e.querySelector(".pre").textContent=i?n.warrior:n.mage,sp(e.querySelector("canvas"),i?"warrior":"mage",{a:n.a,b:n.b},t+1)})};function Yh(){let n=Qt.ranks[ia],[t,e,i]=n.price,s=Ol&&n.warrior||n.mage;ni(".fig").forEach((o,l)=>o.classList.toggle("on",l===ia));let r=Pt("#det");r.style.cssText=Mp(n);let a=["",`\u0432\u044B\u0433\u043E\u0434\u0430 ${Math.round((1-e/t/3)*100)}%`,`\u0432\u044B\u0433\u043E\u0434\u043D\u0435\u0435 \u0441 ${Math.floor(i/t)+1}-\u0433\u043E \u043C\u0435\u0441\u044F\u0446\u0430`];r.innerHTML=`<div><h3>${n.name}</h3><p class="chat"><span class="pre">${s}</span><span>\u0442\u0432\u043E\u0439 \u043D\u0438\u043A: \u043F\u0440\u0438\u0432\u0435\u0442!</span></p>${n.warrior?"":'<p class="cap">\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043E\u0434\u0438\u043D. \u0412\u044B\u0431\u043E\u0440 \u043C\u0430\u0433\u0430 \u0438\u043B\u0438 \u0432\u043E\u0438\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0440\u0430\u043D\u0433\u0430.</p>'}<div class="buy">${Qt.terms.map((o,l)=>ki(`${n.name} (${s}), ${o.toLowerCase()}`,n.price[l],`${o}${a[l]?`<small>${a[l]}</small>`:""}`)).join("")}</div><p class="tag">\u041F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E: \u0441\u043E\u0441\u0442\u0430\u0432 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439 \u0435\u0449\u0451 \u0441\u043E\u0433\u043B\u0430\u0441\u0443\u0435\u0442\u0441\u044F.</p></div><div><h4>${ia?`\u0412\u0441\u0451 \u0438\u0437 \u0440\u0430\u043D\u0433\u0430 \xAB${Qt.ranks[ia-1].name}\xBB \u0438 \u0435\u0449\u0451`:"\u0427\u0442\u043E \u0434\u0430\u0451\u0442 \u0440\u0430\u043D\u0433"}</h4><ul>${n.perks.map(o=>`<li>${o}</li>`).join("")}<li>${n.warrior?"\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043C\u0430\u0433\u0430 \u0438\u043B\u0438 \u0432\u043E\u0438\u043D\u0430 \u043D\u0430 \u0432\u044B\u0431\u043E\u0440, \u043D\u0430 \u0431\u043E\u0439 \u043D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442":"\u0421\u0432\u043E\u0439 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0432 \u0447\u0430\u0442\u0435"}</li></ul></div>`}var $h=-1,Tp=()=>{let n=Qt.ranks.map((e,i)=>[e,Qt.rankCase.odds[e.id],i]).filter(e=>e[2]>=$h),t=n.reduce((e,i)=>e+i[1][0]+i[1][1]+i[1][2],0);return n.map(e=>[e[0],e[1].map(i=>i/t*100)])},cp=()=>Pt("#rt").innerHTML="<tr><th>\u041D\u0430\u0433\u0440\u0430\u0434\u0430</th><th>1 \u043C\u0435\u0441.</th><th>3 \u043C\u0435\u0441.</th><th>\u041D\u0430\u0432\u0441\u0435\u0433\u0434\u0430</th></tr>"+Tp().map(([n,t])=>`<tr><td>${n.name}</td>${t.map(e=>`<td>${Sp(e)}</td>`).join("")}</tr>`).join(""),sa={};function $_(){let n=e=>Qt.demoCase?`<p class="res" id="res${e}" aria-live="polite"></p><p style="text-align:center"><button class="btn sm" data-open="${e}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u043D\u0430\u0440\u043E\u0448\u043A\u0443</button></p><p class="cap">\u041F\u0440\u043E\u0431\u043D\u043E\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435: \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043D\u0435 \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F.</p>`:"";xn.innerHTML=`<div class="cases"><div class="box"><div class="chest"><canvas class="f"></canvas></div><h3>\u041A\u0435\u0439\u0441 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439</h3><p>\u0412\u0441\u0435\u0433\u0434\u0430 \u0432\u044B\u043F\u0430\u0434\u0430\u0435\u0442 \u043E\u0434\u043D\u0430 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u044F, \u043F\u0443\u0441\u0442\u044B\u0445 \u043D\u0435\u0442.</p>${n("r")}<label>\u041C\u043E\u044F \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u044F \u0441\u0435\u0439\u0447\u0430\u0441<select id="own"><option value="-1">\u041D\u0435\u0442, \u043C\u043E\u0433\u0443\u0442 \u0432\u044B\u043F\u0430\u0441\u0442\u044C \u0432\u0441\u0435</option>${Qt.ranks.map((e,i)=>`<option value="${i}">${e.name}: \u0440\u0430\u043D\u0433\u0438 \u043D\u0438\u0436\u0435 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B</option>`).join("")}</select></label><table id="rt"></table><div class="buy">${Qt.rankCase.packs.map(([e,i])=>ki(`\u041A\u0435\u0439\u0441 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439, ${e} \u0448\u0442.`,i,Bl(e,"\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"))).join("")}</div></div><div class="box"><div class="chest"><canvas class="f"></canvas></div><h3>\u041A\u0435\u0439\u0441 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432</h3><p>\u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u043E\u0442 10 \u0434\u043E 888 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432, \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C 33.</p>${n("c")}<div class="odds">${Qt.coinCase.odds.map(([e,i])=>`<div><b>${e}</b>${Sp(i)}</div>`).join("")}</div><div class="buy">${Qt.coinCase.packs.map(([e,i])=>ki(`\u041A\u0435\u0439\u0441 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432, ${e} \u0448\u0442.`,i,Bl(e,"\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"))).join("")}</div></div></div>`;let t=xn.querySelectorAll("canvas");sa={r:zh(t[0]),c:zh(t[1],!0)},Pt("#own").value=$h,Pt("#own").onchange=e=>{$h=+e.target.value,cp()},cp()}var hp=n=>{let t=Math.random()*n.reduce((e,i)=>e+i[1],0);for(let e of n)if((t-=e[1])<0)return e[0];return n[n.length-1][0]};function Z_(n,t){t.disabled=!0;let e=Pt("#res"+n);e.textContent="",sa[n].open=0,sa[n].spin=un?0:6.283,setTimeout(()=>{sa[n].open=1,e.textContent=n==="c"?Bl(hp(Qt.coinCase.odds),"\u0444\u0440\u0438\u0437\u0438\u043A","\u0444\u0440\u0438\u0437\u0438\u043A\u0430","\u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432"):hp(Tp().flatMap(([i,s])=>s.map((r,a)=>[`${i.name}, ${Qt.terms[a].toLowerCase()}`,r])))},un?0:800),setTimeout(()=>{sa[n].open=0,t.disabled=!1},un?300:3e3)}var Ep=(n,t,e)=>`<div class="good" data-tilt><div class="ic"><canvas class="f"></canvas>${t?`<span class="q">${t}</span>`:""}</div><h3>${n.name}</h3><p>${n.text}</p>${n.options?`<select aria-label="\u0412\u0430\u0440\u0438\u0430\u043D\u0442">${n.options.map(i=>`<option value="${i[1]}">${i[0]}</option>`).join("")}</select>`:""}<div class="buy">${e}</div></div>`,Vh=(n,t)=>()=>{let e=Qt.sets[n];xn.innerHTML=`<p>${t}</p><div class="goods">${e.map(i=>Ep(i,"\xD72",ki(i.name+", 2 \u0448\u0442.",i.price,"2 \u0448\u0442\u0443\u043A\u0438"))).join("")}</div>`,xn.querySelectorAll(".good").forEach((i,s)=>{let r=i.querySelector("canvas");Ll(r,e[s].icon,e[s].hue);let a=i.querySelector("select");if(a){let o=i.querySelector("[data-t]"),l=()=>o.dataset.t=`${e[s].name} (${a.selectedOptions[0].text}), 2 \u0448\u0442.`;l(),a.onchange=()=>{Ll(r,a.value),l()}}})},Zh=[["ranks","\u041F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0438",Y_],["cases","\u041A\u0435\u0439\u0441\u044B",$_],["coins","\u0424\u0440\u0438\u0437\u0438\u043A\u0438",()=>{xn.innerHTML=`<p>\u0414\u043E\u043D\u0430\u0442\u043D\u0430\u044F \u0432\u0430\u043B\u044E\u0442\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0417\u0430 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u0444\u0440\u0438\u0437\u0438\u043A\u0438 \u0442\u043E\u0436\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u044E\u0442\u0441\u044F, \u0440\u0430\u0437\u043C\u0435\u0440 \u0431\u043E\u043D\u0443\u0441\u0430 \u043E\u0431\u044A\u044F\u0432\u044F\u0442 \u043F\u043E\u0437\u0436\u0435.</p><div class="goods">${Qt.coins.map(([n,t])=>Ep({name:Bl(n,"\u0444\u0440\u0438\u0437\u0438\u043A","\u0444\u0440\u0438\u0437\u0438\u043A\u0430","\u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432"),text:"\u0417\u0430\u0447\u0438\u0441\u043B\u044F\u044E\u0442\u0441\u044F \u043D\u0430 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0441\u0447\u0451\u0442."},"",ki(n+" \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432",t,"\u041A\u0443\u043F\u0438\u0442\u044C"))).join("")}</div>`,xn.querySelectorAll("canvas").forEach((n,t)=>rp(n,[1,3,5,7][t]))}],["pass","\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",()=>{xn.innerHTML=`<div class="box det"><div style="height:300px"><canvas class="f"></canvas></div><div><h3>\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A</h3><p>\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0435\u043C\u0438\u0443\u043C-\u043D\u0430\u0433\u0440\u0430\u0434\u044B \u0441\u0435\u0437\u043E\u043D\u043D\u043E\u0433\u043E \u043F\u0443\u0442\u0438. \u0421\u0430\u043C \u043F\u0443\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0432 \u0438\u0433\u0440\u0435.</p><div class="buy">${ki("\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",Qt.pass,"\u041D\u0430 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0435\u0437\u043E\u043D")}</div></div></div>`,Ll(xn.querySelector("canvas"),"grimoire")}],["skills","\u041C\u0430\u043D\u0443\u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0438 \u043D\u0430\u0432\u044B\u043A\u0438",Vh("skills","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u041D\u0430 \u0434\u0435\u0441\u044F\u0442\u043E\u0439 \u043F\u043E\u043F\u044B\u0442\u043A\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0430.")],["locks","\u041E\u0442\u043C\u044B\u0447\u043A\u0438",Vh("locks","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u041A\u0430\u0436\u0434\u0430\u044F \u043E\u0442\u043C\u044B\u0447\u043A\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u0441\u0432\u043E\u0435\u0439 \u0431\u0435\u0437\u0434\u043E\u043D\u043D\u043E\u0439 \u0431\u043E\u0447\u043A\u0435.")],["titles","\u0421\u043A\u0440\u0438\u0436\u0430\u043B\u0438 \u0442\u0438\u0442\u0443\u043B\u043E\u0432",Vh("titles","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u0422\u0438\u0442\u0443\u043B \u0432\u0438\u0434\u0435\u043D \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043A\u043E\u043C.")],["pardon","\u0421\u043D\u044F\u0442\u0438\u0435 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0439",()=>{xn.innerHTML=`<div class="cases"><div class="box"><h3>\u0420\u0430\u0437\u043C\u0443\u0442</h3><p>\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u0435\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0432 \u0447\u0430\u0442\u0435.</p><div class="buy">${ki("\u0420\u0430\u0437\u043C\u0443\u0442",Qt.unmute,"\u0421\u043D\u044F\u0442\u044C \u043C\u0443\u0442")}</div></div><div class="box"><h3>\u0420\u0430\u0437\u0431\u0430\u043D</h3><p>\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u0417\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u043B\u0430\u0442\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0431\u0430\u043D\u0430 \u043D\u0435\u0442, \u0442\u0430\u043A\u0438\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F.</p><div class="buy">${ki("\u0420\u0430\u0437\u0431\u0430\u043D",Qt.unban,"\u0421\u043D\u044F\u0442\u044C \u0431\u0430\u043D")}</div></div></div>`}]];Pt("#tabs").innerHTML=Zh.map(n=>`<button role="tab" data-tab="${n[0]}">${n[1]}</button>`).join("");var Ap=n=>{let t=Zh.find(e=>e[0]===n)||Zh[0];if(ni("#tabs button").forEach(e=>e.setAttribute("aria-selected",e.dataset.tab===t[0])),t[2](),or){let e=Pt("#tabs [aria-selected=true]");Pt("#tabs").scrollTo({left:e.offsetLeft-60,behavior:"smooth"})}};Pt("#tabs").onclick=n=>{let t=n.target.closest("button");t&&(Ap(t.dataset.tab),history.replaceState(null,"","#shop-"+t.dataset.tab))};xn.addEventListener("click",n=>{let t=n.target.closest("button");if(!t)return;let e=t.dataset;e.t?q_(e.t,+e.p):e.r!=null?(ia=+e.r,Yh(),bp()):e.w!=null?(Ol=e.w==="1",wp(),Yh()):e.open&&Z_(e.open,t)});ip();xp("fire");Ap(W_);var cs=ni("main section"),Dl=[0,1,1,1,1,2,2,3,3],Hi=[],hs=-1,Gh=[],ar=-1,na=-1,up=0,Jh=0,jh=()=>{Hi=cs.map(n=>n.offsetTop)};new ResizeObserver(jh).observe(document.body);jh();var fp=ni("#nav nav a"),zl=-1;function tu(n=.016){let t=scrollY,e=innerHeight,i=0;for(let c=0;c<Hi.length-1;c++)i+=Math.max(0,Math.min(1,(t-(Hi[c+1]-e))/e));hs>=0&&(i=hs),Jh=t===up&&hs<0?Jh+n:0,up=t,ar=ar<0||un||hs>=0||me?.st.fly||Math.abs(i-ar)<4e-4?i:ar+(i-ar)*(1-Math.exp(-n*11));let s=Math.round(i);me&&(me.st.s=un?s:ar),s!==zl&&(zl=s,me?.section(s),fp.forEach((c,u)=>c.classList.toggle("on",u===Dl[s]))),document.body.classList.toggle("solid",s===6||s===7);let r=Dl[s],a=Dl.indexOf(r),o=Dl.lastIndexOf(r)+1,l=Math.max(0,Math.min(1,(i-a+.5)/(o-a))),h=fp[r],f=h.offsetLeft+h.offsetWidth*(.2+.6*l);na=na<0||un?f:na+(f-na)*(1-Math.exp(-n*12)),Pt("#loc").style.left=na.toFixed(1)+"px";let d=(t-Hi[4])/(cs[4].offsetHeight-e);ni("#chap li").forEach((c,u)=>c.classList.toggle("on",d*7>=u-.5))}addEventListener("pointermove",n=>{me&&n.pointerType==="mouse"&&(me.st.mx=n.clientX/innerWidth*2-1,me.st.my=n.clientY/innerHeight*2-1)});var J_=n=>{let t=cs.findIndex(r=>r.id===n);if(t<0)return;Gh.forEach(clearTimeout),Gh=[];let e=()=>window.scrollTo({top:Hi[t],behavior:"instant"}),i=document.body.classList;if(history.replaceState(null,"","#"+n),i.remove("fresh"),cs.forEach(r=>r.classList.remove("arrive")),un){e(),tu();return}if(hs<0&&zl===t&&Math.abs(scrollY-Hi[t])<innerHeight*1.2){let r=scrollY,a=Hi[t]-r,o=performance.now();if(Math.abs(a)<2)return;let l=h=>{let f=Math.min(1,(h-o)/480);window.scrollTo({top:r+a*(1-Math.pow(1-f,3)),behavior:"instant"}),f<1&&requestAnimationFrame(l)};requestAnimationFrame(l);return}hs=t;let s=(me?me.fly(t):.5)*1e3;i.add("fly"),Gh=[setTimeout(()=>{e(),cs[t].classList.add("arrive")},210),setTimeout(()=>{hs=-1,i.remove("fly")},Math.max(260,s*.58)),setTimeout(()=>cs[t].classList.remove("arrive"),s*.58+1100)]};document.addEventListener("click",n=>{let t=n.target.closest('a[href^="#"]');t&&!n.ctrlKey&&!n.metaKey&&!n.shiftKey&&(n.preventDefault(),J_(t.hash.slice(1)))});var dp=()=>{Ul||(Ul=!0,me?.reborn(),Pt("#intro")?.classList.add("off"),document.body.classList.remove("dead"),document.body.classList.add("fresh"),setTimeout(()=>document.body.classList.remove("fresh"),3400),sessionStorage.rwseen=1,setTimeout(()=>{me?.warm(),ap(),!or&&!un&&_n.play().then(()=>{_n.vis||_n.pause()},()=>{})},3400),ra&&Pt("#"+CSS.escape(ra))&&Pt("#"+ra).scrollIntoView({behavior:"instant"}),tu(),setTimeout(()=>window.READY=1,Xh.has("t")?+Xh.get("t"):4200))},K_=()=>window.INTRO?INTRO.end(dp):dp(),pp=0,mp=0,Rp=n=>{if(requestAnimationFrame(Rp),document.hidden)return;let t=Math.min(.05,(n-mp)/1e3||.016);mp=n,tu(t),me&&!(zl===7&&Jh>.6&&!me.st.fly&&(pp^=1))&&(Ul||++pp%8<2)&&me.frame(n),(!me?.st.fly||me.st.fly.t0>0&&n/1e3-me.st.fly.t0>me.st.fly.dur*.5)&&op(n/1e3,un)};try{if(Xh.has("nogl"))throw 0;me=await ep(Pt("#gl"),{phone:or,still:un,progress:(n,t)=>window.INTRO?.load(Math.min(1,n/(t||(or?19e5:285e4)))),top:!ra||ra==="hero"}),me.element("fire"),await me.prepare(),window.__S=me}catch(n){console.warn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443",n),me=null,Pt("#gl").outerHTML='<div id="gl"></div>',document.body.classList.add("nogl")}requestAnimationFrame(Rp);if(!un)for(let n of["shop","world","elements","guild","fate","hero"])jh(),window.scrollTo({top:Hi[cs.findIndex(t=>t.id===n)],behavior:"instant"}),await new Promise(t=>{let e=0,i=()=>++e>(n==="shop"?5:3)?t():requestAnimationFrame(i);requestAnimationFrame(i),setTimeout(t,400)});K_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
