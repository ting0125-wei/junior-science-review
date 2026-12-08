window.EARTH_DATA = window.EARTH_DATA || {};
var BC = 'rounded-xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-4 mb-4';
var TP = 'rounded-lg p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-300';
var IN = 'w-full rounded border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-900 px-2 py-1';

/* ================= earth1 地球的構造與組成 (p.84-86) ================= */
window.EARTH_DATA.earth1 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、固體地球的分層構造</h3>
<div class="tblwrap"><table>
<tr><th>構造</th><th>密度</th><th>厚度</th><th>組成</th><th>相關說明</th></tr>
<tr><td>地殼（外）</td><td>小</td><td>最薄</td><td><span class="cloze">岩石</span></td><td>分大陸地殼與海洋地殼；含量前五名元素：<span class="cloze">氧、矽、鋁、鐵、鈣</span>；岩石成分多為<span class="cloze">矽鋁氧化物</span></td></tr>
<tr><td>地函（中）</td><td>中</td><td>次之</td><td><span class="cloze">岩石</span></td><td>主要為<span class="cloze">橄欖岩</span>；上部地函深約 <span class="cloze">100～250 km</span> 處物質具可塑性，稱<span class="cloze">軟流圈</span></td></tr>
<tr><td>地核（內）</td><td>大</td><td>最厚</td><td><span class="cloze">金屬</span></td><td>主要為<span class="cloze">鐵、鎳</span>；分<span class="cloze">液態</span>外核（造成地球磁場）與<span class="cloze">固態</span>內核</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>地殼種類</th><th>厚度</th><th>主要組成</th><th>密度</th></tr>
<tr><td>大陸地殼</td><td>厚（<span class="cloze">30～35 km</span>）</td><td><span class="cloze">花崗岩</span></td><td>小</td></tr>
<tr><td>海洋地殼</td><td>薄（<span class="cloze">5～7 km</span>）</td><td><span class="cloze">玄武岩</span></td><td><span class="cloze">大</span>（鐵、鎂較多）</td></tr>
</table></div>
<ul class="list-disc pl-5 mt-2">
<li>地球分層構造由<span class="cloze">地震波</span>探測得知。</li>
<li><span class="cloze">岩石圈</span>：軟流圈以上部分，包含<span class="cloze">全部地殼與一部分地函</span>。</li>
</ul>
<svg viewBox="0 0 360 230" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="地球分層示意圖">
<path d="M20 210 L20 20 A190 190 0 0 1 210 210 Z" fill="#a16207"/>
<path d="M20 210 L20 32 A178 178 0 0 1 198 210 Z" fill="#fb923c"/>
<path d="M20 210 L20 50 A160 160 0 0 1 180 210 Z" fill="#fdba74"/>
<path d="M20 210 L20 110 A100 100 0 0 1 120 210 Z" fill="#facc15"/>
<path d="M20 210 L20 165 A45 45 0 0 1 65 210 Z" fill="#fef08a"/>
<path d="M20 38 A172 172 0 0 1 192 210" fill="none" stroke="#7f1d1d" stroke-width="10" stroke-dasharray="3 3"/>
<g stroke="currentColor" fill="none"><path d="M92 36 L225 25"/><path d="M130 76 L225 60"/><path d="M128 120 L225 105"/><path d="M80 150 L225 150"/><path d="M45 195 L225 190"/></g>
<g fill="currentColor" font-size="12">
<text x="228" y="28">地殼（最薄、岩石）</text><text x="228" y="63">軟流圈（紅色虛線帶）</text><text x="228" y="108">地函（岩石）</text><text x="228" y="154">外核（液態金屬）</text><text x="228" y="194">內核（固態金屬）</text>
<text x="20" y="226">軟流圈以上＝岩石圈（未依實際比例）</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、三大岩種</h3>
<div class="tblwrap"><table>
<tr><th>岩種</th><th>成因</th><th>重要岩石</th><th>分布</th></tr>
<tr><td rowspan="3">火成岩（地殼中<span class="cloze">最多</span>）</td><td rowspan="3"><span class="cloze">岩漿冷卻</span></td><td>火山岩（冷卻<span class="cloze">快</span>、結晶細）：安山岩</td><td><span class="cloze">大屯火山區、蘭嶼、綠島</span></td></tr>
<tr><td>火山岩：玄武岩</td><td><span class="cloze">澎湖群島</span>、中洋脊、冰島</td></tr>
<tr><td>深成岩（冷卻<span class="cloze">慢</span>、結晶粗）：花崗岩（<span class="cloze">長石、石英、雲母</span>）</td><td><span class="cloze">金門、馬祖</span></td></tr>
<tr><td rowspan="2">變質岩（次多）</td><td rowspan="2">高溫高壓（<span class="cloze">未熔融</span>）使礦物變質</td><td>石灰岩 → <span class="cloze">大理岩</span></td><td><span class="cloze">太魯閣</span></td></tr>
<tr><td>頁岩 → <span class="cloze">板岩、片岩</span></td><td><span class="cloze">中央山脈</span></td></tr>
<tr><td rowspan="2">沉積岩（最少，但地表<span class="cloze">最常見</span>）</td><td rowspan="2">沉積物經<span class="cloze">壓密、膠結</span>（部分含生物化石）</td><td>顆粒大→小：<span class="cloze">礫岩、砂岩、頁岩</span></td><td>臺灣西部丘陵</td></tr>
<tr><td>生物岩：<span class="cloze">石灰岩</span></td><td><span class="cloze">墾丁、柴山</span></td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、水圈與地下水</h3>
<div class="tblwrap"><table>
<tr><th>水體</th><th>百分率（％）</th></tr>
<tr><td>海水及海冰</td><td><span class="cloze">97.5</span></td></tr>
<tr><td>冰川</td><td><span class="cloze">1.74</span></td></tr>
<tr><td>地下水</td><td><span class="cloze">0.75</span></td></tr>
<tr><td>河水與湖水</td><td>0.0078</td></tr>
<tr><td>大氣中的水氣</td><td>0.0022</td></tr>
</table></div>
<p class="my-2">地下水：儲存在地下<span class="cloze">岩層孔隙和沉積物孔隙</span>中的水。</p>
<div class="tblwrap"><table>
<tr><th>名詞</th><th>說明</th></tr>
<tr><td>地下水體</td><td>地表水受<span class="cloze">重力</span>往下滲透，遇<span class="cloze">不透水層</span>向上累積而成</td></tr>
<tr><td>飽和帶</td><td>孔隙<span class="cloze">全部</span>充滿水</td></tr>
<tr><td>不飽和帶</td><td>孔隙部分有水、部分無水</td></tr>
<tr><td>透水層</td><td>孔隙大、透水性佳，可儲水：<span class="cloze">礫岩、砂岩、石灰岩</span>等</td></tr>
<tr><td>不透水層</td><td>孔隙太小，水無法穿透：<span class="cloze">頁岩、火成岩、變質岩</span>等</td></tr>
<tr><td>地下水面</td><td>飽和帶與不飽和帶的<span class="cloze">交界面</span>。掘井須達地下水面才有水，井水面即該處地下水面；與井水面、湖水面、河水面<span class="cloze">相互連通</span>；隨<span class="cloze">地形</span>起伏；雨季可能<span class="cloze">上升</span>，旱季可能下降</td></tr>
<tr><td>泉水</td><td>地下水面<span class="cloze">高於地面</span>時，地下水自動流出</td></tr>
<tr><td>流動</td><td>因水面高度差，由高壓流向低壓處；孔隙小，流動緩慢（一年約數公尺）</td></tr>
<tr><td>補注</td><td>主要來自<span class="cloze">雨水</span></td></tr>
<tr><td>超抽</td><td>岩層缺少水支撐而被壓密 → <span class="cloze">地層下陷</span>，影響儲水、防洪，甚而地下水<span class="cloze">鹹化</span>、海水倒灌</td></tr>
</table></div>
<h4 class="font-bold mt-3">水井與自流井（砂岩層夾在兩頁岩層間，形成受壓地下水）</h4>
<div class="tblwrap"><table>
<tr><th>代號（講義圖）</th><th>類型</th><th>位置特徵</th></tr>
<tr><td>甲</td><td>普通水井</td><td>鑿至一般地下水面</td></tr>
<tr><td>乙</td><td>受壓水井</td><td>鑿穿上方頁岩，井口<span class="cloze">高於</span>受壓地下水面，水上升但不噴出</td></tr>
<tr><td>丙</td><td>枯井</td><td>未鑿到含水的砂岩層</td></tr>
<tr><td>丁</td><td><span class="cloze">自流井</span></td><td>鑿到受壓含水層，且井口<span class="cloze">低於</span>受壓地下水面，水自動噴出</td></tr>
</table></div>
<h4 class="font-bold mt-3">水循環</h4>
<div class="tblwrap"><table>
<tr><th>步驟</th><th>狀態</th><th>能量</th><th>說明</th></tr>
<tr><td>蒸發</td><td>液態水 → 水氣</td><td><span class="cloze">吸熱</span></td><td>任何溫度皆可進行</td></tr>
<tr><td>凝結</td><td>水氣 → 水滴、冰晶</td><td><span class="cloze">放熱</span></td><td>成雲而產生天氣現象</td></tr>
<tr><td>降水</td><td>雨、雪、冰雹</td><td><span class="cloze">位能 → 動能</span></td><td>分配水資源、改變地貌</td></tr>
</table></div>
<p class="mt-2">水循環<span class="cloze">沒有起點也沒有終點</span>；水以氣、液、固三態參與；可<span class="cloze">平衡地表能量分布</span>，降低地面與高空、高低緯度間的溫差。</p>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、大氣的垂直結構</h3>
<div class="tblwrap"><table>
<tr><th>高度</th><th>分層</th><th>高度增加時溫度</th><th>特性</th></tr>
<tr><td>80 km 以上</td><td>增溫層（熱氣層）</td><td><span class="cloze">漸增</span></td><td>游離氣體影響<span class="cloze">無線電通訊</span>；人造衛星、太空站飛行；<span class="cloze">極光</span>、流星</td></tr>
<tr><td>50～80 km</td><td>中氣層</td><td><span class="cloze">漸減</span></td><td>層頂為大氣圈<span class="cloze">最低溫</span>處</td></tr>
<tr><td>10～50 km</td><td>平流層</td><td><span class="cloze">漸增</span></td><td>空氣水平流動，層底適合長程客機；<span class="cloze">20～30 km</span> 為臭氧層，吸收<span class="cloze">紫外線</span></td></tr>
<tr><td>0～10 km</td><td>對流層</td><td><span class="cloze">漸減</span></td><td>吸收地表<span class="cloze">紅外線</span>（溫室效應），對流明顯；富含水氣、有天氣現象；絕大部分生物分布於此</td></tr>
</table></div>
<svg viewBox="0 0 360 260" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="大氣分層與溫度曲線">
<rect x="40" y="10" width="300" height="60" fill="#6366f1" opacity=".30"/>
<rect x="40" y="70" width="300" height="55" fill="#3b82f6" opacity=".24"/>
<rect x="40" y="125" width="300" height="75" fill="#0ea5e9" opacity=".18"/>
<rect x="40" y="200" width="300" height="35" fill="#38bdf8" opacity=".10"/>
<polyline points="270,235 130,200 245,125 95,70 300,12" fill="none" stroke="#ef4444" stroke-width="3"/>
<rect x="150" y="150" width="90" height="25" fill="#a855f7" opacity=".3"/>
<g fill="currentColor" font-size="12">
<text x="48" y="30">增溫層 ↗</text><text x="260" y="100">中氣層 ↘</text><text x="48" y="145">平流層 ↗</text><text x="48" y="222">對流層 ↘</text><text x="163" y="167">臭氧層</text>
<text x="8" y="74">80</text><text x="8" y="129">50</text><text x="8" y="204">10</text><text x="14" y="239">0</text><text x="4" y="18">km</text>
<text x="40" y="253">紅線：氣溫（左低右高，示意）</text></g>
</svg>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>岩石圈 ≠ 地殼</b>：岩石圈＝全部地殼＋部分上部地函。</div>
<div class="${TP}"><b>軟流圈不是液態岩漿海</b>：位於上部地函，部分熔融、具可塑性。液態的是<b>外核</b>。</div>
<div class="${TP}"><b>地函是岩石，地核才是金屬</b>。</div>
<div class="${TP}"><b>大陸地殼厚但密度小；海洋地殼薄但密度大</b>。</div>
<div class="${TP}"><b>最多 vs 最常見</b>：地殼中火成岩最多；地表最常見的是沉積岩。</div>
<div class="${TP}"><b>石灰岩的身分</b>：生物遺骸堆積的石灰岩屬沉積岩；變質後成大理岩。</div>
<div class="${TP}"><b>變質作用沒有熔融</b>：若熔融再冷卻，就是火成岩。</div>
<div class="${TP}"><b>地下水面不是水平面</b>：會隨地形起伏，並隨雨季、旱季升降。</div>
<div class="${TP}"><b>淡水排序</b>：冰川 &gt; 地下水 &gt; 河湖水 &gt; 大氣水氣。</div>
<div class="${TP}"><b>大氣溫度由下而上：減、增、減、增</b>。分層依據是溫度變化。</div>
<div class="${TP}"><b>最低溫在中氣層頂</b>，不是大氣最高處。臭氧層在平流層內。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">三大岩種快速查詢</h3>
<select data-rock class="${IN}"></select>
<div data-rock-out class="mt-2 ${TP}" aria-live="polite"></div>
</div>
<div class="${BC}">
<h3 class="font-bold mb-2">大氣分層高度查詢</h3>
<label class="block">高度：<b data-alt-val>5</b> km
<input data-alt type="range" min="0" max="120" value="5" class="w-full"></label>
<div data-alt-out class="mt-2 ${TP}" aria-live="polite"></div>
</div>`,

labInit: function (root) {
  var rocks = [
    ['安山岩','火成岩（火山岩）','岩漿冷卻快，結晶細','大屯火山區、蘭嶼、綠島'],
    ['玄武岩','火成岩（火山岩）','岩漿冷卻快，結晶細','澎湖群島、中洋脊、冰島'],
    ['花崗岩','火成岩（深成岩）','冷卻慢，結晶粗；含長石、石英、雲母','金門、馬祖'],
    ['大理岩','變質岩','由石灰岩變質','太魯閣'],
    ['板岩、片岩','變質岩','由頁岩變質','中央山脈'],
    ['礫岩、砂岩、頁岩','沉積岩','沉積物壓密膠結，顆粒由大到小','臺灣西部丘陵'],
    ['石灰岩','沉積岩（生物岩）','生物遺骸等堆積膠結','墾丁、柴山']
  ];
  var sel = root.querySelector('[data-rock]'), rOut = root.querySelector('[data-rock-out]');
  sel.innerHTML = rocks.map(function (r, i) { return '<option value="' + i + '">' + r[0] + '</option>'; }).join('');
  sel.onchange = function () {
    var r = rocks[+sel.value];
    rOut.innerHTML = '<b>' + r[0] + '</b><br>岩種：' + r[1] + '<br>成因：' + r[2] + '<br>分布：' + r[3];
  };
  sel.onchange();
  var alt = root.querySelector('[data-alt]'), val = root.querySelector('[data-alt-val]'), aOut = root.querySelector('[data-alt-out]');
  alt.oninput = function () {
    var h = +alt.value, t;
    if (h < 10) t = '<b>對流層</b>：越高越冷；對流旺盛、有天氣現象。';
    else if (h < 50) t = '<b>平流層</b>：越高越熱；空氣水平流動。' + (h >= 20 && h <= 30 ? '<br>目前位於臭氧層，吸收紫外線。' : '');
    else if (h < 80) t = '<b>中氣層</b>：越高越冷；層頂為大氣最低溫。';
    else t = '<b>增溫層</b>：越高越熱；極光、游離氣體、人造衛星。';
    val.textContent = h;
    aOut.innerHTML = t;
  };
  alt.oninput();
},

questions: [
{ id:'earth1-1', src:'模擬會考', q:'關於「岩石圈」的敘述，下列何者正確？', img:'', opts:['就是地殼','包含全部地殼與部分上部地函','位於軟流圈下方','主要由鐵、鎳組成'], ans:1, exp:'岩石圈位於軟流圈之上，包含全部地殼與部分上部地函。' },
{ id:'earth1-2', src:'模擬會考', q:'小明撿到一塊礦物結晶顆粒粗大、含長石、石英與雲母的岩石。此岩石最可能的名稱與成因為何？', img:'', opts:['玄武岩，岩漿快速冷卻','大理岩，石灰岩變質','花崗岩，岩漿在地下緩慢冷卻','砂岩，沉積物壓密膠結'], ans:2, exp:'結晶粗代表冷卻慢，為深成岩；長石、石英、雲母是花崗岩的組成礦物。' },
{ id:'earth1-3', src:'模擬會考', q:'某沿海地區長期超抽地下水，最可能造成下列何種結果？', img:'', opts:['地下水面上升','地層下陷與海水倒灌','岩層孔隙變大、儲水量增加','地下水鹽度降低'], ans:1, exp:'岩層失去水的支撐而壓密，造成地層下陷，並可能引發海水倒灌與地下水鹹化。' },
{ id:'earth1-4', src:'模擬會考', q:'探空氣球從地面上升到 40 公里高空，沿途氣溫的變化最可能為何？', img:'', opts:['一直下降','一直上升','先下降後上升','先上升後下降'], ans:2, exp:'對流層（約 0～10 km）越高越冷，進入平流層（約 10～50 km）後越高越熱。' },
{ id:'earth1-5', src:'模擬會考', q:'地球上的淡水中，下列何者所占比例最高？', img:'', opts:['冰川','地下水','河水與湖水','大氣中的水氣'], ans:0, exp:'冰川約占全部水體 1.74%，高於地下水的 0.75%。' },
{ id:'earth1-6', src:'模擬會考', q:'一口井鑿穿不透水層到達受壓含水層，井水自動噴出。其必要條件為何？', img:'', opts:['井口低於受壓地下水面','井口高於受壓地下水面','含水層由頁岩組成','井底位於不飽和帶'], ans:0, exp:'井口低於受壓地下水面時，水壓足以使水自行噴出，即自流井。' }
]
};

/* ================= earth2 板塊構造與運動 (p.86-89) ================= */
window.EARTH_DATA.earth2 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、大陸漂移與海底擴張</h3>
<div class="tblwrap"><table>
<tr><th>學說</th><th>大陸漂移</th><th>海底擴張</th></tr>
<tr><td>倡導者</td><td>德國<span class="cloze">韋格納</span>（1912）</td><td>美國<span class="cloze">海斯</span>（1962）</td></tr>
<tr><td>內容</td><td>兩億多年前各陸塊聚在一起，稱<span class="cloze">盤古大陸</span>，後漂移至今日位置</td><td>岩漿從大西洋<span class="cloze">中洋脊</span>裂谷湧出，形成新海洋地殼並向兩側推移</td></tr>
<tr><td>證據</td><td>①南美東岸與非洲西岸海岸線<span class="cloze">吻合</span><br>②各大陸有相同<span class="cloze">陸生生物化石</span><br>③<span class="cloze">古冰川</span>遺跡</td><td>海洋地殼年齡以中洋脊為中心<span class="cloze">對稱</span>分布；離中洋脊越遠越<span class="cloze">老</span>，沉積物也越<span class="cloze">多</span></td></tr>
<tr><td>缺失</td><td>無法解釋<span class="cloze">動力來源</span></td><td>①擴張力量不足以推動大陸地殼<br>②推論有海溝消耗地殼，但缺觀測證據</td></tr>
<tr><td>圖示重點</td><td>2 億年前 → 6500 萬年前 → 現在，陸塊逐漸分離</td><td>地殼向上撓曲 → 裂谷 → 海洋形成 → 中洋脊與海洋地殼</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、認識板塊</h3>
<div class="tblwrap"><table>
<tr><th>名詞</th><th>說明</th></tr>
<tr><td>軟流圈</td><td>地表下約 <span class="cloze">100～250 km</span> 的上部地函，<span class="cloze">部分熔融</span>、具可塑性</td></tr>
<tr><td>岩石圈</td><td>軟流圈之上，厚約 <span class="cloze">100 km</span>，含整個地殼與部分上部地函；剛性，分裂成<span class="cloze">七大</span>板塊與二十多個小板塊</td></tr>
<tr><td>板塊學說</td><td>①綜合大陸漂移與海底擴張並補其不足<br>②板塊是分裂的岩石圈塊體<br>③板塊浮於軟流圈上，由<span class="cloze">地函熱對流</span>帶動<br>④邊界分<span class="cloze">張裂、聚合、錯動</span>三類，地質活動常見於邊界<br>⑤邊界與<span class="cloze">火山帶、地震帶</span>幾乎一致，與海岸線、國界無關<br>⑥多數大板塊含大陸與海洋地殼；例外：<span class="cloze">太平洋板塊</span>僅有海洋地殼</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、三種板塊邊界</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>張裂性</th><th>聚合性</th><th>錯動性</th></tr>
<tr><td>運動</td><td>反向遠離</td><td>相向靠近（碰撞或隱沒）</td><td>水平錯動</td></tr>
<tr><td>熱對流</td><td><span class="cloze">向上</span></td><td><span class="cloze">向下</span></td><td>—</td></tr>
<tr><td>作用力</td><td><span class="cloze">張力</span></td><td><span class="cloze">壓力</span></td><td><span class="cloze">剪力</span></td></tr>
<tr><td>火成岩</td><td><span class="cloze">玄武岩</span></td><td><span class="cloze">安山岩、花崗岩</span></td><td>無</td></tr>
<tr><td>地質特徵</td><td>裂谷、中洋脊</td><td>褶皺山脈、火山島弧、海溝</td><td><span class="cloze">轉形斷層</span>（中洋脊處的平移斷層）</td></tr>
<tr><td>地殼消長</td><td>新生</td><td>舊地殼隱沒</td><td>不增不減</td></tr>
<tr><td>地質構造</td><td><span class="cloze">正斷層</span></td><td><span class="cloze">逆斷層</span>、褶皺</td><td><span class="cloze">平移斷層</span></td></tr>
<tr><td>地震</td><td>淺源</td><td><span class="cloze">淺、中、深源</span>（沿隱沒帶深度排列）</td><td>淺源</td></tr>
<tr><td>變質作用</td><td>無</td><td><span class="cloze">有</span></td><td>—</td></tr>
<tr><td>實例</td><td>中洋脊、<span class="cloze">東非裂谷</span>、冰島</td><td>喜馬拉雅山（歐亞、印澳）、臺灣（歐亞、菲律賓海）、安地斯山脈（南美洲、納茲卡）、馬里亞納海溝（太平洋、菲律賓海）</td><td>美國<span class="cloze">聖安地列斯斷層</span></td></tr>
</table></div>
<svg viewBox="0 0 360 140" class="w-full max-w-lg mx-auto mt-3" role="img" aria-label="三種板塊邊界">
<g fill="#a8a29e"><rect x="5" y="55" width="50" height="35"/><rect x="65" y="55" width="50" height="35"/><polygon points="125,55 185,55 215,100 200,112 175,90 125,90"/><polygon points="182,55 235,55 235,90 205,90"/><polygon points="250,45 345,45 330,68 235,68"/><polygon points="235,74 330,74 315,97 220,97"/></g>
<polygon points="45,115 60,60 75,115" fill="#ef4444"/>
<g fill="currentColor" font-size="13" text-anchor="middle">
<text x="30" y="48">←</text><text x="90" y="48">→</text><text x="145" y="48">→</text><text x="215" y="48">←</text><text x="290" y="38">→</text><text x="270" y="115">←</text>
<text x="60" y="135">張裂：中洋脊</text><text x="180" y="135">聚合：隱沒</text><text x="295" y="135">錯動（俯視）</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、臺灣的板塊構造</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>內容</th></tr>
<tr><td>形成</td><td>約 <span class="cloze">600 萬年前</span>，歐亞板塊與菲律賓海板塊碰撞推擠而成</td></tr>
<tr><td>界線</td><td><span class="cloze">花東縱谷</span>：西為歐亞板塊，東為菲律賓海板塊（聚合性）</td></tr>
<tr><td>臺灣本島</td><td>歐亞板塊向<span class="cloze">東</span>隱沒至菲律賓海板塊下；造山形成由歐亞大陸地殼物質組成的<span class="cloze">中央山脈</span></td></tr>
<tr><td>東側</td><td>①菲律賓海板塊每年約 <span class="cloze">7～8 公分</span>向<span class="cloze">西北</span>移動<br>②向西推擠，由其上的沉積物、火山物質及部分海洋地殼物質組成<span class="cloze">海岸山脈</span><br>③向<span class="cloze">北</span>隱沒到歐亞板塊下，產生<span class="cloze">琉球海溝</span>；熔融的岩漿噴發形成安山岩：陽明山、龜山島、琉球島弧</td></tr>
<tr><td>南側</td><td>歐亞板塊向<span class="cloze">東</span>隱沒，產生<span class="cloze">馬尼拉海溝</span>；安山岩：綠島、蘭嶼、呂宋島弧</td></tr>
<tr><td>影響</td><td>島嶼不斷抬升、侵蝕加速，中央山脈露出傾斜彎曲的變質岩（大理岩、板岩、片岩）</td></tr>
<tr><td>地震深度</td><td>主要發生在隱沒帶。南部及南方外海：<span class="cloze">由西向東</span>漸深；宜蘭外海：<span class="cloze">由南向北</span>漸深</td></tr>
</table></div>
<svg viewBox="0 0 360 330" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="臺灣板塊剖面示意圖">
<polygon points="10,60 130,60 235,105 220,120 120,85 10,85" fill="#fb923c" opacity=".75"/>
<polygon points="190,60 350,60 350,95 232,95" fill="#a78bfa" opacity=".75"/>
<polygon points="95,60 145,20 190,60" fill="#65a30d"/><polygon points="200,60 220,38 245,60" fill="#16a34a"/>
<polygon points="10,170 95,170 115,185 135,170 160,170 245,225 230,240 140,195 10,195" fill="#fb923c" opacity=".75"/>
<polygon points="135,170 350,170 350,195 175,195" fill="#a78bfa" opacity=".75"/>
<polygon points="225,170 245,140 265,170" fill="#ef4444"/>
<polygon points="10,270 120,270 140,287 160,270 185,270 275,315 262,328 165,295 10,295" fill="#a78bfa" opacity=".75"/>
<polygon points="160,270 350,270 350,295 205,295" fill="#fb923c" opacity=".75"/>
<polygon points="255,270 275,240 295,270" fill="#ef4444"/>
<g fill="currentColor" font-size="11">
<text x="10" y="14">①本島：西 → 東</text><text x="118" y="16">中央山脈</text><text x="215" y="30">海岸山脈</text><text x="182" y="75">↑花東縱谷</text><text x="30" y="77">歐亞板塊 →</text><text x="265" y="82">← 菲律賓海板塊</text>
<text x="10" y="140">②南方外海：西 → 東</text><text x="80" y="162">馬尼拉海溝</text><text x="250" y="148">蘭嶼、綠島</text><text x="30" y="187">歐亞板塊 →</text><text x="260" y="187">菲律賓海板塊</text>
<text x="10" y="235">③東北外海：南 → 北</text><text x="110" y="262">琉球海溝</text><text x="275" y="245">琉球島弧</text><text x="20" y="287">菲律賓海板塊 →</text><text x="270" y="287">歐亞板塊</text></g>
</svg>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>板塊 ≠ 地殼</b>：板塊是岩石圈（地殼＋部分上部地函）。</div>
<div class="${TP}"><b>板塊邊界 ≠ 海岸線或國界</b>。</div>
<div class="${TP}"><b>太平洋板塊沒有大陸地殼</b>。</div>
<div class="${TP}"><b>中洋脊處年齡最輕、沉積物最少</b>；離越遠越老、越厚。</div>
<div class="${TP}"><b>冰島是張裂，臺灣是聚合</b>。轉形斷層屬錯動性，地殼不增不減。</div>
<div class="${TP}"><b>只有聚合性邊界常見深源地震</b>。</div>
<div class="${TP}"><b>中央山脈來自歐亞板塊物質；海岸山脈來自菲律賓海板塊物質</b>。</div>
<div class="${TP}"><b>隱沒方向</b>：南邊是歐亞向東隱沒（馬尼拉海溝）；東北邊是菲律賓海向北隱沒（琉球海溝）。兩者相反，常考。</div>
<div class="${TP}"><b>安山岩火山島 vs 玄武岩</b>：蘭嶼、綠島、龜山島是安山岩；澎湖是玄武岩。</div>
<div class="${TP}"><b>韋格納缺動力、海斯補擴張</b>；板塊學說以地函熱對流解釋動力。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">板塊邊界模擬器</h3>
<div class="flex flex-wrap gap-2 mb-3">
<button type="button" data-type="0" class="${TP}">張裂性</button>
<button type="button" data-type="1" class="${TP}">聚合性</button>
<button type="button" data-type="2" class="${TP}">錯動性</button>
</div>
<label class="block">拖曳讓板塊移動<input data-move type="range" min="0" max="30" value="0" class="w-full"></label>
<svg viewBox="0 0 300 120" class="w-full max-w-md mx-auto" role="img" aria-label="板塊移動動畫">
<rect data-a x="50" y="40" width="100" height="40" fill="#fb923c"/>
<rect data-b x="150" y="40" width="100" height="40" fill="#a78bfa"/>
<text data-cap x="150" y="110" text-anchor="middle" font-size="13" fill="currentColor"></text>
</svg>
<div data-info class="mt-2 ${TP}" aria-live="polite"></div>
</div>`,

