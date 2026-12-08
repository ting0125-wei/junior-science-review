/* =====================================================================
   chem_phys_data.js — 理化篇資料庫（第 1～4 批：chem1～chem18，理化篇完整）
   來源：吳彥成《國中自然精華複習手冊》＜理化＞ p.41-83
   格式：window.CHEM_PHYS_DATA.<單元ID> = { notes, traps, lab, labInit, questions }
   ===================================================================== */
window.CHEM_PHYS_DATA = window.CHEM_PHYS_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

/* ===================== 理化 主題一：簡易測量 ===================== */
window.CHEM_PHYS_DATA.chem1 = {
notes: `
<div class="${BC}">
  <h4>一、進入實驗室：實驗設計</h4>
  <div class="tblwrap"><table>
   <tr><th>變因</th><th>說明</th></tr>
   <tr><td><span class="cloze">控制變因</span></td><td>實驗中<b>固定不變</b>的因素</td></tr>
   <tr><td><span class="cloze">操作變因</span></td><td>實驗中<b>唯一操作改變</b>的因素（實驗組 VS 對照組）</td></tr>
   <tr><td><span class="cloze">應變變因</span></td><td>因操作變因所測得的<b>結果</b></td></tr>
  </table></div>
  <h4>常用器材</h4>
  <div class="tblwrap"><table>
   <tr><th>器材</th><th>使用要點</th></tr>
   <tr><td>酒精燈</td><td>①酒精須維持在 <span class="cloze">1/3～2/3</span>　②用火柴或打火機點燃，<b>不可用酒精燈互相點燃</b>　③用<b>燈罩</b>蓋熄，不可用嘴吹熄　④酒精打翻燃燒，用<b>濕抹布</b>蓋熄</td></tr>
   <tr><td>試管</td><td>①可<b>直接加熱</b>，並<b>傾斜加熱管底</b>（增加受熱面積、利於熱對流）　②加熱時管口不可對準他人或自己　③藥品混合時，管口塞上軟木塞上下搖晃</td></tr>
   <tr><td>燒杯、蒸發皿</td><td>①置於附三角架的<b>陶瓷纖維網</b>上<b>間接加熱</b>（使熱量均勻分散）　②傾倒液體時，從<b>尖唇</b>倒出並沿<b>玻璃棒</b>緩緩流下（防止濺出）</td></tr>
   <tr><td>溫度計</td><td>①<b>不可拿來攪拌</b>溶液，須使用玻璃棒　②不可直接在火焰上加熱</td></tr>
   <tr><td>滴管</td><td>①吸取液體時，不要把液體吸到橡皮球內　②不可倒立使用</td></tr>
   <tr><td>量筒</td><td>①只能量取液體，或用排水法測體積，不可做其他用途　②讀取液面時，須<b>水平直視液面中央處</b></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、基礎測量：測量結果</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">數字（測量值）</th><th>＋ 單位</th></tr>
   <tr><td><span class="cloze">1 組準確值</span>：最後一位為測量儀器<b>最小刻度</b></td><td><span class="cloze">1 位估計值</span>：測量儀器最小刻度的<b>下一位</b></td><td>※凡測量必具誤差；數數兒非測量</td></tr>
   <tr><th>減少誤差方法</th><td colspan="2">①使用<b>最小刻度越小</b>的測量工具越精準　②<b>多次測量求平均</b>（誤差過大者不列入平均值計算）</td></tr>
  </table></div>
  <svg viewBox="0 0 400 80" class="w-full max-w-lg" role="img" aria-label="尺的讀法示意">
   <g fill="currentColor" font-size="11" text-anchor="middle">
    <rect x="10" y="8" width="380" height="34" fill="#f59e0b" fill-opacity=".18" stroke="currentColor"/>
    <g stroke="currentColor"><path d="M20 8v18M50 8v18M80 8v18M110 8v18M140 8v18M170 8v18M200 8v18M230 8v18M260 8v18M290 8v18M320 8v26"/></g>
    <text x="20" y="38">12.0</text><text x="110" y="38">12.3</text><text x="140" y="38">12.4</text><text x="320" y="38">13.0</text>
    <path d="M125 74V50" stroke="#ef4444" stroke-width="2"/><path d="M120 54l5-6 5 6z" fill="#ef4444"/>
    <text x="200" y="70" fill="#ef4444">物體末端在 12.3 與 12.4 之間 → 讀 12.35 cm（準確值 12.3＋估計值 0.05）</text></g></svg>
  <h4>長度測量</h4>
  <p>公制：公里→公引→公丈→公尺→公寸→公分→公厘，每級 <span class="cloze">×10</span>。</p>
  <div class="tblwrap"><table>
   <tr><th>公里 km</th><th>公尺 m</th><th>公分 cm</th><th>公厘 mm</th><th>微米 μm</th><th>奈米 nm</th></tr>
   <tr><td>10<sup>3</sup> m</td><td>1 m</td><td>10<sup>-2</sup> m</td><td>10<sup>-3</sup> m</td><td>10<sup>-6</sup> m</td><td>10<sup>-9</sup> m</td></tr>
  </table></div>
  <h4>體積測量</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="3">類型</th><th>方法</th></tr>
   <tr><td rowspan="3">固體</td><td>規則</td><td></td><td>代入<b>幾何公式</b></td></tr>
   <tr><td rowspan="2">不規則</td><td>不溶於水：沉體</td><td><span class="cloze">排水法</span></td></tr>
   <tr><td>不溶於水：浮體</td><td><span class="cloze">重錘法</span></td></tr>
   <tr><td></td><td></td><td>溶於水</td><td>先配成<b>飽和溶液</b>，再用排水法測體積</td></tr>
   <tr><td colspan="3">液體</td><td>使用量筒測體積</td></tr>
   <tr><td colspan="3">氣體</td><td>等於容器體積</td></tr>
  </table></div>
  <p>備註：1 公升＝1 立方公寸＝<span class="cloze">1000 mL</span>；1 mL＝1 c.c.＝1 cm³＝1 公撮。</p>
</div>

<div class="${BC}">
  <h4>質量的測量：天平</h4>
  <div class="tblwrap"><table>
   <tr><th>天平</th><th>使用說明</th></tr>
   <tr><td>上皿天平（等臂）</td><td>①歸零：空盤時指針靜止在中央零刻度——指針偏右，校準螺絲向<b>左</b>旋；偏左，向<b>右</b>旋<br>②待測物置<b>左</b>盤、砝碼置<b>右</b>盤，到指針在中央或左右擺幅相等<br>③待測物質量＝<span class="cloze">右盤砝碼克數加總</span></td></tr>
   <tr><td>懸吊式等臂天平</td><td>①歸零：空盤時騎碼左移至零，指針靜止中央——指針偏右，校準螺絲向<b>右</b>旋；偏左，向<b>左</b>旋<br>②待測物置左盤、砝碼置右盤，調整騎碼到平衡<br>③待測物質量＝<span class="cloze">砝碼克數＋騎碼讀數</span>（1 刻度 0.1 公克）；若物置右盤：質量＝砝碼克數－騎碼讀數<br>※騎碼讀數歸右盤</td></tr>
   <tr><td>三梁天平</td><td>①歸零：空盤時騎碼移至零，調整校準螺絲直到指針靜止在中央零刻度<br>②待測物置秤盤，移動騎碼至橫梁平衡<br>③待測物質量＝<span class="cloze">所有騎碼讀數加總</span>（<b>無砝碼</b>）：上 10 克分 10 格，1 刻度 1 g；中 100 克分 10 格，1 刻度 10 g；下 1 克分 100 格，1 刻度 0.01 g</td></tr>
  </table></div>
  <p>常用單位：公斤 kg（＝1000 g）、公克 g、毫克 mg（＝10<sup>-3</sup> g）。注意：①待測物與砝碼均置於秤盤<b>中央</b>　②用<b>砝碼夾</b>取砝碼（避免生鏽）　③秤量化學藥品須用<b>秤量紙</b>，先把秤量紙放在空盤上<b>再歸零</b>。</p>
  <h4>質量與重量</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>量值</th><th>常用單位</th><th>測量工具</th><th>補充</th></tr>
   <tr><td><span class="cloze">質量</span></td><td>不隨地點而變</td><td>kg、g</td><td>天平</td><td>無重力處無法使用天平測得</td></tr>
   <tr><td><span class="cloze">重量</span></td><td>隨地點改變</td><td>kgw、gw</td><td>彈簧秤</td><td>距離地心越近，量值越大</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、物質的密度</h4>
  <p><b>意義</b>：物體單位體積內所含物質的多寡。公式：密度 D ＝ <span class="cloze">質量 M ÷ 體積 V</span>；常用單位 g/cm³、kg/m³。</p>
  <div class="tblwrap"><table>
   <tr><th>D 同（同物）</th><th>V 同（異物）</th><th>M 同（異物）</th></tr>
   <tr><td>M、V 成<b>正比</b></td><td>D、M 成<b>正比</b></td><td>D、V 成<b>反比</b></td></tr>
  </table></div>
  <h4>圖表分析</h4>
  <svg viewBox="0 0 520 170" class="w-full" role="img" aria-label="M-V 關係圖與總質量-體積圖">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <g><path d="M30 10V140H210" stroke="currentColor" fill="none"/><text x="22" y="14">M</text><text x="205" y="154">V</text>
     <path d="M30 140L120 20" stroke="#ef4444" stroke-width="2"/><text x="128" y="22" fill="#ef4444">A</text>
     <path d="M30 140L180 55" stroke="#10b981" stroke-width="2"/><text x="188" y="57" fill="#10b981">B</text>
     <path d="M30 140L190 110" stroke="#3b82f6" stroke-width="2"/><text x="198" y="112" fill="#3b82f6">C</text>
     <text x="120" y="166">越近 M 軸，密度越大：D<tspan baseline-shift="sub" font-size="8">A</tspan> ＞ D<tspan baseline-shift="sub" font-size="8">B</tspan> ＞ D<tspan baseline-shift="sub" font-size="8">C</tspan></text></g>
    <g transform="translate(270,0)"><path d="M30 10V140H230" stroke="currentColor" fill="none"/><text x="14" y="14">總質量</text><text x="225" y="154">V</text>
     <path d="M30 100L200 30" stroke="#8b5cf6" stroke-width="2"/><circle cx="30" cy="100" r="3" fill="#8b5cf6"/><text x="100" y="116">與 M 軸交點＝量筒質量</text>
     <text x="130" y="166">D 液＝ΔM ÷ ΔV＝(M₂－M₁) ÷ (V₂－V₁)</text></g></g></svg>
  <ul><li>相同物質（密度相同），M-V 圖上的點連成<b>過原點的斜直線</b>；多條斜直線中<span class="cloze">越近質量軸，密度越大</span>。</li>
  <li>總質量（量筒＋液體）與體積關係圖：①與質量軸的交點為<b>量筒質量</b>　②D 液＝（總質量－量筒質量）÷ 液體體積＝ΔM ÷ ΔV＝(M₂－M₁) ÷ (V₂－V₁)。</li></ul>
  <h4>水的密度</h4>
  <svg viewBox="0 0 440 130" class="w-full max-w-xl" role="img" aria-label="水的密度與體積隨溫度變化">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <g><path d="M30 10V100H200" stroke="currentColor" fill="none"/><text x="30" y="8">密度 D</text><text x="196" y="114">T（℃）</text>
     <path d="M35 70Q60 28 90 22Q140 24 195 70" stroke="#3b82f6" stroke-width="2" fill="none"/><path d="M90 22V100" stroke="currentColor" stroke-dasharray="3"/><text x="90" y="114">4℃</text><text x="150" y="30">4℃ 的水密度最大</text></g>
    <g transform="translate(230,0)"><path d="M30 10V100H200" stroke="currentColor" fill="none"/><text x="30" y="8">體積 V</text><text x="196" y="114">T（℃）</text>
     <path d="M35 32Q60 78 90 82Q140 78 195 32" stroke="#ef4444" stroke-width="2" fill="none"/><path d="M90 82V100" stroke="currentColor" stroke-dasharray="3"/><text x="90" y="114">4℃</text><text x="150" y="20">4℃ 的水體積最小</text></g></g></svg>
  <div class="tblwrap"><table>
   <tr><th>溫度</th><th>0→4℃</th><th>4→100℃</th><th>100→4℃</th><th>4→0℃</th></tr>
   <tr><td>質量</td><td>不變</td><td>不變</td><td>不變</td><td>不變</td></tr>
   <tr><td>體積</td><td>減小</td><td>增加</td><td>減小</td><td>增加</td></tr>
   <tr><td>密度</td><td>增加</td><td>減小</td><td>增加</td><td>減小</td></tr>
  </table></div>
  <h4>物體在液體中的浮沉與密度</h4>
  <div class="tblwrap"><table>
   <tr><th>浮沉情形</th><th>上浮</th><th>液面下可隨處靜止</th><th>下沉</th></tr>
   <tr><td>密度比較</td><td>D<sub>物</sub> ＜ D<sub>液</sub></td><td>D<sub>物</sub> ＝ D<sub>液</sub></td><td>D<sub>物</sub> ＞ D<sub>液</sub></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 測量值＝<b>準確值＋1 位估計值</b>；估計值在<b>最小刻度的下一位</b>。最小刻度 1 mm 的尺，用 cm 記錄到小數第 2 位（如 12.35 cm）。<b>數數兒不是測量</b>，沒有誤差；凡測量必有誤差。</li>
 <li class="${TP}">⚠️ 減少誤差：用最小刻度更小的工具、<b>多次測量取平均</b>（誤差過大者不列入平均）。</li>
 <li class="${TP}">⚠️ 操作變因只有<b>一個</b>；控制變因要固定；應變變因是結果。</li>
 <li class="${TP}">⚠️ 酒精燈：酒精量 1/3～2/3；<b>不可互相點燃</b>、不可嘴吹；打翻燃燒用<b>濕抹布</b>蓋熄。</li>
 <li class="${TP}">⚠️ 試管可<b>直接加熱</b>（傾斜加熱管底、管口不對人）；燒杯、蒸發皿要隔<b>陶瓷纖維網</b>間接加熱。</li>
 <li class="${TP}">⚠️ <b>溫度計不可攪拌</b>、不可在火焰上加熱；滴管不可倒立；量筒<b>只能量液體或排水法測體積</b>，讀值水平直視液面中央。</li>
 <li class="${TP}">⚠️ 體積測量：沉體用排水法、<b>浮體用重錘法</b>、溶於水的固體先配<b>飽和溶液</b>再排水法；1 L＝1000 mL；1 mL＝1 cm³＝1 c.c.。</li>
 <li class="${TP}">⚠️ <b>校準螺絲方向</b>：上皿天平指針偏右→螺絲向<b>左</b>旋；懸吊式等臂天平指針偏右→螺絲向<b>右</b>旋（兩者相反！）。</li>
 <li class="${TP}">⚠️ 質量算法：上皿＝右盤砝碼；懸吊式＝砝碼＋騎碼（物在右盤改為相減）；三梁＝騎碼讀數加總（無砝碼）。砝碼用夾取；藥品用秤量紙（先放紙再歸零）。</li>
 <li class="${TP}">⚠️ <b>質量</b>不隨地點改變（天平測），<b>重量</b>隨地點改變（彈簧秤測，離地心越近越大）；無重力處不能用天平測質量。</li>
 <li class="${TP}">⚠️ M-V 圖：同物質連成<b>過原點</b>斜直線；越<b>近 M 軸</b>（斜率越大）密度越大。總質量－體積圖要用 <b>ΔM÷ΔV</b>，不能直接用總質量÷體積；與質量軸交點才是量筒質量。</li>
 <li class="${TP}">⚠️ <b>4℃ 的水密度最大、體積最小</b>：0→4℃ 體積減小，4℃以上或4℃以下都膨脹（熱脹冷也脹）；加熱或冷卻過程<b>質量不變</b>。</li>
 <li class="${TP}">⚠️ 浮沉：D 物＜D 液→上浮；＝→可停在液面下任一處；＞→下沉。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">⚖️ 密度計算機（D＝M÷V）</h4>
  <p class="text-sm opacity-70 mb-2">三格填兩格，<b>留空的一格</b>就是要求的量。</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>密度 D（g/cm³）<input id="c1d" type="number" step="any" class="${IN}"></label>
   <label>質量 M（g）<input id="c1m" type="number" step="any" value="54" class="${IN}"></label>
   <label>體積 V（cm³）<input id="c1v" type="number" step="any" value="20" class="${IN}"></label></div>
  <p id="c1o" class="mt-3 font-bold text-emerald-600 dark:text-emerald-400"></p></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🧊 浮沉判斷</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>物體密度（g/cm³）<input id="c1p" type="number" step="any" value="0.9" class="${IN}"></label>
   <label>液體<select id="c1l" class="${IN}"><option value="1">水 1.00</option><option value="0.79">酒精 0.79</option><option value="1.03">海水 1.03</option><option value="13.6">水銀 13.6</option></select></label></div>
  <p id="c1r" class="mt-3 font-bold text-sky-600 dark:text-sky-400"></p></div>
 <div class="${BC} md:col-span-2"><h4 class="font-bold mb-1">🧪 量筒＋液體：兩點法求液體密度與量筒質量</h4>
  <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
   <label>體積 V₁（mL）<input id="c1v1" type="number" step="any" value="20" class="${IN}"></label>
   <label>總質量 M₁（g）<input id="c1m1" type="number" step="any" value="60" class="${IN}"></label>
   <label>體積 V₂（mL）<input id="c1v2" type="number" step="any" value="40" class="${IN}"></label>
   <label>總質量 M₂（g）<input id="c1m2" type="number" step="any" value="80" class="${IN}"></label></div>
  <p id="c1t" class="mt-3 font-bold text-violet-600 dark:text-violet-400"></p></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), f=x=>Math.round(x*1000)/1000;
  const a=()=>{
    const e={d:q('#c1d').value.trim(),m:q('#c1m').value.trim(),v:q('#c1v').value.trim()};
    const blanks=Object.keys(e).filter(k=>e[k]==='');
    const o=q('#c1o');
    if(blanks.length!==1){o.textContent='請只留空一格（其餘兩格填數字）';return}
    const D=+e.d,M=+e.m,V=+e.v;
    if(blanks[0]==='d')o.textContent=V>0?'D = '+M+' ÷ '+V+' = '+f(M/V)+' g/cm³':'體積必須大於 0';
    else if(blanks[0]==='m')o.textContent='M = D × V = '+D+' × '+V+' = '+f(D*V)+' g';
    else o.textContent=D>0?'V = M ÷ D = '+M+' ÷ '+D+' = '+f(M/D)+' cm³':'密度必須大於 0';
  };
  const b=()=>{
    const p=+q('#c1p').value,l=+q('#c1l').value;
    q('#c1r').textContent=p<l?'D物 < D液 → 上浮':p>l?'D物 > D液 → 下沉':'D物 = D液 → 液面下可隨處靜止';
  };
  const c=()=>{
    const v1=+q('#c1v1').value,m1=+q('#c1m1').value,v2=+q('#c1v2').value,m2=+q('#c1m2').value,o=q('#c1t');
    if(v1===v2){o.textContent='兩次體積不可相同';return}
    const D=(m2-m1)/(v2-v1);
    o.textContent='D液 = ΔM÷ΔV = ('+m2+'－'+m1+') ÷ ('+v2+'－'+v1+') = '+f(D)+' g/cm³；量筒質量 = '+m1+' － '+f(D)+'×'+v1+' = '+f(m1-D*v1)+' g';
  };
  ['#c1d','#c1m','#c1v'].forEach(s=>q(s).oninput=a);
  ['#c1p','#c1l'].forEach(s=>{q(s).oninput=b;q(s).onchange=b});
  ['#c1v1','#c1m1','#c1v2','#c1m2'].forEach(s=>q(s).oninput=c);
  a();b();c();
},

questions:[
 {id:'chem1-1',src:'模擬會考',q:'用最小刻度為 1 mm 的直尺測量鉛筆長度，下列哪一個記錄最合理？',img:'',
  opts:['12 cm','12.3 cm','12.35 cm','12.352 cm'],ans:2,
  exp:'測量值＝準確值＋1 位估計值。最小刻度 1 mm＝0.1 cm，準確值到 0.1 cm，估計值在下一位（0.01 cm），因此記錄到小數第 2 位，如 12.35 cm。'},
 {id:'chem1-2',src:'模擬會考',q:'下列有關實驗室器材使用的敘述，何者正確？',img:'',
  opts:['試管加熱時，管口可略朝向自己以便觀察','可用另一盞點燃的酒精燈去點燃酒精燈','溫度計可兼作攪拌棒使用','酒精燈翻倒著火時，可用濕抹布蓋熄'],ans:3,
  exp:'管口不可對著自己或他人；酒精燈不可互相點燃；溫度計不能攪拌，須用玻璃棒；酒精打翻燃燒時以濕抹布蓋熄。'},
 {id:'chem1-3',src:'模擬會考',q:'同一個量筒分別裝入某液體 20 mL 與 40 mL，量得總質量依序為 60 g 與 80 g。則此液體的密度與量筒質量分別為何？',img:'',
  opts:['1.0 g/cm³、40 g','1.5 g/cm³、30 g','2.0 g/cm³、20 g','1.0 g/cm³、60 g'],ans:0,
  exp:'密度＝ΔM÷ΔV＝(80－60)÷(40－20)＝1.0 g/cm³。量筒質量＝60－1.0×20＝40 g。不能直接用 60÷20 算密度。'},
 {id:'chem1-4',src:'模擬會考',q:'將 4℃ 的水緩慢降溫至 0℃（結冰前），下列敘述何者正確？',img:'',
  opts:['質量增加、體積減小','質量不變、體積增加','質量不變、密度增加','質量減小、密度減小'],ans:1,
  exp:'4℃ 的水密度最大、體積最小。由 4℃ 降到 0℃，水體積變大、密度變小，質量不變。（升溫由 0→4℃ 才是體積減小、密度增加。）'},
 {id:'chem1-5',src:'模擬會考',q:'某物體質量 45 g、體積 50 cm³，分別放入水（1.0 g/cm³）與酒精（0.79 g/cm³）中，結果為何？',img:'',
  opts:['在水中上浮、在酒精中上浮','在水中上浮、在酒精中下沉','在水中下沉、在酒精中上浮','在水中下沉、在酒精中下沉'],ans:1,
  exp:'物體密度＝45÷50＝0.9 g/cm³。0.9＜1.0，在水中上浮；0.9＞0.79，在酒精中下沉。'}
]};

/* ===================== 理化 主題二：認識物質 ===================== */
window.CHEM_PHYS_DATA.chem2 = {
notes: `
<div class="${BC}">
  <h4>一、認識物質：物質與能量</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="3">物質：占有空間、具有質量</th><th>能量</th></tr>
   <tr><th>物態</th><th>固態</th><th>液態／氣態</th><td rowspan="3">不占空間、不具質量，可流動並影響物質表現；例：<span class="cloze">聲、光、電、熱</span></td></tr>
   <tr><th>體積</th><td>固定</td><td>液態固定；氣態隨容器改變</td></tr>
   <tr><th>形狀</th><td>固定</td><td>隨容器改變</td></tr>
  </table></div>
  <h4>物質分類</h4>
  <svg viewBox="0 0 520 110" class="w-full max-w-xl" role="img" aria-label="物質分類">
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <rect x="200" y="4" width="120" height="26" rx="8" fill="#3b82f6" fill-opacity=".2" stroke="#3b82f6"/><text x="260" y="22">物質</text>
    <rect x="80" y="46" width="120" height="26" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="140" y="64">純物質</text>
    <rect x="340" y="46" width="120" height="26" rx="8" fill="#f59e0b" fill-opacity=".25" stroke="#f59e0b"/><text x="400" y="64">混合物</text>
    <rect x="20" y="84" width="100" height="24" rx="8" fill="#10b981" fill-opacity=".12" stroke="#10b981"/><text x="70" y="101">元素</text>
    <rect x="150" y="84" width="100" height="24" rx="8" fill="#10b981" fill-opacity=".12" stroke="#10b981"/><text x="200" y="101">化合物</text>
    <g stroke="currentColor" stroke-width="1.5"><path d="M240 30L150 46M280 30L390 46M120 72L80 84M160 72L190 84"/></g></g></svg>
  <div class="tblwrap"><table>
   <tr><th></th><th colspan="2">純物質</th><th>混合物</th></tr>
   <tr><td>說明</td><td colspan="2">只含<b>一種物質單元</b>，具一定組成及特性，定壓下有<span class="cloze">固定熔點、沸點</span></td><td>兩種以上純物質<b>任意比例</b>混合，沒有一定的性質，但各成分仍具有原物質的特性</td></tr>
   <tr><td></td><td><span class="cloze">元素</span>：無法以普通化學方法再分解為更簡單的物質</td><td><span class="cloze">化合物</span>：由兩種或以上元素以<b>固定比例</b>化合而成</td><td></td></tr>
   <tr><td>舉例</td><td>金、銅、白金、水銀、氫氣、氧氣、氬氣</td><td>水、冰糖、食鹽、酒精、二氧化碳、葡萄糖</td><td>空氣、K 金、酒、糖水、食鹽水、不鏽鋼、<b>鹽酸</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="3">混合物的分離</th></tr>
   <tr><td>分離方法</td><td><span class="cloze">溶解</span></td><td><span class="cloze">過濾</span></td><td><span class="cloze">蒸發結晶、蒸餾、分餾</span></td></tr>
   <tr><td>原理分析</td><td>溶解度差異</td><td>顆粒大小差異</td><td>沸點差異</td></tr>
  </table></div>
  <h4>物質的性質與物質的變化</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">分類</th><th>說明</th><th>舉例</th></tr>
   <tr><td rowspan="2">性質</td><td>物理</td><td>不改變物質組成，以觀察、測量或其他方法得到的性質</td><td>顏色、氣味、密度、熔點、沸點、比熱、導電性、導熱性</td></tr>
   <tr><td>化學</td><td>物質進行化學反應時所表現的性質</td><td>可燃性、助燃性、腐蝕性、氧化活性</td></tr>
   <tr><td rowspan="2">變化</td><td><span class="cloze">物理變化</span></td><td>本質不改變，僅涉及<b>分子間距離</b>的調整（<b>無新物質</b>）</td><td>三態轉變、溶質溶解、玻璃破裂、輪胎爆胎、燈泡發光</td></tr>
   <tr><td><span class="cloze">化學變化</span></td><td>本質改變，<b>原子重新排列</b>產生新的分子（<b>有新物質</b>）</td><td>光合作用、氧化還原、電解、酸鹼中和、螢火蟲發光</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="3">物質變化與能量轉換</th></tr>
   <tr><th></th><th>吸熱（吸能）</th><th>放熱（放能）</th></tr>
   <tr><td>物理變化</td><td>蒸發、融雪</td><td>成雲、降雪、酸鹼的稀釋</td></tr>
   <tr><td>化學變化</td><td>光合作用、電解</td><td>酸鹼中和、生鏽、燃燒</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、水溶液：溶液與濃度</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">組成</th><th>定義</th><th>特性</th></tr>
   <tr><td rowspan="2">溶液</td><td><span class="cloze">溶劑</span></td><td>溶解其他物質者（<b>水必為溶劑</b>）</td><td>①溶質均勻分布（持續動態分布）</td></tr>
   <tr><td><span class="cloze">溶質</span></td><td>被溶解的物質（<b>沉澱物不算溶質</b>）</td><td>②<b>溶液＝溶質＋溶劑</b></td></tr>
  </table></div>
  <p>溶液濃度＝溶液的濃淡程度，以「<span class="cloze">溶質佔溶液的比例</span>」表示：濃度＝溶質 ÷ 溶液。</p>
  <div class="tblwrap"><table>
   <tr><th></th><th>重（質）量百分濃度</th><th>體積百分濃度</th><th>體積莫耳濃度</th><th>ppm</th></tr>
   <tr><td>溶質使用量值</td><td>重量（質量）</td><td>體積</td><td>莫耳數</td><td>毫克</td></tr>
   <tr><td>溶液使用量值</td><td>重量（質量）</td><td>體積</td><td>體積（公升）</td><td>公升</td></tr>
  </table></div>
  <h4>溶解度（S）：溶液的飽和條件</h4>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td colspan="2">在<b>定溫、定壓</b>下，<b>定量溶劑</b>所能溶解物質的最大質量</td></tr>
   <tr><th>表示法</th><td colspan="2">①可溶解溶質最大質量／<span class="cloze">100 公克水</span>　②飽和濃度（用重（質）量百分濃度）</td></tr>
   <tr><th rowspan="2">固體</th><td>溫度↑，溶解度↑：<b>大部分</b></td><td rowspan="2">壓力：影響不大</td></tr>
   <tr><td>溫度↑，溶解度↓：<span class="cloze">熟石灰（氫氧化鈣）</span></td></tr>
   <tr><th>氣體</th><td>溫度↑，溶解度<b>↓</b></td><td>壓力↑，溶解度<b>↑</b></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、認識空氣：空氣的組成</h4>
  <svg viewBox="0 0 520 70" class="w-full max-w-xl" role="img" aria-label="空氣組成">
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <rect x="10" y="10" width="390" height="30" fill="#3b82f6" fill-opacity=".35" stroke="#3b82f6"/><text x="205" y="30">氮氣 N₂ 約 78%</text>
    <rect x="400" y="10" width="105" height="30" fill="#10b981" fill-opacity=".35" stroke="#10b981"/><text x="452" y="30">氧氣 O₂ 約 21%</text>
    <text x="260" y="62">其餘約 1%：氬氣（第三多）、二氧化碳、水蒸氣…</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th colspan="2">氣體</th><th>特性</th><th>用途</th></tr>
   <tr><td colspan="2">氮氣 N<sub>2</sub></td><td>①約 78%≒4/5，含量<span class="cloze">最多</span>　②安定、不可燃不助燃，高溫下活性增大</td><td>①填充氮氣保鮮食物　②液態氮可用於冷凍乾燥</td></tr>
   <tr><td colspan="2">氧氣 O<sub>2</sub></td><td>①約 21%≒1/5，含量<span class="cloze">第二多</span>　②活潑易反應、有助燃性</td><td>①提供生物呼吸　②航空、醫療、焊接</td></tr>
   <tr><td rowspan="3">惰性氣體</td><td>氬氣 Ar</td><td rowspan="3">①安定、活性小　②不可燃不助燃<br>氬：含量<span class="cloze">第三多</span>；氦：<b>第二輕</b>氣體；氖：<b>通電發紅光</b></td><td>焊接金屬時防止氧化</td></tr>
   <tr><td>氦氣 He</td><td>取代氫氣充填氣球、飛船</td></tr>
   <tr><td>氖氣 Ne</td><td>充入霓虹燈（發紅光）</td></tr>
   <tr><td rowspan="3">變動氣體<br>（含量隨地點、時間而不同）</td><td>二氧化碳 CO<sub>2</sub></td><td>①不可燃不助燃　②<b>微溶於水</b>，呈弱酸性　③固態稱<span class="cloze">乾冰</span></td><td>①滅火　②高壓溶於糖水製汽水　③冷凍、製造舞台煙霧</td></tr>
   <tr><td>水蒸氣 H<sub>2</sub>O</td><td>無色</td><td>造成天氣變化</td></tr>
   <tr><td>臭氧 O<sub>3</sub></td><td>可吸收紫外線</td><td>可用於殺菌</td></tr>
  </table></div>
  <h4>氧氣（O<sub>2</sub>）與二氧化碳（CO<sub>2</sub>）的製備</h4>
  <div class="tblwrap"><table>
   <tr><th>氣體</th><th>化學反應式</th><th>收集法</th><th>檢驗</th></tr>
   <tr><td>O<sub>2</sub></td><td>2H<sub>2</sub>O<sub>2</sub> —(MnO<sub>2</sub>)→ 2H<sub>2</sub>O ＋ O<sub>2</sub></td><td rowspan="2"><span class="cloze">排水集氣法</span></td><td>①<b>火柴餘燼會復燃</b>　②鎂帶只會燃燒發出<b>白色強光</b></td></tr>
   <tr><td>CO<sub>2</sub></td><td>CaCO<sub>3</sub> ＋ 2HCl → CaCl<sub>2</sub> ＋ H<sub>2</sub>O ＋ CO<sub>2</sub></td><td>①<b>澄清石灰水產生白色沉澱</b>　②鎂帶可燃燒並產生<b>黑色斑點</b></td></tr>
  </table></div>
  <p><b>注意事項</b>：①漏斗頸插入<b>水面下</b>，避免氣體噴出　②錐形瓶內有空氣，<b>最初氣體不收集</b>　③氣體產生太快時，將導管移離水面　④收集完氣體的廣口瓶，瓶子需<b>正立</b>。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>水必為溶劑</b>；<b>沉澱物不算溶質</b>；溶液＝溶質＋溶劑（重量相加；體積不一定相加）。</li>
 <li class="${TP}">⚠️ 重量百分濃度＝<b>溶質重 ÷ 溶液重</b>（分母是溶液，不是溶劑）；ppm＝毫克溶質／公升溶液。</li>
 <li class="${TP}">⚠️ 溶解度是在<b>定溫定壓</b>下、<b>每 100 g 水</b>最多溶解的質量。固體多半溫度高溶解度大，但<b>熟石灰相反</b>；壓力對固體影響不大。</li>
 <li class="${TP}">⚠️ <b>氣體</b>：溫度↑溶解度↓、壓力↑溶解度↑（汽水高壓封裝，開瓶壓力降低就冒泡）。</li>
 <li class="${TP}">⚠️ <b>鹽酸是混合物</b>（氯化氫水溶液）；食鹽水、糖水、空氣、K 金、酒、不鏽鋼都是混合物；水、食鹽、酒精、二氧化碳、葡萄糖是化合物；水銀、白金是元素。</li>
 <li class="${TP}">⚠️ 純物質定壓下有<b>固定熔點沸點</b>；混合物沒有一定的性質，但各成分保有原來特性。</li>
 <li class="${TP}">⚠️ 物理變化沒有新物質（燈泡發光、溶解、三態變化、玻璃破裂、輪胎爆胎）；化學變化有新物質（<b>螢火蟲發光</b>、光合作用、電解、中和、燃燒）。</li>
 <li class="${TP}">⚠️ 能量：蒸發、融雪<b>吸熱</b>；成雲、降雪、酸鹼稀釋<b>放熱</b>（都是物理變化）；光合作用、電解吸能；中和、生鏽、燃燒放能（化學變化）。</li>
 <li class="${TP}">⚠️ 空氣含量：氮 78%＞氧 21%＞<b>氬</b>（第三）；氦是第二輕的氣體；氖通電發<b>紅</b>光；二氧化碳含量會隨地點時間變動。</li>
 <li class="${TP}">⚠️ CO₂：不可燃不助燃、<b>微溶於水呈弱酸性</b>、固態叫乾冰、可滅火；O₂：<b>助燃</b>、讓火柴餘燼復燃。鎂帶在 O₂ 只發白色強光，在 CO₂ 會燃燒並留下<b>黑色（碳）斑點</b>。</li>
 <li class="${TP}">⚠️ 製氧：二氧化錳是<b>催化劑</b>（反應前後質量、性質不變）；漏斗頸要插入水面下；最初的氣體含瓶內空氣，<b>不收集</b>；產生太快就把導管移離水面。</li>
 <li class="${TP}">⚠️ 混合物分離依據：溶解→溶解度差異；過濾→顆粒大小；蒸發結晶、蒸餾、分餾→沸點差異（依講義分類）。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🧂 溶液濃度計算機</h4>
  <p class="text-sm opacity-70 mb-2">重量百分濃度＝溶質 ÷（溶質＋溶劑）× 100%</p>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>溶質（g）<input id="c2s" type="number" min="0" step="any" value="20" class="${IN}"></label>
   <label>溶劑（g）<input id="c2w" type="number" min="0" step="any" value="80" class="${IN}"></label>
   <label>溶質（mg）<input id="c2mg" type="number" min="0" step="any" value="5" class="${IN}"></label>
   <label>溶液（L）<input id="c2l" type="number" min="0" step="any" value="1" class="${IN}"></label></div>
  <p id="c2o" class="mt-3 font-bold text-emerald-600 dark:text-emerald-400"></p>
  <p id="c2p" class="mt-1 font-bold text-sky-600 dark:text-sky-400"></p></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🌡️ 溶解度與飽和判斷</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>溶解度 S（g/100 g 水）<input id="c2S" type="number" min="0" step="any" value="40" class="${IN}"></label>
   <label>水（g）<input id="c2W" type="number" min="0" step="any" value="50" class="${IN}"></label>
   <label>加入溶質（g）<input id="c2A" type="number" min="0" step="any" value="30" class="${IN}"></label></div>
  <p id="c2r" class="mt-3 font-bold text-amber-600 dark:text-amber-400"></p></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), n=s=>+q(s).value||0, f=x=>Math.round(x*100)/100;
  const a=()=>{
    const s=n('#c2s'),w=n('#c2w'),o=q('#c2o');
    o.textContent=(s+w)>0?'溶液 '+f(s+w)+' g；重量百分濃度 = '+f(s/(s+w)*100)+' %':'請輸入數值';
    const mg=n('#c2mg'),l=n('#c2l');
    q('#c2p').textContent=l>0?'ppm = '+mg+' mg ÷ '+l+' L = '+f(mg/l)+' ppm':'溶液體積需大於 0';
  };
  const b=()=>{
    const S=n('#c2S'),W=n('#c2W'),A=n('#c2A'),max=S*W/100,o=q('#c2r');
    if(A<=max)o.textContent='最多可溶 '+f(max)+' g；加入 '+f(A)+' g 全部溶解 → 未飽和（或恰飽和），濃度 '+f(A/(W+A)*100)+' %';
    else o.textContent='最多可溶 '+f(max)+' g → 溶解 '+f(max)+' g，剩 '+f(A-max)+' g 沉澱；飽和濃度 = '+f(max/(W+max)*100)+' %（= S÷(100+S)）';
  };
  ['#c2s','#c2w','#c2mg','#c2l'].forEach(s=>q(s).oninput=a);
  ['#c2S','#c2W','#c2A'].forEach(s=>q(s).oninput=b);
  a();b();
},

questions:[
 {id:'chem2-1',src:'模擬會考',q:'下列何者屬於「化合物」？',img:'',
  opts:['食鹽水','鹽酸','二氧化碳','空氣'],ans:2,
  exp:'二氧化碳由碳與氧以固定比例化合而成，是化合物。食鹽水、空氣是混合物；鹽酸是氯化氫的水溶液，也是混合物。'},
 {id:'chem2-2',src:'模擬會考',q:'下列哪一個變化屬於化學變化？',img:'',
  opts:['輪胎爆胎','燈泡發光','食鹽溶於水','螢火蟲發光'],ans:3,
  exp:'螢火蟲發光是體內化學反應產生新物質，屬化學變化。輪胎爆胎、燈泡發光、溶質溶解都沒有新物質生成，屬物理變化。'},
 {id:'chem2-3',src:'模擬會考',q:'將 20 公克食鹽完全溶於 80 公克水中，所得食鹽水的重量百分濃度為何？',img:'',
  opts:['16 %','20 %','25 %','80 %'],ans:1,
  exp:'溶液＝20＋80＝100 g；濃度＝20÷100×100%＝20%。分母是溶液重，不是溶劑重（若誤用 20÷80 會得 25%）。'},
 {id:'chem2-4',src:'模擬會考',q:'某固體在 40℃ 時的溶解度為 40 g/100 g 水。於 40℃ 將 30 g 該固體加入 50 g 水中充分攪拌，最後的情形為何？',img:'',
  opts:['30 g 全部溶解，溶液未飽和','溶解 20 g，剩 10 g 未溶解，溶液已飽和','溶解 12 g，剩 18 g 未溶解','溶解 40 g，剩 0 g'],ans:1,
  exp:'50 g 水最多可溶 40×50÷100＝20 g。加入 30 g，只溶 20 g，剩下 10 g 沉澱，所得溶液為飽和溶液。'},
 {id:'chem2-5',src:'模擬會考',q:'以過氧化氫（H₂O₂）加二氧化錳製備氧氣，下列敘述何者正確？',img:'',
  opts:['二氧化錳是反應物，反應後會消耗殆盡','可用澄清石灰水檢驗是否收集到氧氣','氧氣可用排水集氣法收集，檢驗時火柴餘燼會復燃','最初產生的氣體含有空氣，也要全部收集以免浪費'],ans:2,
  exp:'二氧化錳是催化劑，反應前後質量不變。氧氣用排水集氣法收集，帶有餘燼的火柴會復燃；澄清石灰水用來檢驗二氧化碳。最初的氣體混有瓶內空氣，不收集。'}
]};


/* ===================== 理化 主題三：原子、分子與化學反應 ===================== */
window.CHEM_PHYS_DATA.chem3 = {
notes: `
<div class="${BC}">
  <h4>一、原子的世界：原子與分子</h4>
  <div class="tblwrap"><table>
   <tr><th>分類</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">原子</span></td><td>物質組成或進行化學反應時的<b>最小單位</b></td><td>H、C、N、O、Ar</td></tr>
   <tr><td><span class="cloze">分子</span></td><td><b>表現出物質特性</b>的最小粒子（分子由原子所構成）</td><td>N<sub>2</sub>、H<sub>2</sub>O、CO<sub>2</sub>、Ar</td></tr>
  </table></div>
  <h4>原子的結構</h4>
  <svg viewBox="0 0 440 150" class="w-full max-w-md" role="img" aria-label="碳-12 原子模型">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <circle cx="90" cy="75" r="62" fill="none" stroke="currentColor" stroke-dasharray="3"/><circle cx="90" cy="75" r="38" fill="none" stroke="currentColor" stroke-dasharray="3"/>
    <circle cx="90" cy="75" r="16" fill="#ef4444" fill-opacity=".4" stroke="#ef4444"/><text x="90" y="79">核</text>
    <circle cx="128" cy="75" r="5" fill="#3b82f6"/><circle cx="52" cy="75" r="5" fill="#3b82f6"/><circle cx="90" cy="13" r="5" fill="#3b82f6"/><circle cx="90" cy="137" r="5" fill="#3b82f6"/><circle cx="143" cy="31" r="5" fill="#3b82f6"/><circle cx="37" cy="119" r="5" fill="#3b82f6"/>
    <text x="90" y="147" font-size="10">6 個質子＋6 個中子在核內；6 個電子在核外</text>
    <text x="300" y="30" font-size="14">ᴬ<tspan font-size="9">Z</tspan>X　（¹²₆C）</text>
    <text x="300" y="52" text-anchor="middle" font-size="10">A 質量數＝質子數＋中子數</text><text x="300" y="70" font-size="10">Z 原子序＝質子數＝電子數（電中性）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><td rowspan="3">原子<br>├原子核：質子（正電）、中子（不帶電）<br>└電子（負電）</td><td>①單一質子或中子質量約為單一電子質量的 <span class="cloze">1840</span> 倍</td></tr>
   <tr><td>②電中性原子：<span class="cloze">質子數＝電子數</span>；③原子大小決定於<b>電子的活動範圍</b></td></tr>
   <tr><td>④原子半徑：原子核半徑 ≒ <span class="cloze">100000 : 1</span></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="2">原子符號 <sup>A</sup><sub>Z</sub>X</th></tr>
   <tr><td>X</td><td>原子的元素符號</td></tr>
   <tr><td>A</td><td><span class="cloze">質量數</span>（≒原子量）＝質子數＋中子數</td></tr>
   <tr><td>Z</td><td><span class="cloze">原子序</span>＝質子數＝電子數（電中性原子）</td></tr>
  </table></div>
  <ul><li>①原子序（質子數）決定<b>化學性質</b>，質子數相同化學性質相同</li>
  <li>②質子數相同、中子數不同（質量數不同）的原子稱<span class="cloze">同位素</span>，如 <sup>16</sup><sub>8</sub>O、<sup>17</sup><sub>8</sub>O、<sup>18</sup><sub>8</sub>O</li>
  <li>③電中性原子得失電子成為<b>離子</b>：失去電子→帶正電的<span class="cloze">正（陽）離子</span>；得到電子→帶負電的<span class="cloze">負（陰）離子</span></li></ul>
  <h4>原子理論的演進</h4>
  <div class="tblwrap"><table>
   <tr><th>科學家</th><th>主張說明</th></tr>
   <tr><td><span class="cloze">道耳吞</span><br>原子說（西元 1803）</td><td>①物質由原子構成，原子為最小粒子、不可再分割　②相同原子具相同質量和性質，不同原子質量和性質不同　③不同原子能以<b>簡單整數比例</b>結合成化合物　④化學反應是原子間<b>重新排列</b>成另一物質；反應中原子不會消失，也不會產生新原子</td></tr>
   <tr><td><span class="cloze">湯木生</span></td><td>①發現<b>電子</b>（西元 1897）　②提出原子為<b>均勻帶正電的球體</b>，帶負電的電子分布其中</td></tr>
   <tr><td><span class="cloze">拉塞福</span></td><td>①提出原子核帶正電、電子在核外環繞的原子模型（講義：西元 1909）　②發現<b>質子</b>（西元 1919）</td></tr>
   <tr><td><span class="cloze">查兌克</span></td><td>發現<b>中子</b>（西元 1932）</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、元素週期表：元素</h4>
  <p>元素由<b>單一種原子</b>組成，不能用一般物理或化學方法分解。</p>
  <div class="tblwrap"><table>
   <tr><th>金屬元素</th><th>非金屬元素</th></tr>
   <tr><td>①大多具高熔點、常溫下多呈固態<br>②新切有光澤，多為<b>銀白色</b>（金、銅例外）<br>③具延展性（<b>金</b>最佳）<br>④電熱的良導體（<b>銀</b>最佳、<b>銅</b>次之）</td><td>①常溫下固、液、氣態皆有<br>②不具光澤、沒有一定顏色<br>③不具延展性<br>④電熱不良導體（但<b>石墨可導電</b>）</td></tr>
  </table></div>
  <h4>常見元素</h4>
  <div class="tblwrap"><table>
   <tr><th>元素</th><th>特性</th><th>應用說明</th></tr>
   <tr><td>金 Au</td><td>金色、活性<b>最小</b></td><td>飾品、錢幣、抗腐蝕導線</td></tr>
   <tr><td>銀 Ag</td><td>導電熱性最佳</td><td>餐具、飾品；硫化物呈黑色</td></tr>
   <tr><td>銅 Cu</td><td>紅棕色、導電熱性次之</td><td>青銅：銅錫合金；黃銅：銅鋅合金</td></tr>
   <tr><td>鎢 W</td><td><b>熔點最高</b></td><td>燈絲、鎢鋼合金（硬度大）</td></tr>
   <tr><td>鋁 Al</td><td>易氧化成緻密氧化鋁，保護內部不被氧化</td><td>鋁鎂合金質輕、導熱佳，可做筆電機殼</td></tr>
   <tr><td>鐵 Fe</td><td>含碳量：<b>生鐵＞鋼＞熟鐵</b></td><td>不鏽鋼：鋼、鎳、鉻合金</td></tr>
   <tr><td>汞 Hg</td><td>俗稱水銀、常溫<b>液態</b>金屬</td><td>溫度計、氣壓計、水銀電池</td></tr>
   <tr><td>鈦 Ti</td><td>表面氧化後形成保護膜，耐腐蝕</td><td>鈦合金（航太材料）、二氧化鈦（底釉）</td></tr>
   <tr><td>矽 Si（非金屬）</td><td>地殼中含量<b>次多</b></td><td>矽晶圓、玻璃</td></tr>
   <tr><td>碳 C</td><td>鑽石和石墨是<span class="cloze">同素異形體</span></td><td>鑽石硬度高；活性碳可做濾心、具脫色功能</td></tr>
   <tr><td>氧 O</td><td>具助燃性、地殼中含量<b>最多</b></td><td>提供生物呼吸、焊接</td></tr>
   <tr><td>硫 S</td><td>黃色固態、俗稱硫黃</td><td>製造火藥</td></tr>
   <tr><td>磷 P</td><td>有紅磷、<b>白磷</b>（易自燃，儲存<b>水中</b>）</td><td>在空氣中都容易燃燒生成磷的氧化物</td></tr>
  </table></div>
  <h4>週期表</h4>
  <p>元素性質隨原子序增加呈現<b>週期性</b>；依原子序由小到大由左至右排列，相似元素排在同一直行（族）。<span class="cloze">同族元素通常有類似化學性質</span>。</p>
  <div class="tblwrap"><table>
   <tr><th>族別</th><th>列舉元素</th><th>性質</th></tr>
   <tr><td><span class="cloze">鹼金族</span>（第 1 族）</td><td>鉀 K、鈉 Na</td><td>①與水<b>劇烈反應</b>，產生<b>氫氣</b>與<b>鹼性</b>物質　②熔點低，儲存於<b>礦物油</b>中</td></tr>
   <tr><td><span class="cloze">鹼土族</span>（第 2 族）</td><td>鎂 Mg、鈣 Ca、鋇 Ba</td><td>①與硫酸或碳酸反應產生<b>白色沉澱</b>　②氧化物溶於水呈<b>鹼性</b></td></tr>
   <tr><td><span class="cloze">鹵素</span>（第 17 族）</td><td>氟 F、氯 Cl、溴 Br、碘 I</td><td>①多具<b>毒性</b>　②常溫下氟、氯為氣態，<b>溴為液態</b>，<b>碘為固態</b></td></tr>
   <tr><td><span class="cloze">鈍氣</span>（第 18 族）</td><td>氦 He、氖 Ne、氬 Ar</td><td>①活性小、安定，又稱<b>惰氣、高貴氣體</b>　②<b>單原子</b>狀態存在</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、化學式</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="3">分類</th><th>寫法</th><th>念法</th><th>舉例</th></tr>
   <tr><td rowspan="4">元素</td><td colspan="2">金屬</td><td>元素符號</td><td>元素名稱</td><td>金 Au、銀 Ag、銅 Cu、鐵 Fe</td></tr>
   <tr><td rowspan="3">非金屬</td><td>單原子</td><td>元素符號</td><td>元素名稱（氣體加「氣」）</td><td>氦氣 He、氖氣 Ne、氬氣 Ar</td></tr>
   <tr><td>雙原子</td><td>以 X<sub>2</sub> 表示</td><td>元素名稱（氣體加「氣」）</td><td>氧氣 O<sub>2</sub>、氮氣 N<sub>2</sub>、氯氣 Cl<sub>2</sub></td></tr>
   <tr><td>多原子</td><td>以 X<sub>n</sub> 表示</td><td>元素名稱或特定名稱</td><td>臭氧 O<sub>3</sub>、硫 S<sub>8</sub>、芙 C<sub>60</sub></td></tr>
   <tr><td rowspan="3">化合物</td><td rowspan="2">分子化合物</td><td>非有機</td><td>①憑經驗（遇氧化物時 <b>O 放最後</b>）②配合中文名稱，<b>由後往前</b>書寫</td><td></td><td>過氧化氫 H<sub>2</sub>O<sub>2</sub>、二氧化錳 MnO<sub>2</sub>、氨 NH<sub>3</sub>、鹽酸 HCl</td></tr>
   <tr><td>有機</td><td colspan="2">依 C、H、O 的次序表示。烷 C<sub>n</sub>H<sub>2n+2</sub>；烯 C<sub>n</sub>H<sub>2n</sub>（n≧2）；炔 C<sub>n</sub>H<sub>2n-2</sub>（n≧2）；醇 C<sub>n</sub>H<sub>2n+1</sub>OH；酸 C<sub>n-1</sub>H<sub>2n-1</sub>COOH</td><td>甲烷 CH<sub>4</sub>、乙烷 C<sub>2</sub>H<sub>6</sub>、乙烯 C<sub>2</sub>H<sub>4</sub>、乙炔 C<sub>2</sub>H<sub>2</sub>、乙醇 C<sub>2</sub>H<sub>5</sub>OH、乙酸 CH<sub>3</sub>COOH</td></tr>
   <tr><td colspan="2">離子化合物（正負離子堆積而成）</td><td>正離子在前、負離子在後，並達成<b>電中性</b></td><td>①A<sub>m</sub>B<sub>n</sub> 由後往前念 → <b>B 化 A</b>（遇酸根，「化」「根」省略）②H<sup>+</sup> 與酸根組合稱「某酸」③以俗稱稱謂</td><td>氯化鈉（食鹽）NaCl、氯化銨 NH<sub>4</sub>Cl、氫氧化鈉（燒鹼）NaOH、硫酸 H<sub>2</sub>SO<sub>4</sub>、碳酸鈉（蘇打）Na<sub>2</sub>CO<sub>3</sub></td></tr>
  </table></div>
  <h4>常見離子價數表</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>1 價</th><th>2 價</th><th>3 價</th></tr>
   <tr><td>正離子</td><td>氫 H⁺、鋰 Li⁺、鈉 Na⁺、鉀 K⁺、銨根 NH₄⁺、銀 Ag⁺、亞銅 Cu⁺、亞汞 Hg₂²⁺（雙原子離子，整體帶 2+）</td><td>鎂 Mg²⁺、鈣 Ca²⁺、鋇 Ba²⁺、銅 Cu²⁺、鉛 Pb²⁺、亞鎳 Ni²⁺、亞鐵 Fe²⁺、鋅 Zn²⁺、汞 Hg²⁺、亞鈷 Co²⁺</td><td>鋁 Al³⁺、鐵 Fe³⁺、鎳 Ni³⁺、金 Au³⁺、鈷 Co³⁺</td></tr>
   <tr><td>負離子</td><td>氯 Cl⁻、溴 Br⁻、碘 I⁻、氫氧根 OH⁻、硝酸根 NO₃⁻、醋酸根 CH₃COO⁻、過錳酸根 MnO₄⁻、碳酸氫根 HCO₃⁻、氯酸根 ClO₃⁻、次氯酸根 ClO⁻</td><td>氧 O²⁻、硫 S²⁻、亞硫酸根 SO₃²⁻、硫酸根 SO₄²⁻、碳酸根 CO₃²⁻、鉻酸根 CrO₄²⁻、二鉻酸根 Cr₂O₇²⁻、硫代硫酸根 S₂O₃²⁻</td><td>氮 N³⁻、磷 P³⁻、硼酸根 BO₃³⁻、磷酸根 PO₄³⁻</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、原子量、分子量與莫耳</h4>
  <div class="tblwrap"><table>
   <tr><td><span class="cloze">原子量</span></td><td>①以各元素原子質量互相<b>比較</b>而訂出，是質量比的數值，<b>沒有單位</b>　②以<b>碳 12</b> 為標準：待測原子質量 ÷ C-12 質量 ＝ 待測原子量 ÷ 12</td></tr>
   <tr><td><span class="cloze">分子量</span></td><td>分子中各組成原子的原子量<b>總和</b>，沒有單位</td></tr>
   <tr><td><span class="cloze">莫耳</span>（mole）</td><td>①表示物質所含粒子（原子、分子）數量的單位　②1 mole ＝ <span class="cloze">6×10<sup>23</sup></span> 個　③1 莫耳的某原子（或分子），其<b>質量公克數恰等於原子量（或分子量）</b>　④運算式：<b>質量 ÷ 原子量（或分子量）＝ 莫耳數 ＝ 粒子個數 ÷ (6×10<sup>23</sup>)</b></td></tr>
  </table></div>
  <h4>五、化學反應與化學計量：質量守恆定律</h4>
  <ul><li>①化學反應前後，<span class="cloze">總質量不變</span></li>
  <li>②物理或化學反應（<b>非核反應</b>），無論是否發生在密閉容器中，均遵守質量守恆定律</li></ul>
  <div class="tblwrap"><table>
   <tr><th colspan="3">反應前後<b>相等</b>的項目</th><th colspan="4">反應前後<b>不一定相等</b>的項目</th></tr>
   <tr><td>總質量</td><td>原子種類</td><td>原子數目</td><td>分子數</td><td>莫耳數</td><td>係數和</td><td>體積</td></tr>
  </table></div>
  <h4>化學反應與化學反應式</h4>
  <ul><li>①依道耳吞原子說，反應前後原子的<b>種類與數目沒有改變</b>，只是<b>重新排列</b>（新物質＝原子重排後的單元展現的新特性）</li>
  <li>②常伴隨<b>發光、發熱、沉澱或產生氣泡</b>等現象</li></ul>
  <div class="tblwrap"><table>
   <tr><th>項目</th><th>說明</th></tr>
   <tr><td>化學反應式</td><td>①表達反應事實的關係式（反應物＋反應條件→生成物）　②物質狀態：(s) 固態、(l) 液態、(g) 氣態、(aq) 水溶液　③生成物是氣體在後方加「<b>↑</b>」；生成物沉澱加「<b>↓</b>」</td></tr>
   <tr><td>平衡係數</td><td>①為符合<b>原子不滅</b>與<b>質量守恆</b>，以<b>最簡整數</b>標示係數，使箭號兩邊原子種類和數目相等　②係數是 1 可省略　③平衡後<span class="cloze">係數比＝莫耳數比＝分子數比</span>　④粒子狀態均為氣態時，<span class="cloze">係數比＝體積比</span></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>質子數＝原子序＝電子數</b>（電中性）；質量數 A＝質子＋中子；<b>離子</b>是得失電子，<b>質子數不變</b>。例：Al³⁺（質量數 27、原子序 13）有 13 質子、10 電子、14 中子。</li>
 <li class="${TP}">⚠️ <b>同位素</b>＝質子數相同、中子數不同（化學性質相同）；質子或中子質量約為電子的 1840 倍，所以<b>質量集中在原子核</b>；原子大小由電子活動範圍決定。</li>
 <li class="${TP}">⚠️ 原子是化學反應的最小單位；<b>分子</b>是表現物質特性的最小粒子。鈍氣（如 Ar）以<b>單原子</b>存在，原子＝分子。</li>
 <li class="${TP}">⚠️ 原子論對應：道耳吞＝原子說；湯木生＝<b>電子</b>、均勻正電球體；拉塞福＝<b>原子核</b>、質子；查兌克＝<b>中子</b>。（講義標示道耳吞原子說為 1866 年，一般為 1803 年，已更正）</li>
 <li class="${TP}">⚠️ 金屬例外：<b>金、銅不是銀白色</b>；延展性<b>金</b>最佳；導電導熱<b>銀</b>最佳、銅次之；<b>汞</b>是常溫液態的金屬；<b>石墨</b>（非金屬）可導電；<b>鎢熔點最高</b>。</li>
 <li class="${TP}">⚠️ 含碳量：<b>生鐵＞鋼＞熟鐵</b>；不鏽鋼＝鋼＋鎳、鉻；青銅＝銅錫；黃銅＝銅鋅。鑽石與石墨是碳的<b>同素異形體</b>。</li>
 <li class="${TP}">⚠️ 保存：<b>鹼金族（鈉、鉀）</b>存礦物油；<b>白磷</b>存水中。鹼金族與水劇烈反應產生氫氣與鹼性物質。</li>
 <li class="${TP}">⚠️ 鹵素：氟、氯常溫為氣態，<b>溴液態</b>，<b>碘固態</b>；鹼土族氧化物溶於水呈鹼性；鈍氣活性小。</li>
 <li class="${TP}">⚠️ 化學式：離子化合物<b>正離子在前、負離子在後且電中性</b>（如 Al₂(SO₄)₃、MgCl₂）；念法由後往前、「B 化 A」，酸根省略「化」與「根」；氧化物<b>O 放最後</b>。</li>
 <li class="${TP}">⚠️ <b>原子量沒有單位</b>（是質量比，以 C-12 為標準）；1 mol＝6×10²³ 個；1 莫耳物質的<b>質量（g）＝原子量／分子量</b>；莫耳數＝質量÷分子量＝粒子數÷(6×10²³)。</li>
 <li class="${TP}">⚠️ 質量守恆：反應前後<b>總質量、原子種類、原子數目</b>不變；<b>分子數、莫耳數、係數和、體積</b>不一定相同。物理或化學反應（非核反應）不論密閉與否都守恆。</li>
 <li class="${TP}">⚠️ 平衡後<b>係數比＝莫耳數比＝分子數比</b>，不是質量比；全為氣體時係數比＝<b>體積比</b>；係數 1 可省略；氣體標 ↑、沉澱標 ↓。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">⚛️ 莫耳數與粒子數換算器</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>物質<select id="c3sub" class="${IN}"><option value="18">水 H₂O（18）</option><option value="44">二氧化碳 CO₂（44）</option><option value="32">氧氣 O₂（32）</option><option value="2">氫氣 H₂（2）</option><option value="17">氨 NH₃（17）</option><option value="58.5">食鹽 NaCl（58.5）</option><option value="100">碳酸鈣 CaCO₃（100）</option><option value="12">碳 C（12）</option><option value="56">鐵 Fe（56）</option></select></label>
   <label>已知量的種類<select id="c3t" class="${IN}"><option value="g">質量（g）</option><option value="mol">莫耳數（mol）</option><option value="n">粒子數（×10²³ 個）</option></select></label>
   <label class="col-span-2">數值<input id="c3v" type="number" min="0" step="any" value="9" class="${IN}"></label></div>
  <div id="c3o" class="mt-3 text-sm font-bold text-emerald-600 dark:text-emerald-400"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">⚗️ 反應式係數比與質量守恆</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label class="col-span-2">反應式<select id="c3r" class="${IN}"><option value="0">2H₂ ＋ O₂ → 2H₂O</option><option value="1">2H₂O₂ → 2H₂O ＋ O₂</option><option value="2">CaCO₃ ＋ 2HCl → CaCl₂ ＋ H₂O ＋ CO₂</option></select></label>
   <label>已知物質<select id="c3k" class="${IN}"></select></label>
   <label>其質量（g）<input id="c3m" type="number" min="0" step="any" value="4" class="${IN}"></label></div>
  <div id="c3x" class="mt-3 tblwrap text-sm"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), A=6, f=x=>Math.round(x*1000)/1000;
  const a=()=>{
    const M=+q('#c3sub').value,t=q('#c3t').value,v=+q('#c3v').value||0;
    let mol=t==='g'?v/M:t==='mol'?v:v/A;
    q('#c3o').innerHTML='<p>質量 = '+f(mol*M)+' g</p><p>莫耳數 = '+f(mol)+' mol</p><p>粒子數 = '+f(mol*A)+' ×10²³ 個（= '+f(mol*6)+'×10²³）</p>';
  };
  const R=[
   {r:2,sp:[['H₂',2,2],['O₂',1,32],['H₂O',2,18]]},
   {r:1,sp:[['H₂O₂',2,34],['H₂O',2,18],['O₂',1,32]]},
   {r:2,sp:[['CaCO₃',1,100],['HCl',2,36.5],['CaCl₂',1,111],['H₂O',1,18],['CO₂',1,44]]}
  ];
  const fill=()=>{
    const r=R[+q('#c3r').value];
    q('#c3k').innerHTML=r.sp.map((s,i)=>'<option value="'+i+'">'+s[0]+'</option>').join('');
    b();
  };
  const b=()=>{
    const r=R[+q('#c3r').value],k=+q('#c3k').value||0,m=+q('#c3m').value||0;
    const ext=(m/r.sp[k][2])/r.sp[k][1];
    let rs=0,ps=0;
    const rows=r.sp.map((s,i)=>{const mol=ext*s[1],g=mol*s[2];if(i<r.r)rs+=g;else ps+=g;
      return '<tr><td>'+(i<r.r?'反應物':'生成物')+'</td><td>'+s[0]+'</td><td>'+s[1]+'</td><td>'+f(mol)+'</td><td>'+f(g)+'</td></tr>'}).join('');
    q('#c3x').innerHTML='<table><tr><th></th><th>物質</th><th>係數</th><th>莫耳數</th><th>質量 g</th></tr>'+rows+'</table><p class="mt-1">反應物總質量 '+f(rs)+' g ＝ 生成物總質量 '+f(ps)+' g（質量守恆）</p>';
  };
  ['#c3sub','#c3t','#c3v'].forEach(s=>{q(s).oninput=a;q(s).onchange=a});
  q('#c3r').onchange=fill; q('#c3k').onchange=b; q('#c3m').oninput=b;
  a();fill();
},

questions:[
 {id:'chem3-1',src:'模擬會考',q:'某離子 X³⁺ 的質量數為 27，原子序為 13，則此離子含有的質子數、電子數、中子數依序為何？',img:'',
  opts:['13、13、14','13、10、14','13、16、14','10、13、17'],ans:1,
  exp:'質子數＝原子序＝13；X³⁺ 失去 3 個電子，電子數＝13－3＝10；中子數＝質量數－質子數＝27－13＝14。'},
 {id:'chem3-2',src:'模擬會考',q:'下列科學家與其貢獻的配對，何者正確？',img:'',
  opts:['道耳吞—發現電子','湯木生—提出原子核帶正電的模型','拉塞福—發現質子','查兌克—提出原子說'],ans:2,
  exp:'道耳吞提出原子說；湯木生發現電子；拉塞福提出原子核模型並發現質子；查兌克發現中子。'},
 {id:'chem3-3',src:'模擬會考',q:'下列有關週期表同族元素的敘述，何者正確？',img:'',
  opts:['鹼金族元素與水反應會產生氧氣','鹵素在常溫下，溴為液態、碘為固態','鈍氣常以雙原子分子的形式存在','鹼土族元素活性很小，化學性質穩定'],ans:1,
  exp:'鹼金族與水劇烈反應產生氫氣與鹼性物質；鹵素中氟、氯為氣態，溴為液態，碘為固態；鈍氣以單原子存在且活性小。'},
 {id:'chem3-4',src:'模擬會考',q:'下列有關化合物化學式的書寫，何者正確？',img:'',
  opts:['氯化鎂：MgCl','氫氧化鈣：CaOH','碳酸鈉：NaCO₃','硫酸鋁：Al₂(SO₄)₃'],ans:3,
  exp:'依電中性：氯化鎂 Mg²⁺＋2Cl⁻→MgCl₂；氫氧化鈣 Ca(OH)₂；碳酸鈉 Na₂CO₃；硫酸鋁 Al³⁺ 與 SO₄²⁻ 以 2：3 結合→Al₂(SO₄)₃。'},
 {id:'chem3-5',src:'模擬會考',q:'已知水的分子量為 18，亞佛加厥數為 6×10²³。9 公克的水含有多少個水分子？',img:'',
  opts:['3×10²³ 個','6×10²³ 個','9×10²³ 個','1.2×10²⁴ 個'],ans:0,
  exp:'莫耳數＝質量÷分子量＝9÷18＝0.5 mol；分子數＝0.5×6×10²³＝3×10²³ 個。'}
]};


/* ===================== 理化 主題四：反應速率與化學平衡 ===================== */
window.CHEM_PHYS_DATA.chem4 = {
notes: `
<div class="${BC}">
  <h4>一、反應速率</h4>
  <div class="tblwrap"><table>
   <tr><th>意義</th><td>①化學反應的快慢程度　②<span class="cloze">單位時間內反應物的消耗量或生成物的生成量</span></td></tr>
   <tr><th>關係式</th><td>反應速率 R ＝ <span class="cloze">Δ反應物（Δ生成物）÷ 時間 t</span>（常以 t<sup>-1</sup> 表示反應速率）</td></tr>
  </table></div>
  <h4>影響反應速率的因素</h4>
  <div class="tblwrap"><table>
   <tr><th>因素</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">物質本性</span></td><td>物質活性大者反應快，活性小者反應慢</td><td>鈉與氧劇烈反應，但鐵氧化緩慢</td></tr>
   <tr><td><span class="cloze">接觸面積</span></td><td>總表面積越大反應越快（一般<b>顆粒越小面積越大</b>）</td><td>木材削成細條較整塊木頭易燃燒</td></tr>
   <tr><td><span class="cloze">濃度</span></td><td>反應物濃度越大，反應速率越快</td><td>可燃物在純氧中燃燒比在空氣中劇烈</td></tr>
   <tr><td><span class="cloze">溫度</span></td><td>溫度越高，反應速率越快（<b>正向非正比</b>關係）</td><td>食物放入冰箱中較不易腐敗</td></tr>
   <tr><td><span class="cloze">催化劑</span></td><td>①能<b>改變反應速率</b>　②催化劑本身反應後<b>性質和質量均不變</b>　③<b>不能</b>改變總產量、平衡係數與平衡狀態　④生物體內稱<b>酶（酵素）</b>；工業上稱<b>觸媒</b></td><td>二氧化錳催化雙氧水加速分解；哈柏法製氨以鐵粉當催化劑</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、化學平衡</h4>
  <div class="tblwrap"><table>
   <tr><th>可逆反應</th><td>正逆兩向可<b>同時進行</b>的反應（向右為正）；表示法：A ＋ B ⇌ C ＋ D</td></tr>
   <tr><th>平衡條件</th><td><span class="cloze">正反應速率 ＝ 逆反應速率</span></td></tr>
   <tr><th>分析</th><td>①各物質<b>存量比不一定等於平衡係數比</b>　②添加催化劑只是<b>同時加速</b>正逆反應速率　③屬<span class="cloze">動態平衡</span>，<b>並非停止反應</b>　④影響平衡的因素（破壞平衡）：<span class="cloze">溫度、壓力、反應物或生成物濃度</span></td></tr>
  </table></div>
  <svg viewBox="0 0 440 160" class="w-full max-w-lg" role="img" aria-label="反應速率與時間：平衡、破壞平衡、再次平衡">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M30 10V135H420" stroke="currentColor" fill="none"/><text x="26" y="12">反應速率</text><text x="415" y="150">反應時間</text>
    <path d="M30 30Q110 60 170 82H250" stroke="#ef4444" stroke-width="2" fill="none"/><path d="M30 130Q110 100 170 82H220" stroke="#3b82f6" stroke-width="2" fill="none"/>
    <path d="M220 82L224 52Q300 52 340 60H415" stroke="#ef4444" stroke-width="2" fill="none"/><path d="M220 82V100Q300 80 340 62H415" stroke="#3b82f6" stroke-width="2" fill="none"/>
    <path d="M170 135V90" stroke="currentColor" stroke-dasharray="3"/><text x="170" y="148">平衡</text>
    <path d="M222 135V50" stroke="currentColor" stroke-dasharray="3"/><text x="240" y="30" fill="currentColor">破壞平衡</text><text x="380" y="48">再次平衡</text>
    <text x="70" y="50" fill="#ef4444">正反應</text><text x="70" y="124" fill="#3b82f6">逆反應</text></g></svg>
  <h4>平衡移動（平衡變動）</h4>
  <p>①平衡遭破壞時，正逆反應會逐漸達到<b>新的平衡</b>，但各條件與舊平衡不同　②反應朝向<span class="cloze">消滅破壞平衡因子</span>的方向移動，但<b>不得超越</b>此因子的影響——<span class="cloze">勒沙特列原理</span>。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">物理變化</th><th>破壞平衡</th><th>平衡變動</th></tr>
   <tr><td colspan="2">水 ⇌ 水蒸氣（密閉容器）</td><td>變成非密閉容器</td><td>反應向右</td></tr>
   <tr><td colspan="2">食鹽結晶 ⇌ 鈉離子＋氯離子（飽和、有沉澱）</td><td>加入溶劑（水）</td><td>反應向右</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="2">化學變化</th><th>破壞平衡</th><th>平衡變動</th></tr>
   <tr><td rowspan="2">濃度影響①<br>2K<sub>2</sub>CrO<sub>4</sub>(aq)（黃）＋ H<sub>2</sub>SO<sub>4</sub>(aq) ⇌ K<sub>2</sub>Cr<sub>2</sub>O<sub>7</sub>(aq)（橘）＋ H<sub>2</sub>O(l) ＋ K<sub>2</sub>SO<sub>4</sub>(aq)</td><td></td><td>加入硫酸</td><td>反應向右（<span class="cloze">變橘</span>）</td></tr>
   <tr><td></td><td>加入氫氧化鈉</td><td>反應向左（<span class="cloze">變黃</span>）</td></tr>
   <tr><td rowspan="2">濃度影響②<br>Br<sub>2</sub>(l)（紅棕）＋ H<sub>2</sub>O(l) ⇌ H<sup>+</sup>(aq) ＋ Br<sup>-</sup>(aq)（無色）＋ HBrO(aq)（無色）</td><td></td><td>加入酸性物</td><td>反應向左（<span class="cloze">變深</span>）</td></tr>
   <tr><td></td><td>加入鹼性物</td><td>反應向右（<span class="cloze">變淡</span>）</td></tr>
   <tr><td rowspan="2">溫度影響<br>N<sub>2</sub>O<sub>4</sub>(g)（無色）＋ 熱 ⇌ 2NO<sub>2</sub>(g)（紅棕）</td><td></td><td>增溫</td><td>反應向右（<span class="cloze">變深</span>）</td></tr>
   <tr><td></td><td>降溫</td><td>反應向左（<span class="cloze">變淡</span>）</td></tr>
   <tr><td rowspan="2">壓力影響（密閉容器）<br>CaCO<sub>3</sub>(s) ＋ 2HCl(aq) ⇌ CaCl<sub>2</sub>(aq) ＋ H<sub>2</sub>O(l) ＋ CO<sub>2</sub>(g)</td><td></td><td>加壓</td><td>反應向左（CO<sub>2</sub> <span class="cloze">減少</span>）</td></tr>
   <tr><td></td><td>減壓</td><td>反應向右（CO<sub>2</sub> <span class="cloze">增加</span>）</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 反應速率＝<b>Δ量 ÷ 時間</b>（單位時間內反應物消耗或生成物生成的量）。</li>
 <li class="${TP}">⚠️ 溫度越高反應越快，但<b>不是正比</b>；顆粒越小接觸面積越大反應越快；反應物濃度越大反應越快。</li>
 <li class="${TP}">⚠️ <b>催化劑</b>：改變速率，但本身質量與性質<b>不變</b>、<b>不改變總產量</b>、平衡係數與平衡狀態；在生物體內稱酶（酵素），工業稱觸媒。</li>
 <li class="${TP}">⚠️ 化學平衡是<b>動態平衡</b>，<b>反應沒有停止</b>；條件是<b>正反應速率＝逆反應速率</b>（不是各物質濃度或莫耳數相等，存量比也不一定等於係數比）。</li>
 <li class="${TP}">⚠️ 催化劑只是<b>同時加速</b>正、逆反應，<b>不會</b>讓平衡移動；會破壞平衡的是<b>溫度、壓力、濃度</b>。</li>
 <li class="${TP}">⚠️ 勒沙特列原理：平衡向<b>消滅干擾因子</b>的方向移動，但<b>不能完全抵消</b>干擾；移動後是新的平衡，條件與舊平衡不同。</li>
 <li class="${TP}">⚠️ 鉻酸鉀：K₂CrO₄ <b>黃</b> ⇌ K₂Cr₂O₇ <b>橘</b>；加<b>硫酸→向右變橘</b>、加<b>氫氧化鈉→向左變黃</b>。</li>
 <li class="${TP}">⚠️ 溴水（紅棕）：加<b>酸</b>→H⁺增加→向<b>左</b>（變深）；加<b>鹼</b>→消耗 H⁺→向<b>右</b>（變淡）。</li>
 <li class="${TP}">⚠️ N₂O₄（無色）＋熱 ⇌ 2NO₂（紅棕）：正向<b>吸熱</b>，<b>升溫→向右→顏色變深</b>；降溫→向左→變淡。</li>
 <li class="${TP}">⚠️ CaCO₃＋HCl 密閉容器：<b>加壓→向左</b>（CO₂ 減少）；<b>減壓→向右</b>（CO₂ 增加）。壓力主要影響有氣體參與的平衡。</li>
 <li class="${TP}">⚠️ 水⇌水蒸氣：<b>密閉</b>才能平衡，改成非密閉→向右；飽和食鹽水有沉澱時<b>加水→向右</b>（再溶解）。</li></ul>`,

lab: `<div class="${BC}"><h4 class="font-bold mb-1">🌗 勒沙特列平衡移動模擬器</h4>
 <p class="text-sm opacity-70 mb-2">選擇平衡系統，再按下「外界干擾」，觀察平衡如何向消滅干擾的方向移動。</p>
 <label class="text-sm block max-w-md mb-2">平衡系統<select id="c4s" class="${IN}"></select></label>
 <div id="c4b" class="flex flex-wrap gap-2 mb-3"></div>
 <div id="c4o"></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const S=[
   {n:'鉻酸鉀溶液（黃⇌橘）',eq:'2K₂CrO₄（黃）＋ H₂SO₄ ⇌ K₂Cr₂O₇（橘）＋ H₂O ＋ K₂SO₄',lc:'#facc15',rc:'#f97316',ln:'黃色',rn:'橘色',
    d:[['加入硫酸',1,'向右（變橘）','增加反應物 H₂SO₄ 濃度，反應向右消耗它。'],['加入氫氧化鈉',-1,'向左（變黃）','NaOH 中和 H₂SO₄，反應物濃度減少，反應向左補充。']]},
   {n:'溴水（紅棕⇌無色）',eq:'Br₂（紅棕）＋ H₂O ⇌ H⁺ ＋ Br⁻（無色）＋ HBrO（無色）',lc:'#b45309',rc:'#e5e7eb',ln:'紅棕色',rn:'無色',
    d:[['加入酸性物',-1,'向左（變深）','H⁺ 濃度增加，反應向左消耗 H⁺，Br₂ 增多。'],['加入鹼性物',1,'向右（變淡）','鹼消耗 H⁺，反應向右補充 H⁺，Br₂ 減少。']]},
   {n:'N₂O₄ ⇌ NO₂（溫度）',eq:'N₂O₄（無色）＋ 熱 ⇌ 2NO₂（紅棕）',lc:'#e5e7eb',rc:'#b45309',ln:'無色',rn:'紅棕色',
    d:[['增溫',1,'向右（變深）','增溫＝增加熱，反應向吸熱（正向）方向消耗熱。'],['降溫',-1,'向左（變淡）','降溫＝減少熱，反應向放熱（逆向）方向補充熱。']]},
   {n:'CaCO₃＋HCl（密閉，壓力）',eq:'CaCO₃(s) ＋ 2HCl(aq) ⇌ CaCl₂(aq) ＋ H₂O(l) ＋ CO₂(g)',lc:null,rc:null,
    d:[['加壓',-1,'向左（CO₂ 減少）','加壓使平衡朝減少氣體的方向（向左）移動。'],['減壓',1,'向右（CO₂ 增加）','減壓使平衡朝增加氣體的方向（向右）移動。']]},
   {n:'水 ⇌ 水蒸氣',eq:'水 ⇌ 水蒸氣（原為密閉容器、已達平衡）',lc:null,rc:null,
    d:[['改成非密閉容器',1,'向右（持續蒸發）','水蒸氣逸出，生成物減少，反應向右補充。']]},
   {n:'食鹽飽和溶液（有沉澱）',eq:'食鹽結晶 ⇌ Na⁺ ＋ Cl⁻',lc:null,rc:null,
    d:[['加入溶劑（水）',1,'向右（沉澱溶解）','溶劑增加使離子濃度下降，反應向右使更多食鹽溶解。']]}
  ];
  let cur=0,pick=-1;
  const hex=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));
  const mix=(a,b,t)=>{const x=hex(a),y=hex(b);return 'rgb('+x.map((v,i)=>Math.round(v+(y[i]-v)*t)).join(',')+')'};
  const draw=()=>{
    const s=S[cur];
    q('#c4b').innerHTML=s.d.map((d,i)=>'<button data-i="'+i+'" class="px-3 py-1 rounded border text-sm '+(i===pick?'bg-emerald-600 text-white':'border-slate-400')+'">'+d[0]+'</button>').join('')+'<button data-i="-1" class="px-3 py-1 rounded border border-slate-400 text-sm">↺ 回到平衡</button>';
    const dir=pick<0?0:s.d[pick][1],R=50+dir*15;
    const col=s.lc?mix(s.lc,s.rc,R/100):null;
    q('#c4o').innerHTML='<p class="font-bold mb-2">'+s.eq+'</p>'
      +'<div class="flex h-6 rounded overflow-hidden text-xs text-white"><div class="bg-sky-600 flex items-center justify-center" style="width:'+(100-R)+'%">反應物側 '+(100-R)+'%</div><div class="bg-rose-600 flex items-center justify-center" style="width:'+R+'%">生成物側 '+R+'%</div></div>'
      +(col?'<div class="flex items-center gap-2 mt-3"><span class="inline-block w-10 h-10 rounded-full border border-slate-400" style="background:'+col+'"></span><span class="text-sm">顏色：'+(dir===0?'平衡時（'+s.ln+'與'+s.rn+'共存）':dir>0?'偏向'+s.rn:'偏向'+s.ln)+'</span></div>':'')
      +'<p class="mt-3 text-sm">'+(pick<0?'目前處於平衡：<b>正反應速率＝逆反應速率</b>（動態平衡）。':'<b>干擾：'+s.d[pick][0]+' → 平衡'+s.d[pick][2]+'</b><br>'+s.d[pick][3]+'<br><span class="opacity-70">（反應朝消滅干擾的方向移動，但不會完全抵消；之後達到新的平衡。）</span>')+'</p>';
  };
  q('#c4s').innerHTML=S.map((s,i)=>'<option value="'+i+'">'+s.n+'</option>').join('');
  q('#c4s').onchange=e=>{cur=+e.target.value;pick=-1;draw()};
  q('#c4b').onclick=e=>{const b=e.target.closest('[data-i]');if(b){pick=+b.dataset.i;draw()}};
  draw();
},

questions:[
 {id:'chem4-1',src:'模擬會考',q:'下列哪一種做法「無法」使化學反應速率變快？',img:'',
  opts:['提高反應溫度','將塊狀固體反應物磨成粉末','加入適當的催化劑','降低反應物的濃度'],ans:3,
  exp:'提高溫度、增加接觸面積（顆粒變小）、加入催化劑都能加快反應；降低反應物濃度會使反應速率變慢。'},
 {id:'chem4-2',src:'模擬會考',q:'在雙氧水中加入少量二氧化錳（催化劑）使反應加快，下列敘述何者正確？',img:'',
  opts:['二氧化錳反應後質量減少','反應速率改變，且產生氧氣的總量增加','二氧化錳反應前後質量與性質均不變，且不改變氧氣的總產量','二氧化錳會使反應的平衡係數改變'],ans:2,
  exp:'催化劑只改變反應速率，本身質量與性質不變，也不改變總產量、平衡係數與平衡狀態。'},
 {id:'chem4-3',src:'模擬會考',q:'某可逆反應在密閉容器中達到化學平衡時，下列敘述何者正確？',img:'',
  opts:['正、逆反應都已停止','正反應速率等於逆反應速率','反應物與生成物的莫耳數一定相等','各物質的存量比一定等於平衡係數比'],ans:1,
  exp:'化學平衡是動態平衡，反應並未停止，而是正反應速率＝逆反應速率；各物質的量不一定相等，存量比也不一定等於係數比。'},
 {id:'chem4-4',src:'模擬會考',q:'已知 2K₂CrO₄（黃）＋ H₂SO₄ ⇌ K₂Cr₂O₇（橘）＋ H₂O ＋ K₂SO₄ 達平衡。若在橘色平衡溶液中加入氫氧化鈉水溶液，最可能的現象為何？',img:'',
  opts:['平衡向右移動，溶液顏色變深橘','平衡向左移動，溶液顏色變黃','平衡不移動，顏色不變','平衡向右移動，溶液變無色'],ans:1,
  exp:'氫氧化鈉會中和硫酸，使反應物濃度減少，平衡向左移動以補充，K₂CrO₄（黃）增多，溶液偏黃。'},
 {id:'chem4-5',src:'模擬會考',q:'密閉玻璃球內有 N₂O₄（無色）＋ 熱 ⇌ 2NO₂（紅棕）的平衡混合氣體。將玻璃球放入熱水中，會觀察到什麼？',img:'',
  opts:['顏色變淡，平衡向左移動','顏色變深，平衡向右移動','顏色不變，因催化劑未加入','顏色變深，平衡向左移動'],ans:1,
  exp:'正反應吸熱，升溫使平衡向吸熱（向右）方向移動，NO₂（紅棕色）增加，顏色變深。'}
]};


/* ===================== 理化 主題五：酸鹼鹽 ===================== */
window.CHEM_PHYS_DATA.chem5 = {
notes: `
<div class="${BC}">
  <h4>一、電解質</h4>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td><span class="cloze">溶於水中可導電的化合物</span>。化合物：不溶於水→非電解質；溶於水（水溶液）→不能導電＝非電解質，<b>能導電＝電解質</b>（酸 HA→H⁺＋A⁻；鹼 BOH→B⁺＋OH⁻；鹽 BA→B⁺＋A⁻）</td></tr>
   <tr><th>性質</th><td>①在水中分解成<b>正負離子</b>（離子：原子核外電子轉移而形成帶電的原子或原子團，如 Na⁺、NH₄⁺、SO₄²⁻；離子與原子的化學性質不同，如 Na 與 Na⁺）<br>②通電時，<b>正離子往負極、負離子往正極</b>，兩極必發生<b>化學變化</b><br>③溶液呈<b>電中性</b>：正離子所帶總電量＝負離子所帶總電量<br>④正、負離子各自攜帶的電量與數量<b>不一定相等</b><br>⑤<span class="cloze">強電解質</span>幾乎完全解離、導電性強；<span class="cloze">弱電解質</span>部分解離、導電性弱</td></tr>
  </table></div>
  <h4>二、酸、鹼、鹽：酸</h4>
  <p><b>特性</b>：①水中解離出 <span class="cloze">H<sup>+</sup></span>　②酸味、腐蝕性　③與碳酸鹽反應產生 CO<sub>2</sub>(g)　④與活性大金屬（氧化電位在氫之前）反應產生 H<sub>2</sub>(g)</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">種類</th><th>特性說明</th><th>應用</th></tr>
   <tr><td rowspan="3">強酸</td><td>硫酸<br>H<sub>2</sub>SO<sub>4</sub></td><td>①無色油狀、沸點高、<b>化學工業之母</b>　②<span class="cloze">強脫水性</span>，醣類易成黑色的碳　③稀釋<b>大量放熱</b>（使<b>濃硫酸緩緩加入水中</b>）　④濃硫酸與活性小的銅反應產生 SO<sub>2</sub>(g)</td><td>電池液、製備其他酸類</td></tr>
   <tr><td>鹽酸<br>HCl</td><td>①學名「氫氯酸」　②氯化氫溶於水的水溶液（<b>屬混合物</b>）　③濃鹽酸易揮發，與水氣結合形成<b>酸霧</b>　④檢驗 NH<sub>3</sub>：NH<sub>3</sub>＋HCl→NH<sub>4</sub>Cl(s)（<b>白色</b>）</td><td>清潔劑、清洗金屬表面</td></tr>
   <tr><td>硝酸<br>HNO<sub>3</sub></td><td>①遇光、受熱產生<b>紅棕色有毒 NO<sub>2</sub>(g)</b>，需用<b>棕色瓶</b>裝　②與銅反應產生 NO<sub>2</sub>（濃硝酸）或 NO（稀硝酸）　③與鹽酸配成<b>王水</b>（體積比 硝酸：鹽酸＝1：3；講義寫 3：1，已更正）</td><td>肥料、炸藥</td></tr>
   <tr><td>弱酸</td><td>醋酸<br>CH<sub>3</sub>COOH</td><td>①學名「<b>乙酸</b>」，純醋酸俗稱「<b>冰醋酸</b>」　②<span class="cloze">純醋酸不含水、不游離，呈中性</span>　③食用醋含 3%～5% 醋酸</td><td>調味、染料</td></tr>
  </table></div>
  <h4>鹼</h4>
  <p><b>特性</b>：①水中解離出 <span class="cloze">OH<sup>-</sup></span>　②可溶解油脂　③有澀味、腐蝕性、滑膩感</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">種類</th><th>特性說明</th><th>應用</th></tr>
   <tr><td rowspan="3">強鹼</td><td>氫氧化鈉 NaOH</td><td>①俗稱「<b>燒鹼</b>」或「<b>苛性鈉</b>」　②白色固體，溶於水<b>放熱</b>，強腐蝕性　③易吸收 CO<sub>2</sub>、H<sub>2</sub>O 而<span class="cloze">潮解變質</span></td><td>製造肥皂、清潔劑</td></tr>
   <tr><td>氧化鈣 CaO</td><td>①俗稱「<b>生石灰</b>」　②溶於水可形成 Ca(OH)<sub>2</sub>(aq)</td><td>乾燥劑</td></tr>
   <tr><td>氫氧化鈣 Ca(OH)<sub>2</sub></td><td>①俗稱「<b>熟石灰</b>」或「石灰水」　②<b>溫度愈高溶解度愈小</b></td><td>檢驗 CO<sub>2</sub></td></tr>
   <tr><td>弱鹼</td><td>氫氧化銨 NH<sub>4</sub>OH</td><td>①<b>氨氣（NH<sub>3</sub>）溶於水</b>所形成氨水　②有刺激性臭味，可消毒殺菌</td><td>清潔劑</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>鹽</h4>
  <p><b>製備</b>：①酸鹼中和反應的產物　②活性大金屬與酸作用所得　③部分鹽與酸作用可產生另一種鹽類</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">種類</th><th>特性說明</th><th>應用</th></tr>
   <tr><td>中性</td><td>氯化鈉 NaCl</td><td>①俗稱「<b>食鹽</b>」　②易溶於水，為<b>強電解質</b></td><td>調味</td></tr>
   <tr><td>酸性</td><td>硫酸銨 (NH<sub>4</sub>)<sub>2</sub>SO<sub>4</sub></td><td>①簡稱「硫銨」　②白色固體，無臭，易溶於水</td><td>氮肥</td></tr>
   <tr><td>弱鹼</td><td>碳酸鉀 K<sub>2</sub>CO<sub>3</sub></td><td>①俗稱「<b>草鹼</b>」（草木灰成分）　②白色顆粒，能吸濕，可溶於水</td><td>中和土壤酸性</td></tr>
   <tr><td>弱鹼</td><td>碳酸鈉 Na<sub>2</sub>CO<sub>3</sub></td><td>①俗稱「<b>蘇打</b>」或「洗滌鹼」　②與酸作用生成 CO<sub>2</sub>(g)</td><td>清潔劑、玻璃</td></tr>
   <tr><td>弱鹼</td><td>碳酸氫鈉 NaHCO<sub>3</sub></td><td>①俗稱「<b>小蘇打</b>」或「焙用鹼」　②與酸作用生成 CO<sub>2</sub>(g)　③<b>加熱分解</b>生成 CO<sub>2</sub>(g)</td><td>滅火器、發粉、胃藥</td></tr>
   <tr><td>難溶</td><td>硫酸鈣 CaSO<sub>4</sub></td><td>①難溶於水，「<b>石膏</b>」主要成分　②(CaSO<sub>4</sub>)<sub>2</sub>·H<sub>2</sub>O 稱「燒（熟）石膏」</td><td>石膏像、粉筆</td></tr>
   <tr><td>難溶</td><td>碳酸鈣 CaCO<sub>3</sub></td><td>①難溶於水，俗稱「灰石」或「<b>石灰石</b>」　②與酸作用生成 CO<sub>2</sub>(g)　③<b>加熱</b>分解生成 CO<sub>2</sub>(g) 和 CaO</td><td>水泥原料、飾品</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、酸鹼濃度：莫耳濃度與 pH 值</h4>
  <p>體積莫耳濃度 M ＝ <span class="cloze">溶質莫耳數 n ÷ 溶液體積 V（公升）</span>（每公升溶液所含溶質莫耳數）。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="4">pH 值分析</th></tr>
   <tr><td colspan="4">①表示水溶液中 H<sup>+</sup> 的濃度：當 [H<sup>+</sup>] ＝ 10<sup>-n</sup>，則 <span class="cloze">pH ＝ n</span>；pH 每增加 1，[H<sup>+</sup>] 減小 <b>10 倍</b>；pH 每減小 1，[H<sup>+</sup>] 增加 10 倍<br>②25℃ 下，任何水溶液中，<span class="cloze">[H<sup>+</sup>] × [OH<sup>-</sup>] ＝ 10<sup>-14</sup> M²</span></td></tr>
   <tr><th>酸鹼性</th><th>[M]</th><th>pH</th><th>備註</th></tr>
   <tr><td>酸性</td><td>[H<sup>+</sup>] ＞ 10<sup>-7</sup> ＞ [OH<sup>-</sup>]</td><td>＜ 7</td><td rowspan="3">任何水溶液中都有 H<sup>+</sup> 和 OH<sup>-</sup></td></tr>
   <tr><td>中性</td><td>[H<sup>+</sup>] ＝ 10<sup>-7</sup> ＝ [OH<sup>-</sup>]</td><td>＝ 7</td></tr>
   <tr><td>鹼性</td><td>[H<sup>+</sup>] ＜ 10<sup>-7</sup> ＜ [OH<sup>-</sup>]</td><td>＞ 7</td></tr>
  </table></div>
  <svg viewBox="0 0 520 90" class="w-full" role="img" aria-label="pH 值與酸鹼性、廣用試紙顏色">
   <defs><linearGradient id="phg" x1="0" x2="1"><stop offset="0" stop-color="#ef4444"/><stop offset=".2" stop-color="#f97316"/><stop offset=".38" stop-color="#eab308"/><stop offset=".5" stop-color="#22c55e"/><stop offset=".65" stop-color="#3b82f6"/><stop offset=".8" stop-color="#6366f1"/><stop offset="1" stop-color="#a855f7"/></linearGradient></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle"><rect x="10" y="14" width="500" height="24" rx="4" fill="url(#phg)"/>
    <g id="phticks"><text x="10" y="54">0</text><text x="46" y="54">1</text><text x="82" y="54">2</text><text x="117" y="54">3</text><text x="153" y="54">4</text><text x="189" y="54">5</text><text x="224" y="54">6</text><text x="260" y="54">7</text><text x="296" y="54">8</text><text x="331" y="54">9</text><text x="367" y="54">10</text><text x="403" y="54">11</text><text x="438" y="54">12</text><text x="474" y="54">13</text><text x="510" y="54">14</text></g>
    <text x="100" y="74">← 酸性越強（[H⁺] 越大）</text><text x="260" y="86" font-weight="bold">中性 pH＝7</text><text x="420" y="74">鹼性越強（[OH⁻] 越大）→</text></g></svg>
  <svg viewBox="0 0 400 110" class="w-full max-w-sm" role="img" aria-label="酸鹼稀釋時 pH 趨近 7">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <g><path d="M25 8V90H175" stroke="currentColor" fill="none"/><text x="20" y="8">pH</text><path d="M25 45H175" stroke="currentColor" stroke-dasharray="3"/><text x="14" y="48">7</text>
     <path d="M30 80Q70 52 170 47" stroke="#ef4444" stroke-width="2" fill="none"/><text x="100" y="104">酸稀釋：pH 漸大，趨近 7</text><text x="165" y="104" font-size="9">加水體積</text></g>
    <g transform="translate(205,0)"><path d="M25 8V90H175" stroke="currentColor" fill="none"/><text x="20" y="8">pH</text><path d="M25 45H175" stroke="currentColor" stroke-dasharray="3"/><text x="14" y="48">7</text>
     <path d="M30 12Q70 38 170 43" stroke="#3b82f6" stroke-width="2" fill="none"/><text x="100" y="104">鹼稀釋：pH 漸小，趨近 7</text></g></g></svg>
  <h4>酸鹼指示劑</h4>
  <div class="tblwrap"><table>
   <tr><th>指示劑</th><th>酸性</th><th>中性</th><th>鹼性</th></tr>
   <tr><td><span class="cloze">廣用試紙</span></td><td>紅、橙、黃（偏紅愈酸）</td><td>綠</td><td>藍、靛、紫（偏紫愈鹼）</td></tr>
   <tr><td><span class="cloze">石蕊試紙</span></td><td>藍色試紙變<b>紅色</b></td><td>不變色</td><td>紅色試紙變<b>藍色</b></td></tr>
   <tr><td><span class="cloze">酚酞</span></td><td>無色</td><td>無色</td><td><b>紅色</b></td></tr>
   <tr><td><span class="cloze">酚紅</span></td><td>黃色</td><td>橙色</td><td>紅色</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、酸鹼中和</h4>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td>酸性溶液和鹼性溶液混合發生的化學變化</td><th>通式</th><td><span class="cloze">酸 ＋ 鹼 → 鹽 ＋ 水</span></td></tr>
   <tr><th>分析說明</th><td colspan="3">①必為<span class="cloze">放熱反應</span>；離子反應式：<span class="cloze">H<sup>+</sup> ＋ OH<sup>-</sup> → H<sub>2</sub>O</span><br>②實際參與反應的離子為酸提供的 H<sup>+</sup> 和鹼提供的 OH<sup>-</sup>，反應產生水<br>③<b>完全中和（恰好中和）</b>：酸中 H<sup>+</sup> 的莫耳數 ＝ 鹼中 OH<sup>-</sup> 的莫耳數<br>　算式：<span class="cloze">[酸] × V<sub>酸</sub> × 酸中 H<sup>+</sup> 個數 ＝ [鹼] × V<sub>鹼</sub> × 鹼中 OH<sup>-</sup> 個數</span><br>　◇完全中和後的水溶液<b>不一定呈中性</b>（由生成的鹽類決定）　◇滴定操作時，<b>指示劑滴入待測溶液錐形瓶內</b></td></tr>
   <tr><th>應用</th><td colspan="3">①塗氨水或肥皂水中和蚊蟲叮咬的分泌物（<b>蟻酸</b>）　②燃燒稻草的草木灰含<b>碳酸鉀</b>（鹼性鹽），可中和土壤酸化　③胃藥的制酸劑為鹼性成分，中和<b>胃酸</b></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>電解質</b>＝溶於水能導電的化合物（酸、鹼、鹽）；酒精、糖等水溶液不導電＝非電解質。醇的 <b>OH（羥基）不是 OH⁻</b>，酒精溶液呈中性。</li>
 <li class="${TP}">⚠️ <b>純醋酸（冰醋酸）不含水、不游離、呈中性、不導電</b>；加水後才解離出 H⁺（弱酸、弱電解質）。食用醋含 3～5% 醋酸。</li>
 <li class="${TP}">⚠️ 電解質水溶液<b>呈電中性</b>：正負離子「總電量」相等，但<b>數量與各自電量不一定相等</b>；通電時兩極必發生化學變化。強電解質幾乎完全解離、導電強。</li>
 <li class="${TP}">⚠️ 稀釋濃硫酸：<b>把濃硫酸緩緩加入水中</b>（大量放熱），絕不能把水倒入濃硫酸；濃硫酸有<b>強脫水性</b>（醣類變黑碳）、與銅反應產生 SO₂。</li>
 <li class="${TP}">⚠️ <b>鹽酸是混合物</b>（氯化氫的水溶液），濃鹽酸易揮發成酸霧，遇 NH₃ 產生白色 NH₄Cl 煙。</li>
 <li class="${TP}">⚠️ 硝酸遇光受熱分解出紅棕色 NO₂，須裝<b>棕色瓶</b>；王水＝硝酸：鹽酸＝<b>1：3</b>（講義寫 3：1，已更正）。與銅反應：濃硝酸→NO₂、稀硝酸→NO。</li>
 <li class="${TP}">⚠️ 酸的特性：與<b>碳酸鹽</b>反應放 CO₂；與<b>氧化電位在氫之前的活性金屬</b>反應放 H₂（銅、銀等不會放 H₂）。</li>
 <li class="${TP}">⚠️ NaOH 易<b>潮解</b>並吸收 CO₂ 而變質、溶於水放熱；CaO（生石灰）遇水成 Ca(OH)₂；<b>Ca(OH)₂ 溫度愈高溶解度愈小</b>，用來檢驗 CO₂。氨水＝NH₃ 溶於水（氫氧化銨，弱鹼）。</li>
 <li class="${TP}">⚠️ 鹽的水溶液<b>不一定中性</b>：食鹽中性、硫酸銨酸性、碳酸鉀／碳酸鈉／碳酸氫鈉弱鹼性；碳酸鹽＋酸→CO₂；NaHCO₃ 與 CaCO₃ 加熱會分解放 CO₂。</li>
 <li class="${TP}">⚠️ <b>pH 差 1，[H⁺] 差 10 倍</b>（pH 差 n，差 10ⁿ 倍）；25℃ 時 [H⁺]×[OH⁻]＝10⁻¹⁴；pH＜7 酸、＝7 中、＞7 鹼。</li>
 <li class="${TP}">⚠️ <b>稀釋</b>：酸越稀 pH 越大但<b>只趨近 7、不會超過 7</b>；鹼越稀 pH 越小、趨近 7、不會低於 7。</li>
 <li class="${TP}">⚠️ 酚酞：<b>酸性與中性都無色</b>，只有鹼性才變紅；石蕊試紙：酸→藍變紅、鹼→紅變藍；廣用試紙：偏紅愈酸、偏紫愈鹼；酚紅：黃（酸）、橙（中）、紅（鹼）。</li>
 <li class="${TP}">⚠️ 中和必<b>放熱</b>，離子式 H⁺＋OH⁻→H₂O；恰好中和時 <b>H⁺ 莫耳數＝OH⁻ 莫耳數</b>，記得乘上 H⁺ 或 OH⁻ 的<b>個數</b>（如 H₂SO₄ 為 2）；<b>完全中和後不一定呈中性</b>；滴定時指示劑加在<b>待測溶液的錐形瓶</b>內。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🧪 pH 值、離子濃度與指示劑顏色</h4>
  <label class="text-sm block">pH 值：<b id="c5pv">3</b><input id="c5ph" type="range" min="0" max="14" step="0.5" value="3" class="w-full"></label>
  <div id="c5o" class="mt-2 text-sm space-y-1"></div>
  <label class="text-sm block mt-3">加水稀釋倍數<select id="c5d" class="${IN}"><option value="1">不稀釋</option><option value="10">10 倍</option><option value="100">100 倍</option><option value="1000">1000 倍</option><option value="100000">10⁵ 倍</option><option value="10000000">10⁷ 倍</option><option value="1000000000">10⁹ 倍</option></select></label>
  <p id="c5dl" class="mt-2 text-sm font-bold text-violet-600 dark:text-violet-400"></p></div>
 <div class="${BC}"><h4 class="font-bold mb-1">⚖️ 酸鹼中和計算機（強酸、強鹼）</h4>
  <p class="text-sm opacity-70 mb-2">完全中和：[酸]×V酸×H⁺個數 ＝ [鹼]×V鹼×OH⁻個數</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>酸濃度 M<input id="c5am" type="number" min="0" step="any" value="0.2" class="${IN}"></label>
   <label>酸體積 mL<input id="c5av" type="number" min="0" step="any" value="10" class="${IN}"></label>
   <label>H⁺ 個數<select id="c5ah" class="${IN}"><option>1</option><option selected>2</option><option>3</option></select></label>
   <label>鹼濃度 M<input id="c5bm" type="number" min="0" step="any" value="0.1" class="${IN}"></label>
   <label>鹼體積 mL<input id="c5bv" type="number" min="0" step="any" value="30" class="${IN}"></label>
   <label>OH⁻ 個數<select id="c5bh" class="${IN}"><option selected>1</option><option>2</option><option>3</option></select></label></div>
  <div id="c5n" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100;
  const paper=p=>p<2.5?['紅','#ef4444']:p<4.5?['橙','#f97316']:p<6.5?['黃','#eab308']:p<=7.5?['綠','#22c55e']:p<9.5?['藍','#3b82f6']:p<11.5?['靛','#6366f1']:['紫','#a855f7'];
  const sw=(t,c)=>'<span class="inline-block w-4 h-4 align-middle rounded border border-slate-400" style="background:'+c+'"></span> '+t;
  const a=()=>{
    const p=+q('#c5ph').value;q('#c5pv').textContent=p;
    const cls=p<7?'酸性':p>7?'鹼性':'中性',pp=paper(p);
    q('#c5o').innerHTML='<p>[H⁺] = 10<sup>-'+p+'</sup> M；[OH⁻] = 10<sup>-'+r(14-p)+'</sup> M；<b>'+cls+'</b></p>'
      +'<p>廣用試紙：'+sw(pp[0],pp[1])+'</p>'
      +'<p>石蕊試紙：'+(p<7?'藍色試紙變紅':p>7?'紅色試紙變藍':'不變色')+'</p>'
      +'<p>酚酞：'+(p>7?sw('紅色','#ef4444'):sw('無色','#f1f5f9'))+'　酚紅：'+(p<7?sw('黃色','#eab308'):p>7?sw('紅色','#ef4444'):sw('橙色','#f97316'))+'</p>';
    const d=+q('#c5d').value,o=q('#c5dl');
    if(p===7){o.textContent='中性水溶液稀釋後仍為 pH 7';return}
    const C=p<7?Math.pow(10,-p):Math.pow(10,p-14),C2=C/d,x=(C2+Math.sqrt(C2*C2+4e-14))/2;
    const np=p<7?-Math.log10(x):14+Math.log10(x);
    o.textContent='稀釋 '+d+' 倍後 pH ≈ '+r(np)+(p<7?'（酸越稀 pH 越大，只趨近 7，不會超過 7）':'（鹼越稀 pH 越小，只趨近 7，不會低於 7）');
  };
  const b=()=>{
    const am=+q('#c5am').value||0,av=+q('#c5av').value||0,ah=+q('#c5ah').value,bm=+q('#c5bm').value||0,bv=+q('#c5bv').value||0,bh=+q('#c5bh').value;
    const nh=am*av*ah,no=bm*bv*bh,diff=nh-no,V=av+bv;
    let res;
    if(Math.abs(diff)<1e-9)res='<b class="text-emerald-600 dark:text-emerald-400">恰好完全中和</b>（強酸＋強鹼 → 溶液呈中性）';
    else if(diff>0)res='<b class="text-rose-600">酸過量</b> '+r(diff)+' mmol H⁺；混合後 [H⁺] ≈ '+(diff/V).toPrecision(3)+' M，pH ≈ '+r(-Math.log10(diff/V));
    else res='<b class="text-sky-600">鹼過量</b> '+r(-diff)+' mmol OH⁻；混合後 [OH⁻] ≈ '+(-diff/V).toPrecision(3)+' M，pH ≈ '+r(14+Math.log10(-diff/V));
    q('#c5n').innerHTML='<p>H⁺ = '+am+'×'+av+'×'+ah+' = '+r(nh)+' mmol；OH⁻ = '+bm+'×'+bv+'×'+bh+' = '+r(no)+' mmol</p><p>'+res+'</p>'
      +(bm*bh>0?'<p>恰好中和需鹼體積 = '+r(nh/(bm*bh))+' mL</p>':'');
  };
  ['#c5ph','#c5d'].forEach(s=>{q(s).oninput=a;q(s).onchange=a});
  ['#c5am','#c5av','#c5ah','#c5bm','#c5bv','#c5bh'].forEach(s=>{q(s).oninput=b;q(s).onchange=b});
  a();b();
},

questions:[
 {id:'chem5-1',src:'模擬會考',q:'下列各物質溶於水後，何者所得的水溶液「不能」導電？',img:'',
  opts:['氯化鈉','氫氧化鈉','酒精（乙醇）','氯化氫'],ans:2,
  exp:'氯化鈉（鹽）、氫氧化鈉（鹼）、氯化氫（酸）溶於水會解離出離子，能導電；酒精溶於水不解離，為非電解質。'},
 {id:'chem5-2',src:'模擬會考',q:'稀釋濃硫酸時，下列哪一種操作方式最正確？',img:'',
  opts:['將水迅速倒入濃硫酸中','將濃硫酸緩緩加入水中，並用玻璃棒攪拌','兩者同時倒入燒杯','先加熱濃硫酸再加水'],ans:1,
  exp:'濃硫酸稀釋時會放出大量熱，須將濃硫酸緩緩加入水中並攪拌，避免局部過熱使液體噴濺。'},
 {id:'chem5-3',src:'模擬會考',q:'甲溶液的 pH＝3，乙溶液的 pH＝5（25℃），則甲溶液的 [H⁺] 是乙溶液的幾倍？',img:'',
  opts:['2 倍','10 倍','100 倍','1000 倍'],ans:2,
  exp:'pH 每差 1，[H⁺] 差 10 倍；pH 差 2，[H⁺] 差 10²＝100 倍。甲 [H⁺]＝10⁻³ M，乙 [H⁺]＝10⁻⁵ M，甲是乙的 100 倍。'},
 {id:'chem5-4',src:'模擬會考',q:'以 0.1 M 氫氧化鈉水溶液中和 0.2 M 硫酸 10 mL，恰好完全中和時，需要氫氧化鈉水溶液多少 mL？',img:'',
  opts:['10 mL','20 mL','40 mL','80 mL'],ans:2,
  exp:'H⁺ 莫耳數（mmol）＝0.2×10×2＝4；OH⁻ 莫耳數＝0.1×V×1。恰好中和：0.1×V＝4，V＝40 mL。注意硫酸每個分子提供 2 個 H⁺。'},
 {id:'chem5-5',src:'模擬會考',q:'某水溶液能使紅色石蕊試紙變藍，並使酚酞指示劑呈紅色，則下列推論何者正確？',img:'',
  opts:['此溶液為酸性，pH＜7','此溶液為中性，pH＝7','此溶液為鹼性，[OH⁻] 大於 [H⁺]，pH＞7','此溶液為鹼性，但 pH＜7'],ans:2,
  exp:'紅色石蕊試紙變藍、酚酞變紅都表示鹼性溶液：[OH⁻]＞10⁻⁷＞[H⁺]，pH＞7。'}
]};


/* ===================== 理化 主題六：氧化還原 ===================== */
window.CHEM_PHYS_DATA.chem6 = {
notes: `
<div class="${BC}">
  <h4>一、氧化還原反應</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">反應類型</th><th>氧化</th><th>還原</th></tr>
   <tr><td rowspan="2">定義</td><td>狹義</td><td>物質<span class="cloze">與氧結合</span>，生成氧化物的反應</td><td>氧化物<span class="cloze">失去氧</span>的反應</td></tr>
   <tr><td>廣義</td><td>物質<span class="cloze">失去電子</span>使電價數上升的反應</td><td>物質<span class="cloze">得到電子</span>使電價數下降的反應</td></tr>
   <tr><td colspan="2">分析說明</td><td>①<b>活性大</b>的元素易與氧結合<br>④發生氧化反應的物質為<span class="cloze">還原劑</span>→還原劑會還原他物（本身氧化）</td><td>①<b>活性小</b>元素的氧化物易失去氧<br>④發生還原反應的物質為<span class="cloze">氧化劑</span>→氧化劑會氧化他物（本身還原）</td></tr>
  </table></div>
  <p>③氧化、還原反應<span class="cloze">必定同時、相伴發生</span>。②常用元素<b>對氧活性</b>比較（大→小）：</p>
  <svg viewBox="0 0 520 64" class="w-full" role="img" aria-label="元素對氧活性順序">
   <g font-size="12" fill="currentColor" text-anchor="middle">${['K','Na','Ba','Sr','Ca','Mg','Al','C','Zn','Fe','Pb','H','Cu','Hg','Ag','Pt','Au'].map(function(e,i){return '<rect x="'+(8+i*30)+'" y="6" width="28" height="26" rx="4" fill="#10b981" fill-opacity="'+(0.6-i*0.03).toFixed(2)+'" stroke="#10b981"/><text x="'+(22+i*30)+'" y="24">'+e+'</text>'}).join('')}
    <path d="M10 46H510" stroke="currentColor" stroke-width="2"/><text x="40" y="60" font-size="10">活性大（易氧化、強還原劑）</text><text x="470" y="60" font-size="10">活性小</text></g></svg>
  <p class="text-sm">K＞Na＞Ba＞Sr＞Ca＞Mg＞Al＞C＞Zn＞Fe＞Pb＞H＞Cu＞Hg＞Ag＞Pt＞Au</p>
  <h4>生活應用</h4>
  <div class="tblwrap"><table>
   <tr><th>常見的還原劑</th><th>常見的氧化劑</th></tr>
   <tr><td>煤焦、CO、SO<sub>2</sub>（<span class="cloze">還原型漂白劑</span>）、抗氧化劑（維生素 C、E）、氫氣</td><td>氧氣、次氯酸鈉（<span class="cloze">氧化型漂白劑</span>）、過氧化氫（氧化型漂白劑）、氧化銅</td></tr>
   <tr><th colspan="2">生活中的氧化還原反應</th></tr>
   <tr><td colspan="2">光合作用、呼吸作用、金屬鏽蝕、物質燃燒（劇烈的氧化）、金屬的冶煉</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、元素氧化：燃燒試驗</h4>
  <div class="tblwrap"><table>
   <tr><th>元素</th><th>顏色</th><th>火燄</th><th>氧化物</th><th colspan="2">氧化物溶於水產物</th><th>相關特性</th></tr>
   <tr><td>鈉 Na</td><td>銀白色</td><td>黃色</td><td>Na<sub>2</sub>O</td><td>NaOH</td><td>鹼性</td><td rowspan="3">一般<b>金屬元素</b>的氧化物溶於水，使溶液呈<span class="cloze">鹼性</span></td></tr>
   <tr><td>鎂 Mg</td><td>銀白色</td><td>白強光</td><td>MgO</td><td>Mg(OH)<sub>2</sub></td><td>鹼性</td></tr>
   <tr><td>鋅 Zn</td><td>銀白色</td><td>黃綠色</td><td>ZnO</td><td>Zn(OH)<sub>2</sub></td><td>鹼性</td></tr>
   <tr><td>銅 Cu</td><td>紅棕色</td><td>不燃燒</td><td>CuO</td><td>不溶於水</td><td>中性</td><td>CuO <b>不溶於水</b>，溶液呈<b>中性</b></td></tr>
   <tr><td>硫 S</td><td>黃色</td><td>藍紫色</td><td>SO<sub>2</sub></td><td>H<sub>2</sub>SO<sub>3</sub></td><td>酸性</td><td rowspan="3">一般<b>非金屬元素</b>的氧化物溶於水，使溶液呈<span class="cloze">酸性</span></td></tr>
   <tr><td>磷 P</td><td>暗紅色</td><td>黃白色</td><td>P<sub>4</sub>O<sub>10</sub></td><td>H<sub>3</sub>PO<sub>4</sub></td><td>酸性</td></tr>
   <tr><td>碳 C</td><td>黑色</td><td>金黃色</td><td>CO<sub>2</sub></td><td>H<sub>2</sub>CO<sub>3</sub></td><td>酸性</td></tr>
  </table></div>
  <h4>三、金屬冶煉</h4>
  <p>大多數金屬以<b>化合物</b>存在於混有雜質的礦石中，利用<span class="cloze">還原劑</span>將金屬氧化物中的金屬還原出來；如鋅、鐵、鉛、銅等金屬可用<span class="cloze">碳</span>將金屬氧化物還原。</p>
  <h4>高爐煉鐵</h4>
  <svg viewBox="0 0 400 210" class="w-full max-w-md" role="img" aria-label="高爐煉鐵示意圖">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <polygon points="150,10 210,10 222,36 138,36" fill="#94a3b8" fill-opacity=".3" stroke="currentColor"/><text x="180" y="26">投入口</text><text x="300" y="22" text-anchor="start">礦石（Fe₂O₃）、焦炭、灰石</text>
    <polygon points="138,36 222,36 255,150 105,150" fill="#f97316" fill-opacity=".18" stroke="currentColor"/><text x="180" y="80">Fe₂O₃ ＋ 3CO → 2Fe ＋ 3CO₂</text><text x="180" y="100">2Fe₂O₃ ＋ 3C → 4Fe ＋ 3CO₂</text><text x="180" y="120">CaO ＋ SiO₂ → CaSiO₃（熔渣）</text>
    <rect x="105" y="150" width="150" height="34" fill="#ef4444" fill-opacity=".3" stroke="currentColor"/><text x="180" y="171">熔融生鐵（下）／熔渣（上）</text>
    <path d="M60 136H104M300 136H256" stroke="currentColor" stroke-width="2"/><path d="M96 131l8 5-8 5zM264 131l-8 5 8 5z" fill="currentColor"/><text x="40" y="128">熱風管</text><text x="320" y="128">熱風管</text>
    <text x="320" y="165" text-anchor="start">礦渣車（密度小，在上）</text><text x="320" y="182" text-anchor="start">生鐵水罐車（密度大，在下）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th></th><th>氧化劑</th><th>還原劑</th><th>反應式</th></tr>
   <tr><td rowspan="2">主反應</td><td rowspan="2">氧化鐵 Fe<sub>2</sub>O<sub>3</sub></td><td>煤焦（C）</td><td>2Fe<sub>2</sub>O<sub>3</sub> ＋ 3C → 4Fe ＋ 3CO<sub>2</sub></td></tr>
   <tr><td>一氧化碳（CO）</td><td>Fe<sub>2</sub>O<sub>3</sub> ＋ 3CO → 2Fe ＋ 3CO<sub>2</sub></td></tr>
   <tr><td rowspan="2">熔劑</td><td colspan="2">灰石（CaCO<sub>3</sub>）</td><td>CaCO<sub>3</sub> —△→ CaO ＋ CO<sub>2</sub></td></tr>
   <tr><td colspan="2">矽土（SiO<sub>2</sub>）</td><td>CaO ＋ SiO<sub>2</sub> → CaSiO<sub>3</sub>（<span class="cloze">熔渣</span>）</td></tr>
   <tr><td>用途</td><td colspan="3">與雜質形成<b>熔渣</b>，浮於生鐵表面，可<b>防止鐵再被氧化</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>鐵的種類</th><th>生鐵</th><th>熟鐵</th><th>鋼</th></tr>
   <tr><td>特性</td><td>①高爐煉得　②適合<b>鑄造</b></td><td>①接近純鐵　②適合<b>鍛接</b></td><td>①<b>不鏽鋼</b>：鋼加入鎳、鉻　②<b>鎢鋼</b>：鋼加入鎢</td></tr>
   <tr><td colspan="4">含碳量：<span class="cloze">生鐵 ＞ 鋼 ＞ 熟鐵</span></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 氧化＝<b>得氧／失電子</b>（電價上升）；還原＝<b>失氧／得電子</b>（電價下降）；兩者<b>必同時發生</b>。</li>
 <li class="${TP}">⚠️ <b>被氧化的是還原劑</b>、<b>被還原的是氧化劑</b>：CuO＋H₂→Cu＋H₂O 中，CuO 失氧被還原（氧化劑），H₂ 得氧被氧化（還原劑）。</li>
 <li class="${TP}">⚠️ 活性順序：K＞Na＞Ba＞Sr＞Ca＞Mg＞Al＞C＞Zn＞Fe＞Pb＞H＞Cu＞Hg＞Ag＞Pt＞Au。<b>排在前面的能奪走後面金屬氧化物的氧</b>（A＋BO→AO＋B，需 A 比 B 活性大）。</li>
 <li class="${TP}">⚠️ <b>碳</b>位在 Al 與 Zn 之間：能還原 Zn、Fe、Pb、Cu 的氧化物，<b>不能</b>還原 MgO、Al₂O₃；氫氣能還原 CuO 等氫之後的氧化物，不能還原 PbO。</li>
 <li class="${TP}">⚠️ 還原型漂白劑：<b>SO₂</b>；氧化型漂白劑：<b>次氯酸鈉、過氧化氫</b>；抗氧化劑（維生素 C、E）是還原劑。</li>
 <li class="${TP}">⚠️ 燃燒試驗：鈉<b>黃</b>焰、鎂<b>白強光</b>、鋅<b>黃綠</b>、硫<b>藍紫</b>、磷<b>黃白</b>、碳<b>金黃</b>；<b>銅不燃燒</b>（只會表面氧化）。</li>
 <li class="${TP}">⚠️ 金屬氧化物溶於水→<b>鹼性</b>（如 Na₂O→NaOH）；非金屬氧化物溶於水→<b>酸性</b>（SO₂→H₂SO₃、CO₂→H₂CO₃、P₄O₁₀→H₃PO₄）；<b>CuO 不溶於水</b>，溶液呈中性。</li>
 <li class="${TP}">⚠️ 高爐煉鐵：Fe₂O₃ 是<b>氧化劑</b>，煤焦（C）與 CO 是<b>還原劑</b>；灰石分解成 CaO（講義寫成 3CO₂，應為 CaCO₃→CaO＋CO₂，已更正），CaO 再與矽土形成<b>熔渣</b>，浮在生鐵上，防止鐵再氧化。熔渣密度小（在上），生鐵密度大（在下）。</li>
 <li class="${TP}">⚠️ 含碳量：<b>生鐵＞鋼＞熟鐵</b>；生鐵適合鑄造、熟鐵適合鍛接；不鏽鋼＝鋼＋鎳、鉻；鎢鋼＝鋼＋鎢。</li>
 <li class="${TP}">⚠️ 燃燒是<b>劇烈的氧化</b>；光合作用、呼吸作用、金屬鏽蝕、金屬冶煉都屬氧化還原反應。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">⚗️ 還原可行性判斷器（A ＋ BO → AO ＋ B）</h4>
  <p class="text-sm opacity-70 mb-2">依「對氧活性順序」判斷還原劑能否還原金屬氧化物。</p>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>還原劑 A<select id="c6a" class="${IN}"></select></label>
   <label>金屬氧化物 BO（B＝）<select id="c6b" class="${IN}"></select></label></div>
  <div id="c6o" class="mt-3 text-sm"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🔥 元素燃燒試驗查詢</h4>
  <label class="text-sm block">元素<select id="c6e" class="${IN}"></select></label>
  <div id="c6r" class="mt-3 text-sm"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const S=[['K','鉀'],['Na','鈉'],['Ba','鋇'],['Sr','鍶'],['Ca','鈣'],['Mg','鎂'],['Al','鋁'],['C','碳'],['Zn','鋅'],['Fe','鐵'],['Pb','鉛'],['H','氫'],['Cu','銅'],['Hg','汞'],['Ag','銀'],['Pt','鉑'],['Au','金']];
  q('#c6a').innerHTML=S.map((s,i)=>'<option value="'+i+'"'+(i===7?' selected':'')+'>'+s[1]+' '+s[0]+'</option>').join('');
  q('#c6b').innerHTML=S.map((s,i)=>(s[0]==='C'||s[0]==='H')?'':'<option value="'+i+'"'+(i===9?' selected':'')+'>'+s[1]+' '+s[0]+'</option>').join('');
  const a=()=>{
    const i=+q('#c6a').value,j=+q('#c6b').value,A=S[i],B=S[j],o=q('#c6o');
    if(i===j)o.innerHTML='還原劑與金屬相同，不會反應。';
    else if(i<j)o.innerHTML='<b class="text-emerald-600 dark:text-emerald-400">可以反應</b>：'+A[1]+'（'+A[0]+'）對氧的活性大於'+B[1]+'（'+B[0]+'）。<br>'+A[0]+' 奪走氧而被<b>氧化</b>（<b>還原劑</b>）；'+B[0]+'O 失去氧被<b>還原</b>（<b>氧化劑</b>），得到金屬 '+B[0]+'。';
    else o.innerHTML='<b class="text-rose-600">不能反應</b>：'+A[1]+'（'+A[0]+'）對氧的活性小於'+B[1]+'（'+B[0]+'），無法從 '+B[0]+'O 奪走氧。';
  };
  const E=[['鈉 Na','銀白色','黃色','Na₂O','NaOH','鹼性'],['鎂 Mg','銀白色','白強光','MgO','Mg(OH)₂','鹼性'],['鋅 Zn','銀白色','黃綠色','ZnO','Zn(OH)₂','鹼性'],['銅 Cu','紅棕色','不燃燒','CuO','不溶於水','中性'],['硫 S','黃色','藍紫色','SO₂','H₂SO₃','酸性'],['磷 P','暗紅色','黃白色','P₄O₁₀','H₃PO₄','酸性'],['碳 C','黑色','金黃色','CO₂','H₂CO₃','酸性']];
  q('#c6e').innerHTML=E.map((e,i)=>'<option value="'+i+'">'+e[0]+'</option>').join('');
  const b=()=>{const e=E[+q('#c6e').value];q('#c6r').innerHTML='<p>顏色：<b>'+e[1]+'</b>　火燄：<b>'+e[2]+'</b></p><p>氧化物：<b>'+e[3]+'</b>　溶於水：<b>'+e[4]+'</b></p><p>溶液酸鹼性：<b>'+e[5]+'</b>'+(e[5]==='鹼性'?'（金屬氧化物→鹼性）':e[5]==='酸性'?'（非金屬氧化物→酸性）':'（CuO 不溶於水）')+'</p>'};
  ['#c6a','#c6b'].forEach(s=>q(s).onchange=a);q('#c6e').onchange=b;a();b();
},

questions:[
 {id:'chem6-1',src:'模擬會考',q:'氧化銅與氫氣加熱反應：CuO ＋ H₂ → Cu ＋ H₂O，下列敘述何者正確？',img:'',
  opts:['氫氣被還原，是氧化劑','氧化銅失去氧被還原，是氧化劑','氫氣失去氧，是還原劑','銅被氧化，是還原劑'],ans:1,
  exp:'CuO 失去氧變成 Cu，被還原，是氧化劑；H₂ 得到氧變成 H₂O，被氧化，是還原劑。'},
 {id:'chem6-2',src:'模擬會考',q:'依元素對氧的活性順序（Mg＞Al＞C＞Zn＞Fe＞Pb＞H＞Cu＞Ag），下列哪一組加熱後「可以」發生反應？',img:'',
  opts:['銅粉與氧化鎂','碳粉與氧化鎂','碳粉與氧化鐵','銀粉與氧化銅'],ans:2,
  exp:'還原劑須比金屬氧化物中的金屬活性大。碳比鐵活性大，可還原氧化鐵；碳比鎂小，不能還原 MgO；銅、銀都比被還原的金屬小或相近，不能反應。'},
 {id:'chem6-3',src:'模擬會考',q:'將硫粉在空氣中點燃，產物通入水中，再加入藍色石蕊試紙，最可能觀察到的現象為何？',img:'',
  opts:['火燄為黃色，石蕊試紙變紅','火燄為藍紫色，石蕊試紙變紅','火燄為藍紫色，石蕊試紙不變色','火燄為白強光，石蕊試紙變紅'],ans:1,
  exp:'硫燃燒發出藍紫色火燄，生成 SO₂，溶於水生成 H₂SO₃ 呈酸性，使藍色石蕊試紙變紅。'},
 {id:'chem6-4',src:'模擬會考',q:'高爐煉鐵時加入灰石與矽土，其主要目的為何？',img:'',
  opts:['作為氧化劑，使鐵礦被氧化','與雜質形成熔渣，浮在生鐵表面以防止鐵再氧化','降低生鐵的含碳量使其變成熟鐵','使氧化鐵變成一氧化碳'],ans:1,
  exp:'灰石分解出 CaO，再與矽土（SiO₂）形成熔渣 CaSiO₃，浮在生鐵表面，可隔絕空氣防止鐵再被氧化。氧化劑是氧化鐵，還原劑是煤焦與 CO。'},
 {id:'chem6-5',src:'模擬會考',q:'下列何者是「氧化型」漂白劑？',img:'',
  opts:['二氧化硫','維生素 C','過氧化氫（雙氧水）','一氧化碳'],ans:2,
  exp:'過氧化氫與次氯酸鈉是氧化型漂白劑；二氧化硫是還原型漂白劑；維生素 C 是抗氧化劑（還原劑）；一氧化碳是還原劑。'}
]};


/* ===================== 理化 主題七：有機化合物 ===================== */
window.CHEM_PHYS_DATA.chem7 = {
notes: `
<div class="${BC}">
  <h4>一、有機化合物</h4>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td>含<span class="cloze">碳</span>化合物稱為有機化合物</td></tr>
   <tr><th>例外</th><td>碳氧化物（CO、CO<sub>2</sub>）；碳酸鹽（□CO<sub>3</sub>，如 CaCO<sub>3</sub>、Na<sub>2</sub>CO<sub>3</sub>）；氰化物（□CN，如 KCN、HCN）——<b>屬無機化合物</b></td></tr>
   <tr><th>特性</th><td>①主要元素為<b>碳</b>，其次為<b>氫</b>，也常含氧、氮、硫、磷、鹵素等<br>②組成元素相同但排列方式不同＝<span class="cloze">同分異構物</span>，性質也不同。例：甲醚 CH<sub>3</sub>OCH<sub>3</sub> 與乙醇 C<sub>2</sub>H<sub>5</sub>OH 分子式皆為 C<sub>2</sub>H<sub>6</sub>O，性質差異極大</td></tr>
  </table></div>
  <h4>檢驗方法</h4>
  <div class="tblwrap"><table>
   <tr><th>方法</th><th>乾餾</th><th>與氧化銅共熱</th></tr>
   <tr><td>原理</td><td>將物質<b>隔絕空氣</b>加熱，使其裂解</td><td><span class="cloze">CuO 當氧化劑</span>，判斷物質是否含 C、H</td></tr>
   <tr><td>實驗結果</td><td>氣體：可燃 H<sub>2</sub>、CH<sub>4</sub>、CO；不可燃 CO<sub>2</sub><br>液體：醋酸、焦油（黏性大）<br>固體：木炭（黑色可燃）<br>※開始的<b>白煙為水蒸氣凝結</b></td>
    <td><table><tr><th>試管</th><th>混合</th><th>澄清石灰水</th><th>氯化亞鈷試紙（藍）</th></tr>
     <tr><td>甲</td><td>食鹽＋CuO</td><td>澄清</td><td>不變色（藍）</td></tr>
     <tr><td>乙</td><td>麵粉＋CuO</td><td>混濁</td><td>變成<b>粉紅色</b></td></tr>
     <tr><td>丙</td><td>碳粉＋CuO</td><td>混濁</td><td>不變色（藍）</td></tr></table>
     C 氧化成 CO<sub>2</sub>（石灰水混濁）、H 氧化成 H<sub>2</sub>O（試紙變粉紅）</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>常見有機物</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">烴類</span></td><td>①僅由<b>碳、氫</b>組成　②<b>不易溶於水</b>　③燃燒生成 CO<sub>2</sub> 和 H<sub>2</sub>O　④常溫狀態：含碳 <b>1～4</b> 氣態、<b>5～17</b> 液態、<b>18↑</b> 固態</td><td>①烷 C<sub>n</sub>H<sub>2n+2</sub>（n≧1）：天然氣主成分<b>甲烷 CH<sub>4</sub></b>；液化石油氣主成分<b>丙烷 C<sub>3</sub>H<sub>8</sub></b><br>②烯 C<sub>n</sub>H<sub>2n</sub>（n≧2）：乙烯 C<sub>2</sub>H<sub>4</sub><br>③炔 C<sub>n</sub>H<sub>2n-2</sub>（n≧2）：乙炔 C<sub>2</sub>H<sub>2</sub></td></tr>
   <tr><td><span class="cloze">醇類</span></td><td>①烴中 H 被 <b>OH（羥基）</b>取代　②通式 C<sub>n</sub>H<sub>2n+1</sub>OH，n≧1　③易溶於水但<b>不解離</b>（非電解質）　④OH（羥基）<b>不是 OH<sup>-</sup></b>（溶液呈中性）</td><td>①甲醇 CH<sub>3</sub>OH：俗稱<b>木精、木醇</b>（變性酒精＝乙醇加入甲醇）<br>②乙醇 C<sub>2</sub>H<sub>5</sub>OH：俗稱<b>酒精</b>（<b>70～75%</b> 殺菌效果最好）</td></tr>
   <tr><td><span class="cloze">有機酸類</span></td><td>①烴中 H 被 <b>COOH（羧基）</b>取代　②通式 C<sub>n-1</sub>H<sub>2n-1</sub>COOH，n≧1（n＝總碳數）　③碳數少的有機酸可溶於水（解離出 H<sup>+</sup>，呈弱酸，為電解質）</td><td>①甲酸 HCOOH：俗稱<b>蟻酸</b><br>②乙酸 CH<sub>3</sub>COOH：俗稱<b>醋酸</b>；食用醋含 3～5% 乙酸；<b>純乙酸（冰醋酸）不導電、呈中性</b></td></tr>
   <tr><td><span class="cloze">酯類</span></td><td>①由<b>有機酸和醇類</b>反應製得　②<span class="cloze">酯化反應</span>：有機酸 ＋ 醇 ⇌ 酯 ＋ 水（加<b>濃硫酸</b>作催化劑）　③A 酸＋B 醇形成的酯名為「<b>A 酸 B 酯</b>」　④難溶於水，<b>密度比水小</b>，常具花果香</td><td>①乙酸戊酯：<b>香蕉</b>氣味　②戊酸戊酯：<b>蘋果</b>氣味　③<b>油脂</b>是脂肪酸和丙三醇（甘油）合成的酯類</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、清潔劑</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>製程來源</th><th>去污原理</th></tr>
   <tr><td rowspan="3"><span class="cloze">肥皂</span></td><td>①<span class="cloze">皂化</span>：油脂＋鹼性 —△→ 脂肪酸鹽（肥皂）＋甘油（加入<b>酒精</b>協助油脂溶解在鹼性溶液中）</td><td rowspan="3">碳氫長鏈為<span class="cloze">親油端</span>，帶電原子團為<span class="cloze">親水端</span>；清洗時，油汙被親油端吸附包覆，再由親水端隨水流牽引脫離衣物表面</td></tr>
   <tr><td>②<span class="cloze">鹽析</span>：倒入<b>飽和食鹽水</b>，將肥皂與甘油分離</td></tr>
   <tr><td>③加工：取出上層肥皂冷卻壓塊，添加香料、顏料</td></tr>
   <tr><td><span class="cloze">合成清潔劑</span></td><td>由<b>石化原料</b>製成，如洗髮精、洗衣精</td><td>與肥皂分子有組成差異，但<b>去污原理和肥皂相同</b></td></tr>
  </table></div>
  <svg viewBox="0 0 300 170" class="w-full max-w-xs" role="img" aria-label="肥皂分子包覆油污">
   <g font-size="11" fill="currentColor" text-anchor="middle"><circle cx="150" cy="85" r="28" fill="#f59e0b" fill-opacity=".45" stroke="#f59e0b"/><text x="150" y="89">油污</text>
    ${[0,40,80,120,160,200,240,280,320].map(function(a){return '<g transform="rotate('+a+' 150 85)"><path d="M150 57V35" stroke="currentColor" stroke-width="2"/><circle cx="150" cy="30" r="5" fill="#3b82f6"/></g>'}).join('')}
    <text x="150" y="165" font-size="10">藍點＝親水端（朝外）；線＝親油端（朝向油污）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th colspan="4">肥皂與合成清潔劑性質的比較</th></tr>
   <tr><th>種類</th><th>溶於水酸鹼性</th><th>對動物纖維的洗滌</th><th>在硬水中的去污力</th></tr>
   <tr><td>肥皂</td><td><b>鹼性</b></td><td>不可用（鹼性破壞動物纖維＝蛋白質）</td><td><b>降低甚至喪失</b></td></tr>
   <tr><td>合成清潔劑</td><td>中性或其他</td><td>可選擇適當（中性）的清潔劑洗滌</td><td>沒有影響</td></tr>
   <tr><td colspan="4">「<b>硬水</b>」＝水中存在<b>鈣、鎂</b>等金屬離子；肥皂分子在硬水中會產生<b>脂肪酸鈣或脂肪酸鎂的沉澱</b>，使清潔效果下降</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、聚合物</h4>
  <p>由許多<b>單體</b>連結而成的<span class="cloze">巨大分子</span>，原子數數千至數十萬，分子量很大。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">依來源分</th><th>名稱</th><th>單體</th></tr>
   <tr><td rowspan="4">天然聚合物（動物性、植物性；在生物體內藉酵素作用合成）</td><td>動物性</td><td>蛋白質</td><td>胺基酸</td></tr>
   <tr><td>動物性</td><td>肝醣</td><td>葡萄糖</td></tr>
   <tr><td>植物性</td><td>澱粉</td><td>葡萄糖</td></tr>
   <tr><td>植物性</td><td>天然橡膠</td><td>異戊二烯</td></tr>
      <tr><td rowspan="3">合成聚合物（人工聚合：合成纖維、塑膠、合成橡膠）</td><td>合成纖維</td><td>耐綸（尼龍）</td><td>醯胺</td></tr>
   <tr><td>塑膠</td><td>聚乙烯（PE）</td><td>乙烯</td></tr>
   <tr><td>合成橡膠</td><td>聚氯丁二烯</td><td>氯丁二烯</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>依結構分</th><th>鏈狀聚合物</th><th>網狀聚合物</th></tr>
   <tr><td>說明</td><td>又稱<span class="cloze">熱塑性</span>聚合物；加熱後可重新塑形；<b>可回收再利用</b></td><td>又稱<span class="cloze">熱固性</span>聚合物；加熱後不熔化；<b>難以回收再利用</b></td></tr>
   <tr><td>舉例</td><td>聚乙烯（PE）、聚氯乙烯（PVC）、耐綸、保利綸（PS）、保特瓶（PET）</td><td>輪胎、酚醛樹脂（電木）、合成橡膠、尿素甲醛樹脂、玻璃纖維</td></tr>
  </table></div>
  <h4>四、衣料纖維</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">纖維種類</th><th>說明</th><th>燃燒測試</th><th>舉例</th></tr>
   <tr><td rowspan="2">天然</td><td>植物纖維</td><td>由<b>纖維素</b>組成（C、H、O）</td><td>有<b>紙張燃燒</b>的氣味</td><td>麻、棉</td></tr>
   <tr><td>動物纖維</td><td>由<b>蛋白質</b>組成（C、H、O、N、S 等）</td><td>有<b>羽毛燃燒</b>的臭味</td><td>羊毛、蠶絲</td></tr>
   <tr><td rowspan="2">人造</td><td>再生纖維（人造絲）</td><td>①植物纖維溶解後再抽絲　②弱酸鹼中安定、吸水性佳、易漂染</td><td>有紙張燃燒的氣味</td><td>醋酸纖維、嫘縈</td></tr>
   <tr><td>合成纖維</td><td>①石化原料人工合成　②不易起皺、易洗快乾，吸水透水性差</td><td>纖維末端結成<b>小球</b></td><td>耐綸</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 有機化合物＝含碳化合物，但<b>CO、CO₂、碳酸鹽（如 CaCO₃）、氰化物（如 KCN）屬無機</b>。</li>
 <li class="${TP}">⚠️ <b>同分異構物</b>：分子式相同、排列不同、性質不同（甲醚與乙醇皆 C₂H₆O）。</li>
 <li class="${TP}">⚠️ 乾餾＝<b>隔絕空氣</b>加熱使物質裂解；開始的白煙是水蒸氣凝結；產物：可燃氣體（H₂、CH₄、CO）、不可燃 CO₂、液體（醋酸、焦油）、固體木炭。</li>
 <li class="${TP}">⚠️ 與氧化銅共熱：CuO 為<b>氧化劑</b>；<b>石灰水變混濁→含 C</b>（生成 CO₂）；<b>氯化亞鈷試紙由藍變粉紅→含 H</b>（生成 H₂O）。食鹽兩者皆無；麵粉兩者皆有；碳粉只有 C。</li>
 <li class="${TP}">⚠️ 烴：只含 C、H、不易溶於水、燃燒生成 CO₂＋H₂O；碳數 1～4 氣、5～17 液、18 以上固。烷 CₙH₂ₙ₊₂、烯 CₙH₂ₙ、炔 CₙH₂ₙ₋₂；天然氣＝甲烷、液化石油氣＝丙烷。</li>
 <li class="${TP}">⚠️ 醇的 <b>OH（羥基）≠ OH⁻</b>，醇不解離、溶液呈中性、為非電解質；甲醇（木精）有毒；變性酒精＝乙醇加甲醇；<b>70～75%</b> 酒精殺菌效果最好。</li>
 <li class="${TP}">⚠️ 有機酸含<b>羧基 COOH</b>；碳數少者可溶於水、為弱酸電解質；<b>純乙酸（冰醋酸）不含水、不導電、呈中性</b>；食用醋含 3～5% 乙酸。</li>
 <li class="${TP}">⚠️ <b>酯化反應</b>：酸＋醇⇌酯＋水，濃硫酸是<b>催化劑</b>；命名「A 酸 B 酯」（乙酸＋戊醇→乙酸戊酯，香蕉味）；酯難溶於水、密度比水小；油脂＝脂肪酸＋甘油形成的酯。</li>
 <li class="${TP}">⚠️ 肥皂製程：<b>皂化</b>（油脂＋鹼→肥皂＋甘油，加酒精助溶）→<b>鹽析</b>（加飽和食鹽水分離肥皂與甘油，肥皂在上層）→加工。</li>
 <li class="${TP}">⚠️ 去污原理：<b>親油端（碳氫長鏈）</b>包住油污、<b>親水端（帶電原子團）</b>朝向水，隨水流帶走油污。肥皂與合成清潔劑原理相同。</li>
 <li class="${TP}">⚠️ <b>肥皂呈鹼性</b>，不可洗羊毛、蠶絲（動物纖維＝蛋白質）；在<b>硬水</b>（含鈣鎂離子）中形成沉澱而去污力下降；合成清潔劑不受硬水影響。</li>
 <li class="${TP}">⚠️ 聚合物：<b>鏈狀＝熱塑性＝可回收</b>（PE、PVC、耐綸、PS、PET）；<b>網狀＝熱固性＝難回收</b>（電木、輪胎、玻璃纖維）。蛋白質（胺基酸）、澱粉與肝醣（葡萄糖）、天然橡膠（異戊二烯）是天然聚合物。</li>
 <li class="${TP}">⚠️ 纖維燃燒：棉麻（纖維素）→紙張味；羊毛蠶絲（蛋白質）→<b>羽毛燒焦臭味</b>；人造絲（醋酸纖維、嫘縈）→紙張味；耐綸→<b>末端結成小球</b>。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🧬 有機化合物通式計算機</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>種類<select id="c7t" class="${IN}"><option value="ane">烷 CₙH₂ₙ₊₂</option><option value="ene">烯 CₙH₂ₙ（n≧2）</option><option value="yne">炔 CₙH₂ₙ₋₂（n≧2）</option><option value="ol">醇 CₙH₂ₙ₊₁OH</option><option value="acid">有機酸（總碳數 n）</option></select></label>
   <label>碳數 n（1～10）<input id="c7n" type="number" min="1" max="10" step="1" value="3" class="${IN}"></label></div>
  <div id="c7o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🍌 酯化反應：酯類命名器</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>有機酸<select id="c7a" class="${IN}"></select></label>
   <label>醇<select id="c7b" class="${IN}"></select></label></div>
  <div id="c7e" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const N=['','甲','乙','丙','丁','戊','己','庚','辛','壬','癸'];
  const sub=n=>String(n).replace(/\d/g,d=>'₀₁₂₃₄₅₆₇₈₉'[d]);
  const C=(c,h)=>'C'+(c>1?sub(c):'')+'H'+(h>1?sub(h):'');
  const a=()=>{
    let n=Math.min(10,Math.max(1,Math.round(+q('#c7n').value||1))),t=q('#c7t').value,o=q('#c7o');
    if((t==='ene'||t==='yne')&&n<2){o.innerHTML='烯、炔的碳數 n 需 ≧ 2';return}
    let f,nm,c,h,ox=0;
    if(t==='ane'){c=n;h=2*n+2;f=C(c,h);nm=N[n]+'烷'}
    else if(t==='ene'){c=n;h=2*n;f=C(c,h);nm=N[n]+'烯'}
    else if(t==='yne'){c=n;h=2*n-2;f=C(c,h);nm=N[n]+'炔'}
    else if(t==='ol'){c=n;h=2*n+2;ox=1;f=C(n,2*n+1)+'OH';nm=N[n]+'醇'}
    else{c=n;h=2*n;ox=2;f=n===1?'HCOOH':n===2?'CH₃COOH':C(n-1,2*n-1)+'COOH';nm=N[n]+'酸'}
    const M=c*12+h+ox*16;
    let html='<p>分子式：<b>'+f+'</b>（'+nm+'）；總碳 '+c+'、氫 '+h+(ox?'、氧 '+ox:'')+'</p><p>分子量 ＝ '+M+'</p>';
    if(!ox){
      html+='<p>常溫狀態：<b>'+(n<=4?'氣態（含碳 1～4）':n<=17?'液態（含碳 5～17）':'固態')+'</b></p>';
      const k=[1,c+h/4,c,h/2];let m=1;[1,2,4].some(x=>{if(k.every(v=>Number.isInteger(+(v*x).toFixed(6)))){m=x;return true}return false});
      html+='<p>完全燃燒：'+(m>1?m+' ':'')+f+' ＋ '+Math.round(k[1]*m)+' O₂ → '+(k[2]*m)+' CO₂ ＋ '+(k[3]*m)+' H₂O</p>';
    }else html+='<p class="opacity-80">'+(ox===1?'醇：烴的 H 被羥基（OH）取代，易溶於水但不解離。':'有機酸：含羧基 COOH，碳數少者可溶於水，為弱酸。')+'</p>';
    o.innerHTML=html;
  };
  q('#c7a').innerHTML=[1,2,3,4,5].map(i=>'<option value="'+i+'"'+(i===2?' selected':'')+'>'+N[i]+'酸</option>').join('');
  q('#c7b').innerHTML=[1,2,3,4,5].map(i=>'<option value="'+i+'"'+(i===5?' selected':'')+'>'+N[i]+'醇</option>').join('');
  const b=()=>{
    const x=+q('#c7a').value,y=+q('#c7b').value,nm=N[x]+'酸'+N[y]+'酯';
    const smell=(x===2&&y===5)?'香蕉氣味':(x===5&&y===5)?'蘋果氣味':'常具花果香';
    q('#c7e').innerHTML='<p>酯類名稱：<b>'+nm+'</b>（'+smell+'）</p><p>酯化反應：'+N[x]+'酸 ＋ '+N[y]+'醇 ⇌ '+nm+' ＋ 水（濃硫酸催化）</p><p>酯的分子式：'+C(x+y,2*(x+y))+'O₂（酸 C'+(x>1?sub(x):'')+'H'+sub(2*x)+'O₂ ＋ 醇 C'+(y>1?sub(y):'')+'H'+sub(2*y+2)+'O － H₂O）</p><p class="opacity-80">酯難溶於水，密度比水小。</p>';
  };
  ['#c7t','#c7n'].forEach(s=>{q(s).oninput=a;q(s).onchange=a});['#c7a','#c7b'].forEach(s=>q(s).onchange=b);
  a();b();
},

questions:[
 {id:'chem7-1',src:'模擬會考',q:'下列何者屬於有機化合物？',img:'',
  opts:['二氧化碳 CO₂','碳酸鈣 CaCO₃','乙醇 C₂H₅OH','氰化鉀 KCN'],ans:2,
  exp:'乙醇是含碳的有機化合物。CO₂（碳氧化物）、CaCO₃（碳酸鹽）、KCN（氰化物）雖含碳，但屬無機化合物。'},
 {id:'chem7-2',src:'模擬會考',q:'將某白色粉末與氧化銅混合加熱，產生的氣體通入澄清石灰水使其變混濁，且使藍色氯化亞鈷試紙變成粉紅色，可推知此粉末含有哪些元素？',img:'',
  opts:['只含碳','只含氫','含碳與氫','不含碳與氫'],ans:2,
  exp:'石灰水變混濁表示生成 CO₂，含碳；氯化亞鈷試紙由藍變粉紅表示生成水，含氫。故粉末含碳與氫（如麵粉）。'},
 {id:'chem7-3',src:'模擬會考',q:'乙酸與乙醇在濃硫酸催化下加熱反應，下列敘述何者正確？',img:'',
  opts:['反應稱為皂化反應，產物為肥皂','主要產物為乙酸乙酯與水，濃硫酸為催化劑','產物易溶於水且密度比水大','濃硫酸是反應物，反應後會完全消耗'],ans:1,
  exp:'有機酸與醇反應生成酯與水，稱酯化反應，乙酸＋乙醇→乙酸乙酯＋水，濃硫酸為催化劑。酯難溶於水、密度比水小，常具花果香。'},
 {id:'chem7-4',src:'模擬會考',q:'肥皂在硬水中的去污能力會降低，主要原因為何？',img:'',
  opts:['肥皂在硬水中會被氧化','肥皂與水中的鈣、鎂離子作用生成沉澱','硬水呈強酸性使肥皂分解成油脂','硬水中含大量氯離子'],ans:1,
  exp:'硬水含鈣、鎂等金屬離子，肥皂（脂肪酸鹽）與之生成脂肪酸鈣、脂肪酸鎂沉澱，有效成分減少，去污力下降；合成清潔劑則不受影響。'},
 {id:'chem7-5',src:'模擬會考',q:'下列有關聚合物與衣料纖維的敘述，何者正確？',img:'',
  opts:['蠶絲燃燒會有紙張燃燒的氣味','耐綸為合成纖維，燃燒後纖維末端結成小球','電木是鏈狀聚合物，加熱後可重新塑形','澱粉的單體是胺基酸'],ans:1,
  exp:'耐綸（尼龍）為合成纖維，燃燒時末端熔成小球；蠶絲是蛋白質，燃燒有羽毛燒焦味；電木為網狀熱固性聚合物，加熱不熔化；澱粉的單體是葡萄糖。'}
]};


/* ===================== 理化 主題八：波動與聲音 ===================== */
window.CHEM_PHYS_DATA.chem8 = {
notes: `
<div class="${BC}">
  <h4>一、波的傳播：波</h4>
  <p><b>特性</b>：波是<span class="cloze">能量傳遞</span>的現象，<span class="cloze">只能傳遞能量，不能傳遞介質</span>。</p>
  <div class="tblwrap"><table>
   <tr><th>依據</th><th colspan="2">力學波（機械波）</th><th>非力學波（電磁波）</th></tr>
   <tr><td>介質協助傳遞需求</td><td colspan="2">需要</td><td>不需要</td></tr>
   <tr><td>介質振動（或場變化）和波行進方向的關係</td><td>垂直 → <span class="cloze">橫波</span>（高低波）</td><td>平行 → <span class="cloze">縱波</span>（疏密波）</td><td>垂直（屬橫波）</td></tr>
   <tr><td>舉例</td><td>繩波、彈簧波</td><td><b>聲波</b>、彈簧波</td><td>光波、無線電波</td></tr>
  </table></div>
  <h4>連續週期波的基本性質</h4>
  <svg viewBox="0 0 420 150" class="w-full max-w-xl" role="img" aria-label="橫波與縱波">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M10 45H410" stroke="currentColor" stroke-dasharray="4"/><path d="M20 45Q50 -15 80 45T140 45T200 45T260 45T320 45T380 45" stroke="#3b82f6" stroke-width="2" fill="none"/>
    <text x="50" y="12">波峰</text><text x="110" y="88">波谷</text><path d="M50 22H170" stroke="#ef4444"/><text x="110" y="20" fill="#ef4444">波長 λ</text>
    <path d="M330 45V75" stroke="#10b981" stroke-width="2"/><text x="352" y="62" fill="#10b981">振幅</text><text x="395" y="42" font-size="10">平衡位置</text>
    ${Array.from({length:46},function(_,i){var x0=20+i*8,x=x0-10*Math.sin(2*Math.PI*(x0-20)/120);return '<path d="M'+x.toFixed(1)+' 106V132" stroke="#8b5cf6" stroke-width="2"/>'}).join('')}
    <text x="20" y="146">密部</text><text x="80" y="146">疏部</text><text x="140" y="146">密部</text><text x="200" y="146">疏部</text><text x="380" y="100" font-size="10">縱波（聲波）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>名詞</th><th>說明</th></tr>
   <tr><td>波源／平衡點</td><td>波發生的地方（介質開始擾動處）／介質尚未振動的位置</td></tr>
   <tr><td><span class="cloze">振幅</span></td><td>介質振動時，偏離平衡點的<b>最大距離</b>；<b>振幅大小代表能量大小</b></td></tr>
   <tr><td>波形</td><td>波動傳遞時，介質接連形成的外形輪廓</td></tr>
   <tr><td>波峰／波谷</td><td>橫波：偏離平衡點的最高／最低位置；縱波：<b>密部的中點／疏部的中點</b></td></tr>
   <tr><td><span class="cloze">波長 λ</span></td><td>波振動一次所走的距離（<b>一個全波的長度</b>），等於相鄰波峰（或相鄰波谷）的間距</td></tr>
   <tr><td><span class="cloze">週期 T</span></td><td>一次完整振動所需的時間；T ＝ 經歷時間 ÷ 發生次數；單位 秒／次、秒（s）</td></tr>
   <tr><td><span class="cloze">頻率 f</span></td><td>單位時間內所做完整振動的次數；f ＝ 發生次數 ÷ 經歷時間；單位 赫茲（Hz）、1/s</td></tr>
   <tr><td colspan="2"><b>T × f ＝ 1</b></td></tr>
   <tr><td><span class="cloze">波速 V</span></td><td>波傳遞的快慢：波速 ＝ 傳播距離 ÷ 經過時間 ＝ <span class="cloze">波長 × 頻率</span> ＝ 波長 ÷ 週期；單位 m/s、cm/s</td></tr>
   <tr><td>一次振動</td><td>①介質經歷<b>四次振幅</b>的振動　②波走<b>一個波長</b>的距離　③波經歷<b>一個週期</b>的時間　④一個全波的波形</td></tr>
  </table></div>
  <p><b>波速快慢只受介質影響</b>，同類型的波在同介質中，波速為定值。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">不同介質中波速快慢比較</th></tr>
   <tr><td>力學波</td><td><span class="cloze">固體 ＞ 液體 ＞ 氣體 ＞ 真空（無法傳播）</span></td></tr>
   <tr><td>電磁波</td><td><span class="cloze">真空 ＞ 氣體 ＞ 液體 ＞ 固體</span></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>波的反射與折射</h4>
  <svg viewBox="0 0 640 170" class="w-full" role="img" aria-label="反射與折射光線（波線）路徑">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <g><rect x="10" y="80" width="290" height="80" fill="#3b82f6" fill-opacity=".12"/><path d="M10 80H300" stroke="currentColor" stroke-width="2"/><path d="M155 10V160" stroke="currentColor" stroke-dasharray="4"/>
     <path d="M101 37L155 80" stroke="#ef4444" stroke-width="2"/><path d="M155 80L209 37" stroke="#10b981" stroke-width="2"/><path d="M155 80L190 140" stroke="#8b5cf6" stroke-width="2"/>
     <text x="88" y="30" fill="#ef4444">入射線</text><text x="225" y="30" fill="#10b981">反射線</text><text x="215" y="140" fill="#8b5cf6">折射線</text><text x="170" y="12">法線</text><text x="40" y="94">界面</text><text x="60" y="60">介質 I（快）</text><text x="60" y="130">介質 II（慢）</text>
     <text x="150" y="166" font-size="10">快→慢：折射線偏向法線（折射角＜入射角）</text></g>
    <g transform="translate(330,0)"><rect x="10" y="80" width="290" height="80" fill="#f59e0b" fill-opacity=".12"/><path d="M10 80H300" stroke="currentColor" stroke-width="2"/><path d="M155 10V160" stroke="currentColor" stroke-dasharray="4"/>
     <path d="M115 25L155 80" stroke="#ef4444" stroke-width="2"/><path d="M155 80L195 25" stroke="#10b981" stroke-width="2"/><path d="M155 80L222 120" stroke="#8b5cf6" stroke-width="2"/>
     <text x="70" y="60">介質 I（慢）</text><text x="60" y="130">介質 II（快）</text><text x="150" y="166" font-size="10">慢→快：折射線偏離法線（折射角＞入射角）</text></g></g></svg>
  <div class="tblwrap"><table>
   <tr><th>反射</th><th>折射</th></tr>
   <tr><td>波遇界面<b>返回原介質</b></td><td>波遇界面<b>穿透至另一介質</b></td></tr>
   <tr><td colspan="2">入射線／反射線／折射線：入射波、反射波、折射波行進方向的射線；<b>法線</b>：與界面垂直的直線；<b>界面</b>：不同介質交界</td></tr>
   <tr><td><span class="cloze">反射定律</span><br>①入射線、反射線、法線<b>三線共平面</b><br>②入射角≠0，入射線與反射線分別位於法線<b>相異兩側</b><br>③<span class="cloze">入射角＝反射角</span></td><td><span class="cloze">折射定律</span><br>①入射線、折射線、法線<b>三線共平面</b><br>②入射角≠0，入射線與折射線分別位於法線相異兩側<br>③快→慢：偏向法線，折射角＜入射角；慢→快：偏離法線，折射角＞入射角</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="8">反射波與折射波相對入射波的性質比較</th></tr>
   <tr><th>類型</th><th>頻率</th><th>週期</th><th>波速</th><th>波長</th><th>振幅</th><th>行進方向</th><th>與法線夾角</th></tr>
   <tr><td>反射波</td><td>相同</td><td>相同</td><td>相同</td><td>相同</td><td>變小</td><td>不同</td><td>相同</td></tr>
   <tr><td>折射波</td><td>相同</td><td>相同</td><td>不同</td><td>不同</td><td>變小</td><td>不同</td><td>不同（≠0 時）</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、聲波</h4>
  <div class="tblwrap"><table>
   <tr><th>發生</th><td>①<span class="cloze">物體快速振動</span>（人類聞聲條件：<span class="cloze">20～20000 Hz</span>、0 dB 以上）　②有<b>傳聲介質</b></td></tr>
   <tr><th>聲速</th><td>只與傳聲<b>介質的種類及狀態</b>有關，與頻率、振幅等<b>無關</b>（同介質中，聲速均同）<br>分析：<b>固態＞液態＞氣態</b>；濕度大＞濕度小；順風＞逆風<br>乾燥無風處：<span class="cloze">V ＝ 331 ＋ 0.6T</span> m/s（T：溫度，℃）</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="5">聲音三要素</th></tr>
   <tr><th>要素</th><th>意義</th><th>因素</th><th>單位</th><th>性質說明</th></tr>
   <tr><td><span class="cloze">音調</span></td><td>聲音高低</td><td>頻率</td><td>赫茲</td><td>①頻率越大，音調越高　②20000 Hz 以上聲波為<b>超音波</b></td></tr>
   <tr><td><span class="cloze">響度</span></td><td>音量大小</td><td>振幅</td><td>分貝</td><td>①響度越大傳得越遠　②<b>每增 10 分貝，強度增 10 倍</b></td></tr>
   <tr><td><span class="cloze">音色</span></td><td>音品特色</td><td>波形</td><td>—</td><td>①藉音色可辨發音體　②樂器演奏時，音色無法調整</td></tr>
  </table></div>
  <h4>回聲</h4>
  <div class="tblwrap"><table>
   <tr><th>聽出條件</th><td>原聲和回聲需間隔 <span class="cloze">0.1 秒以上</span>，才能使人耳聽出回聲 → 原聲與反射面需間距 <span class="cloze">17 公尺</span>以上（以聲速 340 m/s 計算）</td></tr>
   <tr><th>降低干擾</th><td>①裝設隔音板、吸音海綿或尼龍布幔　②演奏廳採用傾斜天花板和不對稱的牆</td></tr>
   <tr><th>回聲現象</th><td>雷聲隆隆、空谷回音、浴室中歌聲宏亮</td></tr>
   <tr><th>生活應用</th><td>①推求音源與反射面間距：<span class="cloze">d ＝ (聲速 × 時間) ÷ 2</span>　②聲納、雷達　③體內構造或胎兒的檢查（講義：均屬超音波回聲）</td></tr>
  </table></div>
  <h4>共振（共鳴）</h4>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td>一物體振動所發出的聲音，傳至另一物體並使其產生<span class="cloze">同頻率</span>振動的現象</td></tr>
   <tr><th>說明</th><td>①兩物體產生共振的條件：◇一物體振動發出某頻率、能傳遞至另一物體所在處的聲波　◇另一物體具有產生<b>同頻率振動</b>的能力（<b>任意頻率，只要相等</b>）<br>②共振僅藉聲波便使物體產生振動，說明<b>聲波可傳遞能量</b></td></tr>
   <tr><th>生活應用</th><td>①調音師用<b>音叉</b>和樂器的共鳴現象調音　②絃樂器附有<b>共鳴箱</b>，箱內空氣與弦線聲音共鳴，增加響度</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 波<b>只傳遞能量，不傳遞介質</b>：介質只在原處振動，並不隨波前進。</li>
 <li class="${TP}">⚠️ <b>橫波</b>（介質振動⊥行進方向）：繩波、光波、電磁波；<b>縱波</b>（平行）：<b>聲波</b>；彈簧波可橫可縱。聲波是力學波，<b>真空不能傳聲</b>；光（電磁波）不需介質。</li>
 <li class="${TP}">⚠️ 縱波的<b>波峰＝密部中點</b>、<b>波谷＝疏部中點</b>；波長＝相鄰波峰間距（或相鄰密部間距）。</li>
 <li class="${TP}">⚠️ <b>一次完整振動</b>：介質走四個振幅、波走一個波長、經歷一個週期。</li>
 <li class="${TP}">⚠️ <b>振幅</b>代表能量大小（也決定響度）；T×f＝1；V＝λf＝λ÷T。</li>
 <li class="${TP}">⚠️ <b>波速由介質決定</b>，與頻率、振幅無關；同介質中頻率↑則波長↓（V 不變）。</li>
 <li class="${TP}">⚠️ 力學波：<b>固＞液＞氣＞真空（不能傳）</b>；電磁波：<b>真空＞氣＞液＞固</b>（順序相反）。</li>
 <li class="${TP}">⚠️ 反射：入射角＝反射角，頻率、週期、波速、波長<b>都不變</b>；折射：<b>頻率、週期不變</b>，波速、波長改變；振幅都變小。快→慢<b>偏向法線</b>、慢→快<b>偏離法線</b>。</li>
 <li class="${TP}">⚠️ <b>聲速</b>與頻率、振幅無關；固＞液＞氣；濕度大＞小；順風＞逆風；乾燥無風：V＝331＋0.6T（T 為攝氏溫度）。</li>
 <li class="${TP}">⚠️ <b>三要素</b>：音調↔頻率（Hz）；響度↔振幅（dB）；音色↔波形。每增 10 分貝強度×10；超音波＞20000 Hz；人類聞聲 20～20000 Hz。</li>
 <li class="${TP}">⚠️ 回聲：與原聲間隔<b>≧0.1 秒</b>→反射面距離<b>≧17 m</b>（單程）；d＝v×t÷<b>2</b>（t 是來回時間，別忘除以 2）。（聲納用超音波；雷達用的是電磁波，講義一併列在回聲應用）</li>
 <li class="${TP}">⚠️ <b>共振</b>需要<b>頻率相同</b>（任意頻率只要相等）；說明聲波能傳遞能量；音叉調音、共鳴箱增加響度都是共振應用。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🌊 波速計算機（V＝λ×f）</h4>
  <p class="text-sm opacity-70 mb-2">三格填兩格，<b>留空的一格</b>為要求的量。</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>波長 λ（m）<input id="c8l" type="number" step="any" value="2" class="${IN}"></label>
   <label>頻率 f（Hz）<input id="c8f" type="number" step="any" value="5" class="${IN}"></label>
   <label>波速 V（m/s）<input id="c8v" type="number" step="any" class="${IN}"></label></div>
  <p id="c8o" class="mt-3 font-bold text-sky-600 dark:text-sky-400"></p></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🔊 聲速與回聲</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>氣溫 T（℃）<input id="c8t" type="number" step="any" value="25" class="${IN}"></label>
   <label>回聲來回時間 t（s）<input id="c8s" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label class="col-span-2">響度增加（分貝 dB）<input id="c8d" type="number" step="any" value="20" class="${IN}"></label></div>
  <div id="c8r" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), f=x=>Math.round(x*1000)/1000;
  const a=()=>{
    const e={l:q('#c8l').value.trim(),f:q('#c8f').value.trim(),v:q('#c8v').value.trim()},b=Object.keys(e).filter(k=>e[k]==='');
    const o=q('#c8o');
    if(b.length!==1){o.textContent='請只留空一格';return}
    const l=+e.l,F=+e.f,v=+e.v;
    if(b[0]==='v')o.textContent='V = '+l+' × '+F+' = '+f(l*F)+' m/s；週期 T = 1÷f = '+(F?f(1/F):'—')+' s';
    else if(b[0]==='l')o.textContent=F?'λ = V÷f = '+v+' ÷ '+F+' = '+f(v/F)+' m':'頻率不可為 0';
    else o.textContent=l?'f = V÷λ = '+v+' ÷ '+l+' = '+f(v/l)+' Hz；週期 T = '+(v?f(l/v):'—')+' s':'波長不可為 0';
  };
  const b=()=>{
    const T=+q('#c8t').value||0,t=+q('#c8s').value||0,dB=+q('#c8d').value||0,v=331+0.6*T;
    q('#c8r').innerHTML='<p>聲速 V = 331 + 0.6×'+T+' = <b>'+f(v)+' m/s</b></p><p>回聲距離 d = V×t÷2 = '+f(v)+'×'+t+'÷2 = <b>'+f(v*t/2)+' m</b></p><p>聽出回聲的最短距離 ≈ V×0.1÷2 = '+f(v*0.05)+' m（約 17 m）</p><p>響度增加 '+dB+' dB → 聲音強度變為 <b>'+f(Math.pow(10,dB/10))+' 倍</b></p>';
  };
  ['#c8l','#c8f','#c8v'].forEach(s=>q(s).oninput=a);['#c8t','#c8s','#c8d'].forEach(s=>q(s).oninput=b);a();b();
},

questions:[
 {id:'chem8-1',src:'模擬會考',q:'一列水波的波長為 2 公尺、頻率為 5 赫茲，則此水波的波速為多少 m/s？',img:'',
  opts:['2.5 m/s','7 m/s','10 m/s','0.4 m/s'],ans:2,
  exp:'波速＝波長×頻率＝2×5＝10 m/s（週期 T＝1÷5＝0.2 s，也可用 λ÷T＝2÷0.2＝10）。'},
 {id:'chem8-2',src:'模擬會考',q:'下列有關波的敘述，何者正確？',img:'',
  opts:['聲波是縱波，介質振動方向與波行進方向平行','光波需要介質才能傳播','波傳遞時，介質會隨波一起前進','縱波的波峰位於疏部的中點'],ans:0,
  exp:'聲波為縱波（疏密波），振動方向與傳播方向平行；光是電磁波，不需介質；波只傳遞能量、不傳遞介質；縱波波峰在密部中點、波谷在疏部中點。'},
 {id:'chem8-3',src:'模擬會考',q:'水波由深水區（波速較快）進入淺水區（波速較慢）時，下列何者正確？',img:'',
  opts:['頻率變小','波長變小，折射線偏向法線','波長不變，折射線偏離法線','週期變大'],ans:1,
  exp:'波進入另一介質時頻率、週期不變。波速變慢，由 V＝λf 知波長變小；快→慢時折射線偏向法線（折射角＜入射角）。'},
 {id:'chem8-4',src:'模擬會考',q:'同一支音叉，第一次輕敲、第二次用力敲，兩次發出聲音的比較，下列何者正確？',img:'',
  opts:['第二次音調較高','第二次響度較大，因為振幅較大','第二次音色不同','第二次聲速較快'],ans:1,
  exp:'用力敲使音叉振幅變大，響度（音量）變大；頻率不變，所以音調不變；音色由波形決定，仍相同；聲速只與介質有關，不變。'},
 {id:'chem8-5',src:'模擬會考',q:'小明向遠處山谷大喊，經 2 秒聽到回聲，若聲速為 340 m/s，則山谷與小明相距約多少公尺？',img:'',
  opts:['170 m','340 m','680 m','1360 m'],ans:1,
  exp:'聲音來回共 2 秒，單程時間為 1 秒，距離 d＝340×2÷2＝340 m。'}
]};


/* ===================== 理化 主題九：光 ===================== */
window.CHEM_PHYS_DATA.chem9 = {
notes: `
<div class="${BC}">
  <h4>一、光的傳播與光速</h4>
  <div class="tblwrap"><table>
   <tr><th>不須介質</th><td>①屬於非力學波（電磁波），遵守反射定律與折射定律　②光速：真空中（<span class="cloze">3×10<sup>8</sup> m/s</span>）＞氣體＞液體＞透光固體</td></tr>
   <tr><th rowspan="2">直進性</th><td>影的形成：光線完全無法到達的區域為<span class="cloze">本影</span>；部分到達的區域為<span class="cloze">半影</span></td></tr>
   <tr><td>針孔成像：①與原物體<b>上下顛倒、左右相反</b>的<b>實像</b>　②針孔與光源<b>愈近</b>或針孔與呈像紙屏<b>愈遠</b>，像愈<b>大</b>　③針孔<b>愈大</b>，像愈<b>模糊</b></td></tr>
   <tr><th>可逆性</th><td>一條光徑的終點，發出反方向的光，此光可沿原路徑回到原起點</td></tr>
  </table></div>
  <svg viewBox="0 0 400 120" class="w-full max-w-md" role="img" aria-label="針孔成像">
   <g font-size="11" fill="currentColor" text-anchor="middle"><path d="M20 90V40" stroke="#3b82f6" stroke-width="3"/><path d="M14 46l6-8 6 8z" fill="#3b82f6"/><text x="20" y="108">物體</text>
    <path d="M170 10V54M170 66V110" stroke="currentColor" stroke-width="3"/><text x="170" y="8">針孔</text>
    <path d="M360 30V80" stroke="#ef4444" stroke-width="3"/><path d="M354 74l6 8 6-8z" fill="#ef4444"/><text x="360" y="108">倒立實像（屏幕）</text>
    <path d="M20 40L360 80M20 90L360 30" stroke="#f59e0b" stroke-width="1.5"/></g></svg>
  <h4>二、光的反射與面鏡：光的反射</h4>
  <div class="tblwrap"><table>
   <tr><th><span class="cloze">單向反射</span></th><th><span class="cloze">漫反射</span></th></tr>
   <tr><td>光線平行射至<b>光滑平面</b>後也互相平行反射</td><td>光線平行射至<b>粗糙面</b>後不再互相平行反射</td></tr>
   <tr><td colspan="2">→ <b>任一條光線均遵守反射定律</b></td></tr>
  </table></div>
  <h4>成像性質</h4>
  <div class="tblwrap"><table>
   <tr><th>影像</th><th>性質</th><th></th><th>眼睛</th><th>屏幕</th></tr>
   <tr><td><span class="cloze">實像</span></td><td>由光線<b>實際匯聚</b>而成的像</td><td><b>倒立</b></td><td>可見</td><td>可成像</td></tr>
   <tr><td><span class="cloze">虛像</span></td><td>沒有實際光線匯聚，由光線<b>反向延伸交會</b>所得的像</td><td><b>正立</b></td><td>可見</td><td>不成像</td></tr>
  </table></div>
  <h4>面鏡成像</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>說明</th><th>成像性質</th><th>應用</th></tr>
   <tr><td><span class="cloze">平面鏡</span></td><td>表面平整，進行單向反射</td><td>①<b>正立相等虛像</b>　②<b>左右相反</b>　③<b>物距＝像距</b>（僅可成虛像）</td><td>潛望鏡、萬花筒</td></tr>
   <tr><td><span class="cloze">凸面鏡</span></td><td>反射光線<b>發散</b>，垂直鏡面光線延原路徑反射回去</td><td><b>正立縮小虛像</b>（視野較廣）</td><td>汽車後視鏡、彎道反射鏡</td></tr>
   <tr><td rowspan="4"><span class="cloze">凹面鏡</span></td><td>平行光</td><td>反射光聚於<b>焦點</b>，成一亮點</td><td>太陽爐、看診額鏡</td></tr>
   <tr><td>焦點上</td><td>反射光平行主軸射出，<b>永不成像</b></td><td>手電筒、車前燈</td></tr>
   <tr><td>焦點內</td><td>反射後光線發散：①<b>正立放大虛像</b>　②成像於<b>鏡後</b></td><td>化妝鏡、口腔鏡</td></tr>
   <tr><td>焦點外</td><td>反射後光線會聚：①<b>倒立實像</b>　②成像於<b>鏡前</b>；f～2f 像放大、2f 像相等、2f 外像縮小</td><td></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、光的折射與透鏡：光的折射</h4>
  <div class="tblwrap"><table>
   <tr><th>傳播介質</th><th>折射線</th><th>折射角</th><th>應用</th></tr>
   <tr><td>快 → 慢</td><td><span class="cloze">偏向</span>法線</td><td>＜入射角</td><td>人看水中魚的位置、裝水的杯底會比實際<b>淺</b></td></tr>
   <tr><td>慢 → 快</td><td><span class="cloze">偏離</span>法線</td><td>＞入射角</td><td>魚看空中鳥的位置比實際<b>高</b></td></tr>
  </table></div>
  <h4>透鏡成像</h4>
  <svg viewBox="0 0 400 170" class="w-full max-w-lg" role="img" aria-label="凸透鏡成像光線圖（物體在 2F 外）">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M10 100H390" stroke="currentColor"/><path d="M200 20Q214 100 200 180Q186 100 200 20Z" fill="#3b82f6" fill-opacity=".2" stroke="#3b82f6"/>
    <g stroke="currentColor"><path d="M140 96v8M260 96v8M80 96v8M320 96v8"/></g><text x="140" y="118">F</text><text x="260" y="118">F</text><text x="80" y="118">2F</text><text x="320" y="118">2F</text>
    <path d="M60 100V60" stroke="#111827" stroke-width="3"/><path d="M54 66l6-8 6 8z" fill="#111827"/><text x="60" y="140">物體</text>
    <path d="M60 60H200L305 130" stroke="#ef4444" stroke-width="1.5" fill="none"/><path d="M60 60L305 130" stroke="#10b981" stroke-width="1.5" fill="none"/>
    <path d="M305 100V130" stroke="#8b5cf6" stroke-width="3"/><path d="M299 124l6 8 6-8z" fill="#8b5cf6"/><text x="305" y="152" fill="#8b5cf6">倒立縮小實像</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th rowspan="2">透鏡種類</th><th colspan="6">凸透鏡（匯聚透鏡）</th><th colspan="2">凹透鏡（發散透鏡）</th></tr>
   <tr><th>物體位置 ∞</th><th>2F 外</th><th>2F 上</th><th>2F～F</th><th>F 上</th><th>F 內</th><th>∞</th><th>鏡前任意位置</th></tr>
   <tr><td>像位置</td><td>異側 F 上</td><td>異側 F～2F</td><td>異側 2F 上</td><td>異側 2F 外</td><td><b>永不成像</b></td><td>同側 物後</td><td>同側 F 上</td><td>同側 F 內、物前</td></tr>
   <tr><td>正倒</td><td>—</td><td>倒立</td><td>倒立</td><td>倒立</td><td>—</td><td>正立</td><td>—</td><td>正立</td></tr>
   <tr><td>大小</td><td>一點</td><td>縮小</td><td>相等</td><td>放大</td><td>—</td><td>放大</td><td>一點</td><td>縮小</td></tr>
   <tr><td>實虛</td><td>實像</td><td>實像</td><td>實像</td><td>實像</td><td>—</td><td>虛像</td><td>虛像</td><td>虛像</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、光學儀器</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>光學工具</th><th>說明</th></tr>
   <tr><td rowspan="3"><span class="cloze">眼睛</span></td><td rowspan="3">凸透鏡（<b>水晶體</b>）</td><td>①瞳孔進光→似<b>光圈</b>　②<b>視網膜</b>上成像（倒立、縮小、實像）→似<b>底片</b>　③<b>睫狀肌</b>→調整水晶體曲度來改變焦距</td></tr>
   <tr><td><span class="cloze">近視眼</span>：成像在視網膜<b>之前</b>，遠物看不清；水晶體焦距過短、眼球徑過長；配戴<span class="cloze">凹透鏡</span></td></tr>
   <tr><td><span class="cloze">遠視眼</span>：成像在視網膜<b>之後</b>，近物看不清；水晶體焦距過長、眼球徑過短；配戴<span class="cloze">凸透鏡</span></td></tr>
   <tr><td><span class="cloze">相機</span></td><td>凸透鏡（相機鏡頭）</td><td>位於 <b>2F 外</b>物體的光線透過鏡頭折射在底片上，產生<b>倒立、縮小、實像</b></td></tr>
   <tr><td rowspan="3"><span class="cloze">複式顯微鏡</span></td><td rowspan="3">兩組凸透鏡（目鏡、物鏡）</td><td>第一次折射：<b>物鏡</b>，物體＝玻片標本，位置 <b>F～2F</b> → 異側<b>倒立放大實像</b></td></tr>
   <tr><td>第二次折射：<b>目鏡</b>，物體＝經物鏡所成實像，位置 <b>F 內</b> → 同側<b>正立放大虛像</b></td></tr>
   <tr><td>→ 第二次成像對玻片標本而言為<span class="cloze">倒立放大虛像</span></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>五、光與顏色：色散</h4>
  <p>太陽光（白光）經三稜鏡折射後，因各色光<b>速率不同</b>、折射角不同，分成紅橙黃綠藍靛紫等色光。</p>
  <svg viewBox="0 0 400 140" class="w-full max-w-md" role="img" aria-label="三稜鏡色散">
   <g font-size="11" fill="currentColor"><polygon points="170,20 130,110 210,110" fill="#94a3b8" fill-opacity=".25" stroke="currentColor"/><path d="M20 78L150 72" stroke="currentColor" stroke-width="3"/><text x="20" y="66">白光</text>
    <path d="M195 74L370 56" stroke="#ef4444" stroke-width="2"/><path d="M195 74L370 68" stroke="#f97316" stroke-width="2"/><path d="M195 74L370 80" stroke="#eab308" stroke-width="2"/><path d="M195 74L370 92" stroke="#22c55e" stroke-width="2"/><path d="M195 74L370 104" stroke="#3b82f6" stroke-width="2"/><path d="M195 74L370 116" stroke="#8b5cf6" stroke-width="2"/>
    <text x="372" y="60" fill="#ef4444">紅</text><text x="372" y="122" fill="#8b5cf6">紫</text><text x="215" y="22" font-size="10">紅光偏折最小；紫光偏折最大</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>色光</th><th>波長</th><th>三稜鏡中波速</th><th>射出三稜鏡的偏離角度</th></tr>
   <tr><td>紅光</td><td><span class="cloze">最長</span></td><td>最大</td><td>最小</td></tr>
   <tr><td>紫光</td><td><span class="cloze">最短</span></td><td>最小</td><td>最大</td></tr>
  </table></div>
  <h4>光與顏色</h4>
  <p>光的三原色：<span class="cloze">紅、綠、藍</span>（紅＋綠＝黃、紅＋藍＝洋紅、綠＋藍＝青、三色＝白）→ 藉由三原色色光不同亮度比例混合，可組成各種色光。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">物體本身顏色</th><th>呈色原理</th><th>物體呈色</th></tr>
   <tr><td rowspan="3">不透明</td><td>白色</td><td>反射所照色光</td><td>與所照色光相同</td></tr>
   <tr><td>黑色</td><td>吸收所照色光</td><td>黑色（無色光反射）</td></tr>
   <tr><td>其他顏色</td><td>只反射該色光（吸收其他色光）</td><td>與可反射色光相同（無該色光照射則呈黑色）</td></tr>
   <tr><td rowspan="2">透明</td><td>無色</td><td colspan="2">透射所照色光</td></tr>
   <tr><td>其他顏色</td><td colspan="2">只透射該色光（吸收其他色光）</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 光是電磁波，<b>不需介質</b>；真空光速最快（3×10⁸ m/s），在透光固體中最慢；光也遵守反射、折射定律，且光路可逆。</li>
 <li class="${TP}">⚠️ <b>本影</b>＝光完全照不到；<b>半影</b>＝部分光照到。</li>
 <li class="${TP}">⚠️ <b>針孔成像</b>：倒立、<b>左右相反</b>的<b>實像</b>；針孔離物<b>越近</b>、離屏<b>越遠</b>，像越大；針孔<b>越大</b>像越模糊（越亮）。</li>
 <li class="${TP}">⚠️ <b>漫反射</b>（粗糙面）看似散亂，但<b>每條光線仍遵守反射定律</b>。</li>
 <li class="${TP}">⚠️ <b>實像</b>＝倒立、光線實際匯聚、可呈現在屏幕；<b>虛像</b>＝正立、反向延伸交會、屏幕上<b>不能</b>成像（兩者眼睛都看得見）。</li>
 <li class="${TP}">⚠️ <b>平面鏡</b>：正立、等大、虛像、<b>左右相反</b>、物距＝像距；<b>凸面鏡</b>：正立縮小虛像、視野廣（後視鏡）。</li>
 <li class="${TP}">⚠️ <b>凹面鏡</b>：焦點外→倒立實像（鏡前）；焦點上→<b>不成像</b>（手電筒）；焦點內→<b>正立放大虛像</b>（鏡後；化妝鏡）；平行光會聚於焦點（太陽爐）。</li>
 <li class="${TP}">⚠️ <b>凸透鏡</b>：2F 外→縮小；2F 上→相等；F～2F→<b>放大</b>實像；<b>F 上不成像</b>；<b>F 內→正立放大虛像</b>（放大鏡）。<b>凹透鏡</b>永遠成正立縮小虛像。</li>
 <li class="${TP}">⚠️ 折射：<b>快→慢偏向法線</b>（折射角小）；水中魚看起來比實際<b>淺</b>、杯底變淺；魚看空中鳥比實際<b>高</b>。</li>
 <li class="${TP}">⚠️ 眼睛：水晶體＝凸透鏡、視網膜＝底片、瞳孔＝光圈。<b>近視</b>：成像在視網膜<b>前</b>→配<b>凹</b>透鏡；<b>遠視</b>：成像在視網膜<b>後</b>→配<b>凸</b>透鏡。</li>
 <li class="${TP}">⚠️ 相機：物體在 <b>2F 外</b>→底片上倒立縮小實像；複式顯微鏡：物鏡（物體在 F～2F）成倒立放大實像，目鏡（物在 F 內）再成放大虛像，最終對標本是<b>倒立放大虛像</b>。</li>
 <li class="${TP}">⚠️ 色散：<b>紅光波長最長、波速最大、偏折最小</b>；<b>紫光波長最短、波速最小、偏折最大</b>。</li>
 <li class="${TP}">⚠️ <b>光的三原色是紅、綠、藍</b>（不是顏料的三原色）；紅綠混合成黃、全部混合成白。</li>
 <li class="${TP}">⚠️ 不透明物體：<b>白色反射全部色光、黑色吸收全部色光</b>；紅色物體只反射紅光，在<b>綠光下呈黑色</b>。透明物體：紅色玻璃紙只<b>透射</b>紅光。</li></ul>`,

lab: `<div class="${BC}"><h4 class="font-bold mb-1">🔍 面鏡與透鏡成像位置判斷器</h4>
 <p class="text-sm opacity-70 mb-2">依講義成像規則判斷，下方另附數值（1/f＝1/u＋1/v，屬進階參考）與簡圖。</p>
 <div class="grid grid-cols-3 gap-2 text-sm max-w-xl">
  <label>光學元件<select id="c9t" class="${IN}"><option value="cx">凸透鏡</option><option value="cv">凹透鏡</option><option value="pm">平面鏡</option><option value="vm">凸面鏡</option><option value="cm">凹面鏡</option></select></label>
  <label>焦距 f（cm）<input id="c9f" type="number" min="1" step="any" value="10" class="${IN}"></label>
  <label>物距 u（cm）<input id="c9u" type="number" min="1" step="any" value="30" class="${IN}"></label></div>
 <div id="c9o" class="mt-3 text-sm space-y-1"></div>
 <svg id="c9g" viewBox="0 0 400 150" class="w-full max-w-lg mt-2 rounded border border-slate-300 dark:border-slate-600"></svg></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100;
  const same=(a,b)=>Math.abs(a-b)<1e-9;
  const a=()=>{
    const t=q('#c9t').value,F=+q('#c9f').value||1,u=+q('#c9u').value||1;
    let d='',v=null;
    if(t==='cx'||t==='cm'){
      const mir=t==='cm',nm=mir?'凹面鏡':'凸透鏡',side=mir?'鏡前':'異側',rg=u>2*F?'2F 外':same(u,2*F)?'2F 上':same(u,F)?'F 上':u>F?'F～2F':'F 內';
      if(same(u,F))d='物體在 F 上 → <b>'+(mir?'反射光平行主軸射出，永不成像':'折射光平行射出，永不成像')+'</b>';
      else if(u<F)d='物體在 F 內 → <b>正立放大虛像</b>，成像於<b>'+(mir?'鏡後':'同側（物後）')+'</b>';
      else if(u>2*F)d='物體在 2F 外 → <b>倒立縮小實像</b>，'+side+' F～2F 之間';
      else if(same(u,2*F))d='物體在 2F 上 → <b>倒立相等實像</b>，'+side+' 2F 上';
      else d='物體在 F～2F → <b>倒立放大實像</b>，'+side+' 2F 外';
      d='【'+nm+'】物距落在「'+rg+'」：'+d;
      if(!same(u,F))v=1/(1/F-1/u);
    }else if(t==='cv'){d='【凹透鏡】任意物距 → <b>正立縮小虛像</b>，同側 F 內、物前';v=1/(-1/F-1/u)}
    else if(t==='vm'){d='【凸面鏡】任意物距 → <b>正立縮小虛像</b>（視野廣），成像於鏡後';v=1/(-1/F-1/u)}
    else{d='【平面鏡】<b>正立相等虛像</b>、左右相反，<b>物距＝像距</b>（像在鏡後）';v=-u}
    let num='';
    if(v!==null){const m=-v/u;num='<p>參考數值：像距 v ≈ '+r(Math.abs(v))+' cm（'+(v>0?'實像':'虛像')+'）；放大率 |m| ≈ '+r(Math.abs(m))+'（'+(Math.abs(m)>1.0001?'放大':same(Math.round(Math.abs(m)*1e6)/1e6,1)?'相等':'縮小')+'）</p>'}
    q('#c9o').innerHTML='<p>'+d+'</p>'+num;
    // 簡圖
    const mirror=(t==='cm'||t==='vm'||t==='pm'),s=Math.min(3,150/Math.max(u,v===null?0:Math.abs(v),2*F)),X=200;
    const ox=X-u*s,ix=v===null?null:(mirror?X-v*s:X+v*s);
    let g='<path d="M5 75H395" stroke="currentColor"/>';
    if(mirror)g+='<path d="M'+X+' 20V130" stroke="currentColor" stroke-width="3"/><path d="M'+X+' 20h8M'+X+' 130h8M'+X+' 45h6M'+X+' 105h6" stroke="currentColor"/>';
    else g+='<path d="M'+X+' 15Q'+(t==='cx'?X+14:X-14)+' 75 '+X+' 135Q'+(t==='cx'?X-14:X+14)+' 75 '+X+' 15Z" fill="#3b82f6" fill-opacity=".2" stroke="#3b82f6"/>';
    if(t!=='pm'){const fx=mirror?[X-F*s]:[X-F*s,X+F*s];fx.forEach(x=>{g+='<path d="M'+x+' 71v8" stroke="currentColor"/><text x="'+(x-3)+'" y="92" font-size="10" fill="currentColor">F</text>'})}
    const oh=Math.min(40,30);g+='<path d="M'+ox+' 75V'+(75-oh)+'" stroke="#111827" stroke-width="3"/><text x="'+(ox-8)+'" y="'+(75-oh-4)+'" font-size="10" fill="currentColor">物</text>';
    if(ix!==null&&isFinite(ix)){const m=-v/u,ih=Math.max(-60,Math.min(60,oh*m));g+='<path d="M'+ix+' 75V'+(75-ih)+'" stroke="#8b5cf6" stroke-width="3"'+(v<0?' stroke-dasharray="4"':'')+'/><text x="'+(ix-8)+'" y="'+(ih>0?75-ih-4:75-ih+12)+'" font-size="10" fill="#8b5cf6">像</text>'}
    q('#c9g').innerHTML=g;
  };
  ['#c9t','#c9f','#c9u'].forEach(s=>{q(s).oninput=a;q(s).onchange=a});a();
},

questions:[
 {id:'chem9-1',src:'模擬會考',q:'下列有關針孔成像的敘述，何者正確？',img:'',
  opts:['所成的像是正立的虛像','所成的像上下顛倒、左右相反，且為實像','針孔越大，像越清晰','針孔離光源越遠，像越大'],ans:1,
  exp:'針孔成像是光直進形成的倒立（上下顛倒、左右相反）實像；針孔越大像越模糊；針孔離物越近（或離屏越遠）像越大。'},
 {id:'chem9-2',src:'模擬會考',q:'汽車的右後視鏡常使用凸面鏡，主要原因為何？',img:'',
  opts:['成倒立放大實像，便於看清後車','成正立縮小虛像，視野較廣','成正立等大虛像，不會失真','可使平行光聚於一點'],ans:1,
  exp:'凸面鏡使光線發散，成正立縮小虛像，視野範圍較廣，適合作汽車後視鏡與彎道反射鏡。'},
 {id:'chem9-3',src:'模擬會考',q:'物體放在凸透鏡的 2F 與 F 之間，所成的像為何？',img:'',
  opts:['倒立縮小實像','倒立放大實像','正立放大虛像','不成像'],ans:1,
  exp:'凸透鏡成像：物在 2F 外→倒立縮小實像；2F 上→倒立相等實像；F～2F→倒立放大實像（像在另一側 2F 外）；F 上不成像；F 內→正立放大虛像。'},
 {id:'chem9-4',src:'模擬會考',q:'有關近視眼的敘述，下列何者正確？',img:'',
  opts:['遠物成像在視網膜後方，應配戴凸透鏡','遠物成像在視網膜前方，應配戴凹透鏡','近物成像在視網膜前方，應配戴凹透鏡','水晶體焦距過長，應配戴凹透鏡'],ans:1,
  exp:'近視眼的水晶體焦距過短（或眼球過長），遠物的像落在視網膜之前，遠物看不清，須配戴凹透鏡（發散）矯正。'},
 {id:'chem9-5',src:'模擬會考',q:'在僅有綠色光的暗室中，觀察一個紅色的不透明球，球會呈現什麼顏色？',img:'',
  opts:['紅色','綠色','黑色','白色'],ans:2,
  exp:'紅色不透明物體只反射紅光、吸收其他色光。綠光照射時被吸收，沒有色光反射，物體呈黑色。'}
]};


/* ===================== 理化 主題十：溫度與熱 ===================== */
window.CHEM_PHYS_DATA.chem10 = {
notes: `
<div class="${BC}">
  <h4>一、溫度計</h4>
  <div class="tblwrap"><table>
   <tr><th>水銀溫度計</th><th>酒精溫度計</th><th>液晶溫度計</th><th>額溫槍、耳溫槍</th></tr>
   <tr><td colspan="2">利用物質<span class="cloze">體積隨溫度縮脹</span>的特性</td><td>利用液晶隨溫度<b>變色</b>而測量溫度</td><td>檢測<span class="cloze">紅外線輻射</span>強度</td></tr>
   <tr><td>適合測<b>高溫</b></td><td>適合測<b>低溫</b></td><td></td><td></td></tr>
  </table></div>
  <h4>溫標（溫度上的單位刻度）</h4>
  <svg viewBox="0 0 420 170" class="w-full max-w-lg" role="img" aria-label="三種溫標的熔點與沸點">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    ${[['攝氏 ℃','100','0','#ef4444'],['華氏 ℉','212','32','#3b82f6'],['絕對溫標 K','373.15','273.15','#10b981']].map(function(s,i){var x=70+i*140;return '<rect x="'+(x-9)+'" y="20" width="18" height="110" rx="9" fill="'+s[3]+'" fill-opacity=".25" stroke="'+s[3]+'"/><text x="'+x+'" y="14">'+s[0]+'</text><text x="'+(x+38)+'" y="34">'+s[1]+'（沸點）</text><text x="'+(x+38)+'" y="130">'+s[2]+'（熔點）</text>'}).join('')}
    <path d="M70 24H350M70 126H350" stroke="currentColor" stroke-dasharray="3" stroke-opacity=".5"/><text x="210" y="152" font-size="10">1 atm 下，水的沸點與冰的熔點</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>常用溫標（1 atm 下）</th><th>熔點</th><th>沸點</th></tr>
   <tr><td>攝氏（℃）</td><td>0</td><td>100</td></tr>
   <tr><td>華氏（℉）</td><td>32</td><td>212</td></tr>
   <tr><td>絕對溫標（K）</td><td>273.15</td><td>373.15</td></tr>
  </table></div>
  <p><b>換算式</b>：(A 溫標某溫 － A 的熔點) ÷ (A 的沸點 － A 的熔點) ＝ (B 溫標某溫 － B 的熔點) ÷ (B 的沸點 － B 的熔點)　→　<span class="cloze">C ＝ 5/9 (F － 32)</span>；<span class="cloze">F ＝ 9/5 C ＋ 32</span>；K ＝ C ＋ 273.15。</p>
</div>

<div class="${BC}">
  <h4>二、熱與比熱</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">熱（ΔH）</th></tr>
   <tr><td><span class="cloze">熱能</span></td><td>從<b>高溫流向低溫</b>的能量；單位<b>卡（cal）</b>：使 1 g 水發生 1℃ 變化所需的熱為 1 卡</td></tr>
   <tr><td><span class="cloze">熱量</span></td><td>流通熱能的多寡；1 大卡（kcal）＝1000 卡；<b>1 卡＝4.18 焦耳（J）</b></td></tr>
   <tr><td><span class="cloze">比熱 S</span></td><td>使 <b>1 克</b>物質上升 <b>1℃</b> 所需的熱量；單位 cal/g‑℃。比熱<b>大</b>的物質溫度不易升降；比熱<b>小</b>的容易升降。<b>水的比熱 ＝ 1 cal/g‑℃</b>（比大多數物質大）</td></tr>
  </table></div>
  <h4>熱能流動與溫度變化（ΔT）</h4>
  <div class="tblwrap"><table>
   <tr><th>吸熱</th><th>放熱</th></tr>
   <tr><td>熱能流入物體，<b>可能</b>使溫度上升（也可能溫度不變而發生<b>熔化或汽化</b>）→ 物體溫度<b>上升必吸熱</b>造成</td><td>熱能流出物體，<b>可能</b>使溫度下降（也可能溫度不變而發生<b>凝結或凝固</b>）→ 物體溫度<b>下降必放熱</b>造成</td></tr>
   <tr><th>關係式</th><th>熱平衡</th></tr>
   <tr><td><span class="cloze">ΔH ＝ m × S × ΔT</span><br>熱量（cal）＝質量（g）× 比熱（cal/g‑℃）× 溫度變化（℃）</td><td>發生熱能流動的物體<b>彼此溫度均相同</b>時，稱「熱平衡」</td></tr>
   <tr><th colspan="2">分析原則</th></tr>
   <tr><td colspan="2">①高溫物體放熱、低溫物體吸熱　②達熱平衡時，所有物體<b>溫度相等</b>　③流動熱能總值不變：<span class="cloze">無熱能散失 ΔH<sub>放</sub> ＝ ΔH<sub>吸</sub></span>；有熱能散失 ΔH<sub>放</sub> ＝ ΔH<sub>吸</sub> ＋ H<sub>散失</sub></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、熱對物質的影響</h4>
  <svg viewBox="0 0 440 150" class="w-full max-w-xl" role="img" aria-label="三態變化與吸放熱">
   <defs><marker id="c10ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <rect x="10" y="60" width="80" height="30" rx="8" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><text x="50" y="80">固體</text>
    <rect x="180" y="60" width="80" height="30" rx="8" fill="#10b981" fill-opacity=".25" stroke="#10b981"/><text x="220" y="80">液體</text>
    <rect x="350" y="60" width="80" height="30" rx="8" fill="#f59e0b" fill-opacity=".3" stroke="#f59e0b"/><text x="390" y="80">氣體</text>
    <g stroke="currentColor" stroke-width="1.5" fill="none" marker-end="url(#c10ar)"><path d="M92 68H176"/><path d="M178 84H94"/><path d="M262 68H346"/><path d="M348 84H264"/><path d="M50 58Q220 -10 388 56"/><path d="M390 92Q220 160 52 94"/></g>
    <text x="134" y="62" fill="#ef4444">熔化（吸熱）</text><text x="134" y="102" fill="#3b82f6">凝固（放熱）</text><text x="304" y="62" fill="#ef4444">汽化（吸熱）</text><text x="304" y="102" fill="#3b82f6">凝結（放熱）</text><text x="220" y="14" fill="#ef4444">昇華（吸熱）</text><text x="220" y="150" fill="#3b82f6">凝華（放熱）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>變化類型</th><th>熱能造成影響</th><th>舉例</th></tr>
   <tr><td>物理變化</td><td>物質本質不變、調整粒子自由度</td><td>體積脹縮、溫度升降、三態變化</td></tr>
   <tr><td>化學變化</td><td>造成原子重新排列，產生新物質</td><td>生食煮熟、物質變色（見下）</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>加熱／加水的變色反應</th><th>顏色</th></tr>
   <tr><td>含水硫酸銅晶體 ＋ 熱 → 無水硫酸銅粉末 ＋ 水蒸氣</td><td>藍色 → 白色</td></tr>
   <tr><td>無水硫酸銅 ＋ 水 → 硫酸銅溶液 ＋ 熱</td><td>白色 → 藍色</td></tr>
   <tr><td>含水氯化亞鈷 ＋ 熱 → 無水氯化亞鈷 ＋ 水蒸氣</td><td>粉紅色 → 藍色</td></tr>
   <tr><td>無水氯化亞鈷 ＋ 水 → 含水氯化亞鈷 ＋ 熱</td><td>藍色 → 粉紅色</td></tr>
  </table></div>
  <h4>熱脹冷縮現象</h4>
  <p>熱漲冷縮的程度：<span class="cloze">氣體 ＞ 液體 ＞ 固體</span>；應用：雙金屬片開關、鐵軌銜接處預留空隙、U 型輸油管。→ <span class="cloze">4℃ 的水熱脹冷也脹</span>（4℃ 水密度最大、體積最小，升溫或降溫體積皆膨脹）。</p>
</div>

<div class="${BC}">
  <h4>四、熱的傳播</h4>
  <div class="tblwrap"><table>
   <tr><th>方式</th><th><span class="cloze">傳導</span></th><th><span class="cloze">對流</span></th><th><span class="cloze">輻射</span></th></tr>
   <tr><td>定義</td><td>熱經由物體<b>接觸</b>，熱量由高溫傳遞至低溫</td><td>熱量藉由<b>物質流動</b>來傳播</td><td>熱<b>不需要介質</b>，直接由熱源發散出去</td></tr>
   <tr><td>特性</td><td>①<b>固體</b>主傳熱方式　②金屬導熱性佳　③氣體熱傳導效果差</td><td><b>氣體、液體</b>主要的傳熱方式：底部體積受熱膨脹、密度變小，向上流動；上層密度較大而向下流動</td><td>①不易吸、放輻射熱：<b>白（淺）色、表面光滑</b>　②容易吸、放輻射熱：<b>深色、表面粗糙</b></td></tr>
   <tr><td>舉例</td><td>①炒鍋用金屬鍋面、木頭把手　②蓬鬆棉被、飛機雙層玻璃以<b>空氣</b>保熱、隔冷</td><td>①煙囪設計（壁爐在低、囪口在高處）　②冷氣裝高處、暖爐裝低處（熱流上升、冷流下降）</td><td>①太陽將熱傳至地球　②夏天穿淡色衣服減少吸收輻射熱　③瓦斯儲氣槽漆成白色，減少吸熱</td></tr>
  </table></div>
  <h4>保溫瓶及悶燒鍋</h4>
  <p><b>設計原理</b>：儘量<b>阻斷熱傳播途徑</b>，達到保持溫度（延緩溫度變化）的目的。</p>
  <div class="tblwrap"><table>
   <tr><th>構造</th><th>減少熱傳播方式</th></tr>
   <tr><td>真空夾層的外鍋</td><td><span class="cloze">傳導、對流</span></td></tr>
   <tr><td>塑膠蓋</td><td><span class="cloze">傳導</span></td></tr>
   <tr><td>外部顏色淺、內部光滑的鏡面</td><td><span class="cloze">輻射</span></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 水銀溫度計適合測<b>高溫</b>、酒精溫度計適合測<b>低溫</b>；額溫槍、耳溫槍檢測的是<b>紅外線輻射</b>強度；液晶溫度計靠變色。</li>
 <li class="${TP}">⚠️ 溫標：水的沸點與冰的熔點——℃：100／0；℉：212／32；K：373.15／273.15。<b>C＝5/9(F－32)</b>、F＝9/5C＋32、K＝C＋273.15。（不要把 5/9 和 9/5 弄反）</li>
 <li class="${TP}">⚠️ <b>熱能從高溫流向低溫</b>；熱量單位卡（cal）、1 kcal＝1000 cal、<b>1 cal＝4.18 J</b>；食物的「大卡」＝kcal。</li>
 <li class="${TP}">⚠️ <b>比熱</b>＝1 克物質升高 1℃ 所需熱量；<b>比熱大→溫度不易變化</b>；水的比熱 1 cal/g‑℃ 比大多數物質大（故海邊日夜溫差小）。吸收相同熱量時，質量相同、比熱小者溫度上升較多。</li>
 <li class="${TP}">⚠️ <b>ΔH＝m×S×ΔT</b>（cal＝g×cal/g‑℃×℃）；<b>溫度上升必吸熱，但吸熱不一定溫度上升</b>（熔化、汽化時溫度不變）。</li>
 <li class="${TP}">⚠️ <b>熱平衡</b>＝彼此<b>溫度相同</b>（不是熱量相同）；無散失時 ΔH放＝ΔH吸；有散失時 ΔH放＝ΔH吸＋H散失。</li>
 <li class="${TP}">⚠️ 三態變化：<b>熔化、汽化、昇華吸熱</b>；<b>凝固、凝結、凝華放熱</b>；蒸發、融雪吸熱；成雲、降雪放熱。</li>
 <li class="${TP}">⚠️ 熱脹冷縮：<b>氣＞液＞固</b>；<b>4℃ 的水熱脹冷也脹</b>（4℃ 密度最大、體積最小）。</li>
 <li class="${TP}">⚠️ 變色：含水硫酸銅<b>藍→（加熱）白</b>，遇水回藍；含水氯化亞鈷<b>粉紅→（加熱）藍</b>，遇水回粉紅（常用來檢驗水）。</li>
 <li class="${TP}">⚠️ <b>傳導</b>：固體、金屬導熱佳；<b>對流</b>：氣體、液體（熱上冷下，冷氣裝高處、暖爐裝低處）；<b>輻射</b>：不需介質（太陽→地球）。空氣導熱差，棉被與雙層玻璃靠空氣保溫。</li>
 <li class="${TP}">⚠️ 淺色、光滑表面<b>不易</b>吸收與放出輻射熱；深色、粗糙表面<b>容易</b>吸放輻射熱。</li>
 <li class="${TP}">⚠️ 保溫瓶：真空夾層擋<b>傳導與對流</b>、塑膠蓋擋<b>傳導</b>、淺色鏡面擋<b>輻射</b>。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🌡️ 溫標換算器</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>溫度值<input id="c10v" type="number" step="any" value="68" class="${IN}"></label>
   <label>單位<select id="c10u" class="${IN}"><option value="c">攝氏 ℃</option><option value="f" selected>華氏 ℉</option><option value="k">絕對溫標 K</option></select></label></div>
  <div id="c10o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🔥 ΔH＝m×S×ΔT 與熱平衡</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>物體甲 質量 g<input id="c10m1" type="number" min="0" step="any" value="200" class="${IN}"></label>
   <label>比熱 S<input id="c10s1" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>初溫 ℃<input id="c10t1" type="number" step="any" value="20" class="${IN}"></label>
   <label>物體乙 質量 g<input id="c10m2" type="number" min="0" step="any" value="100" class="${IN}"></label>
   <label>比熱 S<input id="c10s2" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>初溫 ℃<input id="c10t2" type="number" step="any" value="80" class="${IN}"></label>
   <label class="col-span-3">常見比熱（填入乙的 S）<select id="c10p" class="${IN}"><option value="">— 選擇 —</option><option value="1">水 1.00</option><option value="0.58">酒精 約 0.58</option><option value="0.22">鋁 約 0.22</option><option value="0.11">鐵 約 0.11</option><option value="0.093">銅 約 0.093</option></select></label>
   <label class="col-span-3">熱量散失（占放熱的 %）<input id="c10l" type="number" min="0" max="99" step="any" value="0" class="${IN}"></label></div>
  <div id="c10r" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const v=+q('#c10v').value||0,u=q('#c10u').value;
    const C=u==='c'?v:u==='f'?5/9*(v-32):v-273.15;
    q('#c10o').innerHTML='<p>攝氏 = <b>'+r(C)+' ℃</b></p><p>華氏 = 9/5×'+r(C)+'＋32 = <b>'+r(9/5*C+32)+' ℉</b></p><p>絕對溫標 = '+r(C)+'＋273.15 = <b>'+r(C+273.15)+' K</b></p>'+(C<-273.15?'<p class="text-rose-600">低於絕對零度，不可能存在</p>':'');
  };
  const b=()=>{
    const m1=n('#c10m1'),s1=n('#c10s1'),t1=n('#c10t1'),m2=n('#c10m2'),s2=n('#c10s2'),t2=n('#c10t2'),p=Math.min(0.99,n('#c10l')/100);
    const o=q('#c10r'),C1=m1*s1,C2=m2*s2;
    if(C1+C2===0){o.textContent='請輸入質量與比熱';return}
    let hot,cold,Ch,Cc,Th,Tc;
    if(t1>=t2){hot='甲';cold='乙';Ch=C1;Cc=C2;Th=t1;Tc=t2}else{hot='乙';cold='甲';Ch=C2;Cc=C1;Th=t2;Tc=t1}
    const Te=((1-p)*Ch*Th+Cc*Tc)/((1-p)*Ch+Cc),rel=Ch*(Th-Te),abs=Cc*(Te-Tc);
    o.innerHTML='<p>甲的熱容量 mS = '+r(C1)+' cal/℃；乙 = '+r(C2)+' cal/℃</p><p>達熱平衡溫度 ≈ <b>'+r(Te)+' ℃</b>（'+hot+'放熱、'+cold+'吸熱）</p><p>ΔH放 = '+r(rel)+' cal；ΔH吸 = '+r(abs)+' cal；散失 = '+r(rel-abs)+' cal'+(p===0?'（無散失：ΔH放＝ΔH吸）':'')+'</p><p class="opacity-70">1 cal = 4.18 J → ΔH放 ≈ '+r(rel*4.18)+' J</p>';
  };
  q('#c10p').onchange=e=>{if(e.target.value){q('#c10s2').value=e.target.value;b()}};
  ['#c10v','#c10u'].forEach(s=>{q(s).oninput=a;q(s).onchange=a});
  ['#c10m1','#c10s1','#c10t1','#c10m2','#c10s2','#c10t2','#c10l'].forEach(s=>q(s).oninput=b);
  a();b();
},

questions:[
 {id:'chem10-1',src:'模擬會考',q:'某天氣溫為華氏 68 度（℉），換算成攝氏溫度約為多少 ℃？',img:'',
  opts:['10 ℃','20 ℃','30 ℃','40 ℃'],ans:1,
  exp:'C＝5/9×(F－32)＝5/9×(68－32)＝5/9×36＝20 ℃。'},
 {id:'chem10-2',src:'模擬會考',q:'質量相同的水（比熱 1 cal/g‑℃）與鐵（比熱約 0.11 cal/g‑℃），吸收相同的熱量後，下列敘述何者正確？',img:'',
  opts:['水的溫度上升較多','鐵的溫度上升較多','兩者溫度上升相同','兩者溫度都不變'],ans:1,
  exp:'ΔH＝m×S×ΔT，ΔH、m 相同時 ΔT 與比熱 S 成反比。鐵比熱小，溫度上升較多；水比熱大，溫度不易改變。'},
 {id:'chem10-3',src:'模擬會考',q:'將 200 g、20℃ 的水與 100 g、80℃ 的水混合（不計熱量散失），達熱平衡時水溫為多少 ℃？',img:'',
  opts:['30 ℃','40 ℃','50 ℃','60 ℃'],ans:1,
  exp:'設平衡溫度為 T：放熱＝吸熱，100×1×(80－T)＝200×1×(T－20)，8000－100T＝200T－4000，300T＝12000，T＝40 ℃。'},
 {id:'chem10-4',src:'模擬會考',q:'下列哪一種現象或設計，主要是利用「對流」原理？',img:'',
  opts:['炒鍋使用金屬鍋面、木頭把手','夏天穿淺色衣服較涼爽','冷氣機裝設在牆壁的高處','太陽的熱傳到地球'],ans:2,
  exp:'冷空氣密度大會下沉、暖空氣上升，冷氣裝在高處能使冷空氣下沉形成對流。炒鍋是傳導；淺色衣服與太陽傳熱是輻射。'},
 {id:'chem10-5',src:'模擬會考',q:'下列哪一種變化過程「會放出熱量」？',img:'',
  opts:['冰融化成水','水蒸發成水蒸氣','水蒸氣凝結成水','乾冰昇華成二氧化碳氣體'],ans:2,
  exp:'熔化、汽化（蒸發）、昇華都吸熱；凝結、凝固、凝華放熱。水蒸氣凝結成水放出熱量。'}
]};

/* ===================== 理化 主題十一：基礎力學 ===================== */
window.CHEM_PHYS_DATA.chem11 = {
notes: `
<div class="${BC}">
  <h4>一、力的基本認識</h4>
  <div class="tblwrap"><table>
   <tr><th>項目</th><th>內容</th></tr>
   <tr><td>力的效應</td><td>①使物體產生<b>形變</b>（伸長、壓縮、彎曲、扭曲等外形變化）　②使物體<b>運動狀態改變</b>（改變運動的<b>快慢、方向</b>）</td></tr>
   <tr><td>力的種類</td><td><span class="cloze">接觸力</span>：施、受力者需接觸才有效應，例：摩擦力、浮力；<span class="cloze">非接觸力（超距力）</span>：不需接觸，例：萬有引力、靜電力、磁力</td></tr>
   <tr><td>力的單位</td><td>重力單位：公斤重 kgw、公克重 gw；絕對單位：牛頓 N、達因 dyne。換算：<span class="cloze">1 kgw ＝ 9.8 N</span>、<span class="cloze">1 gw ＝ 980 dyne</span></td></tr>
   <tr><td>力的描述（圖示）</td><td>大小 → <b>線段長短</b>；方向 → <b>箭頭指向</b>；作用點 → <b>線段起點</b></td></tr>
  </table></div>

  <h4>力的合成與分解</h4>
  <p><b>合力</b>：物體同時受多個力作用時，表現的受力效果與僅受某一個力作用時相同，這個力稱為原本多個力的「合力」。</p>
  <svg viewBox="0 0 440 150" class="w-full max-w-xl" role="img" aria-label="兩力合成：同向相加、反向相減、夾角用平行四邊形">
   <defs>
    <marker id="c11ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker>
    <marker id="c11rd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor">
    <g stroke="currentColor" stroke-opacity=".5" stroke-dasharray="4" fill="none"><path d="M130 120L190 60"/><path d="M90 60L190 60"/></g>
    <g stroke="#3b82f6" stroke-width="2" fill="none"><path d="M30 120H128" marker-end="url(#c11ar)"/><path d="M30 120L88 62" marker-end="url(#c11ar)"/></g>
    <path d="M30 120L188 62" stroke="#ef4444" stroke-width="2.4" fill="none" marker-end="url(#c11rd)"/>
    <text x="80" y="136">F₁</text><text x="46" y="84">F₂</text><text x="128" y="78" fill="#ef4444">F合</text>
    <g text-anchor="start">
     <text x="240" y="40">同向相加：3 ＋ 5 ＝ 8</text>
     <text x="240" y="62">反向相減：5 － 3 ＝ 2</text>
     <text x="240" y="84">夾角 0°～180°：畫平行四邊形求合力</text>
     <text x="240" y="112" fill="#ef4444">|F₁－F₂| ≤ F合 ≤ F₁＋F₂</text></g></g></svg>
  <div class="tblwrap"><table>
   <tr><th>力平衡</th><td>物體所受<b>合力為 0</b>：原本靜止者<b>持續靜止</b>，原本運動者<b>維持等速度運動</b></td></tr>
   <tr><th>兩力靜力平衡條件</th><td><span class="cloze">①大小相等　②方向相反　③作用在同一物體同一直線上</span></td></tr>
   <tr><th>力的分解</th><td>構成合力的各力稱「分力」；利用合成原則倒推，一個力可拆成<b>無限多種</b>分力；為方便分析，通常沿<b>平行與垂直接觸面</b>方向分解</td></tr>
  </table></div>

  <h4>力的測量：彈簧與虎克定律</h4>
  <svg viewBox="0 0 260 150" class="w-full max-w-sm" role="img" aria-label="彈簧伸長量與外力關係圖">
   <g font-size="11" fill="currentColor">
    <path d="M40 12V130H240" stroke="currentColor" fill="none"/>
    <path d="M40 130L130 50" stroke="#ef4444" stroke-width="2" fill="none"/>
    <path d="M130 50Q170 30 222 28" stroke="#ef4444" stroke-width="2" stroke-dasharray="5" fill="none"/>
    <path d="M130 50V130" stroke="currentColor" stroke-dasharray="3" stroke-opacity=".6"/>
    <text x="40" y="9" text-anchor="start">伸長量 Δℓ</text><text x="240" y="146" text-anchor="end">外力 F</text>
    <text x="130" y="144">彈性限度</text><text x="150" y="108" text-anchor="start">彈性限度內 F ∝ Δℓ</text></g></svg>
  <p><b>虎克定律</b>：彈簧在<span class="cloze">彈性限度內</span>，所承受的<b>外力與伸長量成正比</b>：<span class="cloze">F₁／F₂ ＝ Δℓ₁／Δℓ₂</span>；伸長量 Δℓ ＝ <span class="cloze">全長 ℓ － 原長 ℓ₀</span>。</p>
</div>

<div class="${BC}">
  <h4>二、摩擦力（f）</h4>
  <svg viewBox="0 0 260 150" class="w-full max-w-sm" role="img" aria-label="摩擦力與外力關係圖">
   <g font-size="11" fill="currentColor">
    <path d="M40 12V130H240" stroke="currentColor" fill="none"/>
    <path d="M40 130L120 50V76H232" stroke="#ef4444" stroke-width="2" fill="none"/>
    <path d="M40 50H120" stroke="currentColor" stroke-dasharray="3" stroke-opacity=".6"/>
    <text x="40" y="9" text-anchor="start">摩擦力 f</text><text x="240" y="146" text-anchor="end">外力 F</text>
    <text x="46" y="44" text-anchor="start">最大靜摩擦力</text>
    <text x="150" y="68" text-anchor="start">動摩擦力（定值）</text>
    <text x="74" y="118" text-anchor="start">靜摩擦力 ＝ 外力</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>靜摩擦力</th><td>物體受力仍<b>靜止不動</b>，與外力大小<b>相等</b></td></tr>
   <tr><th>最大靜摩擦力</th><td>物體<b>恰可運動</b>時，靜摩擦力的最大值</td></tr>
   <tr><th>動摩擦力</th><td>物體<b>運動時</b>所受的摩擦力，<b>小於最大靜摩擦力</b>的定值</td></tr>
   <tr><th>影響因素</th><td>①<b>接觸面性質</b>：愈粗糙摩擦力愈大、愈光滑愈小　②接觸面所受<b>垂直正向力 N</b>：<span class="cloze">f₁／N₁ ＝ f₂／N₂</span>（成正比）</td></tr>
   <tr><th>生活應用</th><td>需要：行走、握取；<b>增加</b>：車胎紋路、釘鞋；<b>減少</b>：以滾動代替滑動、流線設計、添加潤滑劑</td></tr>
  </table></div>
  <p>→ 摩擦力方向與<span class="cloze">相對運動趨勢方向相反</span>。</p>
</div>

<div class="${BC}">
  <h4>三、萬有引力</h4>
  <p>牛頓提出：凡具有質量的物體間，都存在彼此互相吸引的力量。大小與兩物體<b>質量乘積成正比</b>、與<b>距離平方成反比</b>：<span class="cloze">F ＝ G M m ／ R²</span>（G：萬有引力常數；M、m：兩物體質量；R：兩物體距離）。</p>
  <p><b>特性</b>：對互相吸引的兩物體是<span class="cloze">等大反向</span>的（作用力與反作用力）。例：距離變為 2 倍 → 引力變為 1/4。</p>
</div>

<div class="${BC}">
  <h4>四、浮力（B）</h4>
  <p><b>定義</b>：物體因<b>排開流體</b>（液體、氣體）所得到的<b>向上</b>作用力；常用單位 gw、kgw。</p>
  <svg viewBox="0 0 440 190" class="w-full max-w-xl" role="img" aria-label="浮體、懸浮、沉體的受力比較">
   <defs>
    <marker id="c11bg" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#10b981"/></marker>
    <marker id="c11br" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    ${[[10,42,'浮體：D物＜D液','B ＝ W物',32,32],[155,70,'液中懸浮：D物＝D液','B ＝ W物',32,32],[300,102,'沉體：D物＞D液','B ＜ W物',20,34]].map(function(c){var x=c[0],cx=x+60,y=c[1],cy=y+18;return '<rect x="'+x+'" y="30" width="120" height="110" fill="none" stroke="currentColor"/><rect x="'+x+'" y="56" width="120" height="84" fill="#3b82f6" fill-opacity=".18"/><rect x="'+(cx-20)+'" y="'+y+'" width="40" height="36" fill="#a8a29e" fill-opacity=".7" stroke="currentColor"/><path d="M'+cx+' '+cy+'V'+(cy-c[4])+'" stroke="#10b981" stroke-width="2.4" marker-end="url(#c11bg)"/><path d="M'+cx+' '+cy+'V'+(cy+c[5])+'" stroke="#ef4444" stroke-width="2.4" marker-end="url(#c11br)"/><text x="'+cx+'" y="164">'+c[2]+'</text><text x="'+cx+'" y="180">'+c[3]+'</text>'}).join('')}
    <text x="220" y="14"><tspan fill="#10b981">綠：浮力 B（向上）</tspan>　<tspan fill="#ef4444">紅：重力 W（向下）</tspan></text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>狀態</th><th>浮體</th><th>液面下可隨處靜止</th><th>沉體</th></tr>
   <tr><td>密度</td><td>D物 ＜ D液</td><td>D物 ＝ D液</td><td>D物 ＞ D液</td></tr>
   <tr><td>浮力</td><td colspan="2">B ＝ W物（靜止，合力＝0）</td><td>B ＝ V物 × D液 ＜ W物</td></tr>
  </table></div>
  <p>①<span class="cloze">B ＝ 物體在空氣中重 － 物體在液中重</span>（物體在液體中所減輕的重量）</p>
  <p>②<span class="cloze">B ＝ 排開液體的重量（阿基米得原理）</span> ＝ V排開液 × D液 ＝ <b>物體在液面下的體積 × 液體密度</b></p>
  <p><b>應用</b>：魚利用魚鰾調整整體密度以控制沉浮；熱氣球、天燈的氣體浮力大於重量故上飄。</p>
</div>

<div class="${BC}">
  <h4>五、壓力（P）</h4>
  <div class="tblwrap"><table>
   <tr><th>類型</th><th>重點</th></tr>
   <tr><td>固體壓力</td><td><span class="cloze">P ＝ F⊥ ／ A</span>（F⊥：垂直接觸面的作用力；A：接觸面面積）；單位 gw/cm²、kgw/m²。F⊥ 固定 → P 與 A <b>反比</b>；A 固定 → P 與 F⊥ <b>正比</b></td></tr>
   <tr><td>液體壓力</td><td>靜止液體中，任一點受<b>各方向大小相等</b>的液壓，但恆與接觸面<b>垂直</b>。液中某處壓力 ＝ <span class="cloze">P ＝ h × d</span>（垂直深度 × 液體密度）</td></tr>
   <tr><td>連通管原理</td><td>無論容器形狀、大小、粗細，連通管內各容器液面維持在<b>同一水平面</b>；應用：自來水供應系統、噴泉</td></tr>
   <tr><td>帕斯卡原理</td><td>密閉容器內的液體，任一處受壓力時，此壓力會以<b>相同大小</b>傳到容器和液體的其他各處；應用：千斤頂、油壓剎車、液壓起重機</td></tr>
   <tr><td>大氣壓力</td><td>來自單位面積上空氣的重量，沒有固定方向，但恆與接觸面垂直；應用：吸盤、吸管喝果汁、吸塵器。<span class="cloze">1 atm ＝ 76 cmHg ＝ 760 mmHg ＝ 1033.6 gw/cm² ＝ 1013 百帕</span></td></tr>
  </table></div>
  <h4>托里切利實驗</h4>
  <svg viewBox="0 0 300 190" class="w-full max-w-xs" role="img" aria-label="托里切利實驗">
   <defs><marker id="c11tr" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <rect x="60" y="150" width="180" height="30" fill="#a8a29e" fill-opacity=".6" stroke="currentColor"/>
    <rect x="140" y="70" width="20" height="95" fill="#a8a29e" fill-opacity=".6"/>
    <path d="M140 20V165M160 20V165" stroke="currentColor" fill="none"/><path d="M140 20H160" stroke="currentColor"/>
    <text x="150" y="48">真空</text>
    <g stroke="currentColor" stroke-width="1.5" fill="none" marker-end="url(#c11tr)"><path d="M90 118V148"/><path d="M210 118V148"/></g>
    <text x="90" y="110">大氣壓力</text><text x="210" y="110">大氣壓力</text>
    <path d="M190 70V150M184 70H196M184 150H196" stroke="currentColor" fill="none"/>
    <text x="226" y="114" text-anchor="start">76 cmHg</text>
    <text x="150" y="14">水銀柱壓力 ＝ 大氣壓力</text></g></svg>
  <p>①水銀柱壓力 ＝ <span class="cloze">大氣壓力</span>　②管子<b>粗細、長短、傾斜角度</b>不影響汞柱的<b>垂直高度</b>（改變的是高山／平地等大氣壓）。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>1 kgw ＝ 9.8 N</b>、<b>1 gw ＝ 980 dyne</b>；重力單位（kgw、gw）與絕對單位（N、dyne）別混用。</li>
 <li class="${TP}">⚠️ 接觸力：摩擦力、<b>浮力</b>；非接觸力（超距力）：萬有引力、靜電力、磁力。</li>
 <li class="${TP}">⚠️ 兩力合力範圍：<b>|F₁－F₂| ≤ F合 ≤ F₁＋F₂</b>；同向最大、反向最小，夾角在 0°～180° 之間者介於兩者之間。</li>
 <li class="${TP}">⚠️ <b>力平衡（合力為 0）</b>不等於靜止：靜者恆靜，<b>動者維持等速度運動</b>。兩力平衡需「大小相等、方向相反、同物體同直線」。</li>
 <li class="${TP}">⚠️ <b>虎克定律</b>是外力與<b>伸長量</b>（全長－原長）成正比，<b>不是與全長成正比</b>；且僅限<b>彈性限度內</b>。</li>
 <li class="${TP}">⚠️ <b>靜摩擦力＝外力大小</b>（物體仍靜止時）；<b>最大靜摩擦力 ＞ 動摩擦力</b>（定值）；物體一動，摩擦力就由靜摩擦變成動摩擦。</li>
 <li class="${TP}">⚠️ 摩擦力與<b>接觸面性質</b>、<b>垂直正向力</b>有關，<b>與接觸面積大小無關</b>；方向與相對運動（趨勢）方向相反。</li>
 <li class="${TP}">⚠️ 萬有引力 F ＝ GMm／R²：與質量<b>乘積成正比</b>、與距離<b>平方成反比</b>；兩物體互相吸引的力<b>等大反向</b>（質量大者受力並不較大）。</li>
 <li class="${TP}">⚠️ 浮力：<b>浮體、懸浮 B＝W物</b>；<b>沉體 B＝V物×D液 ＜ W物</b>。<b>浮力大小與排開液體體積、液體密度有關</b>，與沉入深度（完全浸沒後）無關。</li>
 <li class="${TP}">⚠️ 浮體靜止時 <b>V液面下 ＝ W物／D液</b>（排開液重＝物重）；<b>B＝W空氣中－W液中</b>（視重變輕）。</li>
 <li class="${TP}">⚠️ 液壓 <b>P＝h×d</b>：只與<b>深度、液體密度</b>有關，與容器形狀、液量多少無關；同一深度各方向液壓相等、恆垂直接觸面。</li>
 <li class="${TP}">⚠️ <b>帕斯卡原理</b>：密閉液體傳遞壓力（千斤頂、油壓剎車）；<b>連通管原理</b>：液面同一水平（自來水、噴泉）。</li>
 <li class="${TP}">⚠️ <b>1 atm ＝ 76 cmHg ＝ 760 mmHg ＝ 1033.6 gw/cm² ＝ 1013 百帕</b>；托里切利實驗中<b>管子粗細、長短、傾斜</b>都不影響汞柱垂直高度。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🛟 浮力與浮沉判斷</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>物體質量 g<input id="c11m" type="number" min="0" step="any" value="300" class="${IN}"></label>
   <label>物體體積 cm³<input id="c11v" type="number" min="0" step="any" value="400" class="${IN}"></label>
   <label>液體密度 g/cm³<input id="c11d" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>常見液體<select id="c11p" class="${IN}"><option value="">— 選擇 —</option><option value="1">水 1.00</option><option value="1.03">海水 約 1.03</option><option value="0.8">酒精 約 0.8</option><option value="13.6">水銀 13.6</option></select></label></div>
  <div id="c11o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">💧 液體壓力 P＝h×d</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>深度 h cm<input id="c11h" type="number" min="0" step="any" value="50" class="${IN}"></label>
   <label>密度 d g/cm³<input id="c11dd" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>受力面積 cm²<input id="c11a" type="number" min="0" step="any" value="20" class="${IN}"></label></div>
  <div id="c11q" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🧵 虎克定律</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>原長 ℓ₀ cm<input id="c11l0" type="number" step="any" value="10" class="${IN}"></label>
   <label>第一次外力 F₁ gw<input id="c11f1" type="number" step="any" value="200" class="${IN}"></label>
   <label>第一次全長 ℓ₁ cm<input id="c11l1" type="number" step="any" value="14" class="${IN}"></label>
   <label>第二次外力 F₂ gw<input id="c11f2" type="number" step="any" value="500" class="${IN}"></label></div>
  <div id="c11k" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">➕ 兩力合成</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>F₁<input id="c11fa" type="number" min="0" step="any" value="3" class="${IN}"></label>
   <label>F₂<input id="c11fb" type="number" min="0" step="any" value="5" class="${IN}"></label>
   <label>夾角 °<input id="c11th" type="number" min="0" max="180" step="any" value="90" class="${IN}"></label></div>
  <div id="c11c" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const m=n('#c11m'),v=n('#c11v'),d=n('#c11d'),o=q('#c11o');
    if(m<=0||v<=0||d<=0){o.textContent='請輸入大於 0 的數值';return}
    const D=m/v;let s;
    if(Math.abs(D-d)<1e-9)s='D物 ＝ D液 → <b>液面下可隨處靜止</b>，B ＝ W物 ＝ <b>'+r(m)+' gw</b>；V排 ＝ V物 ＝ '+r(v)+' cm³';
    else if(D<d)s='D物 ＜ D液 → <b>浮體</b>，靜止時 B ＝ W物 ＝ <b>'+r(m)+' gw</b>；液面下體積 ＝ B ÷ D液 ＝ '+r(m/d)+' cm³（占 '+r(m/d/v*100)+'%）';
    else{const B=v*d;s='D物 ＞ D液 → <b>沉體</b>，B ＝ V物 × D液 ＝ <b>'+r(B)+' gw</b>（＜ W物）；在液中的重量 ＝ '+r(m-B)+' gw'}
    o.innerHTML='<p>物體密度 D ＝ '+r(m)+' ÷ '+r(v)+' ＝ <b>'+r(D)+' g/cm³</b>（W物 ＝ '+r(m)+' gw）</p><p>'+s+'</p>';
  };
  const b=()=>{
    const h=n('#c11h'),d=n('#c11dd'),A=n('#c11a'),o=q('#c11q');
    if(d<=0){o.textContent='請輸入液體密度';return}
    const P=h*d;
    o.innerHTML='<p>液體壓力 P ＝ h × d ＝ '+r(h)+' × '+r(d)+' ＝ <b>'+r(P)+' gw/cm²</b></p><p>作用在 '+r(A)+' cm² 面上的液壓力 ＝ '+r(P*A)+' gw</p><p>加上大氣壓力 1033.6 gw/cm² → 總壓力 ≈ <b>'+r(P+1033.6)+' gw/cm²</b></p><p class="opacity-70">以此液體做托里切利實驗，液柱高 ≈ '+r(1033.6/d)+' cm（水銀為 76 cm）</p>';
  };
  const c=()=>{
    const l0=n('#c11l0'),F1=n('#c11f1'),l1=n('#c11l1'),F2=n('#c11f2'),o=q('#c11k'),d1=l1-l0;
    if(d1<=0||F1<=0){o.textContent='請使 ℓ₁ ＞ ℓ₀ 且 F₁ ＞ 0';return}
    const d2=F2*d1/F1;
    o.innerHTML='<p>Δℓ₁ ＝ '+r(l1)+' － '+r(l0)+' ＝ '+r(d1)+' cm</p><p>F₁／F₂ ＝ Δℓ₁／Δℓ₂ → Δℓ₂ ＝ '+r(d2)+' cm（每 gw 伸長 '+r(d1/F1)+' cm）</p><p>第二次全長 ＝ ℓ₀ ＋ Δℓ₂ ＝ <b>'+r(l0+d2)+' cm</b></p><p class="opacity-70">僅在彈性限度內成立</p>';
  };
  const e=()=>{
    const A=n('#c11fa'),B=n('#c11fb'),t=Math.min(180,Math.max(0,n('#c11th'))),o=q('#c11c');
    const R=Math.sqrt(A*A+B*B+2*A*B*Math.cos(t*Math.PI/180));
    o.innerHTML='<p>夾角 '+r(t)+'° 時，合力 ≈ <b>'+r(R)+'</b></p><p>同向（0°）：'+r(A+B)+'；反向（180°）：'+r(Math.abs(A-B))+'</p><p>合力範圍：'+r(Math.abs(A-B))+' ≤ F合 ≤ '+r(A+B)+'</p>';
  };
  q('#c11p').onchange=ev=>{if(ev.target.value){q('#c11d').value=ev.target.value;a()}};
  ['#c11m','#c11v','#c11d'].forEach(s=>q(s).oninput=a);
  ['#c11h','#c11dd','#c11a'].forEach(s=>q(s).oninput=b);
  ['#c11l0','#c11f1','#c11l1','#c11f2'].forEach(s=>q(s).oninput=c);
  ['#c11fa','#c11fb','#c11th'].forEach(s=>q(s).oninput=e);
  a();b();c();e();
},

questions:[
 {id:'chem11-1',src:'模擬會考',q:'兩個力分別為 6 kgw 與 10 kgw，同時作用在同一物體上，則其合力大小「不可能」為下列何者？',img:'',
  opts:['4 kgw','8 kgw','12 kgw','18 kgw'],ans:3,
  exp:'合力範圍 |6－10| ≤ F合 ≤ 6＋10，即 4～16 kgw。18 kgw 超過上限，不可能。'},
 {id:'chem11-2',src:'模擬會考',q:'一彈簧原長 10 cm，掛 200 gw 砝碼時全長 14 cm。若在彈性限度內改掛 500 gw，則彈簧全長為多少 cm？',img:'',
  opts:['15 cm','20 cm','24 cm','25 cm'],ans:1,
  exp:'伸長量 Δℓ₁＝14－10＝4 cm。F₁／F₂＝Δℓ₁／Δℓ₂ → 200／500＝4／Δℓ₂ → Δℓ₂＝10 cm，全長＝10＋10＝20 cm。（注意比較的是伸長量，不是全長）'},
 {id:'chem11-3',src:'模擬會考',q:'質量 300 g、體積 400 cm³ 的均勻木塊，放入水（密度 1 g/cm³）中靜止時，所受浮力為多少 gw？',img:'',
  opts:['100 gw','300 gw','400 gw','700 gw'],ans:1,
  exp:'木塊密度 300÷400＝0.75 g/cm³ ＜ 水，為浮體，靜止時 B＝W物＝300 gw（液面下體積 300 cm³）。若誤用 V物×D液＝400 gw 就錯了。'},
 {id:'chem11-4',src:'模擬會考',q:'在平地做托里切利實驗，水銀柱的垂直高度為 76 cm。下列何種做法會使水銀柱的垂直高度改變？',img:'',
  opts:['改用管徑較粗的玻璃管','將玻璃管傾斜','改用較長的玻璃管','將整組實驗帶到高山上進行'],ans:3,
  exp:'水銀柱壓力＝大氣壓力；管子粗細、長短、傾斜都不影響垂直高度。高山上空氣較稀薄、大氣壓力較小，水銀柱垂直高度會降低。'},
 {id:'chem11-5',src:'模擬會考',q:'重 10 kgw 的木箱放在水平桌面上，最大靜摩擦力為 4 kgw，動摩擦力為 3 kgw。小明以 2 kgw 的水平力推木箱，木箱仍靜止，此時木箱所受摩擦力大小為何？',img:'',
  opts:['0 kgw','2 kgw','3 kgw','4 kgw'],ans:1,
  exp:'物體仍靜止，為靜摩擦力，大小等於外力＝2 kgw（未達最大靜摩擦力 4 kgw）。'}
]
};

/* ===================== 理化 主題十二：直線運動 ===================== */
window.CHEM_PHYS_DATA.chem12 = {
notes: `
<div class="${BC}">
  <h4>一、時間：單擺與計時</h4>
  <svg viewBox="0 0 300 140" class="w-full max-w-xs" role="img" aria-label="單擺示意圖">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M70 14H230" stroke="currentColor" stroke-width="2"/>
    <path d="M150 14V114" stroke="currentColor" stroke-dasharray="3" stroke-opacity=".6"/>
    <path d="M150 14L100 101M150 14L200 101" stroke="currentColor" fill="none"/>
    <path d="M100 101Q150 130 200 101" stroke="currentColor" stroke-dasharray="4" stroke-opacity=".6" fill="none"/>
    <circle cx="100" cy="101" r="8" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/><circle cx="150" cy="114" r="8" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><circle cx="200" cy="101" r="8" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/>
    <text x="86" y="124">A</text><text x="150" y="136">B</text><text x="214" y="124">C</text>
    <text x="118" y="56" text-anchor="start">擺長 ℓ</text><text x="164" y="42" text-anchor="start">擺角 θ</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>單擺（擺）</th><th>內容</th></tr>
   <tr><td>週期</td><td>擺錘往復擺動<b>一次</b>所經歷的時間（如 A→B→C→B→A）</td></tr>
   <tr><td>等時性</td><td>擺長不變，且<span class="cloze">擺角小於 10°</span>，擺盪一次所需時間（週期）是定值：週期與<b>擺角、擺錘質量無關</b>；<span class="cloze">T ∝ √ℓ</span>（週期與擺長的平方根成正比）</td></tr>
   <tr><td>太陽日／平均太陽日</td><td>太陽日：觀測太陽在空中連續出現<b>兩次最大仰角</b>所間隔時間；平均太陽日：考慮一年中每個太陽日，取其<b>平均值</b></td></tr>
  </table></div>
  <p>→ 無論自然現象或人為設計，計時工具需符合<b>有規律變化</b>的條件。</p>
</div>

<div class="${BC}">
  <h4>二、速率與速度</h4>
  <p><b>位置描述</b>：①先選定一個<b>參考點</b>；②說明物體相對於參考點的<b>方向與距離</b>（位置描述會因參考點不同而有差異）。</p>
  <svg viewBox="0 0 280 150" class="w-full max-w-sm" role="img" aria-label="路程與位移">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M40 120C80 20 150 140 230 50" stroke="#3b82f6" stroke-width="2" fill="none"/>
    <path d="M40 120L230 50" stroke="#ef4444" stroke-width="2" stroke-dasharray="5" fill="none"/>
    <circle cx="40" cy="120" r="4" fill="currentColor"/><circle cx="230" cy="50" r="4" fill="currentColor"/>
    <text x="40" y="140">起點</text><text x="230" y="40">終點</text>
    <text x="70" y="52" fill="#3b82f6">路程（曲線總長）</text><text x="170" y="112" fill="#ef4444">位移（起終點直線）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th></th><th>路程（路徑長）</th><th>位移（S 或 ΔX）</th></tr>
   <tr><td>意義</td><td>運動過程的<b>路徑總長度</b></td><td>起終點的<b>位置變化量</b>（起點到終點的直線距離）</td></tr>
   <tr><td>方向性</td><td><span class="cloze">不具方向性</span>，僅長度</td><td><span class="cloze">具方向性</span>與長度</td></tr>
   <tr><td>大小比較</td><td colspan="2">不論方向，<b>路程 ≧ 位移</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th></th><th>速率</th><th>速度</th></tr>
   <tr><td>意義</td><td>物體運動的<b>快慢</b>程度（無方向）</td><td>物體<b>位置變化</b>的快慢程度（有方向和大小）</td></tr>
   <tr><td>平均值</td><td><span class="cloze">平均速率 ＝ 路程 ／ 經歷時間</span></td><td><span class="cloze">平均速度 ＝ 位移 ／ 經歷時間</span></td></tr>
   <tr><td>瞬時值</td><td>Δt 極小的平均速率（道路速限限制的是瞬時速率）</td><td>Δt 極小的平均速度</td></tr>
   <tr><td>等值運動</td><td>等速率：任何時刻瞬時速率皆相同（可為曲線或圓周）</td><td>等速度：任何時刻瞬時速度皆相同（必為<b>不折返的直線</b>運動）</td></tr>
  </table></div>
  <p>①若物體做<b>無折返的直線運動</b>，速率與速度的量值相等；②若不考慮方向，<b>速率 ≧ 速度</b>；③<b>等速度運動必為等速率運動</b>，反向則未必成立。</p>
</div>

<div class="${BC}">
  <h4>三、加速度（a）</h4>
  <div class="tblwrap"><table>
   <tr><th>加速度運動</th><td>物體的<b>速度</b>（包含快慢和方向）隨時間改變的運動：可能是快慢的變化、運動方向的變化，或兩者同時改變。加速度具<b>方向性</b>，其方向就是<b>速度變化的方向</b></td></tr>
   <tr><th>速度 v 與加速度 a</th><td>①<b>同向</b>：朝原方向速度漸增　②<b>反向</b>：朝原方向速度漸減　③<b>垂直</b>：運動方向改變且非直線運動</td></tr>
   <tr><th>加速度定義</th><td><span class="cloze">a ＝ ΔV ／ Δt</span>（單位時間內的速度變化量）；單位 m/s²、cm/s²，有方向性</td></tr>
   <tr><th>平均／瞬時</th><td>平均加速度：一段時間內平均每單位時間的速度變化量；瞬時加速度：Δt 極小的平均加速度，簡稱加速度</td></tr>
   <tr><th>等加速度運動</th><td>加速度保持一定（瞬時 ＝ 平均）；<b>不一定是直線運動</b>，例：拋體運動</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="2">等加速度運動公式（V₀：初速度　V：末速度　a：加速度　t：時間　S：位移）</th></tr>
   <tr><td><span class="cloze">V ＝ V₀ ＋ a t</span></td><td><span class="cloze">V² ＝ V₀² ＋ 2 a S</span></td></tr>
   <tr><td><span class="cloze">S ＝ V₀ t ＋ ½ a t²</span></td><td><span class="cloze">S ＝ (V＋V₀)／2 × t</span>；平均速度 V̄ ＝ (V＋V₀)／2</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、圖形分析</h4>
  <svg viewBox="0 0 480 250" class="w-full max-w-2xl" role="img" aria-label="等速度與等加速度運動的 x-t、v-t、a-t 圖">
   <g font-size="10" fill="currentColor">
    ${[['◆ 等速度運動（v＞0）',14,34,['x‑t：斜直線（斜率＝v）','v‑t：水平線','a‑t：a ＝ 0'],['M0 70L120 15','M0 40H120','M0 78H120']],['◆ 等加速度運動（a＞0）',124,144,['x‑t：拋物線','v‑t：斜直線（斜率＝a）','a‑t：水平線（面積＝Δv）'],['M0 75Q70 75 120 10','M0 58L120 15','M0 36H120']]].map(function(R){return '<text x="20" y="'+R[1]+'" font-weight="bold">'+R[0]+'</text>'+[0,1,2].map(function(i){var x0=20+i*155,y0=R[2];return '<g transform="translate('+x0+','+y0+')"><text x="0" y="-6">'+R[3][i]+'</text><path d="M0 0V80H135" stroke="currentColor" fill="none"/><path d="'+R[4][i]+'" stroke="'+['#3b82f6','#10b981','#ef4444'][i]+'" stroke-width="2.2" fill="none"/><text x="-8" y="8">'+['x','v','a'][i]+'</text><text x="132" y="94">t</text></g>'}).join('')}).join('')}</g></svg>
  <div class="tblwrap"><table>
   <tr><th>圖形</th><th>斜率</th><th>圖形與 t 軸所圍面積</th></tr>
   <tr><td>x‑t 圖</td><td><span class="cloze">斜率 ＝ ΔX／Δt ＝ 速度 v</span></td><td>—</td></tr>
   <tr><td>v‑t 圖</td><td><span class="cloze">斜率 ＝ ΔV／Δt ＝ 加速度 a</span></td><td><span class="cloze">面積 ＝ 位移</span>（Δt 時間內位移 ＝ v × Δt）</td></tr>
   <tr><td>a‑t 圖</td><td>—</td><td><span class="cloze">面積 ＝ 速度變化 ΔV</span></td></tr>
  </table></div>
  <svg viewBox="0 0 260 150" class="w-full max-w-sm" role="img" aria-label="v-t 圖面積等於位移">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <polygon points="40,130 40,80 200,30 200,130" fill="#3b82f6" fill-opacity=".25"/>
    <path d="M40 12V130H240" stroke="currentColor" fill="none"/>
    <path d="M40 80L200 30" stroke="#3b82f6" stroke-width="2.2"/>
    <text x="28" y="84">V₀</text><text x="212" y="34">V</text><text x="200" y="144">t</text><text x="42" y="9" text-anchor="start">v</text>
    <text x="120" y="110">面積 ＝ 位移 S ＝ (V₀＋V)／2 × t</text></g></svg>
</div>

<div class="${BC}">
  <h4>五、自由落體運動</h4>
  <p><b>定義</b>：物體<b>僅受重力</b>作用（不受其他外力），在空中由<b>靜止</b>下落 → <span class="cloze">初速度為 0、加速度為 g（一般視為 9.8 m/s²）的等加速度運動</span>。重力加速度 g 在地表附近皆相同，<b>與質量無關</b>。</p>
  <svg viewBox="0 0 300 200" class="w-full max-w-xs" role="img" aria-label="自由落體各秒位置">
   <g font-size="11" fill="currentColor">
    <path d="M60 10V190" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="3"/>
    ${[[0,0,'0'],[1,4.9,'9.8'],[2,19.6,'19.6'],[3,44.1,'29.4']].map(function(p){var y=14+p[1]*3.6;return '<circle cx="60" cy="'+y+'" r="7" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/><text x="80" y="'+(y+4)+'" text-anchor="start">t ＝ '+p[0]+' s　h ＝ '+p[1]+' m　V ＝ '+p[2]+' m/s</text>'}).join('')}</g></svg>
  <div class="tblwrap"><table>
   <tr><th>公式</th><td><span class="cloze">V ＝ g t</span>　<span class="cloze">V² ＝ 2 g h</span>　<span class="cloze">h ＝ ½ g t² ＝ V t／2</span>（V：末速度　h：落下位移　t：時間）</td></tr>
   <tr><th>v‑t 圖</th><td>通過原點的斜直線，<b>斜率＝g</b>，<b>面積＝h</b></td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 單擺週期與<b>擺角（＜10°）、擺錘質量無關</b>，只與<b>擺長</b>有關：<b>T ∝ √ℓ</b>（擺長變 4 倍，週期只變 2 倍）。</li>
 <li class="${TP}">⚠️ <b>路程 ≧ 位移</b>；路程無方向、位移有方向。繞操場一圈回到起點：<b>位移為 0、路程不為 0</b>。</li>
 <li class="${TP}">⚠️ <b>速率無方向，速度有方向</b>；平均速率＝路程／時間，平均速度＝位移／時間；<b>無折返的直線運動</b>才有速率＝速度的量值。</li>
 <li class="${TP}">⚠️ <b>等速度運動必為不折返的直線運動</b>，且必為等速率運動；<b>等速率運動不一定是等速度</b>（圓周運動速率不變但方向一直改變）。</li>
 <li class="${TP}">⚠️ 加速度方向＝<b>速度變化的方向</b>：v 與 a <b>同向→加速、反向→減速、垂直→方向改變</b>。「a 為負值」不代表一定減速，要看與 v 是否反向。</li>
 <li class="${TP}">⚠️ <b>等加速度運動不一定是直線運動</b>（如拋體運動）；道路速限限制的是<b>瞬時速率</b>。</li>
 <li class="${TP}">⚠️ 公式別混：<b>V＝V₀＋at</b>、<b>V²＝V₀²＋2aS</b>、<b>S＝V₀t＋½at²＝(V＋V₀)t／2</b>；加速度單位是 <b>m/s²</b>（不是 m/s）。</li>
 <li class="${TP}">⚠️ 圖形：<b>x‑t 斜率＝速度</b>；<b>v‑t 斜率＝加速度、面積＝位移</b>；<b>a‑t 面積＝速度變化</b>。等速度：x‑t 斜直線、v‑t 水平線、a＝0。</li>
 <li class="${TP}">⚠️ 讀 v‑t 圖：圖線在 t 軸下方代表速度反向；面積在 t 軸上下相反符號（位移相消）。</li>
 <li class="${TP}">⚠️ <b>自由落體：V₀＝0、a＝g＝9.8 m/s²，與質量無關</b>（輕重物同時落地）；落下位移 h ∝ t²（1 s、2 s、3 s 內約 4.9、19.6、44.1 m）。</li>
 <li class="${TP}">⚠️ 計時工具須符合<b>有規律變化</b>：太陽日要取<b>平均</b>才是平均太陽日。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🚗 等加速度運動計算機</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>初速 V₀ m/s<input id="c12v0" type="number" step="any" value="10" class="${IN}"></label>
   <label>加速度 a m/s²<input id="c12a" type="number" step="any" value="2" class="${IN}"></label>
   <label>時間 t s<input id="c12t" type="number" min="0" step="any" value="5" class="${IN}"></label></div>
  <div id="c12o" class="mt-3 text-sm space-y-1"></div>
  <svg id="c12g" viewBox="0 0 240 120" class="w-full max-w-xs mt-2" role="img" aria-label="v-t 圖"></svg></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🍎 自由落體</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>已知<select id="c12m" class="${IN}"><option value="t">時間 t（s）</option><option value="h">落下高度 h（m）</option><option value="v">末速度 V（m/s）</option></select></label>
   <label>數值<input id="c12x" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label>g<select id="c12g2" class="${IN}"><option value="9.8">9.8 m/s²</option><option value="10">10 m/s²</option></select></label></div>
  <div id="c12f" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">⏱️ 單擺週期 T ∝ √ℓ</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>原擺長 ℓ₁<input id="c12l1" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>原週期 T₁ s<input id="c12p1" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label>新擺長 ℓ₂<input id="c12l2" type="number" min="0" step="any" value="4" class="${IN}"></label></div>
  <div id="c12p" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const v0=n('#c12v0'),ac=n('#c12a'),t=n('#c12t'),o=q('#c12o');
    const V=v0+ac*t,S=v0*t+0.5*ac*t*t,avg=(V+v0)/2;
    let note='';
    if(v0!==0&&ac!==0&&v0*ac<0)note='<p>v 與 a 反向 → 朝原方向速度漸減；t停 ＝ '+r(Math.abs(v0/ac))+' s'+(V*v0<0?'（此時已反向運動，若為煞車則早已停止）':'')+'</p>';
    else if(v0!==0&&ac!==0)note='<p>v 與 a 同向 → 速度漸增</p>';
    o.innerHTML='<p>末速度 V ＝ V₀＋at ＝ <b>'+r(V)+' m/s</b></p><p>位移 S ＝ V₀t＋½at² ＝ <b>'+r(S)+' m</b></p><p>平均速度 ＝ (V＋V₀)／2 ＝ '+r(avg)+' m/s；檢查 V²－V₀² ＝ '+r(V*V-v0*v0)+'，2aS ＝ '+r(2*ac*S)+'</p>'+note;
    const g=q('#c12g'),m=Math.max(Math.abs(v0),Math.abs(V),1e-9),y=v=>60-v/m*48;
    g.innerHTML='<g font-size="10" fill="currentColor"><path d="M20 6V114M20 60H228" stroke="currentColor" fill="none"/><polygon points="20,60 20,'+y(v0)+' 200,'+y(V)+' 200,60" fill="#3b82f6" fill-opacity=".25"/><path d="M20 '+y(v0)+'L200 '+y(V)+'" stroke="#3b82f6" stroke-width="2.2" fill="none"/><text x="24" y="10">v</text><text x="226" y="72" text-anchor="end">t</text><text x="204" y="'+(y(V)-4)+'">'+r(V)+'</text><text x="24" y="'+(y(v0)-4)+'">'+r(v0)+'</text><text x="110" y="112" text-anchor="middle">面積 ＝ 位移 '+r(S)+' m</text></g>';
  };
  const b=()=>{
    const x=n('#c12x'),g=n('#c12g2'),md=q('#c12m').value,o=q('#c12f');
    const t=md==='t'?x:md==='h'?Math.sqrt(2*x/g):x/g,V=g*t,h=0.5*g*t*t;
    o.innerHTML='<p>時間 t ＝ <b>'+r(t)+' s</b></p><p>末速度 V ＝ g t ＝ <b>'+r(V)+' m/s</b></p><p>落下高度 h ＝ ½gt² ＝ <b>'+r(h)+' m</b>（檢查 V²＝2gh：'+r(V*V)+' ≈ '+r(2*g*h)+'）</p><p class="opacity-70">與質量無關</p>';
  };
  const c=()=>{
    const l1=n('#c12l1'),p1=n('#c12p1'),l2=n('#c12l2'),o=q('#c12p');
    if(l1<=0||l2<0){o.textContent='請輸入大於 0 的擺長';return}
    const k=Math.sqrt(l2/l1);
    o.innerHTML='<p>T₂／T₁ ＝ √(ℓ₂／ℓ₁) ＝ √'+r(l2/l1)+' ＝ <b>'+r(k)+' 倍</b></p><p>新週期 T₂ ≈ <b>'+r(p1*k)+' s</b></p><p class="opacity-70">擺角需小於 10°；與擺錘質量、擺角無關</p>';
  };
  ['#c12v0','#c12a','#c12t'].forEach(s=>q(s).oninput=a);
  ['#c12x','#c12m','#c12g2'].forEach(s=>{q(s).oninput=b;q(s).onchange=b});
  ['#c12l1','#c12p1','#c12l2'].forEach(s=>q(s).oninput=c);
  a();b();c();
},

questions:[
 {id:'chem12-1',src:'模擬會考',q:'單擺在擺角小於 10° 的情況下擺動，若將擺長變為原來的 4 倍（其他條件不變），則週期變為原來的幾倍？',img:'',
  opts:['1/2 倍','1 倍','2 倍','4 倍'],ans:2,
  exp:'T ∝ √ℓ，擺長變為 4 倍，週期變為 √4＝2 倍。'},
 {id:'chem12-2',src:'模擬會考',q:'小明沿 400 公尺的環形跑道跑完一圈回到起點，共費時 80 秒，則下列敘述何者正確？',img:'',
  opts:['平均速率 5 m/s，平均速度 0','平均速率 0，平均速度 5 m/s','平均速率與平均速度皆為 5 m/s','平均速率與平均速度皆為 0'],ans:0,
  exp:'路程 400 m，平均速率＝400÷80＝5 m/s；起點＝終點，位移為 0，平均速度＝0。'},
 {id:'chem12-3',src:'模擬會考',q:'一輛汽車以 10 m/s 的初速度沿直線做等加速度運動，加速度為 2 m/s²（與運動方向相同），經過 5 秒，這段時間內的位移為多少公尺？',img:'',
  opts:['50 m','60 m','75 m','100 m'],ans:2,
  exp:'S＝V₀t＋½at²＝10×5＋½×2×5²＝50＋25＝75 m。（或末速 20 m/s，平均速度 15 m/s，15×5＝75 m）'},
 {id:'chem12-4',src:'模擬會考',q:'某物體做直線運動，其 v‑t 圖為通過原點的斜直線，5 秒末的速度為 10 m/s。則此物體的加速度與前 5 秒內的位移分別為何？',img:'',
  opts:['2 m/s²、25 m','2 m/s²、50 m','5 m/s²、25 m','10 m/s²、50 m'],ans:0,
  exp:'斜率＝加速度＝10÷5＝2 m/s²；面積＝位移＝½×5×10＝25 m。'},
 {id:'chem12-5',src:'模擬會考',q:'不計空氣阻力，一物體由靜止自由落下，經過 2 秒，落下的距離約為多少公尺？（g＝9.8 m/s²）',img:'',
  opts:['9.8 m','19.6 m','29.4 m','39.2 m'],ans:1,
  exp:'h＝½gt²＝½×9.8×2²＝19.6 m。（9.8 m 只是 1 秒內的落下距離；29.4 為 3 秒末速度）'}
]
};

/* ===================== 理化 主題十三：力與運動 ===================== */
window.CHEM_PHYS_DATA.chem13 = {
notes: `
<div class="${BC}">
  <h4>一、牛頓三大運動定律</h4>
  <div class="tblwrap"><table>
   <tr><th>定律</th><th>內容</th><th>分析</th></tr>
   <tr><td><b>第一運動定律</b><br>（慣性定律）</td><td>物體不受外力，或所受 <span class="cloze">F合 ＝ 0</span> 時，<b>靜者恆靜，動者恆做等速度直線運動</b></td><td>靜止或等速度運動的物體<b>可能不受外力</b>，也<b>可能受外力但合力為零</b>；反之亦然</td></tr>
   <tr><td><b>第二運動定律</b><br>（運動定律）</td><td>當 F合 ≠ 0，物體會<b>沿合力方向</b>產生加速度，加速度大小與<b>合力成正比</b>、與<b>質量成反比</b>：<span class="cloze">F合 ＝ m × a</span></td><td>單位：F（牛頓 N）、m（公斤 kg）、a（m/s²）；1 N ＝ 1 kg·m/s²</td></tr>
   <tr><td><b>第三運動定律</b><br>（作用力與反作用力）</td><td>每施一個作用力給物體的同時，物體必給施力者一個<b>等大、反向</b>的反作用力</td><td>①大小相等　②方向相反　③作用在<b>同一直線</b>上　④<b>同時發生、同時消失</b>　⑤<b>施力者與受力者對調</b>（作用在不同物體上）</td></tr>
  </table></div>
  <h4>受力分析：平衡力 vs 作用力與反作用力</h4>
  <svg viewBox="0 0 440 150" class="w-full max-w-xl" role="img" aria-label="書放桌上的平衡力與作用力反作用力">
   <defs>
    <marker id="c13rd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker>
    <marker id="c13gn" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#10b981"/></marker>
    <marker id="c13bl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker></defs>
   <g font-size="11" fill="currentColor">
    <rect x="50" y="40" width="100" height="40" fill="#a8a29e" fill-opacity=".5" stroke="currentColor"/><text x="70" y="66" text-anchor="middle">書</text>
    <rect x="20" y="80" width="160" height="26" fill="#a8a29e" fill-opacity=".25" stroke="currentColor"/><text x="40" y="98" text-anchor="middle">桌</text>
    <path d="M80 60V112" stroke="#ef4444" stroke-width="2.4" marker-end="url(#c13rd)"/><text x="62" y="126" fill="#ef4444">W 重力</text>
    <path d="M120 80V38" stroke="#10b981" stroke-width="2.4" marker-end="url(#c13gn)"/><text x="126" y="36" fill="#10b981" text-anchor="start">N 支持力</text>
    <path d="M120 80V122" stroke="#3b82f6" stroke-width="2.4" marker-end="url(#c13bl)"/><text x="126" y="126" fill="#3b82f6" text-anchor="start">N′ 書對桌壓力</text>
    <g text-anchor="start">
     <text x="240" y="40" fill="#ef4444">W 與 N：<tspan fill="currentColor">平衡力</tspan></text>
     <text x="240" y="58">（同一物體「書」，合力為 0）</text>
     <text x="240" y="88" fill="#10b981">N 與 N′：<tspan fill="currentColor">作用力與反作用力</tspan></text>
     <text x="240" y="106">（不同物體：桌對書、書對桌）</text></g></g></svg>
</div>

<div class="${BC}">
  <h4>二、圓周運動</h4>
  <svg viewBox="0 0 300 180" class="w-full max-w-sm" role="img" aria-label="圓周運動的速度與向心力">
   <defs>
    <marker id="c13b2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker>
    <marker id="c13r2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <circle cx="150" cy="90" r="55" fill="none" stroke="currentColor" stroke-opacity=".6" stroke-dasharray="4"/><circle cx="150" cy="90" r="3" fill="currentColor"/>
    <g stroke="#3b82f6" stroke-width="2.2" fill="none" marker-end="url(#c13b2)"><path d="M205 90V48"/><path d="M150 35H108"/><path d="M95 90V132"/><path d="M150 145H192"/></g>
    <g stroke="#ef4444" stroke-width="2.2" fill="none" marker-end="url(#c13r2)"><path d="M205 90H170"/><path d="M150 35V70"/><path d="M95 90H130"/><path d="M150 145V110"/></g>
    <circle cx="205" cy="90" r="5" fill="currentColor"/><circle cx="150" cy="35" r="5" fill="currentColor"/><circle cx="95" cy="90" r="5" fill="currentColor"/><circle cx="150" cy="145" r="5" fill="currentColor"/>
    <text x="150" y="94">O</text>
    <text x="40" y="20" fill="#3b82f6" text-anchor="start">藍：速度（切線方向）</text><text x="40" y="36" fill="#ef4444" text-anchor="start">紅：向心力（指向圓心）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>定義</th><td>物體以一固定點為中心繞圓運動；若<b>速率固定</b>則為<span class="cloze">等速率圓周運動</span></td></tr>
   <tr><th>性質</th><td>①圓周運動的<b>瞬時速度方向為切線方向</b>　②物體必受<span class="cloze">向心力</span>作用（轉向所需）才能做圓周運動，圓周運動必為<b>變加速度運動</b>　③<b>速率越快</b>，需要承受的向心力<b>越大</b></td></tr>
   <tr><th>應用</th><td>車輛過彎路面<b>外側高、內側低</b>可提供向心力；天體以<b>萬有引力</b>為向心力繞行</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>第一定律</b>：合力為 0 → 靜者恆靜、<b>動者做等速度直線運動</b>；物體保持靜止或等速度，可能「不受力」也可能「受力但合力為 0」。</li>
 <li class="${TP}">⚠️ 慣性不是力：公車急煞乘客前傾、桌巾快抽餐具不動，都是<b>慣性</b>；質量越大慣性越大。</li>
 <li class="${TP}">⚠️ <b>第二定律 F合＝ma</b>：要用<b>合力</b>（推力－摩擦力等）；加速度方向＝合力方向；<b>a ∝ F合、a ∝ 1／m</b>；單位 N、kg、m/s²。</li>
 <li class="${TP}">⚠️ 物體<b>運動方向不一定＝合力方向</b>（合力與運動方向相反時是減速）；合力為 0 時 a＝0 但物體可以仍在運動。</li>
 <li class="${TP}">⚠️ <b>作用力與反作用力</b>：大小相等、方向相反、同直線、同時發生同時消失、<b>作用在不同物體上，不能相互抵消</b>；<b>平衡力</b>則作用在<b>同一物體</b>上。</li>
 <li class="${TP}">⚠️ 書放桌上：「重力與桌面支持力」是<b>平衡力</b>；「桌面支持力與書對桌面的壓力」才是<b>作用力與反作用力</b>。</li>
 <li class="${TP}">⚠️ 萬有引力互相吸引時，<b>兩物體受力等大反向</b>（作用力與反作用力），不因質量不同而不同。</li>
 <li class="${TP}">⚠️ 圓周運動：<b>瞬時速度沿切線方向</b>，向心力<b>指向圓心</b>（與速度垂直）；即使等速率，速度方向仍在變，所以<b>必為變加速度運動、合力不為 0</b>。</li>
 <li class="${TP}">⚠️ 圓周運動中，<b>速率越快需要的向心力越大</b>；向心力不是額外的新力，而是由摩擦力、萬有引力、路面傾斜等提供。</li>
 <li class="${TP}">⚠️ 若向心力突然消失，物體將沿<b>切線方向</b>等速度直線飛出（第一定律）。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🧮 牛頓第二定律 F＝ma</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label class="col-span-2">要求哪一個量？<select id="c13w" class="${IN}"><option value="a">加速度 a</option><option value="F">合力 F</option><option value="m">質量 m</option></select></label>
   <label>合力 F（N）<input id="c13fo" type="number" step="any" value="20" class="${IN}"></label>
   <label>質量 m（kg）<input id="c13ms" type="number" step="any" value="4" class="${IN}"></label>
   <label class="col-span-2">加速度 a（m/s²）<input id="c13ac" type="number" step="any" value="5" class="${IN}"></label></div>
  <div id="c13o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">📦 推木箱：合力與運動</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>推力 N<input id="c13pu" type="number" step="any" value="30" class="${IN}"></label>
   <label>摩擦力 N<input id="c13fr" type="number" min="0" step="any" value="10" class="${IN}"></label>
   <label>質量 kg<input id="c13mm" type="number" min="0" step="any" value="5" class="${IN}"></label>
   <label>初速 m/s<input id="c13v0" type="number" min="0" step="any" value="0" class="${IN}"></label>
   <label>時間 s<input id="c13t" type="number" min="0" step="any" value="3" class="${IN}"></label></div>
  <div id="c13r" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const w=q('#c13w').value,F=n('#c13fo'),m=n('#c13ms'),ac=n('#c13ac'),o=q('#c13o');
    const dis={a:'ac',F:'fo',m:'ms'}[w];['fo','ms','ac'].forEach(k=>{q('#c13'+k).disabled=(k===dis)});
    if(w==='a'){if(m<=0){o.textContent='質量需大於 0';return}const x=F/m;o.innerHTML='<p>a ＝ F／m ＝ '+r(F)+' ÷ '+r(m)+' ＝ <b>'+r(x)+' m/s²</b>（沿合力方向）</p>';q('#c13ac').value=r(x)}
    else if(w==='F'){const x=m*ac;o.innerHTML='<p>F ＝ m × a ＝ '+r(m)+' × '+r(ac)+' ＝ <b>'+r(x)+' N</b>（約 '+r(x/9.8)+' kgw）</p>';q('#c13fo').value=r(x)}
    else{if(ac===0){o.textContent='a 不可為 0';return}const x=F/ac;o.innerHTML='<p>m ＝ F／a ＝ '+r(F)+' ÷ '+r(ac)+' ＝ <b>'+r(x)+' kg</b></p>';q('#c13ms').value=r(x)}
  };
  const b=()=>{
    const P=n('#c13pu'),f=n('#c13fr'),m=n('#c13mm'),v0=n('#c13v0'),t=n('#c13t'),o=q('#c13r');
    if(m<=0){o.textContent='質量需大於 0';return}
    const net=P-f,ac=net/m;
    if(net===0){o.innerHTML='<p>合力 ＝ 0（推力＝摩擦力，力平衡）</p><p>'+(v0===0?'原本靜止 → <b>持續靜止</b>':'原本運動 → <b>以 '+r(v0)+' m/s 等速度直線運動</b>')+'（牛頓第一定律）</p><p>位移 ＝ '+r(v0*t)+' m</p>';return}
    if(net<0&&v0===0){o.innerHTML='<p>推力 ＜ 摩擦力：合力為負，但木箱原本靜止，摩擦力只會等於推力 → <b>仍靜止</b>（靜摩擦力＝外力）</p>';return}
    let tt=t,note='';
    if(net<0){const ts=v0/Math.abs(ac);if(t>ts){tt=ts;note='<p class="text-rose-600">'+r(ts)+' s 時已停下，之後不再運動</p>'}}
    const V=v0+ac*tt,S=v0*tt+0.5*ac*tt*tt;
    o.innerHTML='<p>合力 F ＝ '+r(P)+' － '+r(f)+' ＝ <b>'+r(net)+' N</b>；a ＝ F／m ＝ <b>'+r(ac)+' m/s²</b></p><p>'+(net>0?'v 與 a 同向 → 加速':'v 與 a 反向 → 減速')+'</p><p>'+r(tt)+' s 後速度 ＝ <b>'+r(V)+' m/s</b>；位移 ＝ <b>'+r(S)+' m</b></p>'+note;
  };
  ['#c13w'].forEach(s=>{q(s).onchange=a});
  ['#c13fo','#c13ms','#c13ac'].forEach(s=>q(s).oninput=a);
  ['#c13pu','#c13fr','#c13mm','#c13v0','#c13t'].forEach(s=>q(s).oninput=b);
  a();b();
},

questions:[
 {id:'chem13-1',src:'模擬會考',q:'下列哪一個現象最適合用牛頓第一運動定律（慣性）來解釋？',img:'',
  opts:['公車急煞車時，站立的乘客身體向前傾','火箭向下噴出氣體而向上升空','用力推牆壁時，自己會向後退','施力愈大，物體加速度愈大'],ans:0,
  exp:'急煞時乘客下半身隨車減速，上半身因慣性仍維持原本運動而前傾，是第一定律（慣性）。B、C 屬第三定律，D 屬第二定律。'},
 {id:'chem13-2',src:'模擬會考',q:'質量 5 kg 的木箱在水平地面上，受到 30 N 的水平推力，地面對木箱的摩擦力為 10 N（方向與推力相反），則木箱的加速度為何？',img:'',
  opts:['2 m/s²','4 m/s²','6 m/s²','8 m/s²'],ans:1,
  exp:'合力＝30－10＝20 N，a＝F合／m＝20÷5＝4 m/s²，方向沿推力方向。'},
 {id:'chem13-3',src:'模擬會考',q:'一本書靜置於水平桌面上，下列哪一組力是「作用力與反作用力」？',img:'',
  opts:['書所受的重力與桌面對書的支持力','桌面對書的支持力與書對桌面的壓力','書所受的重力與書對桌面的壓力','桌面對書的支持力與桌子所受的重力'],ans:1,
  exp:'作用力與反作用力作用在不同物體：桌面對書的支持力 ↔ 書對桌面的壓力。選項 A 是作用在同一物體（書）的平衡力。'},
 {id:'chem13-4',src:'模擬會考',q:'關於做等速率圓周運動的物體，下列敘述何者正確？',img:'',
  opts:['速度不變','加速度為零','所受合力指向圓心，瞬時速度沿切線方向','不受任何力的作用'],ans:2,
  exp:'圓周運動中速度方向不斷改變（沿切線），必須有指向圓心的向心力使其轉向，因此合力不為 0、加速度不為 0。'},
 {id:'chem13-5',src:'模擬會考',q:'光滑水平面上的物體原以 3 m/s 向右運動，若同時受到 2 N 向右與 2 N 向左的水平力，則物體之後的運動為何？',img:'',
  opts:['逐漸加速向右','逐漸減速至停止','繼續以 3 m/s 等速度向右運動','立即靜止'],ans:2,
  exp:'兩力方向相反、大小相等，合力為 0（力平衡）。依牛頓第一定律，動者恆做等速度直線運動，繼續以 3 m/s 向右。'}
]
};

/* ===================== 理化 主題十四：功與能 ===================== */
window.CHEM_PHYS_DATA.chem14 = {
notes: `
<div class="${BC}">
  <h4>一、功（W）和功率（P）</h4>
  <p><b>意義</b>：持續施力於一物體，使其<b>沿著受力方向</b>產生一段位移而獲得能量的過程，稱為施力對物體「作功」；「功」就是物體在過程中所得到的能量。</p>
  <p><b>公式</b>：<span class="cloze">W ＝ F × S</span>（功 ＝ 外力 × <b>沿施力平行方向</b>的位移）；單位 <b>焦耳（J）＝ 牛頓·米（N·m）</b>。</p>
  <svg viewBox="0 0 450 130" class="w-full max-w-xl" role="img" aria-label="正功、負功與不作功">
   <defs>
    <marker id="c14rd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker>
    <marker id="c14bl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    ${[['正功（F、S 同向）','能量增加','M70 62H128','M55 98H125'],['負功（F、S 反向）','能量減少','M70 62H12','M55 98H125'],['不作功（F ⊥ S）','能量沒有變化','M70 50V10','M55 98H125']].map(function(c,i){var x0=10+i*150;return '<g transform="translate('+x0+',0)"><path d="M0 80H140" stroke="currentColor"/><rect x="45" y="50" width="50" height="30" fill="#a8a29e" fill-opacity=".6" stroke="currentColor"/><path d="'+c[2]+'" stroke="#ef4444" stroke-width="2.4" fill="none" marker-end="url(#c14rd)"/><path d="'+c[3]+'" stroke="#3b82f6" stroke-width="2" stroke-dasharray="4" fill="none" marker-end="url(#c14bl)"/><text x="70" y="114">'+c[0]+'</text><text x="70" y="128" opacity=".7">'+c[1]+'</text></g>'}).join('')}
    <text x="225" y="10" fill="#ef4444">紅：力 F</text><text x="305" y="10" fill="#3b82f6">藍：位移 S</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>類型</th><th>F 和 S 方向</th><th>物體能量</th><th>舉例</th></tr>
   <tr><td><b>正功</b></td><td>方向相同</td><td>增加</td><td>重力對自由落體作功</td></tr>
   <tr><td><b>負功</b></td><td>方向相反</td><td>減少</td><td>摩擦阻力作功</td></tr>
   <tr><td><b>不作功</b></td><td>方向垂直</td><td>沒有變化</td><td>圓周運動的向心力</td></tr>
  </table></div>
  <p>①功沒有方向性，但有<b>正、負</b>之分；②<span class="cloze">F 與 S 任一條件為 0，或兩者皆為 0</span> 時也不作功；③探討某一力作功時，僅以<b>該力與其對應方向的位移</b>分析即可。</p>
  <div class="tblwrap"><table>
   <tr><th>能量</th><td>具有作功本領的物理量稱為能量；只有大小沒有方向；單位 <b>卡（cal）、焦耳（J）</b>（本頁：1 卡 ＝ 4.2 焦耳，p.65 寫 4.18，兩者皆為近似值）</td></tr>
   <tr><th>功率 P</th><td>作功的<b>效率（速率）</b>：<span class="cloze">P ＝ W（ΔE）／ t</span> → 轉移的能量 <span class="cloze">ΔE ＝ P × t</span></td></tr>
   <tr><th>單位</th><td>瓦特（W）＝ 焦耳／秒（J/s）；1000 W ＝ 1 千瓦（kW）</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、力學能：動能（Eₖ）與位能（U）</h4>
  <div class="tblwrap"><table>
   <tr><th>力學能</th><th>內容</th><th>運算式</th></tr>
   <tr><td><b>動能 Eₖ</b></td><td>運動中物體具有<b>對外作功的本領</b>，代表因運動而具有的能量</td><td><span class="cloze">Eₖ ＝ ½ m v²</span>（m：質量 kg；v：速率 m/s）→ 焦耳</td></tr>
   <tr><td><b>重力位能 U</b></td><td>在重力場中，物體因<b>位置高低</b>的差異而儲備可作功的能</td><td><span class="cloze">U ＝ m g h</span>（m：質量 kg；g：重力加速度 m/s²；h：高度差 m）→ 焦耳</td></tr>
   <tr><td><b>彈力位能</b></td><td>彈性體因<b>形變</b>而存有可作功的能；形變量越大，儲存的彈力位能越多</td><td>—</td></tr>
  </table></div>
  <svg viewBox="0 0 400 190" class="w-full max-w-xl" role="img" aria-label="自由落下時位能轉成動能，力學能守恆">
   <g font-size="11" fill="currentColor">
    <path d="M40 12V176" stroke="currentColor" stroke-opacity=".5" stroke-dasharray="3"/>
    ${[[20,1,'最高點：全為重力位能'],[95,0.5,'一半高度：位能、動能各一半'],[170,0,'最低點：全轉成動能']].map(function(p){var w=200*p[1];return '<circle cx="40" cy="'+p[0]+'" r="7" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/><rect x="100" y="'+(p[0]-12)+'" width="'+w+'" height="12" fill="#3b82f6" fill-opacity=".7"/><rect x="'+(100+w)+'" y="'+(p[0]-12)+'" width="'+(200-w)+'" height="12" fill="#f59e0b" fill-opacity=".8"/><text x="100" y="'+(p[0]+10)+'" text-anchor="start" font-size="10">'+p[2]+'</text>'}).join('')}
    <text x="100" y="184" text-anchor="start" fill="#3b82f6">藍：重力位能 U</text><text x="210" y="184" text-anchor="start" fill="#f59e0b">橙：動能 Eₖ</text></g></svg>
  <p><b>力學能守恆定律（動能＋位能＝定值）</b>：①動能和位能同屬<b>力學能</b>，可透過功能轉換互相轉成；②當物體<span class="cloze">只受重力或彈力作用</span>（一般為不計阻力）時，整個運動過程中<b>力學能保持不變</b>。</p>
</div>

<div class="${BC}">
  <h4>三、功能轉換與能量守恆</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>內容</th><th>舉例</th></tr>
   <tr><td><b>功能轉換</b></td><td>施力對物體作功（力學能作功）的過程，能量轉移成為物體的動能或位能；物體的動能、位能又可用來對外作功。其實<b>功、能本質相同</b>，可互相轉換</td><td>①水力發電：水的重力位能 → 水的動能 → 發電機動能<br>②蒸氣火車：蒸氣動能 → 活塞動能 → 機械動能</td></tr>
   <tr><td><b>能量守恆</b></td><td>能量除了力學能外，還有<b>熱能、光能、電能、化學能、聲能、核能</b>等，且可互相轉換。能量轉變時<b>總和不變</b>：不會無中生有，也不會憑空消失</td><td>①日光燈：電能 → 光能　②烤箱：電能 → 熱能<br>③溜滑梯：重力位能 → 動能及熱能　④太陽能汽車：光能 → 電能 → 動能</td></tr>
  </table></div>
  <p>→ <span class="cloze">非核反應條件下，能量守恆必成立</span>；而<span class="cloze">力學能守恆則須只受重力或彈力作用時才成立</span>（有摩擦、阻力時，力學能會轉成熱能而減少）。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>W＝F×S</b>：S 必須是<b>沿施力方向</b>的位移；<b>F、S 同向正功（能量增加）、反向負功（能量減少）、垂直不作功</b>。</li>
 <li class="${TP}">⚠️ <b>F 或 S 任一為 0 就不作功</b>：用力推牆但牆不動、提著書包<b>站著不動</b>，都沒作功；提著書包<b>水平等速行走</b>，手的拉力與位移垂直，也不作功。</li>
 <li class="${TP}">⚠️ 功沒有方向，但有<b>正負</b>；單位 <b>J＝N·m</b>；<b>力矩單位也是 N·m，但不是焦耳</b>（別混淆，見主題十五）。</li>
 <li class="${TP}">⚠️ 圓周運動的<b>向心力不作功</b>（與速度垂直），所以等速率圓周運動動能不變。</li>
 <li class="${TP}">⚠️ <b>功率 P＝W／t</b>（作功的快慢）；單位 W＝J/s；<b>ΔE＝P×t</b>。功率大不代表作功多（還要看時間）。</li>
 <li class="${TP}">⚠️ <b>動能 Eₖ＝½mv²</b>：與<b>速率平方</b>成正比（速率變 2 倍，動能變 4 倍），不是成正比於速率。</li>
 <li class="${TP}">⚠️ <b>重力位能 U＝mgh</b>：h 是<b>相對於選定的零位面</b>的高度差；位能與路徑無關，只和高度有關。</li>
 <li class="${TP}">⚠️ <b>力學能（Eₖ＋U）守恆須「只受重力或彈力」</b>（不計阻力）；有摩擦力時力學能減少（轉成熱能），但<b>總能量仍守恆</b>。</li>
 <li class="${TP}">⚠️ <b>非核反應條件下，能量守恆必成立</b>；力學能守恆則不一定。溜滑梯：重力位能 → 動能<b>及熱能</b>。</li>
 <li class="${TP}">⚠️ 常見能量轉換：日光燈 電能→光能；烤箱 電能→熱能；太陽能汽車 光能→電能→動能；水力發電 位能→動能→電能（發電機動能）。</li>
 <li class="${TP}">⚠️ 能量單位：<b>J、cal</b>（1 cal≈4.2 J，p.65 寫 4.18 J）；1 kW＝1000 W。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🏋️ 功與功率計算機</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>F 與 S 方向<select id="c14d" class="${IN}"><option value="0">同向（正功）</option><option value="180">反向（負功）</option><option value="90">垂直（不作功）</option></select></label>
   <label>力 F（N）<input id="c14F" type="number" min="0" step="any" value="20" class="${IN}"></label>
   <label>沿力方向位移 S（m）<input id="c14S" type="number" min="0" step="any" value="5" class="${IN}"></label>
   <label>時間 t（s）<input id="c14t" type="number" min="0" step="any" value="4" class="${IN}"></label></div>
  <div id="c14o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🎢 力學能（不計阻力）</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>質量 m（kg）<input id="c14m" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label>起點高度 h₀（m）<input id="c14h0" type="number" min="0" step="any" value="5" class="${IN}"></label>
   <label>起點速率 v₀（m/s）<input id="c14v0" type="number" min="0" step="any" value="0" class="${IN}"></label>
   <label>觀察點高度 h（m）<input id="c14h" type="number" min="0" step="any" value="0" class="${IN}"></label></div>
  <div id="c14e" class="mt-3 text-sm space-y-1"></div>
  <div class="mt-2 h-4 w-full rounded overflow-hidden flex border border-slate-300"><div id="c14bu" class="h-full bg-blue-500" style="width:0%"></div><div id="c14bk" class="h-full bg-amber-500" style="width:0%"></div></div>
  <div class="text-xs mt-1 opacity-70">藍：重力位能 U　橙：動能 Eₖ（g ＝ 9.8 m/s²）</div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const ang=+q('#c14d').value,F=n('#c14F'),S=n('#c14S'),t=n('#c14t'),o=q('#c14o');
    const W=ang===0?F*S:ang===180?-F*S:0;
    const kind=ang===0?'正功：物體能量增加':ang===180?'負功：物體能量減少':'F ⊥ S：不作功，能量沒有變化';
    o.innerHTML='<p>功 W ＝ '+(ang===90?'0（力與位移垂直）':(ang===180?'－':'')+r(F)+' × '+r(S))+' ＝ <b>'+r(W)+' J</b>（'+kind+'）</p>'+(t>0?'<p>功率 P ＝ W／t ＝ <b>'+r(W/t)+' W</b>（＝ '+r(W/t/1000)+' kW）</p>':'<p class="opacity-70">輸入時間 t 可求功率</p>')+'<p class="opacity-70">W ≈ '+r(Math.abs(W)/4.2)+' cal（1 cal ≈ 4.2 J）</p>';
  };
  const b=()=>{
    const m=n('#c14m'),h0=n('#c14h0'),v0=n('#c14v0'),h=n('#c14h'),g=9.8,o=q('#c14e');
    if(m<=0){o.textContent='質量需大於 0';return}
    const E=m*g*h0+0.5*m*v0*v0,U=m*g*h,K=E-U;
    q('#c14bu').style.width='0%';q('#c14bk').style.width='0%';
    if(K<-1e-9){o.innerHTML='<p class="text-rose-600">力學能不足，物體到不了 h＝'+r(h)+' m 的高度（最高只能到 '+r(E/(m*g))+' m）</p>';return}
    const v=Math.sqrt(2*K/m);
    o.innerHTML='<p>力學能 E ＝ mgh₀ ＋ ½mv₀² ＝ <b>'+r(E)+' J</b>（守恆）</p><p>位能 U ＝ mgh ＝ '+r(U)+' J；動能 Eₖ ＝ E － U ＝ <b>'+r(K)+' J</b></p><p>速率 v ＝ √(2Eₖ／m) ＝ <b>'+r(v)+' m/s</b></p>';
    q('#c14bu').style.width=(E>0?U/E*100:0)+'%';q('#c14bk').style.width=(E>0?K/E*100:0)+'%';
  };
  ['#c14d'].forEach(s=>{q(s).onchange=a});
  ['#c14F','#c14S','#c14t'].forEach(s=>q(s).oninput=a);
  ['#c14m','#c14h0','#c14v0','#c14h'].forEach(s=>q(s).oninput=b);
  a();b();
},

questions:[
 {id:'chem14-1',src:'模擬會考',q:'下列哪一種情形中，力對物體「不作功」？',img:'',
  opts:['重力對自由下落的物體','摩擦力使滑行中的木塊逐漸停下','人提著水桶在水平路面上等速行走時，手對水桶的向上拉力','用水平力推箱子使其沿力的方向前進'],ans:2,
  exp:'手的拉力向上，水桶位移為水平方向，F 與 S 垂直，不作功。A 為正功、B 為負功、D 為正功。'},
 {id:'chem14-2',src:'模擬會考',q:'以 20 N 的水平力推木箱，使其沿力的方向前進 5 公尺，歷時 4 秒，則推力所作的功與功率分別為何？',img:'',
  opts:['100 J、25 W','100 J、5 W','80 J、20 W','400 J、100 W'],ans:0,
  exp:'W＝F×S＝20×5＝100 J；P＝W／t＝100÷4＝25 W。'},
 {id:'chem14-3',src:'模擬會考',q:'質量不變的物體，若速率變為原來的 2 倍，則其動能變為原來的幾倍？',img:'',
  opts:['1/2 倍','2 倍','4 倍','8 倍'],ans:2,
  exp:'Eₖ＝½mv²，動能與速率的平方成正比，速率變 2 倍，動能變 2²＝4 倍。'},
 {id:'chem14-4',src:'模擬會考',q:'質量 1 kg 的物體由 5 公尺高處靜止自由落下（不計空氣阻力，g＝9.8 m/s²），剛落到地面時的動能約為多少焦耳？',img:'',
  opts:['4.9 J','9.8 J','49 J','98 J'],ans:2,
  exp:'只受重力，力學能守恆：落地動能＝起點位能＝mgh＝1×9.8×5＝49 J。'},
 {id:'chem14-5',src:'模擬會考',q:'下列有關能量轉換的敘述，何者正確？',img:'',
  opts:['日光燈照明：光能轉換成電能','烤箱加熱食物：電能轉換成熱能','小朋友溜滑梯：動能完全轉換成重力位能','太陽能汽車行駛：動能轉換成電能再轉換成光能'],ans:1,
  exp:'烤箱是電能→熱能。日光燈為電能→光能；溜滑梯為重力位能→動能及熱能；太陽能汽車為光能→電能→動能。'}
]
};

/* ===================== 理化 主題十五：轉動與簡單機械 ===================== */
window.CHEM_PHYS_DATA.chem15 = {
notes: `
<div class="${BC}">
  <h4>一、轉動與力矩</h4>
  <div class="tblwrap"><table>
   <tr><th>轉動</th><td><b>定義</b>：物體受力後，以一點或一軸線為中心而發生的繞旋運動。<b>發生條件</b>：<span class="cloze">①存在支點　②受力的作用，且力的作用線不能通過支點</span></td></tr>
   <tr><th>力矩 L</th><td>用來描述<b>改變物體轉動趨勢</b>的物理量；大小代表改變轉動效果的程度。轉動效果受<b>施力 F 大小</b>與<b>力臂 d 長短</b>的乘積影響：<span class="cloze">L ＝ F × d</span>；單位 kgw·m、gw·cm、N·m（<b>不是焦耳</b>）</td></tr>
   <tr><th>力臂 d</th><td>由<span class="cloze">支點到力的作用線之垂直距離</span></td></tr>
   <tr><th>性質</th><td>①力矩有方向性：<b>順時針</b>、<b>逆時針</b>　②力矩合成：<b>同向相加、反向相減</b>　③施力作用點固定時：力的作用線與槓桿<b>垂直</b>時力臂最長、轉動效果最大；作用線<b>通過支點</b>時力臂＝0、不產生力矩</td></tr>
  </table></div>
  <svg viewBox="0 0 300 190" class="w-full max-w-sm" role="img" aria-label="力臂是支點到力作用線的垂直距離">
   <defs>
    <marker id="c15bl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker>
    <marker id="c15rd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor">
    <rect x="40" y="76" width="170" height="8" fill="#a8a29e" fill-opacity=".6" stroke="currentColor"/>
    <polygon points="40,84 30,100 50,100" fill="currentColor" fill-opacity=".5"/><text x="40" y="116" text-anchor="middle">支點 O</text>
    <path d="M200 80V30" stroke="#3b82f6" stroke-width="2.4" marker-end="url(#c15bl)"/><text x="206" y="34" fill="#3b82f6">F₁（垂直，力臂最長）</text>
    <path d="M200 80L250 30" stroke="#ef4444" stroke-width="2.4" marker-end="url(#c15rd)"/><text x="232" y="22" fill="#ef4444">F₂（斜向）</text>
    <path d="M200 80L120 160" stroke="#ef4444" stroke-dasharray="4" stroke-opacity=".7"/>
    <path d="M40 80L120 160" stroke="currentColor" stroke-dasharray="4"/>
    <text x="64" y="132" text-anchor="start">d₂（F₂ 的力臂）</text>
    <path d="M40 68H200M40 64V72M200 64V72" stroke="currentColor"/><text x="120" y="62" text-anchor="middle">d₁ ＝ 力臂</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>現象分析</th><th>合力</th><th>合力矩</th><th>舉例</th></tr>
   <tr><td><b>靜力平衡</b></td><td>＝0</td><td>＝0</td><td>各種靜止的物體</td></tr>
   <tr><td><b>僅移動平衡</b></td><td>＝0</td><td>≠0</td><td>移動狀態不變而改變轉動狀態，如轉動水龍頭開關</td></tr>
   <tr><td><b>僅轉動平衡</b></td><td>≠0</td><td>＝0</td><td>轉動狀態不變而作加速度運動，如自由落體</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、槓桿原理</h4>
  <p>槓桿達<b>轉動平衡</b>時，<span class="cloze">合力矩＝0</span>，施力力矩恰等於抗力力矩：<span class="cloze">施力 × 施力臂 ＝ 抗力 × 抗力臂</span>。</p>
  <h4>三、簡單機械</h4>
  <p><b>意義</b>：利用功能轉換原理，設計製成可傳遞能量、幫助人們作功的簡易裝置。<b>使用目的</b>：①省力（但費時）　②省時（但費力）　③改變施力方向。→ <span class="cloze">無論何種機械，均無法達到省功的目的</span>。</p>
  <svg viewBox="0 0 450 170" class="w-full max-w-2xl" role="img" aria-label="三類槓桿">
   <defs>
    <marker id="c15b2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker>
    <marker id="c15r2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    ${[['支點在中','施力臂＞抗力臂：省力','＜：費力；＝：天平（改方向）',40,'d',10,125],['施力在中','施力臂＜抗力臂：費力（省時）','麵包夾、掃把、棒球棒、船槳',5,'u',65,125],['抗力在中','施力臂＞抗力臂：省力（費時）','裁紙刀、釘書機、瓶蓋起子',5,'d',125,65]].map(function(c,i){var x0=10+i*150,fx=x0+c[3],ax,sx,sd,ad;
      /* c[5]=抗力x offset,c[6]=施力x offset (for 3rd: swap) */
      var loadX=x0+(i===0?10:(i===1?125:65)),forceX=x0+(i===0?125:(i===1?65:125));
      var forceUp=(i!==0),loadDown=true,fy=forceUp?'M'+forceX+' 124V94':'M'+forceX+' 58V88';
      return '<rect x="'+x0+'" y="88" width="135" height="8" fill="#a8a29e" fill-opacity=".6" stroke="currentColor"/><polygon points="'+fx+',96 '+(fx-9)+',112 '+(fx+9)+',112" fill="currentColor" fill-opacity=".5"/><path d="'+fy+'" stroke="#ef4444" stroke-width="2.4" fill="none" marker-end="url(#c15r2)"/><path d="M'+loadX+' 58V88" stroke="#3b82f6" stroke-width="2.4" fill="none" marker-end="url(#c15b2)"/><text x="'+(x0+68)+'" y="22" font-weight="bold">'+c[0]+'</text><text x="'+(x0+68)+'" y="142">'+c[1]+'</text><text x="'+(x0+68)+'" y="158" font-size="10" opacity=".8">'+c[2]+'</text>'}).join('')}
    <text x="225" y="40"><tspan fill="#ef4444">紅：施力</tspan>　<tspan fill="#3b82f6">藍：抗力（負重）</tspan></text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>槓桿種類</th><th>臂長關係</th><th>效果</th><th>舉例</th></tr>
   <tr><td rowspan="3"><b>支點在中</b></td><td>施力臂＞抗力臂</td><td>省力（費時）</td><td>剪鐵皮剪刀、鉗子、拔釘器</td></tr>
   <tr><td>施力臂＜抗力臂</td><td>費力（省時）</td><td>剪紙的剪刀、剪髮的剪刀</td></tr>
   <tr><td>施力臂＝抗力臂</td><td>僅改變施力方向</td><td>天平</td></tr>
   <tr><td><b>施力在中</b></td><td>施力臂＜抗力臂</td><td>費力（省時）</td><td>麵包夾、掃把、棒球棒、船槳</td></tr>
   <tr><td><b>抗力在中</b></td><td>施力臂＞抗力臂</td><td>省力（費時）</td><td>裁紙刀、釘書機、瓶蓋起子</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="3">輪軸（輪轉一圈，軸也轉一圈）</th></tr>
   <tr><td><b>施力在輪</b></td><td>施力臂（R輪）＞抗力臂（R軸）→ <b>省力</b>（費時）</td><td>喇叭鎖、水龍頭、汽車方向盤、自行車腳踏板、螺絲起子</td></tr>
   <tr><td><b>施力在軸</b></td><td>施力臂（R軸）＜抗力臂（R輪）→ <b>費力</b>（省時）</td><td>擀麵棍、汽（機）車輪子</td></tr>
  </table></div>
  <svg viewBox="0 0 300 160" class="w-full max-w-sm" role="img" aria-label="定滑輪與動滑輪">
   <defs>
    <marker id="c15r3" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M30 10H130M170 10H270" stroke="currentColor" stroke-width="2"/>
    <path d="M80 10V40" stroke="currentColor"/><circle cx="80" cy="55" r="15" fill="#a8a29e" fill-opacity=".4" stroke="currentColor"/>
    <path d="M65 55V118M95 55V100" stroke="currentColor" fill="none"/><rect x="53" y="118" width="24" height="18" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/><text x="65" y="131">W</text>
    <path d="M95 100V134" stroke="#ef4444" stroke-width="2.4" marker-end="url(#c15r3)"/><text x="108" y="130" fill="#ef4444">F</text>
    <text x="80" y="154">定滑輪：僅改變施力方向</text>
    <path d="M190 10V80" stroke="currentColor"/><circle cx="205" cy="80" r="15" fill="#a8a29e" fill-opacity=".4" stroke="currentColor"/>
    <path d="M190 80Q190 95 205 95Q220 95 220 80V45" stroke="currentColor" fill="none"/>
    <path d="M220 60V28" stroke="#ef4444" stroke-width="2.4" marker-end="url(#c15r3)"/><text x="234" y="40" fill="#ef4444">F</text>
    <path d="M205 95V112" stroke="currentColor"/><rect x="192" y="112" width="26" height="18" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6"/><text x="205" y="125">W</text>
    <text x="215" y="154">動滑輪：省力 1/2、費時 2 倍</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>滑輪</th><th>說明</th><th>舉例</th></tr>
   <tr><td><b>定滑輪</b></td><td>施力臂＝抗力臂（r）→ 僅改變施力方向</td><td>窗簾軌道滑輪、釣魚竿、國旗桿、縫紉機</td></tr>
   <tr><td><b>動滑輪</b></td><td>施力臂＝2 倍抗力臂（2r）→ <span class="cloze">省力 1/2，費時兩倍</span>；欲使物體上升 L，需施力拉動 2×L</td><td>搬運重物</td></tr>
   <tr><td><b>齒輪</b></td><td>各組成齒輪在轉動過程中，<b>轉動的輪齒數均相同</b></td><td>腳踏車、鐘錶</td></tr>
  </table></div>
  <svg viewBox="0 0 260 150" class="w-full max-w-xs" role="img" aria-label="斜面">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <polygon points="30,120 230,120 230,40" fill="#a8a29e" fill-opacity=".3" stroke="currentColor"/>
    <circle cx="150" cy="87" r="9" fill="#3b82f6" fill-opacity=".5" stroke="#3b82f6" transform="translate(-4,-6)"/>
    <text x="122" y="70">L（斜邊）</text><text x="244" y="84" text-anchor="start">H</text><text x="130" y="138">θ 越小越省力、越費時</text>
    <text x="60" y="112">θ</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>斜面</th><td>不計摩擦，只要克服<b>重力沿斜面方向的分力 f（下滑力）</b>即可沿斜面上推：由相似三角形 <span class="cloze">f／W ＝ H／L</span>，即 <span class="cloze">f ＝ W × H／L</span>；<b>θ 越小，越省力也越費時</b>。例：無障礙坡道、楔子（刀、斧）、逃生滑梯</td></tr>
   <tr><th>螺旋</th><td>斜面的變形；螺紋轉 1 圈，上或下移動 <b>1 個螺距</b>；<b>螺紋愈密、螺距愈小 → 愈省力</b>。例：螺旋起重機、螺絲釘</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 轉動條件：<b>要有支點</b>，且<b>力的作用線不通過支點</b>（通過支點則力臂＝0、不產生力矩）。</li>
 <li class="${TP}">⚠️ <b>力矩 L＝F×d</b>，d 是支點到「力的作用線」的<b>垂直距離</b>（不是支點到作用點的距離）；單位 <b>N·m、kgw·m、gw·cm（不是焦耳）</b>。</li>
 <li class="${TP}">⚠️ 力的作用線與槓桿<b>垂直</b>時力臂最長、轉動效果最大；力矩有<b>順時針、逆時針</b>之分，<b>同向相加、反向相減</b>。</li>
 <li class="${TP}">⚠️ 平衡類型：<b>靜力平衡（合力＝0 且合力矩＝0）</b>；僅移動平衡（合力 0、合力矩≠0，如轉水龍頭）；僅轉動平衡（合力≠0、合力矩 0，如自由落體）。</li>
 <li class="${TP}">⚠️ <b>槓桿平衡：施力×施力臂＝抗力×抗力臂</b>（合力矩為 0）；臂長要用<b>垂直距離</b>。</li>
 <li class="${TP}">⚠️ <b>省力必費時（費距離）、省時必費力；沒有任何簡單機械能省功</b>。</li>
 <li class="${TP}">⚠️ 槓桿分類：<b>支點在中</b>可省力、費力或只改變方向（天平）；<b>施力在中一定費力</b>（麵包夾、掃把、棒球棒、船槳）；<b>抗力在中一定省力</b>（裁紙刀、釘書機、瓶蓋起子）。</li>
 <li class="${TP}">⚠️ 輪軸：<b>施力在輪省力</b>（方向盤、水龍頭、螺絲起子）；<b>施力在軸費力</b>（擀麵棍、車輪）。</li>
 <li class="${TP}">⚠️ <b>定滑輪</b>只改變施力方向；<b>動滑輪省力 1/2、費時兩倍</b>（物體上升 L，繩子要拉 2L）。</li>
 <li class="${TP}">⚠️ 斜面：<b>f＝W×H／L</b>，傾角 θ 越小越省力越費時；螺旋是斜面的變形，<b>螺距越小越省力</b>。</li>
 <li class="${TP}">⚠️ 齒輪：互相咬合的齒輪轉動時，<b>通過的輪齒數相同</b>（齒數多的轉得慢）。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">⚖️ 槓桿平衡計算機</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>抗力 W<input id="c15w" type="number" min="0" step="any" value="40" class="${IN}"></label>
   <label>抗力臂<input id="c15wl" type="number" min="0" step="any" value="1.5" class="${IN}"></label>
   <label>施力臂<input id="c15fl" type="number" min="0" step="any" value="2" class="${IN}"></label></div>
  <div id="c15o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🔄 力矩合成（支點為 O）</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   ${[1,2,3].map(function(i){return '<label>F'+i+'<input id="c15a'+i+'" type="number" min="0" step="any" value="'+[10,20,0][i-1]+'" class="'+IN+'"></label><label>力臂 d'+i+'<input id="c15b'+i+'" type="number" min="0" step="any" value="'+[2,1,1][i-1]+'" class="'+IN+'"></label><label>方向<select id="c15c'+i+'" class="'+IN+'"><option value="1">順時針</option><option value="-1"'+(i===2?' selected':'')+'>逆時針</option></select></label>'}).join('')}</div>
  <div id="c15m" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🛠️ 簡單機械：省力與費距離</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>機械<select id="c15t" class="${IN}"><option value="s">斜面</option><option value="p">動滑輪</option><option value="w">輪軸（施力在輪）</option></select></label>
   <label>物重 W<input id="c15mw" type="number" min="0" step="any" value="100" class="${IN}"></label>
   <label id="c15la">斜面高 H<input id="c15x" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label id="c15lb">斜面長 L<input id="c15y" type="number" min="0" step="any" value="5" class="${IN}"></label></div>
  <div id="c15r" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const W=n('#c15w'),wl=n('#c15wl'),fl=n('#c15fl'),o=q('#c15o');
    if(fl<=0||wl<=0){o.textContent='請輸入大於 0 的力臂';return}
    const F=W*wl/fl,ma=fl/wl;
    o.innerHTML='<p>抗力力矩 ＝ '+r(W)+' × '+r(wl)+' ＝ '+r(W*wl)+'</p><p>平衡時施力 F ＝ 抗力力矩 ÷ 施力臂 ＝ <b>'+r(F)+'</b></p><p>'+(fl>wl?'施力臂＞抗力臂 → <b>省力</b>（施力移動距離為抗力的 '+r(ma)+' 倍，費時）':fl<wl?'施力臂＜抗力臂 → <b>費力</b>（但省時）':'施力臂＝抗力臂 → 僅改變施力方向')+'</p><p class="opacity-70">施力 × 施力移動距離 ＝ 抗力 × 抗力移動距離，不省功</p>';
  };
  const b=()=>{
    let tot=0,s='';
    [1,2,3].forEach(i=>{const L=n('#c15a'+i)*n('#c15b'+i)*(+q('#c15c'+i).value);tot+=L;s+='<p>F'+i+' 力矩 ＝ '+r(Math.abs(L))+'（'+(L>=0?'順':'逆')+'時針）</p>'});
    q('#c15m').innerHTML=s+'<p>合力矩 ＝ <b>'+r(Math.abs(tot))+'</b>'+(Math.abs(tot)<1e-9?'（＝ 0，轉動平衡）':'（'+(tot>0?'順':'逆')+'時針方向轉動）')+'</p>';
  };
  const c=()=>{
    const t=q('#c15t').value,W=n('#c15mw'),x=n('#c15x'),y=n('#c15y'),o=q('#c15r');
    const la=q('#c15la'),lb=q('#c15lb');
    la.firstChild.textContent=t==='s'?'斜面高 H':t==='w'?'輪半徑 R輪':'（不需填）';
    lb.firstChild.textContent=t==='s'?'斜面長 L':t==='w'?'軸半徑 R軸':'（不需填）';
    let F,ratio,txt;
    if(t==='s'){if(y<=0||x>y){o.textContent='需 0 ＜ H ≤ L';return}F=W*x/y;ratio=y/x;txt='斜面：f ＝ W×H／L'}
    else if(t==='p'){F=W/2;ratio=2;txt='動滑輪：省力 1/2'}
    else{if(x<=0||y<=0){o.textContent='請輸入半徑';return}F=W*y/x;ratio=x/y;txt='輪軸（施力在輪）：F ＝ W × R軸／R輪'}
    o.innerHTML='<p>'+txt+' → 施力 ≈ <b>'+r(F)+'</b>（'+(F<W?'省力':F>W?'費力':'同重')+'）</p><p>施力移動距離為物體移動距離的 <b>'+r(ratio)+' 倍</b>（'+(ratio>1?'費時':'省時')+'）</p><p class="opacity-70">施力 × 移動距離 ＝ 物重 × 物體移動距離 → 不省功</p>';
  };
  ['#c15w','#c15wl','#c15fl'].forEach(s=>q(s).oninput=a);
  [1,2,3].forEach(i=>['#c15a','#c15b','#c15c'].forEach(p=>{q(p+i).oninput=b;q(p+i).onchange=b}));
  ['#c15t','#c15mw','#c15x','#c15y'].forEach(s=>{q(s).oninput=c;q(s).onchange=c});
  a();b();c();
},

questions:[
 {id:'chem15-1',src:'模擬會考',q:'以 20 N 的力垂直施於長 0.3 m 的板手末端來旋緊螺帽，此力產生的力矩大小為何？',img:'',
  opts:['0.015 N·m','6 N·m','6 J','60 N·m'],ans:1,
  exp:'力矩 L＝F×d＝20×0.3＝6 N·m。力矩單位是 N·m，不是焦耳（J），故 6 J 為陷阱。'},
 {id:'chem15-2',src:'模擬會考',q:'蹺蹺板左端坐 40 kgw 的大人，距支點 1.5 m。若要使蹺蹺板平衡，右端 30 kgw 的小孩應坐在距支點多遠處？',img:'',
  opts:['1.0 m','1.5 m','2.0 m','2.5 m'],ans:2,
  exp:'平衡時合力矩為 0：40×1.5＝30×d → d＝2.0 m。'},
 {id:'chem15-3',src:'模擬會考',q:'下列何者屬於費力（但省時）的槓桿？',img:'',
  opts:['鉗子','拔釘器','瓶蓋起子','掃把'],ans:3,
  exp:'掃把屬「施力在中」，施力臂＜抗力臂，費力省時。鉗子、拔釘器支點在中且施力臂較長（省力）；瓶蓋起子抗力在中（省力）。'},
 {id:'chem15-4',src:'模擬會考',q:'利用一個動滑輪（不計滑輪重與摩擦）將 60 kgw 的重物提高 2 m，所需的施力與繩子被拉動的長度分別為何？',img:'',
  opts:['30 kgw、4 m','30 kgw、2 m','60 kgw、2 m','120 kgw、1 m'],ans:0,
  exp:'動滑輪省力 1/2：施力 30 kgw；費時（距離）兩倍：物體上升 2 m，繩子要拉 4 m。施力×距離＝30×4＝60×2，作功相同。'},
 {id:'chem15-5',src:'模擬會考',q:'以斜面將 100 kgw 的物體推到 2 m 高處，斜面長 5 m（不計摩擦力），則所需施力與施力所作的功分別為何？',img:'',
  opts:['40 kgw、200 kgw·m','40 kgw、500 kgw·m','100 kgw、200 kgw·m','20 kgw、100 kgw·m'],ans:0,
  exp:'f＝W×H／L＝100×2／5＝40 kgw；功＝f×L＝40×5＝200 kgw·m＝W×H（與直接舉高相同），可見簡單機械不省功。'}
]
};

/* ===================== 理化 主題十六：電與生活 ===================== */
window.CHEM_PHYS_DATA.chem16 = {
notes: `
<div class="${BC}">
  <h4>一、電的基本認識</h4>
  <div class="tblwrap"><table>
   <tr><th>電性</th><td>可分為<b>正、負</b>兩種電性：<span class="cloze">同性相斥，異性相吸</span></td></tr>
   <tr><th>電荷</th><td>具有電性的單元，稱為電荷，可分為正電荷與負電荷</td></tr>
   <tr><th>電量 Q</th><td>電荷量的多寡；單位<b>庫侖（C）</b>。<b>基本電荷 e</b>：一個質子或一個電子所帶的電量，<span class="cloze">1 e ＝ 1.6×10⁻¹⁹ C</span>；<span class="cloze">1 C ＝ 6.24×10¹⁸ e</span></td></tr>
   <tr><th>導體</th><td>電子可在組成原子間<b>自由移動</b>的物體，如金屬、石墨</td></tr>
   <tr><th>絕緣體</th><td>電子<b>無法</b>在組成原子間自由移動的物體，如塑膠、毛皮</td></tr>
  </table></div>
  <h4>二、靜電感應與起電</h4>
  <svg viewBox="0 0 320 130" class="w-full max-w-md" role="img" aria-label="帶負電起電棒靠近金屬球產生靜電感應">
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <rect x="20" y="52" width="80" height="26" rx="6" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/>
    <text x="40" y="70">－</text><text x="60" y="70">－</text><text x="80" y="70">－</text>
    <text x="60" y="44" font-size="11">帶負電起電棒</text>
    <circle cx="220" cy="65" r="45" fill="#a8a29e" fill-opacity=".25" stroke="currentColor"/>
    <g fill="#ef4444"><text x="192" y="50">＋</text><text x="184" y="68">＋</text><text x="192" y="86">＋</text></g>
    <g fill="#3b82f6"><text x="248" y="50">－</text><text x="256" y="68">－</text><text x="248" y="86">－</text></g>
    <text x="220" y="124" font-size="11">電中性金屬球：近端感應出異性、遠端同性（整體仍電中性）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>靜電感應</th><td>帶電體靠近電中性<b>導體</b>時，因靜電力作用，使導體發生<b>正負電荷暫時分離</b>的現象（發生靜電感應的物體仍為<b>電中性</b>）</td></tr>
   <tr><th>摩擦起電</th><td>兩<b>絕緣體</b>互相摩擦後，因表面電子轉移而使兩物體帶<b>相反電性</b>。①毛皮帶<b>正電</b>、塑膠尺帶<b>負電</b>　②玻棒帶<b>正電</b>、絲絹帶<b>負電</b></td></tr>
   <tr><th>感應起電</th><td>以靜電感應原理，使金屬（導體）由電中性轉而帶電。①金屬所帶電性與起電棒<span class="cloze">相異</span>　②起電後，起電棒電量<span class="cloze">不變</span></td></tr>
   <tr><th>接觸起電</th><td>帶電體與原本電中性的金屬接觸，使金屬轉而帶電。①金屬所帶電性與起電棒<span class="cloze">相同</span>　②起電後，起電棒電量<span class="cloze">減少</span></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、基本電路分析</h4>
  <svg viewBox="0 0 440 170" class="w-full max-w-2xl" role="img" aria-label="串聯電路與並聯電路">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <text x="105" y="14" font-weight="bold">串聯</text><text x="335" y="14" font-weight="bold">並聯</text>
    <path d="M30 40H70M110 40H140M180 40H200V130H30V82M30 68V40" stroke="currentColor" fill="none"/>
    <path d="M20 68H40M25 82H35" stroke="currentColor" stroke-width="2"/>
    <rect x="70" y="30" width="40" height="20" fill="#f59e0b" fill-opacity=".3" stroke="#f59e0b"/><text x="90" y="44">R₁</text>
    <rect x="140" y="30" width="40" height="20" fill="#10b981" fill-opacity=".3" stroke="#10b981"/><text x="160" y="44">R₂</text>
    <text x="105" y="104">I 相同；V ＝ V₁＋V₂</text><text x="105" y="120">R ＝ R₁＋R₂；V₁／V₂ ＝ R₁／R₂</text>
    <path d="M250 40H300M340 40H400V130H250V82M250 68V40M250 100H300M340 100H400M400 40V100" stroke="currentColor" fill="none"/>
    <path d="M240 68H260M245 82H255" stroke="currentColor" stroke-width="2"/>
    <rect x="300" y="30" width="40" height="20" fill="#f59e0b" fill-opacity=".3" stroke="#f59e0b"/><text x="320" y="44">R₁</text>
    <rect x="300" y="90" width="40" height="20" fill="#10b981" fill-opacity=".3" stroke="#10b981"/><text x="320" y="104">R₂</text>
    <text x="330" y="150">V 相同；I ＝ I₁＋I₂；I₁／I₂ ＝ R₂／R₁</text>
    <text x="330" y="166">1／R ＝ 1／R₁＋1／R₂</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>項目</th><th>說明</th><th>關係式與單位</th></tr>
   <tr><td><b>電壓 V</b></td><td>電位差，驅使電子在導線中流動；單位電量在電路裝置兩端的能量差。<b>串聯</b>：總電壓＝各裝置電壓相加，電壓與電阻<b>成正比</b>分配；<b>並聯</b>：總電壓＝任一路電壓</td><td><span class="cloze">V ＝ ΔE／Q</span>（伏特 V ＝ 焦耳／庫侖）；串聯 V₁／V₂ ＝ R₁／R₂</td></tr>
   <tr><td><b>電流 I</b></td><td>電流：<b>正電荷</b>的流動（假想）；電子流：<b>負電荷</b>的流動（實際）。<b>串聯</b>：總電流＝任一裝置電流；<b>並聯</b>：總電流＝各路電流相加，分路電流與電阻<b>成反比</b></td><td><span class="cloze">I ＝ Q／t</span>（安培 A ＝ 庫侖／秒）；並聯 I₁／I₂ ＝ R₂／R₁</td></tr>
   <tr><td><b>電阻 R</b></td><td>電子在導體中流動時與原子碰撞造成的阻礙；在其他條件固定下，與導線<b>長度成正比</b>、與<b>截面積成反比</b></td><td><span class="cloze">R ＝ V／I</span>（歐姆 Ω ＝ 伏特／安培）</td></tr>
   <tr><td colspan="3"><b>總電阻</b>：串聯 <span class="cloze">R串 ＝ R₁＋R₂</span>（比任一個都大）；並聯 <span class="cloze">R並 ＝ R₁R₂／(R₁＋R₂)</span>（比任一個都小）。串聯裝置越多總電阻越大；並聯分路越多總電阻越小。→ <b>R串 ＞ R₁ 或 R₂ ＞ R並</b></td></tr>
   <tr><td><b>歐姆定律</b></td><td>導體的電壓和電流成正比（V／I＝定值）。並非所有導體都遵守，如發光二極體（LED）→ 遵守者稱<b>歐姆式導體</b>，反之為<b>非歐姆式導體</b></td><td>V‑I 圖：歐姆式為過原點斜直線</td></tr>
   <tr><td><b>電表</b></td><td><b>伏特計（電壓計）</b>與待測電器<b>並聯</b>、正極接電源正極；<b>安培計（電流計）</b>與待測電器<b>串聯</b>。先歸零，再由<b>大至小</b>逐漸改變測量範圍</td><td></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、電流熱效應與電功率</h4>
  <p><b>電流熱效應</b>：電流流經電阻，將電能轉換成光能與熱能的現象。電子的電能在經過電源時被補充，經過導線與電阻時因轉換成其他形式而減少。</p>
  <div class="tblwrap"><table>
   <tr><th>電能</th><td><span class="cloze">ΔE ＝ Q×V ＝ I×V×t ＝ I²×R×t ＝ (V²／R)×t</span>（ΔE：焦耳 J；Q：庫侖 C；V：伏特；I：安培；R：歐姆；t：秒）</td></tr>
   <tr><th>電功率 P</th><td>單位時間內，電源提供或電阻（器）消耗的電能：<span class="cloze">P ＝ ΔE／t ＝ I×V ＝ I²×R ＝ V²／R</span>；單位瓦特 W；<b>ΔE ＝ P×t</b></td></tr>
   <tr><th>性質</th><td>①燈泡電功率愈大，愈耗能、愈亮：<b>串聯</b>電路上電阻越大者電功率越<b>大</b>；<b>並聯</b>電路上電阻越大者電功率越<b>小</b>　②總功率＝各裝置功率加總（消耗總功率＝電源提供總功率）　③電器設計是選用材料控制電阻，可由<b>額定標示</b>（如 110 V、550 W）求出電阻 R＝V²／P</td></tr>
  </table></div>
  <h4>五、電與生活</h4>
  <div class="tblwrap"><table>
   <tr><th>直流電（DC）</th><td>不隨時間改變流向；電源正負極固定，電流流向固定</td></tr>
   <tr><th>交流電（AC）</th><td>會隨時間改變流向；電源沒有正負極之分，電流大小與方向會作<b>規律性週期變化</b></td></tr>
   <tr><th>電的傳送</th><td>以<b>高電壓、低電流</b>傳送；若提升電壓成 n 倍，輸送時耗損功率降為 <span class="cloze">1／n²</span> 倍</td></tr>
   <tr><th>電費計算</th><td>用戶端裝設<b>瓦時計（電錶）</b>；以「度」計價：<span class="cloze">1 度 ＝ 1000 瓦 × 1 小時 ＝ 3.6×10⁶ J</span></td></tr>
   <tr><th>用電安全</th><td><b>斷路</b>：電路中電流無法流通；<b>短路</b>：電器與導線<b>並聯</b>，絕大部分電流經該導線流過而不經過電器；<b>導線</b>的安全負載電流要<b>大於</b>電器所需電流；<b>保險絲</b>限定值在<b>小於</b>導線安全負載電流的前提下儘量大</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>同性相斥、異性相吸</b>；<b>1 e＝1.6×10⁻¹⁹ C</b>、<b>1 C＝6.24×10¹⁸ e</b>（別把指數與倍數弄反）。</li>
 <li class="${TP}">⚠️ 摩擦起電：<b>毛皮帶正電、塑膠尺帶負電；玻棒帶正電、絲絹帶負電</b>；兩絕緣體摩擦後帶<b>相反電性</b>（電子轉移，不是創造電荷）。</li>
 <li class="${TP}">⚠️ <b>感應起電</b>：金屬電性與起電棒<b>相異</b>，起電棒電量<b>不變</b>；<b>接觸起電</b>：金屬電性與起電棒<b>相同</b>，起電棒電量<b>減少</b>。靜電感應中的導體整體仍是<b>電中性</b>。</li>
 <li class="${TP}">⚠️ 電流方向（假想）是<b>正電荷</b>流動方向，與實際<b>電子流</b>方向相反。</li>
 <li class="${TP}">⚠️ <b>串聯</b>：I 相同、V 相加、R 相加，<b>V 與 R 成正比</b>；<b>並聯</b>：V 相同、I 相加，<b>I 與 R 成反比</b>、1／R 相加。</li>
 <li class="${TP}">⚠️ <b>並聯總電阻比任一分路都小</b>（R並＝R₁R₂／(R₁＋R₂)）；<b>串聯總電阻比任一個都大</b>：R串＞R₁或R₂＞R並。</li>
 <li class="${TP}">⚠️ <b>伏特計並聯、安培計串聯</b>；使用前先歸零、<b>由大量程往小量程</b>試測。</li>
 <li class="${TP}">⚠️ <b>電阻與導線長度成正比、與截面積成反比</b>；歐姆定律只適用歐姆式導體（LED 不是）。</li>
 <li class="${TP}">⚠️ 電功率 <b>P＝IV＝I²R＝V²／R</b>：<b>串聯比 I²R（R 大功率大）、並聯比 V²／R（R 大功率小）</b>；ΔE＝P×t（J＝W×s）。</li>
 <li class="${TP}">⚠️ <b>1 度＝1 kWh＝3.6×10⁶ J</b>；度數＝功率（kW）×時間（h）。</li>
 <li class="${TP}">⚠️ 輸電：<b>高電壓、低電流</b>以減少耗損；電壓提高 n 倍，耗損功率降為 <b>1／n²</b>。</li>
 <li class="${TP}">⚠️ <b>短路</b>是電器與導線<b>並聯</b>（電流不經電器、電流過大危險）；<b>斷路</b>是電流無法流通；保險絲要<b>小於</b>導線安全負載電流。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🔌 串並聯電路計算機</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>連接方式<select id="c16m" class="${IN}"><option value="s">串聯</option><option value="p">並聯</option></select></label>
   <label>電源電壓 V<input id="c16v" type="number" min="0" step="any" value="9" class="${IN}"></label>
   <label>R₁（Ω）<input id="c16r1" type="number" min="0" step="any" value="3" class="${IN}"></label>
   <label>R₂（Ω）<input id="c16r2" type="number" min="0" step="any" value="6" class="${IN}"></label></div>
  <div id="c16o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">💡 電費與電功率</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>電器功率 W<input id="c16p" type="number" min="0" step="any" value="2000" class="${IN}"></label>
   <label>額定電壓 V<input id="c16u" type="number" min="0" step="any" value="110" class="${IN}"></label>
   <label>每日使用 小時<input id="c16h" type="number" min="0" step="any" value="3" class="${IN}"></label>
   <label>天數<input id="c16d" type="number" min="0" step="any" value="1" class="${IN}"></label>
   <label class="col-span-2">每度電價（元，自行填入）<input id="c16c" type="number" min="0" step="any" value="3" class="${IN}"></label></div>
  <div id="c16e" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🗼 高壓輸電耗損</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>輸送功率 kW<input id="c16tp" type="number" min="0" step="any" value="1000" class="${IN}"></label>
   <label>輸電電壓 kV<input id="c16tv" type="number" min="0" step="any" value="10" class="${IN}"></label>
   <label>線路電阻 Ω<input id="c16tr" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label class="col-span-3">升壓倍數 n<input id="c16tn" type="number" min="1" step="any" value="10" class="${IN}"></label></div>
  <div id="c16t" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">⚡ 電量與基本電荷</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>電流 I（A）<input id="c16qi" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label>時間 t（s）<input id="c16qt" type="number" min="0" step="any" value="3" class="${IN}"></label></div>
  <div id="c16q" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const g=x=>(x>0&&(x<0.01||x>=1e6))?x.toExponential(2):r(x);
  const a=()=>{
    const m=q('#c16m').value,V=n('#c16v'),R1=n('#c16r1'),R2=n('#c16r2'),o=q('#c16o');
    if(R1<=0||R2<=0){o.textContent='電阻需大於 0';return}
    let s;
    if(m==='s'){const R=R1+R2,I=V/R;s='<p>R總 ＝ R₁＋R₂ ＝ <b>'+r(R)+' Ω</b>（＞ 任一電阻）</p><p>I總 ＝ V／R ＝ <b>'+r(I)+' A</b>（兩電阻電流相同）</p><p>V₁ ＝ '+r(I*R1)+' V，V₂ ＝ '+r(I*R2)+' V（V₁／V₂ ＝ R₁／R₂）</p><p>P₁ ＝ '+r(I*I*R1)+' W，P₂ ＝ '+r(I*I*R2)+' W；P總 ＝ '+r(V*I)+' W（R 大者功率大）</p>'}
    else{const R=R1*R2/(R1+R2),I1=V/R1,I2=V/R2;s='<p>R總 ＝ R₁R₂／(R₁＋R₂) ＝ <b>'+r(R)+' Ω</b>（＜ 任一電阻）</p><p>I₁ ＝ '+r(I1)+' A，I₂ ＝ '+r(I2)+' A；I總 ＝ <b>'+r(I1+I2)+' A</b>（I₁／I₂ ＝ R₂／R₁）</p><p>兩電阻電壓皆 ＝ '+r(V)+' V</p><p>P₁ ＝ '+r(V*I1)+' W，P₂ ＝ '+r(V*I2)+' W；P總 ＝ '+r(V*(I1+I2))+' W（R 大者功率小）</p>'}
    o.innerHTML=s;
  };
  const b=()=>{
    const P=n('#c16p'),U=n('#c16u'),h=n('#c16h'),d=n('#c16d'),c=n('#c16c'),o=q('#c16e');
    const kwh=P/1000*h*d;
    o.innerHTML='<p>用電量 ＝ '+r(P/1000)+' kW × '+r(h*d)+' h ＝ <b>'+r(kwh)+' 度</b>（＝ '+g(kwh*3.6e6)+' J）</p><p>電費 ≈ '+r(kwh*c)+' 元（依你填的電價）</p>'+(U>0&&P>0?'<p>正常使用：I ＝ P／V ＝ '+r(P/U)+' A；R ＝ V²／P ＝ '+r(U*U/P)+' Ω</p>':'');
  };
  const c=()=>{
    const P=n('#c16tp')*1000,V=n('#c16tv')*1000,R=n('#c16tr'),k=Math.max(1,n('#c16tn')),o=q('#c16t');
    if(V<=0){o.textContent='電壓需大於 0';return}
    const I=P/V,loss=I*I*R,I2=P/(V*k),loss2=I2*I2*R;
    o.innerHTML='<p>原本：I ＝ P／V ＝ '+r(I)+' A；線路耗損 ＝ I²R ＝ <b>'+r(loss/1000)+' kW</b>（占 '+r(loss/P*100)+'%）</p><p>升壓 '+r(k)+' 倍：I ＝ '+r(I2)+' A；耗損 ＝ <b>'+r(loss2/1000)+' kW</b>（降為 1／'+r(k*k)+'）</p>';
  };
  const e=()=>{
    const I=n('#c16qi'),t=n('#c16qt'),Q=I*t;
    q('#c16q').innerHTML='<p>電量 Q ＝ I × t ＝ <b>'+r(Q)+' C</b></p><p>相當於 '+g(Q*6.24e18)+' 個基本電荷（1 C ＝ 6.24×10¹⁸ e）</p>';
  };
  ['#c16m'].forEach(s=>{q(s).onchange=a});
  ['#c16v','#c16r1','#c16r2'].forEach(s=>q(s).oninput=a);
  ['#c16p','#c16u','#c16h','#c16d','#c16c'].forEach(s=>q(s).oninput=b);
  ['#c16tp','#c16tv','#c16tr','#c16tn'].forEach(s=>q(s).oninput=c);
  ['#c16qi','#c16qt'].forEach(s=>q(s).oninput=e);
  a();b();c();e();
},

questions:[
 {id:'chem16-1',src:'模擬會考',q:'以帶負電的起電棒對電中性金屬球進行「感應起電」，完成後金屬球帶何種電性？起電棒的電量有何變化？',img:'',
  opts:['帶正電；起電棒電量不變','帶負電；起電棒電量不變','帶正電；起電棒電量減少','帶負電；起電棒電量減少'],ans:0,
  exp:'感應起電：金屬所帶電性與起電棒相異（正電），且起電棒電量不變。若為接觸起電，則金屬與起電棒電性相同、起電棒電量減少。'},
 {id:'chem16-2',src:'模擬會考',q:'將 3 Ω 與 6 Ω 的電阻串聯後接上 9 V 的電池，則通過 3 Ω 電阻的電流與其兩端電壓分別為何？',img:'',
  opts:['1 A、6 V','2 A、6 V','1 A、3 V','3 A、9 V'],ans:2,
  exp:'R串＝3＋6＝9 Ω，I＝9÷9＝1 A（串聯電流處處相同）；V₃Ω＝1×3＝3 V（V₁／V₂＝R₁／R₂＝1／2，故 3 V：6 V）。'},
 {id:'chem16-3',src:'模擬會考',q:'將 6 Ω 與 3 Ω 的電阻並聯，其總電阻為多少？',img:'',
  opts:['9 Ω','4.5 Ω','2 Ω','1 Ω'],ans:2,
  exp:'R並＝R₁R₂／(R₁＋R₂)＝6×3／9＝2 Ω，並聯總電阻必小於任一分路電阻（小於 3 Ω）。'},
 {id:'chem16-4',src:'模擬會考',q:'某電熱器標示「110 V、550 W」，正常使用時通過的電流與電熱器的電阻分別為何？',img:'',
  opts:['5 A、110 Ω','5 A、22 Ω','0.2 A、22 Ω','50 A、2.2 Ω'],ans:1,
  exp:'I＝P／V＝550÷110＝5 A；R＝V／I＝110÷5＝22 Ω（或 R＝V²／P＝12100÷550＝22 Ω）。'},
 {id:'chem16-5',src:'模擬會考',q:'功率 2000 W 的電暖器連續使用 3 小時，共消耗多少度電？',img:'',
  opts:['3 度','2 度','0.6 度','6 度'],ans:3,
  exp:'1 度＝1 kW×1 h。2000 W＝2 kW，2×3＝6 度（＝6×3.6×10⁶ J）。'}
]
};

/* ===================== 理化 主題十七：電化學 ===================== */
window.CHEM_PHYS_DATA.chem17 = {
notes: `
<div class="${BC}">
  <h4>一、常見的電池</h4>
  <p><b>伏打電池（鋅銅電池）</b>：<b>活性大的金屬為負極（放出電子）</b>、<b>活性小的金屬為正極（離子得到電子）</b>。</p>
  <svg viewBox="0 0 440 210" class="w-full max-w-2xl" role="img" aria-label="鋅銅電池與鹽橋">
   <defs>
    <marker id="c17ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#f59e0b"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <rect x="30" y="80" width="150" height="100" fill="#94a3b8" fill-opacity=".2" stroke="currentColor"/>
    <rect x="260" y="80" width="150" height="100" fill="#3b82f6" fill-opacity=".25" stroke="currentColor"/>
    <rect x="75" y="40" width="20" height="120" fill="#94a3b8" fill-opacity=".8" stroke="currentColor"/><text x="85" y="130" fill="#fff" font-size="10">Zn</text>
    <rect x="345" y="40" width="20" height="120" fill="#ea580c" fill-opacity=".8" stroke="currentColor"/><text x="355" y="130" fill="#fff" font-size="10">Cu</text>
    <path d="M85 40V18H355V40" stroke="currentColor" fill="none"/>
    <path d="M190 18H250" stroke="#f59e0b" stroke-width="2.4" marker-end="url(#c17ar)"/><text x="220" y="12" fill="#f59e0b">e⁻ 流向</text>
    <path d="M140 125V62H300V125" stroke="currentColor" stroke-width="10" stroke-opacity=".25" fill="none"/>
    <path d="M140 125V62H300V125" stroke="currentColor" fill="none"/>
    <text x="220" y="56">鹽橋（KNO₃）</text>
    <text x="150" y="150" font-size="10">NO₃⁻ → 負極</text><text x="290" y="150" font-size="10">K⁺ → 正極</text>
    <text x="105" y="196">負極（－）鋅片　ZnSO₄(aq)</text><text x="335" y="196">正極（＋）銅片　CuSO₄(aq)</text>
    <text x="105" y="208" font-size="10" fill="#ef4444">Zn → Zn²⁺＋2e⁻（溶解）</text><text x="335" y="208" font-size="10" fill="#ef4444">Cu²⁺＋2e⁻ → Cu（析出）</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th colspan="3">伏打電池：鋅銅電池</th></tr>
   <tr><td><b>正極</b>（活性小）</td><td>銅片（硫酸銅溶液）：<span class="cloze">Cu²⁺ ＋ 2e⁻ → Cu</span>（析出）</td><td>①硫酸銅溶液顏色<b>變淡</b>　②兩極總質量減少</td></tr>
   <tr><td><b>負極</b>（活性大）</td><td>鋅片（硫酸鋅溶液）：<span class="cloze">Zn → Zn²⁺ ＋ 2e⁻</span>（溶解）</td><td>鋅片質量減少</td></tr>
   <tr><td><b>鹽橋</b></td><td>電解液：易解離且不與兩極反應的鹽類水溶液，如硝酸鉀（KNO₃）。離子移動：<span class="cloze">負離子移向負極、正離子移向正極</span></td><td>功用：①溝通電路（內電路）　②維持兩極電解液<b>電中性</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th colspan="2">種類</th><th>正極</th><th>負極</th><th>電解液</th><th>重點</th></tr>
   <tr><td rowspan="2"><b>一次電池</b></td><td>碳鋅電池（乾電池）</td><td>二氧化錳（碳棒導電流）</td><td>鋅殼</td><td>糊狀氯化銨</td><td>放電初期約 <b>1.5 V</b>，使用後電壓逐漸降低，<b>不可充電</b></td></tr>
   <tr><td>鹼性電池</td><td>二氧化錳</td><td>鋅粉（鍍鎳合金棒）</td><td>氫氧化鉀</td><td>較大電流仍可維持電壓，低溫下亦可使用（－20～54℃）</td></tr>
   <tr><td rowspan="2"><b>二次電池</b></td><td>鉛蓄電池（電瓶）</td><td>二氧化鉛 PbO₂</td><td>鉛 Pb</td><td>稀硫酸</td><td><b>每槽 2 V</b>（一般串聯 3 或 6 槽）</td></tr>
   <tr><td>鋰電池</td><td>鋰金屬氧化物</td><td>碳</td><td>含鋰離子電解液</td><td>約 <b>3.6 V</b>，重量輕、可充電、較無記憶效應；手機、數位相機</td></tr>
  </table></div>
  <p><b>鉛蓄電池</b>：<span class="cloze">Pb ＋ 2H₂SO₄ ＋ PbO₂ ⇄ 2PbSO₄ ＋ 2H₂O</span>（向右放電、向左充電）</p>
  <div class="tblwrap"><table>
   <tr><th>情形</th><th>正負極質量</th><th>硫酸濃度</th><th>硫酸密度</th></tr>
   <tr><td>放電</td><td><span class="cloze">均增加</span></td><td><span class="cloze">變小</span></td><td><span class="cloze">變小</span></td></tr>
   <tr><td>充電</td><td>均減輕</td><td>變大</td><td>變大</td></tr>
  </table></div>
  <p>充電時：負極接充電電源<b>負極</b>、正極接充電電源<b>正極</b>。</p>
</div>

<div class="${BC}">
  <h4>二、電解與電鍍</h4>
  <p>電解：<b>外加直流電</b>使非自發的化學反應發生（電能 → 化學能）。</p>
  <svg viewBox="0 0 300 190" class="w-full max-w-sm" role="img" aria-label="電解水：負極氫氣、正極氧氣，體積比 2 比 1">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <rect x="40" y="50" width="220" height="120" fill="#3b82f6" fill-opacity=".18" stroke="currentColor"/>
    <path d="M95 20V130M125 20V130M175 20V130M205 20V130" stroke="currentColor" fill="none"/>
    <rect x="96" y="20" width="28" height="70" fill="#fff" fill-opacity=".7"/><rect x="176" y="20" width="28" height="35" fill="#fff" fill-opacity=".7"/>
    <text x="110" y="60">H₂</text><text x="190" y="42">O₂</text>
    <path d="M110 130V158M190 130V158" stroke="currentColor" stroke-width="2"/>
    <text x="110" y="176" fill="#3b82f6">負極（－）</text><text x="190" y="176" fill="#ef4444">正極（＋）</text>
    <text x="150" y="12">負氫正氧：體積比 H₂：O₂ ＝ 2：1</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>電解水（碳棒電極）</th><td>①<b>負極產生氫氣</b>（燃燒有爆鳴聲）、<b>正極產生氧氣</b>（助燃性）→ <span class="cloze">負氫正氧</span>　②試管內水面下降高度比 負極：正極 ＝ 2：1（<b>氫氣與氧氣體積比 2：1，質量比 1：8</b>）　③增加電壓、使兩電極距離靠近（不接觸），均可加快電解速率　④加入 NaOH 可協助導電，但不改變反應</td></tr>
   <tr><th>電解硫酸銅溶液<br>碳棒（惰性）電極</th><td>正極：<span class="cloze">2H₂O → 4H⁺ ＋ O₂ ＋ 4e⁻</span>（相當於電解水）；負極：<span class="cloze">Cu²⁺ ＋ 2e⁻ → Cu</span>（紅銅析出附著在碳棒上）。過程中<b>銅離子減少、溶液顏色變淡、pH 下降</b></td></tr>
   <tr><th>電解硫酸銅溶液<br>銅棒電極</th><td>正極：<span class="cloze">Cu → Cu²⁺ ＋ 2e⁻</span>（質量減少）；負極：<span class="cloze">Cu²⁺ ＋ 2e⁻ → Cu</span>（質量增加）。過程中<b>溶液濃度不變</b></td></tr>
   <tr><th>電鍍</th><td>正極：<b>欲鍍物</b>；負極：<b>被鍍物</b>；電解液含欲鍍金屬離子，<b>濃度不變</b>。例：銅片鍍鋅（電解液硫酸鋅）：正極 Zn → Zn²⁺＋2e⁻；負極 Zn²⁺＋2e⁻ → Zn；全反應 Zn（正極）→ Zn（負極）</td></tr>
  </table></div>
  <svg viewBox="0 0 300 150" class="w-full max-w-xs" role="img" aria-label="電鍍裝置">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M70 20V50M230 20V50M70 20H130M170 20H230" stroke="currentColor" fill="none"/>
    <path d="M130 10V30M138 14V26M162 14V26M170 10V30" stroke="currentColor" stroke-width="2"/>
    <text x="150" y="8">直流電源</text><text x="62" y="18" text-anchor="end">＋</text><text x="238" y="18" text-anchor="start">－</text>
    <rect x="40" y="60" width="220" height="80" fill="#3b82f6" fill-opacity=".18" stroke="currentColor"/>
    <rect x="60" y="45" width="20" height="75" fill="#94a3b8" fill-opacity=".8" stroke="currentColor"/><rect x="220" y="45" width="20" height="75" fill="#ea580c" fill-opacity=".8" stroke="currentColor"/>
    <text x="70" y="136" fill="#fff" font-size="10">Zn</text><text x="230" y="136" fill="#fff" font-size="10">Cu</text>
    <text x="70" y="158" font-size="10">正極：欲鍍物</text><text x="230" y="158" font-size="10">負極：被鍍物</text>
    <text x="150" y="100">ZnSO₄(aq)</text></g></svg>
  <p class="opacity-80">⚠️ 注意：<b>電池</b>中「正極」是<b>還原</b>（得電子）的一極；<b>電解、電鍍</b>中「正極」是連接電源正極、<b>氧化</b>（失電子）的一極。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 伏打電池：<b>活性大者為負極（Zn → Zn²⁺＋2e⁻，溶解）</b>、<b>活性小者為正極（Cu²⁺＋2e⁻ → Cu，析出）</b>；電子由<b>負極經導線流向正極</b>。</li>
 <li class="${TP}">⚠️ 鋅銅電池：<b>硫酸銅溶液顏色變淡</b>；鋅片質量減少、銅片質量增加；<b>鹽橋</b>：<b>負離子移向負極、正離子移向正極</b>，功用是溝通電路與維持兩極溶液電中性。</li>
 <li class="${TP}">⚠️ 鹽橋電解液須<b>易解離</b>且<b>不與兩極反應</b>（如 KNO₃）。</li>
 <li class="${TP}">⚠️ <b>碳鋅電池（乾電池）</b>約 1.5 V、<b>不可充電</b>（一次電池）；<b>鹼性電池</b>電解液為 KOH，大電流下仍維持電壓。</li>
 <li class="${TP}">⚠️ <b>鉛蓄電池</b>每槽 <b>2 V</b>、電解液稀硫酸；<b>放電：兩極質量均增加（生成 PbSO₄）、硫酸濃度與密度變小</b>；<b>充電則相反</b>；充電時<b>正接正、負接負</b>。</li>
 <li class="${TP}">⚠️ 鋰電池約 <b>3.6 V</b>、可充電、較無記憶效應（二次電池）。</li>
 <li class="${TP}">⚠️ <b>電解水：負氫正氧</b>；<b>體積比 H₂：O₂＝2：1，質量比＝1：8</b>（別把體積比與質量比混用）；NaOH 只協助導電，不改變反應。</li>
 <li class="${TP}">⚠️ <b>電解硫酸銅（碳棒）</b>：負極析出 Cu、正極產生 O₂；Cu²⁺ 減少 → 溶液<b>顏色變淡</b>、<b>pH 下降</b>（產生 H⁺）。</li>
 <li class="${TP}">⚠️ <b>電解硫酸銅（銅棒）</b>：正極銅<b>溶解（質量減少）</b>、負極銅<b>析出（質量增加）</b>，<b>溶液濃度不變</b>。</li>
 <li class="${TP}">⚠️ <b>電鍍</b>：<b>欲鍍物接正極、被鍍物接負極</b>，電解液含欲鍍金屬離子、濃度不變（銅片鍍鋅：Zn 接正極、銅片接負極、ZnSO₄ 溶液）。</li>
 <li class="${TP}">⚠️ 「正極」在<b>電池</b>與<b>電解</b>的意義不同：電池正極＝<b>還原</b>；電解／電鍍正極（連電源正極）＝<b>氧化</b>。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">💧 電解水：體積與質量</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>負極 H₂ 體積 mL<input id="c17h" type="number" min="0" step="any" value="20" class="${IN}"></label>
   <label>被電解的水 g<input id="c17w" type="number" min="0" step="any" value="18" class="${IN}"></label></div>
  <div id="c17o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🔋 電池電壓與鉛蓄電池狀態</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>鉛蓄電池槽數<select id="c17n" class="${IN}"><option value="3">3 槽</option><option value="6" selected>6 槽</option></select></label>
   <label>狀態<select id="c17s" class="${IN}"><option value="d">放電</option><option value="c">充電</option></select></label>
   <label>串聯乾電池數<input id="c17k" type="number" min="1" step="1" value="2" class="${IN}"></label></div>
  <div id="c17p" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC} md:col-span-2"><h4 class="font-bold mb-1">🧪 電極反應查詢</h4>
  <label class="text-sm">選擇裝置<select id="c17d" class="${IN}"><option value="0">鋅銅電池（伏打電池）</option><option value="1">電解水（碳棒）</option><option value="2">電解硫酸銅（碳棒）</option><option value="3">電解硫酸銅（銅棒）</option><option value="4">銅片鍍鋅</option></select></label>
  <div id="c17r" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const h=n('#c17h'),w=n('#c17w');
    q('#c17o').innerHTML='<p>H₂ 體積 '+r(h)+' mL → O₂ 體積 ＝ <b>'+r(h/2)+' mL</b>（體積比 2：1）</p><p>試管水面下降高度比 負極：正極 ＝ 2：1</p><p>水 '+r(w)+' g 完全電解 → H₂ ＝ <b>'+r(w/9)+' g</b>、O₂ ＝ <b>'+r(w*8/9)+' g</b>（質量比 1：8）</p>';
  };
  const b=()=>{
    const N=+q('#c17n').value,s=q('#c17s').value,k=Math.max(1,Math.round(n('#c17k')));
    q('#c17p').innerHTML='<p>鉛蓄電池 '+N+' 槽串聯 ＝ 2 V × '+N+' ＝ <b>'+(2*N)+' V</b></p><p>'+k+' 顆 1.5 V 乾電池串聯 ＝ <b>'+r(1.5*k)+' V</b>（碳鋅電池不可充電）</p>'+(s==='d'?'<p>放電：正負極質量均<b>增加</b>、硫酸濃度<b>變小</b>、硫酸密度<b>變小</b></p>':'<p>充電：正負極質量均<b>減輕</b>、硫酸濃度<b>變大</b>、硫酸密度<b>變大</b>；負極接電源負極、正極接電源正極</p>');
  };
  const D=[
   ['<b>正極（銅片，還原）</b>：Cu²⁺＋2e⁻ → Cu（析出）','<b>負極（鋅片，氧化）</b>：Zn → Zn²⁺＋2e⁻（溶解）','CuSO₄ 溶液顏色變淡；鹽橋：負離子→負極、正離子→正極'],
   ['<b>正極</b>：2H₂O → 4H⁺＋O₂＋4e⁻（O₂，助燃）','<b>負極</b>：產生 H₂（燃燒有爆鳴聲）','體積比 H₂：O₂＝2：1，質量比 1：8；負氫正氧'],
   ['<b>正極</b>：2H₂O → 4H⁺＋O₂＋4e⁻','<b>負極</b>：Cu²⁺＋2e⁻ → Cu（紅銅附著碳棒）','Cu²⁺ 減少、溶液顏色變淡、pH 下降'],
   ['<b>正極</b>：Cu → Cu²⁺＋2e⁻（質量減少）','<b>負極</b>：Cu²⁺＋2e⁻ → Cu（質量增加）','溶液濃度不變'],
   ['<b>正極（欲鍍物 Zn）</b>：Zn → Zn²⁺＋2e⁻','<b>負極（被鍍物 銅片）</b>：Zn²⁺＋2e⁻ → Zn','電解液 ZnSO₄ 濃度不變；全反應 Zn（正極）→ Zn（負極）']];
  const c=()=>{const d=D[+q('#c17d').value];q('#c17r').innerHTML='<p>'+d[0]+'</p><p>'+d[1]+'</p><p class="opacity-80">'+d[2]+'</p>'};
  ['#c17h','#c17w'].forEach(s=>q(s).oninput=a);
  ['#c17n','#c17s','#c17k'].forEach(s=>{q(s).oninput=b;q(s).onchange=b});
  q('#c17d').onchange=c;
  a();b();c();
},

questions:[
 {id:'chem17-1',src:'模擬會考',q:'有關鋅銅電池（鋅片插在硫酸鋅溶液、銅片插在硫酸銅溶液，以鹽橋相連）的敘述，下列何者正確？',img:'',
  opts:['鋅片為正極','銅片的質量會逐漸減少','鹽橋中的負離子會移向負極（鋅片）','硫酸銅溶液的藍色會逐漸變深'],ans:2,
  exp:'鋅活性大為負極（溶解、質量減少）、銅為正極（Cu²⁺ 得電子析出、質量增加、溶液藍色變淡）。鹽橋中負離子移向負極、正離子移向正極，以維持兩極溶液電中性。'},
 {id:'chem17-2',src:'模擬會考',q:'電解水時，在兩極收集到氫氣與氧氣，其「體積比」與「質量比」（氫：氧）分別為何？',img:'',
  opts:['1：2、8：1','2：1、1：8','2：1、8：1','1：2、1：8'],ans:1,
  exp:'負氫正氧；2H₂O → 2H₂＋O₂，體積比 H₂：O₂＝2：1；質量比＝(2×2)：32＝1：8。'},
 {id:'chem17-3',src:'模擬會考',q:'鉛蓄電池在放電的過程中，兩極的質量與電解液（硫酸溶液）的密度變化為何？',img:'',
  opts:['兩極質量均減輕、硫酸密度變大','兩極質量均增加、硫酸密度變大','兩極質量均減輕、硫酸密度變小','兩極質量均增加、硫酸密度變小'],ans:3,
  exp:'放電：Pb＋2H₂SO₄＋PbO₂ → 2PbSO₄＋2H₂O，兩極都生成 PbSO₄（質量增加），消耗硫酸並生成水，硫酸濃度與密度變小。'},
 {id:'chem17-4',src:'模擬會考',q:'以兩支銅棒作電極，電解硫酸銅水溶液，下列敘述何者正確？',img:'',
  opts:['正極銅棒質量減少，負極銅棒質量增加，溶液濃度不變','正極銅棒質量增加，負極銅棒質量減少','兩極質量皆不變，溶液藍色變淡','正極產生氧氣，溶液 pH 下降'],ans:0,
  exp:'銅棒電極：正極 Cu → Cu²⁺＋2e⁻（溶解）、負極 Cu²⁺＋2e⁻ → Cu（析出），Cu²⁺ 濃度不變。選項 C、D 為使用碳棒（惰性電極）時的情形。'},
 {id:'chem17-5',src:'模擬會考',q:'欲在銅片表面鍍上一層鋅，電解液應使用硫酸鋅溶液，此時銅片與鋅片應分別接電源的哪一極？',img:'',
  opts:['銅片接正極、鋅片接負極','銅片接負極、鋅片接正極','兩者都接正極','兩者都接負極'],ans:1,
  exp:'電鍍：被鍍物（銅片）接負極，欲鍍物（鋅片）接正極；負極 Zn²⁺＋2e⁻ → Zn 使鋅析出在銅片上，電解液濃度不變。'}
]
};

/* ===================== 理化 主題十八：電與磁 ===================== */
window.CHEM_PHYS_DATA.chem18 = {
notes: `
<div class="${BC}">
  <h4>一、磁鐵</h4>
  <div class="tblwrap"><table>
   <tr><th>性質</th><td>①存在 N 極（指北極）和 S 極（指南極），<b>N 極和 S 極必成對出現</b>　②<span class="cloze">同名極相斥，異名極相吸</span>（磁力，屬超距力）：兩磁極靠得越近磁力越強；磁力效應在<b>兩極最強、中間最弱</b>　③<b>磁化現象</b>：靠近磁極端感應出<b>異名極</b>，遠離磁極端感應出<b>同名極</b></td></tr>
   <tr><th>種類</th><td><b>暫時磁鐵（軟磁鐵）</b>：易被磁化，磁化後只能暫時保留磁性，如鐵釘；<b>永久磁鐵（硬磁鐵）</b>：難被磁化，但磁化後能長期保留磁性，如鋼釘</td></tr>
   <tr><th>磁性物質</th><td>可以被磁鐵吸引的物質，包括<b>鐵、鈷、鎳</b>與其合金或化合物</td></tr>
  </table></div>
  <h4>二、磁場與磁力線</h4>
  <svg viewBox="0 0 300 170" class="w-full max-w-sm" role="img" aria-label="條形磁鐵的磁力線">
   <defs>
    <marker id="c18ar" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="currentColor"/></marker></defs>
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <g stroke="currentColor" stroke-opacity=".75" fill="none">
     <path d="M205 85C250 35 50 35 95 85"/><path d="M205 85C280 0 20 0 95 85"/>
     <path d="M205 85C250 135 50 135 95 85"/><path d="M205 85C280 170 20 170 95 85"/></g>
    <g stroke="currentColor" stroke-width="1.5" marker-end="url(#c18ar)"><path d="M158 47H148"/><path d="M158 21H148"/><path d="M158 123H148"/><path d="M158 149H148"/></g>
    <rect x="100" y="73" width="50" height="24" fill="#3b82f6" fill-opacity=".6" stroke="currentColor"/><rect x="150" y="73" width="50" height="24" fill="#ef4444" fill-opacity=".6" stroke="currentColor"/>
    <text x="125" y="90" fill="#fff">S</text><text x="175" y="90" fill="#fff">N</text>
    <text x="150" y="166" font-size="10">磁鐵外部 N → S；磁鐵內部 S → N</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>磁場</th><td>磁力影響所及的範圍；越接近磁極強度越強。<b>方向</b>：磁針 N 極指向，也就是磁針 N 極在該處的<b>受力方向</b></td></tr>
   <tr><th>磁力線</th><td>分布在磁鐵周圍、代表磁針所受磁力方向的<b>假想曲線</b>。①為<b>封閉的平滑曲線</b>，任意兩條<b>必不相交</b>　②<b>越密集</b>表磁場越強、越稀疏越弱　③線上任一點的<b>切線方向</b>即為該點磁場方向　④<span class="cloze">磁鐵外部 N → S，磁鐵內部 S → N</span></td></tr>
   <tr><th>地球磁場</th><td>地球表面存在由南向北的磁場。靠近北極端為<b>地磁北極（磁性為 S）</b>，靠近南極端為<b>地磁南極（磁性為 N）</b>，與地球自轉軸夾約 11°</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、電流的磁效應（電生磁）</h4>
  <svg viewBox="0 0 400 170" class="w-full max-w-xl" role="img" aria-label="長直導線與螺線管的磁場">
   <defs>
    <marker id="c18bl" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <g fill="none" stroke="#3b82f6" stroke-opacity=".8"><circle cx="75" cy="80" r="20"/><circle cx="75" cy="80" r="38"/><circle cx="75" cy="80" r="56"/></g>
    <g stroke="#3b82f6" stroke-width="1.6" marker-end="url(#c18bl)"><path d="M80 60H70"/><path d="M80 42H70"/><path d="M80 24H70"/></g>
    <circle cx="75" cy="80" r="5" fill="none" stroke="currentColor"/><circle cx="75" cy="80" r="1.6" fill="currentColor"/>
    <text x="75" y="12">長直導線（電流穿出紙面）</text><text x="75" y="160" font-size="10">磁場為同心圓；愈近愈強</text>
    <rect x="200" y="62" width="150" height="40" fill="none" stroke="currentColor"/>
    ${[0,1,2,3,4,5,6,7].map(function(i){return '<path d="M'+(208+i*18)+' 62L'+(218+i*18)+' 102" stroke="currentColor" stroke-width="1.6"/>'}).join('')}
    <path d="M205 82H345" stroke="#3b82f6" stroke-width="1.8" marker-end="url(#c18bl)"/>
    <path d="M350 82C390 20 160 20 200 82" stroke="#3b82f6" stroke-opacity=".7" fill="none" marker-end="url(#c18bl)"/>
    <text x="195" y="120" fill="#3b82f6">S</text><text x="357" y="120" fill="#ef4444">N</text>
    <text x="275" y="140">螺線管：拇指指向磁場（N 極）</text><text x="275" y="156" font-size="10">四指彎曲方向為電流方向</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>形式</th><th>內容</th></tr>
   <tr><td><b>長直導線</b></td><td>①產生以導線為圓心的<b>同心圓</b>狀磁場　②磁場方向與電流方向互相<b>垂直</b>　③強弱（安培定律）：與電流大小<span class="cloze">成正比</span>、與距離（一次方）<span class="cloze">成反比</span>　④<b>安培右手定則</b>：右手大拇指指向<b>電流 I</b>，其餘四指彎曲方向為<b>磁場 B</b></td></tr>
   <tr><td><b>單匝線圈</b></td><td>一條直導線彎成圓環，通電流後的磁場如同<b>圓盤型磁鐵</b>；磁力線變密、磁場較大</td></tr>
   <tr><td><b>螺線管</b></td><td>可視為多個單匝圓形線圈串連而成。強弱：與電流大小<b>成正比</b>、與<b>線圈密度成正比</b>。<b>右手定則</b>：<span class="cloze">大拇指指向磁場 B（N 極）</span>、其餘四指彎曲方向為電流 I</td></tr>
   <tr><td><b>電磁鐵</b></td><td>螺線管內放入<b>可磁化物質</b>，通電流時總磁場增強；<b>電流切斷時磁性消失</b>。增強方法：①增大電流　②增加單位長度圈數（線圈密度）　③增加螺線管內可磁化物質數目</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>四、電磁感應（磁生電）</h4>
  <p>未通電的<b>封閉線圈</b>內，因<b>磁場變化</b>而產生電流的現象稱「電磁感應」，產生的電流稱「感應電流」。</p>
  <div class="tblwrap"><table>
   <tr><th>法拉第定律（判定大小）</th><th>冷次定律（判定方向）</th></tr>
   <tr><td>感應電流的大小與線圈內<span class="cloze">磁場的變化速率成正比</span></td><td>感應電流所產生的新磁場方向，總是會<span class="cloze">抗拒原磁場變化</span>的方向</td></tr>
  </table></div>
  <h4>五、電流與磁場的交互作用</h4>
  <svg viewBox="0 0 280 160" class="w-full max-w-sm" role="img" aria-label="右手開掌定則：電流向右、磁場向上、受力穿出紙面">
   <defs>
    <marker id="c18rd" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#ef4444"/></marker>
    <marker id="c18b2" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L8 4L0 8z" fill="#3b82f6"/></marker></defs>
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <path d="M40 110H200" stroke="#ef4444" stroke-width="2.6" marker-end="url(#c18rd)"/><text x="210" y="114" fill="#ef4444" text-anchor="start">電流 I（大拇指）</text>
    <path d="M120 110V30" stroke="#3b82f6" stroke-width="2.6" marker-end="url(#c18b2)"/><text x="120" y="22" fill="#3b82f6">磁場 B（四指）</text>
    <circle cx="120" cy="110" r="9" fill="none" stroke="currentColor" stroke-width="1.6"/><circle cx="120" cy="110" r="2.4" fill="currentColor"/>
    <text x="140" y="146" text-anchor="start">受力 F：掌心推出方向 ＝ 穿出紙面 ⊙</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th>性質</th><td>①電流方向不完全與磁場方向平行（有垂直分量）就會受磁力：<b>電流與磁場垂直時磁力最大</b>、<b>平行時不受力</b>　②<b>電流、磁場、受力</b>任兩者方向互相垂直　③移動的電荷在磁場中也會受力偏向　④相鄰兩平行載流直導線：<span class="cloze">電流同向 → 互相吸引</span>；<span class="cloze">電流反向 → 互相排斥</span></td></tr>
   <tr><th>右手開掌定則</th><td>右手大拇指張開與四指垂直：①<b>大拇指</b>＝電流方向　②<b>四指</b>＝磁場方向　③<b>掌心推出方向</b>＝導線受力方向</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>六、電動機（馬達）與發電機</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>電動機（馬達）</th><th>發電機</th></tr>
   <tr><td>集電環</td><td>直流電動機：<b>半圓</b>集電環</td><td>交流發電機：<b>圓形</b>集電環；直流發電機：<b>半圓</b>集電環</td></tr>
   <tr><td>原理</td><td>利用<b>電流與磁場的交互作用</b>使線圈轉動；以<b>右手開掌定則</b>分析；匝數越多、電流越大、磁場越強，轉動越快</td><td>利用<b>電磁感應</b>，使線圈在磁場中轉動產生感應電流；以<b>左手開掌定則</b>判斷線圈電流方向；電樞轉動愈快或圈數愈多，感應電流愈大</td></tr>
   <tr><td>能量轉換</td><td><span class="cloze">電能 → 動能</span></td><td><span class="cloze">動能 → 電能</span></td></tr>
  </table></div>
  <h4>七、變壓器</h4>
  <svg viewBox="0 0 320 150" class="w-full max-w-md" role="img" aria-label="變壓器">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <rect x="100" y="30" width="120" height="90" fill="#94a3b8" fill-opacity=".45" stroke="currentColor"/><rect x="124" y="54" width="72" height="42" fill="#fff" fill-opacity=".9" stroke="currentColor"/>
    ${[0,1,2,3,4,5].map(function(i){return '<path d="M94 '+(42+i*13)+'H130" stroke="#f59e0b" stroke-width="2.4"/>'}).join('')}
    ${[0,1,2].map(function(i){return '<path d="M190 '+(48+i*20)+'H226" stroke="#10b981" stroke-width="2.4"/>'}).join('')}
    <text x="50" y="76">輸入交流電壓 V₁</text><text x="270" y="76">輸出交流電壓 V₂</text>
    <text x="112" y="136" fill="#f59e0b">原線圈 N₁</text><text x="208" y="136" fill="#10b981">副線圈 N₂</text>
    <text x="160" y="20">軟鐵芯　V₁／V₂ ＝ N₁／N₂</text></g></svg>
  <p>①變壓器利用<b>電流的磁效應</b>和<b>電磁感應</b>的原理，來改變（提升或下降）電壓；②兩端電壓與線圈圈數成正比：<span class="cloze">V₁／V₂ ＝ N₁／N₂</span>（V₁：輸入電壓、N₁：原線圈圈數；V₂：輸出電壓、N₂：副線圈圈數）；→ 為變壓方便，需使用<b>交流電</b>。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>N 極、S 極必成對出現</b>（切開磁鐵仍各有 N、S）；<b>同名極相斥、異名極相吸</b>；磁力在<b>兩極最強、中間最弱</b>。</li>
 <li class="${TP}">⚠️ <b>磁化</b>：靠近磁極端感應出<b>異名極</b>（所以被吸引），遠離端出現同名極；<b>鐵釘＝暫時磁鐵（軟）</b>、<b>鋼釘＝永久磁鐵（硬）</b>。磁性物質：<b>鐵、鈷、鎳</b>。</li>
 <li class="${TP}">⚠️ <b>磁力線</b>：封閉曲線、<b>不相交</b>；<b>外部 N→S、內部 S→N</b>；越密越強；切線方向＝磁場方向（磁針 N 極所指方向）。</li>
 <li class="${TP}">⚠️ 地球磁場：靠近地理北極的是<b>地磁北極（磁性為 S 極）</b>，所以指北針的 N 極才會指向北方；與自轉軸夾約 11°。</li>
 <li class="${TP}">⚠️ <b>安培右手定則</b>：長直導線：拇指＝<b>電流</b>、四指＝<b>磁場</b>（同心圓）；螺線管：拇指＝<b>磁場（N 極）</b>、四指＝<b>電流</b>（兩者拇指代表的量不同！）。</li>
 <li class="${TP}">⚠️ 導線磁場：<b>B ∝ I，B ∝ 1／距離</b>（一次方反比）；螺線管 <b>B ∝ I、B ∝ 線圈密度</b>。</li>
 <li class="${TP}">⚠️ <b>電磁鐵</b>：電流切斷磁性消失；增強法＝<b>增大電流、增加線圈密度、放入（更多）可磁化物質</b>。</li>
 <li class="${TP}">⚠️ <b>電磁感應</b>：<b>磁場有「變化」才有感應電流</b>（磁鐵靜止在線圈內不會有）；<b>法拉第：大小∝磁場變化速率</b>；<b>冷次：感應磁場抗拒原磁場的變化</b>（不是與原磁場相反，而是「抗拒變化」）。</li>
 <li class="${TP}">⚠️ 載流導線在磁場中：<b>垂直受力最大、平行不受力</b>；<b>右手開掌：拇指電流、四指磁場、掌心推出為受力</b>。平行導線：<b>電流同向相吸、反向相斥</b>。</li>
 <li class="${TP}">⚠️ <b>電動機：電能→動能（右手開掌、電流與磁場交互作用）</b>；<b>發電機：動能→電能（電磁感應、左手開掌）</b>；直流用<b>半圓</b>集電環、交流發電機用<b>圓形</b>集電環。</li>
 <li class="${TP}">⚠️ <b>變壓器 V₁／V₂＝N₁／N₂</b>（電壓與圈數<b>成正比</b>），需<b>交流電</b>；N₂＞N₁ 為升壓、N₂＜N₁ 為降壓（直流電無法變壓）。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🔁 變壓器 V₁／V₂＝N₁／N₂</h4>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>輸入電壓 V₁<input id="c18v" type="number" min="0" step="any" value="110" class="${IN}"></label>
   <label>原線圈 N₁<input id="c18n1" type="number" min="1" step="any" value="200" class="${IN}"></label>
   <label>副線圈 N₂<input id="c18n2" type="number" min="1" step="any" value="1000" class="${IN}"></label>
   <label class="col-span-3">負載電流 I₂（A，理想變壓器估算 I₁）<input id="c18i" type="number" min="0" step="any" value="1" class="${IN}"></label></div>
  <div id="c18o" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🧲 磁場強弱倍數</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>長直導線：電流變為 ×<input id="c18a" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label>距離變為 ×<input id="c18b" type="number" min="0" step="any" value="2" class="${IN}"></label>
   <label>螺線管：電流變為 ×<input id="c18c" type="number" min="0" step="any" value="3" class="${IN}"></label>
   <label>線圈密度變為 ×<input id="c18d" type="number" min="0" step="any" value="2" class="${IN}"></label></div>
  <div id="c18m" class="mt-3 text-sm space-y-1"></div></div>
 <div class="${BC} md:col-span-2"><h4 class="font-bold mb-1">✋ 右手開掌定則（F ＝ I × B）</h4>
  <div class="grid grid-cols-2 gap-2 text-sm">
   <label>電流 I（大拇指）方向<select id="c18di" class="${IN}"><option value="1,0,0" selected>向右 →</option><option value="-1,0,0">向左 ←</option><option value="0,1,0">向上 ↑</option><option value="0,-1,0">向下 ↓</option><option value="0,0,1">穿出紙面 ⊙</option><option value="0,0,-1">穿入紙面 ⊗</option></select></label>
   <label>磁場 B（四指）方向<select id="c18db" class="${IN}"><option value="1,0,0">向右 →</option><option value="-1,0,0">向左 ←</option><option value="0,1,0" selected>向上 ↑</option><option value="0,-1,0">向下 ↓</option><option value="0,0,1">穿出紙面 ⊙</option><option value="0,0,-1">穿入紙面 ⊗</option></select></label></div>
  <div id="c18f" class="mt-3 text-sm space-y-1"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), r=x=>Math.round(x*100)/100, n=s=>+q(s).value||0;
  const a=()=>{
    const V1=n('#c18v'),N1=n('#c18n1'),N2=n('#c18n2'),I2=n('#c18i'),o=q('#c18o');
    if(N1<=0||N2<=0){o.textContent='圈數需大於 0';return}
    const V2=V1*N2/N1,I1=V2*I2/V1;
    o.innerHTML='<p>V₂ ＝ V₁ × N₂／N₁ ＝ <b>'+r(V2)+' V</b></p><p>'+(N2>N1?'N₂＞N₁ → <b>升壓</b>':N2<N1?'N₂＜N₁ → <b>降壓</b>':'N₂＝N₁ → 電壓不變')+'（需使用交流電）</p>'+(V1>0?'<p class="opacity-70">理想變壓器輸入功率＝輸出功率：I₁ ≈ '+r(I1)+' A（輸出功率 '+r(V2*I2)+' W）</p>':'');
  };
  const b=()=>{
    const A=n('#c18a'),B=n('#c18b'),C=n('#c18c'),D=n('#c18d');
    q('#c18m').innerHTML='<p>長直導線：B ∝ I／d → 變為 <b>'+(B>0?r(A/B):'—')+' 倍</b></p><p>螺線管：B ∝ I × 線圈密度 → 變為 <b>'+r(C*D)+' 倍</b></p>';
  };
  const nm={'1,0,0':'向右 →','-1,0,0':'向左 ←','0,1,0':'向上 ↑','0,-1,0':'向下 ↓','0,0,1':'穿出紙面 ⊙','0,0,-1':'穿入紙面 ⊗'};
  const c=()=>{
    const I=q('#c18di').value.split(',').map(Number),B=q('#c18db').value.split(',').map(Number);
    const F=[I[1]*B[2]-I[2]*B[1],I[2]*B[0]-I[0]*B[2],I[0]*B[1]-I[1]*B[0]].map(x=>x+0);
    const k=F.join(',');
    q('#c18f').innerHTML=nm[k]?'<p>掌心推出方向（導線受力 F）＝ <b>'+nm[k]+'</b></p><p class="opacity-70">I 與 B 垂直 → 受力最大；F 同時垂直於 I 與 B（座標：右 ＝ x、上 ＝ y、穿出紙面 ＝ z）</p>':'<p>電流與磁場<b>平行（或反平行）</b> → <b>不受力</b></p>';
  };
  ['#c18v','#c18n1','#c18n2','#c18i'].forEach(s=>q(s).oninput=a);
  ['#c18a','#c18b','#c18c','#c18d'].forEach(s=>q(s).oninput=b);
  ['#c18di','#c18db'].forEach(s=>q(s).onchange=c);
  a();b();c();
},

questions:[
 {id:'chem18-1',src:'模擬會考',q:'將一根未磁化的鐵釘靠近（但不接觸）條形磁鐵的 N 極，鐵釘靠近 N 極的一端會感應出何種磁極？將磁鐵移開後，鐵釘的磁性如何？',img:'',
  opts:['N 極；磁性長期保留','N 極；磁性暫時，很快消失','S 極；磁性長期保留','S 極；磁性暫時，很快消失'],ans:3,
  exp:'磁化現象：靠近磁極端感應出異名極（S 極），所以被吸引。鐵釘屬暫時磁鐵（軟磁鐵），磁性只能暫時保留。'},
 {id:'chem18-2',src:'模擬會考',q:'下列哪一種做法「無法」增強電磁鐵（通電螺線管內放鐵芯）的磁性？',img:'',
  opts:['增大通過線圈的電流','增加單位長度內的線圈圈數','增加螺線管內可磁化物質的數目','減小通過線圈的電流'],ans:3,
  exp:'電磁鐵磁性隨電流增大、線圈密度增加、可磁化物質增加而增強；減小電流反而使磁性變弱。'},
 {id:'chem18-3',src:'模擬會考',q:'將條形磁鐵插入一個封閉線圈中，下列敘述何者正確？',img:'',
  opts:['磁鐵靜止停在線圈內時，仍持續有感應電流','磁鐵插入的速度越快，產生的感應電流越大','感應電流產生的磁場方向，總是與原磁場方向相同','線圈沒有形成封閉迴路，也會有感應電流'],ans:1,
  exp:'法拉第定律：感應電流大小與磁場變化速率成正比，插入越快電流越大。需有磁場變化且線圈封閉才有感應電流（A、D 錯）；冷次定律：感應磁場抗拒原磁場的「變化」（C 錯）。'},
 {id:'chem18-4',src:'模擬會考',q:'一變壓器的原線圈 200 匝，接上 110 V 的交流電，副線圈 1000 匝，則副線圈的輸出電壓為多少伏特？',img:'',
  opts:['22 V','220 V','550 V','1100 V'],ans:2,
  exp:'V₁／V₂＝N₁／N₂ → 110／V₂＝200／1000 → V₂＝110×1000／200＝550 V（升壓；變壓需使用交流電）。'},
 {id:'chem18-5',src:'模擬會考',q:'有關電動機與發電機的敘述，下列何者正確？',img:'',
  opts:['電動機利用電磁感應，把動能轉換成電能','發電機利用電流與磁場的交互作用，把電能轉換成動能','電動機利用電流與磁場的交互作用使線圈轉動，把電能轉換成動能','發電機與電動機的能量轉換相同'],ans:2,
  exp:'電動機：電流與磁場交互作用，電能→動能。發電機：電磁感應，動能→電能。'}
]
};
