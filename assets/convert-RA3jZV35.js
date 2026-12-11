import{r as T,c as w,i as k,$ as s,p as I,b as M,f as L}from"./shell-CjXfjgbA.js";import{Q as N,c as b,P as x,g as C}from"./convert-HUMVN6_k.js";const E="installer-kit.convert.v1",l=T(E),p={q:N.some(t=>t.id===l.q)?l.q:"power",picks:l.picks&&typeof l.picks=="object"?l.picks:{}},j=()=>localStorage.setItem(E,JSON.stringify(p)),g=()=>C(p.q);function c(){const t=g(),e=p.picks[t.id],i=v=>t.units.some(r=>r.id===v);if(e&&i(e.from)&&i(e.to)&&Number.isFinite(e.value))return e;const n={from:t.from,to:t.to,value:t.id==="temp"?20:1};return p.picks[t.id]=n,n}function m(t,e){if(!Number.isFinite(t))return"—";const i=Math.abs(t),n=i>=1e3?Math.min(e,1):i>=100?Math.min(e,2):i>0&&i<.01?e+3:e;return L(t,n)}w({title:"Conversor de unidades",body:`
  <main class="layout cv-layout">
    <section class="hero cv-hero" aria-label="Conversión">
      <div class="cv-tabs" role="tablist" aria-label="Magnitud">
        ${N.map(t=>`<button type="button" role="tab" data-q="${t.id}">${k(t.icon)}<span>${t.name}</span></button>`).join("")}
      </div>

      <div class="cv-box">
        <label class="cv-row from">
          <span class="cv-cap">De</span>
          <input id="cv-in" inputmode="decimal" autocomplete="off" enterkeyhint="done" aria-label="Valor" />
          <select id="cv-from" aria-label="Unidad de origen"></select>
        </label>
        <button type="button" class="cv-swap" id="cv-swap" aria-label="Intercambiar unidades">${k("swap")}</button>
        <div class="cv-row to">
          <span class="cv-cap">A</span>
          <output id="cv-out" aria-live="polite"></output>
          <select id="cv-to" aria-label="Unidad de destino"></select>
        </div>
        <p class="err" id="cv-err" role="alert"></p>
      </div>
      <p class="cv-formula" id="cv-formula"></p>
    </section>

    <section class="side">
      <div class="card cv-all">
        <p class="cv-all-title">En todas las unidades</p>
        <div class="cv-list" id="cv-list"></div>
      </div>
      <div class="card cv-pipes" id="cv-pipes">
        <p class="cv-all-title">Tubería de cobre frigorífico (diámetro exterior)</p>
        <div class="cv-pipe-grid" id="cv-pipe-grid"></div>
      </div>
      <p class="tag">Factores exactos o de NIST SP 811 (apéndice B). La frigoría es 1 kcal/h de frío (1,163 W) y la tonelada de refrigeración, 12 000 BTU/h.</p>
    </section>
  </main>`});const d=s("cv-in"),f=s("cv-from"),h=s("cv-to"),y=[...document.querySelectorAll(".cv-tabs button")];function o(t){const e=g(),i=c();y.forEach(a=>a.setAttribute("aria-selected",String(a.dataset.q===e.id)));const n=e.units.map(a=>`<option value="${a.id}">${a.label}</option>`).join("");f.innerHTML=n,h.innerHTML=n,f.value=i.from,h.value=i.to;const v=e.units.find(a=>a.id===i.from),r=e.units.find(a=>a.id===i.to);t!=="in"&&(d.value=m(i.value,v.dec+2).replace(/\./g,"").replace(/(,\d*?)0+$/,"$1").replace(/,$/,""));const $=b(e,i.value,i.from,i.to),u=s("cv-out");u.textContent=Number.isNaN($)?"—":m($,r.dec),u.classList.remove("pop"),u.offsetWidth,u.classList.add("pop"),s("cv-err").textContent=Number.isNaN($)&&e.id==="temp"?"Por debajo del cero absoluto.":"";const S=b(e,1,i.from,i.to);s("cv-formula").textContent=e.id==="temp"?"°F = °C × 9/5 + 32 · K = °C + 273,15":`1 ${v.label} = ${m(S,Math.max(r.dec,4))} ${r.label}`,s("cv-list").innerHTML=e.units.filter(a=>a.id!==i.from).map(a=>{const q=b(e,i.value,i.from,a.id);return`<button type="button" class="cv-item${a.id===i.to?" on":""}" data-u="${a.id}"><span>${a.label}</span><b>${m(q,a.dec)}</b></button>`}).join(""),s("cv-pipes").hidden=e.id!=="length",e.id==="length"&&(s("cv-pipe-grid").innerHTML=x.map(a=>`<button type="button" class="cv-pipe" data-in="${a.inches}"><b>${a.label}</b><span>${L(a.inches*25.4,3).replace(/(,\d*?)0+$/,"$1").replace(/,$/,"")} mm</span></button>`).join("")),j()}y.forEach(t=>t.addEventListener("click",()=>{p.q=t.dataset.q,o(),t.scrollIntoView({block:"nearest",inline:"center",behavior:"smooth"})}));f.addEventListener("change",()=>{c().from=f.value,o()});h.addEventListener("change",()=>{c().to=h.value,o()});s("cv-swap").addEventListener("click",()=>{const t=c(),e=b(g(),t.value,t.from,t.to);[t.from,t.to]=[t.to,t.from],Number.isFinite(e)&&(t.value=e);const i=s("cv-swap");i.classList.remove("spin"),i.offsetWidth,i.classList.add("spin"),o()});s("cv-list").addEventListener("click",t=>{const e=t.target.closest("[data-u]");e&&(c().to=e.dataset.u,o())});s("cv-pipe-grid").addEventListener("click",t=>{const e=t.target.closest("[data-in]");if(!e)return;const i=c();i.from="in",i.to="mm",i.value=Number(e.dataset.in),o()});d.addEventListener("input",()=>{const t=I(d.value);if(!Number.isFinite(t)){s("cv-err").textContent=d.value.trim()?"Escribe un número.":"";return}c().value=t,o("in")});M(d,()=>o());o();