labInit: function (root) {
  var data = [
    ['張裂性','熱對流向上、張力','正斷層、裂谷、中洋脊','玄武岩','淺源','新生地殼','東非裂谷、冰島'],
    ['聚合性','熱對流向下、壓力','逆斷層、褶皺山脈、海溝、火山島弧','安山岩、花崗岩','淺、中、深源','舊地殼隱沒','臺灣、喜馬拉雅山'],
    ['錯動性','水平錯動、剪力','平移斷層（轉形斷層）','無','淺源','不增不減','聖安地列斯斷層']
  ];
  var cur = 0;
  var a = root.querySelector('[data-a]'), b = root.querySelector('[data-b]'), s = root.querySelector('[data-move]');
  var cap = root.querySelector('[data-cap]'), info = root.querySelector('[data-info]');
  var btns = root.querySelectorAll('[data-type]');
  function draw() {
    var m = +s.value, d = data[cur];
    var ax = 50, bx = 150, ay = 40, by = 40;
    if (cur === 0) { ax -= m; bx += m; }
    if (cur === 1) { ax += m; bx -= m / 2; by += m; }
    if (cur === 2) { ay -= m * 0.8; by += m * 0.8; }
    a.setAttribute('x', ax); a.setAttribute('y', ay);
    b.setAttribute('x', bx); b.setAttribute('y', by);
    cap.textContent = ['← 遠離 →', '→ 靠近 ←（右側隱沒）', '俯視：兩側反向平移'][cur];
    info.innerHTML = '<b>' + d[0] + '</b>（' + d[1] + '）<br>特徵：' + d[2] + '<br>火成岩：' + d[3] + '<br>地震：' + d[4] + '<br>地殼：' + d[5] + '<br>實例：' + d[6];
    btns.forEach(function (x) { x.setAttribute('aria-pressed', +x.dataset.type === cur); x.style.fontWeight = +x.dataset.type === cur ? 'bold' : 'normal'; });
  }
  btns.forEach(function (x) { x.onclick = function () { cur = +x.dataset.type; s.value = 0; draw(); }; });
  s.oninput = draw;
  draw();
},

