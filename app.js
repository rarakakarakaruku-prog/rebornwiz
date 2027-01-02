var bp=Object.defineProperty;var wp=(i,t,e)=>()=>{if(e)throw e[0];try{return i&&(t=i(i=0)),t}catch(n){throw e=[n],n}};var iu=(i,t)=>{for(var e in t)bp(i,e,{get:t[e],enumerable:!0})};var Ld={};iu(Ld,{AsyncCompress:()=>t_,AsyncDecompress:()=>s_,AsyncDeflate:()=>vd,AsyncGunzip:()=>_d,AsyncGzip:()=>t_,AsyncInflate:()=>vh,AsyncUnzipInflate:()=>m_,AsyncUnzlib:()=>Md,AsyncZipDeflate:()=>h_,AsyncZlib:()=>n_,Compress:()=>ih,DecodeUTF8:()=>o_,Decompress:()=>oh,Deflate:()=>bn,EncodeUTF8:()=>l_,FlateErrorCode:()=>Qx,Gunzip:()=>fl,Gzip:()=>ih,Inflate:()=>nn,Unzip:()=>g_,UnzipInflate:()=>p_,UnzipPassThrough:()=>Pd,Unzlib:()=>pl,Zip:()=>u_,ZipDeflate:()=>c_,ZipPassThrough:()=>Gr,Zlib:()=>rh,compress:()=>e_,compressSync:()=>sh,decompress:()=>r_,decompressSync:()=>a_,deflate:()=>xd,deflateSync:()=>qr,gunzip:()=>yd,gunzipSync:()=>dl,gzip:()=>e_,gzipSync:()=>sh,inflate:()=>xh,inflateSync:()=>Qs,strFromU8:()=>ch,strToU8:()=>Oi,unzip:()=>v_,unzipSync:()=>x_,unzlib:()=>Sd,unzlibSync:()=>ml,zip:()=>f_,zipSync:()=>d_,zlib:()=>i_,zlibSync:()=>ah});function rs(i,t){return typeof i=="function"&&(t=i,i={}),this.ondata=t,i}function xd(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[Zs],function(n){return Bi(qr(n.data[0],n.data[1]))},0,e)}function qr(i,t){return ss(i,t||{},0,0)}function xh(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[$s],function(n){return Bi(Qs(n.data[0],uh(n.data[1])))},1,e)}function Qs(i,t){return Xr(i,{i:2},t&&t.out,t&&t.dictionary)}function e_(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[Zs,fd,function(){return[sh]}],function(n){return Bi(sh(n.data[0],n.data[1]))},2,e)}function sh(i,t){t||(t={});var e=qs(),n=i.length;e.p(i);var s=ss(i,t,ph(t),8),r=s.length;return fh(s,t),ae(s,r-8,e.d()),ae(s,r-4,n),s}function yd(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[$s,dd,function(){return[dl]}],function(n){return Bi(dl(n.data[0],n.data[1]))},3,e)}function dl(i,t){var e=dh(i),n=i.length-e-8,s=gd(i);return(n<0||s>n*1032)&&wt(6,"invalid gzip data"),Xr(i.subarray(e,-8),{i:2},t&&t.out||new Vt(s),t&&t.dictionary)}function i_(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[Zs,pd,function(){return[ah]}],function(n){return Bi(ah(n.data[0],n.data[1]))},4,e)}function ah(i,t){t||(t={});var e=vl();e.p(i);var n=ss(i,t,t.dictionary?6:2,4);return mh(n,t),ae(n,n.length-4,e.d()),n}function Sd(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),Js(i,t,[$s,md,function(){return[ml]}],function(n){return Bi(ml(n.data[0],uh(n.data[1])))},5,e)}function ml(i,t){return Xr(i.subarray(gh(i,t&&t.dictionary),-4),{i:2},t&&t.out,t&&t.dictionary)}function r_(i,t,e){return e||(e=t,t={}),typeof e!="function"&&wt(7),i[0]==31&&i[1]==139&&i[2]==8?yd(i,t,e):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?xh(i,t,e):Sd(i,t,e)}function a_(i,t){return i[0]==31&&i[1]==139&&i[2]==8?dl(i,t):(i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31?Qs(i,t):ml(i,t)}function Oi(i,t){if(t){for(var e=new Vt(i.length),n=0;n<i.length;++n)e[n]=i.charCodeAt(n);return e}if(Qf)return Qf.encode(i);for(var s=i.length,r=new Vt(i.length+(i.length>>1)),a=0,o=function(f){r[a++]=f},n=0;n<s;++n){if(a+5>r.length){var l=new Vt(a+8+(s-n<<1));l.set(r),r=l}var c=i.charCodeAt(n);c<128||t?o(c):c<2048?(o(192|c>>6),o(128|c&63)):c>55295&&c<57344?(c=65536+((c&1023)<<10)|i.charCodeAt(++n)&1023,o(240|c>>18),o(128|c>>12&63),o(128|c>>6&63),o(128|c&63)):(o(224|c>>12),o(128|c>>6&63),o(128|c&63))}return wn(r,0,a)}function ch(i,t){if(t){for(var e="",n=0;n<i.length;n+=16384)e+=String.fromCharCode.apply(null,i.subarray(n,n+16384));return e}else{if(lh)return lh.decode(i);var s=wd(i),r=s.s,e=s.r;return e.length&&wt(8),r}}function f_(i,t,e){e||(e=t,t={}),typeof e!="function"&&wt(7);var n=Object.create(null);_h(i,"",n,t);var s=Object.keys(n),r=s.length,a=0,o=0,l=r,c=new Array(r),f=[],d=function(){for(var m=0;m<f.length;++m)f[m]()},h=function(m,_){is(function(){e(m,_)})};is(function(){h=e});var u=function(){for(var m=new Vt(o+yh(l,a)),_=a,b=o-a,T=0;T<l;++T){var E=c[T];try{m.set(E.c,Vs(m,E.o,E,E.f,E.u,E.c.length,-1)),a=Vs(m,a,E,E.f,E.u,E.c.length,E.o,E.m)}catch(w){return h(w,null)}}Mh(m,a,0,c.length,b,_),h(null,m)};r||u();for(var p=function(m){var _=s[m],b=n[_],T=b[0],E=b[1],w=qs(),v=T.length;w.p(T);var M=Oi(_),I=M.length,R=E.comment,D=R&&Oi(R),U=D?D.length:0,L,F=E.level==0?0:8,O=function(W,B){if(W)m=l,d(),h(W,null);else{var Z=B.length;c[m]=Ys(E,{size:v,crc:w.d(),c:B,f:M,m:D,u:I!=_.length||D&&R.length!=U,o:a,compression:F});var H=30+I+L+Hs(v,Z,-1)+Z;o+=H+46+I+L+Hs(v,Z,a)+U,a+=H,--r||u()}};try{L=Vr(E.extra),I>65535&&wt(11),U>65535&&wt(15),F?v<16e4?is(function(){try{O(null,qr(T,E))}catch(W){O(W,null)}}):f.push(xd(T,E,O)):O(null,T)}catch(W){O(W,null)}x=m},x,g=0;g<l;++g)p(g),g=x;return d}function d_(i,t){t||(t={});var e=Object.create(null),n=[];_h(i,"",e,t);var s=0,r=0;for(var a in e){var o=e[a],l=o[0],c=o[1],f=c.level==0?0:8,d=Oi(a),h=d.length,u=c.comment,p=u&&Oi(u),x=p?p.length:0,g=Vr(c.extra);h>65535&&wt(11),x>65535&&wt(15);var m=f?qr(l,c):l,_=m.length,b=qs();b.p(l),n.push(Ys(c,{size:l.length,crc:b.d(),c:m,f:d,m:p,u:h!=a.length||p&&u.length!=x,o:s,compression:f}));var T=30+h+g+Hs(l.length,_,-1)+_;r+=T+46+h+g+Hs(l.length,_,s)+x,s+=T}for(var E=new Vt(r+yh(n.length,s)),w=s,v=r-s,M=0;M<n.length;++M){var d=n[M];E.set(d.c,Vs(E,d.o,d,d.f,d.u,d.c.length,-1)),s=Vs(E,s,d,d.f,d.u,d.c.length,d.o,d.m)}return Mh(E,s,0,n.length,v,w),E}function v_(i,t,e){e||(e=t,t={}),typeof e!="function"&&wt(7);var n=[],s=function(){for(var _=0;_<n.length;++_)n[_]()},r=Object.create(null),a=function(_,b){is(function(){e(_,b)})};is(function(){a=e});for(var o=i.length,l=o-22;be(i,l)!=101010256;--l)if(l<0||o-l>65558)return a(wt(13,0,1),null),s;var c=tn(i,l+8),f=be(i,l+16);if(be(i,l-20)==117853008){var d=ns(i,l-12);be(i,d)==101075792&&(c=be(i,d+32),f=ns(i,d+48))}if(c)for(var h=c,u=t&&t.filter,p=t&&t.filenameDecoder,x=function(_){var b,T=function(O,W){O?(_=h,s(),a(O,null)):(W&&(r[b]=W),--c||a(null,r))};try{var E=Cd(i,f,p),w=E[0],v=E[1],M=E[2],I=E[3],R=E[4],D=E[5],U=E[6],L=E[7],F=Ed(i,L);b=R,f=D,(f>o||F+M>o||w==8&&I>M*1032)&&wt(13),!u||u({name:b,compression:w,mtime:v,attrs:U,size:M,originalSize:I})?w?w==8?I<524288||M>.8*I?is(function(){try{T(null,Qs(i.subarray(F,F+M),{out:new Vt(I)}))}catch(O){T(O,null)}}):n.push(xh(wn(i,F,F+M),{size:I,consume:!0},T)):wt(14,"unknown compression type "+w):T(null,wn(i,F,F+M)):T(null,null)}catch(O){T(O,null)}g=_},g,m=0;m<h;++m)x(m),m=g;else a(null,r);return s}function x_(i,t){for(var e=Object.create(null),n=i.length,s=n-22;be(i,s)!=101010256;--s)(s<0||n-s>65558)&&wt(13);var r=tn(i,s+8),a=be(i,s+16);if(be(i,s-20)==117853008){var o=ns(i,s-12);be(i,o)==101075792&&(r=be(i,o+32),a=ns(i,o+48))}if(!r)return e;for(var l=t&&t.filter,c=t&&t.filenameDecoder,f=0;f<r;++f){var d=Cd(i,a,c),h=d[0],u=d[1],p=d[2],x=d[3],g=d[4],m=d[5],_=d[6],b=d[7],T=Ed(i,b);a=m,(a>n||T+p>n||h==8&&x>p*1032)&&wt(13),(!l||l({name:g,compression:h,mtime:u,attrs:_,size:p,originalSize:x}))&&(h?h==8?e[g]=Qs(i.subarray(T,T+p),{out:new Vt(x)}):wt(14,"unknown compression type "+h):e[g]=wn(i,T,T+p))}return e}var Kf,Kx,Vt,en,Wr,Gs,Ws,kr,jf,td,hh,hl,ed,nd,th,Hr,mi,oe,Sn,vi,oe,oe,oe,oe,ks,oe,id,sd,rd,ad,ol,Mn,ll,Xs,wn,Qx,od,wt,Xr,Kn,Bs,cl,ul,eh,zs,gl,nh,ld,gi,cd,hd,qs,vl,ss,Ys,jx,al,ud,$s,Zs,fd,dd,pd,md,Bi,uh,Js,Ks,tn,be,ns,ae,Qn,fh,dh,gd,ph,mh,gh,bn,vd,nn,vh,ih,t_,fl,_d,rh,n_,pl,Md,oh,s_,_h,Qf,lh,bd,wd,o_,l_,Td,Ed,Ad,Rd,Cd,Id,Vr,Hs,Vs,yh,Mh,Gr,c_,h_,u_,Pd,p_,m_,g_,is,Dd=wp(()=>{Kf={},Kx=(function(i,t,e,n){var s=new Worker(Kf[t]||(Kf[t]=URL.createObjectURL(new Blob([i+';addEventListener("error",function(e){e=e.error;postMessage({$e$:[e.message,e.code,e.stack]})})'],{type:"text/javascript"}))));return s.onmessage=function(r){var a=r.data,o=a.$e$;if(o){var l=new Error(o[0]);l.code=o[1],l.stack=o[2],n(l,null)}else n(null,a)},s.postMessage(e),s}),Vt=Uint8Array,en=Uint16Array,Wr=Int32Array,Gs=new Vt([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Ws=new Vt([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),kr=new Vt([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),jf=function(i,t){for(var e=new en(31),n=0;n<31;++n)e[n]=t+=1<<i[n-1];for(var s=new Wr(e[30]),n=1;n<30;++n)for(var r=e[n];r<e[n+1];++r)s[r]=r-e[n]<<5|n;return{b:e,r:s}},td=jf(Gs,2),hh=td.b,hl=td.r;hh[28]=258,hl[258]=28;ed=jf(Ws,0),nd=ed.b,th=ed.r,Hr=new en(32768);for(oe=0;oe<32768;++oe)mi=(oe&43690)>>1|(oe&21845)<<1,mi=(mi&52428)>>2|(mi&13107)<<2,mi=(mi&61680)>>4|(mi&3855)<<4,Hr[oe]=((mi&65280)>>8|(mi&255)<<8)>>1;Sn=(function(i,t,e){for(var n=i.length,s=0,r=new en(t);s<n;++s)i[s]&&++r[i[s]-1];var a=new en(t);for(s=1;s<t;++s)a[s]=a[s-1]+r[s-1]<<1;var o;if(e){o=new en(1<<t);var l=15-t;for(s=0;s<n;++s)if(i[s])for(var c=s<<4|i[s],f=t-i[s],d=a[i[s]-1]++<<f,h=d|(1<<f)-1;d<=h;++d)o[Hr[d]>>l]=c}else for(o=new en(n),s=0;s<n;++s)i[s]&&(o[s]=Hr[a[i[s]-1]++]>>15-i[s]);return o}),vi=new Vt(288);for(oe=0;oe<144;++oe)vi[oe]=8;for(oe=144;oe<256;++oe)vi[oe]=9;for(oe=256;oe<280;++oe)vi[oe]=7;for(oe=280;oe<288;++oe)vi[oe]=8;ks=new Vt(32);for(oe=0;oe<32;++oe)ks[oe]=5;id=Sn(vi,9,0),sd=Sn(vi,9,1),rd=Sn(ks,5,0),ad=Sn(ks,5,1),ol=function(i){for(var t=i[0],e=1;e<i.length;++e)i[e]>t&&(t=i[e]);return t},Mn=function(i,t,e){var n=t/8|0;return(i[n]|i[n+1]<<8)>>(t&7)&e},ll=function(i,t){var e=t/8|0;return(i[e]|i[e+1]<<8|i[e+2]<<16)>>(t&7)},Xs=function(i){return(i+7)/8|0},wn=function(i,t,e){return(t==null||t<0)&&(t=0),(e==null||e>i.length)&&(e=i.length),new Vt(i.subarray(t,e))},Qx={UnexpectedEOF:0,InvalidBlockType:1,InvalidLengthLiteral:2,InvalidDistance:3,StreamFinished:4,NoStreamHandler:5,InvalidHeader:6,NoCallback:7,InvalidUTF8:8,InvalidExtraField:9,InvalidDate:10,FilenameTooLong:11,StreamFinishing:12,InvalidZipData:13,UnknownCompressionMethod:14,CommentTooLong:15},od=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","invalid extra field","date not in range 1980-2099","filename too long","stream finishing","invalid zip data","comment too long"],wt=function(i,t,e){var n=new Error(t||od[i]);if(n.code=i,Error.captureStackTrace&&Error.captureStackTrace(n,wt),!e)throw n;return n},Xr=function(i,t,e,n){var s=i.length,r=n?n.length:0,a=s*8,o=!e,l=t.i,c=o||l!=2,f=t.f||0,d=t.p||0,h=t.b||0,u=t.l,p=t.d,x=t.m,g=t.n;if(!s||f&&!u)return o?new Vt(0):e.subarray(0,t.b||0);o&&(e=new Vt(s*3));var m=function(At){var Kt=e.length;if(At>Kt){var Gt=new Vt(Math.max(Kt*2,At));Gt.set(e),e=Gt}};do{if(!u){f=Mn(i,d,1);var _=Mn(i,d+1,3);if(d+=3,_)if(_==1)u=sd,p=ad,x=9,g=5;else if(_==2){var w=Mn(i,d,31)+257,v=Mn(i,d+10,15)+4,M=w+Mn(i,d+5,31)+1;d+=14;for(var I=new Vt(M),R=new Vt(19),D=0;D<v;++D)R[kr[D]]=Mn(i,d+D*3,7);d+=v*3;for(var U=ol(R),L=(1<<U)-1,F=Sn(R,U,1),D=0;D<M;){var O=F[Mn(i,d,L)];d+=O&15;var b=O>>4;if(b<16)I[D++]=b;else{var W=0,B=0;for(b==16?(B=3+Mn(i,d,3),d+=2,W=I[D-1]):b==17?(B=3+Mn(i,d,7),d+=3):b==18&&(B=11+Mn(i,d,127),d+=7);B--;)I[D++]=W}}var Z=I.subarray(0,w),H=I.subarray(w);x=ol(Z),g=ol(H),u=Sn(Z,x,1),p=Sn(H,g,1)}else wt(1);else{var b=Xs(d)+4,T=i[b-4]|i[b-3]<<8,E=b+T;if(E>s){l&&wt(0);break}c&&m(h+T),e.set(i.subarray(b,Math.min(E,b+e.length-h)),h),t.b=h+=T,t.p=d=E*8,t.f=f;continue}if(d>a){l&&wt(0);break}}c&&m(h+131072);for(var K=(1<<x)-1,st=(1<<g)-1,gt=d;;gt=d){var W=u[ll(i,d)&K],It=W>>4;if(d+=W&15,d>a){l&&wt(0);break}if(W||wt(2),It<256)e[h++]=It;else if(It==256){gt=d,u=null;break}else{var $=It-254;if(It>264){var D=It-257,k=Gs[D];$=Mn(i,d,(1<<k)-1)+hh[D],d+=k}var pt=p[ll(i,d)&st],St=pt>>4;pt||wt(3),d+=pt&15;var H=nd[St];if(St>3){var k=Ws[St];H+=ll(i,d)&(1<<k)-1,d+=k}if(d>a){l&&wt(0);break}c&&m(h+131072);var lt=h+$;if(h<H){var Ut=r-H,ce=Math.min(H,lt);for(Ut+h<0&&wt(3);h<ce;++h)e[h]=n[Ut+h]}for(;h<lt;++h)e[h]=e[h-H]}}t.l=u,t.p=gt,t.b=h,t.f=f,u&&(f=1,t.m=x,t.d=p,t.n=g)}while(!f&&(c||h<e.length));return h!=e.length&&o?wn(e,0,h):e.subarray(0,h)},Kn=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8},Bs=function(i,t,e){e<<=t&7;var n=t/8|0;i[n]|=e,i[n+1]|=e>>8,i[n+2]|=e>>16},cl=function(i,t){for(var e=[],n=0;n<i.length;++n)i[n]&&e.push({s:n,f:i[n]});var s=e.length,r=e.slice();if(s<=1){var a=s&&e[0].s,o=new Vt(a+1);return o[a]=1,{t:o,l:1}}e.sort(function(w,v){return w.f-v.f}),e.push({s:-1,f:25001});var l=e[0],c=e[1],f=0,d=1,h=2;for(e[0]={s:-1,f:l.f+c.f,l,r:c};d!=s-1;)l=e[e[f].f<e[h].f?f++:h++],c=e[f!=d&&e[f].f<e[h].f?f++:h++],e[d++]={s:-1,f:l.f+c.f,l,r:c};for(var u=r[0].s,n=1;n<s;++n)r[n].s>u&&(u=r[n].s);var p=new en(u+1),x=ul(e[d-1],p,0);if(x>t){var n=0,g=0,m=x-t,_=1<<m;for(r.sort(function(v,M){return p[M.s]-p[v.s]||v.f-M.f});n<s;++n){var b=r[n].s;if(p[b]>t)g+=_-(1<<x-p[b]),p[b]=t;else break}for(g>>=m;g>0;){var T=r[n].s;p[T]<t?g-=1<<t-p[T]++-1:++n}for(;n>=0&&g;--n){var E=r[n].s;p[E]==t&&(--p[E],++g)}x=t}return{t:new Vt(p),l:x}},ul=function(i,t,e){return i.s==-1?Math.max(ul(i.l,t,e+1),ul(i.r,t,e+1)):t[i.s]=e},eh=function(i){for(var t=i.length;t&&!i[--t];);for(var e=new en(++t),n=0,s=i[0],r=1,a=function(l){e[n++]=l},o=1;o<=t;++o)if(i[o]==s&&o!=t)++r;else{if(!s&&r>2){for(;r>138;r-=138)a(32754);r>2&&(a(r>10?r-11<<5|28690:r-3<<5|12305),r=0)}else if(r>3){for(a(s),--r;r>6;r-=6)a(8304);r>2&&(a(r-3<<5|8208),r=0)}for(;r--;)a(s);r=1,s=i[o]}return{c:e.subarray(0,n),n:t}},zs=function(i,t){for(var e=0,n=0;n<t.length;++n)e+=i[n]*t[n];return e},gl=function(i,t,e){var n=e.length,s=Xs(t+2);i[s]=n,i[s+1]=n>>8,i[s+2]=i[s]^255,i[s+3]=i[s+1]^255;for(var r=0;r<n;++r)i[s+r+4]=e[r];return(s+4+n)*8},nh=function(i,t,e,n,s,r,a,o,l,c,f){Kn(t,f++,e),++s[256];for(var d=cl(s,15),h=d.t,u=d.l,p=cl(r,15),x=p.t,g=p.l,m=eh(h),_=m.c,b=m.n,T=eh(x),E=T.c,w=T.n,v=new en(19),M=0;M<_.length;++M)++v[_[M]&31];for(var M=0;M<E.length;++M)++v[E[M]&31];for(var I=cl(v,7),R=I.t,D=I.l,U=19;U>4&&!R[kr[U-1]];--U);var L=c+5<<3,F=zs(s,vi)+zs(r,ks)+a,O=zs(s,h)+zs(r,x)+a+14+3*U+zs(v,R)+2*v[16]+3*v[17]+7*v[18];if(l>=0&&L<=F&&L<=O)return gl(t,f,i.subarray(l,l+c));var W,B,Z,H;if(Kn(t,f,1+(O<F)),f+=2,O<F){W=Sn(h,u,0),B=h,Z=Sn(x,g,0),H=x;var K=Sn(R,D,0);Kn(t,f,b-257),Kn(t,f+5,w-1),Kn(t,f+10,U-4),f+=14;for(var M=0;M<U;++M)Kn(t,f+3*M,R[kr[M]]);f+=3*U;for(var st=[_,E],gt=0;gt<2;++gt)for(var It=st[gt],M=0;M<It.length;++M){var $=It[M]&31;Kn(t,f,K[$]),f+=R[$],$>15&&(Kn(t,f,It[M]>>5&127),f+=It[M]>>12)}}else W=id,B=vi,Z=rd,H=ks;for(var M=0;M<o;++M){var k=n[M];if(k>255){var $=k>>18&31;Bs(t,f,W[$+257]),f+=B[$+257],$>7&&(Kn(t,f,k>>23&31),f+=Gs[$]);var pt=k&31;Bs(t,f,Z[pt]),f+=H[pt],pt>3&&(Bs(t,f,k>>5&8191),f+=Ws[pt])}else Bs(t,f,W[k]),f+=B[k]}return Bs(t,f,W[256]),f+B[256]},ld=new Wr([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),gi=new Vt(0),cd=function(i,t,e,n,s,r){var a=r.z==null?i.length:r.z,o=new Vt(n+a+5*(1+Math.ceil(a/7e3))+s),l=o.subarray(n,o.length-s),c=r.l,f=(r.r||0)&7,d=r.w||0;if(t){f&&(l[0]=r.r>>3);for(var h=ld[t-1],u=h>>13,p=h&8191,x=(1<<e)-1,g=r.p||new en(32768),m=r.h||new en(x+1),_=Math.ceil(e/3),b=2*_,T=function(fe){return(i[fe]^i[fe+1]<<_^i[fe+2]<<b)&x},E=new Wr(25e3),w=new en(288),v=new en(32),M=0,I=0,R=r.i||0,D=0,U=d;R+2<a;++R){var L=T(R),F=R&32767,O=m[L];if(g[F]=O,m[L]=F,d<=R){var W=a-R;if((M>7e3||D>24576)&&(W>423||!c)){f=nh(i,l,0,E,w,v,I,D,U,R-U,f),D=M=I=0,U=R;for(var B=0;B<286;++B)w[B]=0;for(var B=0;B<30;++B)v[B]=0}var Z=2,H=0,K=p,st=F-O&32767;if(W>2&&L==T(R-st))for(var gt=Math.min(u,W)-1,It=Math.min(32767,R),$=Math.min(258,W);st<=It&&--K&&F!=O;){if(i[R+Z]==i[R+Z-st]){for(var k=0;k<$&&i[R+k]==i[R+k-st];++k);if(k>Z){if(Z=k,H=st,k>gt)break;for(var pt=Math.min(st,k-2),St=0,B=0;B<pt;++B){var lt=R-st+B&32767,Ut=g[lt],ce=lt-Ut&32767;ce>St&&(St=ce,O=lt)}}}F=O,O=g[F],st+=F-O&32767}if(H){E[D++]=268435456|hl[Z]<<18|th[H];var At=hl[Z]&31,Kt=th[H]&31;I+=Gs[At]+Ws[Kt],++w[257+At],++v[Kt],d=R+Z,++M}else E[D++]=i[R],++w[i[R]]}}for(R=Math.max(R,d);R<a;++R)E[D++]=i[R],++w[i[R]];f=nh(i,l,c,E,w,v,I,D,U,R-U,f),c||(r.r=f&7|l[f/8|0]<<3,f-=7,r.h=m,r.p=g,r.i=R)}else{for(var Gt=Math.max(a,d+c),R=d;R<Gt;R+=65535){var Wt=R+65535;Wt>=a&&(l[f/8|0]=c,Wt=a),f=gl(l,f+1,i.subarray(R,Wt))}r.i=a}return wn(o,0,n+Xs(f)+s)},hd=(function(){for(var i=new Int32Array(256),t=0;t<256;++t){for(var e=t,n=9;--n;)e=(e&1&&-306674912)^e>>>1;i[t]=e}return i})(),qs=function(){var i=-1;return{p:function(t){for(var e=i,n=0;n<t.length;++n)e=hd[e&255^t[n]]^e>>>8;i=e},d:function(){return~i}}},vl=function(){var i=1,t=0;return{p:function(e){for(var n=i,s=t,r=e.length|0,a=0;a!=r;){for(var o=Math.min(a+2655,r);a<o;++a)s+=n+=e[a];n=(n&65535)+15*(n>>16),s=(s&65535)+15*(s>>16)}i=n,t=s},d:function(){return i%=65521,t%=65521,(i&255)<<24|(i&65280)<<8|(t&255)<<8|t>>8}}},ss=function(i,t,e,n,s){if(!s&&(s={l:1},t.dictionary)){var r=t.dictionary.subarray(-32768),a=new Vt(r.length+i.length);a.set(r),a.set(i,r.length),i=a,s.w=r.length}return cd(i,t.level==null?6:t.level,t.mem==null?s.l?Math.ceil(Math.max(8,Math.min(13,Math.log(i.length)))*1.5):20:12+t.mem,e,n,s)},Ys=function(i,t){var e={};for(var n in i)e[n]=i[n];for(var n in t)e[n]=t[n];return e},jx=function(i,t,e){for(var n=i(),s=i.toString(),r=s.slice(s.indexOf("[")+1,s.lastIndexOf("]")).replace(/\s+/g,"").split(","),a=0;a<n.length;++a){var o=n[a],l=r[a];if(typeof o=="function"){t+=";"+l+"=";var c=o.toString();if(o.prototype)if(c.indexOf("[native code]")!=-1){var f=c.indexOf(" ",8)+1;t+=c.slice(f,c.indexOf("(",f))}else{t+=c;for(var d in o.prototype)t+=";"+l+".prototype."+d+"="+o.prototype[d].toString()}else t+=c}else e[l]=o}return t},al=[],ud=function(i,t,e,n,s){if(!al[n]){for(var r="",a={},o=0;o<i.length;++o)r=jx(i[o],r,a);al[n]={c:r,e:a}}var l=Ys({},al[n].e);return Kx(al[n].c+";$x$="+e.toString()+";onmessage=function(e){for(var k in e.data)self[k]=e.data[k];"+t+"}",n,l,s)},$s=function(){return[Vt,en,Wr,Gs,Ws,kr,hh,nd,sd,ad,Hr,od,Sn,ol,Mn,ll,Xs,wn,wt,Xr,Qs,Bi,uh]},Zs=function(){return[Vt,en,Wr,Gs,Ws,kr,hl,th,id,vi,rd,ks,Hr,ld,gi,Sn,Kn,Bs,cl,ul,eh,zs,gl,nh,Xs,wn,cd,ss,qr,Bi]},fd=function(){return[fh,ph,ae,qs,hd]},dd=function(){return[dh,gd]},pd=function(){return[mh,ae,vl]},md=function(){return[gh]},Bi=function(i){return postMessage(i,[i.buffer])},uh=function(i){return i&&{out:i.size&&new Vt(i.size),dictionary:i.dictionary}},Js=function(i,t,e,n,s,r){var a=ud(e,"onmessage=$x$",n,s,function(o,l){a.terminate(),r(o,l)});return a.postMessage([i,t],t.consume?[i.buffer]:[]),function(){a.terminate()}},Ks=function(i,t,e,n,s,r,a){var o=0,l=ud(i,"var s;onmessage=function(e){var m=e.data;Array.isArray(m)?m[0]?(s.push(m[0],m[1]),postMessage([m[0].length])):s.flush(m[1]):(s=$x$(m)).ondata=function(d,f){postMessage([d,f],[d.buffer])}}",n,s,function(c,f){t.ondata||wt(5),c?(l.terminate(),t.ondata(c,null,null)):Array.isArray(f)?f.length==1?(t.queuedSize-=f[0],t.ondrain&&t.ondrain(f[0]),o==3&&!t.queuedSize&&l.terminate()):(f[1]&&(o|=2),t.ondata(c,f[0],f[1])):a(f)});l.postMessage(e),t.queuedSize=0,t.push=function(c,f){t.ondata||wt(5),o&&t.ondata(wt(4,0,1),null,null),t.queuedSize+=c.length,f&&(o|=1),l.postMessage([c,f],Object.prototype.toString.call(c.buffer)=="[object ArrayBuffer]"?[c.buffer]:[])},t.terminate=function(){l.terminate()},r&&(t.flush=function(c){l.postMessage([0,c])})},tn=function(i,t){return i[t]|i[t+1]<<8},be=function(i,t){return(i[t]|i[t+1]<<8|i[t+2]<<16|i[t+3]<<24)>>>0},ns=function(i,t){return be(i,t)+be(i,t+4)*4294967296},ae=function(i,t,e){for(;e;++t)i[t]=e,e>>>=8},Qn=function(i,t,e){for(;e;++t)e-=i[t]=e%256,e/=256},fh=function(i,t){var e=t.filename;if(i[0]=31,i[1]=139,i[2]=8,i[8]=t.level<2?4:t.level==9?2:0,i[9]=3,t.mtime!=0&&ae(i,4,Math.floor(new Date(t.mtime||Date.now())/1e3)),e){i[3]=8;for(var n=0;n<=e.length;++n)i[n+10]=e.charCodeAt(n)}},dh=function(i){(i[0]!=31||i[1]!=139||i[2]!=8)&&wt(6,"invalid gzip data");var t=i[3],e=10;t&4&&(e+=(i[10]|i[11]<<8)+2);for(var n=(t>>3&1)+(t>>4&1);n>0;n-=!i[e++]);return e+(t&2)},gd=function(i){var t=i.length;return(i[t-4]|i[t-3]<<8|i[t-2]<<16|i[t-1]<<24)>>>0},ph=function(i){return 10+(i.filename?i.filename.length+1:0)},mh=function(i,t){var e=t.level,n=e==0?0:e<6?1:e==9?3:2;if(i[0]=120,i[1]=n<<6|(t.dictionary&&32),i[1]|=31-(i[0]<<8|i[1])%31,t.dictionary){var s=vl();s.p(t.dictionary),ae(i,2,s.d())}},gh=function(i,t){return((i[0]&15)!=8||i[0]>>4>7||(i[0]<<8|i[1])%31)&&wt(6,"invalid zlib data"),(i[1]>>5&1)==+!t&&wt(6,"invalid zlib data: "+(i[1]&32?"need":"unexpected")+" dictionary"),(i[1]>>3&4)+2};bn=(function(){function i(t,e){if(typeof t=="function"&&(e=t,t={}),this.ondata=e,this.o=t||{},this.s={l:0,z:0},this.b=new Vt(98304),this.o.dictionary){var n=this.o.dictionary.subarray(-32768);this.b.set(n),this.s.z=this.s.w=n.length}}return i.prototype.p=function(t,e){this.ondata(ss(t,this.o,0,0,this.s),e)},i.prototype.push=function(t,e){this.ondata||wt(5),this.s.l&&wt(4);var n=t.length+this.s.z;if(n>this.b.length){if(n>2*this.b.length-32768){var s=new Vt(n&-32768);s.set(this.b.subarray(0,this.s.z)),this.b=s}var r=this.b.length-this.s.z;this.b.set(t.subarray(0,r),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(t.subarray(r),32768),this.s.z=t.length-r+32768,this.s.i=32766,this.s.w=32768}else this.b.set(t,this.s.z),this.s.z+=t.length;this.s.l=e&1,(this.s.z>this.s.w+8191||e)&&(this.p(this.b,e||!1),this.s.w=this.s.i,this.s.i-=2),e&&(this.s=this.o={l:1},this.b=gi)},i.prototype.flush=function(t){if(this.ondata||wt(5),this.s.l&&wt(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2,t){var e=new Vt(6);e[0]=this.s.r>>3;var n=gl(e,(this.s.r&7)+1,gi);this.s.r=0,this.ondata(e.subarray(0,n>>3),!1)}},i})(),vd=(function(){function i(t,e){Ks([Zs,function(){return[bn]}],this,rs.call(this,t,e),function(n){return new bn(n)},6,1)}return i})();nn=(function(){function i(t,e){typeof t=="function"&&(e=t,t={}),this.ondata=e;var n=t&&t.dictionary&&t.dictionary.subarray(-32768);this.s={i:0,b:n?n.length:0},this.o=new Vt(32768),this.p=new Vt(0),n&&this.o.set(n)}return i.prototype.e=function(t){if(this.ondata||wt(5),this.d&&wt(4),!this.p.length)this.p=t;else if(t.length){var e=new Vt(this.p.length+t.length);e.set(this.p),e.set(t,this.p.length),this.p=e}},i.prototype.c=function(t){this.s.i=+(this.d=t||!1);var e=this.s.b,n=Xr(this.p,this.s,this.o);if(this.ondata(wn(n,e,this.s.b),this.d),this.o=new Vt(n.buffer,n.byteOffset),this.s.b>262144){var s=this.o.subarray(this.s.b-32768,this.s.b);this.o.length>1048575&&(this.o=new Vt(524288)),this.o.set(s),this.s.b=32768}this.p=wn(this.p,this.s.p/8|0),this.s.p&=7},i.prototype.push=function(t,e){this.e(t),this.c(e)},i})(),vh=(function(){function i(t,e){Ks([$s,function(){return[nn]}],this,rs.call(this,t,e),function(n){return new nn(n)},7,0)}return i})();ih=(function(){function i(t,e){this.c=qs(),this.l=0,this.v=1,bn.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),this.l+=t.length,bn.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var n=ss(t,this.o,this.v&&ph(this.o),e&&8,this.s);this.v&&(fh(n,this.o),this.v=0),e&&(ae(n,n.length-8,this.c.d()),ae(n,n.length-4,this.l)),this.ondata(n,e)},i.prototype.flush=function(t){bn.prototype.flush.call(this,t)},i})(),t_=(function(){function i(t,e){Ks([Zs,fd,function(){return[bn,ih]}],this,rs.call(this,t,e),function(n){return new ih(n)},8,1)}return i})();fl=(function(){function i(t,e){this.v=1,this.r=0,nn.call(this,t,e)}return i.prototype.push=function(t,e){for(;;){if(nn.prototype.e.call(this,t),this.r+=t.length,this.v){var n=this.p.subarray(this.v-1),s=n.length>3?dh(n):4;if(s>n.length){if(!e)return}else this.v>1&&this.onmember&&this.onmember(this.r-n.length);this.p=n.subarray(s),this.v=0}if(nn.prototype.c.call(this,0),!this.s.f||this.s.l)break;this.v=Xs(this.s.p)+9,this.s={i:0},this.o=new Vt(0),t=new Vt(0)}e&&nn.prototype.c.call(this,e)},i})(),_d=(function(){function i(t,e){var n=this;Ks([$s,dd,function(){return[nn,fl]}],this,rs.call(this,t,e),function(s){var r=new fl(s);return r.onmember=function(a){return postMessage(a)},r},9,0,function(s){return n.onmember&&n.onmember(s)})}return i})();rh=(function(){function i(t,e){this.c=vl(),this.v=1,bn.call(this,t,e)}return i.prototype.push=function(t,e){this.c.p(t),bn.prototype.push.call(this,t,e)},i.prototype.p=function(t,e){var n=ss(t,this.o,this.v&&(this.o.dictionary?6:2),e&&4,this.s);this.v&&(mh(n,this.o),this.v=0),e&&ae(n,n.length-4,this.c.d()),this.ondata(n,e)},i.prototype.flush=function(t){bn.prototype.flush.call(this,t)},i})(),n_=(function(){function i(t,e){Ks([Zs,pd,function(){return[bn,rh]}],this,rs.call(this,t,e),function(n){return new rh(n)},10,1)}return i})();pl=(function(){function i(t,e){nn.call(this,t,e),this.v=t&&t.dictionary?2:1}return i.prototype.push=function(t,e){if(nn.prototype.e.call(this,t),this.v){if(this.p.length<6&&!e)return;this.p=this.p.subarray(gh(this.p,this.v-1)),this.v=0}e&&(this.p.length<4&&wt(6,"invalid zlib data"),this.p=this.p.subarray(0,-4)),nn.prototype.c.call(this,e)},i})(),Md=(function(){function i(t,e){Ks([$s,md,function(){return[nn,pl]}],this,rs.call(this,t,e),function(n){return new pl(n)},11,0)}return i})();oh=(function(){function i(t,e){this.o=rs.call(this,t,e)||{},this.G=fl,this.I=nn,this.Z=pl}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,n){t.ondata(e,n)}},i.prototype.push=function(t,e){if(this.ondata||wt(5),this.s)this.s.push(t,e);else{if(this.p&&this.p.length){var n=new Vt(this.p.length+t.length);n.set(this.p),n.set(t,this.p.length),this.p=n}else this.p=t;(this.p.length>2||e)&&(this.s=this.p[0]==31&&this.p[1]==139&&this.p[2]==8?new this.G(this.o):(this.p[0]&15)!=8||this.p[0]>>4>7||(this.p[0]<<8|this.p[1])%31?new this.I(this.o):new this.Z(this.o),this.i(),this.s.push(this.p,e),this.p=null)}},i})(),s_=(function(){function i(t,e){oh.call(this,t,e),this.queuedSize=0,this.G=_d,this.I=vh,this.Z=Md}return i.prototype.i=function(){var t=this;this.s.ondata=function(e,n,s){t.ondata(e,n,s)},this.s.ondrain=function(e){t.queuedSize-=e,t.ondrain&&t.ondrain(e)}},i.prototype.push=function(t,e){this.queuedSize+=t.length,oh.prototype.push.call(this,t,e)},i})();_h=function(i,t,e,n){for(var s in i){var r=i[s],a=t+s,o=n;Array.isArray(r)&&(o=Ys(n,r[1]),r=r[0]),ArrayBuffer.isView(r)?e[a]=[r,o]:(e[a+="/"]=[new Vt(0),o],_h(r,a,e,n))}},Qf=typeof TextEncoder<"u"&&new TextEncoder,lh=typeof TextDecoder<"u"&&new TextDecoder,bd=0;try{lh.decode(gi,{stream:!0}),bd=1}catch{}wd=function(i){for(var t="",e=0;;){var n=i[e++],s=(n>127)+(n>223)+(n>239);if(e+s>i.length)return{s:t,r:wn(i,e-1)};s?s==3?(n=((n&15)<<18|(i[e++]&63)<<12|(i[e++]&63)<<6|i[e++]&63)-65536,t+=String.fromCharCode(55296|n>>10,56320|n&1023)):s&1?t+=String.fromCharCode((n&31)<<6|i[e++]&63):t+=String.fromCharCode((n&15)<<12|(i[e++]&63)<<6|i[e++]&63):t+=String.fromCharCode(n)}},o_=(function(){function i(t){this.ondata=t,bd?this.t=new TextDecoder:this.p=gi}return i.prototype.push=function(t,e){if(this.ondata||wt(5),e=!!e,this.t){this.ondata(this.t.decode(t,{stream:!0}),e),e&&(this.t.decode().length&&wt(8),this.t=null);return}this.p||wt(4);var n=new Vt(this.p.length+t.length);n.set(this.p),n.set(t,this.p.length);var s=wd(n),r=s.s,a=s.r;e?(a.length&&wt(8),this.p=null):this.p=a,this.ondata(r,e)},i})(),l_=(function(){function i(t){this.ondata=t,this.p=""}return i.prototype.push=function(t,e){if(this.ondata||wt(5),this.d&&wt(4),t=this.p+t,t&&!e){var n=t.length-((t.charCodeAt(t.length-1)&64512)==55296);this.p=t.slice(n),t=t.slice(0,n)}this.ondata(Oi(t),this.d=e||!1)},i})();Td=function(i){return i==1?3:i<6?2:i==9?1:0},Ed=function(i,t){return t+30+tn(i,t+26)+tn(i,t+28)},Ad=function(i,t,e){return t?ch(i):e?e(i):ch(i,!0)},Rd=function(i){return new Date((i>>25)+1980,(i>>21&15)-1,i>>16&31,i>>11&31,i>>5&63,(i&31)<<1)},Cd=function(i,t,e){var n=tn(i,t+28),s=tn(i,t+30),r=Ad(i.subarray(t+46,t+46+n),tn(i,t+8)&2048,e),a=t+46+n,o=Id(i,a,s,be(i,t+20),be(i,t+24),be(i,t+42)),l=o[0],c=o[1],f=o[2];return[tn(i,t+10),Rd(be(i,t+12)),l,c,r,a+s+tn(i,t+32),be(i,t+38),f]},Id=function(i,t,e,n,s,r){var a=n==4294967295,o=s==4294967295,l=r==4294967295,c=t+e,f=a+o+l;if(f){for(;t+4<c;t+=4+tn(i,t+2))if(tn(i,t)==1)return[a?ns(i,t+4+8*o):n,o?ns(i,t+4):s,l?ns(i,t+4+8*(o+a)):r,1]}return[n,s,r,0]},Vr=function(i){var t=0;if(i)for(var e in i){var n=i[e].length;t+=n+4}return t>65535&&wt(9),t},Hs=function(i,t,e){return Math.max(i,t,e)>4294967295?e<0?20:28:0},Vs=function(i,t,e,n,s,r,a,o){var l=n.length,c=o&&o.length,f=e.extra,d=e.size;f&&f[1]&&wt(9),ae(i,t,a>=0?33639248:67324752),t+=4,a>=0&&(i[t++]=20,i[t++]=e.os),i[t]=20,t+=2,i[t++]=e.flag<<1|(r<0&&8),i[t++]=s&&8,i[t++]=e.compression,i[t++]=e.compression>>8;var h=new Date(e.mtime==null?Date.now():e.mtime),u=h.getFullYear()-1980;if((u<0||u>119)&&wt(10),ae(i,t,u<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),t+=4,r>=0){var p=Hs(d,r,a);if(p){var x=new Vt(p-4);f=Ys(f||{},{1:x}),Qn(x,0,d),Qn(x,8,r),a>=0&&(Qn(x,16,a),a=4294967295),d=r=4294967295}ae(i,t,e.crc),ae(i,t+4,r),ae(i,t+8,d)}ae(i,t+12,l),ae(i,t+14,Vr(f)),t+=16,a>=0&&(ae(i,t,c),ae(i,t+6,e.attrs),ae(i,t+10,a),t+=14),i.set(n,t),t+=l;for(var g in f){var m=f[g],_=m.length;ae(i,t,+g),ae(i,t+2,_),i.set(m,t+4),t+=4+_}return c&&(i.set(o,t),t+=c),t},yh=function(i,t){return i>65535||t>4294967295?98:22},Mh=function(i,t,e,n,s,r){(n>65535||r>4294967295)&&(ae(i,t,101075792),i[t+4]=44,i[t+12]=i[t+14]=45,Qn(i,t+24,n),Qn(i,t+32,n),Qn(i,t+40,s),Qn(i,t+48,r),ae(i,t+56,117853008),Qn(i,t+64,t+e),i[t+72]=1,n=65535,s=r=4294967295,t+=76),ae(i,t,101010256),ae(i,t+8,n),ae(i,t+10,n),ae(i,t+12,s),ae(i,t+16,r)},Gr=(function(){function i(t){this.filename=t,this.c=qs(),this.size=0,this.compression=0}return i.prototype.process=function(t,e){this.ondata(null,t,e)},i.prototype.push=function(t,e){this.ondata||wt(5),this.c.p(t),this.size+=t.length,e&&(this.crc=this.c.d()),this.process(t,e||!1)},i})(),c_=(function(){function i(t,e){var n=this;e||(e={}),Gr.call(this,t),this.d=new bn(e,function(s,r){n.ondata(null,s,r)}),this.compression=8,this.flag=Td(e.level)}return i.prototype.process=function(t,e){try{this.d.push(t,e)}catch(n){this.ondata(n,null,null)}},i.prototype.push=function(t,e){Gr.prototype.push.call(this,t,e)},i})(),h_=(function(){function i(t,e){var n=this;e||(e={}),Gr.call(this,t),this.d=new vd(e,function(s,r,a){n.ondata(s,r,a)}),this.compression=8,this.flag=Td(e.level),this.terminate=this.d.terminate}return i.prototype.process=function(t,e){this.d.push(t,e)},i.prototype.push=function(t,e){Gr.prototype.push.call(this,t,e)},i})(),u_=(function(){function i(t){this.ondata=t,this.u=[],this.d=1}return i.prototype.add=function(t){var e=this;this.ondata||wt(5);try{this.d&2&&wt(4+(this.d&1)*8);var n=Oi(t.filename),s=n.length,r=t.comment,a=r&&Oi(r),o=a?a.length:0,l=s!=t.filename.length||a&&r.length!=o,c=s+Vr(t.extra)+30;s>65535&&wt(11),o>65535&&wt(15);var f=new Vt(c);Vs(f,0,t,n,l,-1,-1);var d=[f],h=function(){for(var m=0,_=d;m<_.length;m++){var b=_[m];e.ondata(null,b,!1)}d=[]},u=this.d;this.d=0;var p=this.u.length,x=Ys(t,{f:n,u:l,o:a,t:function(){t.terminate&&t.terminate()},r:function(){if(h(),u){var m=e.u[p+1];m?is(m.r):e.d=1}u=1}}),g=0;t.ondata=function(m,_,b){if(m)e.ondata(m,_,b),e.terminate();else if(g+=_.length,d.push(_),b){var T=Math.max(g,t.size)>4294967295,E=new Vt(T?24:16);ae(E,0,134695760),ae(E,4,t.crc),Qn(E,8,g),Qn(E,T?16:12,t.size),d.push(E),x.c=g,x.b=c+g+E.length,x.crc=t.crc,x.size=t.size,u&&x.r(),u=1}else u&&h()},this.u.push(x)}catch(m){this.ondata(m,null,null)}},i.prototype.end=function(){var t=this;if(this.d&2){this.ondata(wt(4+(this.d&1)*8,0,1),null,null);return}this.d?this.e():this.u.push({r:function(){t.d&1&&(t.u.splice(-1,1),t.e())},t:function(){}}),this.d=3},i.prototype.e=function(){for(var t=0,e=0,n=0,s=0,r=0,a=this.u;r<a.length;r++){var o=a[r];n+=46+o.f.length+Vr(o.extra)+Hs(o.size,o.c,s)+(o.o?o.o.length:0),s+=o.b}for(var l=new Vt(n+yh(this.u.length,s)),c=0,f=this.u;c<f.length;c++){var o=f[c];t=Vs(l,t,o,o.f,o.u,o.c,e,o.o),e+=o.b}Mh(l,t,s,this.u.length,n,e),this.ondata(null,l,!0),this.d=2},i.prototype.terminate=function(){for(var t=0,e=this.u;t<e.length;t++){var n=e[t];n.t()}this.d=2},i})();Pd=(function(){function i(){}return i.prototype.push=function(t,e){this.ondata(null,t,e)},i.compression=0,i})(),p_=(function(){function i(){var t=this;this.i=new nn(function(e,n){t.ondata(null,e,n)})}return i.prototype.push=function(t,e){try{this.i.push(t,e)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),m_=(function(){function i(t,e){var n=this;e<32e4?this.i=new nn(function(s,r){n.ondata(null,s,r)}):(this.i=new vh(function(s,r,a){n.ondata(s,r,a)}),this.terminate=this.i.terminate)}return i.prototype.push=function(t,e){this.i.terminate&&(t=wn(t,0));try{this.i.push(t,e)}catch(n){this.ondata(n,null,null)}},i.compression=8,i})(),g_=(function(){function i(t){this.onfile=t,this.k=[[]],this.o={0:Pd},this.c=0,this.p=gi}return i.prototype.push=function(t,e){var n=this;for(this.onfile||wt(5),this.p||wt(4);;)if(this.c>0){var s=Math.min(this.c,t.length),r=t.subarray(0,s);if(this.c-=s,this.d?this.d.push(r,!this.c):this.k[0].push(r),t=t.subarray(s),!t.length)break}else{var a=0,o=0,l=void 0,c=void 0;this.p.length?t.length?(c=new Vt(this.p.length+t.length),c.set(this.p),c.set(t,this.p.length)):c=this.p:c=t;for(var f=c.length,d=this.c,h=d&&this.d,u=function(){var m=be(c,o);if(m==67324752){a=1,l=o,p.d=null,p.c=0;var _=tn(c,o+6),b=tn(c,o+8),T=_&2048,E=_&8,w=tn(c,o+26),v=tn(c,o+28);if(f>o+30+w+v){var M=[];p.k[1]=p.k[0],p.k[0]=M,a=2;var I=Rd(be(c,o+10)),R=be(c,o+18),D=be(c,o+22),U=Ad(c.subarray(o+30,o+=30+w),T,p.filenameDecoder),L=Id(c,o,v,R,D,0),F=L[0],O=L[1],W=L[3];E&&(F=-1-W),o+=v,p.c=F;var B,Z={name:U,compression:b,mtime:I,start:function(){if(Z.ondata||wt(5),!F)Z.ondata(null,gi,!0);else{var H=n.o[b];H||Z.ondata(wt(14,"unknown compression type "+b,1),null,null),B=F<0?new H(U):new H(U,F,O),B.ondata=function(It,$,k){Z.ondata(It,$,k)};for(var K=0,st=M;K<st.length;K++){var gt=st[K];B.push(gt,!1)}n.k[0]==M&&n.c?n.d=B:B.push(gi,!0)}},terminate:function(){B&&B.terminate&&B.terminate()}};F>=0&&(Z.size=F,Z.originalSize=O),p.onfile(Z)}return"break"}else if(d){if(m==134695760)return l=o+=12+(d==-2&&8),a=3,p.c=0,"break";if(m==33639248)return l=o,a=3,p.c=0,"break"}},p=this;o<f-4;++o){var x=u();if(x==="break")break}if(this.p=gi,d<0){var g=a?c.subarray(0,l-12-(d==-2&&8)-(be(c,l-16)==134695760&&4)):c.subarray(0,o);h?h.push(g,!!a):this.k[+(a==2)].push(g)}if(t=c.subarray(o),a<2){this.p=t;break}}e&&(this.c&&wt(13),this.p=null)},i.prototype.register=function(t){this.o[t.compression]=t},i})(),is=typeof queueMicrotask=="function"?queueMicrotask:typeof setTimeout=="function"?setTimeout:function(i){i()}});var Lu=0,uc=1,Du=2;var Er=1,Nu=2,Ps=3,qn=0,ze=1,on=2,Ki=0,Ls=1,fc=2,dc=3,pc=4,uo=5;var Qi=100,Uu=101,Fu=102,Ou=103,Bu=104,zu=200,Ar=201,ku=202,Hu=203,mc=204,Rr=205,Vu=206,Gu=207,Wu=208,Xu=209,qu=210,Yu=211,$u=212,Zu=213,Ju=214,Na=0,Ua=1,Fa=2,Ss=3,Oa=4,Ba=5,za=6,ka=7,gc=0,Ku=1,Qu=2,Yn=0,vc=1,xc=2,_c=3,yc=4,Mc=5,Sc=6,bc=7;var wc=300,fi=301,Di=302,Cr=303,Ir=304,bs=1e3,Bn=1001,Ha=1002,_e=1003,fo=1004;var Tc=1005;var Re=1006,ju=1007;var di=1008;var Qe=1009,Ec=1010,Ac=1011,Ds=1012,po=1013,Dn=1014,yn=1015,ln=1016,mo=1017,go=1018,ji=1020,Rc=35902,Cc=35899,Ic=1021,Pc=1022,je=1023,kn=1026,$n=1027,Lc=1028,vo=1029,Ni=1030,xo=1031;var _o=1033,Pr=33776,Lr=33777,Dr=33778,Nr=33779,yo=35840,Mo=35841,So=35842,bo=35843,wo=36196,To=37492,Eo=37496,Ao=37488,Ro=37489,Ur=37490,Co=37491,Io=37808,Po=37809,Lo=37810,Do=37811,No=37812,Uo=37813,Fo=37814,Oo=37815,Bo=37816,zo=37817,ko=37818,Ho=37819,Vo=37820,Go=37821,Wo=36492,Xo=36494,qo=36495,Yo=36283,$o=36284,Fr=36285,Zo=36286;var ar=2300,Va=2301,Pa=2302,sc=2303,rc=2400,ac=2401,oc=2402;var tf=3200;var Dc=0,ef=1,pi="",Fe="srgb",or="srgb-linear",lr="linear",le="srgb";var La=7680;var nf=519,sf=512,rf=513,af=514,Nc=515,of=516,lf=517,Uc=518,Fc=519,Oc=35044,Bc=35048;var pn="300 es",_n=2e3,cr=2001;function Tp(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}var Ep={Int8Array,Uint8Array,Uint8ClampedArray,Int16Array,Uint16Array,Int32Array,Uint32Array,Float32Array,Float64Array};typeof Float16Array<"u"&&(Ep.Float16Array=Float16Array);function Ap(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}function ws(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function cf(){let i=ws("canvas");return i.style.display="block",i}var su={},Ts=null;function hr(...i){let t="THREE."+i.shift();Ts?Ts("log",t,...i):console.log(t,...i)}function hf(i){let t=i[0];if(typeof t=="string"&&t.startsWith("TSL:")){let e=i[1];e&&e.isStackTrace?i[0]+=" "+e.getLocation():i[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return i}function zt(...i){i=hf(i);let t="THREE."+i.shift();if(Ts)Ts("warn",t,...i);else{let e=i[0];e&&e.isStackTrace?console.warn(e.getError(t)):console.warn(t,...i)}}function Ot(...i){i=hf(i);let t="THREE."+i.shift();if(Ts)Ts("error",t,...i);else{let e=i[0];e&&e.isStackTrace?console.error(e.getError(t)):console.error(t,...i)}}function zn(...i){let t=i.join(" ");t in su||(su[t]=!0,zt(...i))}function uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}var ff={[Na]:Na,[Fa]:za,[Oa]:Oa,[Ss]:Ba,[Ua]:Ua,[za]:Fa,[ka]:ka,[Ba]:Ss},Hn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let s=n[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},We=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ul=Math.PI/180,Ga=180/Math.PI;function ts(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(We[i&255]+We[i>>8&255]+We[i>>16&255]+We[i>>24&255]+"-"+We[t&255]+We[t>>8&255]+"-"+We[t>>16&15|64]+We[t>>24&255]+"-"+We[e&63|128]+We[e>>8&255]+"-"+We[e>>16&255]+We[e>>24&255]+We[n&255]+We[n>>8&255]+We[n>>16&255]+We[n>>24&255]).toLowerCase()}function ne(i,t,e){return Math.max(t,Math.min(e,i))}function Rp(i,t){return(i%t+t)%t}function Fl(i,t,e){return(1-e)*i+e*t}function Jo(i){return Math.pow(2,Math.floor(Math.log2(i)))}function Ko(i){switch(i.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function df(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(i/e,-1)}function pf(i,t){if(t.constructor===Float32Array||typeof Float16Array<"u"&&t.constructor===Float16Array)return i;let e=Ko(t);if(e===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(i*e)}var qt=class{static{this.prototype.isVector2=!0}constructor(t=0,e=0){this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],f=n[s+2],d=n[s+3],h=r[a+0],u=r[a+1],p=r[a+2],x=r[a+3];if(d!==x||l!==h||c!==u||f!==p){let g=l*h+c*u+f*p+d*x;g<0&&(h=-h,u=-u,p=-p,x=-x,g=-g);let m=1-o;if(g<.9995){let _=Math.acos(g),b=Math.sin(_);m=Math.sin(m*_)/b,o=Math.sin(o*_)/b,l=l*m+h*o,c=c*m+u*o,f=f*m+p*o,d=d*m+x*o}else{l=l*m+h*o,c=c*m+u*o,f=f*m+p*o,d=d*m+x*o;let _=1/Math.sqrt(l*l+c*c+f*f+d*d);l*=_,c*=_,f*=_,d*=_}}t[e]=l,t[e+1]=c,t[e+2]=f,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],f=n[s+3],d=r[a],h=r[a+1],u=r[a+2],p=r[a+3];return t[e]=o*p+f*d+l*u-c*h,t[e+1]=l*p+f*h+c*d-o*u,t[e+2]=c*p+f*u+o*h-l*d,t[e+3]=f*p-o*d-l*h-c*u,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),f=o(s/2),d=o(r/2),h=l(n/2),u=l(s/2),p=l(r/2);switch(a){case"XYZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"YXZ":this._x=h*f*d+c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"ZXY":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d-h*u*p;break;case"ZYX":this._x=h*f*d-c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d+h*u*p;break;case"YZX":this._x=h*f*d+c*u*p,this._y=c*u*d+h*f*p,this._z=c*f*p-h*u*d,this._w=c*f*d-h*u*p;break;case"XZY":this._x=h*f*d-c*u*p,this._y=c*u*d-h*f*p,this._z=c*f*p+h*u*d,this._w=c*f*d+h*u*p;break;default:zt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],f=e[6],d=e[10],h=n+o+d;if(h>0){let u=.5/Math.sqrt(h+1);this._w=.25/u,this._x=(f-l)*u,this._y=(r-c)*u,this._z=(a-s)*u}else if(n>o&&n>d){let u=2*Math.sqrt(1+n-o-d);this._w=(f-l)/u,this._x=.25*u,this._y=(s+a)/u,this._z=(r+c)/u}else if(o>d){let u=2*Math.sqrt(1+o-n-d);this._w=(r-c)/u,this._x=(s+a)/u,this._y=.25*u,this._z=(l+f)/u}else{let u=2*Math.sqrt(1+d-n-o);this._w=(a-s)/u,this._x=(r+c)/u,this._y=(l+f)/u,this._z=.25*u}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ne(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,f=e._w;return this._x=n*f+a*o+s*c-r*l,this._y=s*f+a*l+r*o-n*c,this._z=r*f+a*c+n*l-s*o,this._w=a*f-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=this.dot(t);o<0&&(n=-n,s=-s,r=-r,a=-a,o=-o);let l=1-e;if(o<.9995){let c=Math.acos(o),f=Math.sin(c);l=Math.sin(l*c)/f,e=Math.sin(e*c)/f,this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this._onChangeCallback()}else this._x=this._x*l+n*e,this._y=this._y*l+s*e,this._z=this._z*l+r*e,this._w=this._w*l+a*e,this.normalize();return this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class{static{this.prototype.isVector3=!0}constructor(t=0,e=0,n=0){this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ru.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ru.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),f=2*(o*e-r*s),d=2*(r*n-a*e);return this.x=e+l*c+a*d-o*f,this.y=n+l*f+o*c-r*d,this.z=s+l*d+r*f-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ol.copy(this).projectOnVector(t),this.sub(Ol)}reflect(t){return this.sub(Ol.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ne(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ol=new G,ru=new Vn,kt=class{static{this.prototype.isMatrix3=!0}constructor(t,e,n,s,r,a,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let f=this.elements;return f[0]=t,f[1]=s,f[2]=o,f[3]=e,f[4]=r,f[5]=l,f[6]=n,f[7]=a,f[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],f=n[4],d=n[7],h=n[2],u=n[5],p=n[8],x=s[0],g=s[3],m=s[6],_=s[1],b=s[4],T=s[7],E=s[2],w=s[5],v=s[8];return r[0]=a*x+o*_+l*E,r[3]=a*g+o*b+l*w,r[6]=a*m+o*T+l*v,r[1]=c*x+f*_+d*E,r[4]=c*g+f*b+d*w,r[7]=c*m+f*T+d*v,r[2]=h*x+u*_+p*E,r[5]=h*g+u*b+p*w,r[8]=h*m+u*T+p*v,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8];return e*a*f-e*o*c-n*r*f+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=f*a-o*c,h=o*l-f*r,u=c*r-a*l,p=e*d+n*h+s*u;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/p;return t[0]=d*x,t[1]=(s*c-f*n)*x,t[2]=(o*n-s*a)*x,t[3]=h*x,t[4]=(f*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=u*x,t[7]=(n*l-c*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return zn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Bl.makeScale(t,e)),this}rotate(t){return zn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Bl.makeRotation(-t)),this}translate(t,e){return zn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Bl.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Bl=new kt,au=new kt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ou=new kt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Cp(){let i={enabled:!0,workingColorSpace:or,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===le&&(s.r=li(s.r),s.g=li(s.g),s.b=li(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===le&&(s.r=Ms(s.r),s.g=Ms(s.g),s.b=Ms(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===pi?lr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[or]:{primaries:t,whitePoint:n,transfer:lr,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:t,whitePoint:n,transfer:le,toXYZ:au,fromXYZ:ou,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}}),i}var ee=Cp();function li(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ms(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var os,Wa=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{os===void 0&&(os=ws("canvas")),os.width=t.width,os.height=t.height;let s=os.getContext("2d");t instanceof ImageData?s.putImageData(t,0,0):s.drawImage(t,0,0,t.width,t.height),n=os}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=ws("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=li(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(li(e[n]/255)*255):e[n]=li(e[n]);return{data:e,width:t.width,height:t.height}}else return zt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ip=0,Es=class{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Ip++}),this.uuid=ts(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):typeof VideoFrame<"u"&&e instanceof VideoFrame?t.set(e.displayWidth,e.displayHeight,0):e!==null?t.set(e.width||0,e.height||0,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zl(s[a].image)):r.push(zl(s[a]))}else r=zl(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function zl(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wa.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(zt("Texture: Unable to serialize Texture."),{})}var Pp=0,kl=new G,Je=class i extends Hn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Bn,s=Bn,r=Re,a=di,o=je,l=Qe,c=i.DEFAULT_ANISOTROPY,f=pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Pp++}),this.uuid=ts(),this.name="",this.source=new Es(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new kt,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=f,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(kl).x}get height(){return this.source.getSize(kl).y}get depth(){return this.source.getSize(kl).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){zt(`Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Texture.setValues(): property '${e}' does not exist.`);continue}s&&n&&s.isVector2&&n.isVector2||s&&n&&s.isVector3&&n.isVector3||s&&n&&s.isMatrix3&&n.isMatrix3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case bs:t.x=t.x-Math.floor(t.x);break;case Bn:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case bs:t.y=t.y-Math.floor(t.y);break;case Bn:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Je.DEFAULT_IMAGE=null;Je.DEFAULT_MAPPING=wc;Je.DEFAULT_ANISOTROPY=1;var ue=class{static{this.prototype.isVector4=!0}constructor(t=0,e=0,n=0,s=1){this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){let e=ne(t.w,-1,1);this.w=2*Math.acos(e);let n=Math.sqrt(1-e*e);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],f=l[4],d=l[8],h=l[1],u=l[5],p=l[9],x=l[2],g=l[6],m=l[10];if(Math.abs(f-h)<.01&&Math.abs(d-x)<.01&&Math.abs(p-g)<.01){if(Math.abs(f+h)<.1&&Math.abs(d+x)<.1&&Math.abs(p+g)<.1&&Math.abs(c+u+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,T=(u+1)/2,E=(m+1)/2,w=(f+h)/4,v=(d+x)/4,M=(p+g)/4;return b>T&&b>E?b<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(b),s=w/n,r=v/n):T>E?T<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(T),n=w/s,r=M/s):E<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),n=v/r,s=M/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(d-x)*(d-x)+(h-f)*(h-f));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(d-x)/_,this.z=(h-f)/_,this.w=Math.acos((c+u+m-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=ne(this.x,t.x,e.x),this.y=ne(this.y,t.y,e.y),this.z=ne(this.z,t.z,e.z),this.w=ne(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=ne(this.x,t,e),this.y=ne(this.y,t,e),this.z=ne(this.z,t,e),this.w=ne(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ne(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xa=class extends Hn{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Re,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new ue(0,0,t,e),this.scissorTest=!1,this.viewport=new ue(0,0,t,e),this.textures=[];let s=n.count;for(let r=0;r<s;r++)this.textures[r]=new Je({width:t,height:e,depth:n.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(t={}){let e={minFilter:Re,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(e.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,a=this.textures.length;r<a;r++){let o=this.textures[r],l=o.images?o.images[0]:o.image;l.width=t,l.height=e,l.depth=n,o.isData3DTexture!==!0&&(o.isArrayTexture=l.depth>1)}let s=this._depthTexture;this.textures.length===0&&s!==null&&s.renderTarget===this&&(s.image.width=t,s.image.height=e,s.image.depth=n),this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let s=Object.assign({},t.textures[e].image);this.textures[e].source=new Es(s)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){let e=t.depthTexture.clone();e.renderTarget=null,this.depthTexture=e}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}},Be=class extends Xa{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},$i=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qa=class extends Je{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=_e,this.minFilter=_e,this.wrapR=Bn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}};var ie=class i{static{this.prototype.isMatrix4=!0}constructor(t,e,n,s,r,a,o,l,c,f,d,h,u,p,x,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,f,d,h,u,p,x,g)}set(t,e,n,s,r,a,o,l,c,f,d,h,u,p,x,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=n,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=f,m[10]=d,m[14]=h,m[3]=u,m[7]=p,m[11]=x,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return this.determinantAffine()===0?(t.set(1,0,0),e.set(0,1,0),n.set(0,0,1),this):(t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();let e=this.elements,n=t.elements,s=1/ls.setFromMatrixColumn(t,0).length(),r=1/ls.setFromMatrixColumn(t,1).length(),a=1/ls.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),f=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*f,u=a*d,p=o*f,x=o*d;e[0]=l*f,e[4]=-l*d,e[8]=c,e[1]=u+p*c,e[5]=h-x*c,e[9]=-o*l,e[2]=x-h*c,e[6]=p+u*c,e[10]=a*l}else if(t.order==="YXZ"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h+x*o,e[4]=p*o-u,e[8]=a*c,e[1]=a*d,e[5]=a*f,e[9]=-o,e[2]=u*o-p,e[6]=x+h*o,e[10]=a*l}else if(t.order==="ZXY"){let h=l*f,u=l*d,p=c*f,x=c*d;e[0]=h-x*o,e[4]=-a*d,e[8]=p+u*o,e[1]=u+p*o,e[5]=a*f,e[9]=x-h*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let h=a*f,u=a*d,p=o*f,x=o*d;e[0]=l*f,e[4]=p*c-u,e[8]=h*c+x,e[1]=l*d,e[5]=x*c+h,e[9]=u*c-p,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let h=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=x-h*d,e[8]=p*d+u,e[1]=d,e[5]=a*f,e[9]=-o*f,e[2]=-c*f,e[6]=u*d+p,e[10]=h-x*d}else if(t.order==="XZY"){let h=a*l,u=a*c,p=o*l,x=o*c;e[0]=l*f,e[4]=-d,e[8]=c*f,e[1]=h*d+x,e[5]=a*f,e[9]=u*d-p,e[2]=p*d-u,e[6]=o*f,e[10]=x*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Lp,t,Dp)}lookAt(t,e,n){let s=this.elements;return un.subVectors(t,e),un.lengthSq()===0&&(un.z=1),un.normalize(),Si.crossVectors(n,un),Si.lengthSq()===0&&(Math.abs(n.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Si.crossVectors(n,un)),Si.normalize(),sa.crossVectors(un,Si),s[0]=Si.x,s[4]=sa.x,s[8]=un.x,s[1]=Si.y,s[5]=sa.y,s[9]=un.y,s[2]=Si.z,s[6]=sa.z,s[10]=un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],f=n[1],d=n[5],h=n[9],u=n[13],p=n[2],x=n[6],g=n[10],m=n[14],_=n[3],b=n[7],T=n[11],E=n[15],w=s[0],v=s[4],M=s[8],I=s[12],R=s[1],D=s[5],U=s[9],L=s[13],F=s[2],O=s[6],W=s[10],B=s[14],Z=s[3],H=s[7],K=s[11],st=s[15];return r[0]=a*w+o*R+l*F+c*Z,r[4]=a*v+o*D+l*O+c*H,r[8]=a*M+o*U+l*W+c*K,r[12]=a*I+o*L+l*B+c*st,r[1]=f*w+d*R+h*F+u*Z,r[5]=f*v+d*D+h*O+u*H,r[9]=f*M+d*U+h*W+u*K,r[13]=f*I+d*L+h*B+u*st,r[2]=p*w+x*R+g*F+m*Z,r[6]=p*v+x*D+g*O+m*H,r[10]=p*M+x*U+g*W+m*K,r[14]=p*I+x*L+g*B+m*st,r[3]=_*w+b*R+T*F+E*Z,r[7]=_*v+b*D+T*O+E*H,r[11]=_*M+b*U+T*W+E*K,r[15]=_*I+b*L+T*B+E*st,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],f=t[2],d=t[6],h=t[10],u=t[14],p=t[3],x=t[7],g=t[11],m=t[15],_=l*u-c*h,b=o*u-c*d,T=o*h-l*d,E=a*u-c*f,w=a*h-l*f,v=a*d-o*f;return e*(x*_-g*b+m*T)-n*(p*_-g*E+m*w)+s*(p*b-x*E+m*v)-r*(p*T-x*w+g*v)}determinantAffine(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[1],a=t[5],o=t[9],l=t[2],c=t[6],f=t[10];return e*(a*f-o*c)-n*(r*f-o*l)+s*(r*c-a*l)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],f=t[8],d=t[9],h=t[10],u=t[11],p=t[12],x=t[13],g=t[14],m=t[15],_=e*o-n*a,b=e*l-s*a,T=e*c-r*a,E=n*l-s*o,w=n*c-r*o,v=s*c-r*l,M=f*x-d*p,I=f*g-h*p,R=f*m-u*p,D=d*g-h*x,U=d*m-u*x,L=h*m-u*g,F=_*L-b*U+T*D+E*R-w*I+v*M;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let O=1/F;return t[0]=(o*L-l*U+c*D)*O,t[1]=(s*U-n*L-r*D)*O,t[2]=(x*v-g*w+m*E)*O,t[3]=(h*w-d*v-u*E)*O,t[4]=(l*R-a*L-c*I)*O,t[5]=(e*L-s*R+r*I)*O,t[6]=(g*T-p*v-m*b)*O,t[7]=(f*v-h*T+u*b)*O,t[8]=(a*U-o*R+c*M)*O,t[9]=(n*R-e*U-r*M)*O,t[10]=(p*w-x*T+m*_)*O,t[11]=(d*T-f*w-u*_)*O,t[12]=(o*I-a*D-l*M)*O,t[13]=(e*D-n*I+s*M)*O,t[14]=(x*b-p*E-g*_)*O,t[15]=(f*E-d*b+h*_)*O,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,f=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,f*o+n,f*l-s*a,0,c*l-s*o,f*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,f=a+a,d=o+o,h=r*c,u=r*f,p=r*d,x=a*f,g=a*d,m=o*d,_=l*c,b=l*f,T=l*d,E=n.x,w=n.y,v=n.z;return s[0]=(1-(x+m))*E,s[1]=(u+T)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(u-T)*w,s[5]=(1-(h+m))*w,s[6]=(g+_)*w,s[7]=0,s[8]=(p+b)*v,s[9]=(g-_)*v,s[10]=(1-(h+x))*v,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements;t.x=s[12],t.y=s[13],t.z=s[14];let r=this.determinantAffine();if(r===0)return n.set(1,1,1),e.identity(),this;let a=ls.set(s[0],s[1],s[2]).length(),o=ls.set(s[4],s[5],s[6]).length(),l=ls.set(s[8],s[9],s[10]).length();r<0&&(a=-a),An.copy(this);let c=1/a,f=1/o,d=1/l;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=f,An.elements[5]*=f,An.elements[6]*=f,An.elements[8]*=d,An.elements[9]*=d,An.elements[10]*=d,e.setFromRotationMatrix(An),n.x=a,n.y=o,n.z=l,this}makePerspective(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,f=2*r/(e-t),d=2*r/(n-s),h=(e+t)/(e-t),u=(n+s)/(n-s),p,x;if(l)p=r/(a-r),x=a*r/(a-r);else if(o===_n)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===cr)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=d,c[9]=u,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=_n,l=!1){let c=this.elements,f=2/(e-t),d=2/(n-s),h=-(e+t)/(e-t),u=-(n+s)/(n-s),p,x;if(l)p=1/(a-r),x=a/(a-r);else if(o===_n)p=-2/(a-r),x=-(a+r)/(a-r);else if(o===cr)p=-1/(a-r),x=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=f,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=d,c[9]=0,c[13]=u,c[2]=0,c[6]=0,c[10]=p,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ls=new G,An=new ie,Lp=new G(0,0,0),Dp=new G(1,1,1),Si=new G,sa=new G,un=new G,lu=new ie,cu=new Vn,Gn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],f=s[9],d=s[2],h=s[6],u=s[10];switch(e){case"XYZ":this._y=Math.asin(ne(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-f,u),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ne(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(o,u),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ne(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,u),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-ne(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,u),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(ne(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-f,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,u));break;case"XZY":this._z=Math.asin(-ne(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-f,u),this._y=0);break;default:zt("Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lu.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lu,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cu.setFromEuler(this),this.setFromQuaternion(cu,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Gn.DEFAULT_ORDER="XYZ";var ur=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Np=0,hu=new G,cs=new Vn,ni=new ie,ra=new G,nr=new G,Up=new G,Fp=new Vn,uu=new G(1,0,0),fu=new G(0,1,0),du=new G(0,0,1),pu={type:"added"},Op={type:"removed"},hs={type:"childadded",child:null},Hl={type:"childremoved",child:null},Vl=!0,Gl=!0,Ln=class i extends Hn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Np++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Gn,n=new Vn,s=new G(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new kt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=Vl,this.matrixWorldAutoUpdate=Gl,this.matrixWorldNeedsUpdate=!1,this.layers=new ur,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.multiply(cs),this}rotateOnWorldAxis(t,e){return cs.setFromAxisAngle(t,e),this.quaternion.premultiply(cs),this}rotateX(t){return this.rotateOnAxis(uu,t)}rotateY(t){return this.rotateOnAxis(fu,t)}rotateZ(t){return this.rotateOnAxis(du,t)}translateOnAxis(t,e){return hu.copy(t).applyQuaternion(this.quaternion),this.position.add(hu.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uu,t)}translateY(t){return this.translateOnAxis(fu,t)}translateZ(t){return this.translateOnAxis(du,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ni.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ra.copy(t):ra.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),nr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ni.lookAt(nr,ra,this.up):ni.lookAt(ra,nr,this.up),this.quaternion.setFromRotationMatrix(ni),s&&(ni.extractRotation(s.matrixWorld),cs.setFromRotationMatrix(ni),this.quaternion.premultiply(cs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(Ot("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pu),hs.child=t,this.dispatchEvent(hs),hs.child=null):Ot("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Op),Hl.child=t,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ni.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ni.multiply(t.parent.matrixWorld)),t.applyMatrix4(ni),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pu),hs.child=t,this.dispatchEvent(hs),hs.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,t,Up),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(nr,Fp,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let t=this.pivot;if(t!==null){let e=t.x,n=t.y,s=t.z,r=this.matrix.elements;r[12]+=e-r[0]*e-r[4]*n-r[8]*s,r[13]+=n-r[1]*e-r[5]*n-r[9]*s,r[14]+=s-r[2]*e-r[6]*n-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e,n=!1){let s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),e===!0){let r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,n)}return n}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,s.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(s.count=this.count),this.isInstancedMesh&&(s.type="InstancedMesh",s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(s.morphTexture=this.morphTexture.toJSON(t))),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(t),s.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,f=l.length;c<f;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),f=a(t.images),d=a(t.shapes),h=a(t.skeletons),u=a(t.animations),p=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),f.length>0&&(n.images=f),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),u.length>0&&(n.animations=u),p.length>0&&(n.nodes=p)}return n.object=s,n;function a(o){let l=[];for(let c in o){let f=o[c];delete f.metadata,l.push(f)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl}static set DEFAULT_MATRIX_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.'),Vl=t}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(t){zn('Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.'),Gl=t}};Ln.DEFAULT_UP=new G(0,1,0);var oi=class extends Ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},Bp={type:"move"},As=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new oi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new oi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new oi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let x of t.hand.values()){let g=e.getJointPose(x,n),m=this._getHandJoint(c,x);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.quaternion,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let f=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=f.position.distanceTo(d.position),u=.02,p=.005;c.inputState.pinching&&h>u+p?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&h<=u-p&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.quaternion,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:t,target:this})));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Bp)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new oi;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Gi={h:0,s:0,l:0};function Wl(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Pt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.colorSpaceToWorking(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.colorSpaceToWorking(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Rp(t,1),e=ne(e,0,1),n=ne(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Wl(a,r,t+1/3),this.g=Wl(a,r,t),this.b=Wl(a,r,t-1/3)}return ee.colorSpaceToWorking(this,s),this}setStyle(t,e=Fe){function n(r){r!==void 0&&parseFloat(r)<1&&zt("Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,e);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:zt("Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);zt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let n=mf[t.toLowerCase()];return n!==void 0?this.setHex(n,e):zt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=li(t.r),this.g=li(t.g),this.b=li(t.b),this}copyLinearToSRGB(t){return this.r=Ms(t.r),this.g=Ms(t.g),this.b=Ms(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return ee.workingToColorSpace(Xe.copy(this),t),Math.round(ne(Xe.r*255,0,255))*65536+Math.round(ne(Xe.g*255,0,255))*256+Math.round(ne(Xe.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.workingToColorSpace(Xe.copy(this),e);let n=Xe.r,s=Xe.g,r=Xe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,f=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=f<=.5?d/(a+o):d/(2-a-o),a){case n:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-n)/d+2;break;case r:l=(n-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=f,t}getRGB(t,e=ee.workingColorSpace){return ee.workingToColorSpace(Xe.copy(this),e),t.r=Xe.r,t.g=Xe.g,t.b=Xe.b,t}getStyle(t=Fe){ee.workingToColorSpace(Xe.copy(this),t);let e=Xe.r,n=Xe.g,s=Xe.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Gi),Rn.s===0&&(Rn.h=Gi.h),Gi.s===0&&(Gi.h=Rn.h);let n=Fl(Rn.h,Gi.h,e),s=Fl(Rn.s,Gi.s,e),r=Fl(Rn.l,Gi.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Xe=new Pt;Pt.NAMES=mf;var ci=class extends Ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Gn,this.environmentIntensity=1,this.environmentRotation=new Gn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),e.object.backgroundBlurriness=this.backgroundBlurriness,e.object.backgroundIntensity=this.backgroundIntensity,e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentIntensity=this.environmentIntensity,e.object.environmentRotation=this.environmentRotation.toArray(),e}},Cn=new G,ii=new G,Xl=new G,si=new G,us=new G,fs=new G,mu=new G,ql=new G,Yl=new G,$l=new G,Zl=new ue,Jl=new ue,Kl=new ue,fr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),Cn.subVectors(t,e),s.cross(Cn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){Cn.subVectors(s,e),ii.subVectors(n,e),Xl.subVectors(t,e);let a=Cn.dot(Cn),o=Cn.dot(ii),l=Cn.dot(Xl),c=ii.dot(ii),f=ii.dot(Xl),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,u=(c*l-o*f)*h,p=(a*f-o*l)*h;return r.set(1-u-p,p,u)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,si)===null?!1:si.x>=0&&si.y>=0&&si.x+si.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,si.x),l.addScaledVector(a,si.y),l.addScaledVector(o,si.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Zl.setScalar(0),Jl.setScalar(0),Kl.setScalar(0),Zl.fromBufferAttribute(t,e),Jl.fromBufferAttribute(t,n),Kl.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Zl,r.x),a.addScaledVector(Jl,r.y),a.addScaledVector(Kl,r.z),a}static isFrontFacing(t,e,n,s){return Cn.subVectors(n,e),ii.subVectors(t,e),Cn.cross(ii).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),ii.subVectors(this.a,this.b),Cn.cross(ii).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;us.subVectors(s,n),fs.subVectors(r,n),ql.subVectors(t,n);let l=us.dot(ql),c=fs.dot(ql);if(l<=0&&c<=0)return e.copy(n);Yl.subVectors(t,s);let f=us.dot(Yl),d=fs.dot(Yl);if(f>=0&&d<=f)return e.copy(s);let h=l*d-f*c;if(h<=0&&l>=0&&f<=0&&l-f>0)return a=l/(l-f),e.copy(n).addScaledVector(us,a);$l.subVectors(t,r);let u=us.dot($l),p=fs.dot($l);if(p>=0&&u<=p)return e.copy(r);let x=u*c-l*p;if(x<=0&&c>=0&&p<=0)return o=c/(c-p),e.copy(n).addScaledVector(fs,o);let g=f*p-u*d;if(g<=0&&d-f>=0&&u-p>=0)return mu.subVectors(r,s),o=(d-f)/(d-f+(u-p)),e.copy(s).addScaledVector(mu,o);let m=1/(g+x+h);return a=x*m,o=h*m,e.copy(n).addScaledVector(us,a).addScaledVector(fs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Wn=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(In.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(In.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=In.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,In):In.fromBufferAttribute(r,a),In.applyMatrix4(t.matrixWorld),this.expandByPoint(In);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),aa.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),aa.copy(n.boundingBox)),aa.applyMatrix4(t.matrixWorld),this.union(aa)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return t.isEmpty()?!1:(this.clampPoint(t.center,In),In.distanceToSquared(t.center)<=t.radius*t.radius)}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty()||(this.getCenter(ir),oa.subVectors(this.max,ir),ds.subVectors(t.a,ir),ps.subVectors(t.b,ir),ms.subVectors(t.c,ir),!Ql(zp,ds,ps,ms,oa)))return!1;bi.subVectors(ps,ds),wi.subVectors(ms,ps),Wi.subVectors(ds,ms);let e=[0,-bi.z,bi.y,0,-wi.z,wi.y,0,-Wi.z,Wi.y,bi.z,0,-bi.x,wi.z,0,-wi.x,Wi.z,0,-Wi.x,-bi.y,bi.x,0,-wi.y,wi.x,0,-Wi.y,Wi.x,0];return Ql(e,ds,ps,ms,oa)?(la.crossVectors(bi,wi),e=[la.x,la.y,la.z],Ql(e,ds,ps,ms,oa)):!1}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,In).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(In).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},ri=[new G,new G,new G,new G,new G,new G,new G,new G],In=new G,aa=new Wn,ds=new G,ps=new G,ms=new G,bi=new G,wi=new G,Wi=new G,ir=new G,oa=new G,la=new G,Xi=new G,zp=[1,0,0,0,1,0,0,0,1];function Ql(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Xi.fromArray(i,r);let o=s.x*Math.abs(Xi.x)+s.y*Math.abs(Xi.y)+s.z*Math.abs(Xi.z),l=t.dot(Xi),c=e.dot(Xi),f=n.dot(Xi);if(Math.max(-Math.max(l,c,f),Math.min(l,c,f))>o)return!1}return!0}var Ae=new G,ca=new qt,kp=0,we=class extends Hn{constructor(t,e,n=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:kp++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Oc,this.updateRanges=[],this.gpuType=yn,this.version=0,this._normalizationScale=t!==void 0?Ko(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)ca.fromBufferAttribute(this,e),ca.applyMatrix3(t),this.setXY(e,ca.x,ca.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=this._denormalize(e)),e}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=this._denormalize(e)),e}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=this._denormalize(e)),e}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=this._denormalize(e)),e}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.array)}};var dr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var pr=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Pe=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hp=new Wn,sr=new G,jl=new G,hi=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Hp.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return this.radius>=0&&t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){if(this.isEmpty()||t.isEmpty())return!1;let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;sr.subVectors(t,this.center);let e=sr.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(sr,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(jl.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(sr.copy(t.center).add(jl)),this.expandByPoint(sr.copy(t.center).sub(jl))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Vp=0,xn=new ie,tc=new Ln,gs=new G,fn=new Wn,rr=new Wn,Fn=new G,ha=new G,ua=new G,Ke=class i extends Hn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Vp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Tp(t)?pr:dr)(t,1):this.index=t,this}setIndirect(t,e=0){return this.indirect=t,this.indirectOffset=e,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new kt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return xn.makeRotationFromQuaternion(t),this.applyMatrix4(xn),this}rotateX(t){return xn.makeRotationX(t),this.applyMatrix4(xn),this}rotateY(t){return xn.makeRotationY(t),this.applyMatrix4(xn),this}rotateZ(t){return xn.makeRotationZ(t),this.applyMatrix4(xn),this}translate(t,e,n){return xn.makeTranslation(t,e,n),this.applyMatrix4(xn),this}scale(t,e,n){return xn.makeScale(t,e,n),this.applyMatrix4(xn),this}lookAt(t){return tc.lookAt(t),tc.updateMatrix(),this.applyMatrix4(tc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(gs).negate(),this.translate(gs.x,gs.y,gs.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Pe(n,3))}else{let n=Math.min(t.length,e.count);for(let s=0;s<n;s++){let r=t[s];e.setXYZ(s,r.x,r.y,r.z||0)}t.length>e.count&&zt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Wn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(ha.addVectors(this.boundingBox.min,fn.min),ua.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(ha),this.boundingBox.expandByPoint(ua)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Ot('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){Ot("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];rr.setFromBufferAttribute(o),this.morphTargetsRelative?(ha.addVectors(fn.min,rr.min),ua.addVectors(fn.max,rr.max),fn.expandByPoint(ha),fn.expandByPoint(ua)):(fn.expandByPoint(rr.min),fn.expandByPoint(rr.max))}fn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Fn.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Fn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,f=o.count;c<f;c++)Fn.fromBufferAttribute(o,c),l&&(gs.fromBufferAttribute(t,c),Fn.add(gs)),s=Math.max(s,n.distanceToSquared(Fn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&Ot('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){Ot("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv,a=this.getAttribute("tangent");(a===void 0||a.count!==n.count)&&(a=new we(new Float32Array(4*n.count),4),this.setAttribute("tangent",a));let o=[],l=[],c=new Uint8Array(n.count);for(let I=0;I<n.count;I++)o[I]=new G,l[I]=new G;let f=new G,d=new G,h=new G,u=new qt,p=new qt,x=new qt,g=new G,m=new G;function _(I,R,D){c[I]=c[R]=c[D]=1,f.fromBufferAttribute(n,I),d.fromBufferAttribute(n,R),h.fromBufferAttribute(n,D),u.fromBufferAttribute(r,I),p.fromBufferAttribute(r,R),x.fromBufferAttribute(r,D),d.sub(f),h.sub(f),p.sub(u),x.sub(u);let U=1/(p.x*x.y-x.x*p.y);isFinite(U)&&(g.copy(d).multiplyScalar(x.y).addScaledVector(h,-p.y).multiplyScalar(U),m.copy(h).multiplyScalar(p.x).addScaledVector(d,-x.x).multiplyScalar(U),o[I].add(g),o[R].add(g),o[D].add(g),l[I].add(m),l[R].add(m),l[D].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let I=0,R=b.length;I<R;++I){let D=b[I],U=D.start,L=D.count;for(let F=U,O=Math.min(t.count,U+L);F<O;F+=3)_(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let T=new G,E=new G,w=new G,v=new G;function M(I){w.fromBufferAttribute(s,I),v.copy(w);let R=o[I];T.copy(R),T.sub(w.multiplyScalar(w.dot(R))).normalize(),T.lengthSq()===0&&(Math.abs(v.x)<.9?T.set(1,0,0):T.set(0,1,0),T.crossVectors(v,T).normalize()),E.crossVectors(v,R);let U=E.dot(l[I])<0?-1:1;a.setXYZW(I,T.x,T.y,T.z,U)}for(let I=0,R=n.count;I<R;++I)c[I]&&M(I);this._transformed=!0}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0||n.count!==e.count)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,u=n.count;h<u;h++)n.setXYZ(h,0,0,0);let s=new G,r=new G,a=new G,o=new G,l=new G,c=new G,f=new G,d=new G;if(t)for(let h=0,u=t.count;h<u;h+=3){let p=t.getX(h+0),x=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,g),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),o.fromBufferAttribute(n,p),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,g),o.add(f),l.add(f),c.add(f),n.setXYZ(p,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,u=e.count;h<u;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),f.subVectors(a,r),d.subVectors(s,r),f.cross(d),n.setXYZ(h+0,f.x,f.y,f.z),n.setXYZ(h+1,f.x,f.y,f.z),n.setXYZ(h+2,f.x,f.y,f.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Fn.fromBufferAttribute(t,e),Fn.normalize(),t.setXYZ(e,Fn.x,Fn.y,Fn.z)}toNonIndexed(){function t(o,l){let c=o.array,f=o.itemSize,d=o.normalized,h=new c.constructor(l.length*f),u=0,p=0;for(let x=0,g=l.length;x<g;x++){o.isInterleavedBufferAttribute?u=l[x]*o.data.stride+o.offset:u=l[x]*f;for(let m=0;m<f;m++)h[p++]=c[u++]}return new we(h,f,d)}if(this.index===null)return zt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let f=0,d=c.length;f<d;f++){let h=c[f],u=t(h,n);l.push(u)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],f=[];for(let d=0,h=c.length;d<h;d++){let u=c[d];f.push(u.toJSON(t.data))}f.length>0&&(s[l]=f,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere=o.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let s=t.attributes;for(let c in s){let f=s[c];this.setAttribute(c,f.clone(e))}let r=t.morphAttributes;for(let c in r){let f=[],d=r[c];for(let h=0,u=d.length;h<u;h++)f.push(d[h].clone(e));this.morphAttributes[c]=f}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,f=a.length;c<f;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ya=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Oc,this.updateRanges=[],this.version=0,this.uuid=ts()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[n+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=this.array.slice(0).buffer);let n=new this.array.constructor(t.arrayBuffers[e]),s=new this.constructor(n,this.stride);return s.setUsage(this.usage),s}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){t.arrayBuffers===void 0&&(t.arrayBuffers={});let e=gu(this.array);t.arrayBuffers[e]===void 0&&(t.arrayBuffers[e]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:e,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function gu(i){return i.buffer._uuid===void 0&&(i.buffer._uuid=ts()),i.byteOffset===0&&i.byteLength===i.buffer.byteLength?i.buffer._uuid:i.buffer._uuid+":"+i.byteOffset+":"+i.byteLength}var Ze=new G,mr=class i{constructor(t,e,n,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=s,this._normalizationScale=t!==void 0?Ko(t.array):void 0}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyMatrix4(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.applyNormalMatrix(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ze.fromBufferAttribute(this,e),Ze.transformDirection(t),this.setXYZ(e,Ze.x,Ze.y,Ze.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=this._denormalize(n)),n}setComponent(t,e,n){return this.normalized&&(n=this._normalize(n)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=this._normalize(e)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=this._denormalize(e)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=this._denormalize(e)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=this._denormalize(e)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=this._denormalize(e)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=this._normalize(e),n=this._normalize(n),s=this._normalize(s),r=this._normalize(r)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){hr("InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new we(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){hr("InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let s=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(t){let e=this._normalizationScale;return e!==void 0?Math.max(t/e,-1):df(t,this.data.array)}_normalize(t){let e=this._normalizationScale;return e!==void 0?Math.round(t*e):pf(t,this.data.array)}},ec=new G,Gp=new G,Wp=new kt,Pn=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ec.subVectors(n,e).cross(Gp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e,n=!0){let s=t.delta(ec),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let a=-(t.start.dot(this.normal)+this.constant)/r;return n===!0&&(a<0||a>1)?null:e.copy(t.start).addScaledVector(s,a)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wp.getNormalMatrix(t),s=this.coplanarPoint(ec).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}},Xp=0,Ei=class extends Hn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Xp++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=Ls,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=mc,this.blendDst=Rr,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Pt(0,0,0),this.blendAlpha=0,this.depthFunc=Ss,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=La,this.stencilZFail=La,this.stencilZPass=La,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){zt(`Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){zt(`Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector2&&n&&n.isVector2||s&&s.isEuler&&n&&n.isEuler||s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}fromJSON(t,e){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Pt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance===null?1/0:t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(n=>new Pn().fromJSON(n))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=e[t.map]||null),t.matcap!==void 0&&(this.matcap=e[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=e[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=e[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=e[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let n=t.normalScale;Array.isArray(n)===!1&&(n=[n,n]),this.normalScale=new qt().fromArray(n)}return t.displacementMap!==void 0&&(this.displacementMap=e[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=e[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=e[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=e[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=e[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=e[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=e[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=e[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=e[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=e[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=e[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=e[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=e[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=e[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new qt().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=e[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=e[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=e[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=e[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=e[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=e[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=e[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=e[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}};var ai=new G,nc=new G,fa=new G,da=new G,gr=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ai)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ai.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ai.copy(this.origin).addScaledVector(this.direction,e),ai.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){nc.copy(t).add(e).multiplyScalar(.5),fa.copy(e).sub(t).normalize(),da.copy(this.origin).sub(nc);let r=t.distanceTo(e)*.5,a=-this.direction.dot(fa),o=da.dot(this.direction),l=-da.dot(fa),c=da.lengthSq(),f=Math.abs(1-a*a),d,h,u,p;if(f>0)if(d=a*l-o,h=a*o-l,p=r*f,d>=0)if(h>=-p)if(h<=p){let x=1/f;d*=x,h*=x,u=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h=-r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;else h<=-p?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c):h<=p?(d=0,h=Math.min(Math.max(-r,-l),r),u=h*(h+2*l)+c):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-l),r),u=-d*d+h*(h+2*l)+c);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),u=-d*d+h*(h+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(nc).addScaledVector(fa,h),u}intersectSphere(t,e){if(t.radius<0)return null;ai.subVectors(t.center,this.origin);let n=ai.dot(this.direction),s=ai.dot(ai)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,f=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(n=(t.min.x-h.x)*c,s=(t.max.x-h.x)*c):(n=(t.max.x-h.x)*c,s=(t.min.x-h.x)*c),f>=0?(r=(t.min.y-h.y)*f,a=(t.max.y-h.y)*f):(r=(t.max.y-h.y)*f,a=(t.min.y-h.y)*f),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-h.z)*d,l=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,l=(t.min.z-h.z)*d),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,ai)!==null}intersectTriangle(t,e,n,s,r){let a=this.origin,o=this.direction,l=o.x,c=o.y,f=o.z,d=t.x-a.x,h=t.y-a.y,u=t.z-a.z,p=e.x-a.x,x=e.y-a.y,g=e.z-a.z,m=n.x-a.x,_=n.y-a.y,b=n.z-a.z,T=Math.abs(l),E=Math.abs(c),w=Math.abs(f),v,M,I,R,D,U,L,F,O,W,B,Z;if(T>=E&&T>=w?(I=l,U=d,O=p,Z=m,l>=0?(v=c,M=f,R=h,D=u,L=x,F=g,W=_,B=b):(v=f,M=c,R=u,D=h,L=g,F=x,W=b,B=_)):E>=w?(I=c,U=h,O=x,Z=_,c>=0?(v=f,M=l,R=u,D=d,L=g,F=p,W=b,B=m):(v=l,M=f,R=d,D=u,L=p,F=g,W=m,B=b)):(I=f,U=u,O=g,Z=b,f>=0?(v=l,M=c,R=d,D=h,L=p,F=x,W=m,B=_):(v=c,M=l,R=h,D=d,L=x,F=p,W=_,B=m)),I===0)return null;let H=v/I,K=M/I,st=1/I,gt=R-H*U,It=D-K*U,$=L-H*O,k=F-K*O,pt=W-H*Z,St=B-K*Z,lt=pt*k-St*$,Ut=gt*St-It*pt,ce=$*It-k*gt;if(s){if(lt<0||Ut<0||ce<0)return null}else if((lt<0||Ut<0||ce<0)&&(lt>0||Ut>0||ce>0))return null;let At=lt+Ut+ce;if(At===0)return null;let Kt=st*(lt*U+Ut*O+ce*Z);return(At>0?Kt<0:Kt>0)?null:this.at(Kt/At,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},$a=class extends Ei{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Pt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Gn,this.combine=gc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}},vu=new ie,qi=new gr,pa=new hi,xu=new G,ma=new G,ga=new G,va=new G,_u=new G,yu=new G,Mu=new G,xa=new qt,_a=new qt,ya=new qt,ic=new ue,Ma=new ue,Su=new G,Sa=new G,Se=class extends Ln{constructor(t=new Ke,e=new $a){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this.count=t.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){return this.getVertexAttribute("position",t,e)}getVertexAttribute(t,e,n){let s=this.geometry,r=s.attributes[t],a=s.morphAttributes[t],o=s.morphTargetsRelative;n.fromBufferAttribute(r,e);let l=this.morphTargetInfluences;if(a&&l){Ma.setScalar(0);for(let c=0,f=a.length;c<f;c++){let d=l[c];d!==0&&(ic.fromBufferAttribute(a[c],e),o?Ma.addScaledVector(ic,d):Ma.addScaledVector(ic.sub(n),d))}n.add(Ma)}return n}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),pa.copy(n.boundingSphere),pa.applyMatrix4(r),qi.copy(t.ray).recast(t.near),!(pa.containsPoint(qi.origin)===!1&&(qi.intersectSphere(pa,xu)===null||qi.origin.distanceToSquared(xu)>(t.far-t.near)**2))&&(vu.copy(r).invert(),qi.copy(t.ray).applyMatrix4(vu),!(n.boundingBox!==null&&qi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,qi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,f=r.attributes.uv1,d=r.attributes.normal,h=r.groups,u=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(o.count,Math.min(g.start+g.count,u.start+u.count));for(let T=_,E=b;T<E;T+=3){let w=o.getX(T),v=o.getX(T+1),M=o.getX(T+2);s=ba(this,m,t,n,c,f,d,w,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(o.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let _=o.getX(g),b=o.getX(g+1),T=o.getX(g+2);s=ba(this,a,t,n,c,f,d,_,b,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let p=0,x=h.length;p<x;p++){let g=h[p],m=a[g.materialIndex],_=Math.max(g.start,u.start),b=Math.min(l.count,Math.min(g.start+g.count,u.start+u.count));for(let T=_,E=b;T<E;T+=3){let w=T,v=T+1,M=T+2;s=ba(this,m,t,n,c,f,d,w,v,M),s&&(s.faceIndex=Math.floor(T/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,u.start),x=Math.min(l.count,u.start+u.count);for(let g=p,m=x;g<m;g+=3){let _=g,b=g+1,T=g+2;s=ba(this,a,t,n,c,f,d,_,b,T),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function qp(i,t,e,n,s,r,a,o){let l;if(t.side===ze?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===qn,o),l===null)return null;Sa.copy(o),Sa.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Sa);return c<e.near||c>e.far?null:{distance:c,point:Sa.clone(),object:i}}function ba(i,t,e,n,s,r,a,o,l,c){i.getVertexAttribute("position",o,ma),i.getVertexAttribute("position",l,ga),i.getVertexAttribute("position",c,va);let f=qp(i,t,e,n,ma,ga,va,Su);if(f){let d=new G;fr.getBarycoord(Su,ma,ga,va,d),s&&(i.getVertexAttribute("uv",o,xa),i.getVertexAttribute("uv",l,_a),i.getVertexAttribute("uv",c,ya),f.uv=new qt().addScaledVector(xa,d.x).addScaledVector(_a,d.y).addScaledVector(ya,d.z)),r&&(i.getVertexAttribute("uv1",o,xa),i.getVertexAttribute("uv1",l,_a),i.getVertexAttribute("uv1",c,ya),f.uv1=new qt().addScaledVector(xa,d.x).addScaledVector(_a,d.y).addScaledVector(ya,d.z)),a&&(i.getVertexAttribute("normal",o,_u),i.getVertexAttribute("normal",l,yu),i.getVertexAttribute("normal",c,Mu),f.normal=new G().addScaledVector(_u,d.x).addScaledVector(yu,d.y).addScaledVector(Mu,d.z),f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1));let h={a:o,b:l,c,normal:new G,materialIndex:0};fr.getNormal(ma,ga,va,h.normal),f.face=h,f.barycoord=d}return f}var Za=class extends Je{constructor(t=null,e=1,n=1,s,r,a,o,l,c=_e,f=_e,d,h){super(null,a,o,l,c,f,s,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ai=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Yi=new hi,Yp=new qt(.5,.5),wa=new G,Zi=class{constructor(t=new Pn,e=new Pn,n=new Pn,s=new Pn,r=new Pn,a=new Pn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=_n,n=!1){let s=this.planes,r=t.elements,a=r[0],o=r[1],l=r[2],c=r[3],f=r[4],d=r[5],h=r[6],u=r[7],p=r[8],x=r[9],g=r[10],m=r[11],_=r[12],b=r[13],T=r[14],E=r[15];if(s[0].setComponents(c-a,u-f,m-p,E-_).normalize(),s[1].setComponents(c+a,u+f,m+p,E+_).normalize(),s[2].setComponents(c+o,u+d,m+x,E+b).normalize(),s[3].setComponents(c-o,u-d,m-x,E-b).normalize(),n)s[4].setComponents(l,h,g,T).normalize(),s[5].setComponents(c-l,u-h,m-g,E-T).normalize();else if(s[4].setComponents(c-l,u-h,m-g,E-T).normalize(),e===_n)s[5].setComponents(c+l,u+h,m+g,E+T).normalize();else if(e===cr)s[5].setComponents(l,h,g,T).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yi)}intersectsSprite(t){Yi.center.set(0,0,0);let e=Yp.distanceTo(t.center);return Yi.radius=.7071067811865476+e,Yi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(wa.x=s.normal.x>0?t.max.x:t.min.x,wa.y=s.normal.y>0?t.max.y:t.min.y,wa.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wa)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},bu=new ie,Ja=class i{constructor(){this.coordinateSystem=_n,this._frustums=[],this._count=0}setFromArrayCamera(t){let e=t.cameras,n=this._frustums;for(let s=0;s<e.length;s++){let r=e[s];bu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[s]===void 0&&(n[s]=new Zi),n[s].setFromProjectionMatrix(bu,r.coordinateSystem,r.reversedDepth)}return this._count=e.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsObject(t))return!0;return!1}intersectsSprite(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSprite(t))return!0;return!1}intersectsSphere(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsSphere(t))return!0;return!1}intersectsBox(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].intersectsBox(t))return!0;return!1}containsPoint(t){let e=this._frustums;for(let n=0;n<this._count;n++)if(e[n].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;let e=this._frustums,n=t._frustums;for(let s=0;s<t._count;s++)e[s]===void 0&&(e[s]=new Zi),e[s].copy(n[s]);return this._count=t._count,this}clone(){return new i().copy(this)}};var Ka=class extends Ei{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Pt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},wu=new ie,lc=new gr,Ta=new hi,Ea=new G,vr=class extends Ln{constructor(t=new Ke,e=new Ka){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,e){let n=this.geometry,s=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ta.copy(n.boundingSphere),Ta.applyMatrix4(s),Ta.radius+=r,t.ray.intersectsSphere(Ta)===!1)return;wu.copy(s).invert(),lc.copy(t.ray).applyMatrix4(wu);let o=r/s.getMaxScaleOnAxis(),l=o*o,c=n.index,d=n.attributes.position;if(c!==null){let h=Math.max(0,a.start),u=Math.min(c.count,a.start+a.count);for(let p=h,x=u;p<x;p++){let g=c.getX(p);Ea.fromBufferAttribute(d,g),Tu(Ea,g,l,s,t,e,this)}}else{let h=Math.max(0,a.start),u=Math.min(d.count,a.start+a.count);for(let p=h,x=u;p<x;p++)Ea.fromBufferAttribute(d,p),Tu(Ea,p,l,s,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Tu(i,t,e,n,s,r,a){let o=lc.distanceSqToPoint(i);if(o<e){let l=new G;lc.closestPointToPoint(i,l),l.applyMatrix4(n);let c=s.ray.origin.distanceTo(l);if(c<s.near||c>s.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var xr=class extends Je{constructor(t=[],e=fi,n,s,r,a,o,l,c,f){super(t,e,n,s,r,a,o,l,c,f),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}};var ui=class extends Je{constructor(t,e,n=Dn,s,r,a,o=_e,l=_e,c,f=kn,d=1){if(f!==kn&&f!==$n)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:t,height:e,depth:d};super(h,s,r,a,o,l,f,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Es(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return e.compareFunction=this.compareFunction,e}},_r=class extends ui{constructor(t,e=Dn,n=fi,s,r,a=_e,o=_e,l,c=kn){let f={width:t,height:t,depth:1},d=[f,f,f,f,f,f];super(t,t,e,n,s,r,a,o,l,c),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}},yr=class extends Je{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}},Ri=class i extends Ke{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],f=[],d=[],h=0,u=0;p("z","y","x",-1,-1,n,e,t,a,r,0),p("z","y","x",1,-1,n,e,-t,a,r,1),p("x","z","y",1,1,t,n,e,s,a,2),p("x","z","y",1,-1,t,n,-e,s,a,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Pe(c,3)),this.setAttribute("normal",new Pe(f,3)),this.setAttribute("uv",new Pe(d,2));function p(x,g,m,_,b,T,E,w,v,M,I){let R=T/v,D=E/M,U=T/2,L=E/2,F=w/2,O=v+1,W=M+1,B=0,Z=0,H=new G;for(let K=0;K<W;K++){let st=K*D-L;for(let gt=0;gt<O;gt++){let It=gt*R-U;H[x]=It*_,H[g]=st*b,H[m]=F,c.push(H.x,H.y,H.z),H[x]=0,H[g]=0,H[m]=w>0?1:-1,f.push(H.x,H.y,H.z),d.push(gt/v),d.push(1-K/M),B+=1}}for(let K=0;K<M;K++)for(let st=0;st<v;st++){let gt=h+st+O*K,It=h+st+O*(K+1),$=h+(st+1)+O*(K+1),k=h+(st+1)+O*K;l.push(gt,It,k),l.push(It,$,k),Z+=6}o.addGroup(u,Z,I),u+=Z,h+=B}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};var Mr=class i extends Ke{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let f=[],d=[],h=[],u=[],p=0,x=[],g=n/2,m=0;_(),a===!1&&(t>0&&b(!0),e>0&&b(!1)),this.setIndex(f),this.setAttribute("position",new Pe(d,3)),this.setAttribute("normal",new Pe(h,3)),this.setAttribute("uv",new Pe(u,2));function _(){let T=new G,E=new G,w=0,v=(e-t)/n;for(let M=0;M<=r;M++){let I=[],R=M/r,D=R*(e-t)+t;for(let U=0;U<=s;U++){let L=U/s,F=L*l+o,O=Math.sin(F),W=Math.cos(F);E.x=D*O,E.y=-R*n+g,E.z=D*W,d.push(E.x,E.y,E.z),T.set(O,v,W).normalize(),h.push(T.x,T.y,T.z),u.push(L,1-R),I.push(p++)}x.push(I)}for(let M=0;M<s;M++)for(let I=0;I<r;I++){let R=x[I][M],D=x[I+1][M],U=x[I+1][M+1],L=x[I][M+1];(t>0||I!==0)&&(f.push(R,D,L),w+=3),(e>0||I!==r-1)&&(f.push(D,U,L),w+=3)}c.addGroup(m,w,0),m+=w}function b(T){let E=p,w=new qt,v=new G,M=0,I=T===!0?t:e,R=T===!0?1:-1;for(let U=1;U<=s;U++)d.push(0,g*R,0),h.push(0,R,0),u.push(.5,.5),p++;let D=p;for(let U=0;U<=s;U++){let F=U/s*l+o,O=Math.cos(F),W=Math.sin(F);v.x=I*W,v.y=g*R,v.z=I*O,d.push(v.x,v.y,v.z),h.push(0,R,0),w.x=O*.5+.5,w.y=W*.5*R+.5,u.push(w.x,w.y),p++}for(let U=0;U<s;U++){let L=E+U,F=D+U;T===!0?f.push(F,F+1,L):f.push(F+1,F,L),M+=3}c.addGroup(m,M,T===!0?1:2),m+=M}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ci=class i extends Ke{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,f=l+1,d=t/o,h=e/l,u=[],p=[],x=[],g=[];for(let m=0;m<f;m++){let _=m*h-a;for(let b=0;b<c;b++){let T=b*d-r;p.push(T,-_,0),x.push(0,0,1),g.push(b/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let _=0;_<o;_++){let b=_+c*m,T=_+c*(m+1),E=_+1+c*(m+1),w=_+1+c*m;u.push(b,T,w),u.push(T,E,w)}this.setIndex(u),this.setAttribute("position",new Pe(p,3)),this.setAttribute("normal",new Pe(x,3)),this.setAttribute("uv",new Pe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}};function es(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];if(Eu(s))s.isRenderTargetTexture?(zt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone();else if(Array.isArray(s))if(Eu(s[0])){let r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();t[e][n]=r}else t[e][n]=s.slice();else t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=es(i[e]);for(let s in n)t[s]=n[s]}return t}function Eu(i){return i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)}function $p(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function zc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var gf={clone:es,merge:qe},Zp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Jp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Xn=class extends Ei{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Zp,this.fragmentShader=Jp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=es(t.uniforms),this.uniformsGroups=$p(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.linewidth=t.linewidth,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}fromJSON(t,e){if(super.fromJSON(t,e),t.uniforms!==void 0)for(let n in t.uniforms){let s=t.uniforms[n];switch(this.uniforms[n]={},s.type){case"t":this.uniforms[n].value=e[s.value]||null;break;case"c":this.uniforms[n].value=new Pt().setHex(s.value);break;case"v2":this.uniforms[n].value=new qt().fromArray(s.value);break;case"v3":this.uniforms[n].value=new G().fromArray(s.value);break;case"v4":this.uniforms[n].value=new ue().fromArray(s.value);break;case"m3":this.uniforms[n].value=new kt().fromArray(s.value);break;case"m4":this.uniforms[n].value=new ie().fromArray(s.value);break;default:this.uniforms[n].value=s.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(let n in t.extensions)this.extensions[n]=t.extensions[n];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}},an=class extends Xn{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}};var Qa=class extends Ei{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},ja=class extends Ei{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function vs(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Aa(i){return i!==void 0&&i.inTangents!==void 0&&i.outTangents!==void 0}var Ii=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("THREE.Interpolant: Call to abstract method.")}intervalChanged_(){}},to=class extends Ii{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ac:r=t,o=2*e-n;break;case oc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case ac:a=t,l=2*n-e;break;case oc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,f=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*f,this._offsetNext=a*f}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,u=this._weightNext,p=(n-e)/(s-e),x=p*p,g=x*p,m=-h*g+2*h*x-h*p,_=(1+h)*g+(-1.5-2*h)*x+(-.5+h)*p+1,b=(-1-u)*g+(1.5+u)*x+.5*p,T=u*g-u*x;for(let E=0;E!==o;++E)r[E]=m*a[f+E]+_*a[c+E]+b*a[l+E]+T*a[d+E];return r}},eo=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=(n-e)/(s-e),d=1-f;for(let h=0;h!==o;++h)r[h]=a[c+h]*d+a[l+h]*f;return r}},no=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},io=class extends Ii{interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,f=this.inTangents,d=this.outTangents;if(!f||!d){let p=(n-e)/(s-e),x=1-p;for(let g=0;g!==o;++g)r[g]=a[c+g]*x+a[l+g]*p;return r}let h=o*2,u=t-1;for(let p=0;p!==o;++p){let x=a[c+p],g=a[l+p],m=u*h+p*2,_=d[m],b=d[m+1],T=t*h+p*2,E=f[T],w=f[T+1],v=Qp(n,e,_,E,s);r[p]=vf(v,x,b,w,g)}return r}};function vf(i,t,e,n,s){let r=1-i;return r*r*r*t+3*r*r*i*e+3*r*i*i*n+i*i*i*s}function Kp(i,t,e,n,s){let r=1-i;return 3*r*r*(e-t)+6*r*i*(n-e)+3*i*i*(s-n)}function Qp(i,t,e,n,s){let r=(i-t)/(s-t);for(let a=0;a<8;a++){let o=vf(r,t,e,n,s)-i;if(Math.abs(o)<1e-10)break;let l=Kp(r,t,e,n,s);if(Math.abs(l)<1e-10)break;r=Math.max(0,Math.min(1,r-o/l))}return r}var dn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=vs(e,this.TimeBufferType),this.values=vs(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:vs(t.times,Array),values:vs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s),Aa(t.settings)&&(n.settings={inTangents:vs(t.settings.inTangents,Array),outTangents:vs(t.settings.outTangents,Array)})}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new no(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new eo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new to(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodBezier(t){let e=new io(this.times,this.values,this.getValueSize(),t);return this.settings&&(e.inTangents=this.settings.inTangents,e.outTangents=this.settings.outTangents),e}setInterpolation(t){let e;switch(t){case ar:e=this.InterpolantFactoryMethodDiscrete;break;case Va:e=this.InterpolantFactoryMethodLinear;break;case Pa:e=this.InterpolantFactoryMethodSmooth;break;case sc:e=this.InterpolantFactoryMethodBezier;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return zt("KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ar;case this.InterpolantFactoryMethodLinear:return Va;case this.InterpolantFactoryMethodSmooth:return Pa;case this.InterpolantFactoryMethodBezier:return sc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t;Aa(this.settings)&&(Au(this.settings.inTangents,t),Au(this.settings.outTangents,t))}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t;Aa(this.settings)&&(Ru(this.settings.inTangents,t),Ru(this.settings.outTangents,t))}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(Ot("KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(Ot("KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){Ot("KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){Ot("KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ap(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){Ot("KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Pa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],f=t[o+1];if(c!==f&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*n,h=d-n,u=d+n;for(let p=0;p!==n;++p){let x=e[d+p];if(x!==e[h+p]||x!==e[u+p]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let u=0;u!==n;++u)e[h+u]=e[d+u]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,Aa(this.settings)&&(s.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),s}};function Au(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]+=t}function Ru(i,t){for(let e=0,n=i.length;e!==n;e+=2)i[e]*=t}dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Va;var Pi=class extends dn{constructor(t,e,n){super(t,e,n)}};Pi.prototype.ValueTypeName="bool";Pi.prototype.ValueBufferType=Array;Pi.prototype.DefaultInterpolation=ar;Pi.prototype.InterpolantFactoryMethodLinear=void 0;Pi.prototype.InterpolantFactoryMethodSmooth=void 0;var so=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};so.prototype.ValueTypeName="color";var ro=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};ro.prototype.ValueTypeName="number";var ao=class extends Ii{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let f=c+o;c!==f;c+=4)Vn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Sr=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}};Sr.prototype.ValueTypeName="quaternion";Sr.prototype.InterpolantFactoryMethodSmooth=void 0;var Li=class extends dn{constructor(t,e,n){super(t,e,n)}};Li.prototype.ValueTypeName="string";Li.prototype.ValueBufferType=Array;Li.prototype.DefaultInterpolation=ar;Li.prototype.InterpolantFactoryMethodLinear=void 0;Li.prototype.InterpolantFactoryMethodSmooth=void 0;var oo=class extends dn{constructor(t,e,n,s){super(t,e,n,s)}};oo.prototype.ValueTypeName="vector";var Da={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(Cu(i)||(this.files[i]=t))},get:function(i){if(this.enabled!==!1&&!Cu(i))return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}};function Cu(i){try{let t=i.slice(i.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}var lo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this._abortController=null,this.itemStart=function(f){o++,r===!1&&s.onStart!==void 0&&s.onStart(f,a,o),r=!0},this.itemEnd=function(f){a++,s.onProgress!==void 0&&s.onProgress(f,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(f){s.onError!==void 0&&s.onError(f)},this.resolveURL=function(f){return f=f.normalize("NFC"),l?l(f):f},this.setURLModifier=function(f){return l=f,this},this.addHandler=function(f,d){return c.push(f,d),this},this.removeHandler=function(f){let d=c.indexOf(f);return d!==-1&&c.splice(d,2),this},this.getHandler=function(f){for(let d=0,h=c.length;d<h;d+=2){let u=c[d],p=c[d+1];if(u.global&&(u.lastIndex=0),u.test(f))return p}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},xf=new lo,Rs=class{constructor(t){this.manager=t!==void 0?t:xf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}};Rs.DEFAULT_MATERIAL_NAME="__DEFAULT";var xs=new WeakMap,co=class extends Rs{constructor(t){super(t)}load(t,e,n,s){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let r=this,a=Da.get(`image:${t}`);if(a!==void 0){if(a.complete===!0)r.manager.itemStart(t),setTimeout(function(){e&&e(a),r.manager.itemEnd(t)},0);else{let d=xs.get(a);d===void 0&&(d=[],xs.set(a,d)),d.push({onLoad:e,onError:s})}return a}let o=ws("img");function l(){f(),e&&e(this);let d=xs.get(this)||[];for(let h=0;h<d.length;h++){let u=d[h];u.onLoad&&u.onLoad(this)}xs.delete(this),r.manager.itemEnd(t)}function c(d){f(),s&&s(d),Da.remove(`image:${t}`);let h=xs.get(this)||[];for(let u=0;u<h.length;u++){let p=h[u];p.onError&&p.onError(d)}xs.delete(this),r.manager.itemError(t),r.manager.itemEnd(t)}function f(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Da.add(`image:${t}`,o),r.manager.itemStart(t),o.fetchPriority=this.priority,o.src=t,o}};var br=class extends Rs{constructor(t){super(t)}load(t,e,n,s){let r=new Je,a=new co(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(t,function(o){r.image=o,r.needsUpdate=!0,e!==void 0&&e(r)},n,s),r}};var Ra=new G,Ca=new Vn,On=new G,wr=class extends Ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=_n,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Ra,Ca,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,On.set(1,1,1)).invert()}updateWorldMatrix(t,e,n=!1){let s=super.updateWorldMatrix(t,e,n);return this.matrixWorld.decompose(Ra,Ca,On),On.x===1&&On.y===1&&On.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ra,Ca,On.set(1,1,1)).invert(),s}clone(){return new this.constructor().copy(this)}},Ti=new G,Iu=new qt,Pu=new qt,Oe=class extends wr{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ga*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ul*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ga*2*Math.atan(Math.tan(Ul*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ti.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z),Ti.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ti.x,Ti.y).multiplyScalar(-t/Ti.z)}getViewSize(t,e){return this.getViewBounds(t,Iu,Pu),e.subVectors(Pu,Iu)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ul*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}};var Cs=class extends wr{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,f=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=f*this.view.offsetY,l=o-f*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}};var Ji=class extends Ke{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}},Tr=class extends Ya{constructor(t,e,n=1){super(t,e),this.isInstancedInterleavedBuffer=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}clone(t){let e=super.clone(t);return e.meshPerAttribute=this.meshPerAttribute,e}toJSON(t){let e=super.toJSON(t);return e.isInstancedInterleavedBuffer=!0,e.meshPerAttribute=this.meshPerAttribute,e}};var _s=-90,ys=1,Is=class extends Ln{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Oe(_s,ys,t,e);s.layers=this.layers,this.add(s);let r=new Oe(_s,ys,t,e);r.layers=this.layers,this.add(r);let a=new Oe(_s,ys,t,e);a.layers=this.layers,this.add(a);let o=new Oe(_s,ys,t,e);o.layers=this.layers,this.add(o);let l=new Oe(_s,ys,t,e);l.layers=this.layers,this.add(l);let c=new Oe(_s,ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,f]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),u=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let g=!1;t.isWebGLRenderer===!0?g=t.state.buffers.depth.getReversed():g=t.reversedDepthBuffer,t.setRenderTarget(n,0,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,r),t.setRenderTarget(n,1,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,a),t.setRenderTarget(n,2,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,o),t.setRenderTarget(n,3,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,l),t.setRenderTarget(n,4,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,c),n.texture.mipmapsAutoUpdate=x,t.setRenderTarget(n,5,s),g&&t.autoClear===!1&&t.clearDepth(),t.render(e,f),t.setRenderTarget(d,h,u),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ho=class extends Oe{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}};var kc="\\[\\]\\.:\\/",jp=new RegExp("["+kc+"]","g"),Hc="[^"+kc+"]",tm="[^"+kc.replace("\\.","")+"]",em=/((?:WC+[\/:])*)/.source.replace("WC",Hc),nm=/(WCOD+)?/.source.replace("WCOD",tm),im=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hc),sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hc),rm=new RegExp("^"+em+nm+im+sm+"$"),am=["material","materials","bones","map"],Ia=["__proto__","constructor","prototype"],cc=class{constructor(t,e,n){let s=n||xe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},xe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jp,"")}static parseTrackName(t){let e=rm.exec(t);if(e===null)throw new Error("THREE.PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);am.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("THREE.PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){zt("PropertyBinding: No target node found for track: "+this.path+".");return}if(Ia.includes(n)||Ia.includes(e.objectIndex)||Ia.includes(s)||Ia.includes(r)){Ot("PropertyBinding: Can not bind to unsafe property for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){Ot("PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){Ot("PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let f=0;f<t.length;f++)if(t[f].name===c){c=f;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){Ot("PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){Ot("PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){Ot("PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){Ot("PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;Ot("PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){Ot("PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}if(a[r]===void 0){Ot("PropertyBinding: Trying to update property index for track: "+this.path+" but it wasn't found.",t);return}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};xe.Composite=cc;xe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};xe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};xe.prototype.GetterByBindingType=[xe.prototype._getValue_direct,xe.prototype._getValue_array,xe.prototype._getValue_arrayElement,xe.prototype._getValue_toArray];xe.prototype.SetterByBindingTypeAndVersioning=[[xe.prototype._setValue_direct,xe.prototype._setValue_direct_setNeedsUpdate,xe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_array,xe.prototype._setValue_array_setNeedsUpdate,xe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_arrayElement,xe.prototype._setValue_arrayElement_setNeedsUpdate,xe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[xe.prototype._setValue_fromArray,xe.prototype._setValue_fromArray_setNeedsUpdate,xe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var V_=new Float32Array(1);var hc=class{static{this.prototype.isMatrix2=!0}constructor(t,e,n,s){this.elements=[1,0,0,1],t!==void 0&&this.set(t,e,n,s)}identity(){return this.set(1,0,0,1),this}fromArray(t,e=0){for(let n=0;n<4;n++)this.elements[n]=t[n+e];return this}set(t,e,n,s){let r=this.elements;return r[0]=t,r[2]=e,r[1]=n,r[3]=s,this}};function Vc(i,t,e,n){let s=om(n);switch(e){case Ic:return i*t;case Lc:return i*t/s.components*s.byteLength;case vo:return i*t/s.components*s.byteLength;case Ni:return i*t*2/s.components*s.byteLength;case xo:return i*t*2/s.components*s.byteLength;case Pc:return i*t*3/s.components*s.byteLength;case je:return i*t*4/s.components*s.byteLength;case _o:return i*t*4/s.components*s.byteLength;case Pr:case Lr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Mo:case bo:return Math.max(i,16)*Math.max(t,8)/4;case yo:case So:return Math.max(i,8)*Math.max(t,8)/2;case wo:case To:case Ao:case Ro:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Eo:case Ur:case Co:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Po:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Lo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Do:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case No:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Uo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Bo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ko:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Vo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Wo:case Xo:case qo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Yo:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Fr:case Zo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function om(i){switch(i){case Qe:case Ec:return{byteLength:1,components:1};case Ds:case Ac:case ln:return{byteLength:2,components:1};case mo:case go:return{byteLength:2,components:4};case Dn:case po:case yn:return{byteLength:4,components:1};case Rc:case Cc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"188"}}));typeof window<"u"&&(window.__THREE__?zt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="188");function kf(){let i=null,t=!1,e=null,n=null;function s(r,a){n=i.requestAnimationFrame(s),e(r,a)}return{start:function(){t!==!0&&e!==null&&i!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i!==null&&i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function cm(i){let t=new WeakMap;function e(l,c){let f=l.array,d=l.usage,h=f.byteLength,u=i.createBuffer();i.bindBuffer(c,u),i.bufferData(c,f,d),l.onUploadCallback();let p;if(f instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&f instanceof Float16Array)p=i.HALF_FLOAT;else if(f instanceof Uint16Array)p=i.UNSIGNED_SHORT;else if(f instanceof Int16Array)p=i.SHORT;else if(f instanceof Uint32Array)p=i.UNSIGNED_INT;else if(f instanceof Int32Array)p=i.INT;else if(f instanceof Int8Array)p=i.BYTE;else if(f instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:u,type:p,bytesPerElement:f.BYTES_PER_ELEMENT,version:l.version,size:h}}function n(l,c,f){let d=c.array,h=c.updateRanges;if(i.bindBuffer(f,l),h.length===0)i.bufferSubData(f,0,d);else{h.sort(s);let u=0;for(let p=1;p<h.length;p++){let x=h[u],g=h[p];g.start<=x.start+x.count+1?x.count=Math.max(x.count,g.start+g.count-x.start):(++u,h[u]=g)}h.length=u+1;for(let p=0,x=h.length;p<x;p++){let g=h[p];i.bufferSubData(f,g.start*d.BYTES_PER_ELEMENT,d,g.start,g.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(l,c){return l.start-c.start}function r(l){return l.isInterleavedBufferAttribute&&(l=l.data),t.get(l)}function a(l){l.isInterleavedBufferAttribute&&(l=l.data);let c=t.get(l);c&&(i.deleteBuffer(c.buffer),t.delete(l))}function o(l,c){if(l.isInterleavedBufferAttribute&&(l=l.data),l.isGLBufferAttribute){let d=t.get(l);(!d||d.version<l.version)&&t.set(l,{buffer:l.buffer,type:l.type,bytesPerElement:l.elementSize,version:l.version});return}let f=t.get(l);if(f===void 0)t.set(l,e(l,c));else if(f.version<l.version){if(f.size!==l.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(f.buffer,l,c),f.version=l.version}}return{get:r,remove:a,update:o}}var hm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,um=`#ifdef USE_ALPHAHASH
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
#endif`,fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,dm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,gm=`#ifdef USE_AOMAP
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
#endif`,vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xm=`#ifdef USE_BATCHING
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
#endif`,_m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Mm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Sm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,bm=`#ifdef USE_IRIDESCENCE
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
#endif`,wm=`#ifdef USE_BUMPMAP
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
#endif`,Tm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Em=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Am=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Rm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Cm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Im=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Pm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Lm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Dm=`#define PI 3.141592653589793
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
} // validated`,Nm=`vec3 transformedNormal = objectNormal;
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
#endif`,Um=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Om=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Bm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zm="gl_FragColor = linearToOutputTexel( gl_FragColor );",km=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Hm=`#ifdef USE_ENVMAP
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
#endif`,Vm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,Gm=`#ifdef USE_ENVMAP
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
#endif`,Wm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xm=`#ifdef USE_ENVMAP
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
#endif`,qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Ym=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,$m=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Jm=`#ifdef USE_GRADIENTMAP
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
}`,Km=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Qm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,tg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,eg=`#ifdef USE_ANISOTROPY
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
#endif`,ng=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,sg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,ag=`PhysicalMaterial material;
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
#endif`,og=`uniform sampler2D dfgLUT;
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
}`,lg=`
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
#endif`,cg=`#if defined( RE_IndirectDiffuse )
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
#endif`,hg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,ug=`#if NUM_LIGHT_PROBE_GRIDS > 0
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
#endif`,fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,dg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,gg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,_g=`#if defined( USE_POINTS_UV )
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
#endif`,yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Mg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Sg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,bg=`#if defined( USE_MORPHCOLORS )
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
#endif`,wg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Tg=`#ifdef USE_MORPHTARGETS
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
#endif`,Eg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ag=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Rg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Cg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ig=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Pg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Lg=`#ifdef USE_NORMALMAP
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
#endif`,Dg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ng=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Ug=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Fg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Og=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,zg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,kg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Hg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Vg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Wg=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Xg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,qg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,$g=`float getShadowMask() {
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
}`,Zg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Jg=`#ifdef USE_SKINNING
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
#endif`,Kg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qg=`#ifdef USE_SKINNING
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
#endif`,jg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,t0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,e0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,n0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,i0=`#ifdef USE_TRANSMISSION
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
#endif`,s0=`#ifdef USE_TRANSMISSION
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
#endif`,r0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,a0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,o0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,l0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,c0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,h0=`uniform sampler2D t2D;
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
}`,u0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,f0=`uniform float backgroundBlurriness;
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
}`,d0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,p0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`#include <common>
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
}`,g0=`#if DEPTH_PACKING == 3200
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
}`,v0=`#define DISTANCE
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
}`,x0=`#define DISTANCE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,y0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`uniform float scale;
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
}`,S0=`uniform vec3 diffuse;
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
}`,b0=`#include <common>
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
}`,w0=`uniform vec3 diffuse;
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
}`,T0=`#define LAMBERT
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
}`,E0=`#define LAMBERT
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
}`,A0=`#define MATCAP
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
}`,R0=`#define MATCAP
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
}`,C0=`#define NORMAL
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
}`,I0=`#define NORMAL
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
}`,P0=`#define PHONG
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
}`,L0=`#define PHONG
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
}`,D0=`#define STANDARD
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
}`,N0=`#define STANDARD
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
}`,U0=`#define TOON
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
}`,F0=`#define TOON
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
}`,O0=`uniform float size;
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
}`,B0=`uniform vec3 diffuse;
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
}`,z0=`#include <common>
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
}`,k0=`uniform vec3 color;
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
}`,H0=`uniform float rotation;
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
}`,V0=`uniform vec3 diffuse;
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
}`,Zt={alphahash_fragment:hm,alphahash_pars_fragment:um,alphamap_fragment:fm,alphamap_pars_fragment:dm,alphatest_fragment:pm,alphatest_pars_fragment:mm,aomap_fragment:gm,aomap_pars_fragment:vm,batching_pars_vertex:xm,batching_vertex:_m,begin_vertex:ym,beginnormal_vertex:Mm,bsdfs:Sm,iridescence_fragment:bm,bumpmap_pars_fragment:wm,clipping_planes_fragment:Tm,clipping_planes_pars_fragment:Em,clipping_planes_pars_vertex:Am,clipping_planes_vertex:Rm,color_fragment:Cm,color_pars_fragment:Im,color_pars_vertex:Pm,color_vertex:Lm,common:Dm,defaultnormal_vertex:Nm,displacementmap_pars_vertex:Um,displacementmap_vertex:Fm,emissivemap_fragment:Om,emissivemap_pars_fragment:Bm,colorspace_fragment:zm,colorspace_pars_fragment:km,envmap_fragment:Hm,envmap_common_pars_fragment:Vm,envmap_pars_fragment:Gm,envmap_pars_vertex:Wm,envmap_physical_pars_fragment:eg,envmap_vertex:Xm,fog_vertex:qm,fog_pars_vertex:Ym,fog_fragment:$m,fog_pars_fragment:Zm,gradientmap_pars_fragment:Jm,lightmap_pars_fragment:Km,lights_lambert_fragment:Qm,lights_lambert_pars_fragment:jm,lights_pars_begin:tg,lights_toon_fragment:ng,lights_toon_pars_fragment:ig,lights_phong_fragment:sg,lights_phong_pars_fragment:rg,lights_physical_fragment:ag,lights_physical_pars_fragment:og,lights_fragment_begin:lg,lights_fragment_maps:cg,lights_fragment_end:hg,lightprobes_pars_fragment:ug,logdepthbuf_fragment:fg,logdepthbuf_pars_fragment:dg,logdepthbuf_pars_vertex:pg,logdepthbuf_vertex:mg,map_fragment:gg,map_pars_fragment:vg,map_particle_fragment:xg,map_particle_pars_fragment:_g,metalnessmap_fragment:yg,metalnessmap_pars_fragment:Mg,morphinstance_vertex:Sg,morphcolor_vertex:bg,morphnormal_vertex:wg,morphtarget_pars_vertex:Tg,morphtarget_vertex:Eg,normal_fragment_begin:Ag,normal_fragment_maps:Rg,normal_pars_fragment:Cg,normal_pars_vertex:Ig,normal_vertex:Pg,normalmap_pars_fragment:Lg,clearcoat_normal_fragment_begin:Dg,clearcoat_normal_fragment_maps:Ng,clearcoat_pars_fragment:Ug,iridescence_pars_fragment:Fg,opaque_fragment:Og,packing:Bg,premultiplied_alpha_fragment:zg,project_vertex:kg,dithering_fragment:Hg,dithering_pars_fragment:Vg,roughnessmap_fragment:Gg,roughnessmap_pars_fragment:Wg,shadowmap_pars_fragment:Xg,shadowmap_pars_vertex:qg,shadowmap_vertex:Yg,shadowmask_pars_fragment:$g,skinbase_vertex:Zg,skinning_pars_vertex:Jg,skinning_vertex:Kg,skinnormal_vertex:Qg,specularmap_fragment:jg,specularmap_pars_fragment:t0,tonemapping_fragment:e0,tonemapping_pars_fragment:n0,transmission_fragment:i0,transmission_pars_fragment:s0,uv_pars_fragment:r0,uv_pars_vertex:a0,uv_vertex:o0,worldpos_vertex:l0,background_vert:c0,background_frag:h0,backgroundCube_vert:u0,backgroundCube_frag:f0,cube_vert:d0,cube_frag:p0,depth_vert:m0,depth_frag:g0,distance_vert:v0,distance_frag:x0,equirect_vert:_0,equirect_frag:y0,linedashed_vert:M0,linedashed_frag:S0,meshbasic_vert:b0,meshbasic_frag:w0,meshlambert_vert:T0,meshlambert_frag:E0,meshmatcap_vert:A0,meshmatcap_frag:R0,meshnormal_vert:C0,meshnormal_frag:I0,meshphong_vert:P0,meshphong_frag:L0,meshphysical_vert:D0,meshphysical_frag:N0,meshtoon_vert:U0,meshtoon_frag:F0,points_vert:O0,points_frag:B0,shadow_vert:z0,shadow_frag:k0,sprite_vert:H0,sprite_frag:V0},zr=class extends Be{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new xr(s),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ri(5,5,5),r=new Xn({name:"CubemapFromEquirect",uniforms:es(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:ze,blending:Ki});r.uniforms.tEquirect.value=e;let a=new Se(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Re),new Is(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e=!0,n=!0,s=!0){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},tl=class{constructor(t,e){this._renderer=t,this._name=e,this._cubeCamera=new Is(1,10,null),this._boxMesh=new Se(new Ri(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(t,e){let n;return t.mapping===fi||t.mapping===Di?(this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=t,this.render(e,0,n),e}render(t,e,n){let s=this._boxMesh,r=this._cubeCamera;s.material=n,r.renderTarget=t,r.activeMipmapLevel=e;let a=t.width>>e;t.viewport.set(0,0,a,a),r.update(this._renderer,s),t.viewport.set(0,0,t.width,t.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=yf(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=_f(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function el(i,t,e){return new zr(i,{minFilter:di,generateMipmaps:t,type:ln,colorSpace:or,depthBuffer:e})}function Fs(i,t,e){return new Xn({name:i,uniforms:t,vertexShader:Zt.cube_vert,fragmentShader:e,side:ze,blending:Ki,depthTest:!1,depthWrite:!1})}function _f(i){return Fs(i+"EquirectangularToCubemap",{envMap:{value:null}},`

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
	`)}function yf(i){return Fs(i+"CubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var G0=256,Mf=256,W0=512,Xc=class{constructor(t){this._cubeMapGenerator=new tl(t,"BackgroundBlur"),this._sourceTarget=null,this._blurMaterial=null}fromTexture(t,e,n=null){let s=e*9-1,r=(s<0?Math.max(s+1,0):Math.pow(2,s))/64,a=Math.min(Math.max(Jo(6/r),16),G0),o=Math.min(2*a,Mf),l=2/o,c=2/a,f=Math.max(Math.sqrt(Math.max(r*r-c*c/3-l*l/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=el(a,!1,!1),n.texture.minFilter=Re);let d=this._getSourceTarget(t);this._blurMaterial===null&&(this._blurMaterial=X0());let h=this._blurMaterial.uniforms;return h.envMap.value=d.texture,h.falloff.value=-.5/(f*f),h.level.value=Math.log2(d.width/o),h.sourceSize.value=o,h.radius.value=a>16?Math.ceil(4*f/l):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(t){let e=t.image,s=t.mapping===fi||t.mapping===Di?e[0].width||e[0].image.width:e.width/8,r=Math.min(Math.max(Jo(s),Mf),W0);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=el(r,!0,!1)),this._cubeMapGenerator.fromTexture(t,this._sourceTarget),this._sourceTarget}};function X0(){return Fs("BackgroundBlur",{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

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
	`)}var xt={common:{diffuse:{value:new Pt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new kt}},envmap:{envMap:{value:null},envMapRotation:{value:new kt},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new kt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new kt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new kt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new kt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new kt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new kt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new kt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new kt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Pt(16777215)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new Pt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0},uvTransform:{value:new kt}},sprite:{diffuse:{value:new Pt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new kt},alphaMap:{value:null},alphaMapTransform:{value:new kt},alphaTest:{value:0}}},Jn={basic:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.fog]),vertexShader:Zt.meshbasic_vert,fragmentShader:Zt.meshbasic_frag},lambert:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)},envMapIntensity:{value:1}}]),vertexShader:Zt.meshlambert_vert,fragmentShader:Zt.meshlambert_frag},phong:{uniforms:qe([xt.common,xt.specularmap,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)},specular:{value:new Pt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphong_vert,fragmentShader:Zt.meshphong_frag},standard:{uniforms:qe([xt.common,xt.envmap,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.roughnessmap,xt.metalnessmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag},toon:{uniforms:qe([xt.common,xt.aomap,xt.lightmap,xt.emissivemap,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.gradientmap,xt.fog,xt.lights,{emissive:{value:new Pt(0)}}]),vertexShader:Zt.meshtoon_vert,fragmentShader:Zt.meshtoon_frag},matcap:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,xt.fog,{matcap:{value:null}}]),vertexShader:Zt.meshmatcap_vert,fragmentShader:Zt.meshmatcap_frag},points:{uniforms:qe([xt.points,xt.fog]),vertexShader:Zt.points_vert,fragmentShader:Zt.points_frag},dashed:{uniforms:qe([xt.common,xt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Zt.linedashed_vert,fragmentShader:Zt.linedashed_frag},depth:{uniforms:qe([xt.common,xt.displacementmap]),vertexShader:Zt.depth_vert,fragmentShader:Zt.depth_frag},normal:{uniforms:qe([xt.common,xt.bumpmap,xt.normalmap,xt.displacementmap,{opacity:{value:1}}]),vertexShader:Zt.meshnormal_vert,fragmentShader:Zt.meshnormal_frag},sprite:{uniforms:qe([xt.sprite,xt.fog]),vertexShader:Zt.sprite_vert,fragmentShader:Zt.sprite_frag},background:{uniforms:{uvTransform:{value:new kt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Zt.background_vert,fragmentShader:Zt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new kt}},vertexShader:Zt.backgroundCube_vert,fragmentShader:Zt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Zt.cube_vert,fragmentShader:Zt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Zt.equirect_vert,fragmentShader:Zt.equirect_frag},distance:{uniforms:qe([xt.common,xt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Zt.distance_vert,fragmentShader:Zt.distance_frag},shadow:{uniforms:qe([xt.lights,xt.fog,{color:{value:new Pt(0)},opacity:{value:1}}]),vertexShader:Zt.shadow_vert,fragmentShader:Zt.shadow_frag}};Jn.physical={uniforms:qe([Jn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new kt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new kt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new kt},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new kt},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new kt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new kt},sheen:{value:0},sheenColor:{value:new Pt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new kt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new kt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new kt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new kt},attenuationDistance:{value:0},attenuationColor:{value:new Pt(0)},specularColor:{value:new Pt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new kt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new kt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new kt}}]),vertexShader:Zt.meshphysical_vert,fragmentShader:Zt.meshphysical_frag};var Qo={r:0,b:0,g:0},q0=new ie,Hf=new kt;Hf.set(-1,0,0,0,1,0,0,0,1);function Y0(i,t,e,n,s,r){let a=new Pt(0),o=s===!0?0:1,l,c,f=null,d=0,h=null,u=new WeakMap,p=null;function x(E){let w=E.isScene===!0?E.background:null;if(w&&w.isTexture){let v=w.mapping;(v===fi||v===Di||v===Cr||v===Ir)&&E.backgroundBlurriness>0&&w.isPMREMTexture===!1?w=g(E):w=t.get(w)}return w}function g(E){let w=E.background,v=u.get(E);v===void 0&&(v={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){v.texture.removeEventListener("dispose",v.onTextureDispose),v.texture=null,v.renderTarget.dispose(),v.renderTarget=null}},u.set(E,v));let M=E.backgroundBlurriness;if(v.texture!==w||v.version!==w.pmremVersion||v.blurriness!==M){let I=w.image;if(!(I&&(w.isCubeTexture===!0?I.length===6&&I.includes(void 0)===!1:I.height>0)))return null;p===null&&(p=new Xc(i)),v.renderTarget=p.fromTexture(w,M,v.renderTarget),v.texture!==w&&(v.texture!==null&&v.texture.removeEventListener("dispose",v.onTextureDispose),w.addEventListener("dispose",v.onTextureDispose),v.texture=w),v.version=w.pmremVersion,v.blurriness=M}return v.renderTarget.texture}function m(E){let w=!1,v=x(E);v===null?b(a,o):v&&v.isColor&&(b(v,1),w=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?e.buffers.color.setClear(0,0,0,1,r):M==="alpha-blend"&&e.buffers.color.setClear(0,0,0,0,r),(i.autoClear||w)&&(e.buffers.depth.setTest(!0),e.buffers.depth.setMask(!0),e.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function _(E,w){let v=x(w);v&&v.isCubeTexture?(c===void 0&&(c=new Se(new Ri(1,1,1),new Xn({name:"BackgroundCubeMaterial",uniforms:es(Jn.backgroundCube.uniforms),vertexShader:Jn.backgroundCube.vertexShader,fragmentShader:Jn.backgroundCube.fragmentShader,side:ze,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(M,I,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(c)),c.material.uniforms.envMap.value=v,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(w.backgroundRotation)).transpose(),v.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hf),c.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,(f!==v||d!==v.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,h=i.toneMapping),c.layers.enableAll(),E.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new Se(new Ci(2,2),new Xn({name:"BackgroundMaterial",uniforms:es(Jn.background.uniforms),vertexShader:Jn.background.vertexShader,fragmentShader:Jn.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=ee.getTransfer(v.colorSpace)!==le,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||h!==i.toneMapping)&&(l.material.needsUpdate=!0,f=v,d=v.version,h=i.toneMapping),l.layers.enableAll(),E.unshift(l,l.geometry,l.material,0,0,null))}function b(E,w){E.getRGB(Qo,zc(i)),e.buffers.color.setClear(Qo.r,Qo.g,Qo.b,w,r)}function T(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),u=new WeakMap,p!==null&&(p.dispose(),p=null)}return{getClearColor:function(){return a},setClearColor:function(E,w=1){a.set(E),o=w,b(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(E){o=E,b(a,o)},render:m,addToRenderList:_,dispose:T}}function $0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,a=!1;function o(D,U,L,F,O){let W=!1,B=d(D,F,L,U);r!==B&&(r=B,c(r.object)),W=u(D,F,L,O),W&&p(D,F,L,O),O!==null&&t.update(O,i.ELEMENT_ARRAY_BUFFER),(W||a)&&(a=!1,T(D,U,L,F),O!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(O).buffer))}function l(){return i.createVertexArray()}function c(D){return i.bindVertexArray(D)}function f(D){return i.deleteVertexArray(D)}function d(D,U,L,F){let O=F.wireframe===!0,W=n[U.id];W===void 0&&(W={},n[U.id]=W);let B=D.isInstancedMesh===!0?D.id:0,Z=W[B];Z===void 0&&(Z={},W[B]=Z);let H=Z[L.id];H===void 0&&(H={},Z[L.id]=H);let K=H[O];return K===void 0&&(K=h(l()),H[O]=K),K}function h(D){let U=[],L=[],F=[];for(let O=0;O<e;O++)U[O]=0,L[O]=0,F[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:U,enabledAttributes:L,attributeDivisors:F,object:D,attributes:{},index:null}}function u(D,U,L,F){let O=r.attributes,W=U.attributes,B=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let st=O[H],gt=W[H];if(gt===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(gt=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(gt=D.instanceColor)),st===void 0||st.attribute!==gt||gt&&st.data!==gt.data)return!0;B++}return r.attributesNum!==B||r.index!==F}function p(D,U,L,F){let O={},W=U.attributes,B=0,Z=L.getAttributes();for(let H in Z)if(Z[H].location>=0){let st=W[H];st===void 0&&(H==="instanceMatrix"&&D.instanceMatrix&&(st=D.instanceMatrix),H==="instanceColor"&&D.instanceColor&&(st=D.instanceColor));let gt={};gt.attribute=st,st&&st.data&&(gt.data=st.data),O[H]=gt,B++}r.attributes=O,r.attributesNum=B,r.index=F}function x(){let D=r.newAttributes;for(let U=0,L=D.length;U<L;U++)D[U]=0}function g(D){m(D,0)}function m(D,U){let L=r.newAttributes,F=r.enabledAttributes,O=r.attributeDivisors;L[D]=1,F[D]===0&&(i.enableVertexAttribArray(D),F[D]=1),O[D]!==U&&(i.vertexAttribDivisor(D,U),O[D]=U)}function _(){let D=r.newAttributes,U=r.enabledAttributes;for(let L=0,F=U.length;L<F;L++)U[L]!==D[L]&&(i.disableVertexAttribArray(L),U[L]=0)}function b(D,U,L,F,O,W,B){B===!0?i.vertexAttribIPointer(D,U,L,O,W):i.vertexAttribPointer(D,U,L,F,O,W)}function T(D,U,L,F){x();let O=F.attributes,W=L.getAttributes(),B=U.defaultAttributeValues;for(let Z in W){let H=W[Z];if(H.location>=0){let K=O[Z];if(K===void 0&&(Z==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),Z==="instanceColor"&&D.instanceColor&&(K=D.instanceColor)),K!==void 0){let st=K.normalized,gt=K.itemSize,It=t.get(K);if(It===void 0)continue;let $=It.buffer,k=It.type,pt=It.bytesPerElement,St=k===i.INT||k===i.UNSIGNED_INT||K.gpuType===po;if(K.isInterleavedBufferAttribute){let lt=K.data,Ut=lt.isInterleavedBuffer===!0?lt.stride:lt.itemSize,ce=K.offset;if(lt.isInstancedInterleavedBuffer||lt.isInstancedBufferAttribute){for(let At=0;At<H.locationSize;At++)m(H.location+At,lt.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=lt.meshPerAttribute*lt.count)}else for(let At=0;At<H.locationSize;At++)g(H.location+At);i.bindBuffer(i.ARRAY_BUFFER,$);for(let At=0;At<H.locationSize;At++)b(H.location+At,gt/H.locationSize,k,st,Ut*pt,(ce+gt/H.locationSize*At)*pt,St)}else{if(K.isInstancedBufferAttribute){for(let lt=0;lt<H.locationSize;lt++)m(H.location+lt,K.meshPerAttribute);D.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let lt=0;lt<H.locationSize;lt++)g(H.location+lt);i.bindBuffer(i.ARRAY_BUFFER,$);for(let lt=0;lt<H.locationSize;lt++)b(H.location+lt,gt/H.locationSize,k,st,gt*pt,gt/H.locationSize*lt*pt,St)}}else if(B!==void 0){let st=B[Z];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(H.location,st);break;case 3:i.vertexAttrib3fv(H.location,st);break;case 4:i.vertexAttrib4fv(H.location,st);break;default:i.vertexAttrib1fv(H.location,st)}}}}_()}function E(){I();for(let D in n){let U=n[D];for(let L in U){let F=U[L];for(let O in F){let W=F[O];for(let B in W)f(W[B].object),delete W[B];delete F[O]}}delete n[D]}}function w(D){if(n[D.id]===void 0)return;let U=n[D.id];for(let L in U){let F=U[L];for(let O in F){let W=F[O];for(let B in W)f(W[B].object),delete W[B];delete F[O]}}delete n[D.id]}function v(D){for(let U in n){let L=n[U];for(let F in L){let O=L[F];if(O[D.id]===void 0)continue;let W=O[D.id];for(let B in W)f(W[B].object),delete W[B];delete O[D.id]}}}function M(D){for(let U in n){let L=n[U],F=D.isInstancedMesh===!0?D.id:0,O=L[F];if(O!==void 0){for(let W in O){let B=O[W];for(let Z in B)f(B[Z].object),delete B[Z];delete O[W]}delete L[F],Object.keys(L).length===0&&delete n[U]}}}function I(){R(),a=!0,r!==s&&(r=s,c(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:I,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:w,releaseStatesOfObject:M,releaseStatesOfProgram:v,initAttributes:x,enableAttribute:g,disableUnusedAttributes:_}}function Z0(i,t,e){let n;function s(l){n=l}function r(l,c){i.drawArrays(n,l,c),e.update(c,n,1)}function a(l,c,f){f!==0&&(i.drawArraysInstanced(n,l,c,f),e.update(c,n,f))}function o(l,c,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,c,0,f);let h=0;for(let u=0;u<f;u++)h+=c[u];e.update(h,n,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function J0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let v=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(v.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(v){return!(v!==je&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(v){let M=v===ln&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(v!==Qe&&v!==yn&&!M&&n.convert(v)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE))}function l(v){if(v==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";v="mediump"}return v==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",f=l(c);f!==c&&(zt("WebGLRenderer:",c,"not supported, using",f,"instead."),c=f);let d=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=e.logarithmicDepthBuffer===!0&&d===!1;e.reversedDepthBuffer===!0&&d===!1&&zt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),e.logarithmicDepthBuffer===!0&&d===!0&&zt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");let u=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),m=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),b=i.getParameter(i.MAX_VARYING_VECTORS),T=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),E=i.getParameter(i.MAX_SAMPLES),w=i.getParameter(i.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:d,maxTextures:u,maxVertexTextures:p,maxTextureSize:x,maxCubemapSize:g,maxAttributes:m,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:T,maxSamples:E,samples:w}}function K0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Pn,o=new kt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let u=d.length!==0||h||n!==0||s;return s=h,n=d.length,u},this.beginShadows=function(){r=!0,f(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=f(d,h,0)},this.setState=function(d,h,u){let p=d.clippingPlanes,x=d.clipIntersection,g=d.clipShadows,m=i.get(d);if(!s||p===null||p.length===0||r&&!g)r?f(null):c();else{let _=r?0:n,b=_*4,T=m.clippingState||null;l.value=T,T=f(p,h,b,u);for(let E=0;E!==b;++E)T[E]=e[E];m.clippingState=T,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function f(d,h,u,p){let x=d!==null?d.length:0,g=null;if(x!==0){if(g=l.value,p!==!0||g===null){let m=u+x*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<m)&&(g=new Float32Array(m));for(let b=0,T=u;b!==x;++b,T+=4)a.copy(d[b]).applyMatrix4(_,o),a.normal.toArray(g,T),g[T+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,g}}var Sf=256,Q0=3,j0=20,Vf=256,Gf=16,tv=3,ev=new G,nv=new Pt,nl=class i{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new tl(t,"PMREM"),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,e=0,n=.1,s=100,r={}){let{size:a=256,position:o=ev}=r,l=this._renderer;this._setSize(a);let c=this._allocateTarget(),f=this._getSourceTarget(!0);e>0&&(f.texture.mipmapsAutoUpdate=!1);let d=l.autoClear,h=l.autoClearColor,u=l.autoClearDepth,p=l.autoClearStencil,x=t.background;l.autoClear=!0,l.autoClearColor=!0,l.autoClearDepth=!0,l.autoClearStencil=!0,x===null&&(t.background=l.getClearColor(nv));let g=new Is(n,s,f);return g.position.copy(o),g.update(l,t),l.autoClear=d,l.autoClearColor=h,l.autoClearDepth=u,l.autoClearStencil=p,t.background=x,e>0&&(f.texture.mipmapsAutoUpdate=!0,this._blur(c,e)),this._applyPMREM(c),c}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(t,e){return e>0?1-Math.sqrt(1-t/e):0}_setSize(t){this._cubeSize=Math.max(Sf,Jo(t))}_fromTexture(t,e){t.mapping===fi||t.mapping===Di?this._setSize(t.image.length===0?Sf:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);let n=e||this._allocateTarget();return this._cubeMapGenerator.fromTexture(t,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let t=this._cubeSize,e=el(t,!1,!1),n=Math.log2(t)-Q0;for(let s=0;s<=n;s++)e.texture.mipmaps.push({width:t>>s,height:t>>s});return e.texture.name="PMREM",e.texture.isPMREMTexture=!0,e}_getSourceTarget(t=!1){let e=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==e||t&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=el(e,!0,t)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=iv(),this._integrationMaterial=sv());let e=this._cubeSize,n=t.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;let r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(e/Gf);for(let a=0;a<=n;a++){let o=i.lodToRoughness(a,n);if(a>n-tv)r.roughness.value=o,this._cubeMapGenerator.render(t,a,this._integrationMaterial);else{let l=o>0?Math.log2(e)+.5*Math.log2(6/(Vf*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=l,this._cubeMapGenerator.render(t,a,this._ggxMaterial)}}}_blur(t,e){this._blurMaterial===null&&(this._blurMaterial=rv());let n=this._blurMaterial,s=n.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(e,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._cubeMapGenerator.render(t,0,n),s.envMap.value=t.texture,this._cubeMapGenerator.render(r,0,n)}};function iv(){return Fs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${Vf}u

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
	`)}function sv(){return Fs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Gf}},`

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
	`)}function rv(){return Fs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${j0}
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
	`)}function av(i){let t=new WeakMap,e=new WeakMap,n=null;function s(h,u=!1){return h==null?null:u?a(h):r(h)}function r(h){if(h&&h.isTexture){let u=h.mapping;if(u===Cr||u===Ir)if(t.has(h)){let p=t.get(h).texture;return o(p,h.mapping)}else{let p=h.image;if(p&&p.height>0){let x=new zr(p.height);return x.fromEquirectangularTexture(i,h),t.set(h,x),h.addEventListener("dispose",c),o(x.texture,h.mapping)}else return null}}return h}function a(h){if(h&&h.isTexture&&h.isPMREMTexture!==!0){let u=h.mapping,p=u===Cr||u===Ir,x=u===fi||u===Di;if(p||x){let g=e.get(h),m=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return n===null&&(n=new nl(i)),g=p?n.fromEquirectangular(h,g):n.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),g.texture;if(g!==void 0)return g.texture;{let _=h.image;return p&&_&&_.height>0||x&&_&&l(_)?(n===null&&(n=new nl(i)),g=p?n.fromEquirectangular(h):n.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,e.set(h,g),h.addEventListener("dispose",f),g.texture):null}}}return h}function o(h,u){return u===Cr?h.mapping=fi:u===Ir&&(h.mapping=Di),h}function l(h){let u=0,p=6;for(let x=0;x<p;x++)h[x]!==void 0&&u++;return u===p}function c(h){let u=h.target;u.removeEventListener("dispose",c);let p=t.get(u);p!==void 0&&(t.delete(u),p.dispose())}function f(h){let u=h.target;u.removeEventListener("dispose",f);let p=e.get(u);p!==void 0&&(e.delete(u),p.dispose())}function d(){t=new WeakMap,e=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:d}}function ov(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s=i.getExtension(n);return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&zn("WebGLRenderer: "+n+" extension not supported."),s}}}function lv(i,t,e,n){let s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){l(p.target)}function l(p){p.index!==null&&t.remove(p.index);for(let g in p.attributes)t.remove(p.attributes[g]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);let x=r.get(p);x&&(t.remove(x),r.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,e.memory.geometries--}function c(p,x){return s[x.id]!==void 0||(x.addEventListener("dispose",o),s[x.id]=new WeakRef(x),a.register(x,x.id,x),e.memory.geometries++),x}function f(p){let x=p.attributes;for(let g in x)t.update(x[g],i.ARRAY_BUFFER)}function d(p){let x=p.index,g=p.attributes.position,m=0;if(g===void 0)return;let _=x!==null?x.count:g.count-1,b=g.count>=65535?pr:dr,T=new b(Math.ceil(_/3)*6,1),E=T.array;if(x!==null){let v=x.array;m=x.version;for(let M=0,I=0;M<_;M+=3){let R=v[M+0],D=v[M+1],U=v[M+2];E[I++]=R,E[I++]=D,E[I++]=D,E[I++]=U,E[I++]=U,E[I++]=R}}else{m=g.version;for(let v=0,M=0;v<_;v+=3){let I=v+0,R=v+1,D=v+2;E[M++]=I,E[M++]=R,E[M++]=R,E[M++]=D,E[M++]=D,E[M++]=I}}T.version=m;let w=r.get(p);w&&t.remove(w),r.set(p,T)}function h(p){let x=r.get(p);if(x){let g=p.index;g!==null&&x.version<g.version&&d(p)}else d(p);return r.get(p)}function u(){for(let p in s){let x=s[p].deref();x!==void 0&&l(x)}}return{get:c,update:f,getWireframeAttribute:h,dispose:u}}function cv(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,h){i.drawElements(n,h,r,d*a),e.update(h,n,1)}function c(d,h,u){u!==0&&(i.drawElementsInstanced(n,h,r,d*a,u),e.update(h,n,u))}function f(d,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,r,d,0,u);let x=0;for(let g=0;g<u;g++)x+=h[g];e.update(x,n,1)}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=f}function hv(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:Ot("WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function uv(i,t,e){let n=new WeakMap,s=new ue;function r(a,o,l){let c=a.morphTargetInfluences,f=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=f!==void 0?f.length:0,h=n.get(o);if(h===void 0||h.count!==d){let I=function(){v.dispose(),n.delete(o),o.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let u=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],m=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],b=0;u===!0&&(b=1),p===!0&&(b=2),x===!0&&(b=3);let T=o.attributes.position.count*b,E=1;T>t.maxTextureSize&&(E=Math.ceil(T/t.maxTextureSize),T=t.maxTextureSize);let w=new Float32Array(T*E*4*d),v=new $i(w,T,E,d);v.type=yn,v.needsUpdate=!0;let M=b*4;for(let R=0;R<d;R++){let D=g[R],U=m[R],L=_[R],F=T*E*4*R;for(let O=0;O<D.count;O++){let W=O*M;u===!0&&(s.fromBufferAttribute(D,O),w[F+W+0]=s.x,w[F+W+1]=s.y,w[F+W+2]=s.z,w[F+W+3]=0),p===!0&&(s.fromBufferAttribute(U,O),w[F+W+4]=s.x,w[F+W+5]=s.y,w[F+W+6]=s.z,w[F+W+7]=0),x===!0&&(s.fromBufferAttribute(L,O),w[F+W+8]=s.x,w[F+W+9]=s.y,w[F+W+10]=s.z,w[F+W+11]=L.itemSize===4?s.w:1)}}h={count:d,texture:v,size:new qt(T,E)},n.set(o,h),o.addEventListener("dispose",I)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let u=0;for(let x=0;x<c.length;x++)u+=c[x];let p=o.morphTargetsRelative?1:1-u;l.getUniforms().setValue(i,"morphTargetBaseInfluence",p),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function fv(i,t,e,n,s){let r=new WeakMap;function a(c){let f=s.render.frame,d=c.geometry,h=t.get(c,d);if(r.get(h)!==f&&(t.update(h),r.set(h,f)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),r.get(c)!==f&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),r.set(c,f))),c.isSkinnedMesh){let u=c.skeleton;r.get(u)!==f&&(u.update(),r.set(u,f))}return h}function o(){r=new WeakMap}function l(c){let f=c.target;f.removeEventListener("dispose",l),n.releaseStatesOfObject(f),e.remove(f.instanceMatrix),f.instanceColor!==null&&e.remove(f.instanceColor)}return{update:a,dispose:o}}var dv={[vc]:"LINEAR_TONE_MAPPING",[xc]:"REINHARD_TONE_MAPPING",[_c]:"CINEON_TONE_MAPPING",[yc]:"ACES_FILMIC_TONE_MAPPING",[Sc]:"AGX_TONE_MAPPING",[bc]:"NEUTRAL_TONE_MAPPING",[Mc]:"CUSTOM_TONE_MAPPING"};function pv(i,t,e,n,s,r){let a=new Be(t,e,{type:i,depthBuffer:s,stencilBuffer:r,samples:n?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),o=null,l=null,c=null,f=new Ke;f.setAttribute("position",new Pe([-1,3,0,-1,-1,0,3,-1,0],3)),f.setAttribute("uv",new Pe([0,2,0,0,2,0],2));let d=new an({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),h=new Se(f,d),u=new Cs(-1,1,1,-1,0,1),p=null,x=null,g=!1,m,_=null,b=[],T=!1,E=performance.now();this.setSize=function(w,v){a.setSize(w,v),o!==null&&o.setSize(w,v),l!==null&&l.setSize(w,v);for(let M=0;M<b.length;M++){let I=b[M];I.setSize&&I.setSize(w,v)}},this.setEffects=function(w){b=w,T=b.length>0&&b[0].isRenderPass===!0;let v=a.width,M=a.height;b.length>0&&o===null&&(o=new Be(v,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}),l=new Be(v,M,{type:ln,depthBuffer:!1,stencilBuffer:!1}));let I=s===!0&&b.some(R=>R.needsDepthTexture===!0);I!==(a.depthTexture!==null)&&(I===!0&&c===null&&(c=new ui(v,M),r===!0&&(c.format=$n,c.type=ji)),a.dispose(),a.depthTexture=I?c:null,a.resolveDepthBuffer=I,a.storeMultisampledDepthBuffer=I);for(let R=0;R<b.length;R++){let D=b[R];D.setSize&&D.setSize(v,M),I&&D.needsDepthTexture===!0&&D.setDepthTexture&&D.setDepthTexture(c)}},this.begin=function(w,v){if(g||w.toneMapping===Yn&&b.length===0)return!1;if(_=v,v!==null){let M=v.width,I=v.height;(a.width!==M||a.height!==I)&&this.setSize(M,I)}return T===!1&&w.setRenderTarget(a),m=w.toneMapping,w.toneMapping=Yn,!0},this.hasRenderPass=function(){return T},this.end=function(w){w.toneMapping=m,g=!0;let v=performance.now(),M=(v-E)/1e3;E=v;let I=a,R=o;for(let D=0;D<b.length;D++){let U=b[D];U.enabled!==!1&&(U.render(w,R,I,M),U.needsSwap!==!1&&(I=R,R=R===o?l:o))}if(p!==w.outputColorSpace||x!==w.toneMapping){p=w.outputColorSpace,x=w.toneMapping,d.defines={},ee.getTransfer(p)===le&&(d.defines.SRGB_TRANSFER="");let D=dv[x];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=I.texture,w.setRenderTarget(_),w.render(h,u),_=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c!==null&&c.dispose(),f.dispose(),d.dispose()}}var Wf=new Je,Xf=new ui(1,1),qf=new _r(1),Yf=new $i,$f=new qa,Zf=new xr,bf=[],wf=[],Tf=new Float32Array(16),Ef=new Float32Array(9),Af=new Float32Array(4);function Os(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=bf[s];if(r===void 0&&(r=new Float32Array(s),bf[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Le(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function De(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function il(i,t){let e=wf[t];e===void 0&&(e=new Int32Array(t),wf[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function mv(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function gv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2fv(this.addr,t),De(e,t)}}function vv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Le(e,t))return;i.uniform3fv(this.addr,t),De(e,t)}}function xv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4fv(this.addr,t),De(e,t)}}function _v(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Af.set(n),i.uniformMatrix2fv(this.addr,!1,Af),De(e,n)}}function yv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Ef.set(n),i.uniformMatrix3fv(this.addr,!1,Ef),De(e,n)}}function Mv(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Le(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),De(e,t)}else{if(Le(e,n))return;Tf.set(n),i.uniformMatrix4fv(this.addr,!1,Tf),De(e,n)}}function Sv(i,t){let e=this.cache;t=Number(t),e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function bv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2iv(this.addr,t),De(e,t)}}function wv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3iv(this.addr,t),De(e,t)}}function Tv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4iv(this.addr,t),De(e,t)}}function Ev(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Av(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Le(e,t))return;i.uniform2uiv(this.addr,t),De(e,t)}}function Rv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Le(e,t))return;i.uniform3uiv(this.addr,t),De(e,t)}}function Cv(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Le(e,t))return;i.uniform4uiv(this.addr,t),De(e,t)}}function sl(i){return i.version===0&&(i.compareFunction=Fc,i.needsUpdate=!0),i}function Iv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?r=sl(Xf):r=Wf,e.setTexture2D(t||r,s)}function Pv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||$f,s)}function Lv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_CUBE_SHADOW?r=sl(qf):r=Zf,e.setTextureCube(t||r,s)}function Dv(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Yf,s)}function Nv(i){switch(i){case 5126:return mv;case 35664:return gv;case 35665:return vv;case 35666:return xv;case 35674:return _v;case 35675:return yv;case 35676:return Mv;case 5124:case 35670:return Sv;case 35667:case 35671:return bv;case 35668:case 35672:return wv;case 35669:case 35673:return Tv;case 5125:return Ev;case 36294:return Av;case 36295:return Rv;case 36296:return Cv;case 35678:case 36198:case 36298:case 36306:case 35682:return Iv;case 35679:case 36299:case 36307:return Pv;case 35680:case 36300:case 36308:case 36293:return Lv;case 36289:case 36303:case 36311:case 36292:return Dv}}function Uv(i,t){i.uniform1fv(this.addr,t)}function Fv(i,t){let e=Os(t,this.size,2);i.uniform2fv(this.addr,e)}function Ov(i,t){let e=Os(t,this.size,3);i.uniform3fv(this.addr,e)}function Bv(i,t){let e=Os(t,this.size,4);i.uniform4fv(this.addr,e)}function zv(i,t){let e=Os(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function kv(i,t){let e=Os(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Hv(i,t){let e=Os(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vv(i,t){i.uniform1iv(this.addr,t)}function Gv(i,t){i.uniform2iv(this.addr,t)}function Wv(i,t){i.uniform3iv(this.addr,t)}function Xv(i,t){i.uniform4iv(this.addr,t)}function qv(i,t){i.uniform1uiv(this.addr,t)}function Yv(i,t){i.uniform2uiv(this.addr,t)}function $v(i,t){i.uniform3uiv(this.addr,t)}function Zv(i,t){i.uniform4uiv(this.addr,t)}function Jv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_2D_SHADOW?a=sl(Xf):a=Wf;for(let o=0;o!==s;++o)e.setTexture2D(t[o]||a,r[o])}function Kv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||$f,r[a])}function Qv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));let a;this.type===i.SAMPLER_CUBE_SHADOW?a=sl(qf):a=Zf;for(let o=0;o!==s;++o)e.setTextureCube(t[o]||a,r[o])}function jv(i,t,e){let n=this.cache,s=t.length,r=il(e,s);Le(n,r)||(i.uniform1iv(this.addr,r),De(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Yf,r[a])}function tx(i){switch(i){case 5126:return Uv;case 35664:return Fv;case 35665:return Ov;case 35666:return Bv;case 35674:return zv;case 35675:return kv;case 35676:return Hv;case 5124:case 35670:return Vv;case 35667:case 35671:return Gv;case 35668:case 35672:return Wv;case 35669:case 35673:return Xv;case 5125:return qv;case 36294:return Yv;case 36295:return $v;case 36296:return Zv;case 35678:case 36198:case 36298:case 36306:case 35682:return Jv;case 35679:case 36299:case 36307:return Kv;case 35680:case 36300:case 36308:case 36293:return Qv;case 36289:case 36303:case 36311:case 36292:return jv}}var qc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Nv(e.type)}},Yc=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=tx(e.type)}},$c=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Gc=/(\w+)(\])?(\[|\.)?/g;function Rf(i,t){i.seq.push(t),i.map[t.id]=t}function ex(i,t,e){let n=i.name,s=n.length;for(Gc.lastIndex=0;;){let r=Gc.exec(n),a=Gc.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){Rf(e,c===void 0?new qc(o,i,t):new Yc(o,i,t));break}else{let d=e.map[o];d===void 0&&(d=new $c(o),Rf(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let a=0;a<n;++a){let o=t.getActiveUniform(e,a),l=t.getUniformLocation(e,o.name);ex(o,l,this)}let s=[],r=[];for(let a of this.seq)a.type===t.SAMPLER_2D_SHADOW||a.type===t.SAMPLER_CUBE_SHADOW||a.type===t.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Cf(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var nx=37297,ix=0;function sx(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var If=new kt;function rx(i){ee._getMatrix(If,ee.workingColorSpace,i);let t=`mat3( ${If.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case lr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return zt("WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Pf(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),r=(i.getShaderInfoLog(t)||"").trim();if(n&&r==="")return"";let a=/ERROR: 0:(\d+)/.exec(r);if(a){let o=parseInt(a[1]);return e.toUpperCase()+`

`+r+`

`+sx(i.getShaderSource(t),o)}else return r}function ax(i,t){let e=rx(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( ${e[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}var ox={[vc]:"Linear",[xc]:"Reinhard",[_c]:"Cineon",[yc]:"ACESFilmic",[Sc]:"AgX",[bc]:"Neutral",[Mc]:"Custom"};function lx(i,t){let e=ox[t];return e===void 0?(zt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+i+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var jo=new G;function cx(){ee.getLuminanceCoefficients(jo);let i=jo.x.toFixed(4),t=jo.y.toFixed(4),e=jo.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function hx(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Br).join(`
`)}function ux(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function fx(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Br(i){return i!==""}function Lf(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Df(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var dx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Zc(i){return i.replace(dx,px)}function px(i,t){let e=Zt[t];if(e===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return Zc(e)}var mx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Nf(i){return i.replace(mx,gx)}function gx(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Uf(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}var vx={[Er]:"SHADOWMAP_TYPE_PCF",[Ps]:"SHADOWMAP_TYPE_VSM"};function xx(i){return vx[i.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}var _x={[Di]:"ENVMAP_MODE_REFRACTION"};function yx(i){return i.envMap===!1?"ENVMAP_MODE_REFLECTION":_x[i.envMapMode]||"ENVMAP_MODE_REFLECTION"}var Mx={[gc]:"ENVMAP_BLENDING_MULTIPLY",[Ku]:"ENVMAP_BLENDING_MIX",[Qu]:"ENVMAP_BLENDING_ADD"};function Sx(i){return i.envMap===!1?"ENVMAP_BLENDING_NONE":Mx[i.combine]||"ENVMAP_BLENDING_NONE"}function bx(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=xx(e),c=e.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",f=yx(e),d=Sx(e),h=hx(e),u=ux(r),p=s.createProgram(),x,g,m=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Br).join(`
`),x.length>0&&(x+=`
`),g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u].filter(Br).join(`
`),g.length>0&&(g+=`
`)):(x=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+f:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+e.diffuseRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexNormals?"#define HAS_NORMAL":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Br).join(`
`),g=[Uf(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,u,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+f:"",e.envMap?"#define "+d:"",e.envMapPMREM?"#define ENVMAP_MAX_LOD "+e.envMapMaxLod+".0":"",e.envMapPMREM?"#define ENVMAP_SIZE "+e.envMapSize+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",e.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.retroreflection?"#define USE_RETROREFLECTION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas||e.batchingColor?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Zt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?lx("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Zt.colorspace_pars_fragment,ax("linearToOutputTexel",e.outputColorSpace),cx(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Br).join(`
`)),a=Zc(a),a=Lf(a,e),a=Df(a,e),o=Zc(o),o=Lf(o,e),o=Df(o,e),a=Nf(a),o=Nf(o),e.isRawShaderMaterial!==!0&&(m=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,g=["#define varying in",e.glslVersion===pn?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===pn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);let _=m+x+a,b=m+g+o,T=Cf(s,s.VERTEX_SHADER,_),E=Cf(s,s.FRAGMENT_SHADER,b);s.attachShader(p,T),s.attachShader(p,E),e.index0AttributeName!==void 0?s.bindAttribLocation(p,0,e.index0AttributeName):e.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function w(R){if(i.debug.checkShaderErrors){let D=s.getProgramInfoLog(p)||"",U=s.getShaderInfoLog(T)||"",L=s.getShaderInfoLog(E)||"",F=D.trim(),O=U.trim(),W=L.trim(),B=!0,Z=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(B=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,p,T,E);else{let H=Pf(s,T,"vertex"),K=Pf(s,E,"fragment");Ot("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+H+`
`+K)}else F!==""?zt("WebGLProgram: Program Info Log:",F):(O===""||W==="")&&(Z=!1);Z&&(R.diagnostics={runnable:B,programLog:F,vertexShader:{log:O,prefix:x},fragmentShader:{log:W,prefix:g}})}s.deleteShader(T),s.deleteShader(E),v=new Ns(s,p),M=fx(s,p)}let v;this.getUniforms=function(){return v===void 0&&w(this),v};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(p,nx)),I},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ix++,this.cacheKey=t,this.usedTimes=1,this.program=p,this.vertexShader=T,this.fragmentShader=E,this}var wx=0,Jc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,e,n){let s=this._getShaderCacheForMaterial(t);return s.has(e)===!1&&(s.add(e),e.usedTimes++),s.has(n)===!1&&(s.add(n),n.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Kc(t),e.set(t,n)),n}},Kc=class{constructor(t){this.id=wx++,this.code=t,this.usedTimes=0}};function Tx(i){return i===Ni||i===Ur||i===Fr}function Ex(i,t,e,n,s,r){let a=new ur,o=new Jc,l=new Set,c=[],f=new Map,d=n.logarithmicDepthBuffer,h={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function u(v){return l.add(v),v===0?"uv":`uv${v}`}function p(v,M,I,R,D,U){let L=R.fog,F=D.geometry,O=v.isMeshStandardMaterial||v.isMeshLambertMaterial||v.isMeshPhongMaterial?R.environment:null,W=v.isMeshStandardMaterial||v.isMeshLambertMaterial&&!v.envMap||v.isMeshPhongMaterial&&!v.envMap,B=t.get(v.envMap||O,W),Z=h[v.type],H=n.precision;v.precision!==null&&(H=n.getMaxPrecision(v.precision),H!==v.precision&&zt("WebGLProgram.getParameters:",v.precision,"not supported, using",H,"instead."));let K=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,st=K!==void 0?K.length:0,gt=0;F.morphAttributes.position!==void 0&&(gt=1),F.morphAttributes.normal!==void 0&&(gt=2),F.morphAttributes.color!==void 0&&(gt=3);let It,$,k,pt;if(Z){let vt=Jn[Z];It=vt.vertexShader,$=vt.fragmentShader}else{It=v.vertexShader,$=v.fragmentShader;let vt=o.getVertexShaderStage(v),$t=o.getFragmentShaderStage(v);o.update(v,vt,$t),k=vt.id,pt=$t.id}let St=i.getRenderTarget(),lt=i.state.buffers.depth.getReversed(),Ut=D.isInstancedMesh===!0,ce=D.isBatchedMesh===!0,At=!!v.map,Kt=!!v.matcap,Gt=!!B,Wt=Gt&&B.isPMREMTexture===!0,fe=!!v.aoMap,ye=!!v.lightMap,He=!!v.bumpMap&&v.wireframe===!1,he=!!v.normalMap,rn=!!v.displacementMap,Ce=!!v.emissiveMap,Ye=!!v.metalnessMap,bt=!!v.roughnessMap,ht=v.anisotropy>0,P=v.clearcoat>0,me=v.diffuseRoughness>0,Yt=v.dispersion>0,Jt=v.retroreflectivity>0,rt=v.iridescence>0,de=v.sheen>0,Lt=v.transmission>0,Ft=ht&&!!v.anisotropyMap,A=P&&!!v.clearcoatMap,y=P&&!!v.clearcoatNormalMap,z=P&&!!v.clearcoatRoughnessMap,tt=me&&!!v.diffuseRoughnessMap,j=rt&&!!v.iridescenceMap,at=rt&&!!v.iridescenceThicknessMap,ct=de&&!!v.sheenColorMap,J=de&&!!v.sheenRoughnessMap,Q=!!v.specularMap,ot=!!v.specularColorMap,Mt=!!v.specularIntensityMap,C=Lt&&!!v.transmissionMap,q=Lt&&!!v.thicknessMap,et=!!v.gradientMap,it=!!v.alphaMap,ut=v.alphaTest>0,mt=!!v.alphaHash,Nt=!!v.extensions,nt=Yn;v.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(nt=i.toneMapping);let Xt=Wt?B.isCompressedCubeTexture?B.image[0].mipmaps:B.mipmaps:null,Ct={shaderID:Z,shaderType:v.type,shaderName:v.name,vertexShader:It,fragmentShader:$,defines:v.defines,customVertexShaderID:k,customFragmentShaderID:pt,isRawShaderMaterial:v.isRawShaderMaterial===!0,glslVersion:v.glslVersion,precision:H,batching:ce,batchingColor:ce&&D._colorsTexture!==null,instancing:Ut,instancingColor:Ut&&D.instanceColor!==null,instancingMorph:Ut&&D.morphTexture!==null,outputColorSpace:St===null?i.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:ee.workingColorSpace,alphaToCoverage:!!v.alphaToCoverage,map:At,matcap:Kt,envMap:Gt,envMapMode:Gt&&B.mapping,envMapPMREM:Wt,envMapMaxLod:Wt?Xt.length-1:null,envMapSize:Wt?Xt[0].width:null,aoMap:fe,lightMap:ye,bumpMap:He,normalMap:he,displacementMap:rn,emissiveMap:Ce,normalMapObjectSpace:he&&v.normalMapType===ef,normalMapTangentSpace:he&&v.normalMapType===Dc,packedNormalMap:he&&v.normalMapType===Dc&&Tx(v.normalMap.format),metalnessMap:Ye,roughnessMap:bt,anisotropy:ht,anisotropyMap:Ft,clearcoat:P,clearcoatMap:A,clearcoatNormalMap:y,clearcoatRoughnessMap:z,diffuseRoughness:me,diffuseRoughnessMap:tt,dispersion:Yt,retroreflection:Jt,iridescence:rt,iridescenceMap:j,iridescenceThicknessMap:at,sheen:de,sheenColorMap:ct,sheenRoughnessMap:J,specularMap:Q,specularColorMap:ot,specularIntensityMap:Mt,transmission:Lt,transmissionMap:C,thicknessMap:q,gradientMap:et,opaque:v.transparent===!1&&v.blending===Ls&&v.alphaToCoverage===!1,alphaMap:it,alphaTest:ut,alphaHash:mt,combine:v.combine,mapUv:At&&u(v.map.channel),aoMapUv:fe&&u(v.aoMap.channel),lightMapUv:ye&&u(v.lightMap.channel),bumpMapUv:He&&u(v.bumpMap.channel),normalMapUv:he&&u(v.normalMap.channel),displacementMapUv:rn&&u(v.displacementMap.channel),emissiveMapUv:Ce&&u(v.emissiveMap.channel),metalnessMapUv:Ye&&u(v.metalnessMap.channel),roughnessMapUv:bt&&u(v.roughnessMap.channel),anisotropyMapUv:Ft&&u(v.anisotropyMap.channel),clearcoatMapUv:A&&u(v.clearcoatMap.channel),clearcoatNormalMapUv:y&&u(v.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&u(v.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:tt&&u(v.diffuseRoughnessMap.channel),iridescenceMapUv:j&&u(v.iridescenceMap.channel),iridescenceThicknessMapUv:at&&u(v.iridescenceThicknessMap.channel),sheenColorMapUv:ct&&u(v.sheenColorMap.channel),sheenRoughnessMapUv:J&&u(v.sheenRoughnessMap.channel),specularMapUv:Q&&u(v.specularMap.channel),specularColorMapUv:ot&&u(v.specularColorMap.channel),specularIntensityMapUv:Mt&&u(v.specularIntensityMap.channel),transmissionMapUv:C&&u(v.transmissionMap.channel),thicknessMapUv:q&&u(v.thicknessMap.channel),alphaMapUv:it&&u(v.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(he||ht),vertexNormals:!!F.attributes.normal,vertexColors:v.vertexColors,vertexAlphas:v.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!F.attributes.uv&&(At||it),fog:!!L,useFog:v.fog===!0,fogExp2:!!L&&L.isFogExp2,flatShading:v.wireframe===!1&&(v.flatShading===!0||F.attributes.normal===void 0&&he===!1&&(v.isMeshLambertMaterial||v.isMeshPhongMaterial||v.isMeshStandardMaterial||v.isMeshPhysicalMaterial)),sizeAttenuation:v.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:lt,skinning:D.isSkinnedMesh===!0,hasPositionAttribute:F.attributes.position!==void 0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:st,morphTextureStride:gt,numSunLights:M.sun.length,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numSunLightShadows:M.sunShadowMap.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbeGrids:U.filter(vt=>vt.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:v.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:nt,decodeVideoTexture:At&&v.map.isVideoTexture===!0&&ee.getTransfer(v.map.colorSpace)===le,decodeVideoTextureEmissive:Ce&&v.emissiveMap.isVideoTexture===!0&&ee.getTransfer(v.emissiveMap.colorSpace)===le,premultipliedAlpha:v.premultipliedAlpha,doubleSided:v.side===on,flipSided:v.side===ze,useDepthPacking:v.depthPacking>=0,depthPacking:v.depthPacking||0,index0AttributeName:v.index0AttributeName,extensionClipCullDistance:Nt&&v.extensions.clipCullDistance===!0&&e.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Nt&&v.extensions.multiDraw===!0||ce)&&e.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:e.has("KHR_parallel_shader_compile"),customProgramCacheKey:v.customProgramCacheKey()};return Ct.vertexUv1s=l.has(1),Ct.vertexUv2s=l.has(2),Ct.vertexUv3s=l.has(3),l.clear(),Ct}function x(v){let M=[];if(v.shaderID?M.push(v.shaderID):(M.push(v.customVertexShaderID),M.push(v.customFragmentShaderID)),v.defines!==void 0)for(let I in v.defines)M.push(I),M.push(v.defines[I]);return v.isRawShaderMaterial===!1&&(g(M,v),m(M,v)),M.push(v.customProgramCacheKey),M.join()}function g(v,M){v.push(M.precision),v.push(M.outputColorSpace),v.push(M.envMapMode),v.push(M.envMapPMREM),v.push(M.envMapMaxLod),v.push(M.envMapSize),v.push(M.mapUv),v.push(M.alphaMapUv),v.push(M.lightMapUv),v.push(M.aoMapUv),v.push(M.bumpMapUv),v.push(M.normalMapUv),v.push(M.displacementMapUv),v.push(M.emissiveMapUv),v.push(M.metalnessMapUv),v.push(M.roughnessMapUv),v.push(M.anisotropyMapUv),v.push(M.clearcoatMapUv),v.push(M.clearcoatNormalMapUv),v.push(M.clearcoatRoughnessMapUv),v.push(M.diffuseRoughnessMapUv),v.push(M.iridescenceMapUv),v.push(M.iridescenceThicknessMapUv),v.push(M.sheenColorMapUv),v.push(M.sheenRoughnessMapUv),v.push(M.specularMapUv),v.push(M.specularColorMapUv),v.push(M.specularIntensityMapUv),v.push(M.transmissionMapUv),v.push(M.thicknessMapUv),v.push(M.combine),v.push(M.fogExp2),v.push(M.sizeAttenuation),v.push(M.morphTargetsCount),v.push(M.numSunLights),v.push(M.numDirLights),v.push(M.numPointLights),v.push(M.numSpotLights),v.push(M.numSpotLightMaps),v.push(M.numHemiLights),v.push(M.numRectAreaLights),v.push(M.numSunLightShadows),v.push(M.numDirLightShadows),v.push(M.numPointLightShadows),v.push(M.numSpotLightShadows),v.push(M.numSpotLightShadowsWithMaps),v.push(M.numLightProbeGrids),v.push(M.shadowMapType),v.push(M.toneMapping),v.push(M.numClippingPlanes),v.push(M.numClipIntersection),v.push(M.depthPacking)}function m(v,M){a.disableAll(),M.instancing&&a.enable(0),M.instancingColor&&a.enable(1),M.instancingMorph&&a.enable(2),M.matcap&&a.enable(3),M.envMap&&a.enable(4),M.normalMapObjectSpace&&a.enable(5),M.normalMapTangentSpace&&a.enable(6),M.clearcoat&&a.enable(7),M.iridescence&&a.enable(8),M.alphaTest&&a.enable(9),M.vertexColors&&a.enable(10),M.vertexAlphas&&a.enable(11),M.vertexUv1s&&a.enable(12),M.vertexUv2s&&a.enable(13),M.vertexUv3s&&a.enable(14),M.vertexTangents&&a.enable(15),M.anisotropy&&a.enable(16),M.alphaHash&&a.enable(17),M.batching&&a.enable(18),M.dispersion&&a.enable(19),M.retroreflection&&a.enable(24),M.diffuseRoughness&&a.enable(25),M.batchingColor&&a.enable(20),M.gradientMap&&a.enable(21),M.packedNormalMap&&a.enable(22),M.vertexNormals&&a.enable(23),v.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),M.numLightProbeGrids>0&&a.enable(22),M.hasPositionAttribute&&a.enable(23),v.push(a.mask)}function _(v){let M=h[v.type],I;if(M){let R=Jn[M];I=gf.clone(R.uniforms)}else I=v.uniforms;return I}function b(v,M){let I=f.get(M);return I!==void 0?++I.usedTimes:(I=new bx(i,M,v,s),c.push(I),f.set(M,I)),I}function T(v){if(--v.usedTimes===0){let M=c.indexOf(v);c[M]=c[c.length-1],c.pop(),f.delete(v.cacheKey),v.destroy()}}function E(v){o.remove(v)}function w(){o.dispose()}return{getParameters:p,getProgramCacheKey:x,getUniforms:_,acquireProgram:b,releaseProgram:T,releaseShaderCache:E,programs:c,dispose:w}}function Ax(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Rx(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.materialVariant!==t.materialVariant?i.materialVariant-t.materialVariant:i.z!==t.z?i.z-t.z:i.id-t.id}function Ff(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Of(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(h){let u=0;return h.isInstancedMesh&&(u+=2),h.isSkinnedMesh&&(u+=1),u}function o(h,u,p,x,g,m){let _=i[t];return _===void 0?(_={id:h.id,object:h,geometry:u,material:p,materialVariant:a(h),groupOrder:x,renderOrder:h.renderOrder,z:g,group:m},i[t]=_):(_.id=h.id,_.object=h,_.geometry=u,_.material=p,_.materialVariant=a(h),_.groupOrder=x,_.renderOrder=h.renderOrder,_.z=g,_.group=m),t++,_}function l(h,u,p,x,g,m,_){_.reversedDepth===!0&&(g=-g);let b=o(h,u,p,x,g,m);p.transmission>0?n.push(b):p.transparent===!0?s.push(b):e.push(b)}function c(h,u,p,x,g,m){let _=o(h,u,p,x,g,m);p.transmission>0?n.unshift(_):p.transparent===!0?s.unshift(_):e.unshift(_)}function f(h,u){e.length>1&&e.sort(h||Rx),n.length>1&&n.sort(u||Ff),s.length>1&&s.sort(u||Ff)}function d(){for(let h=t,u=i.length;h<u;h++){let p=i[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:l,unshift:c,finish:d,sort:f}}function Cx(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Of,i.set(n,[a])):s>=r.length?(a=new Of,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ix(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={direction:new G,color:new Pt};break;case"SpotLight":e={position:new G,direction:new G,color:new Pt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new Pt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new Pt,groundColor:new Pt};break;case"RectAreaLight":e={color:new Pt,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function Px(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"SunLight":case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Lx=0;function Dx(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Nx(i){let t=new Ix,e=Px(),n={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},s=new G,r=new ie,a=new ie;function o(c){let f=0,d=0,h=0,u=0,p=0,x=0,g=0,m=0,_=0,b=0,T=0,E=0,w=0,v=0,M=0,I=0;c.sort(Dx);for(let D=0,U=c.length;D<U;D++){let L=c[D],F=L.color,O=L.intensity,W=L.distance,B=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Ni?B=L.shadow.map.texture:B=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)f+=F.r*O,d+=F.g*O,h+=F.b*O;else if(L.isSunLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize.copy(H.mapSize).multiply(H.getFrameExtents()),n.sunShadow[p]=K,n.sunShadowMap[p]=B;let st=H.getViewportCount();for(let gt=0;gt<st;gt++)n.sunShadowMatrix[x+gt]=H.getMatrix(gt),n.sunShadowCascade[x+gt]=H._cascadeData[gt];x+=st,p++}n.sun[u]=Z,u++}else if(L.isDirectionalLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){let H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.directionalShadow[g]=K,n.directionalShadowMap[g]=B,n.directionalShadowMatrix[g]=L.shadow.matrix,E++}n.directional[g]=Z,g++}else if(L.isSpotLight){let Z=t.get(L);Z.position.setFromMatrixPosition(L.matrixWorld),Z.color.copy(F).multiplyScalar(O),Z.distance=W,Z.coneCos=Math.cos(L.angle),Z.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),Z.decay=L.decay,n.spot[_]=Z;let H=L.shadow;if(L.map&&(n.spotLightMap[M]=L.map,M++,H.updateMatrices(L),L.castShadow&&I++),n.spotLightMatrix[_]=H.matrix,L.castShadow){let K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,n.spotShadow[_]=K,n.spotShadowMap[_]=B,v++}_++}else if(L.isRectAreaLight){let Z=t.get(L);Z.color.copy(F).multiplyScalar(O),Z.halfWidth.set(L.width*.5,0,0),Z.halfHeight.set(0,L.height*.5,0),n.rectArea[b]=Z,b++}else if(L.isPointLight){let Z=t.get(L);if(Z.color.copy(L.color).multiplyScalar(L.intensity),Z.distance=L.distance,Z.decay=L.decay,L.castShadow){let H=L.shadow,K=e.get(L);K.shadowIntensity=H.intensity,K.shadowBias=H.bias,K.shadowNormalBias=H.normalBias,K.shadowRadius=H.radius,K.shadowMapSize=H.mapSize,K.shadowCameraNear=H.camera.near,K.shadowCameraFar=H.camera.far,n.pointShadow[m]=K,n.pointShadowMap[m]=B,n.pointShadowMatrix[m]=L.shadow.matrix,w++}n.point[m]=Z,m++}else if(L.isHemisphereLight){let Z=t.get(L);Z.skyColor.copy(L.color).multiplyScalar(O),Z.groundColor.copy(L.groundColor).multiplyScalar(O),n.hemi[T]=Z,T++}}b>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=xt.LTC_FLOAT_1,n.rectAreaLTC2=xt.LTC_FLOAT_2):(n.rectAreaLTC1=xt.LTC_HALF_1,n.rectAreaLTC2=xt.LTC_HALF_2)),n.ambient[0]=f,n.ambient[1]=d,n.ambient[2]=h;let R=n.hash;(R.sunLength!==u||R.directionalLength!==g||R.pointLength!==m||R.spotLength!==_||R.rectAreaLength!==b||R.hemiLength!==T||R.numSunShadows!==p||R.numDirectionalShadows!==E||R.numPointShadows!==w||R.numSpotShadows!==v||R.numSpotMaps!==M)&&(n.sun.length=u,n.directional.length=g,n.spot.length=_,n.rectArea.length=b,n.point.length=m,n.hemi.length=T,n.sunShadow.length=p,n.sunShadowMap.length=p,n.sunShadowMatrix.length=x,n.sunShadowCascade.length=x,n.directionalShadow.length=E,n.directionalShadowMap.length=E,n.directionalShadowMatrix.length=E,n.pointShadow.length=w,n.pointShadowMap.length=w,n.pointShadowMatrix.length=w,n.spotShadow.length=v,n.spotShadowMap.length=v,n.spotLightMatrix.length=v+M-I,n.spotLightMap.length=M,n.numSpotLightShadowsWithMaps=I,R.sunLength=u,R.directionalLength=g,R.pointLength=m,R.spotLength=_,R.rectAreaLength=b,R.hemiLength=T,R.numSunShadows=p,R.numDirectionalShadows=E,R.numPointShadows=w,R.numSpotShadows=v,R.numSpotMaps=M,n.version=Lx++)}function l(c,f){let d=0,h=0,u=0,p=0,x=0,g=0,m=f.matrixWorldInverse;for(let _=0,b=c.length;_<b;_++){let T=c[_];if(T.isSunLight){let E=n.sun[d];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),d++}else if(T.isDirectionalLight){let E=n.directional[h];E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),h++}else if(T.isSpotLight){let E=n.spot[p];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),E.direction.setFromMatrixPosition(T.matrixWorld),s.setFromMatrixPosition(T.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(m),p++}else if(T.isRectAreaLight){let E=n.rectArea[x];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),a.identity(),r.copy(T.matrixWorld),r.premultiply(m),a.extractRotation(r),E.halfWidth.set(T.width*.5,0,0),E.halfHeight.set(0,T.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(T.isPointLight){let E=n.point[u];E.position.setFromMatrixPosition(T.matrixWorld),E.position.applyMatrix4(m),u++}else if(T.isHemisphereLight){let E=n.hemi[g];E.direction.setFromMatrixPosition(T.matrixWorld),E.direction.transformDirection(m),g++}}}return{setup:o,setupView:l,state:n}}function Bf(i){let t=new Nx(i),e=[],n=[],s=[];function r(d){f.camera=d,e.length=0,n.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):e.push(d)}function o(d){n.push(d)}function l(){t.setup(e),s.sort((d,h)=>d.priority-h.priority||d.id-h.id)}function c(d){t.setupView(e,d)}let f={lightsArray:e,shadowsArray:n,lightProbeGridArray:s,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:f,setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function Ux(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Bf(i),t.set(s,[o])):r>=a.length?(o=new Bf(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ox=`uniform sampler2D shadow_pass;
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
}`,Bx=[new G(1,0,0),new G(-1,0,0),new G(0,1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1)],zx=[new G(0,-1,0),new G(0,-1,0),new G(0,0,1),new G(0,0,-1),new G(0,-1,0),new G(0,-1,0)],zf=new ie,Or=new G,Wc=new G;function kx(i,t,e){let n=new Zi,s=new qt,r=new qt,a=new ue,o=new Qa,l=new ja,c={},f=e.maxTextureSize,d={[qn]:ze,[ze]:qn,[on]:on},h=new Xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Fx,fragmentShader:Ox}),u=h.clone();u.defines.HORIZONTAL_PASS=1;let p=new Ke;p.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Se(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Er;let m=this.type;this.render=function(w,v,M){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;this.type===Nu&&(zt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Er);let I=i.getRenderTarget(),R=i.getActiveCubeFace(),D=i.getActiveMipmapLevel(),U=i.state;U.setBlending(Ki),U.buffers.depth.getReversed()===!0?U.buffers.color.setClear(0,0,0,0):U.buffers.color.setClear(1,1,1,1),U.buffers.depth.setTest(!0),U.setScissorTest(!1);let L=m!==this.type;L&&v.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(O=>O.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,O=w.length;F<O;F++){let W=w[F],B=W.shadow;if(B===void 0){zt("WebGLShadowMap:",W,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;s.copy(B.mapSize);let Z=B.getFrameExtents();s.multiply(Z),r.copy(B.mapSize),(s.x>f||s.y>f)&&(s.x>f&&(r.x=Math.floor(f/Z.x),s.x=r.x*Z.x,B.mapSize.x=r.x),s.y>f&&(r.y=Math.floor(f/Z.y),s.y=r.y*Z.y,B.mapSize.y=r.y));let H=i.state.buffers.depth.getReversed();if(B.camera._reversedDepth=H,B.map===null||L===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Ps){if(W.isPointLight){zt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new Be(s.x,s.y,{format:Ni,type:ln,minFilter:Re,magFilter:Re,generateMipmaps:!1}),B.map.texture.name=W.name+".shadowMap",B.map.depthTexture=new ui(s.x,s.y,yn),B.map.depthTexture.name=W.name+".shadowMapDepth",B.map.depthTexture.format=kn,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_e,B.map.depthTexture.magFilter=_e}else W.isPointLight?(B.map=new zr(s.x),B.map.depthTexture=new _r(s.x,Dn)):(B.map=new Be(s.x,s.y),B.map.depthTexture=new ui(s.x,s.y,Dn)),B.map.depthTexture.name=W.name+".shadowMap",B.map.depthTexture.format=kn,this.type===Er?(B.map.depthTexture.compareFunction=H?Uc:Nc,B.map.depthTexture.minFilter=Re,B.map.depthTexture.magFilter=Re):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=_e,B.map.depthTexture.magFilter=_e);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==s.x||B.map.height!==s.y)&&B.map.setSize(s.x,s.y);let K=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();W.isPointLight!==!0&&B.updateMatrices(W,M);let st=(B.camera.layers.mask&4294967294)!==0?B.camera.layers:M.layers;for(let gt=0;gt<K;gt++){let It=B.getCamera(gt);if(W.isPointLight){let $=B.camera,k=B.matrix,pt=W.distance||$.far;pt!==$.far&&($.far=pt,$.updateProjectionMatrix()),Or.setFromMatrixPosition(W.matrixWorld),$.position.copy(Or),Wc.copy($.position),Wc.add(Bx[gt]),$.up.copy(zx[gt]),$.lookAt(Wc),$.updateMatrixWorld(),k.makeTranslation(-Or.x,-Or.y,-Or.z),zf.multiplyMatrices($.projectionMatrix,$.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zf,$.coordinateSystem,$.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)i.setRenderTarget(B.map,gt),i.clear();else{gt===0&&(i.setRenderTarget(B.map),i.clear());let $=B.getViewport(gt);a.set(r.x*$.x,r.y*$.y,r.x*$.z,r.y*$.w),U.viewport(a)}n=B.getFrustum(gt),T(v,M,It,W,st,this.type)}B.isPointLightShadow!==!0&&this.type===Ps&&_(B,M),B.needsUpdate=!1}m=this.type,g.needsUpdate=!1,i.setRenderTarget(I,R,D)};function _(w,v){let M=t.update(x);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,u.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,u.needsUpdate=!0),w.mapPass===null?w.mapPass=new Be(s.x,s.y,{format:Ni,type:ln}):(w.mapPass.width!==w.map.width||w.mapPass.height!==w.map.height)&&w.mapPass.setSize(w.map.width,w.map.height),h.uniforms.shadow_pass.value=w.map.depthTexture,h.uniforms.resolution.value.set(w.map.width,w.map.height),h.uniforms.radius.value=w.radius,i.setRenderTarget(w.mapPass),i.clear(),i.renderBufferDirect(v,null,M,h,x,null),u.uniforms.shadow_pass.value=w.mapPass.texture,u.uniforms.resolution.value.set(w.map.width,w.map.height),u.uniforms.radius.value=w.radius,i.setRenderTarget(w.map),i.clear(),i.renderBufferDirect(v,null,M,u,x,null)}function b(w,v,M,I){let R=null,D=M.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)R=D;else if(R=M.isPointLight===!0?l:o,i.localClippingEnabled&&v.clipShadows===!0&&Array.isArray(v.clippingPlanes)&&v.clippingPlanes.length!==0||v.displacementMap&&v.displacementScale!==0||v.alphaMap&&v.alphaTest>0||v.map&&v.alphaTest>0||v.alphaToCoverage===!0){let U=R.uuid,L=v.uuid,F=c[U];F===void 0&&(F={},c[U]=F);let O=F[L];O===void 0&&(O=R.clone(),F[L]=O,v.addEventListener("dispose",E)),R=O}if(R.visible=v.visible,R.wireframe=v.wireframe,I===Ps?R.side=v.shadowSide!==null?v.shadowSide:v.side:R.side=v.shadowSide!==null?v.shadowSide:d[v.side],R.alphaMap=v.alphaMap,R.alphaTest=v.alphaToCoverage===!0?.5:v.alphaTest,R.map=v.map,R.clipShadows=v.clipShadows,R.clippingPlanes=v.clippingPlanes,R.clipIntersection=v.clipIntersection,R.displacementMap=v.displacementMap,R.displacementScale=v.displacementScale,R.displacementBias=v.displacementBias,R.wireframeLinewidth=v.wireframeLinewidth,R.linewidth=v.linewidth,M.isPointLight===!0&&R.isMeshDistanceMaterial===!0){let U=i.properties.get(R);U.light=M}return R}function T(w,v,M,I,R,D){if(w.visible===!1)return;if(w.layers.test(R)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&D===Ps)&&(!w.frustumCulled||w.intersectsFrustum(n))){w.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,w.matrixWorld);let F=t.update(w),O=w.material;if(Array.isArray(O)){let W=F.groups;for(let B=0,Z=W.length;B<Z;B++){let H=W[B],K=O[H.materialIndex];if(K&&K.visible){let st=b(w,K,I,D);w.onBeforeShadow(i,w,v,M,F,st,H),i.renderBufferDirect(M,null,F,st,w,H),w.onAfterShadow(i,w,v,M,F,st,H)}}}else if(O.visible){let W=b(w,O,I,D);w.onBeforeShadow(i,w,v,M,F,W,null),i.renderBufferDirect(M,null,F,W,w,null),w.onAfterShadow(i,w,v,M,F,W,null)}}let L=w.children;for(let F=0,O=L.length;F<O;F++)T(L[F],v,M,I,R,D)}function E(w){w.target.removeEventListener("dispose",E);for(let M in c){let I=c[M],R=w.target.uuid;R in I&&(I[R].dispose(),delete I[R])}}}function Hx(i,t){function e(){let C=!1,q=new ue,et=null,it=new ue(0,0,0,0);return{setMask:function(ut){et!==ut&&!C&&(i.colorMask(ut,ut,ut,ut),et=ut)},setLocked:function(ut){C=ut},setClear:function(ut,mt,Nt,nt,Xt){Xt===!0&&(ut*=nt,mt*=nt,Nt*=nt),q.set(ut,mt,Nt,nt),it.equals(q)===!1&&(i.clearColor(ut,mt,Nt,nt),it.copy(q))},reset:function(){C=!1,et=null,it.set(-1,0,0,0)}}}function n(){let C=!1,q=!1,et=null,it=null,ut=null;return{setReversed:function(mt){if(q!==mt){let Nt=t.get("EXT_clip_control");mt?Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.ZERO_TO_ONE_EXT):Nt.clipControlEXT(Nt.LOWER_LEFT_EXT,Nt.NEGATIVE_ONE_TO_ONE_EXT),q=mt;let nt=ut;ut=null,this.setClear(nt)}},getReversed:function(){return q},setTest:function(mt){mt?lt(i.DEPTH_TEST):Ut(i.DEPTH_TEST)},setMask:function(mt){et!==mt&&!C&&(i.depthMask(mt),et=mt)},setFunc:function(mt){if(q&&(mt=ff[mt]),it!==mt){switch(mt){case Na:i.depthFunc(i.NEVER);break;case Ua:i.depthFunc(i.ALWAYS);break;case Fa:i.depthFunc(i.LESS);break;case Ss:i.depthFunc(i.LEQUAL);break;case Oa:i.depthFunc(i.EQUAL);break;case Ba:i.depthFunc(i.GEQUAL);break;case za:i.depthFunc(i.GREATER);break;case ka:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=mt}},setLocked:function(mt){C=mt},setClear:function(mt){ut!==mt&&(ut=mt,q&&(mt=1-mt),i.clearDepth(mt))},reset:function(){C=!1,et=null,it=null,ut=null,q=!1}}}function s(){let C=!1,q=null,et=null,it=null,ut=null,mt=null,Nt=null,nt=null,Xt=null;return{setTest:function(Ct){C||(Ct?lt(i.STENCIL_TEST):Ut(i.STENCIL_TEST))},setMask:function(Ct){q!==Ct&&!C&&(i.stencilMask(Ct),q=Ct)},setFunc:function(Ct,vt,$t){(et!==Ct||it!==vt||ut!==$t)&&(i.stencilFunc(Ct,vt,$t),et=Ct,it=vt,ut=$t)},setOp:function(Ct,vt,$t){(mt!==Ct||Nt!==vt||nt!==$t)&&(i.stencilOp(Ct,vt,$t),mt=Ct,Nt=vt,nt=$t)},setLocked:function(Ct){C=Ct},setClear:function(Ct){Xt!==Ct&&(i.clearStencil(Ct),Xt=Ct)},reset:function(){C=!1,q=null,et=null,it=null,ut=null,mt=null,Nt=null,nt=null,Xt=null}}}let r=new e,a=new n,o=new s,l={},c=new WeakMap,f={},d={},h={},u=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,T=null,E=null,w=null,v=null,M=new Pt(0,0,0),I=0,R=!1,D=null,U=null,L=null,F=null,O=null,W=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,Z=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),B=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),B=Z>=2);let K=null,st={},gt=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),$=new ue().fromArray(gt),k=new ue().fromArray(It);function pt(C,q,et,it){let ut=new Uint8Array(4),mt=i.createTexture();i.bindTexture(C,mt),i.texParameteri(C,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(C,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Nt=0;Nt<et;Nt++)C===i.TEXTURE_3D||C===i.TEXTURE_2D_ARRAY?i.texImage3D(q,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,ut):i.texImage2D(q+Nt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ut);return mt}let St={};St[i.TEXTURE_2D]=pt(i.TEXTURE_2D,i.TEXTURE_2D,1),St[i.TEXTURE_CUBE_MAP]=pt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),St[i.TEXTURE_2D_ARRAY]=pt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),St[i.TEXTURE_3D]=pt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),lt(i.DEPTH_TEST),a.setFunc(Ss),he(!1),rn(uc),lt(i.CULL_FACE),ye(Ki);function lt(C){f[C]!==!0&&(i.enable(C),f[C]=!0)}function Ut(C){f[C]!==!1&&(i.disable(C),f[C]=!1)}function ce(C,q){return C===i.FRAMEBUFFER?h[i.DRAW_FRAMEBUFFER]===q&&h[i.READ_FRAMEBUFFER]===q?!1:(i.bindFramebuffer(i.FRAMEBUFFER,q),h[i.DRAW_FRAMEBUFFER]=q,h[i.READ_FRAMEBUFFER]=q,!0):h[C]===q?!1:(i.bindFramebuffer(C,q),h[C]=q,!0)}function At(C){return C===i.FRAMEBUFFER&&(C=i.DRAW_FRAMEBUFFER),h[C]||null}function Kt(C,q){let et=p,it=!1;if(C){et=u.get(q),et===void 0&&(et=[],u.set(q,et));let ut=C.textures;if(et.length!==ut.length||et[0]!==i.COLOR_ATTACHMENT0){for(let mt=0,Nt=ut.length;mt<Nt;mt++)et[mt]=i.COLOR_ATTACHMENT0+mt;et.length=ut.length,it=!0}}else et[0]!==i.BACK&&(et[0]=i.BACK,it=!0);it&&i.drawBuffers(et)}function Gt(C){return x!==C?(i.useProgram(C),x=C,!0):!1}let Wt={[Qi]:i.FUNC_ADD,[Uu]:i.FUNC_SUBTRACT,[Fu]:i.FUNC_REVERSE_SUBTRACT};Wt[Ou]=i.MIN,Wt[Bu]=i.MAX;let fe={[zu]:i.ZERO,[Ar]:i.ONE,[ku]:i.SRC_COLOR,[mc]:i.SRC_ALPHA,[qu]:i.SRC_ALPHA_SATURATE,[Wu]:i.DST_COLOR,[Vu]:i.DST_ALPHA,[Hu]:i.ONE_MINUS_SRC_COLOR,[Rr]:i.ONE_MINUS_SRC_ALPHA,[Xu]:i.ONE_MINUS_DST_COLOR,[Gu]:i.ONE_MINUS_DST_ALPHA,[Yu]:i.CONSTANT_COLOR,[$u]:i.ONE_MINUS_CONSTANT_COLOR,[Zu]:i.CONSTANT_ALPHA,[Ju]:i.ONE_MINUS_CONSTANT_ALPHA};function ye(C,q,et,it,ut,mt,Nt,nt,Xt,Ct){if(C===Ki){g===!0&&(Ut(i.BLEND),g=!1);return}if(g===!1&&(lt(i.BLEND),g=!0),C!==uo){if(C!==m||Ct!==R){if((_!==Qi||E!==Qi)&&(i.blendEquation(i.FUNC_ADD),_=Qi,E=Qi),Ct)switch(C){case Ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFunc(i.ONE,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case pc:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:Ot("WebGLState: Invalid blending: ",C);break}else switch(C){case Ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case fc:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case dc:Ot("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:Ot("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Ot("WebGLState: Invalid blending: ",C);break}b=null,T=null,w=null,v=null,M.set(0,0,0),I=0,m=C,R=Ct}return}ut=ut||q,mt=mt||et,Nt=Nt||it,(q!==_||ut!==E)&&(i.blendEquationSeparate(Wt[q],Wt[ut]),_=q,E=ut),(et!==b||it!==T||mt!==w||Nt!==v)&&(i.blendFuncSeparate(fe[et],fe[it],fe[mt],fe[Nt]),b=et,T=it,w=mt,v=Nt),(nt.equals(M)===!1||Xt!==I)&&(i.blendColor(nt.r,nt.g,nt.b,Xt),M.copy(nt),I=Xt),m=C,R=!1}function He(C,q){C.side===on?Ut(i.CULL_FACE):lt(i.CULL_FACE);let et=C.side===ze;q&&(et=!et),he(et),C.blending===Ls&&C.transparent===!1?ye(Ki):ye(C.blending,C.blendEquation,C.blendSrc,C.blendDst,C.blendEquationAlpha,C.blendSrcAlpha,C.blendDstAlpha,C.blendColor,C.blendAlpha,C.premultipliedAlpha),a.setFunc(C.depthFunc),a.setTest(C.depthTest),a.setMask(C.depthWrite),r.setMask(C.colorWrite);let it=C.stencilWrite;o.setTest(it),it&&(o.setMask(C.stencilWriteMask),o.setFunc(C.stencilFunc,C.stencilRef,C.stencilFuncMask),o.setOp(C.stencilFail,C.stencilZFail,C.stencilZPass)),Ye(C.polygonOffset,C.polygonOffsetFactor,C.polygonOffsetUnits),C.alphaToCoverage===!0?lt(i.SAMPLE_ALPHA_TO_COVERAGE):Ut(i.SAMPLE_ALPHA_TO_COVERAGE)}function he(C){D!==C&&(C?i.frontFace(i.CW):i.frontFace(i.CCW),D=C)}function rn(C){C!==Lu?(lt(i.CULL_FACE),C!==U&&(C===uc?i.cullFace(i.BACK):C===Du?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Ut(i.CULL_FACE),U=C}function Ce(C){C!==L&&(B&&i.lineWidth(C),L=C)}function Ye(C,q,et){C?(lt(i.POLYGON_OFFSET_FILL),(F!==q||O!==et)&&(F=q,O=et,a.getReversed()&&(q=-q,et=-et),i.polygonOffset(q,et))):Ut(i.POLYGON_OFFSET_FILL)}function bt(C){C?lt(i.SCISSOR_TEST):Ut(i.SCISSOR_TEST)}function ht(C){C===void 0&&(C=i.TEXTURE0+W-1),K!==C&&(i.activeTexture(C),K=C)}function P(C,q,et){et===void 0&&(K===null?et=i.TEXTURE0+W-1:et=K);let it=st[et];it===void 0&&(it={type:void 0,texture:void 0},st[et]=it),(it.type!==C||it.texture!==q)&&(K!==et&&(i.activeTexture(et),K=et),i.bindTexture(C,q||St[C]),it.type=C,it.texture=q)}function me(){let C=st[K];C!==void 0&&C.type!==void 0&&(i.bindTexture(C.type,null),C.type=void 0,C.texture=void 0)}function Yt(){try{i.compressedTexImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Jt(){try{i.compressedTexImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function rt(){try{i.texSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function de(){try{i.texSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Lt(){try{i.compressedTexSubImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function Ft(){try{i.compressedTexSubImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function A(){try{i.texStorage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function y(){try{i.texStorage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function z(){try{i.texImage2D(...arguments)}catch(C){Ot("WebGLState:",C)}}function tt(){try{i.texImage3D(...arguments)}catch(C){Ot("WebGLState:",C)}}function j(C){return d[C]!==void 0?d[C]:i.getParameter(C)}function at(C,q){d[C]!==q&&(i.pixelStorei(C,q),d[C]=q)}function ct(C){$.equals(C)===!1&&(i.scissor(C.x,C.y,C.z,C.w),$.copy(C))}function J(C){k.equals(C)===!1&&(i.viewport(C.x,C.y,C.z,C.w),k.copy(C))}function Q(C,q){let et=c.get(q);et===void 0&&(et=new WeakMap,c.set(q,et));let it=et.get(C);it===void 0&&(it=i.getUniformBlockIndex(q,C.name),i.uniformBlockBinding(q,it,it),et.set(C,it))}function ot(C,q,et){let ut=c.get(q).get(C);l[ut]!==et&&(i.bindBufferBase(i.UNIFORM_BUFFER,ut,et),l[ut]=et)}function Mt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),i.pixelStorei(i.PACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_ALIGNMENT,4),i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,!1),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,i.BROWSER_DEFAULT_WEBGL),i.pixelStorei(i.PACK_ROW_LENGTH,0),i.pixelStorei(i.PACK_SKIP_PIXELS,0),i.pixelStorei(i.PACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_ROW_LENGTH,0),i.pixelStorei(i.UNPACK_IMAGE_HEIGHT,0),i.pixelStorei(i.UNPACK_SKIP_PIXELS,0),i.pixelStorei(i.UNPACK_SKIP_ROWS,0),i.pixelStorei(i.UNPACK_SKIP_IMAGES,0),f={},d={},K=null,st={},h={},l={},u=new WeakMap,p=[],x=null,g=!1,m=null,_=null,b=null,T=null,E=null,w=null,v=null,M=new Pt(0,0,0),I=0,R=!1,D=null,U=null,L=null,F=null,O=null,$.set(0,0,i.canvas.width,i.canvas.height),k.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:lt,disable:Ut,bindFramebuffer:ce,getBoundFramebuffer:At,drawBuffers:Kt,useProgram:Gt,setBlending:ye,setMaterial:He,setFlipSided:he,setCullFace:rn,setLineWidth:Ce,setPolygonOffset:Ye,setScissorTest:bt,activeTexture:ht,bindTexture:P,unbindTexture:me,compressedTexImage2D:Yt,compressedTexImage3D:Jt,texImage2D:z,texImage3D:tt,pixelStorei:at,getParameter:j,updateUBOMapping:Q,uniformBlockBinding:ot,texStorage2D:A,texStorage3D:y,texSubImage2D:rt,texSubImage3D:de,compressedTexSubImage2D:Lt,compressedTexSubImage3D:Ft,scissor:ct,viewport:J,reset:Mt}}function Vx(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new qt,f=new WeakMap,d=new Set,h,u=new WeakMap,p=new Set,x=new FinalizationRegistry(A=>p.delete(A)),g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(A,y){return g?new OffscreenCanvas(A,y):ws("canvas")}function _(A,y,z){let tt=1,j=Ft(A);if((j.width>z||j.height>z)&&(tt=z/Math.max(j.width,j.height)),tt<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let at=Math.floor(tt*j.width),ct=Math.floor(tt*j.height);h===void 0&&(h=m(at,ct));let J=y?m(at,ct):h;return J.width=at,J.height=ct,J.getContext("2d").drawImage(A,0,0,at,ct),zt("WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+at+"x"+ct+")."),J}else return"data"in A&&zt("WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function b(A){return A.type===yn&&(t.has("OES_texture_float_linear")===!1||t.has("EXT_color_buffer_float")===!1)?!1:A.generateMipmaps}function T(A){i.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(A,y,z,tt,j,at=!1){if(A!==null){if(i[A]!==void 0)return i[A];zt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ct;tt&&(ct=t.get("EXT_texture_norm16"),ct||zt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let J=y;if(y===i.RED&&(z===i.FLOAT&&(J=i.R32F),z===i.HALF_FLOAT&&(J=i.R16F),z===i.UNSIGNED_BYTE&&(J=i.R8),z===i.UNSIGNED_SHORT&&ct&&(J=ct.R16_EXT),z===i.SHORT&&ct&&(J=ct.R16_SNORM_EXT)),y===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.R8UI),z===i.UNSIGNED_SHORT&&(J=i.R16UI),z===i.UNSIGNED_INT&&(J=i.R32UI),z===i.BYTE&&(J=i.R8I),z===i.SHORT&&(J=i.R16I),z===i.INT&&(J=i.R32I)),y===i.RG&&(z===i.FLOAT&&(J=i.RG32F),z===i.HALF_FLOAT&&(J=i.RG16F),z===i.UNSIGNED_BYTE&&(J=i.RG8),z===i.UNSIGNED_SHORT&&ct&&(J=ct.RG16_EXT),z===i.SHORT&&ct&&(J=ct.RG16_SNORM_EXT)),y===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RG8UI),z===i.UNSIGNED_SHORT&&(J=i.RG16UI),z===i.UNSIGNED_INT&&(J=i.RG32UI),z===i.BYTE&&(J=i.RG8I),z===i.SHORT&&(J=i.RG16I),z===i.INT&&(J=i.RG32I)),y===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGB8UI),z===i.UNSIGNED_SHORT&&(J=i.RGB16UI),z===i.UNSIGNED_INT&&(J=i.RGB32UI),z===i.BYTE&&(J=i.RGB8I),z===i.SHORT&&(J=i.RGB16I),z===i.INT&&(J=i.RGB32I)),y===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),z===i.UNSIGNED_INT&&(J=i.RGBA32UI),z===i.BYTE&&(J=i.RGBA8I),z===i.SHORT&&(J=i.RGBA16I),z===i.INT&&(J=i.RGBA32I)),y===i.RGB&&(z===i.UNSIGNED_SHORT&&ct&&(J=ct.RGB16_EXT),z===i.SHORT&&ct&&(J=ct.RGB16_SNORM_EXT),z===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),z===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),y===i.RGBA){let Q=at?lr:ee.getTransfer(j);z===i.FLOAT&&(J=i.RGBA32F),z===i.HALF_FLOAT&&(J=i.RGBA16F),z===i.UNSIGNED_BYTE&&(J=Q===le?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT&&ct&&(J=ct.RGBA16_EXT),z===i.SHORT&&ct&&(J=ct.RGBA16_SNORM_EXT),z===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&t.get("EXT_color_buffer_float"),J}function v(A,y){let z;return A?y===null||y===Dn||y===ji?z=i.DEPTH24_STENCIL8:y===yn?z=i.DEPTH32F_STENCIL8:y===Ds&&(z=i.DEPTH24_STENCIL8,zt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===Dn||y===ji?z=i.DEPTH_COMPONENT24:y===yn?z=i.DEPTH_COMPONENT32F:y===Ds&&(z=i.DEPTH_COMPONENT16),z}function M(A,y){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==_e&&A.minFilter!==Re?Math.log2(Math.max(y.width,y.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?y.mipmaps.length:1}function I(A){let y=new WeakRef(A);n.get(A).__ref=y,p.add(y),x.register(A,y,y)}function R(A){let y=n.get(A).__ref;y!==void 0&&(p.delete(y),x.unregister(y))}function D(A){L(A.target)}function U(A){F(A.target)}function L(A){A.removeEventListener("dispose",D),R(A),W(A),A.isVideoTexture&&f.delete(A),A.isHTMLTexture&&d.delete(A)}function F(A){A.removeEventListener("dispose",U),R(A),Z(A)}function O(){for(let A of p){let y=A.deref();y!==void 0&&(y.isRenderTarget===!0?F(y):L(y))}p.clear(),d.clear()}function W(A){let y=n.get(A);if(y.__webglInit===void 0)return;let z=A.source,tt=u.get(z);if(tt){let j=tt[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&B(A),Object.keys(tt).length===0&&u.delete(z)}n.remove(A)}function B(A){let y=n.get(A);i.deleteTexture(y.__webglTexture);let z=A.source,tt=u.get(z);delete tt[y.__cacheKey],a.memory.textures--}function Z(A){let y=n.get(A);y.__depthDisposeCallback&&y.__depthDisposeCallback();let z=A.depthTexture;if(z&&z.renderTarget===A&&L(z),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let at=0;at<y.__webglFramebuffer[j].length;at++)i.deleteFramebuffer(y.__webglFramebuffer[j][at]);else i.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)i.deleteFramebuffer(y.__webglFramebuffer[j]);else i.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&i.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&i.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&i.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&i.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let tt=A.textures;for(let j=0,at=tt.length;j<at;j++){let ct=n.get(tt[j]);ct.__webglTexture&&(i.deleteTexture(ct.__webglTexture),a.memory.textures--),n.remove(tt[j])}n.remove(A)}let H=0;function K(){H=0}function st(){return H}function gt(A){H=A}function It(){let A=H;return A>=s.maxTextures&&zt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),H+=1,A}function $(A){let y=[];return y.push(A.wrapS),y.push(A.wrapT),y.push(A.wrapR||0),y.push(A.magFilter),y.push(A.minFilter),y.push(A.anisotropy),y.push(A.internalFormat),y.push(A.format),y.push(A.type),y.push(A.generateMipmaps),y.push(A.mipmapsAutoUpdate),y.push(A.premultiplyAlpha),y.push(A.flipY),y.push(A.unpackAlignment),y.push(A.colorSpace),y.join()}function k(A,y){let z=n.get(A);if(A.isVideoTexture&&de(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&z.__version!==A.version){let tt=A.image;if(tt===null)zt("WebGLRenderer: Texture marked for update but no image data found.");else if(tt.complete===!1)zt("WebGLRenderer: Texture marked for update but image is incomplete");else{ye(z,A,y);return}}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+y)}function pt(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ye(z,A,y);return}else A.isExternalTexture&&(z.__webglTexture=A.sourceTexture?A.sourceTexture:null);e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+y)}function St(A,y){let z=n.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&z.__version!==A.version){ye(z,A,y);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+y)}function lt(A,y){let z=n.get(A);if(A.version>0&&z.__version!==A.version){He(z,A,y);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+y)}let Ut={[bs]:i.REPEAT,[Bn]:i.CLAMP_TO_EDGE,[Ha]:i.MIRRORED_REPEAT},ce={[_e]:i.NEAREST,[fo]:i.NEAREST_MIPMAP_NEAREST,[Tc]:i.NEAREST_MIPMAP_LINEAR,[Re]:i.LINEAR,[ju]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},At={[sf]:i.NEVER,[Fc]:i.ALWAYS,[rf]:i.LESS,[Nc]:i.LEQUAL,[af]:i.EQUAL,[Uc]:i.GEQUAL,[of]:i.GREATER,[lf]:i.NOTEQUAL};function Kt(A,y){let z=y.magFilter,tt=y.minFilter;if(y.type===yn&&y.format!==kn&&y.format!==$n&&t.has("OES_texture_float_linear")===!1&&((z!==_e||tt!==_e&&tt!==fo)&&zn("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering."),z=_e,tt=tt!==_e&&tt!==Re&&y.mipmaps.length>0?fo:_e),i.texParameteri(A,i.TEXTURE_WRAP_S,Ut[y.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Ut[y.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Ut[y.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,ce[z]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,ce[tt]),y.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,At[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===_e||y.minFilter!==Tc&&y.minFilter!==di||y.type===yn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let j=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,j.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Gt(A,y){let z=!1;A.__webglInit===void 0&&(A.__webglInit=!0,y.addEventListener("dispose",D),I(y));let tt=y.source,j=u.get(tt);j===void 0&&(j={},u.set(tt,j));let at=$(y);if(at!==A.__cacheKey){j[at]===void 0&&(j[at]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),j[at].usedTimes++;let ct=j[A.__cacheKey];ct!==void 0&&(j[A.__cacheKey].usedTimes--,ct.usedTimes===0&&B(y)),A.__cacheKey=at,A.__webglTexture=j[at].texture}return z}function Wt(A,y,z){return Math.floor(Math.floor(A/z)/y)}function fe(A,y,z,tt){let at=A.updateRanges;if(at.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,y.width,y.height,z,tt,y.data);else{at.sort((Mt,C)=>Mt.start-C.start);let ct=0;for(let Mt=1;Mt<at.length;Mt++){let C=at[ct],q=at[Mt],et=C.start+C.count,it=Wt(q.start,y.width,4),ut=Wt(C.start,y.width,4);q.start<=et+1&&it===ut&&Wt(q.start+q.count-1,y.width,4)===it?C.count=Math.max(C.count,q.start+q.count-C.start):(++ct,at[ct]=q)}at.length=ct+1;let J=e.getParameter(i.UNPACK_ROW_LENGTH),Q=e.getParameter(i.UNPACK_SKIP_PIXELS),ot=e.getParameter(i.UNPACK_SKIP_ROWS);e.pixelStorei(i.UNPACK_ROW_LENGTH,y.width);for(let Mt=0,C=at.length;Mt<C;Mt++){let q=at[Mt],et=Math.floor(q.start/4),it=Math.ceil(q.count/4),ut=et%y.width,mt=Math.floor(et/y.width),Nt=it,nt=1;e.pixelStorei(i.UNPACK_SKIP_PIXELS,ut),e.pixelStorei(i.UNPACK_SKIP_ROWS,mt),e.texSubImage2D(i.TEXTURE_2D,0,ut,mt,Nt,nt,z,tt,y.data)}A.clearUpdateRanges(),e.pixelStorei(i.UNPACK_ROW_LENGTH,J),e.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),e.pixelStorei(i.UNPACK_SKIP_ROWS,ot)}}function ye(A,y,z){let tt=i.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(tt=i.TEXTURE_2D_ARRAY),y.isData3DTexture&&(tt=i.TEXTURE_3D);let j=Gt(A,y),at=y.source;e.bindTexture(tt,A.__webglTexture,i.TEXTURE0+z);let ct=n.get(at);if(at.version!==ct.__version||j===!0){if(e.activeTexture(i.TEXTURE0+z),(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)===!1){let nt=ee.getPrimaries(ee.workingColorSpace),Xt=y.colorSpace===pi?null:ee.getPrimaries(y.colorSpace),Ct=y.colorSpace===pi||nt===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ct)}e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment);let Q=_(y.image,!1,s.maxTextureSize);Q=Lt(y,Q);let ot=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),C=w(y.internalFormat,ot,Mt,y.normalized,y.colorSpace,y.isVideoTexture);Kt(tt,y);let q,et=y.mipmaps,it=y.isVideoTexture!==!0,ut=ct.__version===void 0||j===!0,mt=at.dataReady,Nt=M(y,Q);if(y.isDepthTexture)C=v(y.format===$n,y.type),ut&&(it?e.texStorage2D(i.TEXTURE_2D,1,C,Q.width,Q.height):e.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,ot,Mt,null));else if(y.isDataTexture)if(et.length>0){it&&ut&&e.texStorage2D(i.TEXTURE_2D,Nt,C,et[0].width,et[0].height);for(let nt=0,Xt=et.length;nt<Xt;nt++)q=et[nt],it?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ot,Mt,q.data):e.texImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,ot,Mt,q.data);y.generateMipmaps=!1}else it?(ut&&e.texStorage2D(i.TEXTURE_2D,Nt,C,Q.width,Q.height),mt&&fe(y,Q,ot,Mt)):e.texImage2D(i.TEXTURE_2D,0,C,Q.width,Q.height,0,ot,Mt,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){it&&ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,C,et[0].width,et[0].height,Q.depth);for(let nt=0,Xt=et.length;nt<Xt;nt++)if(q=et[nt],y.format!==je)if(ot!==null)if(it){if(mt)if(y.layerUpdates.size>0){let Ct=Vc(q.width,q.height,y.format,y.type);for(let vt of y.layerUpdates){let $t=q.data.subarray(vt*Ct/q.data.BYTES_PER_ELEMENT,(vt+1)*Ct/q.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,vt,q.width,q.height,1,ot,$t)}}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Q.depth,ot,q.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Q.depth,0,q.data,0,0);else zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else it?mt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,nt,0,0,0,q.width,q.height,Q.depth,ot,Mt,q.data):e.texImage3D(i.TEXTURE_2D_ARRAY,nt,C,q.width,q.height,Q.depth,0,ot,Mt,q.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{it&&ut&&e.texStorage2D(i.TEXTURE_2D,Nt,C,et[0].width,et[0].height);for(let nt=0,Xt=et.length;nt<Xt;nt++)q=et[nt],y.format!==je?ot!==null?it?mt&&e.compressedTexSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ot,q.data):e.compressedTexImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,q.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):it?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,q.width,q.height,ot,Mt,q.data):e.texImage2D(i.TEXTURE_2D,nt,C,q.width,q.height,0,ot,Mt,q.data)}else if(y.isDataArrayTexture)if(it){if(ut&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Nt,C,Q.width,Q.height,Q.depth),mt)if(y.layerUpdates.size>0){let nt=Vc(Q.width,Q.height,y.format,y.type);for(let Xt of y.layerUpdates){let Ct=Q.data.subarray(Xt*nt/Q.data.BYTES_PER_ELEMENT,(Xt+1)*nt/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Xt,Q.width,Q.height,1,ot,Mt,Ct)}y.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,C,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(y.isData3DTexture)it?(ut&&e.texStorage3D(i.TEXTURE_3D,Nt,C,Q.width,Q.height,Q.depth),mt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,ot,Mt,Q.data)):e.texImage3D(i.TEXTURE_3D,0,C,Q.width,Q.height,Q.depth,0,ot,Mt,Q.data);else if(y.isFramebufferTexture){if(ut)if(it)e.texStorage2D(i.TEXTURE_2D,Nt,C,Q.width,Q.height);else{let nt=Q.width,Xt=Q.height;for(let Ct=0;Ct<Nt;Ct++)e.texImage2D(i.TEXTURE_2D,Ct,C,nt,Xt,0,ot,Mt,null),nt>>=1,Xt>>=1}}else if(y.isHTMLTexture){if(typeof i.texElementSubImage2D=="function"){let nt=i.canvas;if(nt.getAttribute("content")!=="drawable"&&nt.setAttribute("content","drawable"),Q.hasAttribute("drawable")||Q.setAttribute("drawable",""),Q.parentNode!==nt){nt.appendChild(Q),d.add(y),nt.onpaint=$t=>{let Ee=$t.changedElements;for(let Tn of d)Ee.includes(Tn.image)&&(Tn.needsUpdate=!0)},nt.requestPaint();return}let Xt;try{Xt=nt.getElementImageDefaultSize(Q)}catch($t){if($t.name!=="InvalidStateError")throw $t;nt.requestPaint();return}let Ct=Math.ceil(Xt.width),vt=Math.ceil(Xt.height);if(Ct===0||vt===0)return;(ut||A.__width!==Ct||A.__height!==vt)&&(e.texImage2D(i.TEXTURE_2D,0,i.RGBA8,Ct,vt,0,i.RGBA,i.UNSIGNED_BYTE,null),A.__width=Ct,A.__height=vt),i.texElementSubImage2D(i.TEXTURE_2D,0,0,0,Q,{width:Ct,height:vt}),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_MIN_FILTER,i.LINEAR),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_S,i.CLAMP_TO_EDGE),i.texParameteri(i.TEXTURE_2D,i.TEXTURE_WRAP_T,i.CLAMP_TO_EDGE)}}else if(et.length>0){if(it&&ut){let nt=Ft(et[0]);e.texStorage2D(i.TEXTURE_2D,Nt,C,nt.width,nt.height)}for(let nt=0,Xt=et.length;nt<Xt;nt++)q=et[nt],it?mt&&e.texSubImage2D(i.TEXTURE_2D,nt,0,0,ot,Mt,q):e.texImage2D(i.TEXTURE_2D,nt,C,ot,Mt,q);y.generateMipmaps=!1}else if(it){if(ut){let nt=Ft(Q);e.texStorage2D(i.TEXTURE_2D,Nt,C,nt.width,nt.height)}mt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot,Mt,Q)}else e.texImage2D(i.TEXTURE_2D,0,C,ot,Mt,Q);b(y)&&y.mipmapsAutoUpdate===!0&&T(tt),ct.__version=at.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function He(A,y,z){if(y.image.length!==6)return;let tt=Gt(A,y),j=y.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+z);let at=n.get(j);if(j.version!==at.__version||tt===!0){e.activeTexture(i.TEXTURE0+z);let ct=ee.getPrimaries(ee.workingColorSpace),J=y.colorSpace===pi?null:ee.getPrimaries(y.colorSpace),Q=y.colorSpace===pi||ct===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;e.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,y.flipY),e.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),e.pixelStorei(i.UNPACK_ALIGNMENT,y.unpackAlignment),e.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let ot=y.isCompressedTexture||y.image[0].isCompressedTexture,Mt=y.image[0]&&y.image[0].isDataTexture,C=[];for(let vt=0;vt<6;vt++)!ot&&!Mt?C[vt]=_(y.image[vt],!0,s.maxCubemapSize):C[vt]=Mt?y.image[vt].image:y.image[vt],C[vt]=Lt(y,C[vt]);let q=C[0],et=r.convert(y.format,y.colorSpace),it=r.convert(y.type),ut=w(y.internalFormat,et,it,y.normalized,y.colorSpace),mt=y.isVideoTexture!==!0,Nt=at.__version===void 0||tt===!0,nt=j.dataReady,Xt=M(y,q);Kt(i.TEXTURE_CUBE_MAP,y);let Ct;if(y.isDepthTexture){if(ut=v(y.format===$n,y.type),Nt)if(mt)e.texStorage2D(i.TEXTURE_CUBE_MAP,1,ut,q.width,q.height);else for(let vt=0;vt<6;vt++)e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,q.width,q.height,0,et,it,null)}else if(ot){mt&&Nt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ut,q.width,q.height);for(let vt=0;vt<6;vt++){Ct=C[vt].mipmaps;for(let $t=0;$t<Ct.length;$t++){let Ee=Ct[$t];y.format!==je?et!==null?mt?nt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Ee.width,Ee.height,et,Ee.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ut,Ee.width,Ee.height,0,Ee.data):zt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,0,0,Ee.width,Ee.height,et,it,Ee.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t,ut,Ee.width,Ee.height,0,et,it,Ee.data)}}}else{if(Ct=y.mipmaps,mt&&Nt){Ct.length>0&&Xt++;let vt=Ft(C[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Xt,ut,vt.width,vt.height)}for(let vt=0;vt<6;vt++)if(Mt){mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,C[vt].width,C[vt].height,et,it,C[vt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,C[vt].width,C[vt].height,0,et,it,C[vt].data);for(let $t=0;$t<Ct.length;$t++){let Tn=Ct[$t].image[vt].image;mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,Tn.width,Tn.height,et,it,Tn.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ut,Tn.width,Tn.height,0,et,it,Tn.data)}}else{mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,0,0,et,it,C[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,0,ut,et,it,C[vt]);for(let $t=0;$t<Ct.length;$t++){let Ee=Ct[$t];mt?nt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,0,0,et,it,Ee.image[vt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+vt,$t+1,ut,et,it,Ee.image[vt])}}}b(y)&&y.mipmapsAutoUpdate===!0&&T(i.TEXTURE_CUBE_MAP),at.__version=j.version,y.onUpdate&&y.onUpdate(y)}A.__version=y.version}function he(A,y,z,tt,j,at){let ct=r.convert(z.format,z.colorSpace),J=r.convert(z.type),Q=w(z.internalFormat,ct,J,z.normalized,z.colorSpace),ot=n.get(y),Mt=n.get(z);if(Mt.__renderTarget=y,!ot.__hasExternalTextures){let C=Math.max(1,y.width>>at),q=Math.max(1,y.height>>at);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,at,Q,C,q,y.depth,0,ct,J,null):e.texImage2D(j,at,Q,C,q,0,ct,J,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,0,Jt(y)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,tt,j,Mt.__webglTexture,at),e.bindFramebuffer(i.FRAMEBUFFER,null)}function rn(A,y,z){if(i.bindRenderbuffer(i.RENDERBUFFER,A),y.depthBuffer){let tt=y.depthTexture,j=tt&&tt.isDepthTexture?tt.type:null,at=v(y.stencilBuffer,j),ct=y.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;rt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(y),at,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(y),at,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,at,y.width,y.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,ct,i.RENDERBUFFER,A)}else{let tt=y.textures;for(let j=0;j<tt.length;j++){let at=tt[j],ct=r.convert(at.format,at.colorSpace),J=r.convert(at.type),Q=w(at.internalFormat,ct,J,at.normalized,at.colorSpace);rt(y)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt(y),Q,y.width,y.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt(y),Q,y.width,y.height):i.renderbufferStorage(i.RENDERBUFFER,Q,y.width,y.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Ce(A,y,z){let tt=y.isWebGLCubeRenderTarget===!0;if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");let j=n.get(y.depthTexture);j.__renderTarget=y;let at=tt?y.depthTexture.image[0]:y.depthTexture.image;(!j.__webglTexture||at.width!==y.width||at.height!==y.height)&&(at.width=y.width,at.height=y.height,y.depthTexture.needsUpdate=!0),tt?lt(y.depthTexture,0):k(y.depthTexture,0);let ct=j.__webglTexture,J=Jt(y),Q=tt?i.TEXTURE_CUBE_MAP_POSITIVE_X+z:i.TEXTURE_2D,ot=y.depthTexture.format===$n?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;if(y.depthTexture.format===kn)rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else if(y.depthTexture.format===$n)rt(y)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ot,Q,ct,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,ot,Q,ct,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Ye(A){let y=n.get(A),z=A.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==A.depthTexture){let tt=A.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),tt){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,tt.removeEventListener("dispose",j)};tt.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=tt}if(A.depthTexture&&!y.__autoAllocateDepthBuffer)if(z)for(let tt=0;tt<6;tt++)Ce(y.__webglFramebuffer[tt],A,tt);else A.texture.mipmaps.length>0?Ce(y.__webglFramebuffer[0],A,0):Ce(y.__webglFramebuffer,A,0);else if(z){y.__webglDepthbuffer=[];for(let tt=0;tt<6;tt++)if(e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[tt]),y.__webglDepthbuffer[tt]===void 0)y.__webglDepthbuffer[tt]=i.createRenderbuffer(),rn(y.__webglDepthbuffer[tt],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer[tt];i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}}else if(A.texture.mipmaps.length>0?e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=i.createRenderbuffer(),rn(y.__webglDepthbuffer,A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=y.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,at),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,at)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function bt(A,y,z){let tt=n.get(A);y!==void 0&&he(tt.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Ye(A)}function ht(A){let y=A.texture,z=n.get(A),tt=n.get(y);A.addEventListener("dispose",U),I(A);let j=A.textures,at=A.isWebGLCubeRenderTarget===!0,ct=j.length>1;if(ct||(tt.__webglTexture===void 0&&(tt.__webglTexture=i.createTexture()),tt.__version=y.version,a.memory.textures++),at){z.__webglFramebuffer=[];for(let J=0;J<6;J++)if(y.mipmaps.length>0){z.__webglFramebuffer[J]=[];for(let Q=0;Q<y.mipmaps.length;Q++)z.__webglFramebuffer[J][Q]=i.createFramebuffer()}else z.__webglFramebuffer[J]=i.createFramebuffer()}else{if(y.mipmaps.length>0){z.__webglFramebuffer=[];for(let J=0;J<y.mipmaps.length;J++)z.__webglFramebuffer[J]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(ct)for(let J=0,Q=j.length;J<Q;J++){let ot=n.get(j[J]);ot.__webglTexture===void 0&&(ot.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&rt(A)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let J=0;J<j.length;J++){let Q=j[J];z.__webglColorRenderbuffer[J]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[J]);let ot=r.convert(Q.format,Q.colorSpace),Mt=r.convert(Q.type),C=w(Q.internalFormat,ot,Mt,Q.normalized,Q.colorSpace,A.isXRRenderTarget===!0),q=Jt(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,q,C,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+J,i.RENDERBUFFER,z.__webglColorRenderbuffer[J])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),rn(z.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(at){e.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture),Kt(i.TEXTURE_CUBE_MAP,y);for(let J=0;J<6;J++)if(y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(z.__webglFramebuffer[J][Q],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,Q);else he(z.__webglFramebuffer[J],A,y,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+J,0);b(y)?T(i.TEXTURE_CUBE_MAP):y.mipmaps.length>0&&i.texParameteri(i.TEXTURE_CUBE_MAP,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}else if(ct){for(let J=0,Q=j.length;J<Q;J++){let ot=j[J],Mt=n.get(ot),C=i.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(C=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(C,Mt.__webglTexture),Kt(C,ot),he(z.__webglFramebuffer,A,ot,i.COLOR_ATTACHMENT0+J,C,0),b(ot)&&T(C)}e.unbindTexture()}else{let J=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(J=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(J,tt.__webglTexture),Kt(J,y),y.mipmaps.length>0)for(let Q=0;Q<y.mipmaps.length;Q++)he(z.__webglFramebuffer[Q],A,y,i.COLOR_ATTACHMENT0,J,Q);else he(z.__webglFramebuffer,A,y,i.COLOR_ATTACHMENT0,J,0);b(y)?T(J):y.mipmaps.length>0&&i.texParameteri(J,i.TEXTURE_MAX_LEVEL,y.mipmaps.length-1),e.unbindTexture()}A.depthBuffer&&Ye(A)}function P(A){let y=A.textures;for(let z=0,tt=y.length;z<tt;z++){let j=y[z];if(b(j)&&j.mipmapsAutoUpdate===!0){let at=E(A),ct=n.get(j).__webglTexture;e.bindTexture(at,ct),T(at),e.unbindTexture()}}}let me=[];function Yt(A){if(A.samples>0){if(rt(A)===!1){let y=A.textures,z=A.width,tt=A.height,j=i.COLOR_BUFFER_BIT,at=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=n.get(A),J=y.length>1;if(J)for(let ot=0;ot<y.length;ot++)e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,ct.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglFramebuffer);for(let ot=0;ot<y.length;ot++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),J){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let Mt=n.get(y[ot]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Mt,0)}i.blitFramebuffer(0,0,z,tt,0,0,z,tt,j,i.NEAREST),l===!0&&(me.length=0,me.push(i.COLOR_ATTACHMENT0+ot),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&me.push(at),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,me))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),J)for(let ot=0;ot<y.length;ot++){e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.RENDERBUFFER,ct.__webglColorRenderbuffer[ot]);let Mt=n.get(y[ot]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,ct.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ot,i.TEXTURE_2D,Mt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,ct.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&l){let y=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[y])}}}function Jt(A){return Math.min(s.maxSamples,A.samples)}function rt(A){let y=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function de(A){let y=a.render.frame;f.get(A)!==y&&(f.set(A,y),A.update())}function Lt(A,y){let z=A.colorSpace,tt=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||z!==or&&z!==pi&&(ee.getTransfer(z)===le?(tt!==je||j!==Qe)&&zt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Ot("WebGLTextures: Unsupported texture color space:",z)),y}function Ft(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(c.width=A.naturalWidth||A.width,c.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(c.width=A.displayWidth,c.height=A.displayHeight):(c.width=A.width,c.height=A.height),c}this.allocateTextureUnit=It,this.resetTextureUnits=K,this.getTextureUnits=st,this.setTextureUnits=gt,this.setTexture2D=k,this.setTexture2DArray=pt,this.setTexture3D=St,this.setTextureCube=lt,this.rebindTextures=bt,this.setupRenderTarget=ht,this.updateRenderTargetMipmap=P,this.updateMultisampleRenderTarget=Yt,this.setupDepthRenderbuffer=Ye,this.setupFrameBufferTexture=he,this.useMultisampledRTT=rt,this.dispose=O}function Gx(i,t){function e(n,s=pi){let r,a=ee.getTransfer(s);if(n===Qe)return i.UNSIGNED_BYTE;if(n===mo)return i.UNSIGNED_SHORT_4_4_4_4;if(n===go)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Cc)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Ec)return i.BYTE;if(n===Ac)return i.SHORT;if(n===Ds)return i.UNSIGNED_SHORT;if(n===po)return i.INT;if(n===Dn)return i.UNSIGNED_INT;if(n===yn)return i.FLOAT;if(n===ln)return i.HALF_FLOAT;if(n===Ic)return i.ALPHA;if(n===Pc)return i.RGB;if(n===je)return i.RGBA;if(n===kn)return i.DEPTH_COMPONENT;if(n===$n)return i.DEPTH_STENCIL;if(n===Lc)return i.RED;if(n===vo)return i.RED_INTEGER;if(n===Ni)return i.RG;if(n===xo)return i.RG_INTEGER;if(n===_o)return i.RGBA_INTEGER;if(n===Pr||n===Lr||n===Dr||n===Nr)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Pr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Pr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Lr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Dr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===yo||n===Mo||n===So||n===bo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===yo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Mo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===So)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===bo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===wo||n===To||n===Eo||n===Ao||n===Ro||n===Ur||n===Co)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===wo||n===To)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(n===Ao)return r.COMPRESSED_R11_EAC;if(n===Ro)return r.COMPRESSED_SIGNED_R11_EAC;if(n===Ur)return r.COMPRESSED_RG11_EAC;if(n===Co)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(n===Io||n===Po||n===Lo||n===Do||n===No||n===Uo||n===Fo||n===Oo||n===Bo||n===zo||n===ko||n===Ho||n===Vo||n===Go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Oo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===zo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ko)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ho)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Vo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Go)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Wo||n===Xo||n===qo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Wo)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Xo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===qo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Yo||n===$o||n===Fr||n===Zo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Yo)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Fr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Zo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ji?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Wx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Xx=`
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

}`,Qc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new yr(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Xn({vertexShader:Wx,fragmentShader:Xx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Se(new Ci(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},jc=class extends Hn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,f=null,d=null,h=null,u=null,p=null,x=typeof XRWebGLBinding<"u",g=new Qc,m={},_=e.getContextAttributes(),b=null,T=null,E=[],w=[],v=new qt,M=null,I=null,R=new Oe;R.viewport=new ue;let D=new Oe;D.viewport=new ue;let U=[R,D],L=new ho,F=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let k=E[$];return k===void 0&&(k=new As,E[$]=k),k.getTargetRaySpace()},this.getControllerGrip=function($){let k=E[$];return k===void 0&&(k=new As,E[$]=k),k.getGripSpace()},this.getHand=function($){let k=E[$];return k===void 0&&(k=new As,E[$]=k),k.getHandSpace()};function W($){let k=w.indexOf($.inputSource);if(k===-1)return;let pt=E[k];pt!==void 0&&(pt.update($.inputSource,$.frame,c||a),pt.dispatchEvent({type:$.type,data:$.inputSource}))}function B(){s.removeEventListener("select",W),s.removeEventListener("selectstart",W),s.removeEventListener("selectend",W),s.removeEventListener("squeeze",W),s.removeEventListener("squeezestart",W),s.removeEventListener("squeezeend",W),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",Z);for(let $=0;$<E.length;$++){let k=w[$];k!==null&&(w[$]=null,E[$].disconnect(k))}F=null,O=null,g.reset();for(let $ in m)delete m[$];if(t.setRenderTarget(b),u=null,h=null,d=null,s=null,T=null,It.stop(),n.isPresenting=!1,t.setPixelRatio(M),t.setSize(v.width,v.height,!1),I!==null){let $=I.camera;$.fov=I.fov,$.zoom=I.zoom,$.updateProjectionMatrix(),I=null}n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,n.isPresenting===!0&&zt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return h!==null?h:u},this.getBinding=function(){return d===null&&x&&(d=new XRWebGLBinding(s,e)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(b=t.getRenderTarget(),s.addEventListener("select",W),s.addEventListener("selectstart",W),s.addEventListener("selectend",W),s.addEventListener("squeeze",W),s.addEventListener("squeezestart",W),s.addEventListener("squeezeend",W),s.addEventListener("end",B),s.addEventListener("inputsourceschange",Z),_.xrCompatible!==!0&&await e.makeXRCompatible(),M=t.getPixelRatio(),t.getSize(v),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let pt=null,St=null,lt=null;_.depth&&(lt=_.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,pt=_.stencil?$n:kn,St=_.stencil?ji:Dn);let Ut={colorFormat:e.RGBA8,depthFormat:lt,scaleFactor:r};d=this.getBinding(),h=d.createProjectionLayer(Ut),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),T=new Be(h.textureWidth,h.textureHeight,{format:je,type:Qe,depthTexture:new ui(h.textureWidth,h.textureHeight,St,void 0,void 0,void 0,void 0,void 0,void 0,pt),stencilBuffer:_.stencil,colorSpace:t.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{let pt={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:r};u=new XRWebGLLayer(s,e,pt),s.updateRenderState({baseLayer:u}),t.setPixelRatio(1),t.setSize(u.framebufferWidth,u.framebufferHeight,!1),T=new Be(u.framebufferWidth,u.framebufferHeight,{format:je,type:Qe,colorSpace:t.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}T.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function Z($){for(let k=0;k<$.removed.length;k++){let pt=$.removed[k],St=w.indexOf(pt);St>=0&&(w[St]=null,E[St].disconnect(pt))}for(let k=0;k<$.added.length;k++){let pt=$.added[k],St=w.indexOf(pt);if(St===-1){for(let Ut=0;Ut<E.length;Ut++)if(Ut>=w.length){w.push(pt),St=Ut;break}else if(w[Ut]===null){w[Ut]=pt,St=Ut;break}if(St===-1)break}let lt=E[St];lt&&lt.connect(pt)}}function H($,k){k===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(k.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;let k=$.near,pt=$.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(pt=g.depthFar)),L.near=D.near=R.near=k,L.far=D.far=R.far=pt,(F!==L.near||O!==L.far)&&(s.updateRenderState({depthNear:L.near,depthFar:L.far}),F=L.near,O=L.far),L.layers.mask=$.layers.mask|6,R.layers.mask=L.layers.mask&-5,D.layers.mask=L.layers.mask&-3;let St=$.parent,lt=L.cameras;H(L,St);for(let Ut=0;Ut<lt.length;Ut++)H(lt[Ut],St);L.projectionMatrix.copy(R.projectionMatrix),L.projectionMatrixInverse.copy(R.projectionMatrixInverse),I===null&&$.isPerspectiveCamera&&(I={camera:$,fov:$.fov,zoom:$.zoom}),K($,L,St)};function K($,k,pt){pt===null?$.matrix.copy(k.matrixWorld):($.matrix.copy(pt.matrixWorld),$.matrix.invert(),$.matrix.multiply(k.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(k.projectionMatrix),$.projectionMatrixInverse.copy(k.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=Ga*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(h===null&&u===null))return l},this.setFoveation=function($){l=$,h!==null&&(h.fixedFoveation=$),u!==null&&u.fixedFoveation!==void 0&&(u.fixedFoveation=$)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function($){return m[$]};let st=null;function gt($,k){if(f=k.getViewerPose(c||a),p=k,f!==null){let pt=f.views;u!==null&&(t.setRenderTargetFramebuffer(T,u.framebuffer),t.setRenderTarget(T));let St=!1;pt.length!==L.cameras.length&&(L.cameras.length=0,St=!0);for(let At=0;At<pt.length;At++){let Kt=pt[At],Gt=null;if(u!==null)Gt=u.getViewport(Kt);else{let fe=d.getViewSubImage(h,Kt);Gt=fe.viewport,At===0&&(t.setRenderTargetTextures(T,fe.colorTexture,fe.depthStencilTexture),t.setRenderTarget(T))}let Wt=U[At];Wt===void 0&&(Wt=new Oe,Wt.layers.enable(At),Wt.viewport=new ue,U[At]=Wt),Wt.matrix.fromArray(Kt.transform.matrix),Wt.matrix.decompose(Wt.position,Wt.quaternion,Wt.scale),Wt.projectionMatrix.fromArray(Kt.projectionMatrix),Wt.projectionMatrixInverse.copy(Wt.projectionMatrix).invert(),Wt.viewport.set(Gt.x,Gt.y,Gt.width,Gt.height),At===0&&(L.matrix.copy(Wt.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),St===!0&&L.cameras.push(Wt)}let lt=s.enabledFeatures;if(lt&&lt.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&x){d=n.getBinding();let At=d.getDepthInformation(pt[0]);At&&At.isValid&&At.texture&&g.init(At,s.renderState)}if(lt&&lt.includes("camera-access")&&x){t.state.unbindTexture(),d=n.getBinding();for(let At=0;At<pt.length;At++){let Kt=pt[At].camera;if(Kt){let Gt=m[Kt];Gt||(Gt=new yr,m[Kt]=Gt);let Wt=d.getCameraImage(Kt);Gt.sourceTexture=Wt}}}}for(let pt=0;pt<E.length;pt++){let St=w[pt],lt=E[pt];St!==null&&lt!==void 0&&lt.update(St,k,c||a)}st&&st($,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),p=null}let It=new kf;It.setAnimationLoop(gt),this.setAnimationLoop=function($){st=$},this.dispose=function(){}}},qx=new ie,Jf=new kt;Jf.set(-1,0,0,0,1,0,0,0,1);function Yx(i,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function n(g,m){m.color.getRGB(g.fogColor.value,zc(i)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,_,b,T){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?r(g,m):m.isMeshLambertMaterial?(r(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(r(g,m),d(g,m)):m.isMeshPhongMaterial?(r(g,m),f(g,m),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(r(g,m),h(g,m),m.isMeshPhysicalMaterial&&u(g,m,T)):m.isMeshMatcapMaterial?(r(g,m),p(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),x(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,_,b):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===ze&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===ze&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let _=t.get(m),b=_.envMap,T=_.envMapRotation;b&&(g.envMap.value=b,g.envMapRotation.value.setFromMatrix4(qx.makeRotationFromEuler(T)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(Jf),g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap&&(g.lightMap.value=m.lightMap,g.lightMapIntensity.value=m.lightMapIntensity,e(m.lightMap,g.lightMapTransform)),m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,_,b){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*_,g.scale.value=b*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function f(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function d(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function h(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),m.envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function u(g,m,_){g.ior.value=m.ior,m.diffuseRoughness>0&&(g.diffuseRoughness.value=m.diffuseRoughness,m.diffuseRoughnessMap&&(g.diffuseRoughnessMap.value=m.diffuseRoughnessMap,e(m.diffuseRoughnessMap,g.diffuseRoughnessMapTransform))),m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===ze&&g.clearcoatNormalScale.value.negate())),m.dispersion>0&&(g.dispersion.value=m.dispersion),m.retroreflectivity>0&&(g.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessMinimum,g.iridescenceThicknessMaximum.value=m.iridescenceThicknessMaximum,m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,m){m.matcap&&(g.matcap.value=m.matcap)}function x(g,m){let _=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function $x(i,t,e,n){let s={},r={};function a(_,b){let T=b.program;n.uniformBlockBinding(_,T,s[_.id])}function o(_,b){let T=s[_.id];T===void 0&&(p(_),T=l(_),s[_.id]=T,_.addEventListener("dispose",g));let E=b.program;n.updateUBOMapping(_,E);let w=t.render.frame;r[_.id]!==w&&(c(_),r[_.id]=w)}function l(_){let b=i.createBuffer(),T=_.__size,E=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,b),i.bufferData(i.UNIFORM_BUFFER,T,E),i.bindBuffer(i.UNIFORM_BUFFER,null),b}function c(_){let b=s[_.id],T=_.uniforms,E=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,b);for(let w=0,v=T.length;w<v;w++){let M=T[w];if(Array.isArray(M))for(let I=0,R=M.length;I<R;I++)f(M[I],w,I,E);else f(M,w,0,E)}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(_,b,T,E){if(h(_,b,T,E)===!0){let w=_.__offset,v=_.value;if(Array.isArray(v)){let M=0;for(let I=0;I<v.length;I++){let R=v[I],D=x(R,!0);d(R,_.__data,M),M+=D.storage/Float32Array.BYTES_PER_ELEMENT}}else d(v,_.__data,0);i.bufferSubData(i.UNIFORM_BUFFER,w,_.__data)}}function d(_,b,T){typeof _=="number"||typeof _=="boolean"?b[T]=_:_.isMatrix3?(b[T]=_.elements[0],b[T+1]=_.elements[1],b[T+2]=_.elements[2],b[T+3]=0,b[T+4]=_.elements[3],b[T+5]=_.elements[4],b[T+6]=_.elements[5],b[T+7]=0,b[T+8]=_.elements[6],b[T+9]=_.elements[7],b[T+10]=_.elements[8],b[T+11]=0):ArrayBuffer.isView(_)?b.set(_.subarray(0,b.length-T),T):_.toArray(b,T)}function h(_,b,T,E){let w=_.value,v=b+"_"+T;if(Array.isArray(w)){E[v]===void 0&&(E[v]=[]);let M=E[v],I=!1;for(let R=0;R<w.length;R++)u(w[R],M,R)===!0&&(I=!0);return I}return u(w,E,v)}function u(_,b,T){if(b[T]===void 0)return typeof _=="number"||typeof _=="boolean"?b[T]=_:ArrayBuffer.isView(_)?b[T]=_.slice():b[T]=_.clone(),!0;{let E=b[T];if(typeof _=="number"||typeof _=="boolean"){if(E!==_)return b[T]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(E.equals(_)===!1)return E.copy(_),!0}}return!1}function p(_){let b=_.uniforms,T=0,E=16;for(let v=0,M=b.length;v<M;v++){let I=Array.isArray(b[v])?b[v]:[b[v]];for(let R=0,D=I.length;R<D;R++){let U=I[R],L=Array.isArray(U.value)?U.value:[U.value],F=Array.isArray(b[v])||Array.isArray(U.value),O=T;for(let B=0,Z=L.length;B<Z;B++){let H=L[B],K=x(H,F),st=T%E,gt=st%K.boundary,It=st+gt;T+=gt,It!==0&&E-It<K.storage&&(T+=E-It),B===0&&(O=T),T+=K.storage}let W=U.type==="int"?Int32Array:U.type==="uint"?Uint32Array:Float32Array;U.__data=new W((T-O)/Float32Array.BYTES_PER_ELEMENT),U.__offset=O}}let w=T%E;return w>0&&(T+=E-w),_.__size=T,_.__cache={},this}function x(_,b){let T={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(T.boundary=4,T.storage=4):_.isVector2?(T.boundary=8,T.storage=8):_.isVector3||_.isColor?(T.boundary=16,T.storage=12):_.isVector4?(T.boundary=16,T.storage=16):_.isMatrix3?(T.boundary=16,T.storage=48):_.isMatrix4?(T.boundary=16,T.storage=64):_.isTexture?zt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(T.boundary=16,T.storage=_.byteLength):zt("WebGLRenderer: Unsupported uniform value type.",_),b===!0&&(T.boundary=16,T.storage=Math.ceil(T.storage/16)*16),T}function g(_){let b=_.target;b.removeEventListener("dispose",g),i.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function m(){for(let _ in s)i.deleteBuffer(s[_]);s={},r={}}return{bind:a,update:o,dispose:m}}var Zx=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Zn=null;function Jx(){return Zn===null&&(Zn=new Za(Zx,16,16,Ni,ln),Zn.name="DFG_LUT",Zn.minFilter=Re,Zn.magFilter=Re,Zn.wrapS=Bn,Zn.wrapT=Bn,Zn.generateMipmaps=!1,Zn.needsUpdate=!0),Zn}var Us=class{constructor(t={}){let{canvas:e=cf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:f="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:h=!1,outputBufferType:u=Qe}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let x=u,g=new Set([_o,xo,vo]),m=new Set([Qe,Dn,Ds,ji,mo,go]),_=new Uint32Array(4),b=new Int32Array(4),T={textures:[],min:[],max:[],resolution:[],intensity:[]},E=null,w=null,v=[],M=[],I=null;this.domElement=e,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Yn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let R=this,D=!1,U=null,L=null,F=null,O=null;this._outputColorSpace=Fe;let W=0,B=0,Z=null,H=-1,K=null,st=new ue,gt=new ue,It=null,$=new Pt(0),k=0,pt=e.width,St=e.height,lt=1,Ut=null,ce=null,At=new ue(0,0,pt,St),Kt=new ue(0,0,pt,St),Gt=!1,Wt=new Zi,fe=new Ja,ye=!1,He=!1,he=new ie,rn=new G,Ce=new ue,Ye={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},bt=!1;function ht(){return Z===null?lt:1}let P=n;function me(S,N){return e.getContext(S,N)}let Yt,Jt,rt,de,Lt,Ft,A,y,z,tt,j,at,ct,J,Q,ot,Mt,C,q,et,it,ut,mt;try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:f,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"188"}`),e.addEventListener("webglcontextlost",Xt,!1),e.addEventListener("webglcontextrestored",Ct,!1),e.addEventListener("webglcontextcreationerror",vt,!1),P===null){let N="webgl2";if(P=me(N,S),P===null)throw me(N)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Nt()}catch(S){throw e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),Ot("WebGLRenderer: "+S.message),S}function Nt(){Yt=new ov(P),Yt.init(),it=new Gx(P,Yt),Jt=new J0(P,Yt,t,it),rt=new Hx(P,Yt),Jt.reversedDepthBuffer&&h&&rt.buffers.depth.setReversed(!0),L=P.createFramebuffer(),F=P.createFramebuffer(),O=P.createFramebuffer(),de=new hv(P),Lt=new Ax,Ft=new Vx(P,Yt,rt,Lt,Jt,it,de),A=new av(R),y=new cm(P),ut=new $0(P,y),z=new lv(P,y,de,ut),tt=new fv(P,z,y,ut,de),C=new uv(P,Jt,Ft),Q=new K0(Lt),j=new Ex(R,A,Yt,Jt,ut,Q),at=new Yx(R,Lt),ct=new Cx,J=new Ux(Yt),Mt=new Y0(R,A,rt,tt,p,l),ot=new kx(R,tt,Jt),mt=new $x(P,de,Jt,rt),q=new Z0(P,Yt,de),et=new cv(P,Yt,de),de.programs=j.programs,R.capabilities=Jt,R.extensions=Yt,R.properties=Lt,R.renderLists=ct,R.shadowMap=ot,R.state=rt,R.info=de}x!==Qe&&(I=new pv(x,e.width,e.height,o,s,r));let nt=new jc(R,P);this.xr=nt,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let S=Yt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Yt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return lt},this.setPixelRatio=function(S){S===void 0||S===lt||(lt=S,this.setSize(pt,St,!1))},this.getSize=function(S){return S.set(pt,St)},this.setSize=function(S,N,Y=!0){if(nt.isPresenting){zt("WebGLRenderer: Can't change size while VR device is presenting.");return}pt=S,St=N,e.width=Math.floor(S*lt),e.height=Math.floor(N*lt),Y===!0&&(e.style.width=S+"px",e.style.height=N+"px"),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.getDrawingBufferSize=function(S){return S.set(pt*lt,St*lt).floor()},this.setDrawingBufferSize=function(S,N,Y){pt=S,St=N,lt=Y,e.width=Math.floor(S*Y),e.height=Math.floor(N*Y),I!==null&&I.setSize(e.width,e.height),this.setViewport(0,0,S,N)},this.setEffects=function(S){if(x===Qe){Ot("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(S){for(let N=0;N<S.length;N++)if(S[N].isOutputPass===!0){zt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}I.setEffects(S||[])},this.getCurrentViewport=function(S){return S.copy(st)},this.getViewport=function(S){return S.copy(At)},this.setViewport=function(S,N,Y,V){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,N,Y,V),rt.viewport(st.copy(At).multiplyScalar(ht()).round())},this.getScissor=function(S){return S.copy(Kt)},this.setScissor=function(S,N,Y,V){S.isVector4?Kt.set(S.x,S.y,S.z,S.w):Kt.set(S,N,Y,V),rt.scissor(gt.copy(Kt).multiplyScalar(ht()).round())},this.getScissorTest=function(){return Gt},this.setScissorTest=function(S){rt.setScissorTest(Gt=S)},this.setOpaqueSort=function(S){Ut=S},this.setTransparentSort=function(S){ce=S},this.getClearColor=function(S){return S.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor(...arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha(...arguments)},this.clear=function(S=!0,N=!0,Y=!0){let V=0;if(S){let X=!1;if(Z!==null){let ft=Z.texture.format;X=g.has(ft)}if(X){let ft=Z.texture.type,Tt=m.has(ft),dt=Mt.getClearColor(),_t=Mt.getClearAlpha(),Dt=dt.r,Bt=dt.g,te=dt.b;Tt?(_[0]=Dt,_[1]=Bt,_[2]=te,_[3]=_t,P.clearBufferuiv(P.COLOR,0,_)):(b[0]=Dt,b[1]=Bt,b[2]=te,b[3]=_t,P.clearBufferiv(P.COLOR,0,b))}else V|=P.COLOR_BUFFER_BIT}N&&(V|=P.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Y&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V!==0&&P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(S){S.setRenderer(this),U=S},this.dispose=function(){e.removeEventListener("webglcontextlost",Xt,!1),e.removeEventListener("webglcontextrestored",Ct,!1),e.removeEventListener("webglcontextcreationerror",vt,!1),I!==null&&I.dispose(),Mt.dispose(),ct.dispose(),J.dispose(),Ft.dispose(),Lt.dispose(),A.dispose(),tt.dispose(),z.dispose(),ut.dispose(),mt.dispose(),j.dispose(),nt.dispose(),nt.removeEventListener("sessionstart",Yh),nt.removeEventListener("sessionend",$h),ki.stop()};function Xt(S){S.preventDefault(),hr("WebGLRenderer: Context Lost."),D=!0}function Ct(){hr("WebGLRenderer: Context Restored."),D=!1;let S=de.autoReset,N=ot.enabled,Y=ot.autoUpdate,V=ot.needsUpdate,X=ot.type;Nt(),de.autoReset=S,ot.enabled=N,ot.autoUpdate=Y,ot.needsUpdate=V,ot.type=X}function vt(S){Ot("WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function $t(S){let N=S.target;N.removeEventListener("dispose",$t),Ee(N)}function Ee(S){Tn(S),Lt.remove(S)}function Tn(S){let N=Lt.get(S).programs;N!==void 0&&(N.forEach(function(Y){j.releaseProgram(Y)}),(S.isShaderMaterial||S.isNodeMaterial)&&j.releaseShaderCache(S))}this.renderBufferDirect=function(S,N,Y,V,X,ft){N===null&&(N=Ye);let Tt=X.isMesh&&X.matrixWorld.determinantAffine()<0,dt=yp(S,N,Y,V,X);rt.setMaterial(V,Tt);let _t=Y.index,Dt=1;if(V.wireframe===!0){if(_t=z.getWireframeAttribute(Y),_t===void 0)return;Dt=2}let Bt=Y.drawRange,te=Y.attributes.position,Rt=Bt.start*Dt,Qt=(Bt.start+Bt.count)*Dt;ft!==null&&(Rt=Math.max(Rt,ft.start*Dt),Qt=Math.min(Qt,(ft.start+ft.count)*Dt)),_t!==null?(Rt=Math.max(Rt,0),Qt=Math.min(Qt,_t.count)):te!=null&&(Rt=Math.max(Rt,0),Qt=Math.min(Qt,te.count));let Me=Qt-Rt;if(Me<0||Me===1/0)return;ut.setup(X,V,dt,Y,_t);let ge,pe=q;if(_t!==null&&(ge=y.get(_t),pe=et,pe.setIndex(ge)),X.isMesh)V.wireframe===!0?(rt.setLineWidth(V.wireframeLinewidth*ht()),pe.setMode(P.LINES)):pe.setMode(P.TRIANGLES);else if(X.isLine){let Ve=V.linewidth;Ve===void 0&&(Ve=1),rt.setLineWidth(Ve*ht()),X.isLineSegments?pe.setMode(P.LINES):X.isLineLoop?pe.setMode(P.LINE_LOOP):pe.setMode(P.LINE_STRIP)}else X.isPoints?pe.setMode(P.POINTS):X.isSprite&&pe.setMode(P.TRIANGLES);if(X.isBatchedMesh)if(Yt.get("WEBGL_multi_draw"))pe.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let Ve=X._multiDrawStarts,Et=X._multiDrawCounts,$e=X._multiDrawCount,re=_t?y.get(_t).bytesPerElement:1,Hi=Lt.get(V).currentProgram.getUniforms();for(let Ge=0;Ge<$e;Ge++)Hi.setValue(P,"_gl_DrawID",Ge),pe.render(Ve[Ge]/re,Et[Ge])}else if(X.isInstancedMesh)pe.renderInstances(Rt,Me,X.count);else if(Y.isInstancedBufferGeometry){let Ve=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Et=Math.min(Y.instanceCount,Ve);pe.renderInstances(Rt,Me,Et)}else pe.render(Rt,Me)};function qh(S,N,Y,V){U!==null&&S.isNodeMaterial&&U.setObject(V,S),ye===!0&&Q.setState(S,Y,!1),S.transparent===!0&&S.side===on&&S.forceSinglePass===!1?(S.side=ze,S.needsUpdate=!0,er(S,N,V),S.side=qn,S.needsUpdate=!0,er(S,N,V),S.side=on):er(S,N,V)}this.compile=function(S,N,Y=null){Y===null&&(Y=S),U!==null&&U.renderStart(S,N,Y),w=J.get(Y),w.init(N),M.push(w),Y.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),S!==Y&&S.traverseVisible(function(X){X.isLight&&X.layers.test(N.layers)&&(w.pushLight(X),X.castShadow&&w.pushShadow(X))}),w.setupLights(),U!==null&&U.updateLights(w.state.lightsArray),He=this.localClippingEnabled,ye=Q.init(this.clippingPlanes,He),ye===!0&&Q.setGlobalState(this.clippingPlanes,N),U!==null&&ot.render(w.state.shadowsArray,Y,N);let V=new Set;return S.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ft=X.material;if(ft)if(Array.isArray(ft))for(let Tt=0;Tt<ft.length;Tt++){let dt=ft[Tt];qh(dt,Y,N,X),V.add(dt)}else qh(ft,Y,N,X),V.add(ft)}),w=M.pop(),U!==null&&U.renderEnd(),V},this.compileAsync=function(S,N,Y=null){let V=this.compile(S,N,Y);return new Promise(X=>{function ft(){if(V.forEach(function(Tt){let _t=Lt.get(Tt).currentProgram;(_t===void 0||_t.isReady())&&V.delete(Tt)}),V.size===0){X(S);return}setTimeout(ft,10)}Yt.get("KHR_parallel_shader_compile")!==null?ft():setTimeout(ft,10)})};let Dl=null;function xp(S){Dl&&Dl(S)}function Yh(){ki.stop()}function $h(){ki.start()}let ki=new kf;ki.setAnimationLoop(xp),typeof self<"u"&&ki.setContext(self),this.setAnimationLoop=function(S){Dl=S,nt.setAnimationLoop(S),S===null?ki.stop():ki.start()},nt.addEventListener("sessionstart",Yh),nt.addEventListener("sessionend",$h),this.render=function(S,N){if(N!==void 0&&N.isCamera!==!0){Ot("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;U!==null&&U.renderStart(S,N);let Y=nt.enabled===!0&&nt.isPresenting===!0,V=I!==null&&(Z===null||Y)&&I.begin(R,Z);if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(I===null||I.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(N),N=nt.getCamera()),S.isScene===!0&&S.onBeforeRender(R,S,N,Z),w=J.get(S,M.length),w.init(N),w.state.textureUnits=Ft.getTextureUnits(),M.push(w),he.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),N.isArrayCamera?fe.setFromArrayCamera(N):Wt.setFromProjectionMatrix(he,_n,N.reversedDepth),He=this.localClippingEnabled,ye=Q.init(this.clippingPlanes,He),E=ct.get(S,v.length),E.init(),v.push(E),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let Tt=R.xr.getDepthSensingMesh();Tt!==null&&Nl(Tt,N,-1/0,R.sortObjects)}Nl(S,N,0,R.sortObjects),E.finish(),U!==null&&U.updateLights(w.state.lightsArray),R.sortObjects===!0&&E.sort(Ut,ce),bt=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,bt&&Mt.addToRenderList(E,S),this.info.autoReset===!0&&this.info.reset(),ye===!0&&Q.beginShadows();let X=w.state.shadowsArray;if(ot.render(X,S,N),ye===!0&&Q.endShadows(),(V&&I.hasRenderPass())===!1){let Tt=E.opaque,dt=E.transmissive;if(w.setupLights(),N.isArrayCamera){let _t=N.cameras;if(dt.length>0)for(let Dt=0,Bt=_t.length;Dt<Bt;Dt++){let te=_t[Dt];Jh(Tt,dt,S,te)}bt&&Mt.render(S);for(let Dt=0,Bt=_t.length;Dt<Bt;Dt++){let te=_t[Dt];Zh(E,S,te,te.viewport)}}else dt.length>0&&Jh(Tt,dt,S,N),bt&&Mt.render(S),Zh(E,S,N)}Z!==null&&B===0&&(Ft.updateMultisampleRenderTarget(Z),Ft.updateRenderTargetMipmap(Z)),V&&I.end(R),S.isScene===!0&&S.onAfterRender(R,S,N),ut.resetDefaultState(),H=-1,K=null,M.pop(),M.length>0?(w=M[M.length-1],Ft.setTextureUnits(w.state.textureUnits),ye===!0&&Q.setGlobalState(R.clippingPlanes,w.state.camera)):w=null,v.pop(),v.length>0?E=v[v.length-1]:E=null,U!==null&&U.renderEnd()};function Nl(S,N,Y,V){if(S.visible===!1)return;if(S.layers.test(N.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(N);else if(S.isLight)w.pushLight(S),S.castShadow&&w.pushShadow(S);else if(S.isSprite){let Tt=N.isArrayCamera?fe:Wt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){V&&Ce.setFromMatrixPosition(S.matrixWorld).applyMatrix4(he);let dt=tt.update(S),_t=S.material;_t.visible&&E.push(S,dt,_t,Y,Ce.z,null,N)}}else if(S.isMesh||S.isLine||S.isPoints){let Tt=N.isArrayCamera?fe:Wt;if(!S.frustumCulled||S.intersectsFrustum(Tt)){let dt=tt.update(S),_t=S.material;if(V&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),Ce.copy(S.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Ce.copy(dt.boundingSphere.center)),Ce.applyMatrix4(S.matrixWorld).applyMatrix4(he)),Array.isArray(_t)){let Dt=dt.groups;for(let Bt=0,te=Dt.length;Bt<te;Bt++){let Rt=Dt[Bt],Qt=_t[Rt.materialIndex];Qt&&Qt.visible&&E.push(S,dt,Qt,Y,Ce.z,Rt,N)}}else _t.visible&&E.push(S,dt,_t,Y,Ce.z,null,N)}}}let ft=S.children;for(let Tt=0,dt=ft.length;Tt<dt;Tt++)Nl(ft[Tt],N,Y,V)}function Zh(S,N,Y,V){let{opaque:X,transmissive:ft,transparent:Tt}=S;w.setupLightsView(Y),ye===!0&&Q.setGlobalState(R.clippingPlanes,Y),V&&rt.viewport(st.copy(V)),X.length>0&&na(X,N,Y),ft.length>0&&na(ft,N,Y),Tt.length>0&&na(Tt,N,Y),rt.buffers.depth.setTest(!0),rt.buffers.depth.setMask(!0),rt.buffers.color.setMask(!0),rt.setPolygonOffset(!1)}function Jh(S,N,Y,V){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;if(w.state.transmissionRenderTarget[V.id]===void 0){let Rt=Yt.has("EXT_color_buffer_half_float")||Yt.has("EXT_color_buffer_float");w.state.transmissionRenderTarget[V.id]=new Be(1,1,{generateMipmaps:!0,type:Rt?ln:Qe,minFilter:di,samples:Math.max(4,Jt.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:ee.workingColorSpace})}let ft=w.state.transmissionRenderTarget[V.id],Tt=V.viewport||st;ft.setSize(Tt.z*R.transmissionResolutionScale,Tt.w*R.transmissionResolutionScale);let dt=R.getRenderTarget(),_t=R.getActiveCubeFace(),Dt=R.getActiveMipmapLevel();R.setRenderTarget(ft),R.getClearColor($),k=R.getClearAlpha(),k<1&&R.setClearColor(16777215,.5),R.clear(),bt&&Mt.render(Y);let Bt=R.toneMapping;R.toneMapping=Yn;let te=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),w.setupLightsView(V),ye===!0&&Q.setGlobalState(R.clippingPlanes,V),na(S,Y,V),Ft.updateMultisampleRenderTarget(ft),Ft.updateRenderTargetMipmap(ft),Yt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let Qt=0,Me=N.length;Qt<Me;Qt++){let ge=N[Qt],{object:pe,geometry:Ve,material:Et,group:$e}=ge;if(Et.side===on&&pe.layers.test(V.layers)){let re=Et.side;Et.side=ze,Et.needsUpdate=!0,Kh(pe,Y,V,Ve,Et,$e),Et.side=re,Et.needsUpdate=!0,Rt=!0}}Rt===!0&&(Ft.updateMultisampleRenderTarget(ft),Ft.updateRenderTargetMipmap(ft))}R.setRenderTarget(dt,_t,Dt),R.setClearColor($,k),te!==void 0&&(V.viewport=te),R.toneMapping=Bt}function na(S,N,Y){let V=N.isScene===!0?N.overrideMaterial:null;for(let X=0,ft=S.length;X<ft;X++){let Tt=S[X],{object:dt,geometry:_t,group:Dt}=Tt,Bt=Tt.material;Bt.allowOverride===!0&&V!==null&&(Bt=V),dt.layers.test(Y.layers)&&Kh(dt,N,Y,_t,Bt,Dt)}}function Kh(S,N,Y,V,X,ft){U!==null&&X.isNodeMaterial&&U.setObject(S,X),S.onBeforeRender(R,N,Y,V,X,ft),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),X.onBeforeRender(R,N,Y,V,S,ft),X.transparent===!0&&X.side===on&&X.forceSinglePass===!1?(X.side=ze,X.needsUpdate=!0,R.renderBufferDirect(Y,N,V,X,S,ft),X.side=qn,X.needsUpdate=!0,R.renderBufferDirect(Y,N,V,X,S,ft),X.side=on):R.renderBufferDirect(Y,N,V,X,S,ft),S.onAfterRender(R,N,Y,V,X,ft)}function Qh(S){let N=0;for(let Y of S)Y.texture!==null&&N++;return N}function er(S,N,Y){N.isScene!==!0&&(N=Ye);let V=Lt.get(S),X=w.state.lights,ft=w.state.shadowsArray,Tt=X.state.version,dt=j.getParameters(S,X.state,ft,N,Y,w.state.lightProbeGridArray),_t=j.getProgramCacheKey(dt),Dt=V.programs;V.environment=S.isMeshStandardMaterial||S.isMeshLambertMaterial||S.isMeshPhongMaterial?N.environment:null,V.fog=N.fog;let Bt=S.isMeshStandardMaterial||S.isMeshLambertMaterial&&!S.envMap||S.isMeshPhongMaterial&&!S.envMap;V.envMap=A.get(S.envMap||V.environment,Bt),V.envMapRotation=V.environment!==null&&S.envMap===null?N.environmentRotation:S.envMapRotation,Dt===void 0&&(S.addEventListener("dispose",$t),Dt=new Map,V.programs=Dt,V.programVariants=new Map);let te=Dt.get(_t);if(te!==void 0){if(V.currentProgram===te&&V.lightsStateVersion===Tt)return tu(S,dt),te}else dt.uniforms=j.getUniforms(S),U!==null&&S.isNodeMaterial&&U.build(S,Y,dt),S.onBeforeCompile(dt,R),te=j.acquireProgram(dt,_t),Dt.set(_t,te),V.uniforms=dt.uniforms;let Rt=V.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Rt.clippingPlanes=Q.uniform),tu(S,dt),V.needsLights=Sp(S),V.lightsStateVersion=Tt,V.needsLights&&(Rt.ambientLightColor.value=X.state.ambient,Rt.sunLights.value=X.state.sun,Rt.sunLightShadows.value=X.state.sunShadow,Rt.directionalLights.value=X.state.directional,Rt.directionalLightShadows.value=X.state.directionalShadow,Rt.spotLights.value=X.state.spot,Rt.spotLightShadows.value=X.state.spotShadow,Rt.rectAreaLights.value=X.state.rectArea,Rt.ltc_1.value=X.state.rectAreaLTC1,Rt.ltc_2.value=X.state.rectAreaLTC2,Rt.pointLights.value=X.state.point,Rt.pointLightShadows.value=X.state.pointShadow,Rt.hemisphereLights.value=X.state.hemi,Rt.sunShadowMatrix.value=X.state.sunShadowMatrix,Rt.sunShadowCascade.value=X.state.sunShadowCascade,Rt.directionalShadowMatrix.value=X.state.directionalShadowMatrix,Rt.spotLightMatrix.value=X.state.spotLightMatrix,Rt.spotLightMap.value=X.state.spotLightMap,Rt.pointShadowMatrix.value=X.state.pointShadowMatrix),V.numLightProbeGrids=Qh(w.state.lightProbeGridArray),V.currentProgram=te,V.uniformsList=null,te}function _p(S,N,Y,V,X){let ft=Lt.get(S),Tt=ft.currentProgram.id+","+V+","+X,dt=ft.programVariants.get(Tt);return dt===void 0?(dt=er(S,N,Y),ft.programVariants.set(Tt,dt)):(ft.currentProgram=dt,ft.uniformsList=null,ft.outputColorSpace=V,ft.toneMapping=X),dt}function jh(S){if(S.uniformsList===null){let N=S.currentProgram.getUniforms();S.uniformsList=Ns.seqWithValue(N.seq,S.uniforms)}return S.uniformsList}function tu(S,N){let Y=Lt.get(S);Y.outputColorSpace=N.outputColorSpace,Y.batching=N.batching,Y.batchingColor=N.batchingColor,Y.instancing=N.instancing,Y.instancingColor=N.instancingColor,Y.instancingMorph=N.instancingMorph,Y.skinning=N.skinning,Y.morphTargets=N.morphTargets,Y.morphNormals=N.morphNormals,Y.morphColors=N.morphColors,Y.morphTargetsCount=N.morphTargetsCount,Y.numClippingPlanes=N.numClippingPlanes,Y.numIntersection=N.numClipIntersection,Y.vertexAlphas=N.vertexAlphas,Y.vertexTangents=N.vertexTangents,Y.toneMapping=N.toneMapping}function yp(S,N,Y,V,X){N.isScene!==!0&&(N=Ye),Ft.resetTextureUnits();let ft=N.fog,Tt=V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial?N.environment:null,dt=Z===null?R.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:ee.workingColorSpace,_t=V.isMeshStandardMaterial||V.isMeshLambertMaterial&&!V.envMap||V.isMeshPhongMaterial&&!V.envMap,Dt=A.get(V.envMap||Tt,_t),Bt=V.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,te=!!Y.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Rt=!!Y.morphAttributes.position,Qt=!!Y.morphAttributes.normal,Me=!!Y.morphAttributes.color,ge=Yn;V.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(ge=R.toneMapping);let pe=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ve=pe!==void 0?pe.length:0,Et=Lt.get(V),$e=w.state.lights;if(ye===!0&&(He===!0||S!==K)){let ve=S===K&&V.id===H;Q.setState(V,S,ve)}let re=!1,Hi=!1;V.version===Et.__version?Et.needsLights&&Et.lightsStateVersion!==$e.state.version||X.isBatchedMesh&&Et.batching===!1||!X.isBatchedMesh&&Et.batching===!0||X.isBatchedMesh&&Et.batchingColor===!0&&X._colorsTexture===null||X.isBatchedMesh&&Et.batchingColor===!1&&X._colorsTexture!==null||X.isInstancedMesh&&Et.instancing===!1||!X.isInstancedMesh&&Et.instancing===!0||X.isSkinnedMesh&&Et.skinning===!1||!X.isSkinnedMesh&&Et.skinning===!0||X.isInstancedMesh&&Et.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&Et.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&Et.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&Et.instancingMorph===!1&&X.morphTexture!==null||Et.envMap!==Dt||V.fog===!0&&Et.fog!==ft||Et.numClippingPlanes!==void 0&&(Et.numClippingPlanes!==Q.numPlanes||Et.numIntersection!==Q.numIntersection)||Et.vertexAlphas!==Bt||Et.vertexTangents!==te||Et.morphTargets!==Rt||Et.morphNormals!==Qt||Et.morphColors!==Me||Et.morphTargetsCount!==Ve||Et.numLightProbeGrids!==Qh(w.state.lightProbeGridArray)?re=!0:(Et.outputColorSpace!==dt||Et.toneMapping!==ge)&&(Hi=!0):(re=!0,Et.__version=V.version);let Ge=Et.currentProgram;(re===!0||Hi===!0)&&(Ge=Hi===!0?_p(V,N,X,dt,ge):er(V,N,X),U&&V.isNodeMaterial&&U.onUpdateProgram(V,Ge,Et));let ia=!1,Mi=!1,Vi=!1,se=Ge.getUniforms(),Ne=Et.uniforms;if(rt.useProgram(Ge.program)&&(ia=!0,Mi=!0,Vi=!0),V.id!==H&&(H=V.id,Mi=!0),ia||K!==S){rt.buffers.depth.getReversed()&&S.reversedDepth!==!0&&(S._reversedDepth=!0,S.updateProjectionMatrix()),se.setValue(P,"projectionMatrix",S.projectionMatrix),se.setValue(P,"viewMatrix",S.matrixWorldInverse);let Ie=se.map.cameraPosition;Ie!==void 0&&Ie.setValue(P,rn.setFromMatrixPosition(S.matrixWorld)),Jt.logarithmicDepthBuffer&&se.setValue(P,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&se.setValue(P,"isOrthographic",S.isOrthographicCamera===!0),K!==S&&(K=S,Mi=!0,Vi=!0)}if(Et.needsLights&&($e.state.sunShadowMap.length>0&&se.setValue(P,"sunShadowMap",$e.state.sunShadowMap,Ft),$e.state.directionalShadowMap.length>0&&se.setValue(P,"directionalShadowMap",$e.state.directionalShadowMap,Ft),$e.state.spotShadowMap.length>0&&se.setValue(P,"spotShadowMap",$e.state.spotShadowMap,Ft),$e.state.pointShadowMap.length>0&&se.setValue(P,"pointShadowMap",$e.state.pointShadowMap,Ft)),X.isSkinnedMesh){se.setOptional(P,X,"bindMatrix"),se.setOptional(P,X,"bindMatrixInverse");let ve=X.skeleton;ve&&(ve.boneTexture===null&&ve.computeBoneTexture(),se.setValue(P,"boneTexture",ve.boneTexture,Ft))}X.isBatchedMesh&&(se.setOptional(P,X,"batchingTexture"),se.setValue(P,"batchingTexture",X._matricesTexture,Ft),se.setOptional(P,X,"batchingIdTexture"),se.setValue(P,"batchingIdTexture",X._indirectTexture,Ft),se.setOptional(P,X,"batchingColorTexture"),X._colorsTexture!==null&&se.setValue(P,"batchingColorTexture",X._colorsTexture,Ft));let En=Y.morphAttributes;if((En.position!==void 0||En.normal!==void 0||En.color!==void 0)&&C.update(X,Y,Ge),(Mi||Et.receiveShadow!==X.receiveShadow)&&(Et.receiveShadow=X.receiveShadow,se.setValue(P,"receiveShadow",X.receiveShadow)),(V.isMeshStandardMaterial||V.isMeshLambertMaterial||V.isMeshPhongMaterial)&&V.envMap===null&&N.environment!==null&&(Ne.envMapIntensity.value=N.environmentIntensity),Ne.dfgLUT!==void 0&&(Ne.dfgLUT.value=Jx()),Mi){if(se.setValue(P,"toneMappingExposure",R.toneMappingExposure),Et.needsLights&&Mp(Ne,Vi),ft&&V.fog===!0&&at.refreshFogUniforms(Ne,ft),at.refreshMaterialUniforms(Ne,V,lt,St,w.state.transmissionRenderTarget[S.id]),Et.needsLights&&Et.numLightProbeGrids>0){let ve=T,Ie=0;for(let Un of w.state.lightProbeGridArray)Un.texture!==null&&(ve.textures[Ie]=Un.texture,ve.min[Ie]=Un.boundingBox.min,ve.max[Ie]=Un.boundingBox.max,ve.resolution[Ie]=Un.resolution,ve.intensity[Ie]=Un.intensity,Ie++);for(let Un in ve)ve[Un].length=Ie;Ne.probesSH.value=ve.textures,Ne.probesMin.value=ve.min,Ne.probesMax.value=ve.max,Ne.probesResolution.value=ve.resolution,Ne.probesIntensity.value=ve.intensity}Ns.upload(P,jh(Et),Ne,Ft)}if(V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Ns.upload(P,jh(Et),Ne,Ft),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&se.setValue(P,"center",X.center),se.setValue(P,"modelViewMatrix",X.modelViewMatrix),se.setValue(P,"normalMatrix",X.normalMatrix),se.setValue(P,"modelMatrix",X.matrixWorld),V.uniformsGroups!==void 0){let ve=V.uniformsGroups;for(let Ie=0,Un=ve.length;Ie<Un;Ie++){let nu=ve[Ie];mt.update(nu,Ge),mt.bind(nu,Ge)}}return Ge}function Mp(S,N){S.ambientLightColor.needsUpdate=N,S.sunLights.needsUpdate=N,S.sunLightShadows.needsUpdate=N,S.directionalLights.needsUpdate=N,S.directionalLightShadows.needsUpdate=N,S.pointLights.needsUpdate=N,S.pointLightShadows.needsUpdate=N,S.spotLights.needsUpdate=N,S.spotLightShadows.needsUpdate=N,S.rectAreaLights.needsUpdate=N,S.hemisphereLights.needsUpdate=N}function Sp(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return W},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(S,N,Y){let V=Lt.get(S);V.__autoAllocateDepthBuffer=S.resolveDepthBuffer===!1,V.__autoAllocateDepthBuffer===!1&&(V.__useRenderToTexture=!1),Lt.get(S.texture).__webglTexture=N,Lt.get(S.depthTexture).__webglTexture=V.__autoAllocateDepthBuffer?void 0:Y,V.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(S,N){let Y=Lt.get(S);Y.__webglFramebuffer=N,Y.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(S,N=0,Y=0){Z=S,W=N,B=Y;let V=null,X=!1,ft=!1;if(S){let dt=Lt.get(S);if(dt.__useDefaultFramebuffer!==void 0){rt.bindFramebuffer(P.FRAMEBUFFER,dt.__webglFramebuffer),st.copy(S.viewport),gt.copy(S.scissor),It=S.scissorTest,rt.viewport(st),rt.scissor(gt),rt.setScissorTest(It),H=-1;return}else if(dt.__webglFramebuffer===void 0)Ft.setupRenderTarget(S);else if(dt.__hasExternalTextures)Ft.rebindTextures(S,Lt.get(S.texture).__webglTexture,Lt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Bt=S.depthTexture;if(dt.__boundDepthTexture!==Bt){if(Bt!==null&&Lt.has(Bt)&&(S.width!==Bt.image.width||S.height!==Bt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Ft.setupDepthRenderbuffer(S)}}let _t=S.texture;(_t.isData3DTexture||_t.isDataArrayTexture||_t.isCompressedArrayTexture)&&(ft=!0);let Dt=Lt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Dt[N])?V=Dt[N][Y]:V=Dt[N],X=!0):S.samples>0&&Ft.useMultisampledRTT(S)===!1?V=Lt.get(S).__webglMultisampledFramebuffer:Array.isArray(Dt)?V=Dt[Y]:V=Dt,st.copy(S.viewport),gt.copy(S.scissor),It=S.scissorTest}else st.copy(At).multiplyScalar(lt).round(),gt.copy(Kt).multiplyScalar(lt).round(),It=Gt;if(Y!==0&&(V=L),rt.bindFramebuffer(P.FRAMEBUFFER,V)&&rt.drawBuffers(S,V),rt.viewport(st),rt.scissor(gt),rt.setScissorTest(It),X){let dt=Lt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+N,dt.__webglTexture,Y)}else if(ft){let dt=N;for(let _t=0;_t<S.textures.length;_t++){let Dt=Lt.get(S.textures[_t]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+_t,Dt.__webglTexture,Y,dt)}}else if(S!==null&&Y!==0){let dt=Lt.get(S.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,dt.__webglTexture,Y)}H=-1};function eu(S){let N=Lt.get(S);return(N.__readFormat!==S.format||N.__readType!==S.type)&&(N.__readFormat=S.format,N.__readType=S.type,N.__formatReadable=Jt.textureFormatReadable(S.format),N.__typeReadable=Jt.textureTypeReadable(S.type)),N}this.readRenderTargetPixels=function(S,N,Y,V,X,ft,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget)){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t){let Dt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,_t);try{let Bt=S.textures[dt],te=Bt.format,Rt=Bt.type;S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+dt);let Qt=eu(Bt);if(Qt.__formatReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Qt.__typeReadable===!1){Ot("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=S.width-V&&Y>=0&&Y<=S.height-X&&P.readPixels(N,Y,V,X,it.convert(te),it.convert(Rt),ft)}finally{rt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(S,N,Y,V,X,ft,Tt,dt=0){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=Lt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&Tt!==void 0&&(_t=_t[Tt]),Array.isArray(_t)&&(_t=_t[0]),_t)if(N>=0&&N<=S.width-V&&Y>=0&&Y<=S.height-X){let Dt=rt.getBoundFramebuffer(P.READ_FRAMEBUFFER);rt.bindFramebuffer(P.READ_FRAMEBUFFER,_t);let Bt=S.textures[dt],te=Bt.format,Rt=Bt.type;S.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+dt);let Qt=eu(Bt);if(Qt.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Qt.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Me),P.bufferData(P.PIXEL_PACK_BUFFER,ft.byteLength,P.STREAM_READ),P.readPixels(N,Y,V,X,it.convert(te),it.convert(Rt),0),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),rt.bindFramebuffer(P.READ_FRAMEBUFFER,Dt);let ge=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await uf(P,ge,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Me),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,ft),P.bindBuffer(P.PIXEL_PACK_BUFFER,null),P.deleteBuffer(Me),P.deleteSync(ge),ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(S,N=null,Y=0){let V=Math.pow(2,-Y),X=Math.floor(S.image.width*V),ft=Math.floor(S.image.height*V),Tt=N!==null?N.x:0,dt=N!==null?N.y:0;Ft.setTexture2D(S,0),rt.activeTexture(P.TEXTURE0),P.copyTexSubImage2D(P.TEXTURE_2D,Y,0,0,Tt,dt,X,ft),rt.unbindTexture()},this.copyTextureToTexture=function(S,N,Y=null,V=null,X=0,ft=0){let Tt,dt,_t,Dt,Bt,te,Rt,Qt,Me,ge=S.isCompressedTexture?S.mipmaps[ft]:S.image;if(Y!==null)Tt=Y.max.x-Y.min.x,dt=Y.max.y-Y.min.y,_t=Y.isBox3?Y.max.z-Y.min.z:1,Dt=Y.min.x,Bt=Y.min.y,te=Y.isBox3?Y.min.z:0;else{let se=Math.pow(2,-X);Tt=Math.floor(S.width*se),dt=Math.floor(S.height*se),S.isDataArrayTexture?_t=ge.depth:S.isData3DTexture?_t=Math.floor(ge.depth*se):_t=1,Dt=0,Bt=0,te=0}V!==null?(Rt=V.x,Qt=V.y,Me=V.z):(Rt=0,Qt=0,Me=0);let pe=it.convert(N.format),Ve=it.convert(N.type),Et;N.isData3DTexture?(Ft.setTexture3D(N,0),Et=P.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(Ft.setTexture2DArray(N,0),Et=P.TEXTURE_2D_ARRAY):(Ft.setTexture2D(N,0),Et=P.TEXTURE_2D),rt.activeTexture(P.TEXTURE0),rt.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,N.flipY),rt.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),rt.pixelStorei(P.UNPACK_ALIGNMENT,N.unpackAlignment);let $e=rt.getParameter(P.UNPACK_ROW_LENGTH),re=rt.getParameter(P.UNPACK_IMAGE_HEIGHT),Hi=rt.getParameter(P.UNPACK_SKIP_PIXELS),Ge=rt.getParameter(P.UNPACK_SKIP_ROWS),ia=rt.getParameter(P.UNPACK_SKIP_IMAGES);rt.pixelStorei(P.UNPACK_ROW_LENGTH,ge.width),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ge.height),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Dt),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Bt),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,te);let Mi=S.isDataArrayTexture||S.isData3DTexture,Vi=N.isDataArrayTexture||N.isData3DTexture;if(S.isDepthTexture){let se=Lt.get(S),Ne=Lt.get(N),En=Lt.get(se.__renderTarget),ve=Lt.get(Ne.__renderTarget);rt.bindFramebuffer(P.READ_FRAMEBUFFER,En.__webglFramebuffer),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,ve.__webglFramebuffer);for(let Ie=0;Ie<_t;Ie++)Mi&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(S).__webglTexture,X,te+Ie),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Lt.get(N).__webglTexture,ft,Me+Ie)),P.blitFramebuffer(Dt,Bt,Dt+Tt,Bt+dt,Rt,Qt,Rt+Tt,Qt+dt,P.DEPTH_BUFFER_BIT,P.NEAREST);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(X!==0||S.isRenderTargetTexture||Lt.has(S)){let se=Lt.get(S),Ne=Lt.get(N);rt.bindFramebuffer(P.READ_FRAMEBUFFER,F),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,O);for(let En=0;En<_t;En++)Mi?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,se.__webglTexture,X,te+En):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,se.__webglTexture,X),Vi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ne.__webglTexture,ft,Me+En):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Ne.__webglTexture,ft),X!==0?P.blitFramebuffer(Dt,Bt,Dt+Tt,Bt+dt,Rt,Qt,Rt+Tt,Qt+dt,P.COLOR_BUFFER_BIT,P.NEAREST):Vi?P.copyTexSubImage3D(Et,ft,Rt,Qt,Me+En,Dt,Bt,Tt,dt):P.copyTexSubImage2D(Et,ft,Rt,Qt,Dt,Bt,Tt,dt);rt.bindFramebuffer(P.READ_FRAMEBUFFER,null),rt.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else Vi?S.isDataTexture||S.isData3DTexture?P.texSubImage3D(Et,ft,Rt,Qt,Me,Tt,dt,_t,pe,Ve,ge.data):N.isCompressedArrayTexture?P.compressedTexSubImage3D(Et,ft,Rt,Qt,Me,ge.width,ge.height,_t,pe,ge.data):P.texSubImage3D(Et,ft,Rt,Qt,Me,Tt,dt,_t,pe,Ve,ge):S.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,ft,Rt,Qt,Tt,dt,pe,Ve,ge.data):S.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,ft,Rt,Qt,ge.width,ge.height,pe,ge.data):P.texSubImage2D(P.TEXTURE_2D,ft,Rt,Qt,Tt,dt,pe,Ve,ge);rt.pixelStorei(P.UNPACK_ROW_LENGTH,$e),rt.pixelStorei(P.UNPACK_IMAGE_HEIGHT,re),rt.pixelStorei(P.UNPACK_SKIP_PIXELS,Hi),rt.pixelStorei(P.UNPACK_SKIP_ROWS,Ge),rt.pixelStorei(P.UNPACK_SKIP_IMAGES,ia),ft===0&&N.generateMipmaps===!0&&N.mipmapsAutoUpdate===!0&&P.generateMipmap(Et),rt.unbindTexture()},this.initRenderTarget=function(S){Lt.get(S).__webglFramebuffer===void 0&&Ft.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?Ft.setTextureCube(S,0):S.isData3DTexture?Ft.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Ft.setTexture2DArray(S,0):Ft.setTexture2D(S,0),rt.unbindTexture()},this.resetState=function(){W=0,B=0,Z=null,rt.reset(),ut.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var Te={uTime:{value:0},uCam:{value:new G},uZen:{value:new Pt(.01,.02,.075)},uHorL:{value:new Pt(.5,.27,.24)},uHorR:{value:new Pt(.52,.045,.016)},uHorC:{value:new Pt(.045,.14,.36)},uSky:{value:new Pt(.2,.27,.54)},uDir:{value:new Pt(.34,.42,.72)},uAlt:{value:new Pt(.4,.86,1.28)},uLocL:{value:new Pt(1.25,.66,.25)},uLocR:{value:new Pt(1.9,.42,.11)},uLocC:{value:new Pt(.62,.72,.8)},uSun:{value:new G(0,1,0)},uDawn:{value:0},uPower:{value:1},uFog:{value:.0046},uSide:{value:0},uGate:{value:new G(.5,23.5,-3.5)},uTint:{value:new Pt(1,1,1)},uExp:{value:1},uTx:{value:new ue(21,28,81,86)},uSC:{value:new ue(1,1.15,1.6,2.6)}},Fi=`
float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}
float h11(float p){p=fract(p*.1031);p*=p+33.33;p*=p+p;return fract(p);}
float h21(vec2 p){vec3 q=fract(vec3(p.xyx)*.1031);q+=dot(q,q.yzx+33.33);return fract((q.x+q.y)*q.z);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,r=0.;for(int i=0;i<4;i++){r+=a*vn(p);p=p*2.03+17.3;a*=.5;}return r;}`,rl=`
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
`;async function Nd(i){if("DecompressionStream"in window)try{return await new Response(new Blob([i]).stream().pipeThrough(new DecompressionStream("gzip"))).arrayBuffer()}catch{}let{gunzipSync:t}=await Promise.resolve().then(()=>(Dd(),Ld)),e=t(new Uint8Array(i));return e.buffer.slice(e.byteOffset,e.byteOffset+e.byteLength)}async function Sh(i,t){let e=await fetch(i);if(!e.ok)throw Error(i+" "+e.status);let n=+e.headers.get("content-length")||0;if(!e.body||!t)return Nd(await e.arrayBuffer());let s=e.body.getReader(),r=[],a=0;for(;;){let{done:c,value:f}=await s.read();if(c)break;r.push(f),a+=f.length,t(a,n)}let o=new Uint8Array(a),l=0;for(let c of r)o.set(c,l),l+=c.length;return o[0]===31&&o[1]===139?Nd(o.buffer):o.buffer}var __=`precision highp float;precision highp int;
in vec3 position;in vec4 a0,a1,l0,l1,l2,l3;uniform mat4 viewMatrix,projectionMatrix;uniform float uTime;
out vec3 vW;out vec2 vUv,vQ;flat out vec4 vL0,vL1,vL2,vL3;flat out float vTex,vVar;flat out int vFl;flat out vec3 vN;
const vec3 UU[8]=vec3[8](vec3(0,0,-1),vec3(0,0,1),vec3(1,0,0),vec3(1,0,0),vec3(1,0,0),vec3(-1,0,0),vec3(1,0,1),vec3(1,0,-1));
const vec3 VV[8]=vec3[8](vec3(0,1,0),vec3(0,1,0),vec3(0,0,-1),vec3(0,0,1),vec3(0,1,0),vec3(0,1,0),vec3(0,1,0),vec3(0,1,0));
const vec3 NN[8]=vec3[8](vec3(1,0,0),vec3(-1,0,0),vec3(0,1,0),vec3(0,-1,0),vec3(0,0,1),vec3(0,0,-1),vec3(0,1,0),vec3(0,1,0));
void main(){int p=int(a0.w+.5);int d=p&7;vFl=(p>>3)&31;vTex=float(p>>8);vec2 q=position.xy;
 vec3 P=a0.xyz/16.-vec3(128.,0.,128.)+UU[d]*q.x*a1.x/16.+VV[d]*q.y*a1.y/16.;
 vUv=d<6?vec2(dot(P,UU[d]),-dot(P,VV[d])):vec2(q.x,1.-q.y);vQ=q;vN=NN[d];vVar=a1.z/255.;vL0=l0;vL1=l1;vL2=l2;vL3=l3;
 if((vFl&8)!=0){float k=d>5?q.y:.35;float w=sin(uTime*1.3+P.x*.35+P.z*.27)+.5*sin(uTime*2.9+P.x*.9-P.z*.6);P.x+=w*.055*k;P.z+=w*.035*k;}
 vW=P;gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);}`,y_=`precision highp float;precision highp int;precision highp sampler2DArray;
in vec3 vW;in vec2 vUv,vQ;flat in vec4 vL0,vL1,vL2,vL3;flat in float vTex,vVar;flat in int vFl;flat in vec3 vN;
uniform sampler2DArray tBlk;uniform vec3 uCam,uSky,uDir,uAlt,uLocL,uLocR,uLocC;uniform vec4 uSC,uTx;uniform float uFog;out vec4 o;
${Fi}${rl}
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
 o=vec4(c*uTint,1.);}`;function Ud(i){let t=new Uint8Array(i),e=t.length/1024,n=new $i(t,16,16,e);return n.format=je,n.type=Qe,n.colorSpace=Fe,n.wrapS=n.wrapT=bs,n.magFilter=_e,n.minFilter=di,n.generateMipmaps=!0,n.anisotropy=8,n.needsUpdate=!0,n}function Fd(i,t){let n=new DataView(i).getUint32(0,!0),s=JSON.parse(new TextDecoder().decode(new Uint8Array(i,8,n))),r=8+n,a=new oi,o=new we(new Float32Array([0,0,0,1,0,0,1,1,0,0,1,0]),3),l=new we(new Uint16Array([0,1,2,0,2,3]),1),c={...Te,tBlk:{value:t}};Te.uSC.value.fromArray(s.sc),Te.uSun.value.fromArray(s.sun),Te.uTx.value.fromArray(s.tx);let f=m=>new an({glslVersion:pn,vertexShader:__,fragmentShader:y_,uniforms:c,side:m?on:qn}),d=[f(0),f(1)],h=s.chunks.reduce((m,_)=>m+_.n,0),u=new Uint8Array(i,r),p=new Uint8Array(h*8),x=new Uint8Array(h*4);for(let m=0;m<8;m++)for(let _=0,b=m*h;_<h;_++)p[_*8+m]=u[b+_];for(let m=0;m<4;m++)for(let _=0,b=(8+m)*h;_<h;_++)x[_*4+m]=u[b+_];let g=0;for(let m of s.chunks){let _=m.n,b=g;g+=_;let T=new Uint16Array(p.buffer,b*8,_*4),E=x.subarray(b*4,(b+_)*4),w=u.subarray(h*12+b*16,h*12+(b+_)*16),v=new Ji;v.setAttribute("position",o),v.setIndex(l),v.instanceCount=_,v.setAttribute("a0",new Ai(T,4)),v.setAttribute("a1",new Ai(E,4));let M=new Tr(w,16,1);for(let U=0;U<4;U++)v.setAttribute("l"+U,new mr(M,4,U*4,!0));let I=new G(...m.mn),R=new G(...m.mx);v.boundingBox=new Wn(I,R),v.boundingSphere=v.boundingBox.getBoundingSphere(new hi);let D=new Se(v,d[m.cut]);D.matrixAutoUpdate=!1,D.renderOrder=m.cut?1:0,a.add(D)}return{group:a,head:s,faces:g}}function Od(){let i=new an({glslVersion:pn,depthWrite:!1,depthTest:!0,side:ze,uniforms:{...Te},vertexShader:"precision highp float;in vec3 position;uniform mat4 viewMatrix,projectionMatrix;out vec3 vD;void main(){vD=position;vec4 p=projectionMatrix*mat4(mat3(viewMatrix))*vec4(position,1.);gl_Position=p.xyww;}",fragmentShader:`precision highp float;in vec3 vD;uniform vec3 uCam;out vec4 o;${Fi}${rl}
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
  c+=beamGlow(uCam,d,420.);o=vec4(c*uTint,1.);}`}),t=new Se(new Ri(2,2,2),i);return t.frustumCulled=!1,t.renderOrder=5,t}var M_="precision highp float;in vec3 position;out vec2 vU;void main(){vU=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}",xl=class{constructor(t,e){this.r=t,this.q=e,this.cam=new Cs(-1,1,1,-1,0,1),this.sc=new ci;let n=new Ke;n.setAttribute("position",new we(new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),3)),this.m=new Se(n),this.m.frustumCulled=!1,this.sc.add(this.m);let s=(r,a)=>new an({glslVersion:pn,vertexShader:M_,fragmentShader:"precision highp float;in vec2 vU;out vec4 o;"+r,uniforms:a,depthTest:!1,depthWrite:!1});this.down=s("uniform sampler2D t;uniform vec2 px;uniform float first;vec3 s(vec2 d){vec3 c=min(texture(t,vU+d*px).rgb,vec3(24.));return c;}void main(){vec3 a=s(vec2(0)),b=s(vec2(-1,-1)),c=s(vec2(1,-1)),d=s(vec2(-1,1)),e=s(vec2(1,1));if(first>.5){float wa=1./(1.+max(a.r,max(a.g,a.b))),wb=1./(1.+max(b.r,max(b.g,b.b))),wc=1./(1.+max(c.r,max(c.g,c.b))),wd=1./(1.+max(d.r,max(d.g,d.b))),we=1./(1.+max(e.r,max(e.g,e.b)));vec3 q=(a*4.*wa+b*wb+c*wc+d*wd+e*we)/(4.*wa+wb+wc+wd+we);float l=max(q.r,max(q.g,q.b));float k=smoothstep(.85,2.2,l);o=vec4(q*k,1.);}else o=vec4((a*4.+b+c+d+e)/8.,1.);}",{t:{value:null},px:{value:new qt},first:{value:0}}),this.up=s("uniform sampler2D t,b;uniform vec2 px;uniform float k;void main(){vec3 c=vec3(0);c+=texture(t,vU+px*vec2(-1,0)).rgb*2.;c+=texture(t,vU+px*vec2(1,0)).rgb*2.;c+=texture(t,vU+px*vec2(0,1)).rgb*2.;c+=texture(t,vU+px*vec2(0,-1)).rgb*2.;c+=texture(t,vU+px*vec2(-1,-1)).rgb;c+=texture(t,vU+px*vec2(1,-1)).rgb;c+=texture(t,vU+px*vec2(-1,1)).rgb;c+=texture(t,vU+px*vec2(1,1)).rgb;c+=texture(t,vU).rgb*4.;o=vec4(texture(b,vU).rgb+c/16.*k,1.);}",{t:{value:null},b:{value:null},px:{value:new qt},k:{value:.9}}),this.u={t:{value:null},b:{value:null},uBloom:{value:.55},uExp:{value:1.12},uFlash:{value:0},uFlashC:{value:new Pt(1,1,1)},uDim:{value:0},uDimC:{value:new Pt(.012,.016,.035)},uDead:{value:0},uWarp:{value:0},uTime:{value:0},uAsp:{value:1},uVig:{value:1}},this.fin=s(`uniform sampler2D t,b;uniform float uBloom,uExp,uFlash,uDim,uDead,uWarp,uTime,uAsp,uVig;uniform vec3 uFlashC,uDimC;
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
    col=pow(col,vec3(1./2.2));col+=(h(vU*1931.+fract(uTime)*17.)-.5)/255.*1.6;o=vec4(col,1.);}`,this.u),this.rt=null,this.ch=[]}size(t,e){let n={type:ln,format:je,minFilter:Re,magFilter:Re,depthBuffer:!0,samples:this.q.msaa};this.rt&&this.rt.dispose(),this.ch.forEach(a=>{a.d.dispose(),a.u.dispose()}),this.rt=new Be(t,e,n),this.ch=[];let s=t>>1,r=e>>1;for(let a=0;a<this.q.bloom&&s>4&&r>4;a++){let o={type:ln,minFilter:Re,magFilter:Re,depthBuffer:!1};this.ch.push({d:new Be(s,r,o),u:new Be(s,r,o),w:s,h:r}),s>>=1,r>>=1}this.u.uAsp.value=t/e}pass(t,e){this.m.material=t,this.r.setRenderTarget(e),this.r.render(this.sc,this.cam)}render(t,e){let n=this.r;n.setRenderTarget(this.rt),n.clear(),n.render(t,e);let s=this.rt.texture,r=this.rt.width,a=this.rt.height,o=this.down.uniforms;this.ch.forEach((f,d)=>{o.t.value=s,o.px.value.set(1/r,1/a),o.first.value=d?0:1,this.pass(this.down,f.d),s=f.d.texture,r=f.w,a=f.h});let l=this.up.uniforms,c=this.ch[this.ch.length-1].d;for(let f=this.ch.length-2;f>=0;f--){let d=this.ch[f];l.t.value=c.texture,l.b.value=d.d.texture,l.px.value.set(1/c.width,1/c.height),this.pass(this.up,d.u),c=d.u}this.u.t.value=this.rt.texture,this.u.b.value=c.texture,this.pass(this.fin,null)}};var _l=(i,t,e,n={})=>new an({glslVersion:pn,vertexShader:"precision highp float;float sst(float a,float b,float x){float t=clamp((x-a)/(b-a),0.,1.);return t*t*(3.-2.*t);}"+i,fragmentShader:"precision highp float;out vec4 o;"+Fi+t,uniforms:{...Te,...e},transparent:!0,depthWrite:!1,blending:uo,blendSrc:Ar,blendDst:n.over?Rr:Ar,side:on,...n.m||{}});function Bd(i){let e=_l("in vec3 position;uniform mat4 modelViewMatrix,projectionMatrix;out vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",`in vec2 p;uniform float uTime,uPower,uOpen;void main(){vec2 q=(floor(p*5.)+.5)/5.;float r=length(q)/${12.1.toFixed(2)};if(r>1.02)discard;float a=atan(q.y,q.x);float tw=a*2.+log(r+.06)*4.6+uTime*.9;float n=fbm(vec2(cos(tw),sin(tw))*(1.2+r*2.)+vec2(uTime*.12,r*5.-uTime*.35));float arm=pow(.5+.5*sin(tw*1.+n*5.5),2.2);float s=sst(-.75,.75,q.x/${12.1.toFixed(2)}+(n-.5)*.7);vec3 L=vec3(1.5,.92,.34),C=vec3(.42,1.05,1.7),D=vec3(1.75,.26,.10);vec3 c=s<.5?mix(L,C,sst(.12,.5,s)):mix(C,D,sst(.5,.88,s));float core=exp(-r*r*9.);float rim=sst(.80,1.,r);float v=arm*(.20+.55*(1.-r))+n*.13+rim*.55;float k=uOpen;c=c*v*.36+vec3(.6,1.05,1.4)*core*(.40+.14*sin(uTime*2.));float al=clamp((.40+.45*arm+core)*sst(1.02,.97,r),0.,1.)*k;o=vec4(c*k*(.55+.6*uPower),al*.78);}`,{uOpen:{value:1}},{over:!0}),n=new Se(new Ci(12.1*2.05,12.1*2.05),e);return n.position.set(i[0],i[1],i[2]),n.renderOrder=20,n}function yl(i,t,e,n,s,r,a=1){let o=_l("in vec3 position;in vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix,modelMatrix;out vec2 u;out float f;uniform vec3 uCam;void main(){u=uv;vec4 w=modelMatrix*vec4(position,1.);vec3 n=normalize(vec3(position.x,0.,position.z));vec3 v=uCam-w.xyz;v.y=0.;f=clamp(abs(dot(n,normalize(v+vec3(1e-4)))),.001,1.);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","in vec2 u;in float f;uniform float uTime,uK;uniform vec3 uCol;void main(){vec2 q=vec2(floor(u.x*28.)/28.,floor(u.y*140.)/140.);float n=vn(vec2(q.x*28.,q.y*36.-uTime*7.));float n2=vn(vec2(q.x*14.+3.,q.y*12.-uTime*3.5));float a=pow(clamp(f,0.,1.),2.2)*(.35+.9*n*n2+.25*n)*sst(1.,.62,u.y)*sst(0.,.015,u.y);o=vec4(uCol*a*uK,0.);}",{uK:{value:a},uCol:{value:new Pt(...r)}}),l=new Se(new Mr(s,s,n-e,28,1,!0),o);return l.position.set(i,(e+n)/2,t),l.renderOrder=22,l}function zd(i,t,e){let n=new Ke,s=new Float32Array(i*4),r=new Float32Array(i);for(let l=0;l<i;l++){for(let f=0;f<4;f++)s[l*4+f]=Math.random();let c=l/i;r[l]=c<.42?0:c<.8?1:2}n.setAttribute("position",new we(new Float32Array(i*3),3)),n.setAttribute("s",new we(s,4)),n.setAttribute("k",new we(r,1));let a=_l(`in vec3 position;in vec4 s;in float k;uniform mat4 viewMatrix,projectionMatrix;uniform vec3 uCam,uGate;uniform float uTime,uPx,uPower;out vec4 vC;void main(){vec3 P;float a=1.;vec3 c;float sz=1.;float t=uTime*(.6+.8*s.w);
  if(k<1.5){vec3 B=vec3(58.,34.,58.);vec3 v=k<.5?vec3(.55,-.95,.35):vec3(-.25,1.5,.2);vec3 p=s.xyz*B+v*t+vec3(sin(t*.9+s.x*40.),sin(t*.5+s.y*30.)*.3,cos(t*.7+s.z*50.))*1.3;P=mod(p-uCam,B)-B*.5+uCam;float d=P.x;if(k<.5){a=sst(5.,-7.,d);float f=.55+.45*sin(t*3.+s.x*60.);c=mix(vec3(.95,.45,.66),vec3(1.1,.78,.9),s.y)*(.5+.5*f);sz=.13+.09*s.w;}else{a=sst(-4.,7.,d);float f=.4+.6*abs(sin(t*4.+s.y*70.));c=mix(vec3(2.6,.55,.10),vec3(3.2,1.5,.4),s.z)*f*1.2;sz=.06+.09*s.w*s.w;}a*=sst(.5,3.,P.y-5.);}
  else{float y=fract(s.y+uTime*(.025+.05*s.w));float an=s.x*6.283+uTime*(.35+.5*s.w)+y*7.;float r=mix(17.,1.2,pow(y,.65))*(.55+.6*s.z);P=vec3(uGate.x+cos(an)*r,9.+y*74.,uGate.z+sin(an)*r*.75);c=vec3(.7,1.5,2.3)*(1.+s.z);a=sst(0.,.08,y)*sst(1.,.75,y)*uPower;sz=.10+.14*s.w;}
  vec4 mv=viewMatrix*vec4(P,1.);gl_Position=projectionMatrix*mv;float D=-mv.z;gl_PointSize=clamp(uPx*sz/max(D,.3),1.,26.);a*=sst(.6,2.4,D)*sst(70.,42.,k<1.5?D:0.);vC=vec4(c,a);}`,"in vec4 vC;void main(){if(vC.a<.02)discard;o=vec4(vC.rgb*vC.a,vC.a*.35);}",{uPx:{value:900}},{over:!0}),o=new vr(n,a);return o.frustumCulled=!1,o.renderOrder=30,o}function bh(i,t,e,n=1){let s=_l("in vec3 position;in vec2 uv;uniform mat4 modelViewMatrix,projectionMatrix;out vec2 u;void main(){u=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}","in vec2 u;uniform sampler2D tC;uniform vec3 uCol;uniform float uK,uRev;void main(){vec4 t=texture(tC,u);float l=max(t.r,max(t.g,t.b))*t.a;float d=length(u-.5)*2.;float rv=sst(uRev*1.15,uRev*1.15-.12,d);o=vec4(uCol*l*uK*rv,0.);}",{tC:{value:i},uCol:{value:new Pt(...e)},uK:{value:n},uRev:{value:1}}),r=new Se(new Ci(t*2,t*2),s);return r.renderOrder=21,r}var Ml={};iu(Ml,{chest:()=>Eh,column:()=>Ch,dragon:()=>E_,emblem:()=>C_,extrude:()=>Ah,flower:()=>A_,hero:()=>wh,phoenix:()=>T_,rnd:()=>mn,scatter:()=>Ih,snow:()=>Rh,title:()=>Th,tornado:()=>R_,wings:()=>w_});var Ht=i=>[parseInt(i.slice(1,3),16)/255,parseInt(i.slice(3,5),16)/255,parseInt(i.slice(5,7),16)/255],ke=(i,t,e)=>[i[0]+(t[0]-i[0])*e,i[1]+(t[1]-i[1])*e,i[2]+(t[2]-i[2])*e],cn=(i,t)=>{t=Math.max(0,Math.min(.9999,t))*(i.length-1);let e=Math.floor(t);return ke(i[e],i[e+1],t-e)},mn=(i=>()=>{i|=0,i=i+1831565813|0;let t=Math.imul(i^i>>>15,1|i);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296})(77),Yr=i=>Object.fromEntries(Object.entries(i).map(([t,e])=>[t,Ht(e)])),gn=class{constructor(t){this.cell=t,this.v=[],this.m=new Map}k(t,e,n,s){return((t+512)*1024+(e+512))*1024+(n+512)+s*4294967296}set(t,e,n,s,r=0,a=0){t=Math.round(t),e=Math.round(e),n=Math.round(n);let o=this.k(t,e,n,a),l=this.m.get(o),c={x:t,y:e,z:n,c:s,e:r,p:a,s:1};return l!==void 0?this.v[l]=c:(this.m.set(o,this.v.length),this.v.push(c)),c}has(t,e,n,s=0){return this.m.has(this.k(t,e,n,s))}pack(){let t=[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]],e=this.v.filter(n=>!t.every(s=>this.has(n.x+s[0],n.y+s[1],n.z+s[2],n.p)));for(let n of e){let s=0;for(let r=0;r<8;r++){let a=r&1?1:-1,o=r&2?1:-1,l=r&4?1:-1,c=0;this.has(n.x+a,n.y+o,n.z,n.p)&&c++,this.has(n.x+a,n.y,n.z+l,n.p)&&c++,this.has(n.x,n.y+o,n.z+l,n.p)&&c++,this.has(n.x+a,n.y+o,n.z+l,n.p)&&(c+=.6),s+=Math.min(3,Math.round(c))*Math.pow(4,r)}n.ao=s}return{cell:this.cell,v:e}}};function wh(i={}){let t=new gn(.0875),e=Yr({sk:"#eab893",sk2:"#d79b76",hair:"#2c2146",hair2:"#4a3a78",hair3:"#6d58a8",w:"#ffffff",rb:"#2c3488",rb2:"#1f2464",rb3:"#4656c0",go:"#f4bc40",go2:"#b97a1c",cy:"#9ff0ff",st:"#a4adbf",st2:"#dfe5f0",st3:"#626b80",cr:"#a01e2a",cr2:"#6a121c",cr3:"#d23a40",le:"#5a3a26",bk:"#20202c",re:"#ff5a3a"}),n=i.rank,s=i.lv||0;if(n){let h=Ht(n.a),u=Ht(n.b),p=[.02,.02,.05];e.rb=ke(h,p,.3),e.rb2=ke(h,p,.55),e.rb3=u,e.cr=ke(h,p,.3),e.cr2=ke(h,p,.6),e.cr3=u,e.re=u}let r=(h,u,p,x,g,m,_,b)=>{for(let T=x;T<=g;T++)for(let E=m;E<=_;E++)for(let w=u;w<=p;w++){if(!(w===u||w===p||T===x||T===g||E===m||E===_))continue;let M=b(w,T,E);M&&t.set(w,T,E,Array.isArray(M[0])?M[0]:M,Array.isArray(M[0])?M[1]:0,h)}},a=(h,u,p)=>{let x=Math.sin(h*12.9898+u*78.233+p*37.719)*43758.5453;return x-Math.floor(x)},o=(h,u,p,x,g=.1)=>{let m=1-g/2+g*a(u,p,x);return[h[0]*m,h[1]*m,h[2]*m]},l=i.kind==="mage"?()=>!0:i.kind==="warrior"?()=>!1:h=>h<0,c=["HHHHHHHH","HHHHHHHH","HHHsHHsH","HssssssH","sWCssAWs","ssssssss","sssmmsss","ssssssss"];r(1,-4,3,24,31,-4,3,(h,u,p)=>{let x=31-u,g=h+4;if(p===3){let m=c[x][g];return m==="H"?o(a(h,u,1)>.6?e.hair2:e.hair,h,u,p):m==="W"?[e.w,0]:m==="C"?[l(h)?Ht("#1f9dff"):e.re,.45]:m==="A"?[l(h)?Ht("#1f9dff"):e.re,.45]:o(m==="m"?e.sk2:e.sk,h,u,p,.05)}return u===24?o(e.sk2,h,u,p,.05):(h===-4||h===3)&&p>0&&u<28?o(e.sk,h,u,p,.05):u<26&&p<2&&p>-3?o(e.sk2,h,u,p,.05):o(a(h,u,p)>.7?e.hair2:e.hair,h,u,p)});for(let h=-5;h<=4;h++)for(let u=-5;u<=4;u++)for(let p=26;p<=33;p++){let x=h===-5||h===4,g=u===-5||u===4,m=p>=32;if(!(x||g||m))continue;let _=a(h*3,p*2,u*5);if(m){let b=Math.hypot(h+.5,u+.5);(p===32&&b<5.2&&_<.86||p===33&&b<3.6&&_<.5)&&t.set(h,p,u,o(_>.55?e.hair3:e.hair2,h,p,u),0,1);continue}if(u===4){p>=29&&_<(p===29?.42:.78)&&!(p===29&&(h===-3||h===2))&&t.set(h,p,u,o(_>.5?e.hair2:e.hair,h,p,u),0,1);continue}(u===-5||x&&u<2)&&p>27-(u===-5?2:0)+_*2.4&&t.set(h,p,u,o(_>.6?e.hair3:e.hair,h,p,u),0,1)}for(let[h,u,p]of[[-2,34,0],[-1,34,1],[1,34,-1],[2,33,3],[-4,33,2],[3,33,-2],[-5,30,-6],[-3,29,-6],[0,30,-6],[2,28,-6],[4,31,-5],[5,30,-1],[-6,30,0]])t.set(h,u,p,e.hair3,0,1);for(let h=-4;h<=3;h++)t.set(h,30,4,h===-1||h===0?e.cy:e.go,h===-1||h===0?.7:.05,1);r(0,-4,3,12,23,-2,1,(h,u,p)=>{let x=l(h),g=p===1;return g&&(h===-1||h===0)&&(u===19||u===20)?[e.cy,.9]:u===13||u===14?u===14&&g&&(h===-1||h===0)?[e.go,.15]:o(x?e.go2:e.le,h,u,p):x?g&&h===-1?o(e.go,h,u,p):g&&(h===-3&&u===21||h===-3&&u===17||h===-2&&u===16)?[e.cy,1]:u===23?o(e.go,h,u,p):o(u%5===0?e.rb3:a(h,u,p)>.55?e.rb:e.rb2,h,u,p,.16):u<13?o(e.cr,h,u,p):u<17?o(u===16?e.go2:e.cr,h,u,p):g&&h===0?o(e.go,h,u,p):u===23?o(e.st2,h,u,p):o((h+u)%4===0?e.st2:a(h,u,p)>.5?e.st:e.st3,h,u,p,.12)});for(let h=1;h<=3;h++)for(let u=18;u<=22;u++)!l(h)&&!(h===3&&u===18)&&t.set(h,u,2,o(u===22||h===1?e.st2:e.st,h,u,2),0,0);for(let h=-4;h<=-2;h++)for(let u=12;u<=22;u++)l(h)&&(h===-4||u>20)&&t.set(h,u,2,o(h===-4?e.rb:e.rb3,h,u,2,.15),0,0);let f=(h,u,p)=>{let x=u+3;r(h,u,x,12,23,-2,1,(_,b,T)=>p?b<14?o(e.sk,_,b,T,.05):b===14||b===15?b===15?o(e.go,_,b,T):[e.cy,.9]:b===19&&(_+T)%2===0?[e.cy,.7]:o(a(_,b,T)>.5?e.rb:e.rb2,_,b,T,.16):b<17?o(b===16?e.go:b%2?e.st:e.st3,_,b,T):b<20?o(e.cr,_,b,T,.15):o(e.st,_,b,T));let g=u<0?-1:1,m=u<0?u-1:x+1;if(p){for(let _=-3;_<=2;_++)for(let b=14;b<=17;b++)(b===14||Math.abs(_+.5)>2)&&a(m,b,_)<.95&&t.set(m,b,_,o(b===14?e.go:e.rb,m,b,_),0,h);for(let _=u;_<=x;_++)for(let b=14;b<=16;b++)t.set(_,b,2,o(b===14?e.go:e.rb,_,b,2),0,h),t.set(_,b,-3,o(e.rb2,_,b,-3),0,h)}else{for(let _=-3;_<=2;_++)for(let b=20;b<=25;b++){let T=m+(b===23?g:0);b<25&&!(b===20&&Math.abs(_+.5)>2)&&t.set(T,b,_,o(b===20?e.go:b===23?e.st2:e.st,T,b,_),0,h)}for(let _=u;_<=x;_++)for(let b=-3;b<=2;b++){if(b===-3||b===2)for(let T=21;T<=24;T++)t.set(_,T,b,o(T===21?e.go2:T===24?e.st2:e.st,_,T,b),0,h);t.set(_,24,b,o(e.st2,_,24,b),0,h),(b===-1||b===0)&&t.set(_,25,b,o(e.go,_,25,b),0,h)}for(let _=0;_<4;_++)t.set(m+g*Math.min(_,2)*.6,25+_,-1,_>2?e.st2:e.st3,0,h)}};f(2,-8,l(-8)),f(3,4,l(4));let d=(h,u,p)=>{if(r(h,u,u+3,0,11,-2,1,(x,g,m)=>p?g<3?o(g===2?e.go2:e.le,x,g,m):o(g===3?e.go:a(x,g,m)>.5?e.rb:e.rb2,x,g,m,.16):g<4?o(g===3?e.go:e.st3,x,g,m):g<9?o(m===1&&(x===u+1||x===u+2)?e.st2:e.st,x,g,m):o(e.cr2,x,g,m)),p)for(let x=3;x<=11;x++){for(let g=-2;g<=1;g++)t.set(u-(u<0?1:-4),x,g,o(x===3?e.go:e.rb2,u,x,g,.15),0,h);for(let g=u;g<=u+3;g++)x<10&&t.set(g,x,2,o(x===3||g===u+3&&u<0||g===u&&u>=0?e.go:e.rb,g,x,2,.15),0,h)}else for(let x=7;x<=8;x++)for(let g=u;g<=u+3;g++)t.set(g,x,2,o(e.st2,g,x,2),0,h)};d(4,-4,l(-4)),d(5,0,l(3));for(let h=2;h<=23;h++){let u=4+(23-h)*.11;for(let p=-Math.round(u)-1;p<=Math.round(u);p++){let x=(p+u)/(2*u),g=i.kind==="mage"?e.rb:i.kind==="warrior"?e.cr:ke(e.rb,e.cr,Math.max(0,Math.min(1,(x-.35)/.3))),m=h===2||h===3&&a(p,1,1)>.5;h<5&&a(p,0,9)>.4+h*.13||t.set(p,h,-4,o(m?e.go:g,p,h,-4,.18),m?.05:0,6)}}if(i.kind!=="warrior"){for(let h=-6;h<=30;h++)t.set(-7,h+2,1,o(h%6===0?e.go:e.le,0,h,0,.2),0,7),t.set(-6,h+2,1,o(h%6===0?e.go2:e.le,1,h,0,.2),0,7);for(let[h,u]of[[-3,0],[-4,1],[-4,2],[-4,3],[-3,4],[2,0],[3,1],[3,2],[3,3],[2,4]])t.set(-7+h+1,33+u,1,e.go,.1,7);for(let h=0;h<=6;h++){let u=[0,1,2,2,1,1,0][h];for(let p=-u;p<=u;p++)for(let x=-u;x<=u;x++)Math.abs(p)+Math.abs(x)<=u&&t.set(-6.5+p,34+h,1+x,ke(e.cy,e.w,h/8),1.7,7)}}if(s&&S_(t,e,s,i.kind==="mage",o),s>=3)for(let h of[-4,-2,-1,0,1,3])for(let u=0;u<(h===-1||h===0?4:2)+(s>4?1:0);u++)t.set(h,31+u,4,u?e.go:e.go2,.12,1);if(s>=4){let h=s>4?11:9.5;for(let u=0;u<360;u+=3){let p=u/57.3;t.set(Math.cos(p)*h-.5,28+Math.sin(p)*h,-7,u%45<6?e.w:e.rb3,.45,1)}if(s>4)for(let u=0;u<12;u++){let p=u/12*6.283;for(let x=2;x<(u%3?4:7);x++)t.set(Math.cos(p)*(h+x)-.5,28+Math.sin(p)*(h+x),-7,e.go,.35,1)}}if(i.kind!=="mage"){for(let u=0;u<4;u++)t.set(5.5,12+u-2,2,u%2?e.le:e.go2,0,8);t.set(5.5,14,2,e.go,0,8),t.set(5.5,15,2,e.re,1.6,8);for(let u=-3;u<=3;u++)t.set(5.5+u,9,2,e.go,.05,8);t.set(5.5-3,8,2,e.go2,0,8),t.set(5.5+3,8,2,e.go2,0,8);for(let u=0;u<21;u++){let p=u<19?1:0;for(let x=-p;x<=p;x++)t.set(5.5+x,8-u,2,x===0?ke(e.st3,e.re,.25+.35*(u%5===0)):x<0?e.st:e.st2,x===0?.35:0,8)}}return t.pack()}function S_(i,t,e,n,s){let r=Ht("#6b4528"),a=Ht("#8a5d36"),o=(l,c,f,d=2)=>{for(let h=-d-1;h<=d+1;h++){let u=Math.max(0,d-Math.abs(h));for(let p=-u;p<=u;p++)for(let x=-u;x<=u;x++)Math.abs(p)+Math.abs(x)<=u&&i.set(l+p,c+h,f+x,ke(t.rb3,t.w,(h+d+1)/(2*d+2)*.7),.9,0)}};if(e===1){for(let l=-6;l<=5;l++)for(let c=12;c<=20;c++)for(let f=-9;f<=-5;f++)i.set(l,c,f,s(c===17||l===-3||l===2?a:r,l,c,f,.2),0,0);for(let l=-8;l<=7;l++)for(let c=21;c<=24;c++)for(let f=-9;f<=-6;f++)(c===21||c===24)&&(f===-9||f===-6)||i.set(l,c,f,s(Math.abs(l+.5)>5?t.go2:t.rb3,l,c,f,.18),0,0);for(let l=-5;l<=4;l++)for(let c=-4;c<=3;c++)(l===-5||l===4||c===3||c===-4)&&i.set(l,23,c,s(t.rb3,l,1,c,.2),0,0)}if(e===2)if(n){for(let l=-9;l<=8;l++)for(let c=-9;c<=8;c++){let f=Math.hypot(l+.5,c+.5);f<9&&i.set(l,32,c,s(f>7.8?t.go:t.rb,l,1,c,.16),0,1)}for(let l=33;l<=46;l++){let c=(l-33)/13,f=5.2*(1-c)+.6,d=Math.round(c*c*4),h=-Math.round(c*c*3);for(let u=-6;u<=5;u++)for(let p=-6;p<=5;p++)Math.hypot(u+.5,p+.5)<f&&i.set(u+d,l,p+h,s(l<35?t.go:(u*3+l*5+p*7)%17===0?t.cy:l%4===0?t.rb3:t.rb,u,l,p,.16),(u*3+l*5+p*7)%17===0&&l>35?.8:0,1)}}else{for(let l=-6;l<=5;l++)for(let c=-6;c<=5;c++)for(let f=25;f<=34;f++)!(l===-6||l===5||c===-6||c===5||f===34)||c===5&&f<30&&l>-5&&l<4&&!(f===29&&!1)||c>0&&f<27||i.set(l,f,c,s(f===30?t.go:f===34?t.st2:t.st,l,f,c,.14),0,1);for(let l=-9;l<=5;l++)for(let c=35;c<=39-Math.abs(l+1)*.3;c++)for(let f=-1;f<=0;f++)i.set(f,c,l,s(t.cr3,f,c,l,.3),.1,1)}if(e>=3)for(let l of[-1,1])for(let c=0;c<4;c++)for(let f=-3;f<=2;f++)for(let d=0;d<3;d++)i.set(l<0?-9-c:8+c,22+d+Math.round(c*.8),f,s(d===2||c===3?t.go:t.rb3,c,d,f,.2),d===2?.08:0,0);if(e===3&&(o(-13,38,-4),o(12,38,-4),o(-16,28,-5),o(15,28,-5)),e===4)for(let l=0;l<8;l++){let c=l/8*6.283+.39;o(Math.round(Math.cos(c)*16-.5),Math.round(27+Math.sin(c)*16),-8,l%2?1:2)}if(e>=5)for(let l of[-1,1])for(let c=0;c<9;c++){let f=1.28-c*.24,d=23-Math.abs(c-2)*1.5-c*.5;for(let h=3;h<d;h+=.5){let u=h/d,p=u<.9?1:0,x=Math.cos(f)*h,g=25+Math.sin(f)*h-u*u*2;for(let m=-p;m<=p;m++)i.set(l*(x+2)-.5-Math.sin(f)*m*l*.9,g+Math.cos(f)*m*.9,-6-c%2,ke(u<.35?t.go2:t.go,t.w,Math.max(0,u-.45)*1.3),.12+u*.5,0)}}}var kd={R:["######.","#######","##...##","##...##","######.","#####..","##.##..","##..##.","##...##"],E:["#######","#######","##.....","##.....","#####..","#####..","##.....","#######","#######"],B:["######.","#######","##...##","##..##.","######.","##...##","##...##","#######","######."],O:[".#####.","#######","##...##","##...##","##...##","##...##","##...##","#######",".#####."],N:["##...##","###..##","###..##","####.##","##.#.##","##.####","##..###","##..###","##...##"],W:["##.....##","##.....##","##..#..##","##..#..##","##.###.##","##.###.##","####.####","###...###","##.....##"],I:["####","####",".##.",".##.",".##.",".##.",".##.","####","####"],Z:["#######","#######","....##.","...##..","..##...",".##....","##.....","#######","#######"]};function Th(i){let t=new gn(1),e=0,n=11,s=i.map(h=>{let u=0;for(let p of h)u+=kd[p][0].length+1;return u--,e=Math.max(e,u),u}),r=Ht("#ffc34d"),a=Ht("#f4fbff"),o=Ht("#a9ecff"),l=Ht("#ff4a2e"),c=Ht("#ff9a5a"),f=i.length*n-2;i.forEach((h,u)=>{let p=-s[u]/2,x=0;for(let g of h){let m=kd[g];for(let _=0;_<9;_++)for(let b=0;b<m[_].length;b++)if(m[_][b]==="#"){let T=p+b,E=f-(u*n+_)-1,w=(T+s[u]/2)/s[u],v=cn([r,ke(r,a,.65),a,o,a,ke(c,a,.35),l],w),M=1.04-.3*(_/9);v=[v[0]*M,v[1]*M,v[2]*M];for(let I=0;I<3;I++){let R=!m[_-1]||m[_-1][b]!=="#",D=!m[_+1]||m[_+1][b]!=="#",U=R?1:D?.62:.82,L=t.set(T,E,-I,I?[v[0]*.3,v[1]*.3,v[2]*.36]:[v[0]*U,v[1]*U,v[2]*U],I?0:R?.52:.24,0);L.li=x}}p+=m[0].length+1,x++}});let d=t.pack();return d.w=e,d.h=f,d}var Ue=[9,13];function Hd(i,t,e,n,s={}){let r=s.sc||1,a=s.e||.1,o=s.te||0,l=t>0?3:2,c=(h,u,p,x,g)=>i.set(t*(h*r+2.2),u*r,p+Math.abs(h)*.07,x,g,l),f=(h,u,p,x,g,m,_,b)=>{for(let T=0;T<=x;T+=.55){let E=T/x,w=p-E*E*.16,v=h+Math.cos(w)*T,M=u+Math.sin(w)*T,I=g*(E>.8?Math.sqrt(Math.max(0,(1-E)/.2)):.82+.18*E);for(let R=-I;R<=I;R+=.75){let D=v-Math.sin(w)*R,U=M+Math.cos(w)*R,L=cn(e,_+(1-E)*.22+(Math.abs(R)<.4?.16:R>0?.05:-.07)+b%2*.06);E>.8&&(L=ke(L,n,(E-.8)/.2*.45)),c(D,U,m,L,a+o*Math.max(0,(E-.62)/.38))}}},d=8;for(let h=0;h<d;h++){let u=h/(d-1);f(Ue[0]-u*1.5,Ue[1]-u*2.2,1.18-u*2.35,19.5-u*5.5-Math.pow(1-u,3)*2,1.15,h%2*.9,.3,h)}for(let h=0;h<8;h++){let u=h/7;f(7.6-u*7.2,10.8-u*9.8,-1.12-u*.3,10.6-u*4.6,1.7,.5,.34,h)}for(let h=0;h<9;h++){let u=h/8;f(9.4-u*.9,12.6-u*1.6,1.1-u*2.1,8.6-u*1.6,1.6,1.6,.5,h)}for(let h=0;h<8;h++){let u=h/7;f(8-u*7.6,11.6-u*10.4,-1-u*.34,5.8-u*2.2,1.6,2.2,.54,h)}for(let h=0;h<=70;h++){let u=h/70,p=Ue[0]*u,x=Ue[1]*(u+.16*Math.sin(u*Math.PI));for(let g=-1.4;g<=1.4;g+=.7)for(let m=1;m<=4;m++)c(p-g*.75,x+g*.65,m,cn(e,.78+.1*g),a)}}function b_(i,t,e,n,s){let r=t>0?3:2,a=(h,u,p,x,g)=>i.set(t*(h+2.2),u,p+Math.abs(h)*.07,x,g,r),o=[1.16,.55,-.02,-.58,-1.12],l=[17.5,17.5,16,14,12.5],c=h=>[Ue[0]+Math.cos(o[h])*l[h],Ue[1]+Math.sin(o[h])*l[h]],f=(h,u)=>{let p=c(h),x=-Math.sin(o[h]),g=Math.cos(o[h]),m=Math.sin(u*Math.PI)*1.5;return[Ue[0]+(p[0]-Ue[0])*u+x*m,Ue[1]+(p[1]-Ue[1])*u+g*m]};for(let h=0;h<5;h++)for(let u=0;u<=1;u+=.026)for(let p=0;p<=1;p+=.032){let x=f(h,u),g=h<4?f(h+1,u):[Ue[0]*(1-u)*(1-u*.15)+.2,Ue[1]*(1-u)-2.5*u],m=Math.sin(p*Math.PI)*(h<4?.27:.2),_=u*(1-m*Math.pow(u,2.2)),b=f(h,_),T=h<4?f(h+1,_):[Ue[0]*(1-_)+.2,Ue[1]*(1-_)-2.5*_],E=b[0]+(T[0]-b[0])*p,w=b[1]+(T[1]-b[1])*p,v=Math.sin(p*Math.PI),M=(Math.floor(u*22)+Math.floor(p*9))%7===0?-.12:0;a(E,w,.6+v*.8,cn(e,.16+.5*_+.2*v+M),.05+.55*Math.pow(_,4)*v)}let d=(h,u)=>{for(let p=0;p<=1;p+=.02){let x=h(p),g=u*(1-p*.55);for(let m=-g;m<=g;m+=.7)for(let _=1;_<=3;_++)a(x[0]+m*.7,x[1]+m*.7,_,_===3&&m>0?ke(n,[1,1,1],.13):n,.01)}};for(let h=0;h<5;h++)d(u=>f(h,u),.85);d(h=>[Ue[0]*h,Ue[1]*(h+.16*Math.sin(h*Math.PI))],1.7);for(let h=0;h<6;h++)a(Ue[0]-.2+h*.3,Ue[1]+1.5+h*.9,2.5,s,.25);for(let h=0;h<5;h++){let u=c(h);for(let p=0;p<3;p++)a(u[0]+Math.cos(o[h])*p*.8,u[1]+Math.sin(o[h])*p*.8,2,s,.3)}}function w_(){let i=new gn(.34),t=Yr({a:"#a27a3e",b:"#d8bf8e",c:"#efe3c8",d:"#fffaf0",t:"#ffc04a",m1:"#23060b",m2:"#5a0d16",m3:"#a81a22",m4:"#ff5a26",bo:"#1d141b",cl:"#ffb14a"});Hd(i,-1,[t.a,t.b,t.c,t.d],t.t,{e:.04,te:.45}),b_(i,1,[t.m1,t.m2,t.m3,t.m4],t.bo,t.cl);let e=Ht("#ffd98a"),n=Ht("#ffffff"),s=Ht("#ff4a2e"),r=Ht("#bff4ff");for(let a=-5;a<=5;a++)for(let o=-6;o<=6;o++)for(let l=-2;l<=2;l++){let c=a/4.6,f=(o+.3)/4.8,d=l/3;c*c+Math.pow(f*1.08-Math.sqrt(Math.abs(c))*.72,2)+d*d<.95&&i.set(a,o+3,l+3,Math.abs(a)<1?r:a<0?ke(e,n,.25):s,Math.abs(a)<1?1.5:.55,1)}return i.pack()}function T_(){let i=new gn(.34),t=[Ht("#b3200a"),Ht("#ff5a12"),Ht("#ff9a22"),Ht("#ffd45a")],e=Ht("#fff0b0");for(let n of[-1,1])Hd(i,n,t,e,{e:.1,te:.35,sc:.86});for(let n=-7;n<=7;n++){let s=n<3?3.2*Math.sqrt(1-Math.pow((n+1)/7.2,2)||0):2.2*(1-(n-3)/9);for(let r=-4;r<=4;r++)for(let a=-3;a<=3;a++)Math.hypot(r,a*1.1)<=s&&i.set(r,n,a+1,cn(t,.15+(n+7)/20+(a>1?.15:0)),.16,1)}for(let n=-2;n<=2;n++)for(let s=8;s<=12;s++)for(let r=-1;r<=3;r++)Math.hypot(n,s-10,r-1)<2.5&&i.set(n,s,r+1,cn(t,.55+.06*(s-8)),.2,1);i.set(-1,10,5,Ht("#ffffff"),2.4,1),i.set(1,10,5,Ht("#ffffff"),2.4,1);for(let n=0;n<3;n++)i.set(0,9-n*.4,5+n,Ht("#7a2a08"),.2,1);for(let[n,s]of[[0,0],[-1,1],[1,1]])for(let r=0;r<5-s*2;r++)i.set(n*(1+r*.4),13+r,1-r,e,1,1);for(let n of[-1,-.5,0,.5,1])for(let s=0;s<20-Math.abs(n)*5;s++){let r=s>13-Math.abs(n)*4?1.6:.8;for(let a=-r;a<=r;a+=.8)i.set(n*(2+s*.62)+a,-7-s*.86,-1-s*.12,cn(t,.05+s/24),.12+(s>13?.35:0),4)}return i.pack()}function E_(){let i=new gn(.34),t=[Ht("#0c3a9a"),Ht("#1f6fe0"),Ht("#4aa6ff"),Ht("#a8e2ff"),Ht("#ffffff")],e=a=>{let o=a*Math.PI*3.3+.4,l=16-7*a;return[Math.cos(o)*l,-13+a*31+Math.sin(a*9)*1.2,Math.sin(o)*l*.62]},n=230;for(let a=0;a<=n;a++){let o=a/n,l=e(o),c=e(Math.min(1,o+.01)),f=[c[0]-l[0],c[1]-l[1],c[2]-l[2]],d=Math.hypot(...f)||1;f.forEach((m,_)=>f[_]=m/d);let h=(o<.25?.7+o*7.2:2.5)*(o>.93?1.05:1),u=[-f[2],0,f[0]],p=Math.hypot(...u)||1;u=u.map(m=>m/p);let x=[f[1]*u[2]-f[2]*u[1],f[2]*u[0]-f[0]*u[2],f[0]*u[1]-f[1]*u[0]],g=Math.ceil(h*6);for(let m=0;m<g;m++){let _=m/g*6.283,b=l[0]+(u[0]*Math.cos(_)+x[0]*Math.sin(_))*h,T=l[1]+(u[1]*Math.cos(_)+x[1]*Math.sin(_))*h,E=l[2]+(u[2]*Math.cos(_)+x[2]*Math.sin(_))*h,w=x[1]*Math.sin(_);i.set(b,T,E,cn(t,.22+.18*Math.sin(a*.9)+(w<-.5?.5:w>.6?-.1:.15)),w<-.5?.12:.06,1)}if(a%7===0&&o>.08)for(let m=0;m<3;m++)i.set(l[0]+(x[1]>0?1:-1)*x[0]*(h+1+m),l[1]+Math.abs(x[1])*(h+1+m),l[2]+(x[1]>0?1:-1)*x[2]*(h+1+m),t[3],.2,1)}let s=e(1),r=(a,o,l,c,f)=>i.set(s[0]+a,s[1]+o,s[2]+l,c,f,1);for(let a=-3;a<=3;a++)for(let o=-2;o<=3;o++)for(let l=-2;l<=6;l++){let c=l>2?2:3;Math.abs(a)<=c&&!(o>1&&l>3)&&!(o===-1&&l>2)&&r(a,o+1,l,cn(t,o<-1?.75:.35+.1*(a+l&1)),.25)}for(let a of[-1,1]){r(a*3,3,3,Ht("#ffffff"),2.6),r(a*2,3,4,Ht("#ffe28a"),2);for(let o=0;o<8;o++)r(a*(2+o*.35),5+o*.55,-1-o*.95,t[4],.6),r(a*(2+o*.7),0+Math.sin(o*.9)*1.1,6+o*.35,t[3],.6)}return i.pack()}function A_(){let i=new gn(.34),t=Yr({p1:"#c92f6b",p2:"#ef5a92",p3:"#ff93bb",p4:"#ffc9de",y1:"#e8a020",y2:"#ffcf4a",y3:"#ffe58a",g1:"#2f7a34",g2:"#4fa648",g3:"#86d06a",k:"#4a2408",b:"#ff8a7a"});for(let s=0;s<8;s++){let r=s/8*6.283+.39;for(let a=4;a<=13.5;a+=.5)for(let o=-3.7;o<=3.7;o+=.6){let l=(a-4)/9.5,c=3.7*Math.sqrt(Math.max(0,1-Math.pow((l-.52)/.56,2)));if(Math.abs(o)>c)continue;let f=Math.cos(r)*a-Math.sin(r)*o,d=Math.sin(r)*a+Math.cos(r)*o,h=Math.abs(o)>c-.9||l>.88;for(let u=0;u<2;u++)i.set(f,d+10,u+l*1.8-s%2*.8,h?t.p4:cn([t.p1,t.p2,t.p3],l*.9+.1*(1-Math.abs(o)/4)),.16,1)}}for(let s=-6;s<=6;s++)for(let r=-6;r<=6;r++)for(let a=0;a<=4;a++){let o=Math.hypot(s,r);if(o*o/36+a*a/20<1.02){let l=a>=3&&Math.abs(Math.abs(s)-2.5)<.8&&r>=1&&r<=3,c=-2+Math.abs(s)*.42;i.set(s,r+10,a+1,cn([t.y1,t.y2,t.y3],.9-o/7),.22,1)}}let e=(s,r)=>{for(let a=6;a>=0;a--)if(i.has(s,r,a,1))return a;return 0},n=(s,r,a,o)=>i.set(s,r,e(s,r)+1,a,o,1);for(let s of[-1,1]){for(let r=11;r<=13;r++)for(let a=2;a<=3;a++)n(s*a,r,t.k,0);n(s*(s>0?3:2),13,Ht("#ffffff"),.9),n(s*4,10,t.b,.2),n(s*5,10,t.b,.2)}for(let s=-3;s<=3;s++)n(s,8+(Math.abs(s)===3?1:0)+(Math.abs(s)<2?-1:0),t.k,0);for(let s=-16;s<=3;s++){let r=Math.sin((s+16)*.17)*1.6-.2;for(let a=-1;a<=1;a++)for(let o=-1;o<=1;o++)Math.abs(a)+Math.abs(o)<2&&i.set(r+a,s,o-1,cn([t.g1,t.g2,t.g3],(s+16)/22+(a>0?.2:0)),.05,4)}for(let s of[-1,1])for(let r=0;r<=11;r+=.5){let a=2.6*Math.sin(Math.PI*Math.min(1,r/11));for(let o=-a;o<=a;o+=.6)i.set(s*(1+r*.92),-10+(s>0?3:0)+r*.55+o*.8-Math.pow(r/11,2)*3,-1+r*.12,Math.abs(o)<.5?t.g3:cn([t.g1,t.g2,t.g3],.3+r/16),.06,4)}for(let s=-6;s<=6;s++)for(let r=-5;r<=5;r++)for(let a=0;a<3;a++)Math.hypot(s,r*1.15)+a*-.9+mn()*1.1<5.6-(2-a)*1.4&&i.set(s,-17-(2-a),r-1,a===2?t.g2:Ht("#7a5236"),0,0);return i.pack()}function R_(){let i=new gn(.34),t=[Ht("#4f86a8"),Ht("#7db4d0"),Ht("#b8dcec"),Ht("#eefaff")];for(let e=0;e<34;e++){let n=e/33,s=1.4+Math.pow(n,1.5)*17,r=-17+n*36,a=Math.floor(s*3.4),o=mn()*6.28;for(let l=0;l<a;l++){let c=l/a*6.283;if(!((c+o+e*.55)%2.1<.42+.3*n))for(let f=0;f<(n>.35?2:1);f++){let d=s+f+Math.sin(c*3+e)*.8;i.set(Math.cos(c)*d,r+Math.sin(c*2+e)*.7,Math.sin(c)*d,cn(t,.9*mn()),.04,5)}}}for(let e=0;e<150;e++){let n=mn(),s=4+n*19,r=mn()*6.28;i.set(Math.cos(r)*s,-17+n*36,Math.sin(r)*s,mn()<.4?Ht("#5aa64d"):Ht("#8f8a96"),0,5)}return i.pack()}function Eh(){let i=new gn(.4),t=Yr({w1:"#3a2140",w2:"#54305c",w3:"#6e4278",g:"#f4bc40",g2:"#b97a1c",cy:"#a8f0ff",v:"#b07cff"}),e=(s,r,a)=>{let o=Math.sin(s*12.9+r*78.2+a*37.7)*43758.5;return o-Math.floor(o)},n=(s,r,a,o)=>{for(let l=r;l<=a;l++)for(let c=-10;c<=10;c++)for(let f=-7;f<=7;f++){let d=o?Math.max(0,l-r-2)*.9:0;if(Math.abs(f)>7-Math.max(0,d-1)*1)continue;let h=Math.abs(c)===10,u=Math.abs(f)===7||o&&Math.abs(f)>7-Math.max(0,d-1)-1,p=l===r||l===a;if(!(h||u||p))continue;let x=h&&u||(u||p)&&Math.abs(c)===6||l===r&&(h||u)||l===a&&(h||u)&&!o;i.set(c,l,f,x?e(c,l,f)>.5?t.g:t.g2:[t.w1,t.w2,t.w3][Math.floor(e(c,Math.floor(l/2),f)*3)],x?.06:0,s)}};n(0,-9,1,!1),n(1,2,9,!0);for(let s=-9;s<=9;s++)for(let r=-6;r<=6;r++)i.set(s,0,r,ke(t.cy,t.v,Math.min(1,Math.hypot(s,r)/9)),1.6,0);for(let s=-2;s<=2;s++)for(let r=-3;r<=4;r++)Math.abs(s)+Math.abs(r-.5)<4.6&&i.set(s,r,8,Math.abs(s)<2&&Math.abs(r-.5)<2?t.cy:t.g,Math.abs(s)<2&&Math.abs(r-.5)<2?1.8:.1,1);return i.pack()}function C_(){let i=new gn(.36),t=Yr({b1:"#1f3f8a",b2:"#2e5cc0",b3:"#5a8af0",g:"#f4bc40",g2:"#b97a1c",st:"#dfe5f0",st2:"#98a2b8",le:"#5a3a26",cy:"#a8f0ff",r:"#c2303a",r2:"#7a1620"}),e=(s,r)=>{if(r>9)return!1;let a=r>-2?10:10*Math.sqrt(Math.max(0,1-Math.pow((-2-r)/12.5,1.7)));return Math.abs(s)<=a&&r>=-14.5};for(let s=-11;s<=11;s++)for(let r=-15;r<=9;r++)if(e(s,r)){let a=!e(s-1.6,r)||!e(s+1.6,r)||!e(s,r-1.6)||r>7,o=Math.round(2-Math.pow(Math.abs(s)/7,2));for(let l=0;l<2;l++)i.set(s,r,o-l,a?s+r&1?t.g:t.g2:s<0?(s+r)%5===0?t.b3:t.b2:(s-r)%5===0?Ht("#e0525a"):t.r,a?.08:.04,1);Math.abs(s)<1&&!a&&i.set(s,r,o+1,t.g,.1,1)}let n=(s,r)=>{let a=Math.hypot(s,r),o=Math.atan2(r,s);return a<2.2+2.9*Math.pow(Math.abs(Math.cos(o*2)),7)};for(let s=-6;s<=6;s++)for(let r=-6;r<=6;r++)if(n(s,r))for(let a=0;a<2;a++)i.set(s,r-1,4+a,Math.hypot(s,r)<1.5?Ht("#ffffff"):t.cy,.35,1);for(let s=-19;s<=19;s+=.5){let r=s;for(let a=-1;a<=1;a++)i.set(r*.72-a*.7,r*.72+a*.7,-2,r<-12?t.le:a===0?t.st2:t.st,r<-12?0:.15,2);if(Math.abs(r+12)<.3)for(let a=-4;a<=4;a++)i.set(r*.72-a*.7,r*.72+a*.7,-2,t.g,.1,2);for(let a=0;a<=1;a++)i.set(-r*.72-a*.7,r*.72-a*.7,-3,(r|0)%5===0?t.g:t.le,0,3)}for(let s=-3;s<=3;s++)for(let r=-3;r<=3;r++)for(let a=-2;a<=2;a++)Math.abs(s)+Math.abs(r)+Math.abs(a)<4&&i.set(-15+s,15+r,-3+a,t.cy,.6,3);return i.set(14.4,14.4,-2,t.st,.3,2),i.pack()}function Ah(i,t,e,n){let s=new gn(1/t*2),r=n&&Ht(n);for(let a=0;a<e;a++)for(let o=0;o<t;o++){let l=(a*t+o)*4;if(i[l+3]<110)continue;let c=[i[l]/255,i[l+1]/255,i[l+2]/255];if(r){let d=.3*c[0]+.59*c[1]+.11*c[2];c=ke(c,[Math.min(1,r[0]*d*1.7),Math.min(1,r[1]*d*1.7),Math.min(1,r[2]*d*1.7)],.72)}let f=t>20?3:2;for(let d=0;d<f;d++)s.set(o-t/2,e/2-a,d-1,c,.05,0)}return s.pack()}function Rh(i){let t=new gn(.1),e=Ht("#2a7fd0"),n=Ht("#5ab8ff"),s=Ht("#f0fbff"),r=Ht("#1a559a"),a=(l,c,f)=>{for(let d=-7;d<=7;d++)for(let h=-7;h<=7;h++){let u=Math.hypot(d,h);if(u>7.4)continue;let p=(Math.abs(d)<.6||Math.abs(h)<.6||Math.abs(Math.abs(d)-Math.abs(h))<.6)&&u<5.6,x=Math.abs(d)===4&&Math.abs(h)===1||Math.abs(h)===4&&Math.abs(d)===1;for(let g=0;g<2;g++)t.set(l+d,c+h,f+g,u>6.2?d+h<0?n:r:p||x?s:e,p||x?.35:.04,0)}},o=[[0,0,0],[-7,-5,-3],[7,-5,-3],[-3,7,-5],[9,5,-6],[-11,3,-6],[0,-10,-5]];for(let l=Math.min(i,o.length)-1;l>=0;l--)a(...o[l]);return t.pack()}function Ch(i){let t=[];for(let e=0;e<i;e++){let n=mn()*6.283,s=mn()*150-20,r=16+mn()*70;t.push({x:Math.cos(n)*r,y:s,z:Math.sin(n)*r,c:[.6,.85,1],e:1,p:0,s:.55,ao:0})}return{cell:.0875,v:t}}function Ih(i){let t=[];for(let e=0;e<i;e++)t.push({x:(mn()-.5)*140,y:(mn()-.5)*60+10,z:-mn()*60,c:[.8,.9,1],e:1,p:0,s:.6,ao:0});return{cell:1,v:t}}var Sl=(()=>{let i=[],t=[],e=[],n=[];return[[1,0,0],[-1,0,0],[0,1,0],[0,-1,0],[0,0,1],[0,0,-1]].forEach((r,a)=>{let o=r[0]?[0,0,-r[0]]:[r[1]?1:r[2],0,0],l=[r[1]*o[2]-r[2]*o[1],r[2]*o[0]-r[0]*o[2],r[0]*o[1]-r[1]*o[0]];for(let[c,f]of[[-1,-1],[1,-1],[1,1],[-1,1]]){let d=[0,1,2].map(h=>(r[h]+o[h]*c+l[h]*f)*.5);i.push(...d),t.push(...r),e.push((d[0]>0?1:0)+(d[1]>0?2:0)+(d[2]>0?4:0))}n.push(a*4,a*4+1,a*4+2,a*4,a*4+2,a*4+3)}),{p:i,n:t,c:e,ix:n}})(),I_=`precision highp float;precision highp int;
in vec3 position,normal;in float cid;
in vec4 pA,cA,pB,cB;in vec4 mA,mB; // p: xyz+\u0447\u0430\u0441\u0442\u044C, c: rgb+\u0441\u0432\u0435\u0447\u0435\u043D\u0438\u0435, m: \u0437\u0430\u0442\u0435\u043D\u0435\u043D\u0438\u0435, \u0441\u043B\u0443\u0447\u0430\u0439\u043D\u043E\u0435, \u043F\u043E\u0440\u044F\u0434\u043E\u043A, \u0440\u0430\u0437\u043C\u0435\u0440
uniform vec3 uCam;uniform mat4 viewMatrix,projectionMatrix;uniform mat4 uPartA[9],uPartB[9];uniform mat4 uMA,uMB;uniform float uMix,uTime,uKA,uKB,uSpread,uChaos,uVisA,uVisB,uCellA,uCellB,uOpen;uniform vec3 uVia;
out vec3 vC,vN,vP;out float vE,vA,vHot;
${Fi}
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
 gl_Position=projectionMatrix*viewMatrix*vec4(P,1.);if(sc<.0005)gl_Position=vec4(2.,2.,2.,1.);}`,P_=`precision highp float;in vec3 vC,vN,vP;in float vE,vA,vHot;uniform vec3 uCam,uKey,uFill,uRimL,uRimR,uHot;uniform float uPower,uGlow,uFade,uOut;out vec4 o;
void main(){vec3 n=normalize(vN);vec3 v=normalize(uCam-vP);vec3 al=vC*vC;
 float kd=max(0.,dot(n,normalize(vec3(-.35,.75,.75))));float side=smoothstep(-.6,.6,n.x);
 vec3 li=uFill*(.62+.38*n.y)+uKey*kd;float rim=pow(1.-max(0.,dot(n,v)),2.6);
 vec3 rl=mix(uRimL,uRimR,side);li+=rl*(max(0.,-n.x)*(1.-side)+max(0.,n.x)*side)*.55;
 vec3 c=al*li*vA*vA+al*rl*rim*.8+al*max(0.,-n.z)*vec3(.5,1.1,1.6)*uPower*.8;
 c+=al*vE*1.25*uGlow;c=mix(c,uHot*(.55+.8*al),clamp(vHot*1.15,0.,1.)*.62);if(uOut>.5){c=c/(1.+c*.28);c=pow(clamp(c,0.,1.),vec3(1./2.2));}o=vec4(c*uFade,1.);}`,bl={static:0,wings:1,dragon:2,flower:3,tornado:4,chest:5},as=class{constructor(t,e={}){this.max=t;let n=this.g=new Ji;n.setAttribute("position",new Pe(Sl.p,3)),n.setAttribute("normal",new Pe(Sl.n,3)),n.setAttribute("cid",new Pe(Sl.c,1)),n.setIndex(Sl.ix),n.instanceCount=t,this.at={};for(let a of["pA","cA","mA","pB","cB","mB"]){let o=new Ai(new Float32Array(t*4),4);o.setUsage(Bc),n.setAttribute(a,o),this.at[a]=o}let s=()=>Array.from({length:9},()=>new ie);this.u={...Te,uPartA:{value:s()},uPartB:{value:s()},uMA:{value:new ie},uMB:{value:new ie},uMix:{value:1},uKA:{value:0},uKB:{value:0},uSpread:{value:1.2},uChaos:{value:3},uVisA:{value:1},uVisB:{value:1},uCellA:{value:1},uCellB:{value:1},uOpen:{value:0},uVia:{value:new G},uKey:{value:new Pt(.78,.8,.9)},uFill:{value:new Pt(.24,.3,.46)},uRimL:{value:new Pt(1.3,.8,.36)},uRimR:{value:new Pt(1.7,.36,.14)},uHot:{value:new Pt(.42,.95,1.5)},uGlow:{value:1},uFade:{value:1},uOut:{value:0}},this.mesh=new Se(n,new an({glslVersion:pn,vertexShader:I_,fragmentShader:P_,uniforms:this.u})),this.mesh.frustumCulled=!1,this.mesh.renderOrder=2,this.rand=new Float32Array(t);let r=1;for(let a=0;a<t;a++)r=r*16807%2147483647,this.rand[a]=r/2147483647;this.dust(0),this.dust(1)}dust(t){this.fill(t,{cell:.09,v:[]},{kind:0})}fill(t,e,n={}){let s=t?"B":"A",r=this.at["p"+s],a=this.at["c"+s],o=this.at["m"+s],l=e.v.length,c=1e9,f=-1e9;for(let h of e.v)h.y<c&&(c=h.y),h.y>f&&(f=h.y);let d=f-c||1;for(let h=0;h<this.max;h++){let u=h<l,p=l?e.v[u?h:h*7919%l]:{x:0,y:0,z:0,c:[1,1,1],e:1,p:0,ao:0};r.array.set([p.x,p.y,p.z,p.p],h*4),a.array.set([p.c[0],p.c[1],p.c[2],p.e],h*4),o.array.set([p.ao||0,this.rand[h],(p.y-c)/d,u?p.s||1:0],h*4)}r.needsUpdate=a.needsUpdate=o.needsUpdate=!0,this.u["uCell"+s].value=e.cell,this.u["uK"+s].value=n.kind||0,this["shape"+s]=e}swap(){for(let e of["p","c","m"])this.at[e+"A"].array.set(this.at[e+"B"].array),this.at[e+"A"].needsUpdate=!0;let t=this.u;t.uCellA.value=t.uCellB.value,t.uKA.value=t.uKB.value,t.uMA.value.copy(t.uMB.value),t.uVisA.value=t.uVisB.value;for(let e=0;e<9;e++)t.uPartA.value[e].copy(t.uPartB.value[e]);this.shapeA=this.shapeB}},Xd=ie;var Vd=new Xd,Gd=new Xd,Wd=new Gn,xi=(i,t,e,n,s,r,a,o)=>(Wd.set(s,r,a,"ZYX"),i.makeRotationFromEuler(Wd),Vd.makeTranslation(t*o,e*o,n*o),Gd.makeTranslation(-t*o,-e*o,-n*o),i.premultiply(Vd).multiply(Gd));function $r(i,t,e,n={}){let s=n.float??1,r=Math.sin(t*1.3),a=Math.sin(t*1.3+1.1),o=n.stand||0;return xi(i[0],0,12,0,.04*r*s,0,0,e),xi(i[1],0,24,0,-.1*s+.05*a,(n.look||0)+Math.sin(t*.5)*.1,.03*r,e),i[1].premultiply(i[0]),xi(i[2],-4,22,0,-.12*s+.08*a,0,-(.5*s+.12*o)-.06*r,e),i[2].premultiply(i[0]),xi(i[3],4,22,0,.06*s-.08*r,0,.42*s+.1*o+.06*a,e),i[3].premultiply(i[0]),xi(i[4],-2,12,0,.16*s+.08*r,0,-.07*s,e),xi(i[5],2,12,0,-.1*s-.08*a,0,.09*s,e),xi(i[6],0,23,-3,.42*s+.16+.1*Math.sin(t*1.7),0,.05*Math.sin(t*.9),e),i[6].premultiply(i[0]),xi(i[7],-6.5,13,1,.05,0,.5*s+.02*r,e),i[7].premultiply(i[2]),xi(i[8],5.5,13,2,-.35*s,0,-.1*s,e),i[8].premultiply(i[3]),i}var hn=[{id:"hero",p:[.5,10.9,49.2],l:[.5,12.7,20],f:54,s:"hero",power:1,open:1},{id:"fate",p:[.5,20,36],l:[.5,18.5,4],f:56,s:"wings",at:[.5,22.2,8],am:[.5,25,4],power:.8,open:.55},{id:"realm",p:[-6,58,74],l:[2,27,-12],f:58,s:null,power:1,open:1},{id:"guild",p:[6,18.5,33],l:[4,20,-2],f:54,s:"emblem",at:[12,20.5,9],am:[2.5,29.5,6],ak:.5,power:.7,open:.6},{id:"path",p:[-24,15,6],l:[-46,22,-30],f:58,s:null,power:.8,open:.8,dim:.12},{id:"elements",p:[-3,20,36],l:[0,20.5,0],f:56,s:"phoenix",at:[9.5,21,8],am:[0,33.5,4],ak:.5,power:.7,open:.35},{id:"world",p:[26,30,24],l:[47,33,-42],f:58,s:null,power:.8,open:.8,dim:.6},{id:"shop",p:[0,84,70],l:[0,72,-60],f:58,s:null,power:.12,open:.3,dim:.84},{id:"dawn",p:[2.6,11.6,33.2],l:[-3,14.2,70],lm:[-3,3,70],f:58,s:"hero",power:.5,open:1,dawn:1}];var Zr=G,js=i=>(i=Math.max(0,Math.min(1,i)),i*i*(3-2*i)),Nn=(i,t,e)=>i+(t-i)*e;async function qd(i,t){let e=new Us({canvas:i,antialias:!1,powerPreference:"high-performance"});e.autoClear=!1;let n=t.phone,s=Math.min(devicePixelRatio||1,n?1.25:1.5),r=new xl(e,{msaa:n?2:4,bloom:n?5:6}),a=new ci,o=new Oe(54,1,.1,900),[l,c]=await Promise.all([Sh(n?"world/world-m.bin":"world/world.bin",t.progress),Sh("world/blocks.bin")]),f=Fd(l,Ud(c));a.add(f.group,Od());let d=f.head.gate,h=f.head.hero,u=Bd(d),p=yl(d[0],d[2],d[1]+18,135,1.7,[.55,1.25,1.9],1),x=yl(d[0],d[2],d[1]+18,135,4.2,[.12,.32,.55],.8),g=yl(h[0],h[2],8.9,125,2.1,[.8,1.7,2.4],0);a.add(u,p,x,g);let m=new br,_=bt=>{let ht=m.load("world/circle_"+bt+".png");return ht.colorSpace=Fe,ht},b=(bt,ht,P,me,Yt)=>{let Jt=bh(_(bt),ht,P,me);return Jt.rotation.x=-Math.PI/2,Jt.position.set(...Yt),a.add(Jt),Jt},T=b("air",6.2,[.5,1.1,1.6],.3,[h[0],9.06,h[2]]),E=b("water",13.2,[.45,.9,1.5],.28,[d[0],12.08,d[2]]),w={fire:["phoenix",[2,.75,.25]],water:["dragon",[.35,.95,2]],earth:["flower",[1.5,1.15,.35]],air:["tornado",[1,1.6,1.8]]},v={};for(let bt in w){let ht=bh(_(bt),7.4,w[bt][1],0);a.add(ht),v[bt]=ht}let M=zd(n?1100:2600,h,d);a.add(M);let I=new as(2700);a.add(I.mesh);let R={},D=bt=>R[bt]||(R[bt]=bt==="column"?Ch(2700):bt?Ml[bt]():{cell:.3,v:[]}),U=bt=>bl[{phoenix:"wings"}[bt]||bt]||0,L=()=>o.aspect<.95,F=(bt,ht,P)=>{if(ht==="hero"||ht==="column"){bt.makeTranslation(h[0],h[1]+.4,h[2]);return}let me=(L()?P.am:P.at)||[.5,24,6];bt.makeTranslation(...me);let Yt=(L()?P.ak||.62:1)*(ht==="dragon"?.86:ht==="tornado"?.8:ht==="flower"?.86:1);bt.multiply(new ie().makeScale(Yt,Yt,Yt)),(ht==="flower"||ht==="emblem")&&bt.multiply(new ie().makeRotationY(-.28))},O={n:"column",key:hn[0]},W=O,B=1,Z=1.7,H=!1;I.fill(0,D("column")),F(I.u.uMA.value,"column",hn[0]),I.fill(1,D("hero")),F(I.u.uMB.value,"hero",hn[0]),I.u.uMix.value=0;let K=new as(1250);a.add(K.mesh);let st=0,gt=()=>{let bt=L(),ht=bt?2:1;if(ht!==st){st=ht;let Lt=Th(bt?["REBORN","WIZ"]:["REBORNWIZ"]);K.fill(1,Lt),K.fill(0,Ih(1250)),K.info=Lt}let P=15.2,me=P*Math.tan(It(hn[0])*Math.PI/360)*o.aspect,Jt=Math.min(15.5,me*2*(bt?.8:.76))/K.info.w,de=11.84+P*Math.tan(It(hn[0])*Math.PI/360)*.8;K.u.uMB.value.makeTranslation(.5,de-K.info.h*Jt,34).multiply(new ie().makeScale(Jt,Jt,Jt)),K.u.uMA.value.copy(K.u.uMB.value)};K.u.uMix.value=0,K.u.uSpread.value=1.4,K.u.uChaos.value=2;let It=bt=>L()?Math.min(82,bt.f*1.28):bt.f;function $(){let bt=i.clientWidth,ht=i.clientHeight;e.setPixelRatio(1),e.setSize(Math.round(bt*s),Math.round(ht*s),!1),o.aspect=bt/ht,r.size(Math.round(bt*s),Math.round(ht*s)),gt(),F(I.u.uMB.value,O.n==="column"?"hero":O.n,O.key)}let k={s:0,mx:0,my:0,fate:0,fateT:0,el:"fire",born:0,bornT:-1,dead:1,flash:0,warp:0,still:t.still,paused:!1};$(),addEventListener("resize",$);let pt=new Zr,St=new Zr,lt=new Zr,Ut=new Zr,ce=new Zr,At=bt=>hn[Math.max(0,Math.min(hn.length-1,bt))],Kt=(bt,ht,P,me)=>{let Yt=L()?A=>A[bt+"m"]||A[bt]:A=>A[bt],Jt=Yt(At(ht-1)),rt=Yt(At(ht)),de=Yt(At(ht+1)),Lt=Yt(At(ht+2)),Ft=.35;for(let A=0;A<3;A++){let y=(de[A]-Jt[A])*Ft,z=(Lt[A]-rt[A])*Ft,tt=P*P,j=tt*P;me.setComponent(A,(2*j-3*tt+1)*rt[A]+(j-2*tt+P)*y+(-2*j+3*tt)*de[A]+(j-tt)*z)}},Gt={power:.12,open:0,dim:0,dawn:0},Wt=0,fe=0,ye=0,He=0,he=0,rn=(bt,ht,P)=>{W={n:bt,key:ht,dur:P}};function Ce(bt){if(!k.born)return;let ht=I.u;if(H&&(B+=bt/Z,ht.uMix.value=Math.min(1,B),B>=1&&(H=!1)),!H&&(W.n!==O.n||W.key!==O.key)){let P=O;I.swap(),O=W,I.fill(1,D(O.n),{kind:U(O.n)}),O.n?F(ht.uMB.value,O.n,O.key):ht.uMB.value.copy(ht.uMA.value),ht.uMix.value=0,B=0,Z=O.dur||1.6,ht.uChaos.value=O.n&&P.n?4:2.4,ht.uVia.value.set(0,3,-8),ht.uSpread.value=1,H=!0,k.still&&(B=1,ht.uMix.value=1,H=!1)}if(O.n==="hero"||!k.once)$r(ht.uPartB.value,k.t,.0875);else for(let P=0;P<9;P++)ht.uPartB.value[P].identity();if(O.n!=="hero"&&!H)for(let P=0;P<9;P++)ht.uPartA.value[P].identity()}function Ye(bt){let ht=bt/1e3,P=Math.min(.05,ht-Wt||.016);Wt=ht,k.t=ht,Te.uTime.value=ht%3600;let me=Math.floor(k.s),Yt=k.s-me;Kt("p",me,js(Yt),pt),Kt("l",me,js(Yt),St);let Jt=At(me),rt=At(me+1),de=js(Yt),Lt=Nn(It(Jt),It(rt),de);k.fateT+=(k.fate-k.fateT)*Math.min(1,P*2.2);let Ft=Math.max(0,1-Math.abs(k.s-1)*1.6),A=k.fateT*Ft;if(Math.abs(A)>.001){Ut.set(A<0?-13:17,A<0?18:22,A<0?20:16),ce.set(A<0?-40:44,A<0?21:29,-30);let C=js(Math.abs(A))*.86;pt.lerp(Ut,C),St.lerp(ce,C)}let y=0;if(k.bornT>=0&&!k.still){let C=Math.min(1,(ht-k.bornT)/2.6),q=1-Math.pow(1-C,4);k.s<.6&&(pt.lerp(lt.set(1.6,9.9,46.4),1-q),St.lerp(lt.set(-1,30,30),1-q)),y=(1-q)*1.1}else!k.born&&!k.still&&(pt.set(1.6,9.9,46.4),St.set(-1+Math.sin(ht*.4)*.6,30,30),y=1.1);He+=(k.mx-He)*Math.min(1,P*3),he+=(k.my-he)*Math.min(1,P*3);let z=k.still?0:1;o.position.copy(pt),o.lookAt(St),o.translateX((He*1.1+Math.sin(ht*.35)*.18)*z*(1+k.s*.25)),o.translateY((-he*.6+Math.sin(ht*.5)*.1)*z),o.lookAt(St),o.rotateZ(y),o.fov=Lt,o.updateProjectionMatrix(),o.updateMatrixWorld();let tt=(C,q)=>Nn(Jt[C]??q,rt[C]??q,de),j=k.born?1:0,at=Math.min(1,P*(k.born?1.8:6));Gt.power+=((j?tt("power",1):.12)-Gt.power)*at,Gt.open+=((j?tt("open",1):0)-Gt.open)*at,Gt.dim+=(tt("dim",0)-Gt.dim)*Math.min(1,P*5),Gt.dawn=tt("dawn",0),Te.uPower.value=Gt.power,u.material.uniforms.uOpen.value=Gt.open;let ct=Gt.power*(1-Gt.dim);p.material.uniforms.uK.value=ct,x.material.uniforms.uK.value=ct*.8,Te.uDawn.value=Gt.dawn;let J=Gt.dawn;Te.uDir.value.setRGB(Nn(.34,1.5,J),Nn(.42,.86,J),Nn(.72,.42,J)),Te.uSky.value.setRGB(Nn(.2,.42,J),Nn(.27,.36,J),Nn(.54,.55,J)),Te.uZen.value.setRGB(Nn(.01,.07,J),Nn(.02,.13,J),Nn(.075,.34,J));let Q=[1+.16*Math.max(0,A),1-.1*Math.max(0,A),1-.16*Math.max(0,A)];if(A<0&&(Q[0]=1+.1*-A,Q[1]=1+.05*-A,Q[2]=1-.12*-A),Te.uTint.value.setRGB(...Q),Te.uSide.value=A*1.4,k.dead+=((k.born?0:1)-k.dead)*Math.min(1,P*3),k.flash*=Math.pow(.1,P),k.flash<.004&&(k.flash=0),k.warp*=Math.pow(.05,P),r.u.uDead.value=k.dead,r.u.uFlash.value=k.flash,r.u.uWarp.value=k.still?0:k.warp,r.u.uDim.value=Gt.dim,r.u.uTime.value=ht,r.u.uExp.value=k.born?1.12:.8,k.bornT>=0){let C=ht-k.bornT;if(g.material.uniforms.uK.value=Math.max(0,C<.3?C/.3*1.6:1.6*Math.exp(-(C-.3)*.75)),!k.once){let it=I.u;it.uChaos.value=1.6,it.uSpread.value=1.5,it.uMix.value=k.still?1:Math.min(1,Math.max(0,(C-.15)/3.1)),it.uMix.value>=1&&(k.once=1,O={n:"hero",key:hn[0]},W.n==="column"&&(W=O))}let q=k.still?1:js((C-1)/2),et=1-js((k.s-.05)*2.4);K.u.uMix.value=Math.min(q,et),K.mesh.visible=k.s<.6}k.once?Ce(P):k.born&&$r(I.u.uPartB.value,ht,.0875),T.rotation.z=ht*.12,E.rotation.z=-ht*.05;let ot=hn.findIndex(C=>C.id==="elements"),Mt=Math.max(0,1-Math.abs(k.s-ot)*1.8);for(let C in v){let q=v[C],et=(C===k.el?1:0)*Mt*.55,it=q.material.uniforms.uK;it.value+=(et-it.value)*Math.min(1,P*3),q.visible=it.value>.004;let ut=hn[ot],mt=L()?ut.am:ut.at;q.position.set(mt[0],mt[1],mt[2]-4.5),q.rotation.z=ht*.18;let Nt=L()?ut.ak:1;q.scale.set(Nt,Nt,Nt)}if(Te.uCam.value.copy(o.position),M.material.uniforms.uPx.value=i.height/2/Math.tan(Lt*Math.PI/360),r.render(a,o),!k.fixed&&k.once){let C=ht-(k.pt||ht);k.pt=ht,C>.03?fe++:C>0&&(fe=Math.max(0,fe-.5)),fe>45&&s>.62&&(s=Math.max(.6,s*.82),fe=0,$())}}return{st:k,frame:Ye,size:$,post:r,KEYS:hn,EL:w,reborn(){k.born||(k.born=1,k.bornT=Wt,k.flash=k.still?0:1,k.warp=1)},section(bt){let ht=hn[bt],P=ht.id==="elements"?w[k.el][0]:ht.s;(W.n!==P||W.key!==ht)&&rn(P,ht,ht.id==="dawn"||ht.id==="hero"?2:1.6)},element(bt){k.el=bt;let ht=hn.find(P=>P.id==="elements");W.key===ht&&rn(w[bt][0],ht,1.5)},fate(bt){k.fate=bt,k.still||(k.warp=.5)},calls:()=>e.info}}var jn,Jr=[],tr=new Oe(30,1,.1,100);function $d(){if(!jn)try{jn=new Us({antialias:!0,alpha:!0,premultipliedAlpha:!0}),jn.setPixelRatio(1),jn.setClearColor(0,0)}catch{jn=null}}var Yd=new IntersectionObserver(i=>i.forEach(t=>{let e=Jr.find(n=>n.cv===t.target);e&&(e.on=t.isIntersecting)}),{rootMargin:"80px"});function wl(i,t,e){let n=new as(Math.max(1,t.v.length));n.fill(1,t,{kind:e.kind||0});for(let c in n.u)["uCam","uPower","uTime"].includes(c)&&(n.u[c]={value:c==="uCam"?new G(0,0,10):0});n.mesh.material.uniforms=n.u,n.u.uPower.value=.35,n.u.uOut.value=1,n.u.uKey.value.setRGB(1,1,1.05),n.u.uFill.value.setRGB(.42,.46,.6);let s=new ci;s.add(n.mesh);let r=[1e9,1e9],a=[-1e9,-1e9];for(let c of t.v)r=[Math.min(r[0],c.x),Math.min(r[1],c.y)],a=[Math.max(a[0],c.x),Math.max(a[1],c.y)];let o={cv:i,s:n,sc:s,o:e,cx:(r[0]+a[0])/2*t.cell,cy:(r[1]+a[1])/2*t.cell,sz:Math.max(a[0]-r[0],a[1]-r[1])*t.cell,...e.frame||{},on:!1,spin:0,hover:!1,open:0,ph:Math.random()*6,fresh:1};Jr=Jr.filter(c=>c.cv===i?(c.s.g.dispose(),c.s.mesh.material.dispose(),!1):c.cv.isConnected),Jr.push(o),Yd.unobserve(i),Yd.observe(i);let l=i.closest("[data-tilt]")||i;return l.onpointerenter=()=>o.hover=!0,l.onpointerleave=()=>o.hover=!1,o}var Zd=(i,t,e,n)=>wl(i,wh({kind:t,rank:e,lv:n}),{hero:!0,fit:1.04,frame:{cx:-.04,cy:21.5*.0875,sz:51*.0875}}),Dh=(i,t)=>{let e=Eh();if(t)for(let n of e.v){let[s,r,a]=n.c;a>r*1.1&&s>r&&(n.c=[r*.5,(s+r)*.62,Math.min(1,a*1.45)])}return wl(i,e,{kind:bl.chest,fit:1.5,tilt:.32,yaw:-.5})},Ph={};async function Tl(i,t,e){let n=t+(e||"");Ph[n]||(Ph[n]=new Promise((r,a)=>{let o=new Image;o.onload=()=>{let l=o.width,c=o.height,f=document.createElement("canvas");f.width=l,f.height=c;let d=f.getContext("2d",{willReadFrequently:!0});d.drawImage(o,0,0),r(Ah(d.getImageData(0,0,l,c).data,l,c,e))},o.onerror=a,o.src="icons/"+t+".png"}));let s=await Ph[n];if(i.isConnected)return wl(i,s,{fit:1.35})}var Jd=(i,t)=>wl(i,Rh(t),{fit:1.3}),Lh=0;function Kd(i,t){if(!jn||i-Lh<.03)return;let e=Math.min(.1,i-Lh);Lh=i;for(let n of Jr){if(!n.on||!n.cv.isConnected||t&&!n.fresh)continue;n.fresh=0;let s=n.cv.clientWidth,r=n.cv.clientHeight;if(!s)continue;let a=Math.min(devicePixelRatio||1,1.75),o=Math.round(s*a),l=Math.round(r*a);(n.cv.width!==o||n.cv.height!==l)&&(n.cv.width=o,n.cv.height=l);let c=jn.getSize(new qt);(c.x!==o||c.y!==l)&&jn.setSize(o,l,!1),tr.aspect=o/l;let f=n.sz*n.o.fit/2/Math.tan(15*Math.PI/180);tr.position.set(0,0,f/Math.min(1,tr.aspect*(n.o.hero?1.12:1))),tr.updateProjectionMatrix(),n.s.u.uCam.value.copy(tr.position),n.s.u.uTime.value=i,n.spin+=e*(n.hover?3.4:0),n.hover||(n.spin*=Math.pow(.02,e));let d=(n.o.yaw||0)+(n.o.hero?-.28+Math.sin(i*.6+n.ph)*.22:Math.sin(i*.9+n.ph)*.5)+n.spin,h=n.s.u.uMB.value;h.makeRotationY(d),h.premultiply(new ie().makeRotationX(n.o.tilt||.1)),h.multiply(new ie().makeTranslation(-n.cx,-n.cy+Math.sin(i*1.4+n.ph)*n.sz*.012,0)),n.o.hero&&$r(n.s.u.uPartB.value,i+n.ph,n.s.shapeB.cell,{float:.45}),n.s.u.uOpen.value+=((n.open||0)-n.s.u.uOpen.value)*Math.min(1,e*7),jn.render(n.sc,tr);let u=n.cv.getContext("2d");u.clearRect(0,0,o,l),u.drawImage(jn.domElement,0,0)}}var Nh={fire:[[0,"\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[1,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0448\u0430\u0440"],[2,"\u0423\u0433\u043E\u043B\u044C\u043A\u0438"],[3,"\u041E\u0433\u043D\u0435\u0441\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C"],[4,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u0438\u0441\u043A\u0440\u044B"],[5,"\u041E\u0433\u043D\u0435\u043D\u043D\u0430\u044F \u0432\u0441\u043F\u044B\u0448\u043A\u0430"],[6,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0441\u043D\u0430\u0440\u044F\u0434"],[7,"\u0421\u0442\u043E\u043B\u0431 \u043F\u043B\u0430\u043C\u0435\u043D\u0438"],[8,"\u041E\u0433\u043D\u0435\u043D\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435"],[9,"\u0421\u0444\u0435\u0440\u0430 \u043E\u0433\u043D\u044F"],[10,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0432\u0443\u043B\u043A\u0430\u043D"],[11,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0435 \u0445\u043B\u044B\u0441\u0442\u044B"],[12,"\u041B\u0430\u0432\u043E\u0432\u0430\u044F \u0432\u043E\u043B\u043D\u0430"],[13,"\u0418\u043D\u0444\u0435\u0440\u043D\u043E"],[14,"\u041B\u0430\u0432\u043E\u0432\u044B\u0439 \u0444\u0435\u043D\u0438\u043A\u0441"],[15,"\u041F\u0430\u0434\u0435\u043D\u0438\u0435 \u0412\u0435\u043D\u0435\u0440\u044B"],[16,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u0433\u0440\u0430\u0434"],[17,"\u041E\u0433\u043D\u0435\u043D\u043D\u044B\u0439 \u043F\u0440\u044B\u0436\u043E\u043A"],[18,"\u0422\u0451\u043F\u043B\u044B\u0439 \u043F\u0440\u0438\u0451\u043C"]],water:[[19,"\u0412\u043E\u0434\u044F\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[20,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0440\u0435\u0437"],[21,"\u041F\u0440\u043E\u043C\u043E\u043A\u0448\u0438\u0439 \u0433\u0440\u0443\u0437"],[22,"\u041B\u0435\u0434\u044F\u043D\u043E\u0439 \u0448\u0438\u043F"],[23,"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u044B\u0439 \u043F\u043E\u0442\u043E\u043A"],[24,"\u0421\u0442\u043E\u0439\u043A\u0430 \u043E\u0441\u044C\u043C\u0438\u043D\u043E\u0433\u0430"],[25,"\u0412\u043E\u0434\u044F\u043D\u043E\u0435 \u0449\u0443\u043F\u0430\u043B\u044C\u0446\u0435"],[26,"\u041E\u0431\u043B\u0435\u0434\u0435\u043D\u0435\u043D\u0438\u0435"],[27,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0441\u0442\u043E\u043B\u0431"],[28,"\u041C\u043E\u043A\u0440\u044B\u0439 \u043F\u043E\u043B"],[29,"\u041C\u043E\u0440\u043E\u0437\u043D\u043E\u0435 \u0434\u044B\u0445\u0430\u043D\u0438\u0435"],[30,"\u0412\u043E\u0434\u044F\u043D\u0430\u044F \u0441\u0444\u0435\u0440\u0430"],[31,"\u0412\u043E\u0434\u044F\u043D\u043E\u0439 \u0434\u0440\u0430\u043A\u043E\u043D"],[32,"\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442"],[33,"\u0425\u0432\u043E\u0441\u0442 \u043F\u0430\u0432\u043B\u0438\u043D\u0430"],[34,"\u041C\u0430\u0441\u0441\u043E\u0432\u0430\u044F \u0437\u0430\u043C\u043E\u0440\u043E\u0437\u043A\u0430"],[35,"\u0423\u043F\u0440\u0430\u0432\u043B\u044F\u0435\u043C\u0430\u044F \u0432\u043E\u043B\u043D\u0430"],[36,"\u041A\u0430\u043F\u0435\u043B\u044C\u043D\u0430\u044F \u0430\u0443\u0440\u0430"]],earth:[[37,"\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[38,"\u041A\u0430\u043C\u0435\u043D\u043D\u044B\u0439 \u0448\u0438\u043F"],[39,"\u0412\u0437\u0434\u044B\u0431\u043B\u0435\u043D\u043D\u0430\u044F \u0437\u0435\u043C\u043B\u044F"],[40,"\u0428\u0438\u043F\u0430\u0441\u0442\u044B\u0439 \u0441\u043B\u0435\u0434"],[41,"\u0411\u043B\u043E\u043A\u0438"],[42,"\u041F\u044B\u043B\u044C\u043D\u0430\u044F \u0437\u0430\u0432\u0435\u0441\u0430"],[43,"\u0422\u0435\u0440\u0440\u0430-\u0442\u043E\u043B\u0447\u043E\u043A"],[44,"\u0417\u0435\u043C\u043B\u044F\u043D\u0430\u044F \u043F\u043B\u0430\u0442\u0444\u043E\u0440\u043C\u0430"],[45,"\u041C\u0438\u043B\u043E\u0441\u0442\u044C \u043F\u0440\u0438\u0440\u043E\u0434\u044B"],[46,"\u041A\u0430\u043C\u0435\u043D\u043D\u0430\u044F \u0440\u0443\u043A\u0430"],[47,"\u0410\u0443\u0440\u0430 \u0437\u0435\u043C\u043B\u0438"],[48,"\u0413\u0440\u0443\u0431\u044B\u0439 \u0442\u0430\u043D\u0435\u0446"],[49,"\u0426\u0432\u0435\u0442\u0443\u043D"],[50,"\u0417\u0435\u043C\u043B\u0435\u043C\u043E\u043B\u043E\u0442"],[51,"\u0417\u0430\u043B\u043F \u0441 \u0438\u0433\u043B\u0430\u043C\u0438"],[52,"\u0421\u0442\u0435\u043D\u043A\u0430-\u043A\u0430\u043F\u043A\u0430\u043D"],[53,"\u041B\u0438\u0441\u0442\u043E\u0432\u043E\u0439 \u043A\u0443\u043F\u043E\u043B"]],air:[[54,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u043F\u0443\u043B\u044F"],[55,"\u041F\u043E\u0440\u044B\u0432"],[56,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0440\u0435\u0437"],[57,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0431\u0440\u0438\u0437"],[58,"\u0428\u0430\u0433 \u0432\u0435\u0442\u0440\u0430"],[59,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0437\u0430\u0441\u043B\u043E\u043D"],[60,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u043E\u043F\u043E\u0440\u0430"],[61,"\u0412\u0435\u0442\u0440\u044F\u043D\u0430\u044F \u043A\u043B\u0435\u0442\u043A\u0430"],[62,"\u0422\u044F\u0436\u0451\u043B\u044B\u0439 \u0432\u044B\u0434\u043E\u0445"],[63,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u0440\u044B\u0432\u043E\u043A"],[64,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043F\u043E\u0442\u043E\u043A"],[65,"\u041F\u0430\u0440\u043D\u044B\u0435 \u043B\u0435\u0437\u0432\u0438\u044F"],[66,"\u0412\u0438\u0445\u0440\u0435\u0432\u043E\u0439 \u0434\u0438\u0441\u043A-\u0431\u0443\u043C\u0435\u0440\u0430\u043D\u0433"],[67,"\u0428\u043A\u0432\u0430\u043B \u043A\u043B\u0438\u043D\u043A\u043E\u0432"],[68,"\u041C\u043E\u043B\u043D\u0438\u0435\u043D\u043E\u0441\u043D\u044B\u0439 \u0440\u0430\u0437\u0440\u0435\u0437"],[69,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0431\u0443\u0440\u044F"],[70,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0430\u0440\u0435\u043D\u0430"],[71,"\u0412\u043E\u0440\u043E\u043D\u043A\u0430 \u043F\u0440\u0438\u0442\u044F\u0436\u0435\u043D\u0438\u044F"],[72,"\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u044B\u0439 \u043D\u0430\u0442\u0438\u0441\u043A"],[73,"\u0413\u043B\u0443\u0431\u043E\u043A\u0438\u0439 \u0432\u0434\u043E\u0445"]]};var jt=window.RW,yt=i=>document.querySelector(i),ei=i=>[...document.querySelectorAll(i)],Oh=i=>i.toLocaleString("ru-RU")+" \u20BD",jr=i=>String(i).replace(/[&<>"]/g,t=>"&#"+t.charCodeAt(0)+";"),ti=matchMedia("(prefers-reduced-motion:reduce)").matches,ta=matchMedia("(max-width:900px)").matches,Cl=new URLSearchParams(location.search),[Al,D_]=location.hash.slice(1).split("-"),sn=null,ea=i=>{let t=yt("#toast");t.textContent=i,t.classList.add("on"),clearTimeout(ea.t),ea.t=setTimeout(()=>t.classList.remove("on"),2200)};yt("#ver").textContent=jt.version;yt("#ip2").textContent=jt.ip||"(\u0430\u0434\u0440\u0435\u0441 \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F \u043F\u0435\u0440\u0435\u0434 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435\u043C)";yt("#pitch").textContent=jt.pitch;if(jt.ip){let i=yt("#ip");i.hidden=!1,i.onclick=()=>navigator.clipboard.writeText(jt.ip).then(()=>ea("IP \u0441\u043A\u043E\u043F\u0438\u0440\u043E\u0432\u0430\u043D: "+jt.ip),()=>ea(jt.ip)),yt("#ipnote").textContent=jt.ip+", Minecraft Java "+jt.version,fetch("https://api.mcsrvstat.us/3/"+encodeURIComponent(jt.ip)).then(t=>t.json()).then(t=>yt("#ipnote").textContent=jt.ip+(t.online?", \u0441\u0435\u0439\u0447\u0430\u0441 \u0438\u0433\u0440\u0430\u044E\u0442: "+t.players.online:", \u0441\u0435\u0440\u0432\u0435\u0440 \u0441\u0435\u0439\u0447\u0430\u0441 \u043D\u0435 \u0432 \u0441\u0435\u0442\u0438")).catch(()=>{})}else yt("#go").classList.add("gold"),yt("#ipnote").textContent=jt.note+". Minecraft Java "+jt.version;{let i=[["Discord",jt.discord],["Telegram",jt.telegram],["\u0412\u041A\u043E\u043D\u0442\u0430\u043A\u0442\u0435",jt.vk]].filter(t=>t[1]);yt("#links").innerHTML=i.length?i.map(([t,e])=>`<a class="btn" rel="noopener" target="_blank" href="${jr(e)}">${t}</a>`).join(""):'<a class="btn gold" href="#elements">\u0412\u044B\u0431\u0440\u0430\u0442\u044C \u0441\u0442\u0438\u0445\u0438\u044E</a><a class="btn" href="#hero">\u0412 \u043D\u0430\u0447\u0430\u043B\u043E</a>'}yt("#ranks").innerHTML=jt.guild.map((i,t)=>`<button role="tab" data-g="${t}">${i[0]}</button>`).join("");var Wh=i=>{let t=jt.guild[i];ei("#ranks button").forEach((e,n)=>{e.setAttribute("aria-selected",i===n),e.classList.toggle("past",n<i)}),yt("#rn").textContent=t[0],yt("#rt1").textContent=t[1]?"\u041E\u0442 "+t[1].toLocaleString("ru-RU")+" \u0440\u0435\u043F\u0443\u0442\u0430\u0446\u0438\u0438":"\u0421 \u044D\u0442\u043E\u0433\u043E \u0440\u0430\u043D\u0433\u0430 \u043D\u0430\u0447\u0438\u043D\u0430\u044E\u0442 \u0432\u0441\u0435",yt("#rt2").textContent=t[2]+"."};yt("#ranks").onclick=i=>{let t=i.target.closest("button");t&&Wh(+t.dataset.g)};yt("#ranks").addEventListener("pointerover",i=>{let t=i.target.closest("button");t&&i.pointerType==="mouse"&&Wh(+t.dataset.g)});Wh(0);ei("[data-fate]").forEach(i=>i.onclick=()=>{let t=+i.dataset.fate;sn?.fate(t),yt("#fatea").textContent=t<0?"\u041A\u043E\u043B\u043E\u043A\u043E\u043B\u0430 \u0441\u043E\u0431\u043E\u0440\u0430 \u0437\u0432\u043E\u043D\u044F\u0442, \u043A\u043E\u0433\u0434\u0430 \u043F\u0440\u0438\u0445\u043E\u0434\u0438\u0442 \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0451\u043D\u043D\u044B\u0439. \u0420\u0430\u0434\u044B \u043B\u0438 \u0442\u0435\u0431\u0435, \u043E\u043D\u0438 \u043D\u0435 \u0433\u043E\u0432\u043E\u0440\u044F\u0442.":"\u041E\u043A\u043E \u043D\u0430\u0434 \u0437\u0430\u043C\u043A\u043E\u043C \u0443\u0436\u0435 \u0437\u0430\u043C\u0435\u0442\u0438\u043B\u043E \u0442\u0435\u0431\u044F. \u041F\u043E\u0432\u0435\u043B\u0438\u0442\u0435\u043B\u044C \u0434\u0435\u043C\u043E\u043D\u043E\u0432 \u0442\u043E\u0436\u0435 \u0446\u0435\u043D\u0438\u0442 \u0442\u0435\u0445, \u043A\u0442\u043E \u043D\u0430\u0447\u0430\u043B \u0437\u0430\u043D\u043E\u0432\u043E."});var Bh=["\u041E! \u041D\u0430\u043A\u043E\u043D\u0435\u0446-\u0442\u043E \u0442\u044B \u043E\u0447\u043D\u0443\u043B\u0441\u044F.","\u041F\u043E\u0445\u043E\u0436\u0435, \u043F\u0435\u0440\u0435\u0445\u043E\u0434 \u043C\u0435\u0436\u0434\u0443 \u043C\u0438\u0440\u0430\u043C\u0438 \u0434\u0430\u043B\u0441\u044F \u0442\u0435\u0431\u0435 \u043D\u0435\u043B\u0435\u0433\u043A\u043E.","\u0422\u0430\u043A\u0438\u0445, \u043A\u0430\u043A \u0442\u044B, \u043D\u0430\u0437\u044B\u0432\u0430\u044E\u0442 \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0435\u043D\u0446\u0430\u043C\u0438.","\u0412\u043E\u0437\u043C\u043E\u0436\u043D\u043E, \u043E\u0434\u043D\u0430\u0436\u0434\u044B \u0442\u044B \u0441\u0430\u043C \u043D\u0430\u0439\u0434\u0451\u0448\u044C \u043E\u0442\u0432\u0435\u0442.","\u0422\u044B \u0443\u0436\u0435 \u043D\u0435 \u043F\u0440\u043E\u0441\u0442\u043E \u043F\u0435\u0440\u0435\u0440\u043E\u0436\u0434\u0435\u043D\u0435\u0446, \u043A\u043E\u0442\u043E\u0440\u044B\u0439 \u043F\u044B\u0442\u0430\u0435\u0442\u0441\u044F \u043F\u043E\u043D\u044F\u0442\u044C, \u043A\u0443\u0434\u0430 \u043F\u043E\u043F\u0430\u043B. \u0422\u044B \u0441\u0442\u0430\u043B \u0447\u0430\u0441\u0442\u044C\u044E \u044D\u0442\u043E\u0433\u043E \u043C\u0438\u0440\u0430."];yt("#chap").innerHTML=["\u041D\u043E\u0432\u0430\u044F \u0436\u0438\u0437\u043D\u044C","\u041F\u043E\u0438\u0441\u043A \u0441\u0432\u043E\u0435\u0433\u043E \u0434\u0435\u043B\u0430","\u0413\u0438\u043B\u044C\u0434\u0438\u044F","\u041F\u0443\u0442\u044C \u0441\u0438\u043B\u044B","\u0417\u043D\u0430\u043D\u0438\u044F \u0441\u0442\u0438\u0445\u0438\u0439","\u041D\u043E\u0432\u044B\u0439 \u0443\u0440\u043E\u0432\u0435\u043D\u044C","\u041D\u043E\u0432\u044B\u0439 \u043C\u0438\u0440"].map(i=>`<li>${i}</li>`).join("");var Il=0,Uh,np=()=>{let i=Bh[Il];if(yt("#next").textContent=Il===Bh.length-1?"\u0421\u043D\u0430\u0447\u0430\u043B\u0430":"\u0414\u0430\u043B\u044C\u0448\u0435",clearInterval(Uh),ti){yt("#say").textContent=i;return}let t=0;Uh=setInterval(()=>{yt("#say").textContent=i.slice(0,++t),t>=i.length&&clearInterval(Uh)},24)};yt("#next").onclick=()=>{Il=(Il+1)%Bh.length,np()};np();{let i=new Image;i.onload=()=>{let t=yt("#face").getContext("2d");t.drawImage(i,8,8,8,8,0,0,8,8),t.drawImage(i,40,8,8,8,0,0,8,8)},i.src="icons/edrian.png"}var ip={fire:["\u041E\u0433\u043E\u043D\u044C","#ff8a4a","\u042F\u0440\u043A\u0430\u044F, \u0440\u0435\u0448\u0438\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0438 \u0442\u0440\u0435\u0431\u043E\u0432\u0430\u0442\u0435\u043B\u044C\u043D\u0430\u044F \u0441\u0442\u0438\u0445\u0438\u044F.","\u041B\u0430\u0432\u043E\u0432\u044B\u0439 \u0444\u0435\u043D\u0438\u043A\u0441","fire_phoenix"],water:["\u0412\u043E\u0434\u0430","#5ab8ff","\u0415\u0451 \u0441\u0438\u043B\u0430 \u043D\u0435 \u0442\u043E\u043B\u044C\u043A\u043E \u0432 \u043D\u0430\u043F\u043E\u0440\u0435, \u043D\u043E \u0438 \u0432 \u0433\u0438\u0431\u043A\u043E\u0441\u0442\u0438.","\u0412\u043E\u0434\u043E\u0432\u043E\u0440\u043E\u0442","water_vortex"],earth:["\u0417\u0435\u043C\u043B\u044F","#d3ab62","\u0421\u0442\u043E\u0439\u043A\u043E\u0441\u0442\u044C, \u043D\u0430\u0434\u0451\u0436\u043D\u043E\u0441\u0442\u044C \u0438 \u0442\u0435\u0440\u043F\u0435\u043D\u0438\u0435.","\u0426\u0432\u0435\u0442\u0443\u043D \u0441\u0430\u043C \u0432\u044B\u0431\u0438\u0440\u0430\u0435\u0442 \u0446\u0435\u043B\u044C","earth_flower"],air:["\u0412\u043E\u0437\u0434\u0443\u0445","#c8f2ff","\u0414\u0432\u0438\u0436\u0435\u043D\u0438\u0435, \u0441\u0432\u043E\u0431\u043E\u0434\u0430 \u0438 \u0443\u043C\u0435\u043D\u0438\u0435 \u043C\u0435\u043D\u044F\u0442\u044C \u043D\u0430\u043F\u0440\u0430\u0432\u043B\u0435\u043D\u0438\u0435.","\u0412\u043E\u0437\u0434\u0443\u0448\u043D\u0430\u044F \u0431\u0443\u0440\u044F","air_storm"]};yt("#els").innerHTML=Object.entries(ip).map(([i,t])=>`<button role="tab" data-e="${i}" style="--c:${t[1]}"><img alt="" src="icons/el_${i}.png">${t[0]}</button>`).join("");var N_="",_i=yt("#elv"),sp=i=>{N_=i;let t=ip[i];ei("#els button").forEach(e=>e.setAttribute("aria-selected",e.dataset.e===i)),yt("#eltext").textContent=t[2],yt("#elcap").textContent="\u0421\u043D\u044F\u0442\u043E \u043D\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0435: "+t[3],_i.poster=`media/${i}.jpg`,_i.src=`media/${i}.mp4`,_i.vis&&!ti&&_i.play().catch(()=>{}),yt("#spells").innerHTML=Nh[i].map(([e,n])=>`<button data-s="${jr(n)}" aria-label="${jr(n)}"><i style="background-position:-${e%10*32}px -${(e/10|0)*32}px"></i></button>`).join(""),yt("#spn").textContent=`${Nh[i].length} \u043F\u0440\u0438\u0451\u043C\u043E\u0432 \u0441\u0442\u0438\u0445\u0438\u0438. ${ta?"\u041D\u0430\u0436\u043C\u0438":"\u041D\u0430\u0432\u0435\u0434\u0438"} \u043D\u0430 \u0438\u043A\u043E\u043D\u043A\u0443, \u0447\u0442\u043E\u0431\u044B \u0443\u0437\u043D\u0430\u0442\u044C \u043D\u0430\u0437\u0432\u0430\u043D\u0438\u0435.`,sn?.element(i)};yt("#els").onclick=i=>{let t=i.target.closest("button");t&&sp(t.dataset.e)};for(let i of["pointerover","focusin","click"])yt("#spells").addEventListener(i,t=>{let e=t.target.closest("button");e&&(yt("#spn").textContent=e.dataset.s)});new IntersectionObserver(([i])=>{_i.vis=i.isIntersecting,ti?_i.controls=!0:i.isIntersecting?_i.play().catch(()=>{}):_i.pause()}).observe(_i);var rp=jt.mechanics;yt("#mlist").innerHTML=rp.map((i,t)=>`<li><button data-m="${t}"><img loading="lazy" width="300" height="200" alt="" src="media/t_${i[1]}.webp"><span>${i[0]}</span></button></li>`).join("");var ap=i=>{let t=rp[i],e=yt("#mimg");e.classList.remove("in"),e.src=`media/${t[1]}.webp`,e.alt=t[0],e.offsetWidth,e.classList.add("in"),yt("#mt").textContent=t[0],yt("#mp").textContent=t[2],yt("#mf").innerHTML=t[3].map(n=>`<li>${n}</li>`).join(""),ei("#mlist button").forEach((n,s)=>n.classList.toggle("on",i===s))};yt("#mlist").onclick=i=>{let t=i.target.closest("button");t&&ap(+t.dataset.m)};yt("#mimg").loading="lazy";ap(0);var yi=[];try{yi=JSON.parse(sessionStorage.rwcart||"[]")}catch{}var Xh=()=>{sessionStorage.rwcart=JSON.stringify(yi),yt("#cartn").textContent=yi.reduce((i,t)=>i+t.n,0),yt("#cartl").innerHTML=yi.length?yi.map((i,t)=>`<div class="ci"><span>${jr(i.t)}${i.n>1?" \xD7 "+i.n:""}</span><span class="price">${Oh(i.p*i.n)}</span><button data-d="${t}">\u0423\u0431\u0440\u0430\u0442\u044C</button></div>`).join("")+`<div class="ci"><b>\u0418\u0442\u043E\u0433\u043E</b><span class="price">${Oh(yi.reduce((i,t)=>i+t.p*t.n,0))}</span></div><button class="btn gold" disabled style="margin-top:16px">\u041E\u043F\u043B\u0430\u0442\u0430 \u0441\u043A\u043E\u0440\u043E \u043F\u043E\u044F\u0432\u0438\u0442\u0441\u044F</button>`:"<p>\u041F\u043E\u043A\u0430 \u043F\u0443\u0441\u0442\u043E.</p>"},U_=(i,t)=>{let e=yi.find(n=>n.t===i);e?e.n++:yi.push({t:i,p:t,n:1}),Xh(),ea("\u0412 \u043A\u043E\u0440\u0437\u0438\u043D\u0435: "+i)};yt("#cartl").onclick=i=>{let t=i.target.dataset.d;t!=null&&(yi.splice(+t,1),Xh())};yt("#cartb").onclick=()=>yt("#cart").showModal();yt("#cart").onclick=i=>{i.target===yt("#cart")&&yt("#cart").close()};Xh();var zi=(i,t,e)=>`<button data-t="${jr(i)}" data-p="${t}"><span>${e}</span><span class="price">${Oh(t)}</span></button>`,vn=yt("#panel"),Kr=2,Pl=!1;var op=i=>`--a:${i.a};--b:${i.b}`,lp=i=>i.toLocaleString("ru-RU",{maximumFractionDigits:2})+"%",Ll=(i,t,e,n)=>i+" "+(i%10===1&&i%100!==11?t:i%10>1&&i%10<5&&(i%100<10||i%100>20)?e:n);function F_(){vn.innerHTML=`<div class="path"><p>\u041A\u0430\u0436\u0434\u044B\u0439 \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0438\u0439 \u0440\u0430\u043D\u0433 \u0432\u043A\u043B\u044E\u0447\u0430\u0435\u0442 \u0432\u0441\u0451 \u0438\u0437 \u043F\u0440\u0435\u0434\u044B\u0434\u0443\u0449\u0438\u0445.</p><div class="two" role="group" aria-label="\u0427\u0435\u0439 \u043E\u0431\u043B\u0438\u043A \u0438 \u043F\u0440\u0435\u0444\u0438\u043A\u0441"><button data-w="0">\u041C\u0430\u0433</button><button data-w="1">\u0412\u043E\u0438\u043D</button></div></div><div class="stage">${jt.ranks.map((i,t)=>`<button class="fig" data-r="${t}" style="${op(i)};--n:${t}"><canvas class="f"></canvas><span class="ped"><span class="pre"></span><b>${i.name}</b></span></button>`).join("")}</div><div class="box det" id="det"></div>`,hp(),zh(),cp()}var cp=()=>{if(ta){let i=vn.querySelector(".fig.on"),t=i.parentNode;t.scrollTo({left:i.offsetLeft-(t.clientWidth-i.offsetWidth)/2,behavior:"smooth"})}},hp=()=>{ei(".path [data-w]").forEach(i=>i.classList.toggle("on",i.dataset.w==="1"===Pl)),jt.ranks.forEach((i,t)=>{let e=vn.querySelector(`[data-r="${t}"]`),n=Pl&&i.warrior;e.querySelector(".pre").textContent=n?i.warrior:i.mage,Zd(e.querySelector("canvas"),n?"warrior":"mage",{a:i.a,b:i.b},t+1)})};function zh(){let i=jt.ranks[Kr],[t,e,n]=i.price,s=Pl&&i.warrior||i.mage;ei(".fig").forEach((o,l)=>o.classList.toggle("on",l===Kr));let r=yt("#det");r.style.cssText=op(i);let a=["",`\u0432\u044B\u0433\u043E\u0434\u0430 ${Math.round((1-e/t/3)*100)}%`,`\u0432\u044B\u0433\u043E\u0434\u043D\u0435\u0435 \u0441 ${Math.floor(n/t)+1}-\u0433\u043E \u043C\u0435\u0441\u044F\u0446\u0430`];r.innerHTML=`<div><h3>${i.name}</h3><p class="chat"><span class="pre">${s}</span><span>\u0442\u0432\u043E\u0439 \u043D\u0438\u043A: \u043F\u0440\u0438\u0432\u0435\u0442!</span></p>${i.warrior?"":'<p class="cap">\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043E\u0434\u0438\u043D. \u0412\u044B\u0431\u043E\u0440 \u043C\u0430\u0433\u0430 \u0438\u043B\u0438 \u0432\u043E\u0438\u043D\u0430 \u043E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0441\u043E \u0441\u043B\u0435\u0434\u0443\u044E\u0449\u0435\u0433\u043E \u0440\u0430\u043D\u0433\u0430.</p>'}<div class="buy">${jt.terms.map((o,l)=>zi(`${i.name} (${s}), ${o.toLowerCase()}`,i.price[l],`${o}${a[l]?`<small>${a[l]}</small>`:""}`)).join("")}</div><p class="tag">\u041F\u0440\u0435\u0434\u0432\u0430\u0440\u0438\u0442\u0435\u043B\u044C\u043D\u043E: \u0441\u043E\u0441\u0442\u0430\u0432 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439 \u0435\u0449\u0451 \u0441\u043E\u0433\u043B\u0430\u0441\u0443\u0435\u0442\u0441\u044F.</p></div><div><h4>${Kr?`\u0412\u0441\u0451 \u0438\u0437 \u0440\u0430\u043D\u0433\u0430 \xAB${jt.ranks[Kr-1].name}\xBB \u0438 \u0435\u0449\u0451`:"\u0427\u0442\u043E \u0434\u0430\u0451\u0442 \u0440\u0430\u043D\u0433"}</h4><ul>${i.perks.map(o=>`<li>${o}</li>`).join("")}<li>${i.warrior?"\u041F\u0440\u0435\u0444\u0438\u043A\u0441 \u043C\u0430\u0433\u0430 \u0438\u043B\u0438 \u0432\u043E\u0438\u043D\u0430 \u043D\u0430 \u0432\u044B\u0431\u043E\u0440, \u043D\u0430 \u0431\u043E\u0439 \u043D\u0435 \u0432\u043B\u0438\u044F\u0435\u0442":"\u0421\u0432\u043E\u0439 \u043F\u0440\u0435\u0444\u0438\u043A\u0441 \u0432 \u0447\u0430\u0442\u0435"}</li></ul></div>`}var kh=-1,up=()=>{let i=jt.ranks.map((e,n)=>[e,jt.rankCase.odds[e.id],n]).filter(e=>e[2]>=kh),t=i.reduce((e,n)=>e+n[1][0]+n[1][1]+n[1][2],0);return i.map(e=>[e[0],e[1].map(n=>n/t*100)])},Qd=()=>yt("#rt").innerHTML="<tr><th>\u041D\u0430\u0433\u0440\u0430\u0434\u0430</th><th>1 \u043C\u0435\u0441.</th><th>3 \u043C\u0435\u0441.</th><th>\u041D\u0430\u0432\u0441\u0435\u0433\u0434\u0430</th></tr>"+up().map(([i,t])=>`<tr><td>${i.name}</td>${t.map(e=>`<td>${lp(e)}</td>`).join("")}</tr>`).join(""),Qr={};function O_(){let i=e=>jt.demoCase?`<p class="res" id="res${e}" aria-live="polite"></p><p style="text-align:center"><button class="btn sm" data-open="${e}">\u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043F\u043E\u043D\u0430\u0440\u043E\u0448\u043A\u0443</button></p><p class="cap">\u041F\u0440\u043E\u0431\u043D\u043E\u0435 \u043E\u0442\u043A\u0440\u044B\u0442\u0438\u0435: \u043D\u0438\u0447\u0435\u0433\u043E \u043D\u0435 \u0441\u043F\u0438\u0441\u044B\u0432\u0430\u0435\u0442\u0441\u044F \u0438 \u043D\u0435 \u0432\u044B\u0434\u0430\u0451\u0442\u0441\u044F.</p>`:"";vn.innerHTML=`<div class="cases"><div class="box"><div class="chest"><canvas class="f"></canvas></div><h3>\u041A\u0435\u0439\u0441 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439</h3><p>\u0412\u0441\u0435\u0433\u0434\u0430 \u0432\u044B\u043F\u0430\u0434\u0430\u0435\u0442 \u043E\u0434\u043D\u0430 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u044F, \u043F\u0443\u0441\u0442\u044B\u0445 \u043D\u0435\u0442.</p>${i("r")}<label>\u041C\u043E\u044F \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u044F \u0441\u0435\u0439\u0447\u0430\u0441<select id="own"><option value="-1">\u041D\u0435\u0442, \u043C\u043E\u0433\u0443\u0442 \u0432\u044B\u043F\u0430\u0441\u0442\u044C \u0432\u0441\u0435</option>${jt.ranks.map((e,n)=>`<option value="${n}">${e.name}: \u0440\u0430\u043D\u0433\u0438 \u043D\u0438\u0436\u0435 \u043E\u0442\u043A\u043B\u044E\u0447\u0435\u043D\u044B</option>`).join("")}</select></label><table id="rt"></table><div class="buy">${jt.rankCase.packs.map(([e,n])=>zi(`\u041A\u0435\u0439\u0441 \u043F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0439, ${e} \u0448\u0442.`,n,Ll(e,"\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"))).join("")}</div></div><div class="box"><div class="chest"><canvas class="f"></canvas></div><h3>\u041A\u0435\u0439\u0441 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432</h3><p>\u0412 \u043A\u0430\u0436\u0434\u043E\u043C \u043E\u0442 10 \u0434\u043E 888 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432, \u0432 \u0441\u0440\u0435\u0434\u043D\u0435\u043C 33.</p>${i("c")}<div class="odds">${jt.coinCase.odds.map(([e,n])=>`<div><b>${e}</b>${lp(n)}</div>`).join("")}</div><div class="buy">${jt.coinCase.packs.map(([e,n])=>zi(`\u041A\u0435\u0439\u0441 \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432, ${e} \u0448\u0442.`,n,Ll(e,"\u043A\u0435\u0439\u0441","\u043A\u0435\u0439\u0441\u0430","\u043A\u0435\u0439\u0441\u043E\u0432"))).join("")}</div></div></div>`;let t=vn.querySelectorAll("canvas");Qr={r:Dh(t[0]),c:Dh(t[1],!0)},yt("#own").value=kh,yt("#own").onchange=e=>{kh=+e.target.value,Qd()},Qd()}var jd=i=>{let t=Math.random()*i.reduce((e,n)=>e+n[1],0);for(let e of i)if((t-=e[1])<0)return e[0];return i[i.length-1][0]};function B_(i,t){t.disabled=!0;let e=yt("#res"+i);e.textContent="",Qr[i].open=0,Qr[i].spin=ti?0:6.283,setTimeout(()=>{Qr[i].open=1,e.textContent=i==="c"?Ll(jd(jt.coinCase.odds),"\u0444\u0440\u0438\u0437\u0438\u043A","\u0444\u0440\u0438\u0437\u0438\u043A\u0430","\u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432"):jd(up().flatMap(([n,s])=>s.map((r,a)=>[`${n.name}, ${jt.terms[a].toLowerCase()}`,r])))},ti?0:800),setTimeout(()=>{Qr[i].open=0,t.disabled=!1},ti?300:3e3)}var fp=(i,t,e)=>`<div class="good" data-tilt><div class="ic"><canvas class="f"></canvas>${t?`<span class="q">${t}</span>`:""}</div><h3>${i.name}</h3><p>${i.text}</p>${i.options?`<select aria-label="\u0412\u0430\u0440\u0438\u0430\u043D\u0442">${i.options.map(n=>`<option value="${n[1]}">${n[0]}</option>`).join("")}</select>`:""}<div class="buy">${e}</div></div>`,Fh=(i,t)=>()=>{let e=jt.sets[i];vn.innerHTML=`<p>${t}</p><div class="goods">${e.map(n=>fp(n,"\xD72",zi(n.name+", 2 \u0448\u0442.",n.price,"2 \u0448\u0442\u0443\u043A\u0438"))).join("")}</div>`,vn.querySelectorAll(".good").forEach((n,s)=>{let r=n.querySelector("canvas");Tl(r,e[s].icon,e[s].hue);let a=n.querySelector("select");if(a){let o=n.querySelector("[data-t]"),l=()=>o.dataset.t=`${e[s].name} (${a.selectedOptions[0].text}), 2 \u0448\u0442.`;l(),a.onchange=()=>{Tl(r,a.value),l()}}})},Hh=[["ranks","\u041F\u0440\u0438\u0432\u0438\u043B\u0435\u0433\u0438\u0438",F_],["cases","\u041A\u0435\u0439\u0441\u044B",O_],["coins","\u0424\u0440\u0438\u0437\u0438\u043A\u0438",()=>{vn.innerHTML=`<p>\u0414\u043E\u043D\u0430\u0442\u043D\u0430\u044F \u0432\u0430\u043B\u044E\u0442\u0430 \u0441\u0435\u0440\u0432\u0435\u0440\u0430. \u0417\u0430 \u043F\u043E\u043A\u0443\u043F\u043A\u0438 \u0444\u0440\u0438\u0437\u0438\u043A\u0438 \u0442\u043E\u0436\u0435 \u043D\u0430\u0447\u0438\u0441\u043B\u044F\u044E\u0442\u0441\u044F, \u0440\u0430\u0437\u043C\u0435\u0440 \u0431\u043E\u043D\u0443\u0441\u0430 \u043E\u0431\u044A\u044F\u0432\u044F\u0442 \u043F\u043E\u0437\u0436\u0435.</p><div class="goods">${jt.coins.map(([i,t])=>fp({name:Ll(i,"\u0444\u0440\u0438\u0437\u0438\u043A","\u0444\u0440\u0438\u0437\u0438\u043A\u0430","\u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432"),text:"\u0417\u0430\u0447\u0438\u0441\u043B\u044F\u044E\u0442\u0441\u044F \u043D\u0430 \u0438\u0433\u0440\u043E\u0432\u043E\u0439 \u0441\u0447\u0451\u0442."},"",zi(i+" \u0444\u0440\u0438\u0437\u0438\u043A\u043E\u0432",t,"\u041A\u0443\u043F\u0438\u0442\u044C"))).join("")}</div>`,vn.querySelectorAll("canvas").forEach((i,t)=>Jd(i,[1,3,5,7][t]))}],["pass","\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",()=>{vn.innerHTML=`<div class="box det"><div style="height:300px"><canvas class="f"></canvas></div><div><h3>\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A</h3><p>\u041E\u0442\u043A\u0440\u044B\u0432\u0430\u0435\u0442 \u043F\u0440\u0435\u043C\u0438\u0443\u043C-\u043D\u0430\u0433\u0440\u0430\u0434\u044B \u0441\u0435\u0437\u043E\u043D\u043D\u043E\u0433\u043E \u043F\u0443\u0442\u0438. \u0421\u0430\u043C \u043F\u0443\u0442\u044C \u043F\u0440\u043E\u0445\u043E\u0434\u0438\u0448\u044C \u0432 \u0438\u0433\u0440\u0435.</p><div class="buy">${zi("\u0411\u043E\u0435\u0432\u043E\u0439 \u043F\u0440\u043E\u043F\u0443\u0441\u043A",jt.pass,"\u041D\u0430 \u0442\u0435\u043A\u0443\u0449\u0438\u0439 \u0441\u0435\u0437\u043E\u043D")}</div></div></div>`,Tl(vn.querySelector("canvas"),"grimoire")}],["skills","\u041C\u0430\u043D\u0443\u0441\u043A\u0440\u0438\u043F\u0442\u044B \u0438 \u043D\u0430\u0432\u044B\u043A\u0438",Fh("skills","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u041D\u0430 \u0434\u0435\u0441\u044F\u0442\u043E\u0439 \u043F\u043E\u043F\u044B\u0442\u043A\u0435 \u043D\u0430\u0433\u0440\u0430\u0434\u0430 \u0433\u0430\u0440\u0430\u043D\u0442\u0438\u0440\u043E\u0432\u0430\u043D\u0430.")],["locks","\u041E\u0442\u043C\u044B\u0447\u043A\u0438",Fh("locks","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u041A\u0430\u0436\u0434\u0430\u044F \u043E\u0442\u043C\u044B\u0447\u043A\u0430 \u043F\u043E\u0434\u0445\u043E\u0434\u0438\u0442 \u043A \u0441\u0432\u043E\u0435\u0439 \u0431\u0435\u0437\u0434\u043E\u043D\u043D\u043E\u0439 \u0431\u043E\u0447\u043A\u0435.")],["titles","\u0421\u043A\u0440\u0438\u0436\u0430\u043B\u0438 \u0442\u0438\u0442\u0443\u043B\u043E\u0432",Fh("titles","\u041F\u0440\u043E\u0434\u0430\u044E\u0442\u0441\u044F \u0442\u043E\u043B\u044C\u043A\u043E \u043F\u0430\u0440\u0430\u043C\u0438. \u0422\u0438\u0442\u0443\u043B \u0432\u0438\u0434\u0435\u043D \u0440\u044F\u0434\u043E\u043C \u0441 \u043D\u0438\u043A\u043E\u043C.")],["pardon","\u0421\u043D\u044F\u0442\u0438\u0435 \u043D\u0430\u043A\u0430\u0437\u0430\u043D\u0438\u0439",()=>{vn.innerHTML=`<div class="cases"><div class="box"><h3>\u0420\u0430\u0437\u043C\u0443\u0442</h3><p>\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u0434\u0435\u0439\u0441\u0442\u0432\u0443\u044E\u0449\u0438\u0439 \u0437\u0430\u043F\u0440\u0435\u0442 \u043D\u0430 \u043E\u0431\u0449\u0435\u043D\u0438\u0435 \u0432 \u0447\u0430\u0442\u0435.</p><div class="buy">${zi("\u0420\u0430\u0437\u043C\u0443\u0442",jt.unmute,"\u0421\u043D\u044F\u0442\u044C \u043C\u0443\u0442")}</div></div><div class="box"><h3>\u0420\u0430\u0437\u0431\u0430\u043D</h3><p>\u0421\u043D\u0438\u043C\u0430\u0435\u0442 \u0431\u043B\u043E\u043A\u0438\u0440\u043E\u0432\u043A\u0443 \u0430\u043A\u043A\u0430\u0443\u043D\u0442\u0430. \u0417\u0430 \u0442\u044F\u0436\u0451\u043B\u044B\u0435 \u043D\u0430\u0440\u0443\u0448\u0435\u043D\u0438\u044F \u043F\u043B\u0430\u0442\u043D\u043E\u0433\u043E \u0440\u0430\u0437\u0431\u0430\u043D\u0430 \u043D\u0435\u0442, \u0442\u0430\u043A\u0438\u0435 \u0441\u043B\u0443\u0447\u0430\u0438 \u043E\u043F\u0440\u0435\u0434\u0435\u043B\u044F\u0435\u0442 \u0430\u0434\u043C\u0438\u043D\u0438\u0441\u0442\u0440\u0430\u0446\u0438\u044F.</p><div class="buy">${zi("\u0420\u0430\u0437\u0431\u0430\u043D",jt.unban,"\u0421\u043D\u044F\u0442\u044C \u0431\u0430\u043D")}</div></div></div>`}]];yt("#tabs").innerHTML=Hh.map(i=>`<button role="tab" data-tab="${i[0]}">${i[1]}</button>`).join("");var dp=i=>{let t=Hh.find(e=>e[0]===i)||Hh[0];if(ei("#tabs button").forEach(e=>e.setAttribute("aria-selected",e.dataset.tab===t[0])),t[2](),ta){let e=yt("#tabs [aria-selected=true]");yt("#tabs").scrollTo({left:e.offsetLeft-60,behavior:"smooth"})}};yt("#tabs").onclick=i=>{let t=i.target.closest("button");t&&(dp(t.dataset.tab),history.replaceState(null,"","#shop-"+t.dataset.tab))};vn.addEventListener("click",i=>{let t=i.target.closest("button");if(!t)return;let e=t.dataset;e.t?U_(e.t,+e.p):e.r!=null?(Kr=+e.r,zh(),cp()):e.w!=null?(Pl=e.w==="1",hp(),zh()):e.open&&B_(e.open,t)});$d();sp("fire");dp(D_);var pp=ei("main section"),El=[0,1,1,1,1,2,2,3,3],Rl=[],mp=()=>{Rl=pp.map(i=>i.offsetTop)};new ResizeObserver(mp).observe(document.body);mp();var tp=ei("#nav nav a"),Vh=-1;function gp(){let i=scrollY,t=innerHeight,e=0;for(let f=0;f<Rl.length-1;f++)e+=Math.max(0,Math.min(1,(i-(Rl[f+1]-t))/t));let n=Math.round(e);sn&&(sn.st.s=ti?n:e),n!==Vh&&(Vh=n,sn?.section(n),tp.forEach((f,d)=>f.classList.toggle("on",d===El[n]))),document.body.classList.toggle("solid",n===6||n===7);let s=El[n],r=El.indexOf(s),a=El.lastIndexOf(s)+1,o=Math.max(0,Math.min(1,(e-r+.5)/(a-r))),l=tp[s];yt("#loc").style.left=l.offsetLeft+l.offsetWidth*(.2+.6*o)+"px";let c=(i-Rl[4])/(pp[4].offsetHeight-t);ei("#chap li").forEach((f,d)=>f.classList.toggle("on",c*7>=d-.5))}addEventListener("pointermove",i=>{sn&&i.pointerType==="mouse"&&(sn.st.mx=i.clientX/innerWidth*2-1,sn.st.my=i.clientY/innerHeight*2-1)});var ep=!1,Gh=()=>{ep||(ep=!0,sn?.reborn(),yt("#intro").classList.add("off"),document.body.classList.remove("dead"),sessionStorage.rwseen=1,Al&&yt("#"+CSS.escape(Al))&&yt("#"+Al).scrollIntoView({behavior:"instant"}),gp(),setTimeout(()=>window.READY=1,Cl.has("t")?+Cl.get("t"):4200))};yt("#respawn").onclick=Gh;var z_=()=>{let i=yt("#respawn");i.disabled=!1,yt("#load").textContent="",yt("#xp").style.width="100%",ti||Al||sessionStorage.rwseen?Gh():(i.focus(),Cl.has("intro")?window.READY=1:setTimeout(Gh,6e3))},k_=0,vp=i=>{requestAnimationFrame(vp),!document.hidden&&(gp(),sn&&!(Vh===7&&(k_^=1))&&sn.frame(i),Kd(i/1e3,ti))};try{if(Cl.has("nogl"))throw 0;sn=await qd(yt("#gl"),{phone:ta,still:ti,progress:(i,t)=>yt("#xp").style.width=Math.min(100,i/(t||(ta?19e5:285e4))*100)+"%"}),window.__S=sn,sn.element("fire")}catch(i){console.warn("3D \u043D\u0435\u0434\u043E\u0441\u0442\u0443\u043F\u043D\u043E, \u043F\u043E\u043A\u0430\u0437\u044B\u0432\u0430\u0435\u043C \u043A\u0430\u0440\u0442\u0438\u043D\u043A\u0443",i),sn=null,yt("#gl").outerHTML='<div id="gl"></div>',document.body.classList.add("nogl")}requestAnimationFrame(vp);z_();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2026 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
