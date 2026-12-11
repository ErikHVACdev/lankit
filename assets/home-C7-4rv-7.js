import{c as Y,a as _,i as v,$ as m,f as p,r as R,h as Z,t as ss,P as as,d as E,e as ts,g as es}from"./shell-CjXfjgbA.js";import{g as ns}from"./gaugeScale-BYQyhlDs.js";import{s as is}from"./superheat-Bys-EXZi.js";import{l as rs}from"./leakTest-BJ51L6rz.js";import{g as os,c as ls}from"./convert-HUMVN6_k.js";document.body.classList.add("home-page");const u=Y({title:null,onChange:()=>X(!0),body:`
  <main class="hm">
    <section class="hm-hero">
      <img class="hm-icon" src="/icon.svg" alt="" width="128" height="128" />
      <p class="hm-eyebrow">LanKit</p>
      <h1 class="hm-title">La bolsa de herramientas digitales del <span class="hm-grad">técnico 4.0</span></h1>
      <p class="hm-sub">Presión y temperatura, recalentamiento, estanqueidad, vacío y unidades. Con datos de CoolProp, del RSIF y del NIST, a un toque.</p>
    </section>

    <section class="hm-ref" aria-label="Refrigerante">
      <div class="hm-ref-text">
        <p class="hm-ref-label">Refrigerante</p>
        <p class="hm-ref-units" id="hm-units"></p>
      </div>
      ${_()}
    </section>

    <nav class="hm-tools" aria-label="Herramientas">
      <a class="hm-tool" href="pt.html">
        <div class="hm-tool-head">
          <p class="hm-kicker">${v("gauge")} <span>Manómetro y regla</span></p>
          <h2>Presión y temperatura</h2>
          <p>Saturación de 17 refrigerantes, con la ficha de seguridad del RSIF.</p>
        </div>
        <div class="hm-visual" id="v-pt"></div>
        <span class="hm-cta">Abrir ${v("arrow")}</span>
      </a>
      <a class="hm-tool sh" href="superheat.html">
        <div class="hm-tool-head">
          <p class="hm-kicker">${v("thermo")} <span>Puesta en marcha</span></p>
          <h2>Recalentamiento y subenfriamiento</h2>
          <p>Con la presión del manómetro y la temperatura de la tubería.</p>
        </div>
        <div class="hm-visual" id="v-sh"></div>
        <span class="hm-cta">Abrir ${v("arrow")}</span>
      </a>
      <a class="hm-tool leak" href="leak.html">
        <div class="hm-tool-head">
          <p class="hm-kicker">${v("shield")} <span>Pruebas</span></p>
          <h2>Estanqueidad y vacío</h2>
          <p>Prueba con nitrógeno compensada por temperatura, cronómetro y vacío en micras.</p>
        </div>
        <div class="hm-visual" id="v-leak"></div>
        <span class="hm-cta">Abrir ${v("arrow")}</span>
      </a>
      <a class="hm-tool conv" href="convert.html">
        <div class="hm-tool-head">
          <p class="hm-kicker">${v("convert")} <span>Unidades</span></p>
          <h2>Conversor</h2>
          <p>kW, frigorías, BTU/h, toneladas, bar, psi, micras, °F, CFM, GPM y tubería en pulgadas.</p>
        </div>
        <div class="hm-visual" id="v-conv"></div>
        <span class="hm-cta">Abrir ${v("arrow")}</span>
      </a>
    </nav>

    <footer class="hm-foot">
      <p class="brand" aria-label="BTI Pro"><b>BTI</b><span>Pro</span></p>
      <p>Datos: CoolProp 8.1.0 · RSIF (RD 552/2019, IF-02, tabla A).<br />Los resultados no sustituyen las instrucciones del fabricante.</p>
    </footer>
  </main>`}),A=matchMedia("(prefers-reduced-motion: reduce)").matches,D="cubic-bezier(0.2, 0.8, 0.2, 1)";function G(t,s,a,l=1400){if(A){t.textContent=p(s,a);return}const e=performance.now(),d=c=>{const n=Math.min(1,(c-e)/l),i=1-Math.pow(1-n,3);t.textContent=p(s*i,a),n<1&&requestAnimationFrame(d)};requestAnimationFrame(d)}const k=130,M=128,g=100,x=-112,L=112,S=(t,s)=>{const a=t*Math.PI/180;return[k+s*Math.sin(a),M-s*Math.cos(a)]};function N(t){const s=u.ref(),a=R("installer-kit.ruler.v1"),l=Z(s)&&a.curve==="bubble"?"bubble":"dew",{min:e,max:d}=ss(s),c=Math.min(d,Math.max(e,typeof a.tC=="number"?a.tC:-10)),n=as.find(h=>h.id===u.prefs.unit),i=h=>ts(es(s,h,l),n.id,u.prefs.altitude),r=ns(i(e),i(Math.min(d,65)),n.gauge,n.id==="psig"?-14.5:-1),o=i(c),$=Math.min(1,Math.max(0,(o-r.pMin)/(r.pMax-r.pMin))),b=x+$*(L-x);let F="";for(let h=Math.ceil(r.pMin/r.major)*r.major;h<=r.pMax+1e-9;h+=r.major){const I=x+(h-r.pMin)/(r.pMax-r.pMin)*(L-x),[K,z]=S(I,g-16),[O,J]=S(I,g-24),[Q,W]=S(I,g-38);F+=`<line x1="${K}" y1="${z}" x2="${O}" y2="${J}" class="g-tick"/><text x="${Q}" y="${W+4}" class="g-num">${p(h||0,0)}</text>`}const[w,C]=S(x,g),[P,f]=S(L,g),y=`M${w} ${C} A${g} ${g} 0 1 1 ${P} ${f}`;if(m("v-pt").innerHTML=`
  <svg viewBox="0 0 260 226" class="hm-gauge" role="img" aria-label="${s.id}: ${p(c,1)} °C a ${p(o,E(n.id))} ${n.label}">
    <defs>
      <linearGradient id="g-brand" x1="0" x2="1" y1="0" y2="0">
        <stop offset="0" stop-color="#FF9F0A"/><stop offset="0.5" stop-color="#FF6B3D"/><stop offset="1" stop-color="#FF375F"/>
      </linearGradient>
    </defs>
    <path d="${y}" class="g-track" pathLength="1"/>
    <path d="${y}" class="g-fill" pathLength="1" id="g-fill" style="stroke-dasharray:${$} 1"/>
    ${F}
    <g id="g-needle" style="transform:rotate(${b}deg)">
      <line x1="${k}" y1="${M+10}" x2="${k}" y2="${M-g+18}" class="g-needle"/>
    </g>
    <circle cx="${k}" cy="${M}" r="7" class="g-hub"/>
    <text x="${k}" y="${M+70}" class="g-big"><tspan id="g-t">${p(c,1)}</tspan><tspan class="g-unit" dx="4">°C</tspan></text>
    <text x="${k}" y="${M+94}" class="g-small">${s.id} · ${p(o,E(n.id)).replace(/\./g,"")} ${n.label}</text>
  </svg>`,!t||A)return;const T={duration:1700,easing:"cubic-bezier(0.34, 1.32, 0.5, 1)",fill:"both"};m("g-needle").animate([{transform:`rotate(${x}deg)`},{transform:`rotate(${b}deg)`}],T),m("g-fill").animate([{strokeDasharray:"0 1"},{strokeDasharray:`${$} 1`}],{...T,easing:D}),G(m("g-t"),c,1,1700)}function U(t){const s=R("installer-kit.superheat.v1"),a=s.mode==="subcool"?"subcool":"superheat",l=s[a];let e=null;try{l&&Number.isFinite(l.pAbs)&&Number.isFinite(l.pipeT)&&(e=is(u.ref(),a,l.pAbs,l.pipeT))}catch{e=null}const d=a==="subcool"?"subenfriamiento":"recalentamiento";if(!e){m("v-sh").innerHTML=`<div class="sh-mini"><p class="sh-mini-num"><b>—</b><span>K</span></p><p class="sh-mini-cap">Aún sin medidas con ${u.prefs.refId}</p></div>`;return}const c=l.pipeT,n=Math.min(e.tSat,c),i=Math.max(e.tSat,c),r=Math.max(4,(i-n)*.6),o=b=>8+(b-(n-r))/(i-n+2*r)*84,$=e.delta<0;m("v-sh").innerHTML=`
  <div class="sh-mini${$?" bad":""}">
    <p class="sh-mini-num"><b id="sh-n">${p(e.delta,1)}</b><span>K</span></p>
    <p class="sh-mini-cap">de ${d} · ${u.prefs.refId}</p>
    <div class="sh-mini-bar">
      <i class="sh-mini-seg" id="sh-seg" style="left:${o(n)}%;width:${o(i)-o(n)}%"></i>
      <i class="sh-mini-dot sat" style="left:${o(e.tSat)}%"></i>
      <i class="sh-mini-dot pipe" style="left:${o(c)}%"></i>
    </div>
    <div class="sh-mini-legend"><span><i class="sat"></i>Saturación ${p(e.tSat,1)} °C</span><span><i class="pipe"></i>Tubería ${p(c,1)} °C</span></div>
  </div>`,!(!t||A)&&(G(m("sh-n"),e.delta,1,1500),m("sh-seg").animate([{transform:"scaleX(0)"},{transform:"scaleX(1)"}],{duration:1200,delay:200,easing:D,fill:"both"}))}function V(t){const s=R("installer-kit.leak.v1"),a=f=>typeof f=="number"&&Number.isFinite(f)?f:null,l=a(s.startedAt),e=a(s.endedAt),d=(a(s.targetMin)??30)*6e4,c=l?(e??Date.now())-l:0,n=Math.min(1,c/d),i=2*Math.PI*70,r=f=>String(f).padStart(2,"0"),o=Math.floor(c/1e3),$=o>=3600?`${Math.floor(o/3600)}:${r(Math.floor(o%3600/60))}`:`${r(Math.floor(o/60))}:${r(o%60)}`;let b="Sin prueba en marcha";const F=a(s.p1),w=a(s.p2),C=a(s.t1),P=a(s.t2);if(l&&F&&w&&C!==null&&P!==null)try{const f=rs(F,C,w,P),y=u.prefs.unit,T=y==="kpaa"?1e3:y==="psig"?6894.757:1e5,h=u.unitLabel().replace(/ \((man|abs)\.\)/,"");b=e?`Terminada · pérdida ${p(f.loss/T,y==="kpaa"?0:2)} ${h}`:"Prueba en marcha"}catch{b="Prueba en marcha"}m("v-leak").innerHTML=`
  <div class="lk-mini">
    <svg viewBox="0 0 180 180" class="lk-mini-svg" aria-hidden="true">
      <defs><linearGradient id="lkm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2C7FA0"/><stop offset=".55" stop-color="#7D7AFF"/><stop offset="1" stop-color="#BF5AF2"/></linearGradient></defs>
      <circle cx="90" cy="90" r="70" class="lkm-track"/>
      <circle cx="90" cy="90" r="70" class="lkm-fill" id="lkm-fill" style="stroke-dasharray:${n*i} ${i}"/>
    </svg>
    <div class="lk-mini-txt"><b>${$}</b><span>${b}</span></div>
  </div>`,t&&!A&&m("lkm-fill").animate([{strokeDasharray:`0 ${i}`},{strokeDasharray:`${Math.max(n,.02)*i} ${i}`}],{duration:1400,easing:D,fill:"both"})}const B=[["power",1,"tr","kw"],["power",12e3,"btu","frig"],["pressure",1,"bar","psi"],["pressure",500,"micron","mbar"],["length",7/8,"in","mm"],["air",1e3,"m3h","cfm"],["temp",-40,"c","f"]];let q=0,H=0;function cs(){const t=s=>{const[a,l,e,d]=B[s%B.length],c=os(a),n=c.units.find(o=>o.id===e),i=c.units.find(o=>o.id===d);return`<p class="cv-mini-a">${a==="length"?'7/8"':`${p(l,Number.isInteger(l)?0:3)} ${n.label.split(" ")[0]}`}</p><p class="cv-mini-eq">=</p><p class="cv-mini-b">${p(ls(c,l,e,d),i.dec>2?3:i.dec)} <span>${i.label.split(" ")[0]}</span></p>`};m("v-conv").innerHTML=`<div class="cv-mini" id="cv-mini">${t(q)}</div>`,clearInterval(H),!A&&(H=window.setInterval(()=>{const s=document.getElementById("cv-mini");s&&(s.classList.add("out"),setTimeout(()=>{q++,s.innerHTML=t(q),s.classList.remove("out")},380))},2600))}function X(t){m("hm-units").textContent=`${u.unitLabel()} · ${p(u.prefs.altitude,0)} m de altitud`,N(t),U(t),V(t),cs()}X(!1);const j=new IntersectionObserver(t=>{for(const s of t)s.isIntersecting&&(j.unobserve(s.target),s.target.classList.add("in"),s.target.querySelector("#v-pt")&&N(!0),s.target.querySelector("#v-sh")&&U(!0),s.target.querySelector("#v-leak")&&V(!0))},{threshold:.35});document.querySelectorAll(".hm-tool").forEach(t=>j.observe(t));