questions: [
{ id:'earth2-1', src:'模擬會考', q:'韋格納的大陸漂移學說當時未被廣泛接受，主要原因為何？', img:'', opts:['缺乏任何化石證據','無法解釋大陸移動的動力來源','各大陸海岸線完全無法拼合','中洋脊兩側地殼年齡不對稱'], ans:1, exp:'韋格納提出海岸線、化石、古冰川等證據，但無法說明動力來源。' },
{ id:'earth2-2', src:'模擬會考', q:'中洋脊兩側有甲、乙兩處海底，甲距中洋脊 100 公里，乙距 800 公里。若兩側擴張情形相同，下列何者正確？', img:'', opts:['甲的地殼較老','乙的沉積物較薄','乙的地殼較老且沉積物較厚','兩處地殼年齡相同'], ans:2, exp:'離中洋脊越遠，海洋地殼越老，累積的沉積物越多。' },
{ id:'earth2-3', src:'模擬會考', q:'某板塊邊界有海溝、火山島弧，且震源深度由淺到深排列。此處最可能為何？', img:'', opts:['張裂性邊界','錯動性邊界','聚合性邊界','板塊內部'], ans:2, exp:'海溝、島弧與淺至深源地震是隱沒帶特徵。' },
{ id:'earth2-4', src:'模擬會考', q:'關於臺灣的板塊構造，下列何者正確？', img:'', opts:['花東縱谷以西屬菲律賓海板塊','海岸山脈主要由歐亞板塊大陸地殼物質組成','臺灣位於張裂性邊界','中央山脈主要由歐亞板塊的物質組成'], ans:3, exp:'中央山脈由歐亞板塊物質組成；花東縱谷以西屬歐亞板塊。' },
{ id:'earth2-5', src:'模擬會考', q:'宜蘭外海的地震，震源深度大致由南向北漸增。主要原因為何？', img:'', opts:['歐亞板塊向南隱沒','菲律賓海板塊向北隱沒到歐亞板塊之下','歐亞板塊向東隱沒到菲律賓海板塊之下','兩板塊在此反向遠離'], ans:1, exp:'菲律賓海板塊在琉球海溝向北隱沒，震源沿隱沒帶向北加深。' },
{ id:'earth2-6', src:'模擬會考', q:'下列哪一個板塊僅含海洋地殼？', img:'', opts:['歐亞板塊','太平洋板塊','非洲板塊','北美洲板塊'], ans:1, exp:'依國中課程，太平洋板塊是僅含海洋地殼的大板塊。' }
]
};

