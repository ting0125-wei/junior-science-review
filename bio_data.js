/* =====================================================================
   bio_data.js — 生物篇資料庫（完整：bio1～bio5）
   來源：吳彥成《國中自然精華複習手冊》＜生物＞ p.1-40
   格式：window.BIO_DATA.<單元ID> = { notes, traps, lab, labInit, questions }
   ===================================================================== */
window.BIO_DATA = window.BIO_DATA || {};

/* 共用樣式字串（var 可重複宣告，後續批次貼入不會衝突） */
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

/* ===================== 生物 主題一：生物與地球環境 ===================== */
window.BIO_DATA.bio1 = {
notes: `
<div class="${BC}">
  <h4>一、生命的起源</h4>
  <p><b>生物</b>：可表現<span class="cloze">生命現象</span>（生長、生殖、感應、代謝…）的個體，如動物、植物；<b>無生物</b>：無法表現生命現象的物體，如礦物、生物遺骸。</p>
  <h4>地球環境的演變</h4>
  <div class="tblwrap"><table>
   <tr><th>階段</th><th>地球演變</th><th>大氣演變</th></tr>
   <tr><td>①</td><td>約 <span class="cloze">46 億年前</span>地球形成，為一個<span class="cloze">岩漿球體</span></td><td>氫氣、氦氣、甲烷、氨氣；氫氣、氦氣<span class="cloze">逐漸逸散</span></td></tr>
   <tr><td>②</td><td>岩漿冷卻，<span class="cloze">固體外殼</span>形成，火山活動頻繁</td><td>氮氣、水氣、二氧化碳（由<span class="cloze">岩漿、火山活動</span>逸出）</td></tr>
   <tr><td>③</td><td>繼續冷卻，水氣凝結，<span class="cloze">海洋形成</span></td><td>氮氣、氧氣（氧氣為<span class="cloze">行光合作用生物</span>釋出）</td></tr>
  </table></div>
  <h4>生命起源流程</h4>
  <svg viewBox="0 0 660 80" class="w-full" role="img" aria-label="生命起源流程">
   <g font-size="11" text-anchor="middle" fill="currentColor">
    <rect x="2" y="10" width="116" height="52" rx="8" fill="#10b981" fill-opacity=".18" stroke="#10b981"/><text x="60" y="32">紫外線、閃電</text><text x="60" y="48">促成簡單有機物</text>
    <rect x="138" y="10" width="116" height="52" rx="8" fill="#10b981" fill-opacity=".18" stroke="#10b981"/><text x="196" y="32">高溫海水中</text><text x="196" y="48">形成複雜有機物</text>
    <rect x="274" y="10" width="116" height="52" rx="8" fill="#f59e0b" fill-opacity=".2" stroke="#f59e0b"/><text x="332" y="32">約 38 億年前</text><text x="332" y="48">海洋形成原始生命</text>
    <rect x="410" y="10" width="116" height="52" rx="8" fill="#3b82f6" fill-opacity=".18" stroke="#3b82f6"/><text x="468" y="32">行光合作用</text><text x="468" y="48">的生物出現</text>
    <rect x="546" y="10" width="112" height="52" rx="8" fill="#3b82f6" fill-opacity=".18" stroke="#3b82f6"/><text x="602" y="32">行呼吸作用</text><text x="602" y="48">的生物出現</text>
   </g>
   <g stroke="currentColor" stroke-width="2"><path d="M118 36h18M254 36h18M390 36h18M526 36h18"/></g>
  </svg>
  <h4>地表最初的生命</h4>
  <div class="tblwrap"><table>
   <tr><th>可能誕生地</th><th>維生物質</th><th>生存環境</th><th>可能形態</th></tr>
   <tr><td><span class="cloze">海洋</span></td><td>岩石中成分或其他物質（行<span class="cloze">異營</span>生活）</td><td><span class="cloze">沒有氧氣</span></td><td>類似<span class="cloze">細菌</span></td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、生物與環境：生態系的生物因子</h4>
  <p>生態系＝某棲地<b>所有生物</b>與<b>環境條件</b>的合稱。依能量取得方式與生態功能分三大類：</p>
  <div class="tblwrap"><table>
   <tr><th>角色</th><th>說明</th><th>營養方式</th></tr>
   <tr><td><span class="cloze">生產者</span></td><td>①利用環境中物質和能量，自行製造養分，如綠色植物、藻類<br>②將環境能量帶進生命體供生物使用，是生態系的<b>必要角色</b></td><td><span class="cloze">自營</span></td></tr>
   <tr><td><span class="cloze">消費者</span></td><td>①攝食其他生物獲得養分<br>②吃生產者＝<span class="cloze">初級消費者</span>；吃初級消費者＝<span class="cloze">次級消費者</span>…，三級以上通稱<span class="cloze">高級消費者</span></td><td><span class="cloze">異營</span></td></tr>
   <tr><td><span class="cloze">分解者</span></td><td>①分解生物遺體和排泄物獲得養分<br>②使物質回歸自然環境，維持物質循環，也是生態系的<b>必要角色</b></td><td><span class="cloze">異營</span></td></tr>
   <tr><td>清除者（※）</td><td>以屍體、排泄物、枯枝落葉為食，<b>地位與消費者相同</b>。例：蛆、禿鷹、馬陸、螞蟻</td><td>異營</td></tr>
  </table></div>
  <p><b>非生物（環境）因子</b>：陽光、空氣、土壤、水…等生物生存所需條件。</p>
</div>

<div class="${BC}">
  <h4>生態系的組成層次：族群與群集</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">族群：同一時期、同一棲地所有<span class="cloze">同種</span>生物個體的集合</th></tr>
   <tr><td>負荷量</td><td>單一區域內所能供養單一物種族群的<span class="cloze">最大個體數</span></td></tr>
   <tr><td>大小變動</td><td>①增加因子：<span class="cloze">出生、遷入</span>；減少因子：<span class="cloze">死亡、遷出</span><br>②大小<b>超過</b>負荷量：增加因子＜減少因子→族群<span class="cloze">減小</span><br>　大小<b>未達</b>負荷量：增加因子＞減少因子→族群<span class="cloze">增大</span><br>③接近負荷量：增加、減少因子<span class="cloze">約略相等</span></td></tr>
   <tr><td>大小估算</td><td>①<span class="cloze">捉放法</span>：<b>有記號總數 ÷ 估計總數 ＝ 捉到有記號數 ÷ 捉到總數</b>（N＝M×n÷m）<br>②<span class="cloze">分區法（樣區法）</span>：<b>估計總數＝樣區內生物數量×樣區總數</b></td></tr>
   <tr><th colspan="2">群集（群落）：同一時期、同一棲息地所有<span class="cloze">族群</span>的集合</th></tr>
   <tr><td>群集的變動</td><td>結構與外貌隨時間、環境變遷逐漸改變，稱<span class="cloze">演替（消長）</span>，目的是形成<b>穩定的生態系</b>。例：森林大火後長出雜草與新植株</td></tr>
  </table></div>
  <h4>組成層次</h4>
  <svg viewBox="0 0 640 110" class="w-full" role="img" aria-label="個體到生物圈">
   <g font-size="13" text-anchor="middle" fill="currentColor">
    <rect x="2" y="14" width="96" height="36" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="50" y="37">個體</text>
    <rect x="142" y="14" width="96" height="36" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="190" y="37">族群</text>
    <rect x="282" y="14" width="96" height="36" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="330" y="37">群集</text>
    <rect x="422" y="14" width="96" height="36" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="470" y="37">生態系</text>
    <rect x="542" y="14" width="96" height="36" rx="8" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="590" y="37">生物圈</text>
    <g font-size="10"><text x="190" y="72">同時同地同種</text><text x="330" y="72">同時同地不同種</text><text x="470" y="72">群集＋環境</text><text x="590" y="72">所有生態系總和</text></g>
   </g>
   <g stroke="currentColor" stroke-width="2"><path d="M98 32h42M238 32h42M378 32h42M518 32h22"/></g>
  </svg>
</div>

<div class="${BC}">
  <h4>地表生態系：陸域（依年雨量區分）</h4>
  <div class="tblwrap"><table>
   <tr><th>生態系</th><th>年雨量</th><th>說明</th><th>生產者</th><th>消費者</th></tr>
   <tr><td><span class="cloze">沙漠</span></td><td>少於 <span class="cloze">250</span> mm</td><td>雨量稀少且分配不均，蒸發速率遠大於降雨、晝夜溫差大、生物種類較少。台灣：恆春半島風吹砂、雲林外傘頂洲</td><td>仙人掌等耐旱植物；雙子葉或較大型單子葉植物</td><td>能適應乾旱的昆蟲、爬蟲類、哺乳類：駱駝、蛇、蜥蜴、跳鼠</td></tr>
   <tr><td><span class="cloze">草原</span></td><td><span class="cloze">250～750</span> mm</td><td>多在平坦地形；溫帶草原多被用為農地；寒帶、極地草原生物稀少；火災或強風也可形成草原。台灣：3000 公尺以上高山（玉山箭竹、阿里山龍膽）</td><td>質地柔軟的單子葉草本植物；灌木</td><td>①快速奔跑躲避掠食的大型草食動物：羚羊、斑馬、野牛、長頸鹿<br>②行動敏捷的肉食動物：獵豹、獅子<br>③善於躲藏的穴居動物：穴兔</td></tr>
   <tr><td><span class="cloze">森林</span></td><td><span class="cloze">750</span> mm 以上</td><td>依氣溫與樹種分闊葉林、落葉林、針葉林；涵養水源與土壤、調節氣候；種類繁多，複雜而穩定。台灣：2000 公尺以上山區有針葉樹；墾丁海岸有榕樹等闊葉樹</td><td>大型樹木；附生植物（蘚苔、蕨類、蘭花）；底層耐蔭植物（蘚、苔、蕨）<br>※蕈類等真菌界為<b>分解者</b></td><td>昆蟲、爬蟲類、鳥類、哺乳類</td></tr>
  </table></div>
  <h4>水域（依鹽度區分）</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">類型</th><th>說明</th><th>生產者</th><th>消費者</th></tr>
   <tr><td rowspan="2">淡水</td><td>溪流（河川）</td><td>流動水域；<b>上游含氧量較下游高</b>、水量小、流速快、污染低；下游人為汙染嚴重、缺氧。渦蟲身體扁平、分泌黏液附著石塊；魚類流線型、吻部呈勾狀</td><td>兩岸枯枝落葉、岸邊蘚苔與蕨類；水中藻類</td><td>昆蟲、螺、貝、魚、蝦、蛙、鳥類、哺乳類</td></tr>
   <tr><td>湖泊（池塘）</td><td>靜止水域，含氧量較低，水較深，陽光不易到湖底</td><td>水面上層透光區有浮游性藻類；較淺底層有大型水生植物</td><td>體型較大的魚類、蝦或貝類</td></tr>
   <tr><td colspan="2"><span class="cloze">河口</span></td><td>河川與海洋交界；營養豐富、易沉積汙染物；<b>鹽度、溫度、水位變化很大</b>→物種稀少但族群數量大；生產者常先被分解者分解成碎屑再被消費者利用</td><td>水筆仔、海茄苳、五梨跤、欖李等紅樹林植物；浮游性藻類</td><td>線蟲、沙蠶、蝦、招潮蟹、文蛤、彈塗魚、海岸鳥類及候鳥</td></tr>
   <tr><td rowspan="4">海洋</td><td>潮間帶</td><td><span class="cloze">滿潮與乾潮間</span>的區域</td><td>浮游藻類；石蓴、石花菜、紫菜等大型藻類</td><td>節肢動物、軟體動物、魚類</td></tr>
   <tr><td>淺海區（大陸棚）</td><td>水深<span class="cloze">小於 200 公尺</span>的近海區域</td><td>浮游藻類；昆布等大型藻類</td><td>海葵、軟體動物、魚類</td></tr>
   <tr><td>遠洋透光區</td><td>深度大於 200 公尺的上層透光區</td><td>浮游藻類</td><td>魚類、鯨魚、海豚</td></tr>
   <tr><td>深海（黑暗區）</td><td>深度大於 200 公尺的<b>不透光</b>區域</td><td>無可行光合作用之生產者</td><td>鮟鱇等以透光區沉落遺體為食的動物</td></tr>
  </table></div>
  <h4>生物圈</h4>
  <p>地表所有生態系的總和。以<span class="cloze">海平面</span>為分界，上下各 <span class="cloze">10000 公尺（10 公里）</span>；厚度約占地球半徑的 <span class="cloze">1/300</span>（如蘋果與果皮）。是人類定義的區域，大小隨生物的發現或滅絕增減；分布最廣的生物是<span class="cloze">細菌</span>。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>清除者</b>（蛆、禿鷹、馬陸、螞蟻）吃屍體、排泄物、枯枝落葉，<b>地位等同消費者</b>，不是分解者！分解者是蕈類、黴菌、腐生細菌。</li>
 <li class="${TP}">⚠️ 生態系的<b>必要角色</b>是<b>生產者與分解者</b>；消費者不是必要的。</li>
 <li class="${TP}">⚠️ 分解者與消費者都是<b>異營</b>；只有生產者是<b>自營</b>。</li>
 <li class="${TP}">⚠️ 族群＝同時、同地、<b>同種</b>；群集＝同時、同地、<b>不同種</b>；生態系＝群集＋環境；生物圈＝所有生態系總和。</li>
 <li class="${TP}">⚠️ 族群大小<b>超過</b>負荷量→增加因子＜減少因子→<b>減小</b>；未達負荷量→增大；<b>接近</b>負荷量→兩者約略相等（大小穩定）。</li>
 <li class="${TP}">⚠️ 增加因子＝出生＋遷入；減少因子＝死亡＋遷出，別漏掉「遷入、遷出」。</li>
 <li class="${TP}">⚠️ 捉放法比例式：<b>有記號總數／估計總數＝捉到有記號／捉到總數</b>，別把分子分母放反。</li>
 <li class="${TP}">⚠️ 演替的目的是形成<b>穩定的生態系</b>；森林大火後長出雜草是「演替」現象。</li>
 <li class="${TP}">⚠️ 雨量分界：沙漠 &lt; 250、草原 250～750、森林 &gt; 750 mm。台灣草原在 3000 公尺以上高山。</li>
 <li class="${TP}">⚠️ 溪流<b>上游含氧量高</b>、下游汙染重缺氧；湖泊含氧量較低；河口<b>物種稀少但族群數量大</b>。</li>
 <li class="${TP}">⚠️ 深海（黑暗區）<b>沒有</b>行光合作用的生產者，消費者靠透光區沉落的遺體維生。</li>
 <li class="${TP}">⚠️ 生物圈範圍是海平面上下<b>各</b> 10 公里；最廣的生物是細菌；其大小會隨生物發現或滅絕而變動。</li>
 <li class="${TP}">⚠️ 早期大氣<b>沒有氧氣</b>，氧氣來自光合作用生物；最初生命為異營、類似細菌，生存環境無氧。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🐟 捉放法計算機</h4>
  <p class="text-sm opacity-70 mb-2">有記號總數 M ÷ 估計總數 N ＝ 捉到有記號 m ÷ 捉到總數 n，故 N ＝ M × n ÷ m</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>有記號總數 M<input id="b1M" type="number" min="0" value="50" class="${IN}"></label>
   <label>捉到總數 n<input id="b1n" type="number" min="0" value="40" class="${IN}"></label>
   <label>其中有記號 m<input id="b1m" type="number" min="0" value="5" class="${IN}"></label></div>
  <p id="b1o" class="mt-3 font-bold text-emerald-600 dark:text-emerald-400"></p></div>
 <div class="${BC}"><h4 class="font-bold mb-1">🌳 樣區法（分區法）計算機</h4>
  <p class="text-sm opacity-70 mb-2">估計總數 ＝ 平均每樣區個體數 × 樣區總數（取樣 1 區即為講義公式）</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>取樣區數<input id="b1k" type="number" min="1" value="5" class="${IN}"></label>
   <label>取樣區內總數<input id="b1c" type="number" min="0" value="50" class="${IN}"></label>
   <label>樣區總數<input id="b1T" type="number" min="1" value="100" class="${IN}"></label></div>
  <p id="b1q" class="mt-3 font-bold text-emerald-600 dark:text-emerald-400"></p></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s), v=s=>+q(s).value;
  const a=()=>{const M=v('#b1M'),n=v('#b1n'),m=v('#b1m'),o=q('#b1o');
    if(!(M>0&&n>0&&m>0))o.textContent='M、n、m 都必須大於 0';
    else if(m>n||m>M)o.textContent='m 不可大於 n 或 M';
    else o.textContent='N = '+M+' × '+n+' ÷ '+m+' ≈ '+Math.round(M*n/m)+' 隻'};
  const b=()=>{const k=v('#b1k'),c=v('#b1c'),T=v('#b1T'),o=q('#b1q');
    if(!(k>0&&T>0&&c>=0))o.textContent='取樣區數與樣區總數必須大於 0';
    else o.textContent='平均 '+(c/k).toFixed(1)+' 隻/區 × '+T+' 區 ≈ '+Math.round(c/k*T)+' 隻'};
  ['#b1M','#b1n','#b1m'].forEach(s=>q(s).oninput=a);
  ['#b1k','#b1c','#b1T'].forEach(s=>q(s).oninput=b);
  a();b();
},

questions:[
 {id:'bio1-1',src:'模擬會考',q:'馬陸以落葉及動物屍體為食，在生態系中的地位最接近下列何者？',img:'',
  opts:['生產者','消費者','分解者','非生物因子'],ans:1,
  exp:'馬陸屬「清除者」，以屍體、排泄物、枯枝落葉為食，地位與消費者相同；分解者是蕈類、黴菌、腐生細菌等，會將遺體分解成無機物歸還環境。'},
 {id:'bio1-2',src:'模擬會考',q:'某湖中的魚族群在一年內出生 8 隻、死亡 12 隻、遷入 2 隻、遷出 6 隻，則此族群的變化與可能原因，下列何者最合理？',img:'',
  opts:['增加因子大於減少因子，族群增大','增加因子小於減少因子，族群可能已超過負荷量而減小','增加因子等於減少因子，族群大小不變','出生數小於死亡數，所以族群一定會滅絕'],ans:1,
  exp:'增加因子＝出生＋遷入＝10；減少因子＝死亡＋遷出＝18，增加＜減少，族群減小，常見於族群大小超過環境負荷量時。「一定滅絕」過於武斷。'},
 {id:'bio1-3',src:'模擬會考',q:'某池塘先捉 50 隻鯽魚做記號後放回，數日後再捉 40 隻，其中有 5 隻有記號，則池塘中鯽魚族群數量約為多少？',img:'',
  opts:['250 隻','300 隻','400 隻','500 隻'],ans:2,
  exp:'有記號總數／估計總數＝捉到有記號／捉到總數，即 50／N＝5／40，N＝50×40÷5＝400（隻）。'},
 {id:'bio1-4',src:'模擬會考',q:'某森林劃分成 100 個樣區，隨機選 5 個樣區調查某種蝸牛，各樣區數量分別為 8、12、10、9、11 隻，則該森林此種蝸牛約有多少隻？',img:'',
  opts:['50 隻','100 隻','500 隻','1000 隻'],ans:3,
  exp:'平均每樣區 (8+12+10+9+11)÷5＝10 隻，再乘以樣區總數 100，估計約 1000 隻。'},
 {id:'bio1-5',src:'模擬會考',q:'下列何者屬於「群集」？',img:'',
  opts:['一片草原上的所有斑馬','一座湖泊中的所有生物','一座湖泊（含水、陽光與生物）','地球上所有的生態系'],ans:1,
  exp:'群集是同一時期、同一棲息地所有族群（不同種生物）的集合。所有斑馬為族群；湖泊含環境為生態系；所有生態系總和為生物圈。'},
 {id:'bio1-6',src:'模擬會考',q:'下列有關地球環境與生命起源的敘述，何者正確？',img:'',
  opts:['原始大氣中含有大量氧氣，使最早的生命得以行呼吸作用','地球大氣中的氧氣主要由行光合作用的生物釋出','最早的原始生命出現在陸地的岩石表面','原始生命為自營生物，可利用陽光製造養分'],ans:1,
  exp:'原始大氣沒有氧氣，氧氣是行光合作用的生物出現後才逐漸累積。最早的生命約 38 億年前形成於海洋，推測為類似細菌的異營生物，靠岩石中成分或其他物質維生。'}
]};


/* ===================== 生物 主題二：生物體的構造 ===================== */
window.BIO_DATA.bio2 = {
notes: `
<div class="${BC}">
  <h4>一、細胞與顯微鏡：細胞的發現</h4>
  <p><span class="cloze">1665 年</span>，<span class="cloze">虎克</span>用顯微鏡觀察<b>軟木塞切片</b>，看到<b>已死亡植物細胞的細胞壁</b>，稱之為「細胞」；<span class="cloze">許旺</span>與<span class="cloze">許來登</span>提出「<span class="cloze">細胞學說</span>」：生物皆由細胞構成。</p>
  <h4>細胞的構造</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">構造</th><th>位置</th><th>說明</th></tr>
   <tr><td rowspan="5">動、植物共同</td><td><span class="cloze">細胞膜</span></td><td>細胞最外圍的膜狀構造</td><td>由<b>脂質</b>組成，控制細胞內外物質進出</td></tr>
   <tr><td rowspan="3"><span class="cloze">細胞質</span></td><td rowspan="3">細胞膜和細胞核間的膠狀物質</td><td>內含許多胞器，可同時進行各種代謝反應的場所</td></tr>
   <tr><td><span class="cloze">粒線體</span>：細胞進行<b>呼吸作用</b>、產生能量的場所，「細胞發電廠」</td></tr>
   <tr><td><span class="cloze">液胞</span>：儲存養分和廢物（儲藏室）；<b>植物液胞比動物大許多</b></td></tr>
   <tr><td><span class="cloze">細胞核</span></td><td>細胞內</td><td>由核膜包覆染色體（質）構成；主控細胞各項機能，<b>細胞的生命中樞</b></td></tr>
   <tr><td rowspan="2">植物特有</td><td><span class="cloze">細胞壁</span></td><td>緊貼細胞膜外</td><td>由<b>纖維素</b>構成，保護細胞、支持植物體；<b>無法選控物質進出</b></td></tr>
   <tr><td><span class="cloze">葉綠體</span></td><td>可行光合作用的細胞內</td><td>內含<b>葉綠素</b>，吸收光能進行光合作用</td></tr>
  </table></div>
  <svg viewBox="0 0 520 190" class="w-full" role="img" aria-label="動物細胞與植物細胞示意圖">
   <g font-size="11" fill="currentColor" text-anchor="middle">
    <ellipse cx="120" cy="90" rx="95" ry="70" fill="#f59e0b" fill-opacity=".15" stroke="#f59e0b" stroke-width="2"/>
    <circle cx="105" cy="85" r="22" fill="#8b5cf6" fill-opacity=".3" stroke="#8b5cf6"/><text x="105" y="89">細胞核</text>
    <ellipse cx="170" cy="115" rx="16" ry="9" fill="#ef4444" fill-opacity=".3" stroke="#ef4444"/><text x="170" y="136">粒線體</text>
    <ellipse cx="70" cy="125" rx="12" ry="9" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><text x="70" y="146">液胞(小)</text>
    <text x="120" y="22" font-weight="bold">動物細胞</text><text x="120" y="182">細胞膜（最外層）</text>
    <rect x="290" y="22" width="220" height="140" rx="10" fill="#10b981" fill-opacity=".1" stroke="#065f46" stroke-width="4"/>
    <rect x="298" y="30" width="204" height="124" rx="8" fill="none" stroke="#10b981" stroke-width="1.5"/>
    <rect x="360" y="60" width="90" height="60" rx="10" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><text x="405" y="94">大液胞</text>
    <circle cx="328" cy="70" r="16" fill="#8b5cf6" fill-opacity=".3" stroke="#8b5cf6"/><text x="328" y="74">核</text>
    <ellipse cx="320" cy="125" rx="14" ry="8" fill="#22c55e" fill-opacity=".6" stroke="#15803d"/><text x="320" y="146">葉綠體</text>
    <ellipse cx="470" cy="50" rx="13" ry="8" fill="#22c55e" fill-opacity=".6" stroke="#15803d"/>
    <ellipse cx="478" cy="132" rx="14" ry="8" fill="#ef4444" fill-opacity=".3" stroke="#ef4444"/><text x="478" y="152">粒線體</text>
    <text x="400" y="14" font-weight="bold">植物細胞（可行光合作用）</text><text x="400" y="180">最外層為細胞壁，內側為細胞膜</text>
   </g></svg>
</div>

<div class="${BC}">
  <h4>物質進出細胞的方式（門戶：<span class="cloze">細胞膜</span>）</h4>
  <div class="tblwrap"><table>
   <tr><th>方式</th><th>進出的物質</th><th>特性</th></tr>
   <tr><td><span class="cloze">擴散作用</span></td><td>氣體（O₂、CO₂）</td><td>氣體分子<b>直接</b>通過細胞膜孔隙擴散</td></tr>
   <tr><td><span class="cloze">膜上蛋白質協助</span></td><td>葡萄糖、胺基酸、礦物質離子</td><td>細胞膜上的<b>特殊蛋白質</b>協助物質進出</td></tr>
   <tr><td><span class="cloze">滲透作用</span></td><td>水</td><td>水分子直接或透過膜上<b>蛋白質通道</b>的擴散</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>認識顯微鏡</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">複式顯微鏡</th><th colspan="2">解剖顯微鏡</th></tr>
   <tr><td>目鏡、物鏡</td><td>放大欲觀察的<b>構造</b></td><td>目鏡、物鏡</td><td>放大欲觀察的<b>實物</b></td></tr>
   <tr><td>旋轉盤</td><td>上附物鏡，可調換不同物鏡</td><td>粗調固定器</td><td>使鏡本體上下移動</td></tr>
   <tr><td>光圈</td><td>調整<b>入光量</b></td><td>眼焦調整器</td><td>讓兩眼焦距一致，避免視差而影像不清</td></tr>
   <tr><td>反光鏡</td><td>將光線反射，通過光圈與載物台圓孔</td><td>眼距調整器</td><td>調整目鏡間距，兩眼同時觀察看到<b>立體影像</b></td></tr>
   <tr><td>粗調節輪</td><td>使載物台上升或下降，找到清楚影像</td><td rowspan="2">調節輪</td><td rowspan="2">調節物鏡與標本間距離，找到清楚影像</td></tr>
   <tr><td>細調節輪</td><td>微調焦距，使影像更清楚</td></tr>
  </table></div>
  <h4>複式顯微鏡的使用</h4>
  <ul><li>放大倍率＝<span class="cloze">目鏡倍率 × 物鏡倍率</span></li>
  <li>高倍觀察時，<span class="cloze">只能用細調節輪</span>調焦</li>
  <li>兩眼同時張開，一眼觀察、另一眼準備繪圖紀錄</li>
  <li>鏡頭不乾淨以<span class="cloze">拭鏡紙</span>擦拭</li></ul>
  <h4>低倍率與高倍率比較</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>物鏡長度</th><th>目鏡長度</th><th>光圈</th><th>反光鏡</th><th>視野範圍</th><th>亮度</th><th>細胞大小</th><th>細胞數目</th><th>調節輪</th></tr>
   <tr><td>低倍率</td><td>短</td><td>長</td><td>小</td><td>平面</td><td>大</td><td>亮</td><td>小</td><td>多</td><td>先粗再細</td></tr>
   <tr><td>高倍率</td><td>長</td><td>短</td><td>大</td><td>凹面</td><td>小</td><td>暗</td><td>大</td><td>少</td><td><span class="cloze">僅細</span></td></tr>
  </table></div>
  <h4>顯微鏡種類比較</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>特色</th><th>影像</th><th>觀察對象</th></tr>
   <tr><td>解剖顯微鏡</td><td>光學顯像，放大倍率<b>最小</b></td><td>立體正立像</td><td>昆蟲構造、胚珠等</td></tr>
   <tr><td>複式顯微鏡</td><td>光學顯像，放大倍率較大</td><td><span class="cloze">平面倒立像</span></td><td>細胞、組織切片、花粉粒等</td></tr>
   <tr><td>電子顯微鏡</td><td>電子顯像，放大倍率<b>最大</b></td><td>立體正立像</td><td>病毒</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、生物體層次：單細胞生物與多細胞生物</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>單細胞生物</th><th>多細胞生物</th></tr>
   <tr><td>個體的細胞數目</td><td>一個</td><td>多個</td></tr>
   <tr><td>細胞間分工合作</td><td>無</td><td>有（<span class="cloze">細胞分工、細胞分化</span>）</td></tr>
   <tr><td>單一細胞功能</td><td>多</td><td>少</td></tr>
   <tr><td>單一細胞獨立性</td><td>高（依賴性低）</td><td>低（依賴性強）</td></tr>
   <tr><td>實例</td><td>原核生物界：細菌、藍綠菌；原生生物界：變形蟲、眼蟲、草履蟲；菌物界：酵母菌</td><td>原生生物界：昆布、紫菜；菌物界：黴菌、蕈類；植物界生物；動物界生物（如水母、海葵、昆蟲）</td></tr>
  </table></div>
  <h4>多細胞生物的組成層次</h4>
  <svg viewBox="0 0 560 120" class="w-full" role="img" aria-label="生物體組成層次">
   <g font-size="12" text-anchor="middle" fill="currentColor">
    <rect x="2" y="40" width="70" height="30" rx="6" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="37" y="60">細胞</text>
    <rect x="110" y="40" width="70" height="30" rx="6" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="145" y="60">組織</text>
    <rect x="218" y="40" width="70" height="30" rx="6" fill="#10b981" fill-opacity=".2" stroke="#10b981"/><text x="253" y="60">器官</text>
    <rect x="326" y="14" width="80" height="30" rx="6" fill="#f59e0b" fill-opacity=".25" stroke="#f59e0b"/><text x="366" y="34">器官系統</text>
    <rect x="446" y="14" width="100" height="30" rx="6" fill="#f59e0b" fill-opacity=".25" stroke="#f59e0b"/><text x="496" y="34">動物個體</text>
    <rect x="446" y="76" width="100" height="30" rx="6" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><text x="496" y="96">植物個體</text>
    <text x="366" y="100" font-size="10">（植物無此層次）</text></g>
   <g stroke="currentColor" stroke-width="2" fill="none"><path d="M72 55h36M180 55h36M288 48l36-18M406 29h38M288 62l30 28h126"/></g>
  </svg>
  <div class="tblwrap"><table>
   <tr><th>層次</th><th>定義</th><th>動物舉例</th><th>植物舉例</th></tr>
   <tr><td><span class="cloze">細胞</span></td><td>構成生物體的基本單位</td><td>皮膜細胞、神經細胞、肌肉細胞</td><td>表皮細胞、葉肉細胞、保衛細胞</td></tr>
   <tr><td><span class="cloze">組織</span></td><td>由構造或功能相似的細胞組成</td><td>皮膜組織、肌肉組織、血液組織</td><td>輸導組織（維管束）、分生組織（生長點）</td></tr>
   <tr><td><span class="cloze">器官</span></td><td>由數種不同組織集合起來行使特殊功能的構造</td><td>心臟、肺臟、腎臟、胰臟、小腸、血管、氣管、皮膚</td><td>營養器官：根、莖、葉；生殖器官：花、果實、種子</td></tr>
   <tr><td><span class="cloze">器官系統</span></td><td>動物體內許多功能相似的器官聯合形成</td><td>消化系統、呼吸系統、循環系統</td><td><b>無器官系統層次</b></td></tr>
   <tr><td><span class="cloze">個體</span></td><td>動物：<b>系統</b>聯合；植物：<b>器官</b>聯合</td><td>由消化、呼吸、循環、神經…等系統組成人類</td><td>由根、莖、葉、花、果實、種子組成榕樹</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ 虎克看到的是<b>已死亡</b>植物細胞的<b>細胞壁</b>（軟木塞），不是活細胞的內部構造。</li>
 <li class="${TP}">⚠️ <b>細胞壁</b>由纖維素構成，可保護與支持，但<b>無法選控</b>物質進出；真正控制進出的是<b>細胞膜</b>（脂質）。</li>
 <li class="${TP}">⚠️ <b>植物特有</b>：細胞壁、葉綠體。<b>共同</b>：細胞膜、細胞質、細胞核、粒線體、液胞（植物液胞<b>大得多</b>）。洋蔥表皮細胞沒有葉綠體。</li>
 <li class="${TP}">⚠️ 粒線體＝呼吸作用（產生能量）；葉綠體＝光合作用（吸收光能）；別混淆。</li>
 <li class="${TP}">⚠️ 物質進出：氣體＝擴散、水＝滲透、葡萄糖／胺基酸／礦物質離子＝需<b>膜上蛋白質協助</b>。</li>
 <li class="${TP}">⚠️ 放大倍率＝<b>目鏡×物鏡</b>（相乘，不是相加）。</li>
 <li class="${TP}">⚠️ <b>高倍</b>觀察只能用<b>細調節輪</b>；低倍才先粗再細。高倍：視野小、較暗、細胞大而數目少、光圈大、反光鏡凹面、物鏡長。</li>
 <li class="${TP}">⚠️ 鏡頭髒了用<b>拭鏡紙</b>擦；觀察時<b>兩眼同時張開</b>。</li>
 <li class="${TP}">⚠️ 複式顯微鏡成<b>平面倒立像</b>；解剖與電子顯微鏡為<b>立體正立像</b>；倍率：電子 &gt; 複式 &gt; 解剖。病毒要用電子顯微鏡。</li>
 <li class="${TP}">⚠️ 解剖顯微鏡放大「<b>實物</b>」（昆蟲、胚珠）；複式顯微鏡放大「<b>構造</b>」（細胞、切片、花粉粒）。</li>
 <li class="${TP}">⚠️ 單細胞生物<b>沒有</b>細胞分工，單一細胞功能多、獨立性高；多細胞生物最大特徵是<b>細胞分工（細胞分化）</b>。眼蟲、酵母菌是單細胞；昆布、紫菜是多細胞。</li>
 <li class="${TP}">⚠️ <b>植物沒有器官系統</b>：細胞→組織→器官→個體；動物：細胞→組織→器官→器官系統→個體。</li>
 <li class="${TP}">⚠️ 血液屬<b>組織</b>（血液組織）、血管與心臟屬<b>器官</b>；維管束屬輸導組織，生長點屬分生組織。</li></ul>`,

lab: `<div class="${BC}"><h4 class="font-bold mb-1">🔬 顯微鏡總放大倍率與視野變化模擬器</h4>
 <p class="text-sm opacity-70 mb-3">總倍率 ＝ 目鏡倍率 × 物鏡倍率。圖中以相同的一群細胞示意，倍率越高，視野越小、細胞越大、數目越少。</p>
 <div class="grid grid-cols-2 gap-3 text-sm max-w-md mb-3">
  <label>目鏡倍率<select id="b2e" class="${IN}"><option>5</option><option selected>10</option><option>15</option></select></label>
  <label>物鏡倍率<select id="b2o" class="${IN}"><option>4</option><option selected>10</option><option>40</option></select></label></div>
 <div class="flex flex-col md:flex-row gap-4 items-start">
  <svg id="b2svg" viewBox="0 0 200 200" class="w-56 h-56 shrink-0 rounded-full bg-slate-900/5 dark:bg-white/5"></svg>
  <div class="text-sm space-y-1" id="b2info"></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const draw=()=>{
    const e=+q('#b2e').value, o=+q('#b2o').value, m=e*o, R=90, d=m/4, dy=d*0.866;
    let cells='',n=0;
    for(let r=0,y=-R;y<=R;y+=dy,r++){
      for(let x=-R-d;x<=R+d;x+=d){
        const cx=100+x+(r%2?d/2:0), cy=100+y;
        if(Math.hypot(cx-100,cy-100)<=R+d/2){n++;
          if(n<=2600)cells+='<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(d*0.44).toFixed(1)+'" fill="#10b981" fill-opacity=".25" stroke="#059669" stroke-width=".6"/>'
            +(d>=18?'<circle cx="'+cx.toFixed(1)+'" cy="'+cy.toFixed(1)+'" r="'+(d*0.12).toFixed(1)+'" fill="#7c3aed"/>':'');}
      }}
    q('#b2svg').innerHTML='<defs><clipPath id="b2c"><circle cx="100" cy="100" r="'+R+'"/></clipPath></defs><g clip-path="url(#b2c)">'+cells+'</g><circle cx="100" cy="100" r="'+R+'" fill="none" stroke="currentColor" stroke-width="2"/>';
    const k=m/20;
    q('#b2info').innerHTML=
      '<p class="text-lg font-bold text-emerald-600 dark:text-emerald-400">總倍率 = '+e+' × '+o+' = '+m+' 倍</p>'
      +'<p>視野直徑：約為 20 倍時的 <b>1/'+k.toFixed(k%1?1:0)+'</b></p>'
      +'<p>視野亮度：'+(m<=60?'亮':m<=150?'中等':'暗')+'　細胞數目：'+(m<=60?'多':m<=150?'中等':'少')+'</p>'
      +'<p>長度放大 '+m+' 倍；面積放大 '+(m*m).toLocaleString()+' 倍</p>'
      +'<p>'+(o===40?'⚠️ 高倍物鏡（40×）：<b>只能用細調節輪</b>調焦，光圈放大、反光鏡用凹面。':'低倍物鏡：先用粗調節輪，再用細調節輪找清楚影像。')+'</p>'
      +'<p class="opacity-70">複式顯微鏡成<b>平面倒立像</b>：玻片往左移，影像往右移。</p>';
  };
  q('#b2e').onchange=draw; q('#b2o').onchange=draw; draw();
},

