import{r as Y,c as Z,i as P,f as p,$ as s,j as tt,p as z,b as B,e as et,d as at,k as st}from"./shell-CtY3W5Uv.js";import{N as nt,l as ot,a as y}from"./leakTest-BJ51L6rz.js";const it="CoolProp 8.1.0 (IAPWS-95 para el líquido; sublimación del hielo vía HAPropsSI)",lt=611.655,rt=[-60,-59.5,-59,-58.5,-58,-57.5,-57,-56.5,-56,-55.5,-55,-54.5,-54,-53.5,-53,-52.5,-52,-51.5,-51,-50.5,-50,-49.5,-49,-48.5,-48,-47.5,-47,-46.5,-46,-45.5,-45,-44.5,-44,-43.5,-43,-42.5,-42,-41.5,-41,-40.5,-40,-39.5,-39,-38.5,-38,-37.5,-37,-36.5,-36,-35.5,-35,-34.5,-34,-33.5,-33,-32.5,-32,-31.5,-31,-30.5,-30,-29.5,-29,-28.5,-28,-27.5,-27,-26.5,-26,-25.5,-25,-24.5,-24,-23.5,-23,-22.5,-22,-21.5,-21,-20.5,-20,-19.5,-19,-18.5,-18,-17.5,-17,-16.5,-16,-15.5,-15,-14.5,-14,-13.5,-13,-12.5,-12,-11.5,-11,-10.5,-10,-9.5,-9,-8.5,-8,-7.5,-7,-6.5,-6,-5.5,-5,-4.5,-4,-3.5,-3,-2.5,-2,-1.5,-1,-.5,0,.5,1,1.5,2,2.5,3,3.5,4,4.5,5,5.5,6,6.5,7,7.5,8,8.5,9,9.5,10,10.5,11,11.5,12,12.5,13,13.5,14,14.5,15,15.5,16,16.5,17,17.5,18,18.5,19,19.5,20,20.5,21,21.5,22,22.5,23,23.5,24,24.5,25,25.5,26,26.5,27,27.5,28,28.5,29,29.5,30,30.5,31,31.5,32,32.5,33,33.5,34,34.5,35,35.5,36,36.5,37,37.5,38,38.5,39,39.5,40,40.5,41,41.5,42,42.5,43,43.5,44,44.5,45,45.5,46,46.5,47,47.5,48,48.5,49,49.5,50,50.5,51,51.5,52,52.5,53,53.5,54,54.5,55,55.5,56,56.5,57,57.5,58,58.5,59,59.5,60],ct=[1.08135,1.15684,1.2372,1.32273,1.41375,1.51056,1.61351,1.72295,1.83927,1.96285,2.09412,2.2335,2.38147,2.53851,2.70512,2.88184,3.06923,3.26788,3.47841,3.70147,3.93775,4.18795,4.45283,4.73319,5.02983,5.34363,5.6755,6.02638,6.39727,6.78921,7.20329,7.64066,8.1025,8.59008,9.10468,9.64771,10.22056,10.82475,11.46182,12.13341,12.84122,13.58704,14.37271,15.20018,16.07148,16.9887,17.95407,18.96986,20.03848,21.16243,22.34431,23.58682,24.8928,26.26519,27.70706,29.2216,30.81212,32.48209,34.23512,36.07494,38.00545,40.0307,42.1549,44.38244,46.71787,49.16592,51.7315,54.41973,57.2359,60.18553,63.27433,66.50825,69.89344,73.4363,77.14347,81.02182,85.0785,89.32092,93.75673,98.39391,103.24069,108.30563,113.59757,119.12569,124.89949,130.92881,137.22382,143.79509,150.65352,157.8104,165.27743,173.06669,181.1907,189.66239,198.49514,207.70278,217.2996,227.30038,237.72039,248.57542,259.88176,271.65624,283.91627,296.6798,309.96538,323.79213,338.17982,353.14885,368.72024,384.91571,401.75765,419.26915,437.47404,456.39688,476.06299,496.49847,517.73023,539.78599,562.69432,586.48467,611.18735,633.78029,657.08563,681.14706,705.98559,731.62275,758.08051,785.38139,813.54836,842.60492,872.57511,903.48347,935.35509,968.21559,1002.09115,1037.00852,1072.99502,1110.07853,1148.28753,1187.6511,1228.19893,1269.96131,1312.96917,1357.25405,1402.84816,1449.78434,1498.09611,1547.81765,1598.98381,1651.63015,1705.79292,1761.50907,1818.81628,1877.75295,1938.35823,2000.67201,2064.73494,2130.58844,2198.27469,2267.83668,2339.31818,2412.7638,2488.21893,2565.7298,2645.3435,2727.10794,2811.07191,2897.28505,2985.79791,3076.66189,3169.92934,3265.65348,3363.88846,3464.6894,3568.1123,3674.21418,3783.05298,3894.68763,4009.17804,4126.58514,4246.97084,4370.39808,4496.93083,4626.63411,4759.57397,4895.81754,5035.43302,5178.48969,5325.05791,5475.20919,5629.01611,5786.5524,5947.89292,6113.11371,6282.29191,6455.5059,6632.83519,6814.36052,7000.16381,7190.3282,7384.93807,7584.07903,7787.83794,7996.3029,8209.56332,8427.70985,8650.83447,8879.03043,9112.39232,9351.01605,9594.99884,9844.4393,10099.43736,10360.09435,10626.51295,10898.79724,11177.05273,11461.38629,11751.90625,12048.72237,12351.94584,12661.68931,12978.06689,13301.19418,13631.18827,13968.16771,14312.25259,14663.56452,15022.22662,15388.36356,15762.10155,16143.56836,16532.89334,16930.20741,17335.64309,17749.33448,18171.4173,18602.02891,19041.30826,19489.39597,19946.43431],T={source:it,triplePa:lt,tC:rt,pa:ct},dt=T.source,E=T.triplePa,$=[{id:"micron",label:"micras",toPa:.133322387415,dec:0},{id:"mbar",label:"mbar",toPa:100,dec:2},{id:"pa",label:"Pa",toPa:1,dec:1},{id:"torr",label:"Torr",toPa:101325/760,dec:3}],j=(t,a)=>t*$.find(n=>n.id===a).toPa,v=(t,a)=>t/$.find(n=>n.id===a).toPa,q=T.tC,m=T.pa,M=273.15;function ut(t){if(!(t>=m[0]&&t<=m[m.length-1]))return null;let a=0;for(;a<m.length-2&&m[a+1]<=t;)a++;const n=(Math.log(t)-Math.log(m[a]))/(Math.log(m[a+1])-Math.log(m[a]));return{tC:1/(1/(q[a]+M)+n*(1/(q[a+1]+M)-1/(q[a]+M)))-M,phase:t<E?"ice":"liquid"}}m[0],m[m.length-1];function pt(t,a,n){if(!(n>0))throw new RangeError("El tiempo debe ser mayor que cero");return(a-t)/n}const G="installer-kit.leak.v1",r=Y(G),h=(t,a)=>typeof t=="number"&&Number.isFinite(t)?t:a,e={mode:r.mode==="vac"?"vac":"leak",p1:h(r.p1,3101325),t1:h(r.t1,20),p2:h(r.p2,h(r.p1,3101325)),t2:h(r.t2,h(r.t1,20)),startedAt:typeof r.startedAt=="number"?r.startedAt:null,endedAt:typeof r.endedAt=="number"?r.endedAt:null,targetMin:h(r.targetMin,30),res:typeof r.res=="number"&&r.res>0?r.res:null,vacUnit:$.some(t=>t.id===r.vacUnit)?r.vacUnit:"micron",vacPa:h(r.vacPa,j(500,"micron")),isoAt:typeof r.isoAt=="number"?r.isoAt:null,isoPa:typeof r.isoPa=="number"?r.isoPa:null},mt=()=>localStorage.setItem(G,JSON.stringify(e)),_=[{min:15,label:"15 min"},{min:30,label:"30 min"},{min:60,label:"1 h"},{min:1440,label:"24 h"}],k=(t,a,n,i)=>`
  <div class="tile ${n}">
    <label for="${t}">${a}</label>
    <div class="tile-row">
      <button type="button" class="step" data-step="${t}" data-dir="-1" aria-label="Bajar ${a.toLowerCase()}">−</button>
      <input id="${t}" inputmode="decimal" autocomplete="off" enterkeyhint="next" />
      <button type="button" class="step" data-step="${t}" data-dir="1" aria-label="Subir ${a.toLowerCase()}">+</button>
    </div>
    <p class="tile-unit" id="${i}"></p>
    <p class="err" id="${t}-err" role="alert"></p>
  </div>`,C=Z({title:"Estanqueidad y vacío",onChange:()=>u(),body:`
  <main class="layout">
    <section class="hero lk-hero" aria-label="Resultado">
      <div class="seg mode-seg lk-seg" role="radiogroup" aria-label="Prueba">
        <button type="button" role="radio" data-mode="leak">Estanqueidad</button>
        <button type="button" role="radio" data-mode="vac">Vacío</button>
      </div>

      <div id="leak-hero">
        <div class="timer" id="timer"></div>
        <div class="chips lk-targets" role="radiogroup" aria-label="Duración de la prueba">
          ${_.map(t=>`<button type="button" role="radio" data-target="${t.min}">${t.label}</button>`).join("")}
        </div>
        <div class="lk-actions">
          <button type="button" class="btn-primary" id="lk-start">${P("play")} Empezar prueba</button>
          <button type="button" class="btn-ghost" id="lk-stop">${P("stop")} Terminar</button>
          <button type="button" class="btn-ghost" id="lk-reset">${P("reset")} Nueva prueba</button>
        </div>
        <div class="lk-result" aria-live="polite">
          <p class="sh-label">Pérdida compensada por temperatura</p>
          <p class="lk-value"><b id="lk-loss"></b><span id="lk-loss-u"></span></p>
          <p class="lk-state" id="lk-state"></p>
          <dl class="lk-detail" id="lk-detail"></dl>
        </div>
      </div>

      <div id="vac-hero" hidden>
        <div class="vac-read">
          <p class="sh-label">El agua del circuito cambia de fase a</p>
          <p class="vac-big"><b id="vac-t"></b><span>°C</span></p>
          <p class="vac-phase" id="vac-phase"></p>
        </div>
        <div class="vac-scale" id="vac-scale"></div>
        <dl class="lk-detail vac-eq" id="vac-eq"></dl>
      </div>
    </section>

    <section class="side">
      <div id="leak-side">
        <p class="how">Presuriza con nitrógeno, anota presión y temperatura de la tubería al empezar y al terminar. La app quita el efecto de la temperatura y te dice si falta presión.</p>
        <p class="lk-step-title">Al empezar</p>
        <div class="readouts">
          ${k("p1","Presión inicial","warm","p1-u")}
          ${k("t1","Temperatura inicial","cold","t1-u")}
        </div>
        <p class="lk-step-title">Al terminar</p>
        <div class="readouts">
          ${k("p2","Presión final","warm","p2-u")}
          ${k("t2","Temperatura final","cold","t2-u")}
        </div>
        <div class="lk-res">
          <label for="res">Resolución de tu manómetro</label>
          <input id="res" inputmode="decimal" autocomplete="off" />
          <span id="res-u"></span>
        </div>
        <p class="tag">Cálculo exacto dentro del modelo · nitrógeno real a volumen constante (${nt}). La presión de prueba y la duración las fijan el fabricante y la normativa aplicable. En pruebas largas, un cambio de presión atmosférica también mueve la lectura manométrica.</p>
      </div>

      <div id="vac-side" hidden>
        <p class="how">Escribe la lectura del vacuómetro. Para la prueba de subida, aísla la bomba, pulsa «Aislar y medir» y ve poniendo la lectura.</p>
        <div class="seg vac-units" role="radiogroup" aria-label="Unidad del vacuómetro">
          ${$.map(t=>`<button type="button" role="radio" data-vu="${t.id}">${t.label}</button>`).join("")}
        </div>
        <div class="readouts one">
          ${k("vac","Lectura del vacuómetro","vac","vac-u")}
        </div>
        <div class="card rise">
          <div class="rise-head">
            <b>Prueba de subida</b>
            <button type="button" class="btn-ghost sm" id="iso-btn"></button>
          </div>
          <dl class="lk-detail" id="rise"></dl>
          <p class="hint">Si sube y luego se estabiliza, suele ser humedad que aún se evapora; si sube sin parar, suele ser una fuga. Los niveles de vacío que valen los da el fabricante del equipo.</p>
        </div>
        <p class="tag">Cálculo exacto dentro del modelo · ${dt}. Por debajo de ${p(E,0)} Pa (${p(v(E,"micron"),0)} micras) el agua solo puede estar como hielo: sublima en vez de hervir.</p>
      </div>
    </section>
  </main>`}),x=C.prefs,A={p1:s("p1"),t1:s("t1"),p2:s("p2"),t2:s("t2"),vac:s("vac")},w=s("res"),W=[...document.querySelectorAll(".lk-seg button")],O=[...document.querySelectorAll(".lk-targets button")],V=[...document.querySelectorAll(".vac-units button")],R=t=>et(t,x.unit,x.altitude),J=t=>st(t,x.unit,x.altitude),K=()=>at(x.unit),g=(t,a=K())=>p(t,a).replace(/\./g,""),H=()=>x.unit==="kpaa"?1e3:x.unit==="psig"?6894.757:1e5,N=t=>t/H(),I=()=>e.res!==null?e.res/H():C.pStep(),L=()=>C.unitLabel().replace(/ \((man|abs)\.\)/,"");function F(t){const a=Math.max(0,Math.floor(t/1e3)),n=Math.floor(a/3600),i=Math.floor(a%3600/60),o=a%60,l=d=>String(d).padStart(2,"0");return n?`${n}:${l(i)}:${l(o)}`:`${l(i)}:${l(o)}`}const D=2*Math.PI*92;s("timer").innerHTML=`
  <svg viewBox="0 0 220 220" class="timer-svg" aria-hidden="true">
    <defs>
      <linearGradient id="tm-grad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="#2C7FA0"/><stop offset=".55" stop-color="#7D7AFF"/><stop offset="1" stop-color="#BF5AF2"/>
      </linearGradient>
    </defs>
    <circle cx="110" cy="110" r="92" class="tm-track"/>
    <circle cx="110" cy="110" r="92" class="tm-fill" id="tm-fill" style="stroke-dasharray:0 ${D}"/>
  </svg>
  <div class="timer-txt">
    <b id="tm-time">00:00</b>
    <span id="tm-sub"></span>
  </div>`;let S=!1;function Q(){const t=Date.now(),a=e.endedAt??t,n=e.startedAt?a-e.startedAt:0,i=e.targetMin*6e4,o=Math.min(1,n/i);s("tm-time").textContent=F(n),s("tm-fill").style.strokeDasharray=`${o*D} ${D}`;const l=!!e.startedAt&&!e.endedAt,d=n>=i&&!!e.startedAt;s("tm-sub").textContent=e.startedAt?d?"tiempo cumplido":l?`quedan ${F(i-n)}`:"parada":`prueba de ${_.find(b=>b.min===e.targetMin)?.label??`${e.targetMin} min`}`,s("timer").classList.toggle("running",l),s("timer").classList.toggle("done",d),d&&l&&!S&&(S=!0,navigator.vibrate?.([120,80,120,80,240])),s("lk-start").hidden=!!e.startedAt,s("lk-stop").hidden=!l,s("lk-reset").hidden=!e.startedAt}setInterval(Q,1e3);function u(t){W.forEach(n=>n.setAttribute("aria-checked",String(n.dataset.mode===e.mode)));const a=e.mode==="leak";s("leak-hero").hidden=!a,s("leak-side").hidden=!a,s("vac-hero").hidden=a,s("vac-side").hidden=a,a?vt(t):X(t),Q(),mt()}function vt(t){const a=C.unitLabel();for(const c of["p1","p2"])s(`${c}-u`).textContent=a,t!==c&&(A[c].value=g(R(e[c])));for(const c of["t1","t2"])s(`${c}-u`).textContent="°C",t!==c&&(A[c].value=p(e[c],1));t!=="res"&&(w.value=g(I(),K())),s("res-u").textContent=L(),O.forEach(c=>c.setAttribute("aria-checked",String(Number(c.dataset.target)===e.targetMin)));const n=!!e.startedAt;for(const c of["p1","t1"])A[c].readOnly=n,A[c].closest(".tile").classList.toggle("locked",n);let i;try{i=ot(e.p1,e.t1,e.p2,e.t2)}catch(c){s("lk-loss").textContent="—",s("lk-loss-u").textContent="",s("lk-state").textContent=c.message,s("lk-state").className="lk-state warn",s("lk-detail").innerHTML="";return}const o=N(i.loss),l=I();s("lk-loss").textContent=g(o),s("lk-loss-u").textContent=L();const d=s("lk-state");o>l?(d.textContent=`Falta presión: posible fuga (más que la resolución de ${g(l)})`,d.className="lk-state bad"):o<-l?(d.textContent="Hay más presión de la esperada: revisa las temperaturas anotadas",d.className="lk-state warn"):(d.textContent="Sin pérdida apreciable",d.className="lk-state ok"),s("lk-loss").className=o>l?"bad":"";const b=[["Caída leída en el manómetro",`${g(N(i.rawDrop))} ${L()}`],["Explicada por la temperatura",`${g(N(i.thermal))} ${L()}`],["Presión final esperada sin fuga",`${g(R(i.expected))} ${a}`]];s("lk-detail").innerHTML=b.map(([c,f])=>`<dt>${c}</dt><dd>${f}</dd>`).join("")}function X(t){const a=$.find(o=>o.id===e.vacUnit);V.forEach(o=>o.setAttribute("aria-checked",String(o.dataset.vu===e.vacUnit))),s("vac-u").textContent=a.label,t!=="vac"&&(A.vac.value=p(v(e.vacPa,e.vacUnit),a.dec).replace(/\./g,""));const n=ut(e.vacPa);n?(s("vac-t").textContent=p(n.tC,1),s("vac-phase").textContent=n.phase==="ice"?"Por debajo del punto triple: el agua solo puede estar como hielo y sublima a esa temperatura.":"Agua líquida: hierve a esa temperatura. Si la tubería está más caliente, la humedad se sigue evaporando."):(s("vac-t").textContent=e.vacPa<1.08?"< −60":"> 60",s("vac-phase").textContent="Fuera de la tabla del agua (−60 … 60 °C)."),s("vac-eq").innerHTML=$.filter(o=>o.id!==e.vacUnit).map(o=>`<dt>${o.label}</dt><dd>${p(v(e.vacPa,o.id),o.dec)}</dd>`).join(""),bt();const i=s("iso-btn");if(e.isoAt===null||e.isoPa===null)i.innerHTML=`${P("timer")} Aislar y medir`,s("rise").innerHTML="<dt>Sin empezar</dt><dd></dd>";else{i.innerHTML=`${P("reset")} Reiniciar`;const o=(Date.now()-e.isoAt)/6e4,l=o>=1?pt(v(e.isoPa,e.vacUnit),v(e.vacPa,e.vacUnit),o):null;s("rise").innerHTML=[["Al aislar",`${p(v(e.isoPa,e.vacUnit),a.dec)} ${a.label}`],["Tiempo",F(Date.now()-e.isoAt)],["Subida",`${p(v(e.vacPa-e.isoPa,e.vacUnit),a.dec)} ${a.label}`],["Ritmo",l===null?"espera 1 min":`${p(l,a.dec+1)} ${a.label}/min`]].map(([d,b])=>`<dt>${d}</dt><dd>${b}</dd>`).join("")}}function bt(){const i=Math.log10(10),o=Math.log10(25e3),l=f=>14+(Math.log10(Math.min(25e3,Math.max(10,f)))-i)/(o-i)*292,d=v(e.vacPa,"micron"),b=v(E,"micron"),c=[10,100,1e3,1e4].map(f=>`<line class="th-tick" x1="${l(f)}" x2="${l(f)}" y1="50" y2="56"/><text class="th-num" x="${l(f)}" y="70">${p(f,0)}</text>`).join("");s("vac-scale").innerHTML=`
  <svg viewBox="0 0 320 80" class="thermo-svg" role="img" aria-label="Lectura ${p(d,0)} micras">
    <defs>
      <linearGradient id="vac-grad" x1="0" x2="1">
        <stop offset="0" stop-color="#BF5AF2"/><stop offset=".5" stop-color="#7D7AFF"/><stop offset="1" stop-color="#2C7FA0"/>
      </linearGradient>
    </defs>
    <line class="th-track" x1="14" x2="306" y1="42" y2="42"/>
    <line class="vs-band" x1="14" x2="${l(d)}" y1="42" y2="42"/>
    <line class="vac-triple" x1="${l(b)}" x2="${l(b)}" y1="30" y2="54"/>
    <text class="th-num" x="${l(b)}" y="22">agua: hielo ← → líquido</text>
    ${c}
    <circle class="th-pipe" cx="${l(d)}" cy="42" r="8"/>
    <text class="th-num" x="${320/2}" y="80" dy="-0">micras (escala logarítmica, mejor vacío a la izquierda)</text>
  </svg>`}W.forEach(t=>t.addEventListener("click",()=>{e.mode=t.dataset.mode,u()}));O.forEach(t=>t.addEventListener("click",()=>{e.targetMin=Number(t.dataset.target),S=!1,u()}));V.forEach(t=>t.addEventListener("click",()=>{e.vacUnit=t.dataset.vu,u()}));s("lk-start").addEventListener("click",()=>{e.startedAt=Date.now(),e.endedAt=null,e.p2=e.p1,e.t2=e.t1,S=!1,navigator.vibrate?.(20),u()});s("lk-stop").addEventListener("click",()=>{e.endedAt=Date.now(),u()});s("lk-reset").addEventListener("click",()=>{e.startedAt=null,e.endedAt=null,u()});s("iso-btn").addEventListener("click",()=>{e.isoAt===null?(e.isoAt=Date.now(),e.isoPa=e.vacPa):(e.isoAt=null,e.isoPa=null),u()});setInterval(()=>e.mode==="vac"&&e.isoAt!==null&&X("vac"),5e3);const U=.5;tt(document,(t,a)=>{if(t==="p1"||t==="p2"){if(t==="p1"&&e.startedAt)return;const n=C.pStep();e[t]=J(Math.round((R(e[t])+a*n)/n)*n),e[t]<=0&&(e[t]=1)}else if(t==="t1"||t==="t2"){if(t==="t1"&&e.startedAt)return;e[t]=Math.min(y.max,Math.max(y.min,Math.round((e[t]+a*U)/U)*U))}else if(t==="vac"){const n=$.find(l=>l.id===e.vacUnit),i=v(e.vacPa,e.vacUnit),o=Math.max(Math.pow(10,-n.dec),Math.pow(10,Math.floor(Math.log10(Math.max(i,1e-9))))/2);e.vacPa=j(Math.max(o,Math.round((i+a*o)/o)*o),e.vacUnit)}u()});function ft(t){const a=A[t];a.addEventListener("input",()=>{const n=z(a.value),i=s(`${t}-err`);if(!Number.isFinite(n)){i.textContent=a.value.trim()?"Escribe un número.":"";return}if(t==="p1"||t==="p2"){const o=J(n);if(!(o>0&&o<2e7)){i.textContent="Presión fuera de rango.";return}e[t]=o}else if(t==="t1"||t==="t2"){if(n<y.min||n>y.max){i.textContent=`Entre ${y.min} y ${y.max} °C.`;return}e[t]=n}else{if(!(n>0)){i.textContent="Debe ser mayor que cero.";return}e.vacPa=j(n,e.vacUnit)}i.textContent="",u(t)}),B(a,()=>u())}["p1","t1","p2","t2","vac"].forEach(ft);w.addEventListener("input",()=>{const t=z(w.value);Number.isFinite(t)&&t>0&&(e.res=t*H(),u("res"))});B(w,()=>u());u();