/* ================= earth3 地質作用與地表變化 (p.89-93) ================= */
window.EARTH_DATA.earth3 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、內營力作用</h3>
<div class="tblwrap"><table>
<tr><th>類型</th><th>說明</th></tr>
<tr><td>火山作用</td><td>地熱或放射性元素衰變使岩石熔融為岩漿</td></tr>
<tr><td>造山運動</td><td>岩層受碰撞、擠壓形成巨大山脈</td></tr>
<tr><td>褶皺</td><td>地底深處岩層未熔融但<span class="cloze">具可塑性</span>，受壓力或剪力使水平地層呈波狀</td></tr>
<tr><td>背斜</td><td>兩翼由軸向兩側<span class="cloze">下方</span>展開；越中心岩層越<span class="cloze">老</span></td></tr>
<tr><td>向斜</td><td>兩翼由軸向兩側<span class="cloze">上方</span>展開；越中心岩層越<span class="cloze">新</span></td></tr>
<tr><td>斷層</td><td>地溫低、可塑性不足的岩層受力斷裂並<span class="cloze">沿斷裂面滑動</span></td></tr>
<tr><td>正斷層</td><td><span class="cloze">張力</span>，上盤相對<span class="cloze">下移</span></td></tr>
<tr><td>逆斷層</td><td><span class="cloze">壓力</span>，上盤相對<span class="cloze">上移</span></td></tr>
<tr><td>平移斷層</td><td><span class="cloze">剪力</span>；對面岩層左移為左移斷層，右移為右移斷層</td></tr>
<tr><td>節理</td><td>岩石受力沿脆弱面破裂，但<span class="cloze">沒有相對移動</span>；如豆腐岩平行節理、玄武岩柱狀節理</td></tr>
</table></div>
<svg viewBox="0 0 360 140" class="w-full max-w-lg mx-auto mt-3" role="img" aria-label="正斷層與逆斷層">
<polygon points="10,30 65,30 115,100 10,100" fill="#d6a76c"/><polygon points="70,55 160,55 160,125 120,125" fill="#b45309"/>
<polygon points="200,55 255,55 305,125 200,125" fill="#d6a76c"/><polygon points="260,30 350,30 350,100 310,100" fill="#b45309"/>
<g fill="currentColor" font-size="12" text-anchor="middle">
<text x="45" y="70">下盤</text><text x="128" y="85">上盤 ↓</text><text x="235" y="95">下盤</text><text x="318" y="68">上盤 ↑</text>
<text x="85" y="138">正斷層（← 張力 →）</text><text x="275" y="138">逆斷層（→ 壓力 ←）</text></g>
</svg>
<h4 class="font-bold mt-3">順向坡與逆向坡</h4>
<p>褶皺岩層抬升後經風化侵蝕形成斜坡。岩層傾斜方向與坡面<span class="cloze">同向</span>為順向坡，<span class="cloze">反向</span>為逆向坡。</p>
<svg viewBox="0 0 300 145" class="w-full max-w-sm mx-auto" role="img" aria-label="順向坡與逆向坡">
<polygon points="20,120 150,30 280,120" fill="#d6a76c"/>
<g stroke="#78350f" stroke-width="3"><path d="M132 43 L244 120"/><path d="M114 55 L208 120"/><path d="M96 68 L172 120"/></g>
<g fill="currentColor" font-size="13"><text x="10" y="60">逆向坡</text><text x="225" y="60">順向坡</text><text x="80" y="138">棕線：岩層層面</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、地震</h3>
<p>成因：①<span class="cloze">斷層</span>（最主要）②火山活動 ③核爆</p>
<div class="tblwrap"><table>
<tr><th>名詞</th><th>意義</th></tr>
<tr><td>震源</td><td>地下發生斷層的地方</td></tr>
<tr><td>震央</td><td>震源<span class="cloze">垂直投影到地表</span>的位置</td></tr>
<tr><td>震源深度</td><td>震源到震央的垂直距離。講義分類：淺源 &lt;30 km、中源 30～70 km、深源 &gt;70 km（各資料分類不同，請以學校課本為準）</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>項目</th><th>震度（地震強度）</th><th>地震規模</th></tr>
<tr><td>意義</td><td>地表受震的<span class="cloze">搖晃與破壞程度</span></td><td>震源<span class="cloze">釋出能量</span>多寡</td></tr>
<tr><td>單位</td><td><span class="cloze">級</span></td><td><span class="cloze">無</span></td></tr>
<tr><td>數值</td><td>0～7 級；2020 年起 5、6 級分弱、強，共 <span class="cloze">10 級</span>（講義所列 8 級為舊制）</td><td>表示到小數第一位</td></tr>
<tr><td>測量值</td><td>一般離震央越遠越<span class="cloze">小</span></td><td>同一地震各地<span class="cloze">相同</span></td></tr>
<tr><td>分類</td><td>0 級無感；1～7 級有感</td><td>小 &lt;5.0；中 5.0～7.0；大 &gt;7.0</td></tr>
</table></div>
<ul class="list-disc pl-5 mt-2">
<li>臺灣受兩板塊擠壓，有多條南北向<span class="cloze">逆斷層</span>帶，地震頻繁。</li>
<li>921 大地震：<span class="cloze">車籠埔斷層</span>引發，規模 <span class="cloze">7.3</span>，震央在南投集集，淺源地震。</li>
</ul>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、外營力作用</h3>
<p><span class="cloze">風化</span>：使岩石破碎、疏鬆，顆粒變小，最終成土壤。</p>
<div class="tblwrap"><table>
<tr><th>項目</th><th>物理風化</th><th>化學風化</th></tr>
<tr><td>意義</td><td>受力崩解</td><td>受化學作用分解</td></tr>
<tr><td>本質</td><td><span class="cloze">不變</span></td><td><span class="cloze">改變</span></td></tr>
<tr><td>種類</td><td>熱脹冷縮、冰凍、生物作用</td><td>氧化、溶解、生物作用</td></tr>
<tr><td>比較</td><td>較快；寒冷乾燥區</td><td>較緩慢；溫暖潮濕區</td></tr>
</table></div>
<p class="mt-2"><span class="cloze">侵蝕</span>：風化後的岩屑受力離開母岩。最終侵蝕基準面為<span class="cloze">海平面</span>，暫時基準面為湖泊、水庫水面；基準面以上以侵蝕為主，以下以沉積為主。差異侵蝕：抗蝕力<span class="cloze">砂岩 &gt; 頁岩</span>，砂頁互層時砂岩凸、頁岩凹。</p>
<div class="tblwrap"><table>
<tr><th>流水侵蝕（最主要）</th><th>地點</th><th>主因</th><th>結果</th></tr>
<tr><td>向源侵蝕</td><td>發源地</td><td>土石崩落</td><td>河道<span class="cloze">加長</span></td></tr>
<tr><td>向下侵蝕</td><td>上游</td><td>流速快</td><td>河道加深、<span class="cloze">V 型谷</span></td></tr>
<tr><td>側向侵蝕</td><td>中下游</td><td>水量大</td><td>河道<span class="cloze">加寬</span></td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>其他營力</th><th>侵蝕地形</th></tr>
<tr><td>風</td><td>風稜石、礫漠</td></tr>
<tr><td>海浪</td><td>海蝕崖 → 海蝕洞 → 海蝕平臺 → 海階；岬角海蝕崖 → 海拱 → 海蝕柱</td></tr>
<tr><td>冰川</td><td><span class="cloze">U 型谷</span>、擦痕</td></tr>
</table></div>
<ul class="list-disc pl-5 mt-2">
<li><span class="cloze">搬運</span>：岩屑移到他處；滾動、碰撞、摩擦使顆粒變小變圓滑（如中下游鵝卵石）。</li>
<li><span class="cloze">沉積</span>：搬運力減弱或消失時堆積；海底是最終沉積處。淘選度最佳：<span class="cloze">風</span>；最差：<span class="cloze">冰川</span>。</li>
</ul>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、曲流、河道與海岸線平衡</h3>
<div class="tblwrap"><table>
<tr><th>曲流位置</th><th>流速</th><th>主要作用</th></tr>
<tr><td>甲（內側、凸岸）</td><td>慢</td><td><span class="cloze">沉積</span></td></tr>
<tr><td>乙（外側、凹岸）</td><td>快</td><td><span class="cloze">侵蝕</span></td></tr>
</table></div>
<p>結果：彎曲程度<span class="cloze">越來越大</span>。</p>
<svg viewBox="0 0 260 170" class="w-full max-w-xs mx-auto" role="img" aria-label="曲流">
<path d="M70 160 C70 120 180 120 180 85 C180 50 70 50 70 10" fill="none" stroke="#38bdf8" stroke-width="30"/>
<g fill="currentColor" font-size="13"><text x="115" y="90">甲 沉積</text><text x="200" y="90">乙 侵蝕</text><text x="95" y="165">↑ 水流方向</text></g>
</svg>
<p class="mt-2"><b>河道平衡</b>：長期（數十萬年）侵蝕、搬運、沉積將凸處削平、凹處填平。河道採砂石會<span class="cloze">加速上游侵蝕</span>，易使橋墩裸露。</p>
<p><b>海岸線平衡</b>：河流或沿岸流帶來沉積物；海浪或沿岸流帶走沉積物。</p>
<div class="tblwrap"><table>
<tr><th>比較</th><th>海岸線移向</th><th>陸地面積</th><th>說明</th></tr>
<tr><td>沉積 &gt; 侵蝕</td><td><span class="cloze">海洋</span></td><td>增加</td><td>海埔新生地</td></tr>
<tr><td>沉積 ＝ 侵蝕</td><td>不變</td><td>不變</td><td>海岸線平衡</td></tr>
<tr><td>沉積 &lt; 侵蝕</td><td><span class="cloze">陸地</span></td><td>減少</td><td>興建水庫、攔沙壩的後果</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">五、山崩與土石流</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>山崩</th><th>土石流</th></tr>
<tr><td>定義</td><td>岩層或土石下滑力<span class="cloze">大於摩擦力</span>時快速崩落</td><td>泥沙礫石<span class="cloze">與水混合</span>後受重力沿坡地向下流動</td></tr>
<tr><td>原因</td><td>①<span class="cloze">雨水</span>（影響最大：增重、減摩擦）②順向坡 ③地形陡峭 ④坡頂負荷過重 ⑤地震 ⑥過度開發或移除坡腳</td><td>①大量厚層疏鬆沉積物 ②坡度 <span class="cloze">15～30 度</span>（太陡不易堆積）；需充足水量</td></tr>
<tr><td>防治</td><td>暢通排水、強化擋土牆</td><td>森林保育、水土保持</td></tr>
<tr><td>圖示重點</td><td colspan="2">順向坡的坡腳挖除、坡頂填土加重、出現裂縫，容易沿層面下滑</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">六、臺灣常見地形</h3>
<div class="tblwrap"><table>
<tr><th>火山群</th><th>岩漿</th><th>黏性</th><th>火成岩</th><th>地形</th></tr>
<tr><td>大屯火山群</td><td>不易流動</td><td>大</td><td><span class="cloze">安山岩</span></td><td><span class="cloze">圓錐狀火山</span></td></tr>
<tr><td>澎湖群島</td><td>容易流動</td><td>小</td><td><span class="cloze">玄武岩</span></td><td><span class="cloze">熔岩臺地</span></td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>地形</th><th>成因</th></tr>
<tr><td>太魯閣峽谷</td><td>堅硬緻密的<span class="cloze">大理岩</span>隨地殼抬升，加上<span class="cloze">立霧溪</span>侵蝕</td></tr>
<tr><td>大漢溪河階</td><td>地殼抬升使河流向下侵蝕，舊河床高於新河床</td></tr>
<tr><td>清水斷崖</td><td>斷層線通過堅硬的大理岩，形成筆直斷崖</td></tr>
<tr><td>野柳單面山</td><td>砂頁岩互層的<span class="cloze">差異侵蝕</span></td></tr>
<tr><td>和平溪、立霧溪礫石三角洲</td><td>東部河川短促，礫石未磨碎即到出海口</td></tr>
<tr><td>跳石海岸礫灘</td><td>海岸山壁崩落岩塊，未經河流搬運，直接堆積並受海浪侵蝕</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">七、地層紀錄地質事件</h3>
<div class="tblwrap"><table>
<tr><th>剖面（由下往上）</th><th>海平面</th><th>地質事件</th></tr>
<tr><td>礫岩 → 砂岩 → 頁岩</td><td><span class="cloze">上升</span>（海升陸降）</td><td>暖化、冰融；陸地變海洋環境，沉積顆粒漸小</td></tr>
<tr><td>頁岩 → 砂岩 → 礫岩</td><td><span class="cloze">下降</span>（海降陸升）</td><td>地殼抬升或冰河時期；海洋變陸地環境，顆粒漸大</td></tr>
</table></div>
<p class="mt-2"><b>岩脈入侵</b>：水平沉積岩 → 岩漿侵入並噴出成熔岩流 → 風化侵蝕後留下略凸出的岩脈。</p>
<div class="tblwrap"><table>
<tr><th>原理</th><th>內容</th><th>講義圖例</th></tr>
<tr><td><span class="cloze">疊置原理</span></td><td>未倒轉的沉積岩，上層比下層<span class="cloze">新</span></td><td>乙在甲下方 → 乙較早</td></tr>
<tr><td><span class="cloze">截切原理</span></td><td>被截切的地質構造<span class="cloze">先發生</span></td><td>斷層切斷岩脈 → 岩脈較早</td></tr>
</table></div>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>震度 vs 規模</b>：震度有「級」，一般隨距離變小；規模無單位，同一地震各地相同。</div>
<div class="${TP}"><b>震度新制</b>：有 5弱、5強、6弱、6強，最高仍為 7 級。</div>
<div class="${TP}"><b>震源在地下，震央在地表</b>。</div>
<div class="${TP}"><b>上盤位在斷層面上方</b>；先找上下盤，再看相對移動。</div>
<div class="${TP}"><b>背斜中老、向斜中新</b>（地層未倒轉時）。不可只憑地表高低判斷。</div>
<div class="${TP}"><b>節理 vs 斷層</b>：節理沒有明顯相對移動。</div>
<div class="${TP}"><b>風化 vs 侵蝕</b>：風化是原地破碎分解；侵蝕是岩屑被帶離母岩。</div>
<div class="${TP}"><b>差異侵蝕</b>：砂岩抗蝕力強而凸出，頁岩凹下。</div>
<div class="${TP}"><b>V 型谷是河流，U 型谷是冰川</b>。</div>
<div class="${TP}"><b>曲流外側侵蝕、內側沉積</b>。</div>
<div class="${TP}"><b>山崩 vs 土石流</b>：山崩主要是岩土在重力下崩落滑動，不一定要有水；土石流是土石與大量水混合流動。</div>
<div class="${TP}"><b>順向坡不一定立刻崩塌</b>，但坡腳挖除、大雨、地震會提高風險。</div>
<div class="${TP}"><b>先後判斷</b>：切人者新、被切者舊；疊置原理要注意地層未倒轉。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">曲流侵蝕與沉積</h3>
<label class="block">時間經過<input data-time type="range" min="0" max="60" value="10" class="w-full"></label>
<svg viewBox="0 0 260 170" class="w-full max-w-xs mx-auto" role="img" aria-label="曲流演變">
<path data-river fill="none" stroke="#38bdf8" stroke-width="24"/>
<text data-jia y="90" font-size="14" fill="currentColor">甲</text><text data-yi y="90" font-size="14" fill="currentColor">乙</text>
</svg>
<p class="my-2">哪一處以侵蝕作用為主？</p>
<div class="flex gap-2"><button type="button" data-bank="甲" class="${TP}">甲（內側）</button><button type="button" data-bank="乙" class="${TP}">乙（外側）</button></div>
<p data-bank-out class="mt-2" aria-live="polite"></p>
</div>
<div class="${BC}">
<h3 class="font-bold mb-2">地質事件排序</h3>
<select data-case class="${IN}"><option value="0">情境一</option><option value="1">情境二</option></select>
<div data-fig class="my-2"></div>
<p>請由早到晚依序點選：</p>
<div data-events class="flex flex-wrap gap-2 my-2"></div>
<p data-seq aria-live="polite"></p>
<button type="button" data-reset class="${IN} mt-2">重新排序</button>
</div>`,

labInit: function (root) {
  var time = root.querySelector('[data-time]'), river = root.querySelector('[data-river]'), yi = root.querySelector('[data-yi]');
  time.oninput = function () {
    var x = 150 + +time.value;
    river.setAttribute('d', 'M80 165 C80 125 ' + x + ' 125 ' + x + ' 85 C' + x + ' 45 80 45 80 5');
    yi.setAttribute('x', x + 18);
    root.querySelector('[data-jia]').setAttribute('x', x - 34);
  };
  time.oninput();
  var bankOut = root.querySelector('[data-bank-out]');
  root.querySelectorAll('[data-bank]').forEach(function (b) {
    b.onclick = function () {
      bankOut.textContent = b.dataset.bank === '乙' ? '答對！外側流速快，以侵蝕為主，河彎越來越彎。' : '再想想：內側流速慢，以沉積為主。';
    };
  });

  function layer(y, color, name) {
    return '<rect x="10" y="' + y + '" width="240" height="30" fill="' + color + '"/><text x="20" y="' + (y + 20) + '" font-size="13" fill="#111827">' + name + '</text>';
  }
  var cases = [
    {
      fig: layer(10, '#fde68a', '甲') + layer(40, '#fdba74', '乙') + layer(70, '#d6a76c', '丙') +
        '<polygon points="75,100 100,100 125,10 100,10" fill="#ef4444"/><text x="105" y="30" font-size="13" fill="#111827">丁</text><path d="M180 100 L60 10" stroke="#111827" stroke-width="3"/><text x="150" y="70" font-size="12" fill="#111827">斷層（切過全部）</text>',
      order: ['丙沉積', '乙沉積', '甲沉積', '岩脈丁侵入', '斷層發生'],
      why: '疊置原理：丙→乙→甲；丁切過三層故較晚；斷層又切過丁，所以最晚。'
    },
    {
      fig: layer(10, '#fde68a', '甲（未被切）') + layer(40, '#fdba74', '乙') + layer(70, '#d6a76c', '丙') +
        '<path d="M120 100 L170 40" stroke="#111827" stroke-width="3"/><text x="175" y="65" font-size="12" fill="#111827">斷層</text>',
      order: ['丙沉積', '乙沉積', '斷層發生', '甲沉積'],
      why: '斷層切過丙、乙但未切甲，所以發生在乙之後、甲之前。（示意圖省略斷層錯移量）'
    }
  ];
  var sel = root.querySelector('[data-case]'), fig = root.querySelector('[data-fig]');
  var box = root.querySelector('[data-events]'), seq = root.querySelector('[data-seq]');
  var picked = [];
  function load() {
    var c = cases[+sel.value];
    picked = [];
    seq.textContent = '';
    fig.innerHTML = '<svg viewBox="0 0 260 110" class="w-full max-w-sm mx-auto">' + c.fig + '</svg>';
    box.innerHTML = '';
    c.order.slice().sort().forEach(function (name) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = TP;
      btn.textContent = name;
      btn.onclick = function () {
        picked.push(name);
        btn.disabled = true;
        btn.style.opacity = 0.4;
        seq.textContent = picked.join(' → ');
        if (picked.length === c.order.length) {
          seq.textContent += picked.join() === c.order.join() ? '　答對！' + c.why : '　順序有誤。正解：' + c.order.join(' → ') + '。' + c.why;
        }
      };
      box.appendChild(btn);
    });
  }
  sel.onchange = load;
  root.querySelector('[data-reset]').onclick = load;
  load();
},

questions: [
{ id:'earth3-1', src:'模擬會考', q:'某斷層的上盤相對下盤向上移動，此斷層的類型與主要受力為何？', img:'', opts:['正斷層，張力','逆斷層，壓力','正斷層，壓力','平移斷層，剪力'], ans:1, exp:'上盤相對上移為逆斷層，由壓力造成。' },
{ id:'earth3-2', src:'模擬會考', q:'同一次地震中，甲地距震央 20 公里，乙地距震央 200 公里。下列敘述何者最合理？', img:'', opts:['甲地的地震規模較大','兩地的震度必定相同','兩地的地震規模相同，通常甲地震度較大','乙地的震源深度較淺'], ans:2, exp:'同一地震規模只有一個值；震度一般隨距震央越遠而越小（也受地質條件影響）。' },
{ id:'earth3-3', src:'模擬會考', q:'河流彎道處，下列何者正確？', img:'', opts:['外側流速快，以侵蝕為主','內側流速快，以侵蝕為主','外側流速慢，以沉積為主','兩側作用完全相同'], ans:0, exp:'外側（凹岸）流速快而侵蝕，內側（凸岸）流速慢而沉積。' },
{ id:'earth3-4', src:'模擬會考', q:'某地層未經倒轉，由下往上依序為礫岩、砂岩、頁岩。該地沉積當時的環境變化最可能為何？', img:'', opts:['海平面逐漸下降','海平面逐漸上升','搬運力逐漸增強','陸地持續抬升'], ans:1, exp:'顆粒由下往上變細，表示環境離岸漸遠、水漸深，即海平面相對上升。' },
{ id:'earth3-5', src:'模擬會考', q:'地層剖面中，岩脈甲切過砂岩層，斷層乙又將岩脈甲切斷。三者形成的先後順序為何？', img:'', opts:['砂岩層 → 岩脈甲 → 斷層乙','岩脈甲 → 砂岩層 → 斷層乙','斷層乙 → 岩脈甲 → 砂岩層','砂岩層 → 斷層乙 → 岩脈甲'], ans:0, exp:'依截切原理，被切者較早：砂岩層最早，其次岩脈甲，最後斷層乙。' },
{ id:'earth3-6', src:'模擬會考', q:'下列何者最容易使順向坡發生山崩？', img:'', opts:['加強坡面排水','挖除坡腳並遇到豪雨','在坡腳設置穩固擋土牆','減少坡頂建物重量'], ans:1, exp:'挖除坡腳使岩層失去支撐，雨水又增加重量、降低摩擦力。' }
]
};

/* ================= earth4 天氣變化 (p.94-97) ================= */
window.EARTH_DATA.earth4 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、水氣的凝結</h3>
<p>水氣<span class="cloze">凝結放熱</span>是影響天氣變化的主要能量來源。</p>
<div class="tblwrap"><table>
<tr><th>項目</th><th>說明</th></tr>
<tr><td>水氣飽和</td><td>空氣在某溫度下含有可容納的<span class="cloze">最大水氣量</span></td></tr>
<tr><td>凝結核</td><td>水氣凝結的核心，如砂粒、塵埃；沒有凝結核，即使飽和也<span class="cloze">不易凝結</span></td></tr>
<tr><td>飽和曲線</td><td>溫度越高，飽和水氣量越<span class="cloze">大</span>；曲線下方為未飽和區</td></tr>
<tr><td>達到飽和</td><td>(A)<span class="cloze">增加水氣量</span>　(B)<span class="cloze">降低溫度</span>（自然界較易達成）</td></tr>
<tr><td>相對溼度</td><td>實際水氣含量 ÷ 該溫度的<span class="cloze">飽和水氣量</span> × 100%</td></tr>
<tr><td>溫度影響</td><td>水氣含量相同時，溫度越高，相對溼度越<span class="cloze">小</span></td></tr>
</table></div>
<h4 class="font-bold mt-3">雲、霧、霜、露</h4>
<div class="tblwrap"><table>
<tr><th>現象</th><th>成因</th><th>組成</th><th>位置</th><th>區別</th></tr>
<tr><td>雲</td><td rowspan="2">空中水氣飽和凝結或凝固</td><td rowspan="2">水滴或冰晶</td><td>空中</td><td rowspan="2"><span class="cloze">高度</span>不同</td></tr>
<tr><td>霧</td><td>地面附近</td></tr>
<tr><td>霜</td><td rowspan="2">水氣在地面物體上凝結或凝固（常在夜晚近清晨）</td><td><span class="cloze">冰晶</span></td><td>地表（&lt;0℃）</td><td rowspan="2"><span class="cloze">溫度</span>不同</td></tr>
<tr><td>露</td><td><span class="cloze">水滴</span></td><td>地表（&gt;0℃）</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、氣壓與風</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>內容</th></tr>
<tr><td>氣壓</td><td>單位面積上<span class="cloze">空氣柱的重量</span></td></tr>
<tr><td>單位</td><td>百帕（hPa）；1 atm ＝ <span class="cloze">1013</span> hPa</td></tr>
<tr><td>等壓線</td><td>氣壓相同各點連成的封閉曲線</td></tr>
<tr><td>高低壓</td><td>與周圍地區<span class="cloze">相對比較</span></td></tr>
<tr><td>高度</td><td>氣壓：地面 &gt; 高山 &gt; 高空</td></tr>
<tr><td>風</td><td>空氣的<span class="cloze">水平</span>流動（垂直流動稱對流）</td></tr>
<tr><td>流向</td><td>高氣壓（溫度低、密度大）→ 低氣壓（溫度高、密度小）</td></tr>
<tr><td>風向</td><td>風的<span class="cloze">來向</span>；風標箭頭指向東北即吹<span class="cloze">東北風</span></td></tr>
<tr><td>風速</td><td>氣壓差越大、等壓線越<span class="cloze">密</span>，風越快</td></tr>
<tr><td>偏向成因</td><td><span class="cloze">科氏力</span>（地球自轉）影響偏向；地表摩擦力使風斜穿等壓線（講義圖約 15°～20°）</td></tr>
<tr><td>偏向</td><td>北半球向<span class="cloze">右</span>偏；南半球向<span class="cloze">左</span>偏</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>北半球</th><th>高氣壓 H</th><th>低氣壓 L</th></tr>
<tr><td>水平氣流</td><td><span class="cloze">順時針向外</span>流出</td><td><span class="cloze">逆時針向內</span>流入</td></tr>
<tr><td>中心氣流</td><td><span class="cloze">下沉</span></td><td><span class="cloze">上升</span></td></tr>
<tr><td>天氣</td><td>晴朗</td><td>陰雨</td></tr>
</table></div>
<svg viewBox="0 0 360 180" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="北半球高低氣壓旋轉方向">
<g transform="translate(90,80)" fill="none" stroke="#ef4444" stroke-width="3">
<g><path d="M15 0 Q45 0 55 25"/><polygon points="50,27 60,23 58,33" fill="#ef4444"/></g>
<g transform="rotate(90)"><path d="M15 0 Q45 0 55 25"/><polygon points="50,27 60,23 58,33" fill="#ef4444"/></g>
<g transform="rotate(180)"><path d="M15 0 Q45 0 55 25"/><polygon points="50,27 60,23 58,33" fill="#ef4444"/></g>
<g transform="rotate(270)"><path d="M15 0 Q45 0 55 25"/><polygon points="50,27 60,23 58,33" fill="#ef4444"/></g>
</g>
<g transform="translate(270,80)" fill="none" stroke="#3b82f6" stroke-width="3">
<g><path d="M55 20 Q55 -5 18 -10"/><polygon points="10,-11 17,-5 19,-15" fill="#3b82f6"/></g>
<g transform="rotate(90)"><path d="M55 20 Q55 -5 18 -10"/><polygon points="10,-11 17,-5 19,-15" fill="#3b82f6"/></g>
<g transform="rotate(180)"><path d="M55 20 Q55 -5 18 -10"/><polygon points="10,-11 17,-5 19,-15" fill="#3b82f6"/></g>
<g transform="rotate(270)"><path d="M55 20 Q55 -5 18 -10"/><polygon points="10,-11 17,-5 19,-15" fill="#3b82f6"/></g>
</g>
<g fill="currentColor" text-anchor="middle" font-size="13"><text x="90" y="85">H</text><text x="270" y="85">L</text><text x="90" y="170">順時針外流、下沉、晴</text><text x="270" y="170">逆時針內流、上升、雨</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、氣團</h3>
<p>空氣停留在廣大平坦區域，溫度、溼度、密度相近而成氣團。冷、暖氣團<span class="cloze">皆為高氣壓</span>，具有源地環境特性。</p>
<div class="tblwrap"><table>
<tr><th>分類依據</th><th>種類與特性</th></tr>
<tr><td>發源地</td><td>大陸氣團（乾燥）、海洋氣團（潮溼）</td></tr>
<tr><td>溫度</td><td>冷氣團（生成於高緯度）、暖氣團（生成於低緯度）</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>項目</th><th>大陸冷氣團</th><th>海洋暖氣團</th></tr>
<tr><td>源地</td><td><span class="cloze">蒙古、西伯利亞</span></td><td><span class="cloze">太平洋</span></td></tr>
<tr><td>性質</td><td>低溫、乾燥、密度大</td><td>高溫、潮溼、密度小</td></tr>
<tr><td>季節</td><td>冬季（陽光較弱，勢力變大）</td><td>夏季（陽光較強，勢力變大）</td></tr>
<tr><td>季風</td><td><span class="cloze">東北風</span>（全臺）</td><td>東南風（東部）、西南風（西部）</td></tr>
<tr><td>影響</td><td>強烈冷氣團南下使氣溫驟降，稱<span class="cloze">寒流</span>（寒潮）</td><td>晴朗炎熱、相對溼度大，部分地區<span class="cloze">雷陣雨</span></td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、鋒面（性質不同氣團的交界面）</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>冷鋒</th><th>暖鋒</th><th>滯留鋒</th></tr>
<tr><td>天氣圖符號</td><td>三角形</td><td>半圓形</td><td>三角與半圓分在兩側</td></tr>
<tr><td>勢力</td><td>冷 &gt; 暖</td><td>冷 &lt; 暖</td><td>冷 ≈ 暖</td></tr>
<tr><td>降雨位置</td><td><span class="cloze">鋒後</span></td><td><span class="cloze">鋒前</span></td><td>鋒面附近</td></tr>
<tr><td>影響臺灣季節</td><td>冬季</td><td>臺灣地區沒有（講義）</td><td><span class="cloze">春末夏初</span></td></tr>
<tr><td>天氣</td><td>通過後氣溫<span class="cloze">降低</span>、風速增強、風向改變；陣雨或雷雨</td><td>通過後氣溫<span class="cloze">上升</span>、風速增強、風向改變；廣闊雲區、連續降雨</td><td>鋒面滯留、大片雲系、連日降雨；<span class="cloze">梅雨</span>成因</td></tr>
<tr><td>剖面重點</td><td>冷空氣楔入暖空氣下方，鋒面較陡</td><td>暖空氣沿冷空氣緩緩爬升</td><td>兩氣團僵持</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">五、天氣預報</h3>
<div class="tblwrap"><table>
<tr><th>工具</th><th>取得方式</th><th>提供資訊</th></tr>
<tr><td>地面天氣圖</td><td>各地氣象站觀測</td><td>大氣狀態、等壓線、高低氣壓位置、鋒面、天氣預測依據</td></tr>
<tr><td>衛星雲圖</td><td>氣象衛星觀測</td><td>雲系濃密度與分布、鋒面與颱風生成移動</td></tr>
<tr><td>可見光雲圖</td><td>限<span class="cloze">白天</span></td><td>雲層<span class="cloze">厚度</span>及分布</td></tr>
<tr><td>紅外線雲圖</td><td><span class="cloze">全日</span></td><td>雲頂<span class="cloze">高度</span>及分布</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">六、臺灣的季風、梅雨、颱風</h3>
<p>季風主要因<span class="cloze">海陸比熱不同</span>，風向隨冬夏改變。</p>
<div class="tblwrap"><table>
<tr><th>季節</th><th>季風</th><th>區域</th><th>溫度</th><th>溼度</th><th>特色</th></tr>
<tr><td>夏</td><td><span class="cloze">西南</span>季風</td><td>全島</td><td>高</td><td>潮溼</td><td>對流旺盛，午後雷陣雨</td></tr>
<tr><td rowspan="2">冬</td><td rowspan="2"><span class="cloze">東北</span>季風</td><td>北部</td><td>較低</td><td>潮溼</td><td>北部、東北部、東部迎風面多雨</td></tr>
<tr><td>南部</td><td>較高</td><td>乾燥</td><td><span class="cloze">中央山脈</span>阻擋水氣</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>梅雨</th><th>內容</th></tr>
<tr><td>時間</td><td>春末夏初（<span class="cloze">5、6 月</span>）連續降雨</td></tr>
<tr><td>成因</td><td><span class="cloze">滯留鋒</span></td></tr>
<tr><td>特色</td><td>持續降雨、夾帶雷陣雨；雨量僅次於颱風時期（約全年 1/4）；並非每道滯留鋒都造成降雨</td></tr>
<tr><td>影響</td><td>太少可能乾旱，太多可能成災</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>颱風</th><th>內容</th></tr>
<tr><td>成因</td><td>熱帶海洋<span class="cloze">低氣壓</span>風速增強而成</td></tr>
<tr><td>生成條件</td><td>足夠水氣與熱量；科氏力夠大（講義：緯度 <span class="cloze">5°～25°</span>）</td></tr>
<tr><td>侵臺颱風源地</td><td>北太平洋西南海域、南海</td></tr>
<tr><td>時間</td><td><span class="cloze">7～9 月</span></td></tr>
<tr><td>熱帶低壓</td><td>氣流<span class="cloze">逆時針向內</span>旋，雲呈漩渦狀</td></tr>
<tr><td>颱風眼</td><td>中心氣壓最低，卻有<span class="cloze">下沉</span>氣流，天氣晴朗</td></tr>
<tr><td>眼牆</td><td>風雨<span class="cloze">最強</span>；越往外越弱</td></tr>
<tr><td>路徑</td><td>常沿太平洋高壓邊緣移動；進入臺灣海峽後常引進<span class="cloze">西南氣流</span>，降下豪雨</td></tr>
<tr><td>消滅</td><td>登陸（水氣減少、地面摩擦）；移向高緯度（水氣熱能不足）</td></tr>
<tr><td>影響</td><td>主要水資源來源，也致洪水、土石流；迎風面雨大，背風面常有<span class="cloze">焚風</span></td></tr>
</table></div>
<h4 class="font-bold mt-3">南北雨量分布</h4>
<div class="tblwrap"><table>
<tr><th>地區</th><th>雨水來源</th><th>影響</th></tr>
<tr><td>北部</td><td>梅雨、颱風、<span class="cloze">東北季風</span></td><td>無明顯乾雨季，較不易缺水</td></tr>
<tr><td>南部</td><td>梅雨、颱風</td><td>中央山脈阻隔東北季風水氣；夏雨冬乾，梅雨颱風雨少時冬季可能乾旱</td></tr>
</table></div>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>風向指來向</b>：東北風是從東北吹向西南。</div>
<div class="${TP}"><b>相對溼度大 ≠ 水氣含量多</b>：還要看溫度。</div>
<div class="${TP}"><b>雲霧看高度，霜露看溫度</b>。雲霧是小水滴或冰晶，不是水蒸氣。</div>
<div class="${TP}"><b>暖氣團也是高氣壓</b>。</div>
<div class="${TP}"><b>冷鋒鋒後雨；暖鋒鋒前雨</b>。</div>
<div class="${TP}"><b>梅雨由滯留鋒造成</b>，不是颱風。</div>
<div class="${TP}"><b>「寒流」有兩義</b>：天氣上指強烈冷氣團南下；海洋上指由高緯流向低緯的洋流。</div>
<div class="${TP}"><b>颱風眼氣壓最低，但氣流下沉、天氣晴朗</b>；眼牆風雨最強。</div>
<div class="${TP}"><b>可見光看厚度、限白天；紅外線看雲頂高度、全天</b>。</div>
<div class="${TP}"><b>冬季東北季風</b>：北部溼冷，南部較乾暖。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">相對溼度計算機</h3>
<label class="block">實際水氣含量（g/m³）<input data-actual type="number" min="0" step="0.1" value="10" class="${IN}"></label>
<label class="block mt-2">該溫度的飽和水氣量（g/m³）<input data-sat type="number" min="0.1" step="0.1" value="20" class="${IN}"></label>
<div data-rh class="mt-2 ${TP}" aria-live="polite"></div>
</div>
<div class="${BC}">
<h3 class="font-bold mb-2">高低氣壓風向判斷器</h3>
<label class="block">半球<select data-hemi class="${IN}"><option value="1">北半球</option><option value="-1">南半球</option></select></label>
<label class="block mt-2">氣壓中心<select data-pres class="${IN}"><option value="H">高氣壓</option><option value="L">低氣壓</option></select></label>
<label class="block mt-2">觀測者在中心的哪一側<select data-pos class="${IN}"><option value="0">北方</option><option value="90">東方</option><option value="180">南方</option><option value="270">西方</option></select></label>
<div data-wind class="mt-2 ${TP}" aria-live="polite"></div>
</div>`,