questions:[
 {id:'bio2-1',src:'模擬會考',q:'1665 年虎克用顯微鏡觀察軟木塞切片，他看到的是什麼？',img:'',
  opts:['活細胞中的細胞核','已死亡植物細胞的細胞壁','活細胞的葉綠體','已死亡動物細胞的細胞膜'],ans:1,
  exp:'軟木塞取自已死亡的植物，虎克看到的是細胞壁圍成的小室，稱之為「細胞」。後來許旺與許來登提出「細胞學說」。'},
 {id:'bio2-2',src:'模擬會考',q:'以顯微鏡比較洋蔥鱗葉表皮細胞與人類口腔皮膜細胞，洋蔥表皮細胞「特有」的構造為何？',img:'',
  opts:['細胞核','細胞壁','葉綠體','細胞膜'],ans:1,
  exp:'細胞核、細胞膜兩者皆有；洋蔥鱗葉表皮細胞位於地下、無法行光合作用，沒有葉綠體，因此特有的是纖維素構成的細胞壁。'},
 {id:'bio2-3',src:'模擬會考',q:'下列有關物質進出細胞的敘述，何者正確？',img:'',
  opts:['氧氣進入細胞需要膜上蛋白質協助','水分子完全無法通過細胞膜','葡萄糖需要細胞膜上的特殊蛋白質協助才能進出','細胞壁可選擇性控制物質進出細胞'],ans:2,
  exp:'氧氣等氣體直接通過細胞膜孔隙擴散；水以滲透作用直接或透過蛋白質通道進出；葡萄糖、胺基酸、礦物質離子需膜上蛋白質協助。細胞壁無法選控物質進出。'},
 {id:'bio2-4',src:'模擬會考',q:'小明使用複式顯微鏡，目鏡為 15×，物鏡為 10×，則觀察到的總放大倍率為多少？',img:'',
  opts:['25 倍','50 倍','150 倍','1500 倍'],ans:2,
  exp:'總放大倍率＝目鏡倍率×物鏡倍率＝15×10＝150 倍。'},
 {id:'bio2-5',src:'模擬會考',q:'以複式顯微鏡觀察時，由低倍物鏡轉換為高倍物鏡後，下列敘述何者正確？',img:'',
  opts:['視野變亮、細胞數目變多','視野變小、看到的細胞數目變少','應使用粗調節輪調整焦距','物鏡鏡頭變短'],ans:1,
  exp:'換成高倍後：視野範圍變小、亮度變暗、細胞變大且數目變少；物鏡變長；只能用細調節輪調焦，才不會壓壞玻片或鏡頭。'},
 {id:'bio2-6',src:'模擬會考',q:'關於多細胞生物體的組成層次，下列何者正確？',img:'',
  opts:['植物：細胞→組織→器官→器官系統→個體','動物：細胞→組織→器官→個體','榕樹的葉屬於器官，血液屬於組織','心臟由單一種組織構成，所以屬於組織'],ans:2,
  exp:'植物沒有器官系統層次，動物才有（細胞→組織→器官→器官系統→個體）。葉是營養器官；血液屬血液組織；心臟由肌肉、血液等數種組織構成，屬器官。'}
]};

/* ===================== 生物 主題三：生物體的生理機能 ===================== */
/* 流程圖共用工具（var 可重複宣告） */
var CH = {
  r:'bg-rose-100 dark:bg-rose-900/40 border-rose-400',
  b:'bg-sky-100 dark:bg-sky-900/40 border-sky-400',
  p:'bg-violet-100 dark:bg-violet-900/40 border-violet-400',
  g:'bg-slate-100 dark:bg-slate-700 border-slate-400',
  y:'bg-amber-100 dark:bg-amber-900/40 border-amber-400'
};
var FLOW = function(a){
  return '<div class="flex flex-wrap items-center gap-1 my-2 text-sm">'+a.map(function(x,i){
    return (i?'<span class="opacity-60">→</span>':'')+'<span class="px-2 py-1 rounded border '+CH[x[1]||'g']+'">'+x[0]+'</span>';
  }).join('')+'</div>';
};

