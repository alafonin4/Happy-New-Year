(() => {
  "use strict";
  const NS = "http://www.w3.org/2000/svg";
  let seed = 76123;
  function rand() {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  }
  function between(a, b) { return a + rand() * (b - a); }
  function num(n) { return n.toFixed(1); }
  const landscape = document.getElementById("landscape");
  let scene = '<defs>' +
    '<linearGradient id="sky" x2="0" y2="1"><stop stop-color="#10152f"/><stop offset=".48" stop-color="#26395d"/><stop offset="1" stop-color="#8fa8bd"/></linearGradient>' +
    '<linearGradient id="aurora" x2="0" y2="1"><stop stop-color="#83dbbf" stop-opacity="0"/><stop offset=".53" stop-color="#7bd7c8" stop-opacity=".26"/><stop offset="1" stop-color="#a5c3e7" stop-opacity="0"/></linearGradient>' +
    '<linearGradient id="mountain" x2=".3" y2="1"><stop stop-color="#91a9c7"/><stop offset="1" stop-color="#344a72"/></linearGradient>' +
    '<linearGradient id="snowfield" x2=".2" y2="1"><stop stop-color="#9fb4ca"/><stop offset=".45" stop-color="#7189a9"/><stop offset="1" stop-color="#405977"/></linearGradient>' +
    '<radialGradient id="moonhalo"><stop stop-color="#ffebba" stop-opacity=".42"/><stop offset=".38" stop-color="#ffe6b4" stop-opacity=".12"/><stop offset="1" stop-color="#ffe6b4" stop-opacity="0"/></radialGradient>' +
    '<radialGradient id="windowglow"><stop stop-color="#ffd98c" stop-opacity=".8"/><stop offset="1" stop-color="#ffd98c" stop-opacity="0"/></radialGradient>' +
    '<filter id="soft"><feGaussianBlur stdDeviation="12"/></filter>' +
    '<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".62" numOctaves="3" stitchTiles="stitch"/></filter>' +
    '</defs><path fill="url(#sky)" d="M0 0h1440v900H0z"/>';
  scene += '<path d="M-80 285 Q140 20 380 147 T780 110 Q1020 2 1220 111 T1530 45 L1530 260 Q1310 169 1160 216 T790 195 Q570 300 380 227 T-80 370Z" fill="url(#aurora)" filter="url(#soft)"/>';
  scene += '<g class="moon"><circle cx="805" cy="142" r="112" fill="url(#moonhalo)"/><circle cx="805" cy="142" r="29" fill="#f7dfad"/><circle cx="815" cy="133" r="26" fill="#f3d9a6" opacity=".35"/></g>';
  for (let i = 0; i < 260; i++) {
    const x = between(0,1440), y = between(0,410), r = between(.45,1.6);
    scene += '<circle cx="' + num(x) + '" cy="' + num(y) + '" r="' + num(r) + '" fill="#e5efff" opacity="' + between(.25,.85).toFixed(2) + '"/>';
  }
  for (const [x,y] of [[120,118],[465,76],[700,235],[1010,68],[1310,180],[610,120]]) {
    scene += '<path d="M' + (x-5) + ' ' + y + 'h10M' + x + ' ' + (y-5) + 'v10" stroke="#fff0cf" stroke-width="1.2" opacity=".8"/>';
  }
  scene += '<path d="M0 415L85 338 136 362 230 245 322 332 385 296 465 355 552 268 630 352 704 311 785 366 874 286 955 342 1040 254 1140 325 1235 264 1330 343 1440 277V590H0Z" fill="#4b6288"/>';
  scene += '<path d="M0 455L130 371 224 262 314 354 382 316 467 380 555 294 642 371 706 331 790 391 880 302 958 368 1044 279 1144 347 1238 286 1340 369 1440 308V625H0Z" fill="url(#mountain)"/>';
  scene += '<g fill="#c2d2e3" opacity=".72"><path d="M130 371l94-109 90 92-61-37-21 10-16-27-36 44z"/><path d="M475 371l80-77 87 77-65-35-15 9-17-22-31 34z"/><path d="M963 362l81-83 100 68-77-31-19 15-18-22-31 37z"/><path d="M1163 347l75-61 102 83-75-37-21 7-16-18-35 26z"/></g>';
  scene += '<path d="M0 463Q160 413 313 470T615 458Q760 419 910 464T1215 451Q1340 413 1440 442V660H0Z" fill="#304a6b"/>';
  function fir(x,y,h,color,snow) {
    let out = '<g transform="translate(' + num(x) + ' ' + num(y) + ') scale(' + num(h/100) + ')">';
    out += '<path d="M-3 0v-15h6V0z" fill="#34435a"/>';
    out += '<path d="M0-100L-12-76 -6-78 -23-56 -13-59 -32-33 -20-36 -41-12 Q-20-16 0-12 Q20-16 41-12 L20-36 32-33 13-59 23-56 6-78 12-76Z" fill="' + color + '"/>';
    if (snow) out += '<path d="M0-99l-10 22 10-7 11 8z M-4-76l-16 20 19-8 20 9-12-15z M-9-55l-20 22 26-9 30 9-16-17z M-16-32l-22 19 32-7 35 7-16-15z" fill="#c8d8e6" opacity=".73"/>';
    return out + '</g>';
  }
  for (let i=0;i<130;i++) {
    const x = i * 12, y = 495 + 13*Math.sin(x/110) + between(-8,8);
    scene += fir(x,y,between(24,65),"#273f5c",false);
  }
  scene += '<path d="M0 506Q150 472 300 528T610 520Q770 485 940 517T1240 508Q1340 487 1440 500V900H0Z" fill="url(#snowfield)"/>';
  for (let i=0;i<75;i++) {
    const x = i*20 + between(-6,6), y = 548 + 18*Math.sin(x/95);
    if (x < 125 || x > 530) scene += fir(x,y,between(38,100),"#344d68",true);
  }
  scene += '<path d="M0 631Q175 571 328 616T625 623Q800 585 967 608T1270 610Q1365 580 1440 595V900H0Z" fill="#8299b4"/>';
  scene += '<path d="M0 707Q189 642 370 680T700 693Q913 642 1115 670T1440 646V900H0Z" fill="url(#snowfield)"/>';
  scene += '<g transform="translate(180 735)">' +
    '<ellipse cx="53" cy="42" rx="95" ry="46" fill="url(#windowglow)" opacity=".35"/>' +
    '<path d="M0 0l50-37 65 31v50L0 43Z" fill="#59434a"/><path d="M50-37l65 31v50L50 32Z" fill="#473c48"/>' +
    '<path d="M-12 2L44-46 124-10 117 1 48-27 1 12Z" fill="#263953"/>' +
    '<path d="M-14-1L43-50 125-13 120-6 45-35 0 5Z" fill="#d6e1ec"/>' +
    '<path d="M78-29v-22l11 4v23" fill="#4a4250"/><path d="M76-51l14 3v4l-14-3z" fill="#e0e7ef"/>' +
    '<path d="M11 14l15-3v16l-15 3z M34 9l10-3v15l-10 3z" fill="#ffcd77"/>' +
    '<path d="M18 13v15m-7-6 15-3m12-11v14" stroke="#795844" stroke-width="2"/>' +
    '<path d="M63 9l13 5v16l-13-4z" fill="#f6bb67"/><path d="M69 12v16" stroke="#765242" stroke-width="2"/>' +
    '<path d="M-17 43q58-13 144 2l-10 7H-17Z" fill="#c0d0e0"/>' +
    '<path d="M84-56q-10-13 3-23t-2-23" fill="none" stroke="#c7d4e2" stroke-width="5" opacity=".24" stroke-linecap="round" filter="url(#soft)"/></g>';
  scene += '<path d="M0 795Q200 738 420 788T800 780Q1030 743 1230 772T1440 754V900H0Z" fill="#526b8b"/>';
  for(let i=0;i<48;i++) {
    const x=between(0,1440), y=between(817,895), w=between(9,55);
    scene += '<path d="M' + num(x) + ' ' + num(y) + 'q' + num(w/2) + ' -5 ' + num(w) + ' 0" stroke="#c4d4e3" stroke-width="1.4" opacity=".22" fill="none"/>';
  }
  scene += '<path d="M0 0h1440v900H0z" filter="url(#grain)" opacity=".055" style="mix-blend-mode:soft-light"/>';
  landscape.innerHTML = scene;

  const tree = document.getElementById("tree");
  let art = '<defs>' +
    '<linearGradient id="bark" x2="1" y2="0"><stop stop-color="#493638"/><stop offset=".5" stop-color="#8b6952"/><stop offset="1" stop-color="#493638"/></linearGradient>' +
    '<linearGradient id="snowcap" x2=".2" y2="1"><stop stop-color="#edf3ee"/><stop offset="1" stop-color="#91b6b3"/></linearGradient>' +
    '<linearGradient id="metal" x2="1" y2="1"><stop stop-color="#fff0b3"/><stop offset=".5" stop-color="#dca54e"/><stop offset="1" stop-color="#99612d"/></linearGradient>' +
    '<linearGradient id="ruby" x2="1" y2="1"><stop stop-color="#ff9a83"/><stop offset=".45" stop-color="#c24750"/><stop offset="1" stop-color="#762d44"/></linearGradient>' +
    '<linearGradient id="ice" x2="1" y2="1"><stop stop-color="#f1ffff"/><stop offset=".45" stop-color="#8cd5ed"/><stop offset="1" stop-color="#4387ae"/></linearGradient>' +
    '<radialGradient id="starhalo"><stop stop-color="#ffe3a0" stop-opacity=".7"/><stop offset="1" stop-color="#ffd27a" stop-opacity="0"/></radialGradient>' +
    '</defs><ellipse cx="250" cy="558" rx="170" ry="18" fill="#d6e1eb" opacity=".8"/>' +
    '<path d="M236 66 Q239 320 231 551 Q250 561 269 551 Q256 310 246 66Z" fill="url(#bark)"/>';
  for (let j=0;j<8;j++) {
    const x=236+j*4;
    art += '<path d="M'+x+' 515q-3 16 -2 30" stroke="#a5876b" stroke-width="1.1" opacity=".6" fill="none"/>';
  }
  function point(a,b,c,d,t) {
    const u=1-t;
    return [u*u*u*a[0]+3*u*u*t*b[0]+3*u*t*t*c[0]+t*t*t*d[0],
      u*u*u*a[1]+3*u*u*t*b[1]+3*u*t*t*c[1]+t*t*t*d[1]];
  }
  function coords(p) { return num(p[0])+' '+num(p[1]); }
  function branch(a,b,c,d,weight,phase) {
    let s='<g class="wind-branch" style="transform-origin:'+num(a[0])+'px '+num(a[1])+'px;--phase:'+phase.toFixed(2)+'s;--wind:'+between(1.1,2.2).toFixed(1)+'deg;--speed:'+between(3.2,5.8).toFixed(1)+'s">';
    const strokes=["#235448","#326c55","#4c8064","#709679","#a0b69a"].map(()=> "");
    function foliage(p0,p1,p2,p3,thickness) {
      const edges=[[],[]];
      for(let j=0;j<=22;j++) {
        const t=j/22, p=point(p0,p1,p2,p3,t), q=point(p0,p1,p2,p3,Math.min(1,t+.01));
        const prev=t===1?point(p0,p1,p2,p3,.99):p;
        const dx=q[0]-prev[0], dy=q[1]-prev[1], length=Math.hypot(dx,dy)||1;
        const nx=-dy/length, ny=dx/length;
        const radius=thickness*(.12+Math.sin(Math.PI*Math.pow(t,.78))*.88)*(1-t*.62);
        for(let side=0;side<2;side++) {
          const sign=side?1:-1, r=radius*between(.75,1.25);
          edges[side].push([p[0]+sign*nx*r,p[1]+sign*ny*r]);
        }
      }
      const poly=edges[0].concat(edges[1].reverse());
      return '<path d="M'+poly.map(coords).join(' L')+'Z" fill="#244c3c" stroke="#315d45" stroke-width="1.2"/>';
    }
    s += foliage(a,b,c,d,weight*.75);
    let twigs=[];
    for(let k=1;k<=10;k++) {
      const t=.08+k*.082;
      const p=point(a,b,c,d,t), q=point(a,b,c,d,Math.min(1,t+.018));
      const angle=Math.atan2(q[1]-p[1],q[0]-p[0]);
      for(const side of [-1,1]) {
        const theta=angle+side*between(.45,.95);
        const len=weight*between(2.0,3.6)*(1-t*.48);
        const end=[p[0]+Math.cos(theta)*len,p[1]+Math.sin(theta)*len];
        twigs.push([p,end]);
      }
    }
    s += '<path d="M'+coords(a)+' C'+coords(b)+' '+coords(c)+' '+coords(d)+'" stroke="#315441" stroke-width="'+num(weight*.44)+'" stroke-linecap="round" fill="none"/>';
    for(const [p,q] of twigs) {
      const dx=q[0]-p[0], dy=q[1]-p[1], angle=Math.atan2(dy,dx);
      const mid=[(p[0]+q[0])/2,(p[1]+q[1])/2-2];
      s += foliage(p,p,mid,q,4.5);
      s += '<path d="M'+coords(p)+' L'+coords(q)+'" stroke="#285641" stroke-width="2.5" stroke-linecap="round"/>';
      for(let k=0;k<9;k++) {
        const t=(k+.3)/9, x=p[0]+dx*t, y=p[1]+dy*t;
        for(const side of [-1,1]) {
          const theta=angle+side*between(.55,1.22), len=between(4,9)*(1-t*.32);
          const ex=x+Math.cos(theta)*len, ey=y+Math.sin(theta)*len;
          const color=Math.floor(between(0,5));
          strokes[color]+='M'+num(x)+' '+num(y)+'L'+num(ex)+' '+num(ey);
        }
      }
    }
    for(let k=0;k<strokes.length;k++) {
      s += '<path d="'+strokes[k]+'" stroke="'+["#235448","#326c55","#4c8064","#709679","#a0b69a"][k]+'" stroke-width="1.15" stroke-linecap="round" fill="none"/>';
    }
    for(let k=0;k<5;k++) {
      const t=.13+k*.17, p=point(a,b,c,d,t), q=point(a,b,c,d,Math.min(.99,t+.12));
      const mid=point(a,b,c,d,t+.06);
      s += '<path d="M'+num(p[0])+' '+num(p[1]-2)+' Q'+num(mid[0])+' '+num(mid[1]-weight*.5)+' '+num(q[0])+' '+num(q[1]-2)+'" stroke="url(#snowcap)" stroke-width="'+num(weight*.25)+'" stroke-linecap="round" fill="none" opacity=".88"/>';
    }
    return s+'</g>';
  }
  // The crown leans slightly left, with different lengths on each side.
  const tiers=[
    [475,190,172],[429,162,184],[383,165,148],[337,125,148],
    [291,132,109],[245,88,108],[199,88,70],[153,48,64],[108,38,29],[75,15,19]
  ];
  tiers.forEach(([y,left,right],i)=>{
    const center=250-12*(1-y/550)+Math.sin(y*.027)*2;
    for(const side of [-1,1]) {
      const width=(side<0?left:right)*between(.97,1.03);
      const offset=between(-4,4)+(side<0?2:-2);
      art += branch([center,y-15],[center+side*width*.32,y+3+offset],
        [center+side*width*.72,y+28+offset],[center+side*width,y+8+offset],
        Math.max(5,19-i*1.35),-i*.47-(side===1?1.2:0));
    }
    if(i<8) {
      for(const side of [-1,1]) {
        const reach=Math.min(55,(side<0?left:right)*.5);
        art += branch([center,y-23],[center+side*reach*.18,y-8],
          [center+side*reach*.65,y+17],[center+side*reach,y+30],
          Math.max(7,16-i*.7),-i*.61-.4-side*.5);
      }
    }
  });
  art += '<g transform="translate(-10 0)"><circle cx="250" cy="49" r="43" fill="url(#starhalo)"/>' +
    '<path d="M250 23l6 17 18 1-14 11 4 17-14-10-14 10 4-17-14-11 18-1z" fill="url(#metal)" stroke="#ffebbc" stroke-width="1.6"/></g>';
  for(const [y,w] of [[130,36],[177,57],[224,78],[272,98],[320,118],[369,138],[417,157],[466,176]]) {
    art += '<path d="M'+(250-w)+' '+y+' Q250 '+(y+36)+' '+(250+w)+' '+y+'" stroke="#cda464" stroke-width="1.2" fill="none"/>';
    for(let j=1;j<9;j++) {
      const t=j/9, x=250-w+2*w*t, ly=y+72*t*(1-t);
      art += '<circle cx="'+num(x)+'" cy="'+num(ly)+'" r="4.5" fill="#ffcf77" opacity=".18"/><circle class="fairy-light" cx="'+num(x)+'" cy="'+num(ly)+'" r="2.1" fill="#ffe2a1" style="--twinkle:-'+num(between(0,4))+'s"/>';
    }
  }
  // Decorative presents stay outside the interactive ornaments.
  function present(x,y,w,h,angle,base,side,top,ribbon,pattern) {
    const depth=10, rise=6;
    let s='<g aria-hidden="true" pointer-events="none" transform="translate('+x+' '+y+') rotate('+angle+')">';
    s+='<ellipse cx="'+(w/2+5)+'" cy="'+(h+17)+'" rx="'+(w/2+12)+'" ry="5" fill="#344b67" opacity=".32"/>';
    s+='<path d="M0 10l'+depth+' -'+rise+' '+w+' 0 -'+depth+' '+rise+'Z" fill="'+top+'"/>';
    s+='<path d="M'+w+' 10l'+depth+' -'+rise+'v'+h+'l-'+depth+' '+rise+'Z" fill="'+side+'"/>';
    s+='<rect y="10" width="'+w+'" height="'+h+'" rx="1.5" fill="'+base+'"/>';
    if(pattern==="stripe") {
      for(let k=5;k<w-2;k+=9) s+='<path d="M'+k+' 11v'+(h-2)+'" stroke="#fff0d4" stroke-width="2" opacity=".33"/>';
    } else {
      for(let a=5;a<w-2;a+=10) for(let b=16;b<h+7;b+=9)
        s+='<circle cx="'+a+'" cy="'+b+'" r="1.5" fill="#fff0d4" opacity=".55"/>';
    }
    s+='<path d="M0 10h'+w+'v5H0z" fill="'+top+'" opacity=".9"/>';
    const rx=w*.48;
    s+='<path d="M'+num(rx-4)+' 10l10 -6h8l-10 6v'+h+'h-8z" fill="'+ribbon+'"/>';
    s+='<path d="M'+num(rx)+' 7q-19 -1 -16 -9q5 -6 16 9q9 -16 15 -10q5 7 -15 10Z" fill="none" stroke="'+ribbon+'" stroke-width="3" stroke-linecap="round"/>';
    s+='<circle cx="'+num(rx)+'" cy="7" r="3" fill="'+ribbon+'"/>';
    return s+'</g>';
  }
  art+='<g aria-hidden="true" pointer-events="none">';
  art+=present(87,508,54,40,-5,"#a84751","#733747","#da7270","#f4c874","stripe");
  art+=present(143,527,47,31,4,"#477b87","#315b6a","#78a4a5","#ffe0a0","dots");
  art+=present(278,508,62,43,3,"#ab8550","#76593c","#e5bd75","#a94a51","dots");
  art+=present(344,529,46,29,-5,"#576d9b","#3e4e77","#8297bc","#f2cd85","stripe");
  art+='</g>';
  const ornaments=[
    {x:218,y:115,side:-1,shape:"star",title:"Пусть сбудется мечта",body:"Желаю тебе смело мечтать и с радостью идти навстречу всему, что для тебя по-настоящему важно."},
    {x:317,y:202,side:1,shape:"bell",title:"Тепла и уюта",body:"Пусть рядом всегда будут люди, с которыми можно быть собой, смеяться до слёз и делиться самым сокровенным."},
    {x:174,y:277,side:-1,shape:"ginger",title:"Вдохновения",body:"Желаю тебе находить красоту в обычных днях, пробовать новое и создавать что-то прекрасное."},
    {x:327,y:348,side:1,shape:"icicle",title:"Счастливых моментов",body:"Пусть новый год будет наполнен маленькими чудесами, приятными встречами и воспоминаниями, к которым хочется возвращаться."},
    {x:143,y:435,side:-1,shape:"gift",title:"Улыбок каждый день",body:"Желаю тебе побольше поводов улыбаться, крепкого здоровья и душевного спокойствия. Оставайся такой же замечательной!"}
  ];
  const shapes={
    star:'<path d="M0 0l6 12 14 2-10 9 3 14-13-7-13 7 3-14-10-9 14-2z" fill="url(#metal)" stroke="#ffe3a3" stroke-width="1.5"/><path d="M0 5v22l15-11-15 4-15-4 15 11" stroke="#fff0bf" stroke-width="1" fill="none" opacity=".75"/>',
    bell:'<circle cy="33" r="4" fill="url(#metal)"/><path d="M-16 26q5-6 5-15Q-10 3 0 3t11 8q0 9 5 15l2 4q-18 5-36 0z" fill="url(#metal)" stroke="#ffdf91" stroke-width="1.4"/><path d="M-11 25q11 4 22 0M-6 10q-2 5-2 9" stroke="#fff1ba" fill="none" stroke-width="2" stroke-linecap="round"/>',
    ginger:'<path d="M-6 14C-17 4 0-4 7 4q7 6 0 12l11 4q6 4 1 8l-10-2 7 12q3 7-5 7L0 34l-10 11q-8 1-5-7l6-12-11 2q-5-5 1-8z" fill="#ba7843" stroke="#e7ae70" stroke-width="1.5"/><g fill="#fff0cc"><circle cx="-4" cy="9" r="1.6"/><circle cx="4" cy="9" r="1.6"/><circle cy="22" r="2"/><circle cy="29" r="2"/></g><path d="M-5 13q5 5 10 0M-17 23l5 2m23 13 4 1m-28-1 5-1" stroke="#fff0cc" stroke-width="1.8" fill="none" stroke-linecap="round"/>',
    icicle:'<path d="M-11 2L-15 12 0 48 15 12 10 2Z" fill="url(#ice)" stroke="#d6f7ff" stroke-width="1.4"/><path d="M-11 3l7 10 4 35 5-35 5-10M-15 12l11 1 9 0 10-1" fill="none" stroke="#edffff" stroke-width="1.3" opacity=".85"/>',
    gift:'<rect x="-17" y="12" width="34" height="27" rx="3" fill="url(#ruby)" stroke="#ffaf85" stroke-width="1.3"/><rect x="-19" y="9" width="38" height="8" rx="2" fill="#e77363" stroke="#ffc18b"/><path d="M-4 10h8v29h-8z" fill="url(#metal)"/><path d="M0 9Q-19 8-13 2q5-6 13 7Q7-4 13 2q6 6-13 7Z" fill="none" stroke="#f6cc77" stroke-width="2.6"/>'
  };
  ornaments.forEach((o,i)=>{
    const lx=o.side<0?-76:35;
    const tip=o.side<0?-29:29;
    art += '<g class="ornament" role="button" tabindex="0" aria-label="Открыть пожелание '+(i+1)+'" data-index="'+i+'" transform="translate('+o.x+' '+o.y+')">' +
      '<rect class="hit" x="'+(o.side<0?-78:-25)+'" y="-7" width="103" height="61" rx="12"/>' +
      '<g class="hanging"><path d="M0-5v10" stroke="#ddbb79" stroke-width="1.5"/>' +
      '<g class="bauble" transform="translate(0 9)">'+shapes[o.shape]+'</g></g>' +
      '<path class="pointer-line" d="M'+(o.side<0?-34:34)+' 23 L'+tip+' 23" stroke="#ffe2a2" stroke-width="2"/>' +
      '<path d="M'+tip+' 23l'+(o.side<0?-6:6)+' -4v8z" fill="#ffe2a2"/>' +
      '<rect class="tap-badge" x="'+lx+'" y="12" width="41" height="22" rx="11"/>' +
      '<text x="'+(lx+20.5)+'" y="27" text-anchor="middle" class="tap-text">тык</text>' +
      '<text class="mark" x="20" y="48" text-anchor="middle" font-size="13" fill="#fff9e9">✓</text></g>';
  });
  tree.innerHTML = art;


  const snow = document.getElementById("snow");
  for(let i=0;i<65;i++) {
    const flake=document.createElement("i");
    flake.className="flake";
    flake.style.setProperty("--x",between(0,100).toFixed(2)+"%");
    flake.style.setProperty("--s",between(2,5).toFixed(1)+"px");
    flake.style.setProperty("--o",between(.25,.72).toFixed(2));
    flake.style.setProperty("--d",between(10,24).toFixed(1)+"s");
    flake.style.setProperty("--delay","-"+between(0,24).toFixed(1)+"s");
    snow.append(flake);
  }

  const dialog = document.getElementById("message");
  const title = document.getElementById("message-title");
  const body = document.getElementById("message-body");
  const label = document.getElementById("message-label");
  const progress = document.getElementById("progress");
  const progressText = document.getElementById("progress-text");
  const opened = new Set();
  let lastTrigger = null;
  let finalShown = false;
  function showMessage(heading, text, category, trigger) {
    title.textContent=heading;
    body.textContent=text;
    label.textContent=category;
    lastTrigger=trigger;
    dialog.showModal();
  }
  function updateProgress() {
    progress.innerHTML=ornaments.map((_,i)=>'<i class="'+(opened.has(i)?"done":"")+'"></i>').join("");
    progress.setAttribute("aria-label","Открыто "+opened.size+" из "+ornaments.length+" пожеланий");
    progressText.textContent=opened.size===ornaments.length ? "Все пожелания открыты!" : opened.size ? "Открыто "+opened.size+" из "+ornaments.length : "Нажми на игрушку, чтобы открыть пожелание";
  }
  function openOrnament(el) {
    const i=Number(el.dataset.index), o=ornaments[i];
    opened.add(i);
    el.classList.add("opened");
    updateProgress();
    showMessage(o.title,o.body,"Пожелание "+(i+1)+" из "+ornaments.length,el);
  }
  tree.querySelectorAll(".ornament").forEach(el=>{
    el.addEventListener("click",()=>openOrnament(el));
    el.addEventListener("keydown",e=>{
      if(e.key==="Enter" || e.key===" ") { e.preventDefault(); openOrnament(el); }
    });
  });
  document.getElementById("open-letter").addEventListener("click",e=>{
    showMessage("С Новым годом!","Спасибо, что ты есть. Наша встреча одно из немногих событий в уже в прошлом году, которому я искренне рад. Пусть этот год принесёт тебе много радости, счастливых дней. Желаю, чтобы рядом всегда были тепло и вдохновение. Открой игрушки на ёлке — в каждой тебя ждёт маленькое пожелание.","Послание для тебя",e.currentTarget);
  });
  dialog.querySelector(".close").addEventListener("click",()=>dialog.close());
  dialog.querySelector(".dialog-done").addEventListener("click",()=>dialog.close());
  dialog.addEventListener("click",e=>{
    if(e.target===dialog) {
      const r=dialog.getBoundingClientRect();
      if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
    }
  });
  dialog.addEventListener("close",()=>{
    if(opened.size===ornaments.length && !finalShown) {
      finalShown=true;
      showMessage("Все чудеса найдены!","Пусть все эти пожелания станут частью твоего нового года. И пусть у тебя всегда будет причина улыбнуться. С праздником!","Последний сюрприз",lastTrigger);
    } else if(lastTrigger && typeof lastTrigger.focus==="function") lastTrigger.focus();
  });
  updateProgress();
})();