labInit: function (root) {
  var q = function (s) { return root.querySelector(s); };
  function rh() {
    var a = parseFloat(q('[data-actual]').value), s = parseFloat(q('[data-sat]').value), out = q('[data-rh]');
    if (!(a >= 0 && s > 0)) { out.textContent = '請輸入有效數值（飽和水氣量須大於 0）。'; return; }
    out.textContent = a >= s
      ? '相對溼度 100%（飽和）。若有凝結核，超出的 ' + (a - s).toFixed(1) + ' g/m³ 水氣可凝結。'
      : '相對溼度 ' + (a / s * 100).toFixed(1) + '%（未飽和），再增加 ' + (s - a).toFixed(1) + ' g/m³ 可達飽和。';
  }
  function wind() {
    var h = +q('[data-hemi]').value, p = q('[data-pres]').value, pos = +q('[data-pos]').value;
    var toward = pos + (p === 'L' ? 180 : 0) + 45 * h;
    var from = (toward + 180 + 720) % 360;
    var names = ['北', '東北', '東', '東南', '南', '西南', '西', '西北'];
    var cw = (p === 'H') === (h === 1);
    q('[data-wind]').textContent = '約吹' + names[Math.round(from / 45) % 8] + '風。整體為' + (cw ? '順時針' : '逆時針') +
      (p === 'H' ? '向外流出，中心下沉、多晴朗。' : '向內流入，中心上升、多陰雨。') + '（簡化模型）';
  }
  q('[data-actual]').oninput = rh;
  q('[data-sat]').oninput = rh;
  q('[data-hemi]').onchange = q('[data-pres]').onchange = q('[data-pos]').onchange = wind;
  rh();
  wind();
},