window.BIO_DATA.bio3 = {
notes: `
<div class="${BC}">
  <h4>一、營養：六大營養素</h4>
  <div class="tblwrap"><table>
   <tr><th>營養素</th><th>熱量</th><th>說明</th></tr>
   <tr><td><span class="cloze">醣類</span>（碳水化合物）</td><td><span class="cloze">4</span> 大卡/公克</td><td>由碳、氫、氧構成，如葡萄糖 C₆H₁₂O₆；來源：飯、麵、甘藷</td></tr>
   <tr><td><span class="cloze">蛋白質</span></td><td><span class="cloze">4</span> 大卡/公克</td><td>可分解成<b>胺基酸</b>；來源：奶、蛋、魚、肉、豆類</td></tr>
   <tr><td><span class="cloze">脂質</span></td><td><span class="cloze">9</span> 大卡/公克</td><td>可分解成<b>脂肪酸或甘油</b>；來源：奶油、豬油、花生油</td></tr>
   <tr><td><span class="cloze">維生素</span></td><td>不產生能量</td><td>脂溶性（維生素 A、D）與水溶性（維生素 B 群、C）</td></tr>
   <tr><td><span class="cloze">礦物質</span></td><td>不產生能量</td><td>鈉：與神經傳導有關；鈣：構成骨骼及牙齒；鐵：與造血有關；碘：缺乏會<b>甲狀腺腫大</b></td></tr>
   <tr><td><span class="cloze">水</span></td><td>不產生能量</td><td>三大功能：<b>溶解物質、運送物質、調節體溫</b></td></tr>
  </table></div>
  <h4>澱粉與葡萄糖的測定方法</h4>
  <div class="tblwrap"><table>
   <tr><th>受測物質</th><th>檢測試劑</th><th>檢測方式</th><th>檢測結果</th></tr>
   <tr><td>澱粉</td><td><span class="cloze">碘液</span>（黃褐色）</td><td>直接滴加</td><td>無澱粉：黃褐色（不變色）；含澱粉：<span class="cloze">藍黑色</span></td></tr>
   <tr><td>葡萄糖（或麥芽糖）</td><td><span class="cloze">本氏液</span>（藍色）</td><td>須<span class="cloze">隔水加熱</span></td><td>無糖：藍色（不變色）；含糖（少→多）：<span class="cloze">綠→黃→橙→紅</span></td></tr>
  </table></div>
  <h4>酵素</h4>
  <div class="tblwrap"><table>
   <tr><th>組成成分</th><th>功能</th><th>特性</th><th>影響活性因素</th><th>備註</th></tr>
   <tr><td><span class="cloze">蛋白質</span></td><td>①生物體的<span class="cloze">催化劑</span><br>②各項消化與代謝反應均須酵素參與</td><td>①<span class="cloze">專一性</span><br>②<span class="cloze">可重複利用性</span></td><td>①溫度<br>②酸鹼值（pH）</td><td>環境條件適當，酵素也可在<b>生物體外</b>作用</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>生物的營養方式</h4>
  <div class="tblwrap"><table>
   <tr><th>自營</th><td>可自行製造養分。例：行光合作用的綠色植物、藻類</td></tr>
   <tr><th>異營</th><td>無法自行製造養分，需攝食其他生物，或分解其遺體、排泄物。例：各種動物、腐生細菌、真菌</td></tr>
  </table></div>
  <h4>植物的營養</h4>
  <div class="tblwrap"><table>
   <tr><th>營養方式</th><th>獲得養分</th></tr>
   <tr><td>根部吸收</td><td>水分、礦物質、肥料</td></tr>
   <tr><td>葉（或莖）行光合作用</td><td>合成<span class="cloze">葡萄糖</span></td></tr>
   <tr><td>捕蟲運動</td><td>補充「<span class="cloze">氮</span>」元素</td></tr>
  </table></div>
  <h4>光合作用</h4>
  <div class="tblwrap"><table>
   <tr><th>反應階段</th><th>反應式</th></tr>
   <tr><td>階段一：<span class="cloze">光反應</span></td><td>水 —(光、葉綠體〔素〕)→ 氫離子 ＋ 能量 ＋ <span class="cloze">氧氣</span></td></tr>
   <tr><td>階段二：<span class="cloze">碳（暗）反應</span></td><td>氫離子 ＋ 能量 ＋ <span class="cloze">二氧化碳</span> —(基質酵素)→ 葡萄糖 ＋ 水</td></tr>
   <tr><td>總反應</td><td>水 ＋ 二氧化碳 —(光、葉綠體〔素〕)→ 葡萄糖 ＋ 水 ＋ 氧氣</td></tr>
  </table></div>
  <svg viewBox="0 0 520 150" class="w-full max-w-xl" role="img" aria-label="光合作用兩階段">
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <rect x="4" y="20" width="230" height="110" rx="12" fill="#f59e0b" fill-opacity=".15" stroke="#f59e0b"/>
    <text x="119" y="42" font-weight="bold">光反應（需光、葉綠素）</text>
    <text x="119" y="72">水 H₂O</text><text x="119" y="92">→ 氫離子 H⁺ ＋ 能量</text><text x="119" y="112">＋ 氧氣 O₂ ↑</text>
    <rect x="286" y="20" width="230" height="110" rx="12" fill="#10b981" fill-opacity=".15" stroke="#10b981"/>
    <text x="401" y="42" font-weight="bold">碳（暗）反應（基質酵素）</text>
    <text x="401" y="72">H⁺ ＋ 能量 ＋ 二氧化碳 CO₂</text><text x="401" y="92">→ 葡萄糖 C₆H₁₂O₆</text><text x="401" y="112">＋ 水 H₂O</text>
    <path d="M236 75h48" stroke="currentColor" stroke-width="2"/><text x="260" y="66" font-size="10">H⁺、能量</text>
   </g></svg>
  <p>備註：光合作用產生的葡萄糖，除直接供植物利用，也可合成<span class="cloze">澱粉、蛋白質、脂質</span>儲存。</p>
</div>

<div class="${BC}">
  <h4>動物的營養與人體消化</h4>
  <p>動物攝取養分的過程：<span class="cloze">攝食、消化、吸收</span>。<b>消化</b>＝將食物分解成養分（大分子→小分子）。</p>
  <p><b>消化管</b>：${FLOW([['口腔','y'],['咽'],['食道'],['胃','y'],['小腸','y'],['大腸'],['肛門']])}
  <b>消化腺</b>：唾腺、胃腺、肝臟、胰臟、腸腺</p>
  <div class="tblwrap"><table>
   <tr><th>消化管</th><th>消化腺</th><th>消化液</th><th>可消化物質</th><th>可吸收物質</th></tr>
   <tr><td>口腔</td><td>唾腺</td><td>唾液</td><td><span class="cloze">澱粉</span></td><td>×</td></tr>
   <tr><td>咽</td><td>×</td><td>×</td><td>×</td><td>×</td></tr>
   <tr><td>食道</td><td>×</td><td>×</td><td>×</td><td>×</td></tr>
   <tr><td>胃</td><td>胃腺</td><td>胃液</td><td><span class="cloze">蛋白質</span></td><td>×</td></tr>
   <tr><td rowspan="3">小腸</td><td>肝臟</td><td><span class="cloze">膽汁</span>（<b>不含酵素</b>，儲存於膽囊，注入小腸作用）</td><td><span class="cloze">乳化脂質</span></td><td rowspan="3"><span class="cloze">葡萄糖、胺基酸、水分、脂肪酸、甘油</span>…等</td></tr>
   <tr><td>胰臟</td><td>胰液（具脂肪酶，注入小腸作用）</td><td>醣類、蛋白質、脂質</td></tr>
   <tr><td>腸腺</td><td>腸液</td><td>醣類、蛋白質</td></tr>
   <tr><td>大腸</td><td>×</td><td>×</td><td>×</td><td><span class="cloze">水分</span></td></tr>
   <tr><td>肛門</td><td>×</td><td>×</td><td>×</td><td>×</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、運輸：生物如何運輸體內物質</h4>
  <div class="tblwrap"><table>
   <tr><th>生物種類</th><th>運輸方式</th><th>舉例</th></tr>
   <tr><td>單細胞生物</td><td rowspan="2">①擴散作用<br>②細胞質流動</td><td>變形蟲、草履蟲、細菌</td></tr>
   <tr><td>簡單多細胞生物</td><td>水螅、海葵、昆布、渦蟲</td></tr>
   <tr><td>複雜多細胞：植物</td><td>藉由<span class="cloze">維管束</span>運輸</td><td>山蘇、銀杏、椰子、榕樹</td></tr>
   <tr><td>複雜多細胞：動物</td><td>藉由<span class="cloze">循環系統</span>運輸</td><td>蚯蚓、節肢動物、脊椎動物</td></tr>
  </table></div>
  <h4>植物維管束內構造</h4>
  <div class="tblwrap"><table>
   <tr><th>構造</th><th>在莖內位置</th><th>功能</th><th>物質運送方向</th></tr>
   <tr><td><span class="cloze">韌皮部</span></td><td>維管束外側</td><td>輸送<b>光合作用產物</b></td><td>雙向（細胞調控）</td></tr>
   <tr><td><span class="cloze">形成層</span></td><td>韌皮部與木質部中間</td><td>分裂產生新的韌皮部與木質部細胞</td><td>×</td></tr>
   <tr><td><span class="cloze">木質部</span></td><td>維管束內側</td><td>輸送<b>水分與礦物質</b></td><td>單向上（蒸散拉力）</td></tr>
  </table></div>
  <ul><li><b>雙子葉</b>：維管束<span class="cloze">環狀排列</span>、有形成層，如芹菜、玫瑰、榕樹、朱槿、荷</li>
  <li><b>單子葉</b>：維管束<span class="cloze">散生排列</span>、無形成層，如椰子、百合、玉米、稻、竹、甘蔗</li></ul>
  <h4>樹皮、木材與年輪</h4>
  <p><span class="cloze">形成層</span>為分界：形成層以內（不含）為<b>木材</b>；形成層以外（不含）為<b>樹皮</b>（具保護功能）。</p>
  <div class="tblwrap"><table>
   <tr><th>年輪</th><th>紋路</th><th>生長季節</th><th>細胞特色</th><th>顏色</th></tr>
   <tr><td><span class="cloze">春材</span></td><td>淺紋</td><td>春、夏季</td><td>細胞生長快而大</td><td>淺</td></tr>
   <tr><td><span class="cloze">冬材</span></td><td>深紋</td><td>秋、冬季</td><td>細胞生長慢而小</td><td>深</td></tr>
  </table></div>
  <h4>※環狀剝皮對雙子葉植物的影響</h4>
  ${FLOW([['環狀剝皮','y'],['破壞韌皮部→向下運輸養分受阻','r'],['根部細胞死亡','r'],['無法吸水（向上運輸水分受阻）','r'],['全株植物死亡','r']])}
  <h4>動物體內物質的運輸</h4>
  <div class="tblwrap"><table>
   <tr><th>循環方式</th><th>開放式循環</th><th>閉鎖式循環</th></tr>
   <tr><td>特色</td><td><span class="cloze">無微血管</span></td><td>動、靜脈間有<span class="cloze">微血管網</span></td></tr>
   <tr><td>血流方式</td><td>血液自心臟流到開放式血管後，直接流入<b>體腔</b></td><td>血液只在心臟與血管間流動</td></tr>
   <tr><td>物質交換</td><td>組織浸於血液中，直接交換</td><td>在微血管網處交換</td></tr>
   <tr><td>舉例</td><td>節肢動物（蝗蟲、蜘蛛、蝦）</td><td>脊椎動物（魚、蛙、蛇、鳥、人）；環節動物（蚯蚓、水蛭）</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>人體的循環系統</h4>
  <div class="tblwrap"><table>
   <tr><th rowspan="3">血液循環系統</th><td>心臟</td><td>兩心房、兩心室</td></tr>
   <tr><td>血管</td><td>動脈、靜脈、微血管</td></tr>
   <tr><td>血液</td><td>血漿、血球</td></tr>
   <tr><th>淋巴循環系統</th><td colspan="2">淋巴結、淋巴管、淋巴</td></tr>
  </table></div>
  <h4>心臟</h4>
  <p>由<span class="cloze">心肌</span>構成，以<b>中隔</b>與<b>瓣膜</b>（防止血液逆流）區分成四個腔室。</p>
  <div class="tblwrap"><table>
   <tr><th>心臟部位</th><th>連接的血管</th><th>所含血液</th><th>血液循環</th></tr>
   <tr><td>左心房</td><td><span class="cloze">肺靜脈</span></td><td><span class="cloze">充氧血</span></td><td>肺循環參考終點</td></tr>
   <tr><td>左心室</td><td><span class="cloze">主動脈</span></td><td><span class="cloze">充氧血</span></td><td>體循環參考起點</td></tr>
   <tr><td>右心房</td><td><span class="cloze">上、下大靜脈</span></td><td><span class="cloze">減氧血</span></td><td>體循環參考終點</td></tr>
   <tr><td>右心室</td><td><span class="cloze">肺動脈</span></td><td><span class="cloze">減氧血</span></td><td>肺循環參考起點</td></tr>
  </table></div>
  <h4>血管</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>動脈</th><th>微血管</th><th>靜脈</th></tr>
   <tr><td>血流方向</td><td>將血液帶<b>離</b>心臟</td><td>介於動脈和靜脈之間</td><td>將血液帶<b>回</b>心臟</td></tr>
   <tr><td>管壁厚薄</td><td>最厚</td><td>最薄，只有一層細胞</td><td>較薄</td></tr>
   <tr><td>管腔大小</td><td>次之</td><td>約一個紅血球大</td><td>最大</td></tr>
   <tr><td>管壁彈性</td><td>最佳</td><td>沒有彈性</td><td>較差</td></tr>
   <tr><td>血壓</td><td>最大</td><td>次之</td><td>最小</td></tr>
   <tr><td>血液流速</td><td>最快</td><td>最慢</td><td>次之</td></tr>
   <tr><td>特點</td><td>測量脈搏、血壓的血管</td><td>發生<b>物質交換</b>的場所</td><td>打針或抽血的血管</td></tr>
  </table></div>
  <h4>血液</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">成分</th><th>說明</th></tr>
   <tr><td colspan="2"><span class="cloze">血漿</span>（55％）</td><td>①主要成分：水（占 90％以上）、蛋白質（占 7～8％）<br>②運輸：養分（如葡萄糖）、廢物（如尿素、二氧化碳）、抗體、激素（荷爾蒙）</td></tr>
   <tr><td rowspan="3">血球<br>（45％）</td><td><span class="cloze">紅血球</span></td><td>①雙凹圓盤狀，<b>成熟的紅血球不具細胞核</b><br>②具<b>血紅素</b>，與氧結合，運送氧氣至全身；<span class="cloze">數量最多</span></td></tr>
   <tr><td><span class="cloze">白血球</span></td><td>①略呈圓形，<b>體積最大</b>，具細胞核<br>②<b>防禦（免疫）</b>；可行變形蟲運動穿過微血管壁間隙，吞噬病原體；<span class="cloze">數量最少</span></td></tr>
   <tr><td><span class="cloze">血小板</span></td><td>①不定型小體，<b>體積最小</b>，無細胞核<br>②協助<b>血液凝固</b></td></tr>
  </table></div>
  <h4>人體血液循環途徑</h4>
  <div class="tblwrap"><table>
   <tr><th>循環</th><th>類型</th><th>功能目的</th></tr>
   <tr><td><span class="cloze">體循環</span>（大循環）</td><td>身體各部分（肺除外）與心臟間的血液循環</td><td>與全身細胞進行養分、氣體與廢物的交換</td></tr>
   <tr><td><span class="cloze">肺循環</span>（小循環）</td><td>肺與心臟間的血液循環</td><td>血液在肺中進行氣體交換</td></tr>
  </table></div>
  <p><b>肺（小）循環</b>（<span class="text-sky-600 dark:text-sky-300">藍＝減氧血</span>、<span class="text-rose-600 dark:text-rose-300">紅＝充氧血</span>）</p>
  ${FLOW([['右心室','b'],['肺動脈','b'],['肺泡間微血管','p'],['肺靜脈','r'],['左心房','r']])}
  <p><b>體（大）循環</b></p>
  ${FLOW([['左心室','r'],['大動脈','r'],['小動脈','r'],['組織間微血管','p'],['小靜脈','b'],['大靜脈','b'],['右心房','b']])}
</div>

<div class="${BC}">
  <h4>三、生物感應：植物感應</h4>
  <div class="tblwrap"><table>
   <tr><th>感應類型</th><th>感應原理</th><th>舉例</th></tr>
   <tr><td><span class="cloze">向性</span></td><td><b>生長激素</b>分布不均，不同部位生長速率不同，出現<b>偏向生長</b></td><td>莖的向光性、向觸性；根的向地性、向濕性</td></tr>
   <tr><td><span class="cloze">傾性</span>（局部反應）</td><td>局部細胞<b>水分含量</b>不同，造成細胞內液體對細胞壁的壓力（<span class="cloze">膨壓</span>）變化；反應較向性<b>快速</b>也較<b>局部</b></td><td>觸發運動、捕蟲運動、睡眠運動、氣孔開閉</td></tr>
   <tr><td><span class="cloze">季節感應</span>（開花現象）</td><td>在適當<b>光暗時數交替</b>的條件下才開花，人工控制光暗時間可調整花期</td><td>菊花在晝短夜長的環境才開花（一般在秋季）</td></tr>
  </table></div>
  <h4>動物的協調作用</h4>
  <p>動物藉<span class="cloze">神經系統</span>和<span class="cloze">內分泌系統</span>，協調身體各部分活動以應付環境變化。</p>
  <div class="tblwrap"><table>
   <tr><th colspan="2">神經元（神經細胞）</th><th>說明</th></tr>
   <tr><td rowspan="2">構造</td><td>細胞本體</td><td>含細胞核，維持神經元生長與代謝</td></tr>
   <tr><td>神經纖維</td><td>細胞本體向外的突起，負責訊息傳遞</td></tr>
   <tr><td rowspan="2">依傳導方向</td><td><span class="cloze">感覺神經元</span></td><td>將<b>受器</b>接收的訊息傳到<b>中樞神經</b></td></tr>
   <tr><td><span class="cloze">運動神經元</span></td><td>將<b>中樞神經</b>發出的命令傳到<b>動器</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th></th><th>受器</th><th>動器</th></tr>
   <tr><td>說明</td><td>幫助動物接受外界<b>刺激</b>的構造</td><td>幫助動物產生<b>反應</b>的構造</td></tr>
   <tr><td>種類</td><td>五官</td><td><span class="cloze">肌肉</span>和<span class="cloze">腺體</span></td></tr>
  </table></div>
  <p>※<b>感覺疲勞</b>：連續接受刺激時，神經對原先刺激的反應程度降低。</p>
  <h4>人體的中樞神經與周圍神經</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="3">構造</th><th>功能</th></tr>
   <tr><td rowspan="4">中樞神經</td><td rowspan="3">腦</td><td><span class="cloze">大腦</span></td><td>①<b>意識中樞</b>：感覺、思考、記憶、運動、語言<br>②分左右半球，<b>左半球控制右半身</b>、右半球控制左半身<br>③大腦皮層受損、無法自由控制行動＝「植物人」</td></tr>
   <tr><td><span class="cloze">小腦</span></td><td>①<b>平衡中樞</b>：協調全身肌肉、維持平衡<br>②分左右兩半球，敏捷的動物常具發達小腦<br>③可藉訓練使功能更發達</td></tr>
   <tr><td><span class="cloze">腦幹</span></td><td>①<b>生命中樞</b>：控制心跳、呼吸、體溫，及頭部（頸部以上）反射，如咳嗽、打噴嚏、眨眼、唾腺分泌、瞳孔縮放<br>②「<b>腦死</b>」＝腦幹壞死</td></tr>
   <tr><td colspan="2"><span class="cloze">脊髓</span></td><td>①長管狀，位於背側、腦幹下方<br>②聯繫腦與軀幹，控制軀幹四肢（頸部以下）的反射</td></tr>
   <tr><td rowspan="2">周圍神經</td><td colspan="2"><span class="cloze">腦神經</span></td><td>與腦相連，共 <span class="cloze">12</span> 對；分布於眼、耳、鼻、顏面、內臟等</td></tr>
   <tr><td colspan="2"><span class="cloze">脊神經</span></td><td>與脊髓相連，共 <span class="cloze">31</span> 對；分布於軀幹、四肢和內臟等</td></tr>
  </table></div>
  <h4>神經系統的協調控制</h4>
  <p><b>神經傳導途徑</b>：</p>
  ${FLOW([['受器接受刺激','g'],['感覺神經','y'],['中樞','r'],['運動神經','y'],['動器產生反應','g']])}
  <div class="tblwrap"><table>
   <tr><th></th><th>目的</th><th>控制中樞</th></tr>
   <tr><td>意識作用</td><td>經由大腦控制意識行為</td><td>大腦</td></tr>
   <tr><td>反射作用</td><td>因應強烈刺激，<b>不經大腦意識</b>便產生適當反應，爭取時間、節省腦力</td><td>①頭部（頸部以上）：<span class="cloze">腦幹</span><br>②四肢軀幹（頸部以下）：<span class="cloze">脊髓</span></td></tr>
  </table></div>
  <p><b>反應時間</b>：從接收刺激到產生反應的時間。</p>
</div>

<div class="${BC}">
  <h4>人體內分泌系統與協調控制</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>位置</th><th>功能</th><th>發生異常的情況</th></tr>
   <tr><td><span class="cloze">腦垂腺</span></td><td>腦下</td><td>分泌多種激素：①影響其他內分泌的激素 ②<b>生長激素</b></td><td>生長期生長激素過多→<span class="cloze">巨人症</span>；過少→<span class="cloze">侏儒症</span></td></tr>
   <tr><td><span class="cloze">甲狀腺</span></td><td>氣管兩旁</td><td>分泌<b>甲狀腺素</b>，控制<b>細胞代謝</b></td><td>過多→代謝旺盛、身體消瘦，甚至<span class="cloze">突眼症</span>；過少→生長與智力發育受阻，俗稱<span class="cloze">呆小症</span></td></tr>
   <tr><td><span class="cloze">副甲狀腺</span></td><td>甲狀腺內</td><td>分泌<b>副甲狀腺素</b>，調節血液中的<b>鈣、磷</b>，影響骨骼生長與肌肉收縮</td><td>過多→血鈣過高，易結石、骨質流失；過少→血鈣過低，易<span class="cloze">肌肉抽筋</span></td></tr>
   <tr><td><span class="cloze">腎上腺</span></td><td>腎上方</td><td>分泌<b>腎上腺素</b>：①心跳、呼吸加快；腸胃運動減慢；肌肉血流量增加 ②使<b>肝糖分解、血糖升高</b></td><td>運動、憤怒、恐懼時分泌量增加，使肌肉強而有力收縮以應付緊急情況（※升血糖是為了應付<b>緊急狀況</b>）</td></tr>
   <tr><td><span class="cloze">胰島</span></td><td>胰臟</td><td>①<span class="cloze">胰島素</span>：使血糖進入細胞被利用或形成肝糖儲存→<b>降血糖</b><br>②<span class="cloze">升糖素</span>：使肝糖轉變成血糖→<b>升血糖</b></td><td>胰島素過多→<span class="cloze">昏迷休克</span>（血糖過低）；過少→<span class="cloze">糖尿病</span><br>※飢餓一段時間未進食，胰島分泌升糖素維持血糖濃度</td></tr>
   <tr><td><span class="cloze">性腺</span></td><td>睪丸（男）、卵巢（女）</td><td>睪丸製造精子、分泌<b>雄性激素</b>；卵巢排卵、分泌<b>雌性激素</b></td><td>性徵可能發生異常現象</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>動物行為</h4>
  <div class="tblwrap"><table>
   <tr><th>行為種類</th><th>定義</th><th>例子</th></tr>
   <tr><td><span class="cloze">本能行為</span></td><td>不須學習，與生俱來</td><td>反射、求偶、趨性、溝通、魚類洄游、築巢、蜘蛛結網</td></tr>
   <tr><td><span class="cloze">學習行為</span></td><td>可藉學習而改變</td><td>狗接飛盤、說話、使用工具、表演、鳥類飛行、印痕</td></tr>
  </table></div>
  <h4>恆定性：血糖濃度的恆定</h4>
  <div class="tblwrap"><table>
   <tr><th>原因</th><th>現象</th><th>調節現象</th></tr>
   <tr><td>飽餐後</td><td>血糖過高</td><td><span class="cloze">胰島素</span>分泌增加：血糖→肝糖（血糖降低）；高血糖血液刺激<b>腦幹</b>產生飽足感，停止進食</td></tr>
   <tr><td>飢餓時</td><td>血糖過低</td><td><span class="cloze">升糖素</span>分泌增加：肝糖→血糖（血糖升高）；低血糖刺激腦幹產生飢餓感，進食</td></tr>
   <tr><td>運動、緊張時</td><td>需要增高血糖</td><td><span class="cloze">腎上腺素</span>分泌增加：肝糖→血糖（血糖升高）</td></tr>
  </table></div>
  <h4>體溫的恆定</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">生物</th><th>環境</th><th>調節方式</th></tr>
   <tr><td rowspan="2">外（變）溫動物</td><td>主要利用環境條件調節（<b>沒有體溫調控中樞</b>）</td><td>寒冷</td><td>曬太陽或利用落葉發酵產熱；冬（休）眠</td></tr>
   <tr><td></td><td>炎熱</td><td>躲在洞穴、水中或陰涼處</td></tr>
   <tr><td rowspan="4">內（恆）溫動物</td><td rowspan="4">透過<span class="cloze">體溫調控中樞（腦幹）</span>調節</td><td rowspan="2">寒冷</td><td>減少散熱：微血管<b>收縮</b>、排汗量減少</td></tr>
   <tr><td>增加產熱：肌肉收縮顫抖、食慾增加、甲狀腺素增加</td></tr>
   <tr><td rowspan="2">炎熱</td><td>增加散熱：微血管<b>舒張</b>、排汗量增加</td></tr>
   <tr><td>減少產熱：活動遲緩、食慾減退、甲狀腺素減少</td></tr>
   <tr><td>植物</td><td></td><td>寒冷／炎熱</td><td>寒冷：落葉減少蒸散以降低散熱；炎熱：蒸散作用帶走熱量、光亮葉片反射陽光</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>動物類別</th><th>體溫</th><th>熱能來源</th><th>舉例</th></tr>
   <tr><td><span class="cloze">外（變）溫動物</span></td><td>隨環境溫度改變</td><td>主要從環境獲得熱能</td><td>無脊椎動物、魚類、兩生類、爬蟲類</td></tr>
   <tr><td><span class="cloze">內（恆）溫動物</span></td><td>恆定</td><td>藉<b>呼吸作用</b>產生熱能</td><td>鳥類、哺乳類</td></tr>
  </table></div>
  <h4>氣體的恆定</h4>
  <div class="tblwrap"><table>
   <tr><th>呼吸作用</th><th>呼吸運動</th></tr>
   <tr><td>養分 ＋ O₂ → CO₂ ＋ H₂O ＋ 能量</td><td>生物體透過呼吸構造進行<b>氣體交換</b>的過程</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>生物</th><th>呼吸構造</th><th>氣體交換說明</th></tr>
   <tr><td>單細胞生物</td><td>細胞本身</td><td>擴散作用</td></tr>
   <tr><td>水螅、維管束植物</td><td>表皮、<span class="cloze">氣孔</span>、<span class="cloze">皮孔</span></td><td>根表皮細胞藉擴散交換；氣體經氣孔（葉）、皮孔（莖）進出</td></tr>
   <tr><td>蚯蚓</td><td>皮膚</td><td>氣體溶於皮膚表面水分後交換</td></tr>
   <tr><td>昆蟲</td><td><span class="cloze">氣管</span>（系）</td><td>體內氣管與體腔中血液進行擴散交換</td></tr>
   <tr><td>魚、蝦、貝類</td><td><span class="cloze">鰓</span></td><td>血液經鰓內微血管，與水中氣體擴散交換</td></tr>
   <tr><td>兩生類</td><td>幼體：鰓；成體：肺</td><td>成體肺功能不完備，需皮膚協助，故皮膚要<b>保持濕潤</b></td></tr>
   <tr><td>爬蟲、鳥類、哺乳類</td><td><span class="cloze">肺</span></td><td>血液流經<b>肺泡</b>微血管，與肺泡內氧氣擴散交換</td></tr>
  </table></div>
  <h4>人體的呼吸運動</h4>
  <ul><li>成人每分鐘呼吸 <span class="cloze">15～18</span> 次</li>
  <li>激烈運動後，血液中<b>二氧化碳</b>增加，刺激<b>腦幹</b>，使呼吸加快</li>
  <li>肺由肺泡構成、位於封閉胸腔、<b>不具肌肉</b>，需靠橫膈與肋骨上的肌肉協助吸氣與呼氣</li></ul>
  <div class="tblwrap"><table>
   <tr><th></th><th>吸氣</th><th>呼氣</th></tr>
   <tr><td>胸骨</td><td>上舉</td><td>下降</td></tr>
   <tr><td>肋骨</td><td>上舉</td><td>下降</td></tr>
   <tr><td>橫膈膜</td><td><span class="cloze">下降</span></td><td><span class="cloze">上升</span></td></tr>
   <tr><td>胸腔</td><td>擴大，腔內壓力<b>變小</b></td><td>縮小，腔內壓力<b>變大</b></td></tr>
   <tr><td>結果</td><td>肺脹大、空氣流入肺</td><td>肺縮小、氣體自肺排出</td></tr>
  </table></div>
  <h4>水分的恆定</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>獲得水分或保水方式</th><th>排水方式</th></tr>
   <tr><td>植物</td><td>獲水：根部吸水；保水：防水散失構造（<b>角質層與樹皮</b>）、夜間氣孔關閉</td><td>氣孔<span class="cloze">蒸散</span>；<span class="cloze">泌液作用</span>（水分難以蒸散時，由葉緣或葉尖泌出）</td></tr>
   <tr><td>動物</td><td>獲水：飲水、攝食；防水散失構造：爬蟲類鱗片、骨板；哺乳類、鳥類皮質及角質層；昆蟲外骨骼</td><td>①排尿（<b>最主要</b>）②呼出水氣（次要）③排汗 ④排便</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>水分獲得大於流失</th><th>水分流失大於獲得</th></tr>
   <tr><td>血液濃度降低；血液流經<b>腎臟</b>時形成較多尿液排出</td><td>血液濃度升高；刺激<b>腦幹</b>，感到<span class="cloze">口渴</span>，減少排尿量</td></tr>
  </table></div>
  <h4>排泄作用（將代謝廢物排除體外）：含氮廢物</h4>
  <div class="tblwrap"><table>
   <tr><th>生物</th><th>含氮廢物</th><th>毒性</th><th>排除方式</th></tr>
   <tr><td>草履蟲、水螅</td><td rowspan="2"><span class="cloze">氨</span></td><td rowspan="2">最大</td><td>直接擴散排除</td></tr>
   <tr><td>淡水魚類</td><td>透過鰓再擴散排除</td></tr>
   <tr><td>昆蟲、鳥類</td><td><span class="cloze">尿酸</span></td><td>最小</td><td>較難溶於水，隨<b>糞便</b>排出</td></tr>
   <tr><td>哺乳類</td><td><span class="cloze">尿素</span></td><td>次之</td><td>先經<b>肝臟</b>將氨代謝成尿素，再由<b>腎臟</b>形成尿液排除</td></tr>
  </table></div>
  <h4>人體的泌尿系統</h4>
  <div class="tblwrap"><table>
   <tr><th>器官</th><th>說明</th></tr>
   <tr><td><span class="cloze">腎臟</span></td><td>①成一對，位於腹腔後側；血液經腎臟時，將水分、鹽分及尿素<b>過濾</b>形成尿液<br>②<b>腎動脈尿素含量較高、腎靜脈尿素含量較低</b></td></tr>
   <tr><td>輸尿管</td><td>連結腎臟至膀胱，輸送尿液</td></tr>
   <tr><td>膀胱</td><td>儲存尿液，達一定量引發尿意</td></tr>
   <tr><td>尿道</td><td>①將尿液排出體外的單一管道<br>②男性尿道除泌尿外，也是<b>生殖器官</b></td></tr>
  </table></div>
  <p><b>人體含氮廢物的產生與排除途徑</b>：</p>
  ${FLOW([['蛋白質','g'],['胺基酸（小腸消化作用）','y'],['氨（粒線體呼吸作用）','r'],['尿素（肝臟代謝）','y'],['尿液（腎臟過濾）','b'],['輸尿管→膀胱→尿道','g'],['體外','g']])}
  <p>※<b>肝臟功能</b>：Ⅰ.製造<span class="cloze">膽汁</span>（幫助脂質乳化）Ⅱ.儲存<span class="cloze">肝糖</span>（調節血糖濃度）Ⅲ.將<span class="cloze">氨轉為尿素</span>（降低含氮廢物毒性）</p>
  <p>※舉一反三：人體含氮廢物主要是尿素，但也有<b>尿酸</b>；尿酸過多堆積於關節→<span class="cloze">痛風</span>，患者需限制<b>蛋白質</b>攝取。</p>
  <h4>人體的排泄與排遺</h4>
  <div class="tblwrap"><table>
   <tr><th>類別</th><th>排除器官</th><th>排出的廢物</th><th>排出形式</th></tr>
   <tr><td rowspan="3"><span class="cloze">排泄</span></td><td>肺</td><td>二氧化碳、水分</td><td>二氧化碳氣體、水氣</td></tr>
   <tr><td>皮膚（汗腺）</td><td>水分、鹽分、尿素</td><td>汗液</td></tr>
   <tr><td>腎</td><td>水分、鹽分、尿素</td><td>尿液</td></tr>
   <tr><td><span class="cloze">排遺</span></td><td>肛門</td><td>食物殘渣、多餘的礦物質</td><td>糞便</td></tr>
  </table></div>
  <p>※<b>關於排汗</b>：除泌尿系統外，排除含氮廢物的另一種方式；排汗的引發機制主要是<b>體溫調節</b>，但排汗與排尿都與排除含氮廢物、維持水分恆定有關。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>膽汁不含酵素</b>：由肝臟製造、膽囊儲存、注入小腸，只能<b>乳化脂質</b>（把油滴變小），不是化學分解脂質。</li>
 <li class="${TP}">⚠️ 消化液對照：唾液→澱粉；胃液→蛋白質；胰液→醣類、蛋白質、脂質（含脂肪酶）；腸液→醣類、蛋白質。<b>咽、食道</b>只是通道，不消化也不吸收。</li>
 <li class="${TP}">⚠️ 養分<b>主要在小腸吸收</b>（葡萄糖、胺基酸、水分、脂肪酸、甘油）；大腸只吸收<b>水分</b>。口腔、胃講義標示不吸收養分。</li>
 <li class="${TP}">⚠️ 熱量：醣類 4、蛋白質 4、脂質 <b>9</b> 大卡／公克；<b>維生素、礦物質、水不產生能量</b>。</li>
 <li class="${TP}">⚠️ 碘液（黃褐）遇澱粉→藍黑；本氏液（藍）<b>須隔水加熱</b>，遇葡萄糖／麥芽糖→綠→黃→橙→紅。不加熱不能判定有無糖。</li>
 <li class="${TP}">⚠️ 酵素是<b>蛋白質</b>，有專一性、可重複利用，受溫度與 pH 影響；<b>在體外也能作用</b>。</li>
 <li class="${TP}">⚠️ 光合作用：氧氣在<b>光反應</b>產生；碳（暗）反應要用到光反應的 H⁺ 與能量，並消耗 CO₂ 合成葡萄糖。葡萄糖可再轉成澱粉、蛋白質、脂質儲存。</li>
 <li class="${TP}">⚠️ 捕蟲運動是為了補充<b>氮</b>元素，不是取代光合作用。</li>
 <li class="${TP}">⚠️ <b>韌皮部</b>（外側）運輸光合作用產物，<b>雙向</b>；<b>木質部</b>（內側）運輸水分、礦物質，<b>單向上</b>；<b>形成層</b>在中間，只有雙子葉有。</li>
 <li class="${TP}">⚠️ 木材＝形成層以內（不含形成層）；樹皮＝形成層以外（不含）。春材淺色、細胞大；冬材深色、細胞小。</li>
 <li class="${TP}">⚠️ <b>環狀剝皮</b>只破壞韌皮部：向下運輸養分受阻→根部缺養分死亡→無法吸水→全株死亡。（不是木質部先被破壞）</li>
 <li class="${TP}">⚠️ 開放式循環<b>無微血管</b>，血液直接流入體腔（節肢動物）；蚯蚓（環節動物）和脊椎動物是<b>閉鎖式</b>。</li>
 <li class="${TP}">⚠️ <b>充氧血</b>：肺靜脈、左心房、左心室、主動脈；<b>減氧血</b>：肺動脈、右心室、右心房、上下大靜脈。<b>肺動脈是動脈卻含減氧血</b>，肺靜脈是靜脈卻含充氧血！</li>
 <li class="${TP}">⚠️ 體循環參考起點＝左心室、終點＝右心房；肺循環起點＝右心室、終點＝左心房。肺循環在<b>肺</b>換氣，體循環在<b>組織</b>換物質。</li>
 <li class="${TP}">⚠️ 血管：動脈壁最厚、彈性佳、血壓最大、流速<b>最快</b>；靜脈腔最大、血壓最小；微血管壁僅一層細胞、流速<b>最慢</b>、進行物質交換。</li>
 <li class="${TP}">⚠️ 血球：紅血球<b>數量最多</b>（成熟無核）；白血球<b>體積最大、數量最少</b>（有核、免疫）；血小板<b>最小</b>（無核、凝血）。血漿占 55％、水占 90％以上。</li>
 <li class="${TP}">⚠️ <b>向性</b>＝生長激素分布不均、生長速率不同（較慢、偏向生長）；<b>傾性</b>＝細胞膨壓變化（較快、局部）。氣孔開閉、觸發運動屬傾性。</li>
 <li class="${TP}">⚠️ 感覺神經元：<b>受器→中樞</b>；運動神經元：<b>中樞→動器</b>。受器＝五官；動器＝肌肉與腺體。</li>
 <li class="${TP}">⚠️ 腦：大腦＝意識（左半球控制右半身）；小腦＝平衡；<b>腦幹＝生命中樞</b>（心跳、呼吸、體溫，腦死＝腦幹壞死）。反射中樞：頸部以上<b>腦幹</b>、頸部以下<b>脊髓</b>；腦神經 12 對、脊神經 31 對。</li>
 <li class="${TP}">⚠️ <b>激素異常</b>：生長激素 過多巨人症／過少侏儒症；甲狀腺素 過多突眼症、消瘦／過少呆小症；副甲狀腺素 過多血鈣高（結石、骨質流失）／過少抽筋；胰島素 過多昏迷休克／過少糖尿病。（碘缺乏→甲狀腺腫大）</li>
 <li class="${TP}">⚠️ 血糖：飽餐→<b>胰島素</b>（降）；飢餓→<b>升糖素</b>（升）；運動、緊張→<b>腎上腺素</b>（升，應付緊急）。</li>
 <li class="${TP}">⚠️ 外溫動物（無脊椎、魚、兩生、爬蟲）<b>沒有體溫調控中樞</b>；內溫動物（鳥、哺乳）由<b>腦幹</b>調節：冷→微血管收縮、顫抖；熱→微血管舒張、排汗。</li>
 <li class="${TP}">⚠️ 吸氣：橫膈<b>下降</b>、肋骨與胸骨<b>上舉</b>、胸腔擴大、壓力<b>變小</b>。肺本身沒有肌肉，無法自己脹縮。</li>
 <li class="${TP}">⚠️ 兩生類成體肺不完備，需靠<b>濕潤皮膚</b>輔助；昆蟲用氣管；魚蝦貝用鰓；蚯蚓用皮膚。</li>
 <li class="${TP}">⚠️ 含氮廢物毒性：<b>氨最大、尿酸最小、尿素次之</b>。昆蟲、鳥類排尿酸（隨糞便）；哺乳類肝臟把氨變尿素，腎臟形成尿液。<b>腎動脈尿素高、腎靜脈尿素低</b>。</li>
 <li class="${TP}">⚠️ <b>排泄</b>（肺、皮膚、腎：排代謝廢物）≠ <b>排遺</b>（肛門排出食物殘渣、多餘礦物質，不是代謝廢物）。排汗主要為調節體溫，但也排尿素。</li>
 <li class="${TP}">⚠️ 肝臟三大功能：製造膽汁、儲存肝糖、將氨轉為尿素。尿酸過多→痛風，需限制蛋白質。</li>
 <li class="${TP}">⚠️ 本能行為（反射、求偶、趨性、洄游、築巢、結網）≠ 學習行為（說話、使用工具、鳥類飛行、印痕）。</li></ul>`,

lab: `<div class="grid gap-4 md:grid-cols-2">
 <div class="${BC}"><h4 class="font-bold mb-1">🍚 食物養分熱量計算機</h4>
  <p class="text-sm opacity-70 mb-2">醣類 4、蛋白質 4、脂質 9 大卡／公克；維生素、礦物質、水不產生能量。</p>
  <div class="grid grid-cols-3 gap-2 text-sm">
   <label>醣類(g)<input id="b3c" type="number" min="0" value="30" class="${IN}"></label>
   <label>蛋白質(g)<input id="b3p" type="number" min="0" value="10" class="${IN}"></label>
   <label>脂質(g)<input id="b3f" type="number" min="0" value="5" class="${IN}"></label></div>
  <div id="b3o" class="mt-3"></div></div>
 <div class="${BC}"><h4 class="font-bold mb-1">❤️ 跟著血液走一圈</h4>
  <p class="text-sm opacity-70 mb-2">點選構造，或用按鈕依序前進（<span class="text-sky-600 dark:text-sky-300">藍＝減氧血</span>、<span class="text-rose-600 dark:text-rose-300">紅＝充氧血</span>、紫＝氣體交換處）。</p>
  <div id="b3path" class="flex flex-wrap gap-1 mb-3"></div>
  <div id="b3info" class="rounded-lg border border-slate-300 dark:border-slate-600 p-3 text-sm min-h-[5rem]"></div>
  <div class="flex gap-2 mt-2"><button id="b3prev" class="px-3 py-1 rounded border border-slate-400">◀ 上一步</button><button id="b3next" class="px-3 py-1 rounded border border-slate-400">下一步 ▶</button></div></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  /* 熱量計算機 */
  const kc=()=>{
    const n=s=>Math.max(0,+q(s).value||0);
    const a=[n('#b3c')*4,n('#b3p')*4,n('#b3f')*9], t=a[0]+a[1]+a[2];
    q('#b3o').innerHTML='<p class="font-bold text-lg text-amber-600 dark:text-amber-400">總熱量 = '+t+' 大卡</p>'
      +[['醣類','bg-amber-500'],['蛋白質','bg-rose-500'],['脂質','bg-sky-500']].map((x,i)=>
        '<div class="mt-1 text-sm">'+x[0]+'：'+a[i]+' 大卡（'+(t?Math.round(a[i]/t*100):0)+'%）<div class="h-2 rounded bg-slate-200 dark:bg-slate-700"><div class="h-2 rounded '+x[1]+'" style="width:'+(t?a[i]/t*100:0)+'%"></div></div></div>').join('');
  };
  ['#b3c','#b3p','#b3f'].forEach(s=>q(s).oninput=kc); kc();
  /* 血液循環路徑選擇器 */
  const S=[
   ['右心室','b','肺循環起點','減氧血','右心室收縮，血液經肺動脈送往肺臟。'],
   ['肺動脈','b','肺循環','減氧血','動脈卻含減氧血！帶血液離開心臟前往肺。'],
   ['肺泡間微血管','p','肺循環','氣體交換','血液釋出 CO₂、獲得 O₂：減氧血→充氧血。'],
   ['肺靜脈','r','肺循環','充氧血','靜脈卻含充氧血！將血液帶回心臟。'],
   ['左心房','r','肺循環參考終點','充氧血','接收肺靜脈送回的充氧血。'],
   ['左心室','r','體循環參考起點','充氧血','強力收縮，血液由主動脈送往全身。'],
   ['大動脈（主動脈）','r','體循環','充氧血','管壁厚、彈性佳、血壓最大、流速最快。'],
   ['小動脈','r','體循環','充氧血','血液逐漸分支流向各組織。'],
   ['組織間微血管','p','體循環','物質與氣體交換','釋出 O₂、養分給細胞，帶走 CO₂、廢物：充氧血→減氧血。管壁僅一層細胞，流速最慢。'],
   ['小靜脈','b','體循環','減氧血','匯集組織流出的減氧血。'],
   ['大靜脈（上、下）','b','體循環','減氧血','將全身減氧血送回右心房。'],
   ['右心房','b','體循環參考終點','減氧血','接收上、下大靜脈的血液，進入右心室，完成一圈。']
  ];
  let i=0;
  const draw=()=>{
    q('#b3path').innerHTML=S.map((s,k)=>'<button data-i="'+k+'" class="px-2 py-1 rounded border text-xs '+CH[s[1]]+(k===i?' ring-2 ring-slate-500 font-bold':'')+'">'+s[0]+'</button>').join('');
    const s=S[i];
    q('#b3info').innerHTML='<p class="font-bold">'+(i+1)+'/'+S.length+'　'+s[0]+'</p><p>所屬：'+s[2]+'　血液：<b>'+s[3]+'</b></p><p class="mt-1">'+s[4]+'</p>';
  };
  q('#b3path').onclick=e=>{const b=e.target.closest('[data-i]');if(b){i=+b.dataset.i;draw()}};
  q('#b3prev').onclick=()=>{i=(i+S.length-1)%S.length;draw()};
  q('#b3next').onclick=()=>{i=(i+1)%S.length;draw()};
  draw();
},

questions:[
 {id:'bio3-1',src:'模擬會考',q:'下列有關「膽汁」的敘述，何者正確？',img:'',
  opts:['由胰臟分泌，含有脂肪酶','由肝臟製造、儲存於膽囊，不含酵素，可乳化脂質','在胃中作用，可將蛋白質分解成胺基酸','由膽囊製造，可將澱粉分解成麥芽糖'],ans:1,
  exp:'膽汁由肝臟製造，儲存在膽囊，注入小腸作用；它不含消化酵素，只能將脂質乳化成小油滴，方便脂肪酶作用。含脂肪酶的是胰液。'},
 {id:'bio3-2',src:'模擬會考',q:'取某食物的研磨液分成兩份：一份滴入碘液後呈藍黑色；另一份加入本氏液並隔水加熱，仍為藍色。由結果可推知此食物？',img:'',
  opts:['含澱粉，也含葡萄糖（或麥芽糖）','含澱粉，不含葡萄糖（或麥芽糖）','不含澱粉，含葡萄糖（或麥芽糖）','不含澱粉，也不含葡萄糖（或麥芽糖）'],ans:1,
  exp:'碘液遇澱粉呈藍黑色，表示含澱粉；本氏液隔水加熱後若有葡萄糖或麥芽糖會依含量呈綠→黃→橙→紅，仍為藍色表示不含這類糖。'},
 {id:'bio3-3',src:'模擬會考',q:'某食物每份含醣類 30 公克、蛋白質 10 公克、脂質 5 公克，此食物每份約可提供多少大卡的熱量？',img:'',
  opts:['150 大卡','205 大卡','245 大卡','345 大卡'],ans:1,
  exp:'醣類與蛋白質每公克 4 大卡，脂質每公克 9 大卡：30×4＋10×4＋5×9＝120＋40＋45＝205 大卡。'},
 {id:'bio3-4',src:'模擬會考',q:'將一棵榕樹的主幹做「環狀剝皮」（剝除一圈樹皮，破壞韌皮部）。一段時間後，最可能發生下列何種情形？',img:'',
  opts:['根部因無法獲得葉製造的養分而先死亡，之後無法吸水，整株死亡','葉片因水分無法往上運送而先枯萎','木質部被破壞，所以礦物質無法上送','植物不受影響，可繼續正常生長'],ans:0,
  exp:'韌皮部負責向下運送光合作用產物。環狀剝皮後根部得不到養分而死亡，再也無法吸水，最終整株死亡；木質部仍在，短期內水分仍可往上送。'},
 {id:'bio3-5',src:'模擬會考',q:'下列有關血管與其所含血液的配對，何者正確？',img:'',
  opts:['肺動脈—充氧血','肺靜脈—充氧血','主動脈—減氧血','上大靜脈—充氧血'],ans:1,
  exp:'肺動脈（自右心室出發）含減氧血，肺靜脈（回左心房）含充氧血；主動脈含充氧血，上、下大靜脈含減氧血。肺循環中動脈與靜脈的含氧狀況與體循環相反。'},
 {id:'bio3-6',src:'模擬會考',q:'小華飽餐一頓後，血糖濃度上升。此時體內最可能發生下列何種調節？',img:'',
  opts:['胰島素分泌增加，使血糖進入細胞被利用或轉成肝糖儲存','升糖素分泌增加，使肝糖轉變成血糖','腎上腺素分泌增加，使肝糖分解','胰島停止運作，血糖自行下降'],ans:0,
  exp:'飽餐後血糖過高，胰島素分泌增加，使血糖進入細胞利用或轉成肝糖儲存，讓血糖降低。飢餓時才是升糖素增加；運動、緊張時為腎上腺素增加。'},
 {id:'bio3-7',src:'模擬會考',q:'手指碰到燙鍋時會立刻縮手。下列有關此反應的敘述，何者正確？',img:'',
  opts:['反射中樞為大腦，須先經過意識判斷','傳導途徑：受器→感覺神經元→脊髓→運動神經元→動器','運動神經元負責將訊息由受器傳至中樞','屬於意識作用，不經過脊髓'],ans:1,
  exp:'縮手是反射作用，中樞在脊髓（頸部以下），不需大腦意識參與，可爭取時間。途徑為受器→感覺神經元→中樞→運動神經元→動器；感覺神經元才是把訊息傳到中樞。'},
 {id:'bio3-8',src:'模擬會考',q:'下列何者屬於「排泄」，而不是「排遺」？',img:'',
  opts:['由肛門排出糞便','腎臟過濾血液形成尿液排出','排出未消化的食物殘渣','排出多餘的礦物質於糞便中'],ans:1,
  exp:'排泄是排除代謝廢物（肺：二氧化碳、水；皮膚：汗液；腎：尿液）；排遺是肛門排出食物殘渣、多餘礦物質等糞便，並非細胞代謝產生的廢物。'}
]};

/* ===================== 生物 主題四：物種的延續 ===================== */
window.BIO_DATA.bio4 = {
notes: `
<div class="${BC}">
  <h4>一、生殖與細胞分裂</h4>
  <p>生殖＝生物<b>新增個體</b>的現象。依是否經<span class="cloze">生殖細胞（配子）結合</span>分為：<span class="cloze">無性生殖</span>（無結合過程）與<span class="cloze">有性生殖</span>（有結合過程）。</p>
  <h4>染色體</h4>
  <div class="tblwrap"><table>
   <tr><th>位置</th><td>細胞核中</td><th>組成</th><td>①長鏈狀的 <span class="cloze">DNA</span>　②<span class="cloze">蛋白質</span></td></tr>
   <tr><th>同源染色體</th><td colspan="3">外觀型態、大小接近，<b>兩兩成對</b>的染色體；<b>一條來自父方，另一條來自母方</b></td></tr>
   <tr><th rowspan="2">染色體套數</th><td colspan="3">單套（<span class="cloze">N</span>）：各種類各<b>一條</b>，一般存在於<span class="cloze">生殖細胞</span></td></tr>
   <tr><td colspan="3">雙套（<span class="cloze">2N</span>）：各種類各<b>一對</b>，一般<span class="cloze">體細胞</span>具有雙套染色體</td></tr>
  </table></div>
  <h4>細胞分裂與減數分裂</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>細胞分裂</th><th>減數分裂</th></tr>
   <tr><td>複製次數</td><td>1 次</td><td>1 次</td></tr>
   <tr><td>分裂次數</td><td>1 次</td><td><span class="cloze">2 次</span></td></tr>
   <tr><td>子細胞數</td><td>2 個</td><td><span class="cloze">4 個</span></td></tr>
   <tr><td>子細胞染色體數</td><td>與母細胞<b>相同</b></td><td>為母細胞的<span class="cloze">一半</span></td></tr>
   <tr><td>同源染色體分離</td><td>無</td><td>有</td></tr>
   <tr><td>發生時機</td><td>①個體生長 ②組織修補 ③生殖（含有性與無性）</td><td>有性生殖（<b>產生配子</b>）</td></tr>
  </table></div>
  <p>※<b>細胞週期</b>：生長期與分裂期交替進行；生長期（細胞生長、染色體複製）占了<span class="cloze">大部分時間</span>。</p>
</div>

<div class="${BC}">
  <h4>無性生殖（僅仰賴細胞分裂產生新個體）</h4>
  <div class="tblwrap"><table>
   <tr><th>種類</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">分裂生殖</span></td><td>單細胞生物細胞分裂便產生新個體</td><td>變形蟲、草履蟲、細菌</td></tr>
   <tr><td><span class="cloze">出芽生殖</span></td><td>體側長出芽體，成熟後脫離成新個體</td><td>酵母菌、水螅</td></tr>
   <tr><td><span class="cloze">孢子繁殖</span></td><td>孢子散播到適當環境萌發成新個體</td><td>黴菌、蘚苔、蕨類、部分藻類</td></tr>
   <tr><td><span class="cloze">斷裂生殖</span></td><td>個體斷裂成許多片段，各自長成新個體</td><td>渦蟲、海葵、水綿、顫藻、瓢體蟲（講義原文）</td></tr>
   <tr><td><span class="cloze">營養器官繁殖</span></td><td>維管束植物以根、莖、葉長成新個體</td><td>甘藷、蘿蔔的塊根；馬鈴薯的塊莖；洋蔥的鱗莖；草莓的匍匐莖；玫瑰、甘蔗的扦插法；落地生根的葉</td></tr>
   <tr><td><span class="cloze">組織培養法</span></td><td>將植物組織塊或生長點置於培養基（含養分與激素），發育成新植株</td><td>蘭花、水仙</td></tr>
  </table></div>
  <p>無性生殖<b>有利</b>品種保存及環境適宜時快速繁殖、擴大族群；但環境改變且不利生存時，缺乏能適應的新個體，<b>易被淘汰</b>。</p>
  <h4>有性生殖（須經受精作用）</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>體外受精</th><th>體內受精</th></tr>
   <tr><td>受精場所</td><td>體外（多於水中）</td><td>雌性體構造內</td></tr>
   <tr><td>受精成功率</td><td>低</td><td>高</td></tr>
   <tr><td>雌體單次產卵數</td><td>多</td><td>少</td></tr>
   <tr><td>生物種類</td><td>珊瑚、大部分魚類、兩生類</td><td>種子植物、昆蟲、部分魚類、爬蟲類、鳥類、哺乳類</td></tr>
   <tr><td>備註</td><td colspan="2">國中課程的魚類中，<b>大肚魚、孔雀魚、鯊魚</b>等為體內受精</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th></th><th>卵生</th><th>卵胎生</th><th>胎生</th></tr>
   <tr><td>受精方式</td><td>體內或體外</td><td>體內</td><td>體內</td></tr>
   <tr><td>卵的大小</td><td>大</td><td colspan="2">（卵胎生：教材已刪不討論）；胎生：小</td></tr>
   <tr><td>養分來源</td><td colspan="2">卵本身</td><td>母體（經<b>胎盤、臍帶</b>交換）</td></tr>
   <tr><td>發育場所</td><td>母體外</td><td>母體內</td><td>母體內（子宮）</td></tr>
   <tr><td>舉例</td><td>體外受精的珊瑚、大部分魚、兩生類；體內受精的無脊椎動物、大部分爬蟲類、鳥類、<span class="cloze">針鼴、鴨嘴獸</span></td><td>—</td><td>大部分<b>哺乳類</b>（唯二例外：針鼴、鴨嘴獸）</td></tr>
  </table></div>
  <h4>人類的有性生殖</h4>
  <div class="tblwrap"><table>
   <tr><th>受精位置</th><th>受精卵著床與發育</th><th>胎兒獲得營養</th><th>羊水功能</th></tr>
   <tr><td><span class="cloze">輸卵管的上端</span></td><td><span class="cloze">子宮</span></td><td>藉<span class="cloze">胎盤與臍帶</span>與母體交換</td><td><span class="cloze">防震</span></td></tr>
  </table></div>
  <p>輸卵管：接受卵巢排出的卵並輸送胚胎至子宮；卵巢：排卵，也是女性內分泌腺（性腺）；胎盤：與母體交換物質，提供養分與氧氣、排除廢物與二氧化碳；臍帶：內含血管，運輸物質；子宮頸、陰道（產道）。</p>
  <h4>開花植物的有性生殖：花的構造</h4>
  <div class="tblwrap"><table>
   <tr><th>構造</th><th>說明</th></tr>
   <tr><td>花托</td><td>花的基部，花與花柄相接</td></tr>
   <tr><td>萼片</td><td>花的最外側，通常綠色</td></tr>
   <tr><td>花瓣</td><td>萼片內面，常有鮮豔顏色或香味</td></tr>
   <tr><td><span class="cloze">雄蕊</span></td><td>花瓣內側；<b>花絲＋花藥</b>；花藥內有<span class="cloze">花粉粒</span>，成熟花粉粒內含<span class="cloze">精細胞</span></td></tr>
   <tr><td><span class="cloze">雌蕊</span></td><td>花中央，瓶狀；底部膨大為<span class="cloze">子房</span>，子房內有<span class="cloze">胚珠</span>，胚珠內有<span class="cloze">卵</span></td></tr>
  </table></div>
  <svg viewBox="0 0 360 190" class="w-full max-w-sm" role="img" aria-label="花的構造">
   <g font-size="11" fill="currentColor"><path d="M180 188V120" stroke="#16a34a" stroke-width="5"/>
    <ellipse cx="180" cy="116" rx="22" ry="8" fill="#16a34a" fill-opacity=".4" stroke="#16a34a"/>
    <path d="M150 112Q130 70 140 40Q160 80 170 108Z" fill="#ec4899" fill-opacity=".35" stroke="#ec4899"/><path d="M210 112Q230 70 220 40Q200 80 190 108Z" fill="#ec4899" fill-opacity=".35" stroke="#ec4899"/>
    <path d="M168 110L150 60" stroke="currentColor" stroke-width="2"/><ellipse cx="148" cy="55" rx="6" ry="9" fill="#f59e0b"/>
    <path d="M192 110L210 60" stroke="currentColor" stroke-width="2"/><ellipse cx="212" cy="55" rx="6" ry="9" fill="#f59e0b"/>
    <path d="M180 112V70" stroke="currentColor" stroke-width="3"/><ellipse cx="180" cy="66" rx="7" ry="4" fill="#ef4444"/>
    <ellipse cx="180" cy="108" rx="12" ry="9" fill="#10b981" fill-opacity=".45" stroke="#10b981"/><circle cx="180" cy="108" r="3" fill="#7c3aed"/>
    <text x="236" y="52">花藥（花粉粒→精細胞）</text><text x="236" y="96">花絲</text><text x="196" y="30">花瓣</text>
    <text x="30" y="60">柱頭</text><text x="30" y="85">花柱</text><text x="30" y="110">子房（胚珠→卵）</text><text x="30" y="135">萼片</text><text x="196" y="170">花托</text></g></svg>
  <p><b>受精與發育</b>：花粉粒經風、昆蟲、鳥及人工傳到雌蕊<span class="cloze">柱頭</span>→萌發<span class="cloze">花粉管</span>，將精細胞送入胚珠與卵受精→<span class="cloze">胚珠發育成種子，子房發育成果實</span>。果實僅<b>一顆種子</b>（桃、荔枝、龍眼、芒果）＝子房內僅<b>一個胚珠</b>；有<b>許多種子</b>（百香果、木瓜、番石榴、香瓜、火龍果）＝子房內有<b>多個胚珠</b>。</p>
</div>

<div class="${BC}">
  <h4>二、遺傳：性狀與遺傳機制</h4>
  <p><span class="cloze">性狀</span>＝生物外表形態與生理結構上的特徵；性狀經生殖傳給子代＝<span class="cloze">遺傳</span>。</p>
  <div class="tblwrap"><table>
   <tr><th>構造</th><th>說明</th></tr>
   <tr><td>染色體</td><td>位於細胞核，由 DNA 與蛋白質構成；每種生物數目固定（人類 <span class="cloze">46</span> 條，果蠅 <span class="cloze">8</span> 條）；<b>同源染色體</b>：兩兩成對、大小形狀相似</td></tr>
   <tr><td>DNA</td><td>全名<b>去氧核糖核酸</b>，雙股螺旋狀；不同配對的含氮鹽基，其排列方式構成控制遺傳的指令；能控制性狀遺傳的 DNA 片段（講義稱為等位基因、遺傳因子）</td></tr>
   <tr><td>基因</td><td>控制或影響生物性狀的<b>基本單位</b>，通常含成對的等位基因（遺傳因子），分別位於<b>同源染色體的相對應位置</b></td></tr>
  </table></div>
  <p>※結構由大到小：${FLOW([['細胞核','y'],['染色體','y'],['DNA','y'],['基因','y']]).replace(/→/g,'＞')}</p>
  <h4>遺傳法則</h4>
  <div class="tblwrap"><table>
   <tr><th>法則</th><th>內容</th></tr>
   <tr><td><span class="cloze">顯性法則</span></td><td>決定性狀的遺傳因子通常成對，分為顯性與隱性；兩者同時存在時，只有<b>顯性</b>因子控制的性狀會表現</td></tr>
   <tr><td><span class="cloze">獨立分離法則</span></td><td>成對的遺傳因子彼此獨立不混合（位於成對同源染色體上），形成配子時<b>彼此分離</b>（減數分裂的同源染色體分離階段）</td></tr>
   <tr><td><span class="cloze">自由組合法則</span></td><td>對於不同的性狀，可以自由組合</td></tr>
  </table></div>
  <p>※<b>基因型</b>：成對等位基因的組合（如 TT、Tt、tt）；<b>表現型</b>：受成對基因影響表現出的性狀（顯性或隱性）。</p>
  <h4>棋盤格法分析單對基因遺傳</h4>
  <div class="tblwrap"><table>
   <tr><th>親代</th><th>子代基因型機率</th><th>子代表現型機率</th></tr>
   <tr><td>AA × AA</td><td>AA 1</td><td>顯性 1</td></tr>
   <tr><td>AA × Aa</td><td>AA 1/2、Aa 1/2</td><td>顯性 1</td></tr>
   <tr><td>AA × aa</td><td>Aa 1（AA、aa 為 0）</td><td>顯性 1</td></tr>
   <tr><td>Aa × Aa</td><td>AA 1/4、Aa 1/2、aa 1/4</td><td>顯性 3/4、隱性 1/4</td></tr>
   <tr><td>Aa × aa</td><td>Aa 1/2、aa 1/2</td><td>顯性 1/2、隱性 1/2</td></tr>
   <tr><td>aa × aa</td><td>aa 1</td><td>隱性 1</td></tr>
  </table></div>
  <p><b>必然結果</b>：①親代之一為 <span class="cloze">AA</span>，必無法產出<b>隱性</b>子代；②雙親皆顯性卻生出隱性子代，親代必為 <span class="cloze">Aa × Aa</span>；③<span class="cloze">aa × aa</span> 必產出隱性子代。</p>
</div>

<div class="${BC}">
  <h4>人類的遺傳</h4>
  <div class="tblwrap"><table>
   <tr><th>單基因遺傳</th><th>多基因遺傳</th></tr>
   <tr><td>性狀僅由<b>一對</b>遺傳因子決定（可用棋盤格分析）</td><td>由<b>兩對或兩對以上</b>遺傳因子決定；表現強度往往由<b>顯性遺傳因子數量</b>決定</td></tr>
   <tr><td>美人尖、眼皮、耳垂、酒渦、捲舌、拇指</td><td>身高、體重、膚色、智商…</td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>性狀</th><th>顯性</th><th>隱性</th></tr>
   <tr><td>美人尖</td><td>有</td><td>無</td></tr><tr><td>眼皮</td><td>雙</td><td>單</td></tr>
   <tr><td>耳垂</td><td>分離</td><td>緊貼</td></tr><tr><td>酒渦</td><td>有</td><td>無</td></tr>
   <tr><td>捲舌</td><td>能</td><td>不能</td></tr><tr><td>拇指</td><td>挺直</td><td>彎曲</td></tr>
  </table></div>
  <h4>ABO 血型（I<sup>A</sup>、I<sup>B</sup> 對 i 為顯性）</h4>
  <div class="tblwrap"><table>
   <tr><th>基因型</th><td>I<sup>A</sup>I<sup>A</sup>、I<sup>A</sup>i</td><td>I<sup>B</sup>I<sup>B</sup>、I<sup>B</sup>i</td><td>I<sup>A</sup>I<sup>B</sup></td><td>ii</td></tr>
   <tr><th>表現型</th><td><span class="cloze">A 型</span></td><td><span class="cloze">B 型</span></td><td><span class="cloze">AB 型</span></td><td><span class="cloze">O 型</span></td></tr>
  </table></div>
  <h4>性別的遺傳</h4>
  <p>性別由<b>性染色體（第 23 對）</b>控制：男性 <span class="cloze">XY</span>、女性 <span class="cloze">XX</span>；人類性別由攜帶 X 或 Y 的<span class="cloze">精子</span>決定；生男生女機率皆 <span class="cloze">1/2</span>。</p>
  <h4>突變、遺傳諮詢與遺傳疾病</h4>
  <p><span class="cloze">突變</span>＝染色體或構成基因的 DNA 發生改變。</p>
  <div class="tblwrap"><table>
   <tr><th rowspan="2">發生位置</th><td>體細胞</td><td>只影響個體本身性狀，<b>不會遺傳</b>給下一代</td></tr>
   <tr><td>生殖細胞</td><td>有機會隨生殖<b>遺傳</b>給下一代</td></tr>
   <tr><th>影響</th><td colspan="2">①生殖細胞突變導致子代出現疾病＝<span class="cloze">遺傳疾病</span>（白化症、紅綠色盲、血友病、唐氏症）<br>②大部分突變<b>有害</b>；有時帶新基因的個體在環境變化時能適應，可能形成<b>新品種</b><br>③使後代變異性增大，有利演化、使物種多樣化</td></tr>
   <tr><th>發生途徑</th><td colspan="2"><b>自然突變</b>：機率極低；<b>人為誘變</b>：物理（X 光、紫外線、輻射線）、化學（亞硝酸鹽、戴奧辛、防腐劑），可提高突變機率</td></tr>
  </table></div>
  <ul><li><b>遺傳諮詢</b>：透過病史與產前檢查判斷新生兒是否有先天遺傳疾病；<b>高齡產婦及近親通婚</b>較易造成遺傳疾病</li>
  <li>遺傳疾病<b>不是</b>病原體引起，<b>無法以藥物根治</b></li>
  <li><b>X 染色體遺傳疾病（性聯遺傳）</b>：女性兩個 X 上皆有該等位基因；男性 X 上有，Y 上<b>沒有影響力</b>；例：<span class="cloze">紅綠色盲、蠶豆症、血友病</span></li></ul>
  <h4>生物技術</h4>
  <div class="tblwrap"><table>
   <tr><th>技術</th><th>說明</th></tr>
   <tr><td>DNA 比對</td><td>比對 DNA 序列判定親疏關係，常用於刑事案件</td></tr>
   <tr><td>試管嬰兒</td><td>精卵在試管受精後移植子宮著床；屬<b>體外受精、胎生的有性生殖</b></td></tr>
   <tr><td>基因轉殖</td><td>取某生物的基因片段殖入另一生物細胞，使其展現原基因功能；例：殖入人類胰島素基因的細菌可製造胰島素</td></tr>
   <tr><td>基因改造食品</td><td>以被改造生物製成的食品；例：抗蟲害基因改造黃豆製品</td></tr>
   <tr><td>臍帶血與幹細胞</td><td>幹細胞有發展出特化細胞、組織與器官的潛能；臍帶血有較多幹細胞</td></tr>
   <tr><td>複製生物</td><td>用<b>體細胞</b>製造新個體，染色體與細胞核提供者相同；屬<span class="cloze">無性生殖</span>；例：複製羊桃莉</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>三、演化</h4>
  <p>生物體型與構造隨時間<b>逐代改變</b>的現象＝<span class="cloze">演化</span>。</p>
  <h4>達爾文天擇說</h4>
  ${FLOW([['個體差異','y'],['過度繁殖','y'],['生存競爭','y'],['適者生存','y']])}
  <div class="tblwrap"><table>
   <tr><th>順序</th><th>說明</th></tr>
   <tr><td>(1) <span class="cloze">個體差異</span></td><td>相同物種的不同個體性狀不完全相同，適應環境能力也不同</td></tr>
   <tr><td>(2) <span class="cloze">過度繁殖</span></td><td>繁殖數目比真正存活的後代多，可能出現個體過多、資源不足</td></tr>
   <tr><td>(3) <span class="cloze">生存競爭</span></td><td>個體過多時，需競爭食物、生活空間與繁殖機會</td></tr>
   <tr><td>(4) <span class="cloze">適者生存</span></td><td>較能適應環境者競爭中占優勢而存活、繁衍，主導物種性狀變化方向，甚至形成新物種</td></tr>
  </table></div>
  <p>演化原動力：個體差異由<b>遺傳變異</b>造成（來源：<b>基因重組</b>〔有性生殖〕、<b>突變</b>），再經<b>環境選擇</b>。</p>
  <div class="tblwrap"><table>
   <tr><th>形式</th><th>過程</th><th>演化生物</th></tr>
   <tr><td><span class="cloze">天擇</span></td><td>先有遺傳變異，再經<b>環境</b>選擇</td><td>自然界生存生物</td></tr>
   <tr><td><span class="cloze">人擇</span></td><td>先有遺傳變異，再經<b>人類</b>選擇</td><td>符合人類需求的生物</td></tr>
  </table></div>
  <p>→ 無論天擇或人擇，均先經過<span class="cloze">變異</span>再接受<span class="cloze">選擇</span>。</p>
  <h4>演化證據</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">證據</th><th>說明</th></tr>
   <tr><td rowspan="6"><span class="cloze">化石</span>（最直接）</td><td>定義</td><td>保存在地層中，古代生物的<b>遺骸或遺跡</b></td></tr>
   <tr><td>類型</td><td>沉積岩中的化石、琥珀化石、冰凍化石<br>※部分古生物化石可作<b>化石燃料</b>：石油、天然氣、煤炭（主要是古代<b>蕨類</b>植物化石）</td></tr>
   <tr><td>認識古生物</td><td>了解已滅絕的生物。<span class="cloze">標準化石</span>：特徵明顯、數量龐大、廣泛分布於某一年代地層，成為該岩層的代表；例：古生代<b>三葉蟲</b>、中生代<b>恐龍與菊石</b>、新生代<b>哺乳類</b></td></tr>
   <tr><td>判斷岩層年代</td><td>由化石分布情形判斷岩層的<b>相對年代</b></td></tr>
   <tr><td>生物演化過程</td><td>透過「<b>化石系列</b>」推斷演化過程；例：北美洲馬化石推測馬的棲地由叢林遷移至草原</td></tr>
   <tr><td>生物生存環境</td><td>由化石推測當時環境與氣候；例：珊瑚化石→溫暖清澈的淺海</td></tr>
   <tr><td colspan="2"><span class="cloze">活化石</span></td><td>身體構造與遠古祖先差別不大的現存物種：銀杏、鸚鵡螺、鱟、腔棘魚、龍宮貝。可能原因：①環境適應力很強 ②棲息環境變化小</td></tr>
   <tr><td colspan="2">生物體內部構造</td><td>生物間比較<b>同源器官</b>，也可做為演化關係證據</td></tr>
   <tr><td colspan="2">遺傳基因</td><td>比較基因組成，親緣越近基因相似度越高；將 DNA 基因定序比對可推論演化關係</td></tr>
  </table></div>
  <h4>地質年代與生物的演化</h4>
  <div class="tblwrap"><table>
   <tr><th>地質年代</th><th>指標性生物與說明</th></tr>
   <tr><td>始生代、原生代<br>35～5.4 億年前</td><td>最早的生命可能是類似細菌的<b>單細胞原核生物</b>；以細菌和藍綠菌為主</td></tr>
   <tr><td rowspan="3">古生代<br>5.4～2.5 億年前</td><td>初期：海—藻類與無脊椎動物繁盛，以<span class="cloze">三葉蟲</span>最具代表；陸—除細菌外尚無其他生物</td></tr>
   <tr><td>中期：海—開始出現<span class="cloze">魚類</span>；陸—約 4 億年前<b>蘚苔類登陸</b>，接著<b>昆蟲和兩生類</b>登陸（推測兩生類四肢由魚類胸鰭、腹鰭演化而來）</td></tr>
   <tr><td>後期：淺根高大的植物如<b>蕨類</b>；兩生類演化成早期爬蟲類</td></tr>
   <tr><td>中生代<br>2.5～0.65 億年前</td><td>海：<b>菊石</b>；陸：高大蕨類與<b>裸子植物</b>；大型爬蟲如<span class="cloze">恐龍</span>，早期哺乳類與鳥類出現但數量不多；約 <b>0.65 億年前恐龍滅絕</b></td></tr>
   <tr><td>新生代<br>0.65 億年前至今</td><td><b>被子植物</b>繁盛；鳥類、哺乳類大量繁殖；現代人祖先約 <span class="cloze">20 萬年前</span>出現，大腦發達、雙手靈巧</td></tr>
  </table></div>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>體細胞突變不會遺傳</b>，只影響個體本身；<b>生殖細胞突變</b>才有機會遺傳給子代。大部分突變有害，X 光、紫外線、輻射、亞硝酸鹽、戴奧辛、防腐劑可提高突變機率。</li>
 <li class="${TP}">⚠️ <b>性聯遺傳</b>（紅綠色盲、蠶豆症、血友病）：基因在 X 染色體上，Y 上沒有；男性只有一個 X，故更容易發病。男孩的 X 來自<b>母親</b>，所以色盲男孩的色盲基因必來自母親。</li>
 <li class="${TP}">⚠️ 遺傳疾病<b>不是</b>病原體引起，<b>無法用藥物根治</b>；高齡產婦、近親通婚較易發生。</li>
 <li class="${TP}">⚠️ <b>卵生的哺乳類只有針鼴、鴨嘴獸</b>（一穴目）；大部分哺乳類為胎生。大肚魚、孔雀魚、鯊魚是<b>體內受精</b>；大部分魚類與兩生類為體外受精（成功率低、卵多）。</li>
 <li class="${TP}">⚠️ 人類<b>受精位置在輸卵管上端</b>，不是子宮；子宮是著床與發育處；羊水功能是<b>防震</b>；胎兒靠胎盤與臍帶和母體交換物質。</li>
 <li class="${TP}">⚠️ 雄蕊＝花絲＋花藥（花粉粒→<b>精細胞</b>）；雌蕊的子房→<b>果實</b>、胚珠→<b>種子</b>；果實內種子數＝子房內胚珠數。花粉管負責把精細胞送進胚珠。</li>
 <li class="${TP}">⚠️ 減數分裂：複製 1 次、分裂 <b>2 次</b>，得 <b>4 個</b>子細胞，染色體數<b>減半</b>（2N→N），有同源染色體分離；細胞分裂得 2 個、染色體數不變。生殖細胞為單套（N）、體細胞為雙套（2N）。</li>
 <li class="${TP}">⚠️ 單細胞生物行<b>分裂生殖</b>；酵母菌、水螅行出芽；黴菌、蘚苔、蕨類行<b>孢子繁殖</b>；<b>複製生物、組織培養</b>屬無性生殖；<b>試管嬰兒</b>屬有性生殖（體外受精、胎生）。</li>
 <li class="${TP}">⚠️ 無性生殖子代性狀與親代相同、擴張族群快，但環境劇變時易整批被淘汰；有性生殖因基因重組增加變異。</li>
 <li class="${TP}">⚠️ 結構大小：細胞核＞染色體＞DNA＞基因。等位基因位於<b>同源染色體的相對應位置</b>。</li>
 <li class="${TP}">⚠️ AA × aa 的子代<b>全為 Aa</b>（全顯性）；雙親皆顯性卻生出隱性子代→親代必為 <b>Aa × Aa</b>；aa × aa 必生隱性。Aa × Aa 顯：隱＝3：1，且每胎機率獨立（生過一個隱性，下一胎仍是 1/4）。</li>
 <li class="${TP}">⚠️ 血型：I<sup>A</sup>、I<sup>B</sup> 對 i 為顯性；AB 型＝I<sup>A</sup>I<sup>B</sup>；O 型＝ii。A 型（I<sup>A</sup>i）× B 型（I<sup>B</sup>i）可能生出 O 型。</li>
 <li class="${TP}">⚠️ 性別由<b>精子</b>（X 或 Y）決定，不是卵；每胎生男生女機率皆 1/2。</li>
 <li class="${TP}">⚠️ 單基因遺傳（捲舌、酒渦等）可用棋盤格；身高、體重、膚色、智商是<b>多基因</b>遺傳。</li>
 <li class="${TP}">⚠️ 天擇＝<b>先有變異</b>再由環境選擇，不是「為了適應而產生變異」；人擇則是由人類選擇。變異來源：基因重組、突變。例：蟑螂族群本來就有抗藥性個體，噴藥後存活者繁殖。</li>
 <li class="${TP}">⚠️ 化石是最直接的演化證據；標準化石要<b>特徵明顯、數量龐大、廣泛分布、年代短</b>；煤炭主要來自古代<b>蕨類</b>；活化石（銀杏、鸚鵡螺、鱟、腔棘魚）是因適應力強或環境變化小。</li>
 <li class="${TP}">⚠️ 年代順序：古生代（三葉蟲→魚類→蘚苔、昆蟲、兩生類登陸→蕨類、早期爬蟲）→中生代（恐龍、菊石、裸子植物；約 0.65 億年前恐龍滅絕）→新生代（被子植物、哺乳類；現代人約 20 萬年前）。</li></ul>`,

lab: `<div class="${BC}"><h4 class="font-bold mb-1">🧬 孟德爾單基因遺傳棋盤格互動計算機</h4>
 <p class="text-sm opacity-70 mb-2">A 為顯性、a 為隱性。選擇親代基因型與性狀，即時算出子代基因型與表現型機率。</p>
 <div class="grid grid-cols-2 md:grid-cols-4 gap-2 text-sm">
  <label>父方基因型<select id="b4a" class="${IN}"><option>AA</option><option selected>Aa</option><option>aa</option></select></label>
  <label>母方基因型<select id="b4b" class="${IN}"><option>AA</option><option selected>Aa</option><option>aa</option></select></label>
  <label class="col-span-2">性狀（顯性／隱性）<select id="b4t" class="${IN}"><option>能捲舌／不能捲舌</option><option>有酒渦／無酒渦</option><option>有美人尖／無美人尖</option><option>雙眼皮／單眼皮</option><option>耳垂分離／耳垂緊貼</option><option>拇指挺直／拇指彎曲</option></select></label></div>
 <div id="b4g" class="mt-3 tblwrap"></div><div id="b4r" class="mt-3 text-sm"></div>
 <button id="b4s" class="mt-3 px-3 py-1 rounded border border-emerald-500 text-emerald-700 dark:text-emerald-300">🎲 模擬生 8 個孩子</button><div id="b4m" class="mt-2 text-sm"></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const F={0:'0',1:'1/4',2:'1/2',3:'3/4',4:'1'};
  const sorted=(x,y)=>x===y?x+y:'Aa';
  const calc=()=>{
    const a=q('#b4a').value,b=q('#b4b').value,t=q('#b4t').value.split('／');
    const ga=a.split(''),gb=b.split(''),cnt={AA:0,Aa:0,aa:0};
    let grid='<table><tr><th></th>'+ga.map(g=>'<th>'+g+'</th>').join('')+'</tr>';
    gb.forEach(r=>{grid+='<tr><th>'+r+'</th>'+ga.map(c=>{const g=sorted(c,r);cnt[g]++;
      return '<td class="'+(g==='aa'?'bg-amber-100 dark:bg-amber-900/40':'bg-emerald-100 dark:bg-emerald-900/40')+'">'+g+'</td>'}).join('')+'</tr>'});
    q('#b4g').innerHTML=grid+'</table>';
    const dom=cnt.AA+cnt.Aa;
    let hint='';
    if(a==='AA'||b==='AA')hint='親代之一為 AA，必無法產出隱性子代。';
    else if(a==='aa'&&b==='aa')hint='aa × aa，必產出隱性子代。';
    else if(a==='Aa'&&b==='Aa')hint='Aa × Aa：顯性：隱性＝3：1，雙親皆顯性卻可生出隱性子代。';
    q('#b4r').innerHTML='<p><b>基因型</b>：AA '+F[cnt.AA]+'、Aa '+F[cnt.Aa]+'、aa '+F[cnt.aa]+'</p>'
      +'<p><b>表現型</b>：'+t[0]+' '+F[dom]+'（'+dom*25+'%）、'+t[1]+' '+F[4-dom]+'（'+(4-dom)*25+'%）</p>'
      +(hint?'<p class="text-emerald-700 dark:text-emerald-300">💡 '+hint+'</p>':'');
    q('#b4m').innerHTML='';
  };
  const sim=()=>{
    const a=q('#b4a').value.split(''),b=q('#b4b').value.split(''),t=q('#b4t').value.split('／');
    const pick=x=>x[Math.random()<.5?0:1];
    const kids=[];let d=0;
    for(let i=0;i<8;i++){const g=sorted(pick(a),pick(b));kids.push(g);if(g!=='aa')d++}
    q('#b4m').innerHTML='子代基因型：'+kids.join('、')+'<br>'+t[0]+' '+d+' 個、'+t[1]+' '+(8-d)+' 個（實際結果會隨機波動，樣本越多越接近理論比例）';
  };
  ['#b4a','#b4b','#b4t'].forEach(s=>q(s).onchange=calc);
  q('#b4s').onclick=sim; calc();
},

