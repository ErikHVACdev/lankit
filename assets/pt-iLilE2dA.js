import{f as c,r as jt,c as Ot,S as Pt,l as Ut,a as Bt,i as N,$ as f,m as Dt,t as Y,g as Q,n as V,j as Nt,p as mt,b as Rt,o as It,h as gt,G as Ht,d as bt,e as xt,k as zt}from"./shell-CjXfjgbA.js";import{g as qt}from"./gaugeScale-BYQyhlDs.js";const Yt="http://www.w3.org/2000/svg",r=200,b=-135,E=135;function l(t,e={}){const a=document.createElementNS(Yt,t);for(const[n,u]of Object.entries(e))a.setAttribute(n,String(u));return a}const pt=t=>t*Math.PI/180,y=(t,e)=>[r+t*Math.sin(pt(e)),r-t*Math.cos(pt(e))];function J(t,e,a){const[n,u]=y(t,e),[p,x]=y(t,a);return`M${n} ${u} A${t} ${t} 0 ${a-e>180?1:0} 1 ${p} ${x}`}function _t(t,e){const a=l("svg",{viewBox:"0 0 400 400",class:"gauge-svg",role:"slider",tabindex:0,"aria-label":"Manómetro: gira la aguja para cambiar la presión"});a.innerHTML=`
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
    </defs>`,t.append(a);const n=l("g"),u=l("g",{class:"needle",filter:"url(#g-shadow)"});u.append(l("path",{d:`M${r-5} ${r+26} L${r-2} ${r-168} L${r+2} ${r-168} L${r+5} ${r+26} Z`,class:"needle-body"}),l("circle",{cx:r,cy:r,r:13,class:"hub"}),l("circle",{cx:r,cy:r,r:4,class:"hub-dot"}));const p=l("text",{x:r,y:262,class:"g-read-t","text-anchor":"middle"}),x=l("text",{x:r,y:284,class:"g-read-u","text-anchor":"middle"});x.textContent="°C saturación";const G=l("text",{x:r,y:318,class:"g-read-p","text-anchor":"middle"}),at=l("text",{x:r,y:128,class:"g-ref","text-anchor":"middle"}),nt=l("path",{d:J(176,b,E),class:"p-fill",pathLength:1}),wt=l("ellipse",{cx:r,cy:120,rx:150,ry:92,fill:"url(#g-glass)","pointer-events":"none"});a.append(l("circle",{cx:r,cy:r,r:198,fill:"url(#g-bezel)"}),l("circle",{cx:r,cy:r,r:186,fill:"url(#g-face)",class:"face"}),n,nt,at,p,x,G,u,wt);let U=null,B=b,L=b,D=0,_=0;const At=matchMedia("(prefers-reduced-motion: reduce)").matches,S=i=>{if(!U)return b;const{pMin:o,pMax:v}=U.scale,h=Math.min(1,Math.max(0,(i-o)/(v-o)));return b+h*(E-b)},Lt=i=>{const{pMin:o,pMax:v}=U.scale;return o+(i-b)/(E-b)*(v-o)};function St(i){U=i,n.replaceChildren();const{pMin:o,pMax:v,major:h,minor:A}=i.scale;o<0&&n.append(l("path",{d:J(176,S(o),S(0)),class:"vac-band"})),n.append(l("path",{d:J(176,b,E),class:"p-track"}));const Et=Math.ceil(o/A-1e-9),Gt=Math.floor(v/A+1e-9);for(let m=Et;m<=Gt;m++){const d=m*A,g=Math.abs(d/h-Math.round(d/h))<1e-6,$=S(d),[k,F]=y(176,$),[T,j]=y(g?158:167,$);if(n.append(l("line",{x1:k,y1:F,x2:T,y2:j,class:g?"pt-major":"pt-minor"})),g){const[kt,Tt]=y(142,$),ut=l("text",{x:kt,y:Tt+5,class:"pl","text-anchor":"middle"});ut.textContent=c(Math.abs(d)<1e-9?0:d,h<1?1:0),n.append(ut)}}if(o<0&&Math.abs(o/h-Math.round(o/h))>1e-6&&S(0)-S(o)>9){const m=S(o),[d,g]=y(176,m),[$,k]=y(158,m);n.append(l("line",{x1:d,y1:g,x2:$,y2:k,class:"pt-major"}));const[F,T]=y(142,m),j=l("text",{x:F,y:T+5,class:"pl","text-anchor":"middle"});j.textContent=c(o,0),n.append(j)}n.append(l("path",{d:J(116,b,E),class:"t-track"}));const it=Math.ceil(i.tMin),lt=Math.floor(i.tMax),ct=[],W=m=>{const d=i.pressureAt(m);return d===null||d<o||d>v?null:S(d)};for(let m=it;m<=lt;m++){const d=W(m);if(d===null)continue;const g=m%5===0,$=W(m-1);if(!g&&$!==null&&d-$<1.2)continue;const[k,F]=y(116,d),[T,j]=y(g?126:121,d);n.append(l("line",{x1:k,y1:F,x2:T,y2:j,class:g?"tt-major":"tt-minor"}))}for(const m of[10,5])for(let d=Math.ceil(it/m)*m;d<=lt;d+=m){const g=W(d);if(g===null||ct.some(T=>Math.abs(T-g)<11))continue;ct.push(g);const[$,k]=y(100,g),F=l("text",{x:$,y:k+4,class:"tl","text-anchor":"middle"});F.textContent=c(d,0),n.append(F)}const dt=l("text",{x:r,y:150,class:"g-unit","text-anchor":"middle"});dt.textContent=i.unitLabel,n.append(dt),at.textContent=i.refLabel}function X(i){u.setAttribute("transform",`rotate(${i} ${r} ${r})`);const o=Math.min(1,Math.max(0,(i-b)/(E-b)));nt.style.strokeDasharray=`${o} 1`}function st(){D=(D+(B-L)*.16)*.72,L+=D,X(L),Math.abs(B-L)>.02||Math.abs(D)>.02?_=requestAnimationFrame(st):(L=B,X(L),_=0)}function Ft(i,o,v,h=!1){B=S(i),p.textContent=c(o,1),G.textContent=v,a.setAttribute("aria-valuetext",`${v}, ${c(o,1)} °C`),h||At?(L=B,D=0,X(L)):_||(_=requestAnimationFrame(st))}let K=!1;function rt(i){if(!U)return;const o=a.getBoundingClientRect(),v=(i.clientX-o.left)/o.width*400-r,h=(i.clientY-o.top)/o.height*400-r;let A=Math.atan2(v,-h)*180/Math.PI;(A>E||A<b)&&(A=A>0?E:b),e(Lt(A))}a.addEventListener("pointerdown",i=>{K=!0,a.setPointerCapture(i.pointerId),a.classList.add("grab"),rt(i)}),a.addEventListener("pointermove",i=>K&&rt(i));const ot=()=>{K=!1,a.classList.remove("grab")};return a.addEventListener("pointerup",ot),a.addEventListener("pointercancel",ot),{draw:St,set:Ft,svg:a}}const vt="installer-kit.ruler.v1",R=jt(vt),s={curve:R.curve==="bubble"?"bubble":"dew",tC:typeof R.tC=="number"&&Number.isFinite(R.tC)?R.tC:-10,view:R.view==="ruler"?"ruler":"gauge"},Jt=()=>localStorage.setItem(vt,JSON.stringify(s)),w=Ot({title:"Presión y temperatura",onChange:()=>et(!1),body:`
  <main class="layout">
    <section class="hero" aria-label="Instrumento">
      <div class="hero-bar">
        ${Bt()}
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
        <p class="tag">Dato reglamentario · ${Pt}</p>
      </details>

      <details class="card">
        <summary><span>Datos del fluido</span>${N("chevron")}</summary>
        <dl class="facts" id="facts"></dl>
        <p class="tag">Cálculo exacto dentro del modelo · ${Ut} (ecuaciones de estado de referencia)</p>
      </details>
    </section>
  </main>`}),C=w.prefs,M=w.ref,I=f("p"),H=f("t"),ht=[...document.querySelectorAll(".curve-seg button")],yt=[...document.querySelectorAll(".view-seg button")],Z=.5;function z(t){try{return V(M(),zt(t,C.unit,C.altitude),s.curve)}catch{return null}}function O(t){try{return xt(Q(M(),t,s.curve),C.unit,C.altitude)}catch{return null}}let ft=Math.round(s.tC);function q(t){const{min:e,max:a}=Y(M());s.tC=Math.min(a,Math.max(e,t));const n=Math.round(s.tC);n!==ft&&(ft=n,navigator.vibrate?.(4)),P()}const tt=_t(f("gauge"),t=>{const e=z(t),{min:a,max:n}=Y(M());q(e!==null?e:t<(O(a)??0)?a:n)}),Ct=Dt(f("ruler"),t=>q(t));function Vt(){const t=M(),{min:e,max:a}=Y(t),n=O(e),u=O(Math.min(a,65)),p=C.unit==="psig"?-14.5:-1;tt.draw({scale:qt(n,u,w.isGaugeUnit(),p),pDecimals:bt(C.unit),unitLabel:w.unitLabel(),refLabel:t.id,pressureAt:O,tempAt:z,tMin:e,tMax:a}),Ct.draw({tMin:e,tMax:a,pMin:n,pMax:O(a),pStep:w.pStep(),pDecimals:C.unit==="barg"||C.unit==="bara"?1:0,tempAt:z}),f("ruler-unit").textContent=w.unitLabel()}function Mt(){const t=M(),e=It[t.id],a=gt(t);a||(s.curve="dew"),ht.forEach(p=>{p.disabled=!a,p.setAttribute("aria-checked",String(a&&p.dataset.curve===s.curve))}),yt.forEach(p=>p.setAttribute("aria-checked",String(p.dataset.view===s.view))),f("gauge").hidden=s.view!=="gauge",f("ruler").hidden=s.view!=="ruler",f("p-unit").textContent=w.unitLabel();const n=[["Masa molar",`${c(t.molarMass,2)} g/mol`],["Temperatura crítica",t.tCritC!==null?`${c(t.tCritC,1)} °C`:"— (mezcla)"],["Presión crítica",t.pCritBarAbs!==null?`${c(t.pCritBarAbs,2)} bar abs.`:"— (mezcla)"],["Ebullición a 1,01325 bar abs.",t.normalBoilingC!==null?`${c(t.normalBoilingC,2)} °C`:"— (sólido a 1 atm)"],["Rango de cálculo",`${c(t.tC[0],1)} … ${c(t.tC[t.tC.length-1],1)} °C`]];f("facts").innerHTML=n.map(([p,x])=>`<dt>${p}</dt><dd>${x}</dd>`).join("");const u=f("badge");if(e){u.className=`badge ${e.group.toLowerCase()}`,u.textContent=`${e.group} · ${e.safetyClass}`;const p=[["Grupo",`${e.group} · ${Ht[e.group]}`],["Clase de seguridad",e.safetyClass],["PCA (100 años)",c(e.gwp,Number.isInteger(e.gwp)?0:2)],["PAO",c(e.odp,0)],...e.composition?[["Composición (% en peso)",e.composition]]:[],["Límite práctico",`${c(e.practicalLimit,e.practicalLimit<.01?5:3)} kg/m³`],["ATEL/ODL",`${c(e.atelOdl,e.atelOdl<.01?5:3)} kg/m³`],["Límite inferior de inflamabilidad",e.lfl===null?"No inflamable":`${c(e.lfl,3)} kg/m³`]];f("safety").innerHTML=p.map(([x,G])=>`<dt>${x}</dt><dd>${G}</dd>`).join("")}else u.className="badge",u.textContent="",f("safety").innerHTML="<dt>Sin datos del RSIF para este refrigerante.</dt>"}function P(t,e=!1){const a=M(),n=Q(a,s.tC,s.curve),u=xt(n,C.unit,C.altitude),p=c(u,bt(C.unit)).replace(/\./g,"");if(t!=="p"&&(I.value=p),t!=="t"&&(H.value=c(s.tC,1)),f("p-err").textContent=w.isGaugeUnit()&&u<0?"Por debajo de la atmosférica (vacío).":"",f("t-err").textContent="",gt(a)){const x=V(a,n,"bubble"),G=V(a,n,"dew");f("glide").innerHTML=`Burbuja <b>${c(x,1)} °C</b> · rocío <b>${c(G,1)} °C</b> · deslizamiento <b>${c(G-x,1)} K</b>`}else f("glide").innerHTML=`${a.id} sin deslizamiento apreciable: burbuja y rocío coinciden en <b>${c(s.tC,1)} °C</b>`;tt.set(u,s.tC,`${p} ${w.unitLabel()}`,e),Ct.setCursor(s.tC),Jt()}function et(t=!0){const{min:e,max:a}=Y(M());s.tC=Math.min(a,Math.max(e,s.tC)),Mt(),Vt(),P(void 0,t)}yt.forEach(t=>t.addEventListener("click",()=>{s.view=t.dataset.view,Mt(),P(void 0,!0)}));ht.forEach(t=>t.addEventListener("click",()=>{const e=Q(M(),s.tC,s.curve);s.curve=t.dataset.curve;try{s.tC=V(M(),e,s.curve)}catch{}et()}));function $t(t,e){if(t==="t")return q(Math.round((s.tC+e*Z)/Z)*Z);const a=w.pStep(),n=O(s.tC),u=z(Math.round((n+e*a)/a)*a);u!==null&&q(u)}Nt(document,$t);tt.svg.addEventListener("keydown",t=>{const e=t.key==="ArrowUp"||t.key==="ArrowRight"?1:t.key==="ArrowDown"||t.key==="ArrowLeft"?-1:0;e&&(t.preventDefault(),$t("t",e))});I.addEventListener("input",()=>{const t=mt(I.value);if(!Number.isFinite(t)){f("p-err").textContent=I.value.trim()?"Escribe un número.":"";return}const e=z(t);if(e===null){f("p-err").textContent="Fuera del rango de cálculo para este refrigerante.";return}s.tC=e,P("p")});H.addEventListener("input",()=>{const t=mt(H.value),{min:e,max:a}=Y(M());if(!Number.isFinite(t)){f("t-err").textContent=H.value.trim()?"Escribe un número.":"";return}if(t<e||t>a){f("t-err").textContent=`Fuera de rango (${c(e,1)} … ${c(a,1)} °C).`;return}s.tC=t,P("t")});for(const t of[I,H])Rt(t,()=>P());et();