questions: [
{ id:'earth4-1', src:'模擬會考', q:'密閉教室內水氣含量不變，開暖氣使氣溫上升，相對溼度如何變化？', img:'', opts:['上升','下降','不變','必定達 100%'], ans:1, exp:'溫度升高使飽和水氣量增加，實際水氣量不變，相對溼度下降。' },
{ id:'earth4-2', src:'模擬會考', q:'某溫度下飽和水氣量為 20 g/m³，空氣實際含水氣 15 g/m³，相對溼度為何？', img:'', opts:['25%','35%','75%','133%'], ans:2, exp:'15 ÷ 20 × 100% ＝ 75%。' },
{ id:'earth4-3', src:'模擬會考', q:'北半球地面低氣壓中心附近的氣流情形，下列何者正確？', img:'', opts:['順時針向外，中心下沉','逆時針向外，中心下沉','順時針向內，中心上升','逆時針向內，中心上升'], ans:3, exp:'北半球低氣壓氣流逆時針向內流入，中心上升。' },
{ id:'earth4-4', src:'模擬會考', q:'冬季一道冷鋒通過臺灣某地後，該地最可能出現何種變化？', img:'', opts:['氣溫下降、風向改變','氣溫上升、風向不變','氣壓系統消失、天氣不變','改由海洋暖氣團籠罩'], ans:0, exp:'冷鋒通過後由冷氣團籠罩，氣溫下降、風向改變。' },
{ id:'earth4-5', src:'模擬會考', q:'五、六月間臺灣常出現持續多日的降雨，主要與下列何者有關？', img:'', opts:['冷鋒快速通過','滯留鋒','颱風眼','大陸冷高壓中心籠罩'], ans:1, exp:'梅雨由滯留鋒造成。' },
{ id:'earth4-6', src:'模擬會考', q:'冬季時臺灣東北部常陰雨，西南部卻多晴朗，主要原因為何？', img:'', opts:['西南部受滯留鋒控制','東北季風遇地形抬升降雨，水氣受中央山脈阻擋','西南部位於颱風眼','東北部受大陸乾燥氣團控制而無水氣來源'], ans:1, exp:'東北季風經海面帶來水氣，在迎風面降雨；越山後的西南部乾燥。' }
]
};