questions:[
 {id:'bio4-1',src:'模擬會考',q:'某動物體細胞內有 8 條染色體，其精巢內的一個細胞經減數分裂後，會產生幾個子細胞？每個子細胞各有幾條染色體？',img:'',
  opts:['2 個，每個 8 條','2 個，每個 4 條','4 個，每個 4 條','4 個，每個 8 條'],ans:2,
  exp:'減數分裂複製 1 次、分裂 2 次，產生 4 個子細胞，染色體數為母細胞的一半，即 8÷2＝4 條。細胞分裂才是 2 個、染色體數不變。'},
 {id:'bio4-2',src:'模擬會考',q:'下列有關生殖方式的敘述，何者正確？',img:'',
  opts:['酵母菌行出芽生殖，屬於有性生殖','複製羊桃莉是以體細胞製造新個體，屬於無性生殖','試管嬰兒屬於無性生殖','蕨類以孢子繁殖，須經精卵結合'],ans:1,
  exp:'複製生物用體細胞的細胞核製造新個體，不經配子結合，屬無性生殖；出芽生殖與孢子繁殖亦屬無性生殖；試管嬰兒是體外受精、胎生，屬有性生殖。'},
 {id:'bio4-3',src:'模擬會考',q:'木瓜的果實內含有許多種子，這表示該朵花的哪一構造內有多個胚珠？',img:'',
  opts:['花藥','花瓣','子房','柱頭'],ans:2,
  exp:'雌蕊下方膨大的部分是子房，子房內有胚珠；受精後胚珠發育成種子、子房發育成果實。果實內種子多，代表子房內原有多個胚珠。'},
 {id:'bio4-4',src:'模擬會考',q:'捲舌為顯性、不能捲舌為隱性。一對夫妻都能捲舌，卻生下一個不能捲舌的孩子，下列敘述何者正確？',img:'',
  opts:['夫妻基因型皆為 Aa，再生一胎不能捲舌的機率為 1/4','夫妻基因型皆為 AA，再生一胎一定能捲舌','夫妻基因型為 Aa 與 AA，再生一胎不能捲舌的機率為 1/2','夫妻基因型為 Aa 與 aa，再生一胎一定不能捲舌'],ans:0,
  exp:'隱性孩子 aa 的一個 a 來自父、一個 a 來自母，雙親又都表現顯性，故雙方皆為 Aa。Aa×Aa 子代 aa 機率為 1/4，且每胎機率互相獨立。'},
 {id:'bio4-5',src:'模擬會考',q:'紅綠色盲為 X 染色體上的隱性遺傳。一位色盲的男孩，其父母視覺皆正常，則此男孩的色盲基因最可能來自何處？',img:'',
  opts:['父親的 Y 染色體','父親的 X 染色體','母親的 X 染色體','父母的體細胞突變'],ans:2,
  exp:'男孩的性染色體為 XY，其 X 一定來自母親、Y 來自父親。Y 上沒有此基因，因此色盲基因來自母親的 X（母親視覺正常，是帶因者）。'},
 {id:'bio4-6',src:'模擬會考',q:'某地蟑螂長期使用同一種殺蟲劑後，抗藥性蟑螂越來越多。依據達爾文的天擇說，下列解釋何者最合理？',img:'',
  opts:['蟑螂為了對抗殺蟲劑，主動產生抗藥性','殺蟲劑使所有蟑螂的基因都突變成抗藥性','蟑螂族群本來就有抗藥性不同的個體，噴藥後抗藥性強者存活並繁殖較多後代','抗藥性是蟑螂後天努力學習而得，並遺傳給後代'],ans:2,
  exp:'天擇說：個體間原本就有變異（個體差異），環境（殺蟲劑）選擇存活較多的抗藥性個體，並將性狀遺傳給子代。變異並非為了適應而產生，後天學習的性狀也不會遺傳。'}
]};


