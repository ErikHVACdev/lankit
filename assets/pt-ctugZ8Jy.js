import{f as d,r as Tt,c as jt,S as Ot,l as Pt,a as Ut,i as N,$ as p,m as Bt,t as Y,g as Q,n as V,j as Dt,p as mt,b as Nt,o as Rt,G as It,d as bt,e as gt,h as Ht,k as zt}from"./shell-CtY3W5Uv.js";import{g as qt}from"./gaugeScale-BYQyhlDs.js";const Yt="http://www.w3.org/2000/svg",s=200,b=-135,E=135;function c(t,e={}){const a=document.createElementNS(Yt,t);for(const[n,i]of Object.entries(e))a.setAttribute(n,String(i));return a}const pt=t=>t*Math.PI/180,h=(t,e)=>[s+t*Math.sin(pt(e)),s-t*Math.cos(pt(e))];function J(t,e,a){const[n,i]=h(t,e),[g,w]=h(t,a);return`M${n} ${i} A${t} ${t} 0 ${a-e>180?1:0} 1 ${g} ${w}`}function _t(t,e){const a=c("svg",{viewBox:"0 0 400 400",class:"gauge-svg",role:"slider",tabindex:0,"aria-label":"Manómetro: gira la aguja para cambiar la presión"});a.innerHTML=`
    <defs>
      <radialGradient id="g-face" cx="50%" cy="38%" r="70%">
        <stop offset="0" stop-color="#18181b"/><stop offset="1" stop-color="#050505"/>
      </radialGradient>
      <linearGradient id="g-bezel" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#5a5a5e"/><stop offset=".45" stop-color="#1c1c1e"/><stop offset="1" stop-color="#3a3a3c"/>
      </linearGradient>
      <linearGradient id="g-press" gradientUnits="userSpaceOnUse" x1="24" y1="0" x2="376" y2="0">
        <stop offset="0" stop-color="#FF9F0A"/><stop offset=".5" stop-color="#FF6B3D"/><stop offset="1" stop-color="#FF375F"/>
      </linearGradient>
      <linearGradient id="g-temp" gradientUnits="userSpaceOnUse" x1="84" y1="0" x2="316" y2="0">
        <stop offset="0" stop-color="#2C7FA0"/><stop offset="1" stop-color="#40C8E0"/>
      </linearGradient>
      <linearGradient id="g-temp-text" gradientUnits="userSpaceOnUse" x1="140" y1="0" x2="260" y2="0">
        <stop offset="0" stop-color="#2C7FA0"/><stop offset=".5" stop-color="#40C8E0"/><stop offset="1" stop-color="#7DE3F2"/>
      </linearGradient>
      <linearGradient id="g-press-text" gradientUnits="userSpaceOnUse" x1="130" y1="0" x2="270" y2="0">
        <stop offset="0" stop-color="#FF9F0A"/><stop offset="1" stop-color="#FF375F"/>
      </linearGradient>
      <linearGradient id="g-glass" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stop-color="#fff" stop-opacity=".10"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/>
      </linearGradient>
      <filter id="g-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="0" dy="3" stdDeviation="3" flood-color="#000" flood-opacity=".55"/>
      </filter>
    </defs>`,t.append(a);const n=c("g"),i=c("g",{class:"needle",filter:"url(#g-shadow)"});i.append(c("path",{d:`M${s-5} ${s+26} L${s-2} ${s-168} L${s+2} ${s-168} L${s+5} ${s+26} Z`,class:"needle-body"}),c("circle",{cx:s,cy:s,r:13,class:"hub"}),c("circle",{cx:s,cy:s,r:4,class:"hub-dot"}));const g=c("text",{x:s,y:262,class:"g-read-t","text-anchor":"middle"}),w=c("text",{x:s,y:284,class:"g-read-u","text-anchor":"middle"});w.textContent="°C saturación";const P=c("text",{x:s,y:318,class:"g-read-p","text-anchor":"middle"}),at=c("text",{x:s,y:128,class:"g-ref","text-anchor":"middle"}),nt=c("path",{d:J(176,b,E),class:"p-fill",pathLength:1}),$t=c("ellipse",{cx:s,cy:120,rx:150,ry:92,fill:"url(#g-glass)","pointer-events":"none"});a.append(c("circle",{cx:s,cy:s,r:198,fill:"url(#g-bezel)"}),c("circle",{cx:s,cy:s,r:186,fill:"url(#g-face)",class:"face"}),n,nt,at,g,w,P,i,$t);let U=null,B=b,L=b,D=0,_=0;const wt=matchMedia("(prefers-reduced-motion: reduce)").matches,S=l=>{if(!U)return b;const{pMin:o,pMax:x}=U.scale,v=Math.min(1,Math.max(0,(l-o)/(x-o)));return b+v*(E-b)},At=l=>{const{pMin:o,pMax:x}=U.scale;return o+(l-b)/(E-b)*(x-o)};function Lt(l){U=l,n.replaceChildren();const{pMin:o,pMax:x,major:v,minor:A}=l.scale;o<0&&n.append(c("path",{d:J(176,S(o),S(0)),class:"vac-band"})),n.append(c("path",{d:J(176,b,E),class:"p-track"}));const Ft=Math.ceil(o/A-1e-9),Et=Math.floor(x/A+1e-9);for(let f=Ft;f<=Et;f++){const u=f*A,m=Math.abs(u/v-Math.round(u/v))<1e-6,M=S(u),[G,F]=h(176,M),[k,T]=h(m?158:167,M);if(n.append(c("line",{x1:G,y1:F,x2:k,y2:T,class:m?"pt-major":"pt-minor"})),m){const[Gt,kt]=h(142,M),ut=c("text",{x:Gt,y:kt+5,class:"pl","text-anchor":"middle"});ut.textContent=d(Math.abs(u)<1e-9?0:u,v<1?1:0),n.append(ut)}}if(o<0&&Math.abs(o/v-Math.round(o/v))>1e-6&&S(0)-S(o)>9){const f=S(o),[u,m]=h(176,f),[M,G]=h(158,f);n.append(c("line",{x1:u,y1:m,x2:M,y2:G,class:"pt-major"}));const[F,k]=h(142,f),T=c("text",{x:F,y:k+5,class:"pl","text-anchor":"middle"});T.textContent=d(o,0),n.append(T)}n.append(c("path",{d:J(116,b,E),class:"t-track"}));const it=Math.ceil(l.tMin),lt=Math.floor(l.tMax),ct=[],W=f=>{const u=l.pressureAt(f);return u===null||u<o||u>x?null:S(u)};for(let f=it;f<=lt;f++){const u=W(f);if(u===null)continue;const m=f%5===0,M=W(f-1);if(!m&&M!==null&&u-M<1.2)continue;const[G,F]=h(116,u),[k,T]=h(m?126:121,u);n.append(c("line",{x1:G,y1:F,x2:k,y2:T,class:m?"tt-major":"tt-minor"}))}for(const f of[10,5])for(let u=Math.ceil(it/f)*f;u<=lt;u+=f){const m=W(u);if(m===null||ct.some(k=>Math.abs(k-m)<11))continue;ct.push(m);const[M,G]=h(100,m),F=c("text",{x:M,y:G+4,class:"tl","text-anchor":"middle"});F.textContent=d(u,0),n.append(F)}const dt=c("text",{x:s,y:150,class:"g-unit","text-anchor":"middle"});dt.textContent=l.unitLabel,n.append(dt),at.textContent=l.refLabel}function X(l){i.setAttribute("transform",`rotate(${l} ${s} ${s})`);const o=Math.min(1,Math.max(0,(l-b)/(E-b)));nt.style.strokeDasharray=`${o} 1`}function st(){D=(D+(B-L)*.16)*.72,L+=D,X(L),Math.abs(B-L)>.02||Math.abs(D)>.02?_=requestAnimationFrame(st):(L=B,X(L),_=0)}function St(l,o,x,v=!1){B=S(l),g.textContent=d(o,1),P.textContent=x,a.setAttribute("aria-valuetext",`${x}, ${d(o,1)} °C`),v||wt?(L=B,D=0,X(L)):_||(_=requestAnimationFrame(st))}let K=!1;function rt(l){if(!U)return;const o=a.getBoundingClientRect(),x=(l.clientX-o.left)/o.width*400-s,v=(l.clientY-o.top)/o.height*400-s;let A=Math.atan2(x,-v)*180/Math.PI;(A>E||A<b)&&(A=A>0?E:b),e(At(A))}a.addEventListener("pointerdown",l=>{K=!0,a.setPointerCapture(l.pointerId),a.classList.add("grab"),rt(l)}),a.addEventListener("pointermove",l=>K&&rt(l));const ot=()=>{K=!1,a.classList.remove("grab")};return a.addEventListener("pointerup",ot),a.addEventListener("pointercancel",ot),{draw:Lt,set:St,svg:a}}const xt="installer-kit.ruler.v1",R=Tt(xt),r={curve:R.curve==="bubble"?"bubble":"dew",tC:typeof R.tC=="number"&&Number.isFinite(R.tC)?R.tC:-10,view:R.view==="ruler"?"ruler":"gauge"},Jt=()=>localStorage.setItem(xt,JSON.stringify(r)),$=jt({title:"Presión y temperatura",onChange:()=>et(!1),body:`
  <main class="layout">
    <section class="hero" aria-label="Instrumento">
      <div class="hero-bar">
        ${Ut()}
        <div class="seg view-seg" role="radiogroup" aria-label="Vista">
          <button type="button" role="radio" data-view="gauge" aria-label="Manómetro">${N("gauge")}</button>
          <button type="button" role="radio" data-view="ruler" aria-label="Regla">${N("ruler")}</button>
        </div>
      </div>

      <div class="instrument">
        <div id="gauge" class="gauge-wrap"></div>
        <div id="ruler" class="ruler-wrap" hidden>
          <div class="ruler-head"><span id="ruler-unit"></span><span>°C</span></div>
        </div>
      </div>
      <p class="hint-drag">${N("hand")} Gira la aguja o arrastra la regla</p>

      <div class="curve" id="curve-box">
        <div class="seg curve-seg" role="radiogroup" aria-label="Curva de saturación">
          <button type="button" role="radio" data-curve="bubble">Burbuja</button>
          <button type="button" role="radio" data-curve="dew">Rocío</button>
        </div>
        <p class="glide" id="glide"></p>
      </div>
    </section>

    <section class="side">
      <div class="readouts">
        <div class="tile warm">
          <label for="p">Presión</label>
          <div class="tile-row">
            <button type="button" class="step" data-step="p" data-dir="-1" aria-label="Bajar presión">−</button>
            <input id="p" inputmode="decimal" autocomplete="off" enterkeyhint="done" />
            <button type="button" class="step" data-step="p" data-dir="1" aria-label="Subir presión">+</button>
          </div>
          <p class="tile-unit" id="p-unit"></p>
          <p class="err" id="p-err" role="alert"></p>
        </div>
        <div class="tile cold">
          <label for="t">Temperatura de saturación</label>
          <div class="tile-row">
            <button type="button" class="step" data-step="t" data-dir="-1" aria-label="Bajar temperatura">−</button>
            <input id="t" inputmode="decimal" autocomplete="off" enterkeyhint="done" />
            <button type="button" class="step" data-step="t" data-dir="1" aria-label="Subir temperatura">+</button>
          </div>
          <p class="tile-unit">°C</p>
          <p class="err" id="t-err" role="alert"></p>
        </div>
      </div>

      <details class="card" open>
        <summary><span>Seguridad y medio ambiente</span><span class="badge" id="badge"></span>${N("chevron")}</summary>
        <dl class="facts" id="safety"></dl>
        <p class="tag">Dato reglamentario · ${Ot}</p>
      </details>

      <details class="card">
        <summary><span>Datos del fluido</span>${N("chevron")}</summary>
        <dl class="facts" id="facts"></dl>
        <p class="tag">Cálculo exacto dentro del modelo · ${Pt} (ecuaciones de estado de referencia)</p>
      </details>
    </section>
  </main>`}),y=$.prefs,C=$.ref,I=p("p"),H=p("t"),vt=[...document.querySelectorAll(".curve-seg button")],ht=[...document.querySelectorAll(".view-seg button")],Z=.5;function z(t){try{return V(C(),zt(t,y.unit,y.altitude),r.curve)}catch{return null}}function j(t){try{return gt(Q(C(),t,r.curve),y.unit,y.altitude)}catch{return null}}let ft=Math.round(r.tC);function q(t){const{min:e,max:a}=Y(C());r.tC=Math.min(a,Math.max(e,t));const n=Math.round(r.tC);n!==ft&&(ft=n,navigator.vibrate?.(4)),O()}const tt=_t(p("gauge"),t=>{const e=z(t),{min:a,max:n}=Y(C());q(e!==null?e:t<(j(a)??0)?a:n)}),yt=Bt(p("ruler"),t=>q(t));function Vt(){const t=C(),{min:e,max:a}=Y(t),n=j(e),i=j(Math.min(a,65)),g=y.unit==="psig"?-14.5:-1;tt.draw({scale:qt(n,i,$.isGaugeUnit(),g),pDecimals:bt(y.unit),unitLabel:$.unitLabel(),refLabel:t.id,pressureAt:j,tempAt:z,tMin:e,tMax:a}),yt.draw({tMin:e,tMax:a,pMin:n,pMax:j(a),pStep:$.pStep(),pDecimals:y.unit==="barg"||y.unit==="bara"?1:0,tempAt:z}),p("ruler-unit").textContent=$.unitLabel()}function Ct(){const t=C(),e=Rt[t.id];vt.forEach(i=>i.setAttribute("aria-checked",String(i.dataset.curve===r.curve))),ht.forEach(i=>i.setAttribute("aria-checked",String(i.dataset.view===r.view))),p("gauge").hidden=r.view!=="gauge",p("ruler").hidden=r.view!=="ruler",p("p-unit").textContent=$.unitLabel();const a=[["Masa molar",`${d(t.molarMass,2)} g/mol`],["Temperatura crítica",t.tCritC!==null?`${d(t.tCritC,1)} °C`:"— (mezcla)"],["Presión crítica",t.pCritBarAbs!==null?`${d(t.pCritBarAbs,2)} bar abs.`:"— (mezcla)"],["Ebullición a 1,01325 bar abs.",t.normalBoilingC!==null?`${d(t.normalBoilingC,2)} °C`:"— (sólido a 1 atm)"],["Rango de cálculo",`${d(t.tC[0],1)} … ${d(t.tC[t.tC.length-1],1)} °C`]];p("facts").innerHTML=a.map(([i,g])=>`<dt>${i}</dt><dd>${g}</dd>`).join("");const n=p("badge");if(e){n.className=`badge ${e.group.toLowerCase()}`,n.textContent=`${e.group} · ${e.safetyClass}`;const i=[["Grupo",`${e.group} · ${It[e.group]}`],["Clase de seguridad",e.safetyClass],["PCA (100 años)",d(e.gwp,Number.isInteger(e.gwp)?0:2)],["PAO",d(e.odp,0)],...e.composition?[["Composición (% en peso)",e.composition]]:[],["Límite práctico",`${d(e.practicalLimit,e.practicalLimit<.01?5:3)} kg/m³`],["ATEL/ODL",`${d(e.atelOdl,e.atelOdl<.01?5:3)} kg/m³`],["Límite inferior de inflamabilidad",e.lfl===null?"No inflamable":`${d(e.lfl,3)} kg/m³`]];p("safety").innerHTML=i.map(([g,w])=>`<dt>${g}</dt><dd>${w}</dd>`).join("")}else n.className="badge",n.textContent="",p("safety").innerHTML="<dt>Sin datos del RSIF para este refrigerante.</dt>"}function O(t,e=!1){const a=C(),n=Q(a,r.tC,r.curve),i=gt(n,y.unit,y.altitude),g=d(i,bt(y.unit)).replace(/\./g,"");if(t!=="p"&&(I.value=g),t!=="t"&&(H.value=d(r.tC,1)),p("p-err").textContent=$.isGaugeUnit()&&i<0?"Por debajo de la atmosférica (vacío).":"",p("t-err").textContent="",Ht(a)){const w=V(a,n,"bubble"),P=V(a,n,"dew");p("glide").innerHTML=`Burbuja <b>${d(w,1)} °C</b> · rocío <b>${d(P,1)} °C</b> · deslizamiento <b>${d(P-w,1)} K</b>`}else p("glide").innerHTML=`${a.id} sin deslizamiento apreciable: burbuja y rocío coinciden en <b>${d(r.tC,1)} °C</b>`;tt.set(i,r.tC,`${g} ${$.unitLabel()}`,e),yt.setCursor(r.tC),Jt()}function et(t=!0){const{min:e,max:a}=Y(C());r.tC=Math.min(a,Math.max(e,r.tC)),Ct(),Vt(),O(void 0,t)}ht.forEach(t=>t.addEventListener("click",()=>{r.view=t.dataset.view,Ct(),O(void 0,!0)}));vt.forEach(t=>t.addEventListener("click",()=>{const e=Q(C(),r.tC,r.curve);r.curve=t.dataset.curve;try{r.tC=V(C(),e,r.curve)}catch{}et()}));function Mt(t,e){if(t==="t")return q(Math.round((r.tC+e*Z)/Z)*Z);const a=$.pStep(),n=j(r.tC),i=z(Math.round((n+e*a)/a)*a);i!==null&&q(i)}Dt(document,Mt);tt.svg.addEventListener("keydown",t=>{const e=t.key==="ArrowUp"||t.key==="ArrowRight"?1:t.key==="ArrowDown"||t.key==="ArrowLeft"?-1:0;e&&(t.preventDefault(),Mt("t",e))});I.addEventListener("input",()=>{const t=mt(I.value);if(!Number.isFinite(t)){p("p-err").textContent=I.value.trim()?"Escribe un número.":"";return}const e=z(t);if(e===null){p("p-err").textContent="Fuera del rango de cálculo para este refrigerante.";return}r.tC=e,O("p")});H.addEventListener("input",()=>{const t=mt(H.value),{min:e,max:a}=Y(C());if(!Number.isFinite(t)){p("t-err").textContent=H.value.trim()?"Escribe un número.":"";return}if(t<e||t>a){p("t-err").textContent=`Fuera de rango (${d(e,1)} … ${d(a,1)} °C).`;return}r.tC=t,O("t")});for(const t of[I,H])Nt(t,()=>O());et();