/* ================= earth5 宇宙與日月地相對運動 (p.97-102) ================= */
window.EARTH_DATA.earth5 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、宇宙</h3>
<p>可觀測到最遠星系距離 130 多億光年，推論宇宙年齡至少 <span class="cloze">130 億年</span>。宇宙由溫度極高、密度極大、體積極小的原始火球經<span class="cloze">大霹靂</span>後膨脹演化，至今仍<span class="cloze">持續膨脹</span>。</p>
<div class="tblwrap"><table>
<tr><th>層級（大 → 小）</th></tr>
<tr><td>宇宙 → <span class="cloze">星系團</span> → 星系 → 星團 → <span class="cloze">恆星</span>（系統） → 行星、小行星、矮行星、彗星 → 衛星（繞行星）</td></tr>
</table></div>
<h4 class="font-bold mt-3">太陽系</h4>
<p>約 <span class="cloze">46 億年前</span>氣體塵埃聚集形成太陽（<span class="cloze">核融合</span>發光發熱）。太陽風使較重物質留在內側、較輕物質分布外側，進而形成行星。行星、小行星、衛星、彗星不自行發光，靠<span class="cloze">反射太陽光</span>被看見。</p>
<p>由近而遠：<span class="cloze">水、金、地、火、木、土、天王、海王</span>。</p>
<div class="tblwrap"><table>
<tr><th>項目</th><th>類地行星</th><th>類木行星</th></tr>
<tr><td>成員</td><td>水星、金星、地球、火星</td><td>木星、土星、天王星、海王星</td></tr>
<tr><td>位置</td><td>內圈</td><td>外圈</td></tr>
<tr><td>體積、密度</td><td>體積<span class="cloze">小</span>、密度<span class="cloze">大</span></td><td>體積<span class="cloze">大</span>、密度<span class="cloze">小</span></td></tr>
<tr><td>組成</td><td>岩石、金屬</td><td>氣體、冰</td></tr>
</table></div>
<ul class="list-disc pl-5 mt-2">
<li>行星公轉皆<span class="cloze">逆時針</span>（北方上空看）；除水星外，軌道都很接近圓形。</li>
<li>太陽與大部分行星逆時針自轉；<span class="cloze">金星、天王星</span>為順時針。</li>
</ul>
<h4 class="font-bold mt-3">地球的演變（先 → 後）</h4>
<div class="tblwrap"><table>
<tr><th>歷程</th><th>說明</th></tr>
<tr><td>46 億年前誕生</td><td>初期大氣主要為<span class="cloze">氫、氦</span>，質輕而逸散</td></tr>
<tr><td>隕石撞擊成岩漿海</td><td>鐵、鎳下沉成地核；較輕岩石上浮成地函、地殼</td></tr>
<tr><td>冷卻降雨</td><td>岩漿釋出水氣、氮氣、二氧化碳；水氣凝結成雲降大雨</td></tr>
<tr><td>海洋形成</td><td><span class="cloze">二氧化碳</span>大量溶入海水，氮氣成主要氣體；藻類光合作用後形成以<span class="cloze">氮、氧</span>為主的大氣；紫外線使部分氧轉為臭氧，形成臭氧層</td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、晝夜與四季</h3>
<ul class="list-disc pl-5">
<li>晝夜交替：地球<span class="cloze">自轉</span>；由北極上方看為逆時針（<span class="cloze">西向東</span>），天體看似東升西落。</li>
<li>四季：地球<span class="cloze">公轉</span>且<span class="cloze">自轉軸傾斜</span>。</li>
</ul>
<div class="tblwrap"><table>
<tr><th>北半球</th><th>晝夜</th><th>北極圈內</th></tr>
<tr><td>夏至</td><td>晝<span class="cloze">最長</span>、夜最短</td><td>永晝</td></tr>
<tr><td>冬至</td><td>晝<span class="cloze">最短</span>、夜最長</td><td>永夜</td></tr>
<tr><td>春分、秋分</td><td>全球晝夜<span class="cloze">約等長</span></td><td>—</td></tr>
</table></div>
<p class="mt-2">春分→夏至：晝漸長且晝長於夜；夏至→秋分：晝漸短但仍長於夜；秋分→冬至：晝漸短且短於夜；冬至→春分：晝漸長但仍短於夜。</p>
<div class="tblwrap"><table>
<tr><th>臺灣（以北回歸線處為準）</th><th>春分 3/21</th><th>夏至 6/22</th><th>秋分 9/23</th><th>冬至 12/22</th></tr>
<tr><td>日出</td><td>正東</td><td><span class="cloze">東偏北</span></td><td>正東</td><td><span class="cloze">東偏南</span></td></tr>
<tr><td>正午太陽</td><td>天頂偏南 23.5°</td><td><span class="cloze">天頂</span></td><td>天頂偏南 23.5°</td><td>天頂偏南 <span class="cloze">47°</span></td></tr>
<tr><td>正午仰角</td><td><span class="cloze">66.5°</span></td><td><span class="cloze">90°</span></td><td>66.5°</td><td><span class="cloze">43°</span></td></tr>
<tr><td>日落</td><td>正西</td><td><span class="cloze">西偏北</span></td><td>正西</td><td><span class="cloze">西偏南</span></td></tr>
</table></div>
<p class="mt-2">夏至正午：北回歸線上太陽在天頂；其<b>以北</b>（如臺北、新竹）略偏南，其<b>以南</b>（如高雄）略偏北。日期每年可能相差約一天。</p>
<svg viewBox="0 0 360 215" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="臺灣四季太陽路徑">
<ellipse cx="180" cy="150" rx="140" ry="38" fill="#84cc16" opacity=".25" stroke="currentColor"/>
<g fill="none" stroke-width="3">
<path d="M235 180 Q125 -90 235 120" stroke="#ef4444"/>
<path d="M180 188 Q100 -60 180 112" stroke="#f59e0b"/>
<path d="M125 180 Q75 10 125 120" stroke="#3b82f6"/></g>
<g fill="currentColor" font-size="12"><text x="14" y="154">南</text><text x="332" y="154">北</text><text x="174" y="207">東（日出）</text><text x="174" y="108">西</text>
<text x="190" y="28">夏至（紅）</text><text x="90" y="42">春秋分（黃）</text><text x="42" y="80">冬至（藍）</text></g>
</svg>
<svg viewBox="0 0 360 100" class="w-full max-w-md mx-auto" role="img" aria-label="北半球晝夜長短比較">
<g fill="#facc15"><rect x="80" y="5" width="150" height="20"/><rect x="80" y="38" width="130" height="20"/><rect x="80" y="71" width="110" height="20"/></g>
<g fill="#334155"><rect x="230" y="5" width="110" height="20"/><rect x="210" y="38" width="130" height="20"/><rect x="190" y="71" width="150" height="20"/></g>
<g fill="currentColor" font-size="12"><text x="5" y="20">夏至</text><text x="5" y="53">春、秋分</text><text x="5" y="86">冬至</text></g>
<g font-size="12"><text x="90" y="20" fill="#111827">晝</text><text x="310" y="20" fill="#fff">夜</text><text x="90" y="53" fill="#111827">晝</text><text x="310" y="53" fill="#fff">夜</text><text x="90" y="86" fill="#111827">晝</text><text x="310" y="86" fill="#fff">夜</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、月相週期</h3>
<div class="tblwrap"><table>
<tr><th>月相</th><th>新月（朔）</th><th>上弦月</th><th>滿月（望）</th><th>下弦月</th></tr>
<tr><td>農曆</td><td>初一</td><td>初七、八</td><td>十五</td><td>廿二、廿三</td></tr>
<tr><td>月出</td><td>06:00</td><td><span class="cloze">12:00</span></td><td><span class="cloze">18:00</span></td><td><span class="cloze">00:00</span></td></tr>
<tr><td>中天</td><td>12:00</td><td>18:00</td><td>00:00</td><td>06:00</td></tr>
<tr><td>月落</td><td>18:00</td><td>00:00</td><td>06:00</td><td>12:00</td></tr>
<tr><td>觀測</td><td>全暗</td><td><span class="cloze">西亮</span>東暗</td><td>全亮</td><td><span class="cloze">東亮</span>西暗</td></tr>
</table></div>
<p class="mt-2">順序：新月 → 眉月 → 上弦 → 盈凸 → 滿月 → 虧凸 → 下弦 → 殘月。（時刻為概略值）</p>
<svg viewBox="0 0 360 240" class="w-full max-w-md mx-auto mt-3" role="img" aria-label="月相與大小潮的日地月位置">
<circle cx="150" cy="120" r="80" fill="none" stroke="currentColor" stroke-dasharray="4 4"/>
<circle cx="150" cy="120" r="24" fill="#2563eb"/>
<g fill="#475569"><circle cx="230" cy="120" r="13"/><circle cx="150" cy="40" r="13"/><circle cx="70" cy="120" r="13"/><circle cx="150" cy="200" r="13"/></g>
<g fill="#fde047"><path d="M230 107 A13 13 0 0 1 230 133 Z"/><path d="M150 27 A13 13 0 0 1 150 53 Z"/><path d="M70 107 A13 13 0 0 1 70 133 Z"/><path d="M150 187 A13 13 0 0 1 150 213 Z"/></g>
<g fill="currentColor" font-size="12" text-anchor="middle">
<text x="150" y="16">上弦（小潮）</text><text x="150" y="232">下弦（小潮）</text><text x="38" y="102">滿月（大潮）</text><text x="260" y="102">新月（大潮）</text><text x="150" y="124" fill="#fff">地球</text><text x="320" y="124">← 太陽光</text><text x="205" y="62">↖ 公轉</text></g>
</svg>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、日食與月食</h3>
<div class="tblwrap"><table>
<tr><th>日食</th><th>成因</th><th>現象</th></tr>
<tr><td>日全食</td><td>月球近<span class="cloze">近地點</span>，視直徑 ≥ 太陽</td><td>本影區內只見太陽外圍<span class="cloze">日冕</span></td></tr>
<tr><td>日環食</td><td>月球近<span class="cloze">遠地點</span>，視直徑小於太陽</td><td>本影延伸區（偽本影）見環狀太陽</td></tr>
<tr><td>日偏食</td><td>觀測者在<span class="cloze">半影區</span></td><td>見部分太陽</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>月食</th><th>成因</th><th>現象</th></tr>
<tr><td>月全食</td><td>月球全部進入地球本影</td><td>陽光經地球大氣折射、散射，見<span class="cloze">暗紅色</span>滿月</td></tr>
<tr><td>月偏食</td><td>部分進入本影</td><td>部分月面變暗缺角</td></tr>
<tr><td>半影月食</td><td>只通過半影</td><td>肉眼不易看出</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>比較</th><th>日食</th><th>月食</th></tr>
<tr><td>時間</td><td><span class="cloze">朔</span>（初一）、白天</td><td><span class="cloze">望</span>（十五前後）、晚上</td></tr>
<tr><td>歷時</td><td>較短</td><td>較長</td></tr>
<tr><td>位置</td><td><span class="cloze">月</span>在日、地之間</td><td><span class="cloze">地</span>在日、月之間</td></tr>
<tr><td>先缺處</td><td>太陽<span class="cloze">西</span>側</td><td>月球<span class="cloze">東</span>側</td></tr>
</table></div>
<p class="mt-2">白道面與黃道面夾約 <span class="cloze">5°</span>，所以並非每次朔望都發生日月食。</p>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">五、潮汐</h3>
<p>海水受月球與太陽的<span class="cloze">引潮力</span>作用而週期性漲退。月球的引潮力約為太陽的 <span class="cloze">2 倍</span>。面向與背向該天體的兩側水位高，垂直方向水位低。</p>
<div class="tblwrap"><table>
<tr><th>名詞</th><th>意義</th></tr>
<tr><td>滿潮／乾潮</td><td>水位最高／最低</td></tr>
<tr><td>潮差</td><td>滿潮線與乾潮線的高度差</td></tr>
<tr><td>潮間帶</td><td>滿潮線與乾潮線之間的區域</td></tr>
<tr><td>漲潮／退潮</td><td>乾潮升至滿潮／滿潮降至乾潮</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>項目</th><th>大潮</th><th>小潮</th></tr>
<tr><td>農曆</td><td><span class="cloze">初一、十五</span></td><td><span class="cloze">初七、廿二</span>前後</td></tr>
<tr><td>月相</td><td>新月、滿月</td><td>上弦、下弦</td></tr>
<tr><td>引潮力</td><td>日月加成</td><td>日月部分抵消</td></tr>
<tr><td>水位</td><td>潮差最大（滿潮最高、乾潮最低）</td><td>潮差最小（滿潮最低、乾潮最高）</td></tr>
</table></div>
<ul class="list-disc pl-5 mt-2">
<li>每日約 <span class="cloze">2 次滿潮、2 次乾潮</span>；因月球公轉，每天約延後 <span class="cloze">50 分鐘</span>。</li>
<li>觀察潮間帶生物：接近乾潮之前；漲潮時魚群覓食，適合釣魚；滿潮前後適合吃水深的船進出港。</li>
</ul>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>光年是距離單位</b>，不是時間。</div>
<div class="${TP}"><b>類地小而密；類木大而疏</b>。</div>
<div class="${TP}"><b>金星、天王星自轉方向特殊</b>，但公轉方向與其他行星相同。</div>
<div class="${TP}"><b>四季主因不是日地距離</b>，而是自轉軸傾斜加上公轉。</div>
<div class="${TP}"><b>臺灣夏至正午</b>：北回歸線上在天頂，以北偏南、以南偏北。日出日落方位則偏北。</div>
<div class="${TP}"><b>月相不是地球影子造成</b>；影子造成的是月食。</div>
<div class="${TP}"><b>上弦西亮、下弦東亮</b>。</div>
<div class="${TP}"><b>日食：朔、白天；月食：望、晚上</b>。但朔望不一定發生食。</div>
<div class="${TP}"><b>大潮在初一、十五</b>，與季節或「漲潮」不是同一件事。</div>
<div class="${TP}"><b>引潮力 ≠ 引力大小</b>：太陽對地球的引力遠大於月球，但月球的引潮力較大。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">農曆日期模擬器</h3>
<label class="block">農曆 <b data-day-val></b> 日<input data-day type="range" min="1" max="30" value="1" class="w-full"></label>
<svg viewBox="0 0 100 100" class="w-32 h-32 mx-auto" role="img" aria-label="月相（面向南方所見示意）">
<circle cx="50" cy="50" r="40" fill="#475569"/><path data-lit fill="#fde047"/>
</svg>
<p class="text-center text-sm">示意：左東右西</p>
<div data-moon class="mt-2 ${TP}" aria-live="polite"></div>
</div>`,

labInit: function (root) {
  var s = root.querySelector('[data-day]'), val = root.querySelector('[data-day-val]');
  var lit = root.querySelector('[data-lit]'), out = root.querySelector('[data-moon]');
  function clock(h) {
    var m = Math.round(h * 60) % 1440;
    return ('0' + Math.floor(m / 60)).slice(-2) + ':' + ('0' + m % 60).slice(-2);
  }
  s.oninput = function () {
    var d = +s.value, a = (d - 1) / 29.5 * 2 * Math.PI, c = Math.cos(a), wax = a < Math.PI;
    var outer = wax ? 1 : 0;
    var inner = wax ? (c > 0 ? 0 : 1) : (c > 0 ? 1 : 0);
    lit.setAttribute('d', 'M50 10 A40 40 0 0 ' + outer + ' 50 90 A' + (40 * Math.abs(c)).toFixed(2) + ' 40 0 0 ' + inner + ' 50 10Z');
    var phase = d === 1 ? '新月（朔）' : d <= 6 ? '眉月' : d <= 8 ? '上弦月' : d <= 14 ? '盈凸月' : d <= 16 ? '滿月（望）前後' : d <= 21 ? '虧凸月' : d <= 23 ? '下弦月' : '殘月';
    var tide = (d <= 3 || (d >= 14 && d <= 18) || d >= 29) ? '大潮期間（潮差大）' : ((d >= 7 && d <= 9) || (d >= 22 && d <= 24)) ? '小潮期間（潮差小）' : '介於大潮與小潮之間';
    var eclipse = d === 1 ? '可能發生日食（仍須日、月、地接近成一直線）' : (d === 15 || d === 16) ? '可能發生月食（仍須接近成一直線）' : '一般不會發生日食或月食';
    var rise = (6 + (d - 1) * 24 / 29.5) % 24;
    val.textContent = d;
    out.innerHTML = '月相：<b>' + phase + '</b><br>約略月出 ' + clock(rise) + '、中天 ' + clock(rise + 6) + '、月落 ' + clock(rise + 12) +
      '<br>潮汐：' + tide + '；滿潮時間每天約比前一天晚 50 分鐘<br>日月食：' + eclipse;
  };
  s.oninput();
},

questions: [
{ id:'earth5-1', src:'模擬會考', q:'下列何組行星皆屬類木行星？', img:'', opts:['水星、金星','地球、火星','火星、木星','土星、海王星'], ans:3, exp:'類木行星為木星、土星、天王星、海王星。' },
{ id:'earth5-2', src:'模擬會考', q:'在臺灣，冬至當天太陽的升落方位與正午仰角（相較其他節氣）為何？', img:'', opts:['東偏北升、西偏北落，仰角最大','東偏南升、西偏南落，仰角最小','正東升、正西落，仰角最小','東偏南升、西偏北落，仰角最大'], ans:1, exp:'冬至日出東偏南、日落西偏南，正午仰角一年中最小。' },
{ id:'earth5-3', src:'模擬會考', q:'傍晚日落時，小華看見月亮高掛南方天空，且右半邊（西側）明亮。農曆日期最接近何者？', img:'', opts:['初一','初八','十五','廿三'], ans:1, exp:'上弦月約 18:00 中天，西半邊亮，約在農曆初七、初八。' },
{ id:'earth5-4', src:'模擬會考', q:'關於日食與月食，下列何者正確？', img:'', opts:['日食發生時地球在太陽與月球之間','月食發生在朔','日食發生時月球在太陽與地球之間','每次滿月都會發生月食'], ans:2, exp:'日食時月球位於日地之間；因白道與黃道有夾角，並非每次朔望都發生食。' },
{ id:'earth5-5', src:'模擬會考', q:'若想選潮差較大的日子觀察潮間帶，下列哪個農曆日期最合適？', img:'', opts:['初八','十五','廿二','廿三'], ans:1, exp:'農曆十五前後為大潮，乾潮水位低，露出的潮間帶較廣。' },
{ id:'earth5-6', src:'模擬會考', q:'某港口今天一次滿潮在上午 8:00，明天對應的滿潮時間最可能約為何？', img:'', opts:['上午 7:10','上午 8:00','上午 8:50','晚上 8:00'], ans:2, exp:'潮汐每天約延後 50 分鐘。' }
]
};

/* ================= earth6 全球變遷 (p.102-104) ================= */
window.EARTH_DATA.earth6 = {
notes: `
<div class="${BC}">
<h3 class="font-bold text-lg mb-2">一、洋流系統</h3>
<p>洋流是海水的流動，主要由大量海水受<span class="cloze">風</span>吹動而成。可調節能量分布，影響氣候、生物遷徙與海洋污染擴散。</p>
<div class="tblwrap"><table>
<tr><th>種類</th><th>流向</th><th>水溫（比周圍）</th></tr>
<tr><td>暖流</td><td><span class="cloze">低緯 → 高緯</span></td><td>高</td></tr>
<tr><td>寒流</td><td><span class="cloze">高緯 → 低緯</span></td><td>低</td></tr>
</table></div>
<div class="tblwrap"><table>
<tr><th>臺灣</th><th>夏季</th><th>冬季</th></tr>
<tr><td>季風</td><td>西南季風（西部）、東南季風（東部）</td><td>東北季風</td></tr>
<tr><td>東側</td><td><span class="cloze">黑潮</span>（暖）</td><td>黑潮（暖）</td></tr>
<tr><td>西側</td><td><span class="cloze">南海海流、黑潮支流</span>（暖）</td><td><span class="cloze">中國沿岸流</span>（寒）；南部仍受黑潮支流影響</td></tr>
<tr><td>影響</td><td>沿海溫度高、溼度大；四周皆暖流，南北溫差<span class="cloze">小</span></td><td>北部受寒流影響、恆春受暖流影響，南北溫差<span class="cloze">大</span></td></tr>
</table></div>
<p class="mt-2"><b>烏魚</b>：喜好 <span class="cloze">20～22℃</span> 海域，每年<span class="cloze">冬至</span>前後十天左右順中國沿岸流南下產卵。冬季黑潮支流在澎湖附近與中國沿岸流會合轉向；講義記載產卵處為澎湖附近海域（各版本寫法可能不同，請對照課本）。</p>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">二、聖嬰現象</h3>
<ul class="list-disc pl-5">
<li>南美祕魯一帶在<span class="cloze">聖誕節</span>前後，東風減弱、<span class="cloze">湧升流</span>變弱，營養鹽減少、水溫上升，浮游生物與漁獲減少，可達 2～3 個月。</li>
<li>每隔 <span class="cloze">2～7 年</span>東太平洋升溫特別顯著、影響全球氣候，稱聖嬰年。</li>
</ul>
<div class="tblwrap"><table>
<tr><th>項目</th><th>正常年</th><th>聖嬰年</th></tr>
<tr><td>海面溫度</td><td>西側暖（高於聖嬰年）</td><td>東側<span class="cloze">升高</span>（高於正常年）</td></tr>
<tr><td>氣壓（相對）</td><td>東側高</td><td>西側高</td></tr>
<tr><td>風向</td><td><span class="cloze">東風</span></td><td>東風<span class="cloze">減弱</span>，有時轉西風</td></tr>
<tr><td>赤道表層洋流</td><td>向西</td><td>向<span class="cloze">東</span></td></tr>
<tr><td>海面高度</td><td>西側較高</td><td>東側較高（講義簡化；重點是東側比正常年上升）</td></tr>
<tr><td>東太平洋氣候</td><td>乾燥少雨</td><td><span class="cloze">潮溼多雨</span></td></tr>
<tr><td>西太平洋氣候</td><td>潮溼多雨</td><td><span class="cloze">乾燥少雨</span></td></tr>
</table></div>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">三、溫室效應</h3>
<ul class="list-disc pl-5">
<li>地表吸收太陽輻射後，以<span class="cloze">紅外線</span>向外輻射。</li>
<li><span class="cloze">水氣（主要）</span>、二氧化碳、甲烷等溫室氣體吸收紅外線，使能量留在地表附近、均溫上升。</li>
<li>能量路徑（講義圖示）：太陽輻射進入 → 部分被反射 → 地表吸收 → 放出紅外線 → 溫室氣體吸收後部分回到地表。</li>
</ul>
<div class="tblwrap"><table>
<tr><th>影響（暖化加劇）</th><th>補救措施</th></tr>
<tr><td>冰川融化、<span class="cloze">海平面上升</span>、淹沒低地；水循環加速、極端天氣造成風災水災乾旱；生物向<span class="cloze">高緯度或高海拔</span>遷徙</td><td><span class="cloze">京都議定書</span>限制溫室氣體（特別是二氧化碳）；多植樹少砍樹；減少化石燃料與肉類製品</td></tr>
</table></div>
<p class="mt-2">補充：2015 年另通過《巴黎協定》，為後續的國際氣候協議。</p>
</div>