/* ===================== 生物 主題五：地表上的生物 ===================== */
window.BIO_DATA.bio5 = {
notes: `
<div class="${BC}">
  <h4>一、生物的分類與命名</h4>
  <p>分類階層：${FLOW([['界','y'],['門','y'],['綱','y'],['目','y'],['科','y'],['屬','y'],['種','y']])}（左為<b>高階</b>、右為<b>低階</b>）</p>
  <ul><li>階層越高，包含物種越<b>多</b>；階層越低，物種越<b>少</b></li>
  <li>越低階層分成同類的生物，<span class="cloze">親緣關係越近</span></li>
  <li>低階層同類者，其較高階層分類<b>必相同</b>；反向則未必</li>
  <li>同「<span class="cloze">種</span>」的生物能行有性生殖，產出<b>具生殖能力</b>的後代：各品種家犬同種，後代可生育；<span class="cloze">獅、虎同屬不同種</span>，公獅與母虎生出的獅虎（彪）<b>不具生殖能力</b></li></ul>
  <h4>生物的命名</h4>
  <div class="tblwrap"><table>
   <tr><th>俗名</th><td>因各地語言、文化不同而有的稱謂</td></tr>
   <tr><th>學名</th><td>以<span class="cloze">林奈</span>提出的<span class="cloze">二名法</span>為基礎，是國際通用稱謂<br>由<b>兩個拉丁文</b>構成（<b>斜體</b>或<b>加底線</b>書寫）：<br>Ⅰ.第一個字為<span class="cloze">屬名</span>（名詞），<b>首字母大寫</b>、其餘小寫<br>Ⅱ.第二個字為<span class="cloze">種（小）名</span>（形容詞），形容特徵、產地或其他意義，<b>全部小寫</b></td></tr>
  </table></div>
  <div class="tblwrap"><table>
   <tr><th>屬名</th><th>種(小)名</th><th>親緣關係</th></tr>
   <tr><td>相同</td><td>相同</td><td>同屬同種</td></tr>
   <tr><td>相同</td><td>不同</td><td>同屬不同種</td></tr>
   <tr><td>不同</td><td>相同</td><td>不同屬不同種</td></tr>
   <tr><td>不同</td><td>不同</td><td>不同屬不同種</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>近代生物分類：五界分類（依細胞構造與營養方式等）</h4>
  <svg viewBox="0 0 420 150" class="w-full max-w-md" role="img" aria-label="五界分類">
   <g font-size="12" fill="currentColor" text-anchor="middle">
    <rect x="150" y="4" width="120" height="28" rx="14" fill="#f59e0b" fill-opacity=".25" stroke="#f59e0b"/><text x="210" y="23">原核生物界</text>
    <rect x="150" y="50" width="120" height="28" rx="14" fill="#3b82f6" fill-opacity=".25" stroke="#3b82f6"/><text x="210" y="69">原生生物界</text>
    <rect x="20" y="112" width="90" height="28" rx="14" fill="#a16207" fill-opacity=".25" stroke="#a16207"/><text x="65" y="131">菌物界</text>
    <rect x="165" y="112" width="90" height="28" rx="14" fill="#16a34a" fill-opacity=".25" stroke="#16a34a"/><text x="210" y="131">植物界</text>
    <rect x="310" y="112" width="90" height="28" rx="14" fill="#dc2626" fill-opacity=".25" stroke="#dc2626"/><text x="355" y="131">動物界</text>
    <g stroke="currentColor" stroke-width="1.5"><path d="M210 32v18M180 78L80 112M210 78v34M240 78L340 112"/></g>
    <text x="90" y="98" font-size="10">原生菌物</text><text x="228" y="98" font-size="10">藻類</text><text x="330" y="98" font-size="10">原生動物</text></g></svg>
  <div class="tblwrap"><table>
   <tr><th colspan="2">五界之外：<span class="cloze">病毒</span></th></tr>
   <tr><td>構造</td><td><b>蛋白質外殼</b>與內部的 <b>DNA（或 RNA）</b></td></tr>
   <tr><td>特性</td><td>寄生在<b>活細胞內</b>才能表現生命現象，介於生物與無生物間，<b>不列於五界</b></td></tr>
   <tr><td>引發疾病</td><td>SARS、流感、新流感、禽流感、B 型肝炎、愛滋病</td></tr>
  </table></div>
  <h4>原核生物界</h4>
  <ul><li>地球上<b>最原始、構造最簡單</b>，大部分為<span class="cloze">單細胞</span>生物</li>
  <li>具細胞壁（成分<span class="cloze">肽聚醣</span>）</li>
  <li>除細胞膜外<b>欠缺膜狀構造</b>（核膜、粒線體、葉綠體等），遺傳物質分布在特定區域，<b>沒有核膜包覆形成細胞核</b></li></ul>
  <div class="tblwrap"><table>
   <tr><th>名稱</th><th>說明</th></tr>
   <tr><td><span class="cloze">細菌</span></td><td>①依形態分<b>球菌、桿菌、螺旋菌</b>　②主要行<b>分裂生殖</b>，適應力強，是<b>地表分布最廣</b>的生物　③重要<b>分解者</b>　④有些引起疾病（肺炎雙球菌→肺炎）　⑤有些有益（乳酸桿菌製乳酸飲料，助消化）</td></tr>
   <tr><td><span class="cloze">藍綠菌</span></td><td>①細胞內具<b>葉綠素（沒有葉綠體）</b>與其他色素，可行光合作用　②屬<b>生產者</b>　③分布廣，光線到達處即使高溫溫泉也能存在　④螺旋藻、念珠藻、顫藻、藍球藻、棋盤藻</td></tr>
  </table></div>
  <h4>原生生物界</h4>
  <ul><li>具<b>細胞核</b>，是真核生物中構造最簡單的一界，多為單細胞</li><li>由原核生物界演化而來；也是<b>菌物界、植物界、動物界</b>的演化來源</li></ul>
  <div class="tblwrap"><table>
   <tr><th>名稱</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">原生菌物</span></td><td>①有細胞壁、<b>無葉綠體</b>　②<b>異營</b>，對外分泌酵素將外界大分子有機物分解成小分子再吸收</td><td>黏菌、水黴菌</td></tr>
   <tr><td><span class="cloze">藻類</span></td><td>①有細胞壁和<b>葉綠體</b>　②可行光合作用，水域重要<b>生產者</b>　③單細胞與多細胞類型　④常具其他色素</td><td>團藻、新月藻、單胞藻、石蓴、水綿、昆布、馬尾藻、紫菜、石花菜、矽藻</td></tr>
   <tr><td><span class="cloze">原生動物</span></td><td>①<b>無細胞壁</b>、無葉綠體　②<b>異營</b>，從外界攝食，多進行<b>胞內消化</b>　③<b>偽足</b>（變形蟲）、<b>纖毛</b>（草履蟲）、<b>鞭毛</b>（梨形蟲）協助運動與攝食</td><td>變形蟲；草履蟲；鐘形蟲；瘧原蟲</td></tr>
   <tr><td>特殊</td><td colspan="2"><span class="cloze">眼蟲</span>：兼具藻類（具葉綠體）與原生動物（無細胞壁、可異營）特徵</td></tr>
  </table></div>
  <h4>菌物（真菌）界</h4>
  <ul><li>大多為<b>多細胞</b>真核生物（酵母菌為單細胞）</li><li>有細胞壁（成分<span class="cloze">幾丁質</span>），大多由<span class="cloze">菌絲</span>構成個體（酵母菌無菌絲）</li>
  <li><b>不具葉綠體</b>，腐生或寄生（<b>異營</b>）；無性生殖多為<b>孢子繁殖</b>（酵母菌為<b>出芽生殖</b>）；重要<b>分解者</b></li></ul>
  <div class="tblwrap"><table>
   <tr><th>名稱</th><th>說明</th></tr>
   <tr><td><span class="cloze">黴菌</span></td><td>多細胞，多長在潮濕溫暖處；青黴菌可提煉<b>青黴素</b>（抗生素）；部分引起疾病（人類香港腳、植物黑穗病）；<b>黑黴菌（麵包黴）孢子黑色、菌絲白色</b></td></tr>
   <tr><td><span class="cloze">酵母菌</span></td><td>單細胞、無菌絲、細胞多橢圓形；氧氣充足行<b>呼吸作用</b>：葡萄糖＋氧→二氧化碳＋水＋能量；缺氧行<b>發酵作用</b>：葡萄糖→<b>酒精</b>＋二氧化碳＋能量；用於焙製麵包與釀酒；<b>出芽生殖</b></td></tr>
   <tr><td><span class="cloze">蕈類</span></td><td>多細胞，外形似傘，<b>蕈褶</b>處產生孢子，長在潮濕腐木或土壤；食用：香菇、洋菇、金針菇、竹笙、木耳；藥材：靈芝、冬蟲夏草；劇毒：紅托鵝膏</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>植物界</h4>
  <ul><li>皆為<b>多細胞</b>真核生物；細胞壁（<span class="cloze">纖維素</span>）；部分細胞有葉綠體，<b>自營</b>；推斷由藻類中的<span class="cloze">綠藻</span>演化而來，重要<b>生產者</b></li></ul>
  <p>分類：植物界 ┬ <b>無維管束植物</b>（蘚苔）└ <b>維管束植物</b> ┬ 蕨類 └ <b>種子植物</b> ┬ 裸子植物 └ 被子植物（開花植物）┬ 雙子葉 └ 單子葉</p>
  <div class="tblwrap"><table>
   <tr><th>類群</th><th>特徵</th><th>舉例</th></tr>
   <tr><td><span class="cloze">蘚苔植物</span><br>（無維管束）</td><td>①<b>最早出現在陸地</b>，體表有角質層，<b>無維管束</b>，無根、莖、葉分化，運輸僅靠擴散與細胞質流動　②分蘚類與苔類</td><td>蘚類：土馬騌；苔類：地錢</td></tr>
   <tr><td><span class="cloze">蕨類</span></td><td>①演化上<b>最早出現維管束</b>，開始有根、莖、葉　②多具羽狀複葉；成熟葉背有<b>孢子囊堆</b>，內含褐色孢子；幼葉捲曲（狗尾捲）</td><td>鳥巢蕨（山蘇）、過溝菜蕨（過貓）、筆筒樹</td></tr>
   <tr><td colspan="3"><b>種子植物</b>（裸子＋被子）：演化上<b>最高等</b>、廣泛分布於地表，原因：Ⅰ.精細胞藉<span class="cloze">花粉管</span>進入胚珠受精，<b>不需要水</b>作媒介　Ⅱ.乾燥種子能長期保存，且種子內含養分（子葉或胚乳）供萌芽</td></tr>
   <tr><td><span class="cloze">裸子植物</span></td><td>①葉多針狀（針葉樹）　②生殖器官為鱗片組成的<b>毬果</b>，有雌、雄　③種子常有翅，隨風散播</td><td>松、杉、柏、紅檜、蘇鐵、銀杏</td></tr>
   <tr><td><span class="cloze">被子植物</span><br>（開花植物）</td><td>①會開花，花的顏色與氣味吸引昆蟲傳粉　②種子外有<b>果實</b>包覆，後代生存率高</td><td>雙子葉：榕樹、芹菜、杜鵑、向日葵、朱槿、玫瑰、睡蓮、鳳凰木、櫻花、常春花<br>單子葉：水稻、小麥、竹子、百合、蘭花、玉米、甘蔗、檳榔、椰子、蘆薈</td></tr>
  </table></div>
  <h4>雙子葉植物與單子葉植物的比較</h4>
  <div class="tblwrap"><table>
   <tr><th></th><th>根</th><th>莖</th><th>葉</th><th>花</th><th>種子</th></tr>
   <tr><td>雙子葉</td><td><span class="cloze">軸根系</span></td><td><span class="cloze">環狀</span>維管束，<b>具形成層</b></td><td><span class="cloze">網狀</span>葉脈</td><td>花瓣數 <span class="cloze">4、5</span> 或其倍數</td><td><span class="cloze">兩</span>枚子葉</td></tr>
   <tr><td>單子葉</td><td><span class="cloze">鬚根系</span></td><td><span class="cloze">散生</span>維管束，<b>無形成層</b></td><td><span class="cloze">平行</span>葉脈</td><td>花瓣數 <span class="cloze">3</span> 或其倍數</td><td><span class="cloze">一</span>枚子葉</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>動物界</h4>
  <ul><li>皆為<b>多細胞</b>真核生物、可以運動；<b>沒有細胞壁</b>、不具葉綠體；<b>異營</b></li></ul>
  <p>分類：<b>無脊椎動物</b>（刺絲胞、扁形、軟體、環節、節肢、棘皮）；<b>脊椎動物</b>（魚類、兩生類、爬蟲類、鳥類、哺乳類）</p>
  <div class="tblwrap"><table>
   <tr><th>門</th><th>說明</th><th>舉例</th></tr>
   <tr><td><span class="cloze">刺絲胞動物門</span></td><td>①<b>囊狀消化系統</b>（只有<b>一個開口</b>）　②口周圍有許多觸手，觸手上有<b>刺絲胞</b>（有毒），用於捕食與防禦</td><td>水螅、水母、珊瑚、海葵</td></tr>
   <tr><td><span class="cloze">扁形動物門</span></td><td>①身體扁平柔軟、<b>兩側對稱</b>　②演化上<b>開始具頭部專化</b>，有簡單的腦和神經，無呼吸、骨骼、循環系統　③有性或無性生殖，再生力強</td><td>渦蟲（流動水域、微光時活動）；寄生的中華肝吸蟲、有鉤絛蟲、無鉤絛蟲</td></tr>
   <tr><td rowspan="4"><span class="cloze">軟體動物門</span></td><td>身體柔軟、不分節，多數具硬殼保護；具「<b>足</b>」運動，但外殼使行動緩慢。分三綱：</td><td></td></tr>
   <tr><td><b>斧足綱（雙殼綱）</b>：斧狀肉足、兩片對合外殼，大部分<b>濾食</b>（入水管與出水管）</td><td>文蛤、貽貝、牡蠣、蚵仔、海扇（閉殼肌製成干貝）</td></tr>
   <tr><td><b>腹足綱</b>：具厚實腹足，大部分有螺旋狀外殼</td><td>螺、蝸牛、蛞蝓、鮑魚、九孔</td></tr>
   <tr><td><b>頭足綱</b>：視覺發達，緊接頭部的腕上有吸盤捕捉獵物；殼隱藏在背面皮膚下（烏賊）或完全退化（章魚）</td><td>烏賊、章魚、鸚鵡螺</td></tr>
   <tr><td><span class="cloze">環節動物門</span></td><td>身體柔軟細長<b>分節</b>、每節外形相似；不具附肢；體節中器官重複；多種體表有<b>剛毛</b>，協助蠕動爬行</td><td>蚯蚓、水蛭、海蟲</td></tr>
   <tr><td rowspan="6"><span class="cloze">節肢動物門</span></td><td>身體分節，體節上可有<b>有關節的附肢</b>、觸角、口器或翅；具<b>幾丁質外骨骼</b>（保護、防水分散失，但發育須<b>蛻去</b>外骨骼才能長大）；<b>動物界種類最多</b>的一門。常見：</td><td></td></tr>
   <tr><td><b>昆蟲綱</b>：<span class="cloze">三對步足</span>、兩對翅（有些一對或無翅），<b>唯一能飛行的無脊椎動物</b>；變態分<b>完全變態</b>（有蛹期）與<b>不完全變態</b>（無蛹期）</td><td>完全：蝴蝶、蜜蜂、螢火蟲、蛾、蚊子、蒼蠅；不完全：蟋蟀、螽蟴、蝗蟲、蟬</td></tr>
   <tr><td><b>蛛形綱</b>：<span class="cloze">四對步足</span>，可能有能分泌毒液的附肢</td><td>蜘蛛、蠍子、蜱、塵蟎</td></tr>
   <tr><td><b>甲殼綱</b>：<span class="cloze">五對步足</span>，第一對常特化成螯足</td><td>蝦、龍蝦、螃蟹</td></tr>
   <tr><td><b>唇足綱</b>：每一環節<b>一對</b>步足，有毒牙與毒腺</td><td>蜈蚣（百足蟲）</td></tr>
   <tr><td><b>倍足綱</b>：每一環節<b>兩對</b>步足，腐食性，屬<b>清除者</b></td><td>馬陸（千足蟲）</td></tr>
   <tr><td><span class="cloze">棘皮動物門</span></td><td>體表有<b>棘</b>、具<b>管足</b>（協助運動）；均為<b>海中</b>生物</td><td>海星、海膽、海參、陽燧足、海百合</td></tr>
  </table></div>
  <h4>脊椎動物</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">類別</th><th>呼吸器官</th><th>體溫</th><th>生殖方式</th><th>特點補充</th><th>舉例</th></tr>
   <tr><td rowspan="2">魚類</td><td>軟骨魚</td><td>鰓</td><td>外溫</td><td>體內受精、卵胎生</td><td>軟骨質、無鰾、具鰓裂、大胸鰭</td><td>鯊魚、魟魚</td></tr>
   <tr><td>硬骨魚</td><td>鰓</td><td>外溫</td><td>大部分體外受精、卵生；大肚魚、孔雀魚體內受精、卵胎生</td><td>硬骨質、有鰾與鰓蓋</td><td>吳郭魚、海馬、彈塗魚、鰻、鮭；大肚魚、孔雀魚</td></tr>
   <tr><td colspan="2"><span class="cloze">兩生類</span></td><td>幼體：鰓；成體：肺</td><td>外溫</td><td>體外受精、卵生</td><td>皮膚薄而溼潤，可協助呼吸（肺功能不完備），但無法有效防止水分散失，<b>沒有成功登陸</b></td><td>無尾目：蛙、蟾蜍；有尾目：山椒魚、娃娃魚、蠑螈</td></tr>
   <tr><td colspan="2"><span class="cloze">爬蟲類</span></td><td>肺</td><td>外溫</td><td>體內受精；大部分卵生，某些毒蛇卵胎生</td><td>皮膚有<b>角質層</b>、<b>鱗片或骨板</b>防水分散失；卵始具<b>卵殼</b>，已適應陸地</td><td>烏龜、海龜、鱷、蜥蜴、蛇、壁虎</td></tr>
   <tr><td colspan="2"><span class="cloze">鳥類</span></td><td>肺</td><td><b>內溫</b></td><td>體內受精、卵生</td><td>適應飛行：前肢特化為翼、體表有羽毛、骨骼中空質輕、肺內有<b>氣囊</b>、視覺敏銳、具<b>瞬膜</b></td><td>麻雀、鴿子、老鷹、綠繡眼、黑面琵鷺、雞、鴨、鴕鳥、企鵝、燕子、雁</td></tr>
   <tr><td colspan="2"><span class="cloze">哺乳類</span></td><td>肺</td><td><b>內溫</b></td><td>體內受精；<b>大部分胎生</b>；一穴目卵生</td><td>具<b>乳腺</b>、體表有毛髮</td><td>一穴目（卵生）：針鼹、鴨嘴獸；有袋目：袋鼠、無尾熊；翼手目：蝙蝠；鯨目：鯨、海豚；長鼻目：象；食肉目：犬、貓；奇蹄目：馬、犀牛；偶蹄目：豬、牛、羊；靈長目：猴、人</td></tr>
  </table></div>
  <h4>※原核生物與真核生物比較</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">界</th><th>細胞膜</th><th>細胞核</th><th>細胞壁</th><th>葉綠體</th></tr>
   <tr><td rowspan="2">原核生物界</td><td>細菌</td><td>有</td><td><b>無</b>（無核膜）</td><td>有（肽聚醣）</td><td>無</td></tr>
   <tr><td>藍綠菌</td><td>有</td><td>無</td><td>有（肽聚醣）</td><td>無（但有葉綠素）</td></tr>
   <tr><td rowspan="3">原生生物界</td><td>原生菌物</td><td>有</td><td>有</td><td>部分時期有</td><td>無</td></tr>
   <tr><td>藻類</td><td>有</td><td>有</td><td>有</td><td>有</td></tr>
   <tr><td>原生動物</td><td>有</td><td>有</td><td>無</td><td>無（眼蟲例外）</td></tr>
   <tr><td colspan="2">菌物界（真菌界）</td><td>有</td><td>有</td><td>有（幾丁質）</td><td>無</td></tr>
   <tr><td colspan="2">植物界</td><td>有</td><td>有</td><td>有（纖維素）</td><td>有（以個體為單位，並考慮全部生命週期）</td></tr>
   <tr><td colspan="2">動物界</td><td>有</td><td>有</td><td>無</td><td>無</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>二、生物的多樣性：生物間的交互關係</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">交互關係</th><th>說明</th><th>實例</th></tr>
   <tr><td colspan="2"><span class="cloze">捕食</span></td><td>捕捉並攝食其他生物（吃與被吃）；<b>一方利、一方害</b>；可延伸成食物鏈與食物網</td><td>青蛙捕食蚱蜢、蛇捕食青蛙、老鷹捕食蛇、螳螂捕食蟬、熊捕食魚類</td></tr>
   <tr><td colspan="2"><span class="cloze">競爭</span></td><td>兩種生物爭奪相同資源；<b>兩方害</b>；資源需求越接近，競爭越激烈</td><td>白頭翁與綠繡眼競爭食物；牛、羊、鹿競爭草地；樹林間植物競爭陽光</td></tr>
   <tr><td rowspan="3">共生</td><td><span class="cloze">互利共生</span></td><td>共同生活、互相合作；<b>兩方利</b></td><td>螞蟻與蚜蟲、小丑魚和海葵、海葵和寄居蟹、石珊瑚和藻類、根瘤菌和豆科植物、稜果榕和榕小蜂</td></tr>
   <tr><td><span class="cloze">片利共生</span></td><td>共同生活、<b>一方利、一方無害</b></td><td>附生性蕨類和大樹；鮣魚吸附在鯊魚身上</td></tr>
   <tr><td><span class="cloze">寄生</span></td><td>寄生生物依附宿主體內或體表獲取資源；<b>一方利（寄生者）、一方害（宿主）</b></td><td>寄生蜂幼蟲寄生蛾或蝴蝶幼體；菟絲子；跳蚤、蝨子；蛔蟲、鉤蟲寄生人體</td></tr>
  </table></div>
  <p><b>※生物數量與時間關係圖</b>（<span class="text-emerald-600 dark:text-emerald-400">綠＝甲</span>、<span class="text-rose-600 dark:text-rose-400">紅＝乙</span>，示意）</p>
  <svg viewBox="0 0 540 150" class="w-full" role="img" aria-label="四種交互關係的族群數量變化">
   <g font-size="11" fill="currentColor" text-anchor="middle" fill-opacity=".9">
    <g><path d="M12 10V120H122" stroke="currentColor" fill="none"/><path d="M14 70Q32 20 50 70T86 70T122 70" stroke="#10b981" stroke-width="2" fill="none"/><path d="M14 80Q32 125 50 80T86 80T122 80" stroke="#ef4444" stroke-width="2" fill="none"/><text x="67" y="140">捕食（此消彼長）</text></g>
    <g transform="translate(135,0)"><path d="M12 10V120H122" stroke="currentColor" fill="none"/><path d="M14 40Q60 70 122 100" stroke="#10b981" stroke-width="2" fill="none"/><path d="M14 55Q60 100 122 118" stroke="#ef4444" stroke-width="2" fill="none"/><text x="67" y="140">競爭（兩者皆減）</text></g>
    <g transform="translate(270,0)"><path d="M12 10V120H122" stroke="currentColor" fill="none"/><path d="M14 100Q60 80 122 30" stroke="#10b981" stroke-width="2" fill="none"/><path d="M14 70Q60 62 122 68" stroke="#ef4444" stroke-width="2" fill="none"/><text x="67" y="140">片利共生（一升、一平）</text></g>
    <g transform="translate(405,0)"><path d="M12 10V120H122" stroke="currentColor" fill="none"/><path d="M14 100Q60 80 122 30" stroke="#10b981" stroke-width="2" fill="none"/><path d="M14 112Q60 92 122 46" stroke="#ef4444" stroke-width="2" fill="none"/><text x="67" y="140">互利共生（兩者皆增）</text></g></g></svg>
</div>

<div class="${BC}">
  <h4>物質流動與能量循環</h4>
  <div class="tblwrap"><table>
   <tr><th>食物鏈</th><td>生物界<b>攝食者與被攝食者</b>間關係的連結</td></tr>
   <tr><th>食物網</th><td>各食物鏈彼此連結形成的攝食網路；物種越多，食物網越複雜，生態系更具<b>彈性與恢復力</b></td></tr>
   <tr><th>能量金字塔</th><td>將生物體所含總能量，按食物鏈層級排列成<b>塔形</b>。①養分大部分在代謝中消耗、轉成<b>熱能散失</b>　②<span class="cloze">十分之一定律</span>：能量沿食物鏈每上一層級，僅約 <span class="cloze">1/10</span> 向上傳遞　③能量只能由低階層往高階層<b>單向流動，無法循環</b></td></tr>
  </table></div>
  <h4>自然界中物質的循環</h4>
  <p><b>水循環</b>：</p>
  ${FLOW([['水蒸氣','b'],['凝結（雲、霧）','g'],['降水（雨、雪、冰雹）','g'],['地表水體','b'],['蒸發→水蒸氣','b']])}
  <p class="text-sm">地表水→植物吸收或動物飲用，水進入生物體→經<b>蒸散作用、呼吸作用</b>（成水氣）或<b>泌液作用、排泄作用、分解作用</b>（回地表水體）回到環境。</p>
  <p><b>碳循環</b>：</p>
  ${FLOW([['二氧化碳（氣體）','b'],['光合作用','g'],['生物','y'],['生物遺體','g'],['古生物遺體形成化石燃料','g']])}
  <p class="text-sm">CO₂ 回到大氣的途徑：生物的<b>呼吸作用</b>、遺體的<b>分解作用</b>、化石燃料的<b>燃燒作用</b>。</p>
  <p><b>氮循環</b>：</p>
  <div class="tblwrap"><table>
   <tr><td><span class="cloze">固氮作用</span></td><td>土壤中的固氮微生物將氮氣或含氮化合物轉換成植物可利用的形式；氮氣和氧氣也可形成含氮化合物</td></tr>
   <tr><td>吸收與攝食</td><td>植物吸收含氮化合物→動物攝食取得含氮化合物</td></tr>
   <tr><td><span class="cloze">分解作用</span></td><td>分解者將動物排泄物及生物遺體分解成含氮化合物</td></tr>
   <tr><td><span class="cloze">脫氮作用</span></td><td>脫氮微生物把土壤中的含氮化合物分解出<b>氮氣</b>回到大氣</td></tr>
  </table></div>
</div>

<div class="${BC}">
  <h4>生物的多樣性</h4>
  <p><span class="cloze">生物多樣性</span>＝同一區域所有生物在個體、種類、棲地等方面的差異與豐富性，可作為<b>保育工作的依據</b>。</p>
  <div class="tblwrap"><table>
   <tr><th>層次</th><th>範圍</th><th>說明</th></tr>
   <tr><td><span class="cloze">遺傳多樣性</span></td><td>基因（族群內）</td><td><b>有性生殖</b>使同種個體基因不完全相同，有助於演化</td></tr>
   <tr><td><span class="cloze">物種多樣性</span></td><td>物種（群集內）</td><td>物種越多→食物網越複雜→生態系越穩定</td></tr>
   <tr><td><span class="cloze">生態系多樣性</span></td><td>棲息環境（生態系間）</td><td>各式環境構成各種生態系，供各式生物棲息</td></tr>
  </table></div>
  <p>功能：①保持生物的<b>適應力與生態系的穩定</b>　②是人類解決食物與生存問題的重要資源。</p>
  <div class="tblwrap"><table>
   <tr><th>危機</th><th>說明</th></tr>
   <tr><td>棲地減少與破壞</td><td>火災、氣候變遷及人為開發</td></tr>
   <tr><td>外來種引入</td><td>外地生物遷入並大量繁殖，影響交互關係、使生態失衡；例：<span class="cloze">福壽螺、美國螯蝦、紅火蟻</span>（農畜產品引進、生物防治、船隻往返都可能帶入）</td></tr>
   <tr><td>野生動植物過度獵捕</td><td>手工藝品、食材、藥材、飾品需求；例：紅豆杉、犀牛角、魚翅、玳瑁；先進漁業技術過度漁獵</td></tr>
  </table></div>
  <h4>人與環境：人對環境的汙染</h4>
  <div class="tblwrap"><table>
   <tr><th colspan="2">空氣污染</th><th colspan="2">水污染</th><th colspan="2">固體廢棄物污染</th></tr>
   <tr><td>二氧化碳</td><td>溫室效應</td><td>重金屬</td><td>生物中毒</td><td>焚燒塑膠</td><td>產生戴奧辛</td></tr>
   <tr><td>氮、硫氧化物</td><td>酸雨</td><td>磷化物</td><td>優養化</td><td>核廢料</td><td>基因突變</td></tr>
   <tr><td>氟氯碳化物</td><td>臭氧層變薄</td><td>動物排泄物</td><td>土壤變質</td><td></td><td></td></tr>
  </table></div>
  <p><b>※優養化</b>：</p>
  ${FLOW([['水中含磷營養鹽過多','y'],['藻類大量繁殖，覆蓋水面、遮蔽陽光','g'],['水面下植物無法光合作用→缺氧；分解者分解遺體（含死亡藻類）更耗氧','r'],['水體嚴重缺氧、混濁、發臭','r']])}
  <p><b>生物累積作用（生物放大作用）</b>：<b>難分解的毒性物質</b>經食物鏈逐層累積，消費者體內毒物<span class="cloze">層級越高累積越多</span>（呈<b>倒金字塔</b>，與能量塔<b>相反</b>）。</p>
  <p><b>生態保育</b>：目前主流觀念＝「維護<span class="cloze">生物多樣性</span>來代替保育單一物種」；台灣因棲地破壞瀕危：寬尾鳳蝶、台灣黑熊、黃魚鴞、台灣鮭魚（櫻花鉤吻鮭）；成果：黃山雀、藍腹鷴數量增加；阿里山達娜依谷原住民以禁獵、封溪保護台灣鏟頷魚已有成果。</p>
</div>`,

traps: `<ul class="space-y-2">
 <li class="${TP}">⚠️ <b>二名法</b>：兩個拉丁文，<b>斜體或加底線</b>；<b>屬名首字母大寫</b>、種名<b>全小寫</b>。屬名相同＝同屬；屬名＋種名都相同＝同種。</li>
 <li class="${TP}">⚠️ <b>同種</b>才能生出有生殖能力的後代；獅虎同屬不同種，彪（獅虎）不具生殖能力；低階層相同，高階層必相同，反之不一定。</li>
 <li class="${TP}">⚠️ <b>病毒</b>不列於五界：蛋白質外殼＋DNA 或 RNA，須寄生活細胞才表現生命現象。</li>
 <li class="${TP}">⚠️ <b>原核生物界</b>＝細菌、藍綠菌：無核膜、無粒線體與葉綠體，細胞壁成分為肽聚醣。<b>藍綠菌無葉綠體但有葉綠素</b>，行光合作用；藍綠菌不屬於藻類（藻類是原生生物界）。</li>
 <li class="${TP}">⚠️ <b>原生生物界</b>：黏菌、水黴菌屬<b>原生菌物</b>（不是菌物界）；眼蟲兼具藻類與原生動物特徵；原生動物異營、胞內消化；草履蟲有纖毛、變形蟲有偽足、梨形蟲有鞭毛。</li>
 <li class="${TP}">⚠️ <b>菌物界</b>：細胞壁為<b>幾丁質</b>（植物是纖維素、細菌是肽聚醣）；酵母菌是<b>單細胞、無菌絲、出芽生殖</b>；缺氧時發酵產生酒精＋CO₂；黑黴菌孢子黑、菌絲白。</li>
 <li class="${TP}">⚠️ 植物：<b>蘚苔無維管束</b>（無根莖葉，靠擴散運輸）；<b>蕨類最早有維管束</b>，以孢子繁殖、<b>不產生種子</b>；裸子植物有毬果、<b>沒有果實</b>；被子植物種子外有果實。（講義原文將地錢列為蘚類、土馬騌列為苔類，此處已依課本更正：蘚類＝土馬騌、苔類＝地錢）</li>
 <li class="${TP}">⚠️ 種子植物能廣布陸地：<b>花粉管受精不需水</b>、乾燥種子可長期保存且含養分。</li>
 <li class="${TP}">⚠️ 雙子葉：軸根、環狀維管束＋形成層、網狀脈、花瓣 4／5 倍數、<b>兩</b>枚子葉；單子葉：鬚根、散生維管束、無形成層、平行脈、花瓣 3 倍數、<b>一</b>枚子葉。</li>
 <li class="${TP}">⚠️ 昆蟲<b>三對</b>步足且是唯一能飛的無脊椎動物；蛛形<b>四對</b>；甲殼<b>五對</b>；唇足<b>每節一對</b>（蜈蚣）；倍足<b>每節兩對</b>（馬陸，清除者）。節肢動物須<b>蛻皮</b>才能長大。</li>
 <li class="${TP}">⚠️ <b>烏賊、章魚、鸚鵡螺</b>是軟體動物（頭足綱），不是魚；蚯蚓是環節動物；水母、珊瑚、海葵屬刺絲胞動物（囊狀消化、只有一個開口）；渦蟲屬扁形動物，開始有頭部專化。</li>
 <li class="${TP}">⚠️ <b>卵生的哺乳類只有針鼴、鴨嘴獸</b>；蝙蝠（翼手目）、鯨與海豚（鯨目）都是哺乳類；鯊魚體內受精、卵胎生；兩生類體外受精，成體皮膚要保持濕潤；爬蟲類卵始有卵殼；鳥類、哺乳類為內溫。</li>
 <li class="${TP}">⚠️ <b>交互關係的利害</b>：捕食（＋／－）、競爭（－／－）、互利共生（＋／＋）、片利共生（＋／0）、寄生（＋／－）。小丑魚與海葵＝互利；鮣魚與鯊魚＝片利；白頭翁與綠繡眼＝競爭。</li>
 <li class="${TP}">⚠️ 能量<b>單向流動</b>、每層約傳遞 <b>1/10</b>；物質（水、碳、氮）則<b>循環</b>。固氮作用＝氮氣→可利用含氮化合物；脫氮作用＝含氮化合物→氮氣。</li>
 <li class="${TP}">⚠️ <b>生物累積作用</b>（難分解毒物濃度隨層級升高，倒金字塔）≠ <b>能量塔</b>（能量隨層級下降，正金字塔）。</li>
 <li class="${TP}">⚠️ <b>優養化</b>：磷等營養鹽過多→藻類大量繁殖→遮蔽陽光、分解耗氧→水體缺氧、發臭。空氣汙染：CO₂＝溫室效應；氮硫氧化物＝酸雨；氟氯碳化物＝臭氧層變薄。</li>
 <li class="${TP}">⚠️ 外來種例：福壽螺、美國螯蝦、紅火蟻；生態保育主流是<b>維護生物多樣性</b>，不是只保育單一物種。</li></ul>`,

lab: `<div class="${BC}"><h4 class="font-bold mb-1">🔍 五界生物與動植物特徵快速篩選器</h4>
 <p class="text-sm opacity-70 mb-2">選擇特徵（可不限），下方會列出符合條件的類群。</p>
 <div class="flex gap-2 mb-3 text-sm"><button id="b5k" class="px-3 py-1 rounded border">五界生物</button><button id="b5v" class="px-3 py-1 rounded border">脊椎動物</button></div>
 <div id="b5f" class="grid grid-cols-2 md:grid-cols-5 gap-2 text-sm"></div>
 <div id="b5r" class="mt-3 space-y-2 text-sm"></div></div>`,

labInit(root){
  const q=s=>root.querySelector(s);
  const CFG={
   kingdom:{fields:[['nuc','細胞核',['有','無']],['wall','細胞壁',['有','無']],['chl','葉綠體',['有','無']],['nut','營養方式',['自營','異營']],['cell','細胞數',['單細胞','多細胞']]],
    items:[
     {n:'原核生物界',ex:'細菌、藍綠菌',note:'無核膜；細胞壁成分為肽聚醣；藍綠菌無葉綠體但有葉綠素，可行光合作用',a:{nuc:['無'],wall:['有'],chl:['無'],nut:['自營','異營'],cell:['單細胞']}},
     {n:'原生生物界：原生菌物',ex:'黏菌、水黴菌',note:'異營，分泌酵素分解外界有機物後吸收',a:{nuc:['有'],wall:['有'],chl:['無'],nut:['異營'],cell:['單細胞']}},
     {n:'原生生物界：藻類',ex:'團藻、新月藻、石蓴、昆布、紫菜',note:'具細胞壁與葉綠體，水域重要生產者；有單細胞與多細胞類型',a:{nuc:['有'],wall:['有'],chl:['有'],nut:['自營'],cell:['單細胞','多細胞']}},
     {n:'原生生物界：原生動物',ex:'變形蟲、草履蟲、瘧原蟲',note:'無細胞壁、胞內消化；眼蟲例外，兼具藻類（有葉綠體）特徵',a:{nuc:['有'],wall:['無'],chl:['無'],nut:['異營'],cell:['單細胞']}},
     {n:'菌物界',ex:'黴菌、酵母菌、蕈類',note:'細胞壁為幾丁質，大多由菌絲構成（酵母菌為單細胞）；分解者',a:{nuc:['有'],wall:['有'],chl:['無'],nut:['異營'],cell:['多細胞','單細胞']}},
     {n:'植物界',ex:'蘚苔、蕨類、裸子植物、被子植物',note:'細胞壁為纖維素；生產者；由綠藻演化而來',a:{nuc:['有'],wall:['有'],chl:['有'],nut:['自營'],cell:['多細胞']}},
     {n:'動物界',ex:'無脊椎動物、脊椎動物',note:'無細胞壁、無葉綠體；可以運動',a:{nuc:['有'],wall:['無'],chl:['無'],nut:['異營'],cell:['多細胞']}}
    ]},
   verte:{fields:[['br','呼吸器官',['鰓','肺']],['tp','體溫',['外溫','內溫']],['fe','受精方式',['體內受精','體外受精']],['rp','生殖方式',['卵生','胎生','卵胎生']]],
    items:[
     {n:'軟骨魚',ex:'鯊魚、魟魚',note:'軟骨質、無鰾、具鰓裂、大胸鰭',a:{br:['鰓'],tp:['外溫'],fe:['體內受精'],rp:['卵胎生']}},
     {n:'硬骨魚',ex:'吳郭魚、海馬、彈塗魚、鰻、鮭；大肚魚、孔雀魚',note:'有鰾與鰓蓋；大部分體外受精、卵生，大肚魚與孔雀魚體內受精、卵胎生',a:{br:['鰓'],tp:['外溫'],fe:['體外受精','體內受精'],rp:['卵生','卵胎生']}},
     {n:'兩生類',ex:'蛙、蟾蜍、山椒魚、蠑螈',note:'幼體用鰓、成體用肺，皮膚須濕潤輔助呼吸；沒有成功登陸',a:{br:['鰓','肺'],tp:['外溫'],fe:['體外受精'],rp:['卵生']}},
     {n:'爬蟲類',ex:'烏龜、鱷、蜥蜴、蛇、壁虎',note:'角質層、鱗片或骨板；卵始具卵殼；某些毒蛇為卵胎生',a:{br:['肺'],tp:['外溫'],fe:['體內受精'],rp:['卵生','卵胎生']}},
     {n:'鳥類',ex:'麻雀、鴿子、老鷹、企鵝、鴕鳥',note:'前肢特化為翼、羽毛、骨骼中空、肺內有氣囊',a:{br:['肺'],tp:['內溫'],fe:['體內受精'],rp:['卵生']}},
     {n:'哺乳類',ex:'人、犬、貓、蝙蝠、鯨、海豚；卵生：針鼹、鴨嘴獸',note:'具乳腺與毛髮；大部分胎生，一穴目（針鼹、鴨嘴獸）卵生',a:{br:['肺'],tp:['內溫'],fe:['體內受精'],rp:['胎生','卵生']}}
    ]}
  };
  let mode='kingdom', sel={};
  const res=()=>{
    const c=CFG[mode];
    const hit=c.items.filter(it=>c.fields.every(f=>!sel[f[0]]||it.a[f[0]].indexOf(sel[f[0]])>=0));
    q('#b5r').innerHTML=hit.length?('<p class="opacity-70">符合 '+hit.length+' 類：</p>'+hit.map(it=>
      '<div class="rounded-lg border border-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 p-2"><b>'+it.n+'</b>　<span class="opacity-80">'+it.ex+'</span><br><span class="text-xs opacity-80">'+it.note+'</span></div>').join('')):'<p class="text-rose-600 dark:text-rose-400">沒有符合所有條件的類群，請放寬條件。</p>';
  };
  const draw=()=>{
    const c=CFG[mode];
    q('#b5k').className='px-3 py-1 rounded border '+(mode==='kingdom'?'bg-emerald-600 text-white':'');
    q('#b5v').className='px-3 py-1 rounded border '+(mode==='verte'?'bg-emerald-600 text-white':'');
    q('#b5f').innerHTML=c.fields.map(f=>'<label>'+f[1]+'<select data-k="'+f[0]+'" class="'+IN+'"><option value="">不限</option>'+f[2].map(o=>'<option'+(sel[f[0]]===o?' selected':'')+'>'+o+'</option>').join('')+'</select></label>').join('');
    res();
  };
  q('#b5f').onchange=e=>{const k=e.target.getAttribute('data-k');if(k){sel[k]=e.target.value;res()}};
  q('#b5k').onclick=()=>{mode='kingdom';sel={};draw()};
  q('#b5v').onclick=()=>{mode='verte';sel={};draw()};
  draw();
},

questions:[
 {id:'bio5-1',src:'模擬會考',q:'下列三種生物的學名：甲 Panthera leo（獅）、乙 Panthera tigris（虎）、丙 Felis catus（家貓）。依學名判斷，親緣關係最近的兩者為何？',img:'',
  opts:['甲與乙，同屬不同種','甲與丙，同種不同屬','乙與丙，同屬不同種','三者皆為同屬同種'],ans:0,
  exp:'學名第一字為屬名、第二字為種名。甲、乙屬名都是 Panthera，故同屬；種名不同，故不同種。丙屬名不同（Felis），與甲、乙不同屬。'},
 {id:'bio5-2',src:'模擬會考',q:'某生物具有細胞核與細胞壁（成分為幾丁質），不具葉綠體，以孢子繁殖並行腐生生活，此生物最可能屬於哪一界？',img:'',
  opts:['原核生物界','植物界','菌物界','動物界'],ans:2,
  exp:'幾丁質細胞壁、無葉綠體、孢子繁殖、腐生（異營）是菌物界的特徵，如黴菌、蕈類。原核生物無細胞核；植物細胞壁為纖維素且多有葉綠體；動物無細胞壁。'},
 {id:'bio5-3',src:'模擬會考',q:'某植物的莖橫切面可見維管束呈散生排列，此植物最可能同時具有下列何種特徵？',img:'',
  opts:['網狀葉脈、軸根系','平行葉脈、鬚根系','網狀葉脈、花瓣數為 5','兩枚子葉、具有形成層'],ans:1,
  exp:'維管束散生排列（無形成層）為單子葉植物特徵，另有鬚根系、平行葉脈、花瓣 3 或其倍數、一枚子葉，如玉米、水稻、百合。其餘選項為雙子葉特徵。'},
 {id:'bio5-4',src:'模擬會考',q:'下列有關動物分類的敘述，何者正確？',img:'',
  opts:['烏賊的體表有殼隱藏於皮膚下，屬於魚類','鴨嘴獸有乳腺與毛髮，但以卵生方式繁殖，屬於哺乳類','蜘蛛具有三對步足，屬於昆蟲','海豚用鰓呼吸，屬於魚類'],ans:1,
  exp:'鴨嘴獸與針鼴屬一穴目，是卵生的哺乳類。烏賊屬軟體動物頭足綱；蜘蛛屬蛛形綱，有四對步足；海豚是用肺呼吸的哺乳類（鯨目）。'},
 {id:'bio5-5',src:'模擬會考',q:'下列各組生物間的交互關係配對，何者正確？',img:'',
  opts:['蛔蟲與人—互利共生','鮣魚吸附在鯊魚身上—片利共生','白頭翁與綠繡眼搶食同種果實—捕食','螳螂吃蟬—競爭'],ans:1,
  exp:'鮣魚獲利、鯊魚無害，是片利共生。蛔蟲寄生人體為寄生；白頭翁與綠繡眼搶食物為競爭；螳螂吃蟬為捕食。'},
 {id:'bio5-6',src:'模擬會考',q:'某湖泊中測得一種難分解的農藥濃度（ppm）：浮游藻類 0.1、草食小魚 1.5、肉食大魚 12、魚鷹 80。此現象稱為什麼？與該食物鏈能量傳遞的趨勢有何關係？',img:'',
  opts:['優養化；與能量傳遞趨勢相同','生物累積作用；與能量傳遞趨勢相反（能量隨層級下降）','固氮作用；與能量傳遞趨勢相同','碳循環；與能量傳遞趨勢相反'],ans:1,
  exp:'難分解毒物隨食物鏈層級升高而濃度越來越高，稱生物累積（放大）作用，呈倒金字塔；能量則每上一層級約剩 1/10，呈正金字塔，兩者趨勢相反。'}
]};

/* ===================== 生物篇 5 個單元全部完成 ===================== */
