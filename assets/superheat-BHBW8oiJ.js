import{r as J,c as X,l as D,a as K,$ as a,f as c,h as V,j as _,k as B,p as I,b as W,t as Q,g as Y,d as Z,e as ee,n as te}from"./shell-CjXfjgbA.js";import{s as ae}from"./superheat-Bys-EXZi.js";const G="installer-kit.superheat.v1",L=J(G),O=e=>{const t=e;return t&&Number.isFinite(t.pAbs)&&Number.isFinite(t.pipeT)?{pAbs:t.pAbs,pipeT:t.pipeT}:null},o={mode:L.mode==="subcool"?"subcool":"superheat",superheat:O(L.superheat),subcool:O(L.subcool)},se=()=>localStorage.setItem(G,JSON.stringify(o)),ne={superheat:{result:"Recalentamiento",p:"Presión de baja",pipe:"Tubería de aspiración",how:"Presión de baja en el manómetro y temperatura de la aspiración a la salida del evaporador, con la sonda aislada.",curve:"rocío",ok:"Vapor recalentado",bad:"Sin recalentamiento: la tubería está por debajo de la saturación y puede volver líquido al compresor."},subcool:{result:"Subenfriamiento",p:"Presión de alta",pipe:"Tubería de líquido",how:"Presión de alta en el manómetro y temperatura de la línea de líquido a la salida del condensador, con la sonda aislada.",curve:"burbuja",ok:"Líquido subenfriado",bad:"Sin subenfriamiento: la tubería está por encima de la saturación y puede haber gas en la línea de líquido."}},g=X({title:"Recalentamiento y subenfriamiento",onChange:()=>d(),body:`
  <main class="layout">
    <section class="hero sh-hero" aria-label="Resultado">
      <div class="hero-bar">${K()}</div>
      <div class="seg mode-seg" role="radiogroup" aria-label="Medida">
        <button type="button" role="radio" data-mode="superheat">Recalentamiento</button>
        <button type="button" role="radio" data-mode="subcool">Subenfriamiento</button>
      </div>
      <div class="sh-result" aria-live="polite">
        <p class="sh-label" id="sh-label"></p>
        <p class="sh-value"><b id="sh-value"></b><span>K</span></p>
        <p class="sh-state" id="sh-state"></p>
      </div>
      <div class="thermo" id="thermo"></div>
      <p class="sh-detail" id="sh-detail"></p>
    </section>

    <section class="side">
      <p class="how" id="sh-how"></p>
      <div class="readouts">
        <div class="tile warm">
          <label for="p" id="p-label"></label>
          <div class="tile-row">
            <button type="button" class="step" data-step="p" data-dir="-1" aria-label="Bajar presión">−</button>
            <input id="p" inputmode="decimal" autocomplete="off" enterkeyhint="next" />
            <button type="button" class="step" data-step="p" data-dir="1" aria-label="Subir presión">+</button>
          </div>
          <p class="tile-unit" id="p-unit"></p>
          <p class="err" id="p-err" role="alert"></p>
        </div>
        <div class="tile pipe">
          <label for="pipe" id="pipe-label"></label>
          <div class="tile-row">
            <button type="button" class="step" data-step="pipe" data-dir="-1" aria-label="Bajar temperatura de tubería">−</button>
            <input id="pipe" inputmode="decimal" autocomplete="off" enterkeyhint="done" />
            <button type="button" class="step" data-step="pipe" data-dir="1" aria-label="Subir temperatura de tubería">+</button>
          </div>
          <p class="tile-unit">°C</p>
          <p class="err" id="pipe-err" role="alert"></p>
        </div>
      </div>
      <p class="tag">Cálculo exacto dentro del modelo · ${D}. En las mezclas con deslizamiento se usa la curva de rocío para el recalentamiento y la de burbuja para el subenfriamiento. Los valores correctos para cada equipo los da su fabricante.</p>
    </section>
  </main>`}),u=g.prefs,$=g.ref,b=a("p"),m=a("pipe"),H=[...document.querySelectorAll(".mode-seg button")],w=.5,U=e=>e==="superheat"?"dew":"bubble",E=e=>{try{return te($(),e,U(o.mode)),!0}catch{return!1}};function M(){const e=o[o.mode];if(e&&E(e.pAbs))return e;const{min:t,max:s}=Q($()),r=o.mode==="superheat"?Math.max(t,Math.min(0,s-5)):Math.max(t,Math.min(40,s-5)),i={pAbs:Y($(),r,U(o.mode)),pipeT:o.mode==="superheat"?r+6:r-5};return o[o.mode]=i,i}const z=e=>ee(e,u.unit,u.altitude),P=e=>c(z(e),Z(u.unit)).replace(/\./g,"");function d(e){const t=M(),s=ne[o.mode];H.forEach(f=>f.setAttribute("aria-checked",String(f.dataset.mode===o.mode))),a("sh-how").textContent=s.how,a("p-label").textContent=s.p,a("pipe-label").textContent=s.pipe,a("p-unit").textContent=g.unitLabel(),e!=="p"&&(b.value=P(t.pAbs),a("p-err").textContent=""),e!=="pipe"&&(m.value=c(t.pipeT,1),a("pipe-err").textContent="");const{tSat:r,delta:i}=ae($(),o.mode,t.pAbs,t.pipeT),h=i<0;a("sh-label").textContent=s.result,a("sh-value").textContent=c(i,1);const T=a("sh-state");T.textContent=h?s.bad:s.ok,T.classList.toggle("bad",h),a("sh-value").classList.toggle("bad",h);const v=V($())?s.curve:"saturación";a("sh-detail").innerHTML=`T de ${v} <b>${c(r,1)} °C</b> a <b>${P(t.pAbs)} ${g.unitLabel()}</b>`,oe(r,t.pipeT,v,h),se()}function oe(e,t,s,r){const v=Math.min(e,t),f=Math.max(e,t),C=Math.max(10,f-v),x=C>40?10:C>16?5:2,A=Math.floor((v-C*.25)/x)*x,k=Math.ceil((f+C*.25)/x)*x,y=n=>16+(n-A)/(k-A)*288;let R="";for(let n=A;n<=k+1e-9;n+=x)R+=`<line class="th-tick" x1="${y(n)}" x2="${y(n)}" y1="50" y2="56"/><text class="th-num" x="${y(n)}" y="70">${c(n,0)}</text>`;const l=y(e),p=y(t),S=70;let j=l,F=p;if(Math.abs(l-p)<S){const n=(l+p)/2,q=p>=l?1:-1;F=n+q*S/2,j=n-q*S/2}const N=n=>Math.min(280,Math.max(40,n));a("thermo").innerHTML=`
  <svg viewBox="0 0 320 76" class="thermo-svg" role="img" aria-label="Saturación ${c(e,1)} °C, tubería ${c(t,1)} °C">
    <defs>
      <linearGradient id="th-grad" gradientUnits="userSpaceOnUse" x1="${Math.min(l,p)}" y1="0" x2="${Math.max(l,p)+.01}" y2="0">
        <stop offset="0" stop-color="#2C7FA0"/><stop offset=".55" stop-color="#30C4C9"/><stop offset="1" stop-color="#30D158"/>
      </linearGradient>
    </defs>
    <line class="th-track" x1="16" x2="304" y1="42" y2="42"/>
    <line class="th-band${r?" bad":""}" x1="${Math.min(l,p)}" x2="${Math.max(l,p)}" y1="42" y2="42"/>
    ${R}
    <circle class="th-sat" cx="${l}" cy="42" r="7"/>
    <circle class="th-pipe" cx="${p}" cy="42" r="7"/>
    <text class="th-lbl sat" x="${N(j)}" y="22">${s} ${c(e,1)}</text>
    <text class="th-lbl pipe" x="${N(F)}" y="22">tubería ${c(t,1)}</text>
  </svg>`}H.forEach(e=>e.addEventListener("click",()=>{o.mode=e.dataset.mode,d()}));_(document,(e,t)=>{const s=M();if(e==="pipe")s.pipeT=Math.min(150,Math.max(-80,Math.round((s.pipeT+t*w)/w)*w));else{const r=g.pStep(),i=B(Math.round((z(s.pAbs)+t*r)/r)*r,u.unit,u.altitude);if(!E(i))return;s.pAbs=i}d()});b.addEventListener("input",()=>{const e=I(b.value);if(!Number.isFinite(e)){a("p-err").textContent=b.value.trim()?"Escribe un número.":"";return}const t=B(e,u.unit,u.altitude);if(!E(t)){a("p-err").textContent="Fuera del rango de cálculo para este refrigerante.";return}a("p-err").textContent="",M().pAbs=t,d("p")});m.addEventListener("input",()=>{const e=I(m.value);if(!Number.isFinite(e)||e<-80||e>150){a("pipe-err").textContent=m.value.trim()?"Escribe una temperatura entre −80 y 150 °C.":"";return}a("pipe-err").textContent="",M().pipeT=e,d("pipe")});W(b,()=>d());W(m,()=>d());b.addEventListener("keydown",e=>e.key==="Enter"&&m.focus());d();