<div class="${BC}">
<h3 class="font-bold text-lg mb-2">四、臭氧層破洞</h3>
<div class="tblwrap"><table>
<tr><th>項目</th><th>內容</th></tr>
<tr><td>臭氧層位置</td><td>平流層，高度 <span class="cloze">20～30 km</span></td></tr>
<tr><td>臭氧洞</td><td>每年約<span class="cloze">十月</span>（南半球春季、永夜結束時），<span class="cloze">南極</span>上空臭氧特別稀少</td></tr>
<tr><td>主因</td><td>冷媒、噴霧劑、電子元件清潔劑中的<span class="cloze">氟氯碳化物（CFCs）</span>，安定不易分解，升至平流層受紫外線照射放出<span class="cloze">氯原子</span>破壞臭氧；一個氯原子約可分解 <span class="cloze">10 萬</span>個臭氧分子</td></tr>
<tr><td>影響</td><td>過強紫外線使生物產生病變甚至死亡</td></tr>
<tr><td>措施</td><td><span class="cloze">蒙特婁議定書</span>管制 CFCs；講義記載 1996 年起全面禁用（此為已開發國家時程，開發中國家較晚，至 2010 年）</td></tr>
</table></div>
</div>`,

traps: `
<div class="space-y-3">
<div class="${TP}"><b>暖流、寒流看流向與相對水溫</b>，不是固定溫度值。</div>
<div class="${TP}"><b>冬季臺灣西側的中國沿岸流是寒流</b>；東側黑潮全年是暖流。</div>
<div class="${TP}"><b>冬季南北溫差大、夏季小</b>。</div>
<div class="${TP}"><b>聖嬰年是東風減弱</b>，東太平洋變暖多雨、西太平洋偏乾。</div>
<div class="${TP}"><b>溫室效應本身是自然現象</b>；問題在溫室氣體增加使它加劇。</div>
<div class="${TP}"><b>主要溫室氣體是水氣</b>；人為減量重點是二氧化碳。</div>
<div class="${TP}"><b>京都：溫室氣體；蒙特婁：臭氧層（CFCs）</b>。</div>
<div class="${TP}"><b>臭氧層吸收紫外線；溫室氣體吸收紅外線</b>。臭氧洞不是全球暖化的主因。</div>
</div>`,

lab: `
<div class="${BC}">
<h3 class="font-bold mb-2">正常年與聖嬰年切換器</h3>
<div class="flex gap-2 mb-3"><button type="button" data-year="0" class="${TP}">正常年</button><button type="button" data-year="1" class="${TP}">聖嬰年</button></div>
<svg viewBox="0 0 360 170" class="w-full max-w-md mx-auto" role="img" aria-label="赤道太平洋剖面示意">
<rect x="20" y="85" width="320" height="70" fill="#38bdf8" opacity=".5"/>
<ellipse data-warm cy="100" rx="75" ry="14" fill="#ef4444" opacity=".7"/>
<g fill="currentColor" font-size="13" text-anchor="middle">
<text data-rain y="35">☁ 多雨</text><text data-wind x="180" y="65"></text><text data-flow x="180" y="135"></text><text x="60" y="167">西太平洋</text><text x="300" y="167">東太平洋（祕魯）</text></g>
</svg>
<div data-info class="mt-2 ${TP}" aria-live="polite"></div>
</div>`,

labInit: function (root) {
  var q = function (s) { return root.querySelector(s); };
  var data = [
    { warm: 100, rain: 70, wind: '← 東風', flow: '← 表層海水向西', text: '<b>正常年</b><br>西側海溫、海面較高，西太平洋多雨；祕魯外海湧升流旺盛、漁獲豐富，東太平洋乾燥。氣壓東高西低。' },
    { warm: 245, rain: 285, wind: '東風減弱（有時轉西風）', flow: '表層暖水向東 →', text: '<b>聖嬰年</b><br>東側海溫上升、湧升流減弱、漁獲減少；東太平洋多雨，西太平洋乾燥。氣壓變為西側較高。' }
  ];
  var btns = root.querySelectorAll('[data-year]');
  function show(i) {
    var d = data[i];
    q('[data-warm]').setAttribute('cx', d.warm);
    q('[data-rain]').setAttribute('x', d.rain);
    q('[data-wind]').textContent = d.wind;
    q('[data-flow]').textContent = d.flow;
    q('[data-info]').innerHTML = d.text;
    btns.forEach(function (b) {
      var on = +b.dataset.year === i;
      b.setAttribute('aria-pressed', on);
      b.style.fontWeight = on ? 'bold' : 'normal';
    });
  }
  btns.forEach(function (b) { b.onclick = function () { show(+b.dataset.year); }; });
  show(0);
},

questions: [
{ id:'earth6-1', src:'模擬會考', q:'冬季時流經臺灣西側北部海域、由高緯度流向低緯度的洋流為何？', img:'', opts:['黑潮','中國沿岸流','南海海流','黑潮支流'], ans:1, exp:'冬季東北季風使中國沿岸流南下進入臺灣海峽，屬寒流。' },
{ id:'earth6-2', src:'模擬會考', q:'與正常年相比，聖嬰年時祕魯外海最可能出現何種情形？', img:'', opts:['湧升流增強、水溫下降','湧升流減弱、漁獲減少','東風增強、漁獲增加','降雨減少、更加乾燥'], ans:1, exp:'東風減弱使湧升流變弱，營養鹽減少、水溫上升、漁獲下降。' },
{ id:'earth6-3', src:'模擬會考', q:'聖嬰年時，西太平洋地區的氣候相較正常年最可能如何？', img:'', opts:['較乾燥少雨','降雨大幅增加','海面溫度必定更高','東風明顯增強'], ans:0, exp:'暖水與對流區東移，西太平洋偏乾燥少雨。' },
{ id:'earth6-4', src:'模擬會考', q:'溫室氣體使地表附近溫度升高，主要是因為它們能吸收何者？', img:'', opts:['太陽的紫外線','地表放出的紅外線','宇宙射線','月球反射的可見光'], ans:1, exp:'溫室氣體吸收地表的紅外線輻射，使能量留在地表附近。' },
{ id:'earth6-5', src:'模擬會考', q:'為保護臭氧層、管制氟氯碳化物所簽訂的國際公約是下列何者？', img:'', opts:['京都議定書','巴黎協定','蒙特婁議定書','聯合國氣候變化綱要公約'], ans:2, exp:'蒙特婁議定書管制破壞臭氧層的物質。' },
{ id:'earth6-6', src:'模擬會考', q:'下列何者最「不可能」是全球暖化造成的影響？', img:'', opts:['海平面上升','部分生物向高海拔遷移','極端天氣風險改變','氟氯碳化物排放量必然增加，形成南極臭氧洞'], ans:3, exp:'臭氧洞主因是氟氯碳化物釋出的氯原子，並非全球暖化的直接結果。' }
]
};
