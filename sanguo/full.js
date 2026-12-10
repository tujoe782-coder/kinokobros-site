// s645 S645Q9｜甲＋Sunny 22391：2027 完整解讀（工作運／財運／人際·逐月）。
// 規則照搬 bazi v2 app/forecast.py analyze()（R9 事業／R10 財運／R11 人際）·流月＝該月 15 日節氣月干支（R12）。
// 同事類型表＝自訂（Ryan s645·非古籍）。命理僅供娛樂；⛔ 投資建議。
(function(){
const GAN="甲乙丙丁戊己庚辛壬癸",ZHI="子丑寅卯辰巳午未申酉戌亥";
const HIDE={"子":"癸","丑":"己癸辛","寅":"甲丙戊","卯":"乙","辰":"戊乙癸","巳":"丙庚戊","午":"丁己","未":"己丁乙","申":"庚壬戊","酉":"辛","戌":"戊辛丁","亥":"壬甲"};
const NOBLE={"甲":"丑未","戊":"丑未","庚":"丑未","乙":"子申","己":"子申","丙":"亥酉","丁":"亥酉","壬":"巳卯","癸":"巳卯","辛":"寅午"};
const OS=["正官","七殺","正印","偏印"],EX=["食神","傷官"],WE=["正財","偏財"],PE=["比肩","劫財"];
function tg(d,g){const a=GAN.indexOf(d),b=GAN.indexOf(g),same=(a%2)===(b%2),rel=((Math.floor(b/2)-Math.floor(a/2))%5+5)%5;
 return [same?"比肩":"劫財",same?"食神":"傷官",same?"偏財":"正財",same?"七殺":"正官",same?"偏印":"正印"][rel];}
function chong(z){return ZHI[(ZHI.indexOf(z)+6)%12];}
const cl=x=>Math.max(1,Math.min(5,x));
function analyze(t,c,gz){const g=gz[0],z=gz[1],sg=tg(c.dg,g),hg=tg(c.dg,HIDE[z][0]);
 if(t==="career"){const os=OS.includes(sg),oh=OS.includes(hg),ex=EX.includes(sg),ch=z===chong(c.mz);
  return {s:cl(3+os+(oh&&!os)+ex-ch),tag:ch?"change":(os||oh)?"promo":ex?"express":"calm",sg};}
 if(t==="money"){const w=WE.includes(sg),wh=WE.includes(hg),p=PE.includes(sg);
  return {s:cl(3+2*w+(wh&&!w)-p),tag:(w||wh)?"wealth":p?"spend":"calm",sg};}
 if(t==="people"){const n=NOBLE[c.dg].includes(z),p=PE.includes(sg);
  return {s:cl(3+2*n-p),tag:n?"noble":p?"rival":"calm",sg};}}
const TXT={
 career:{change:"環境會動：部門調整、換主管或你自己想走。先把作品集整理好，機會來了才接得住。",promo:"有人在看你：升遷、被交付重要案子的機會。主動接一件別人不敢接的事。",express:"適合表現：提案、簡報、做出看得見的成果。把功勞講出來。",calm:"平穩期：不求大動作，把手上的事做到沒人挑得出毛病。"},
 money:{wealth:"進帳的月份：加薪、獎金、接案都可以談，開口要數字。",spend:"花費多：朋友聚會、人情、衝動消費。先存再花。",calm:"財務平穩：照預算走就好。"},
 people:{noble:"貴人月：有人願意拉你一把，主動約前輩吃個飯。",rival:"競爭月：同事跟你搶同一塊，事情做完要留紀錄。",calm:"人際平穩：維持就好，別在群組裡多話。"}};
const COLLEAGUE={ // 自訂：流年天干十神 → 這一年要提防的同事類型
 "比肩":"跟你同類型、搶同一份功勞的同事——做完的事當天就寄信留紀錄。","劫財":"嘴甜、會分走你資源和人脈的同事——借出去的東西要寫清楚何時還。",
 "七殺":"強勢、會把壓力往下丟的主管——重要交辦要用文字確認範圍。","正官":"重規矩、愛抓流程的主管——照程序走，別被抓小辮子。",
 "傷官":"愛唱反調、當眾挑你毛病的同事——私下先對好，會議上就不會被突襲。","食神":"佛系、拖你進度的同事——分工寫清楚、截止日寫清楚。",
 "偏財":"只用錢衡量你的業務或客戶——報價留底線，別被殺價殺到虧。","正財":"斤斤計較的財務或行政——單據一次附齊。",
 "偏印":"搶你點子、說是他想到的前輩——想法先寫下來寄出去。","正印":"過度保護你、讓你長不大的上司——主動要一件自己負責的案子。"};
const GODTXT={ // 自訂：當月天干十神 → 這個月在職場的重點（一句·恁老師口吻）
 "比肩":"同儕多、比較也多：會議上有人跟你提一樣的點子。先把你的版本寄出去，時間戳就是證據。",
 "劫財":"錢和功勞都容易被分走：合作案先講好怎麼分，別等做完才談。",
 "食神":"手感好的月份：適合做作品、寫提案、把累積的東西整理成一份拿得出手的成果。",
 "傷官":"想法多、嘴也快：提意見對事不對人，別在群組裡跟主管槓。",
 "偏財":"外面的機會多：接案、業務、跨部門合作都可以談，但口頭答應的要落成文字。",
 "正財":"穩定進帳的月份：適合談加薪、核對獎金和年資，拿數字說話。",
 "七殺":"壓力大、交辦急：先問清楚截止日和範圍，做不完的提早講，別硬扛。",
 "正官":"上面在看你守不守規矩：流程照走、文件齊全，這個月最容易被記住的是可靠。",
 "偏印":"適合學新東西、換個做法：一個人想得出的點子比開會多，但別關起門太久。",
 "正印":"有長輩或主管罩你：主動請教，這個月開口問比自己摸索快。"};
const NAME={career:"工作運",money:"財運",people:"人際"};
const star=s=>"★".repeat(s)+"☆".repeat(5-s);
window.SANGUO_FULL=function(y,m,d,late){
 let s=Solar.fromYmdHms(y,m,d,12,0,0); if(late) s=s.next(1);
 const ec=s.getLunar().getEightChar(); const c={dg:ec.getDayGan(),mz:ec.getMonth()[1]};
 const ygz="丁未"; // 2027 流年（(2027-4)%10=丁,(2027-4)%12=未）
 const out={year:{},months:[],colleague:COLLEAGUE[tg(c.dg,ygz[0])],ygod:tg(c.dg,ygz[0])};
 for(const t of ["career","money","people"]) out.year[t]=analyze(t,c,ygz);
 for(let mm=1;mm<=12;mm++){const gz=Solar.fromYmd(2027,mm,15).getLunar().getMonthInGanZhiExact();
  const r={m:mm,gz};for(const t of ["career","money","people"]) r[t]=analyze(t,c,gz); out.months.push(r);}
 return out;};
window.SANGUO_RENDER=function(o,card){
 let h='<h2>2027 丁未年：你的工作運、財運、人際</h2>';
 if(card) h+=`<div class="row"><b>先記住你是${card.who}</b>${card.do}這句話，2027 整年都用得到。</div>`;
 for(const t of ["career","money","people"]){const a=o.year[t];h+=`<div class="row"><b>${NAME[t]} ${star(a.s)}</b>${TXT[t][a.tag]}</div>`;}
 h+=`<div class="row"><b>2027 要提防哪一種同事</b>${o.colleague}</div>`;
 const best=k=>o.months.filter(r=>r[k].s>=4).map(r=>r.m+"月").join("、")||"沒有特別突出的月份";
 h+=`<div class="row"><b>關鍵月份</b>工作：${best("career")}<br>財運：${best("money")}<br>貴人：${o.months.filter(r=>r.people.tag==="noble").map(r=>r.m+"月").join("、")||"今年貴人要自己找"}</div>`;
 h+='<h3>逐月</h3><table class="mt"><tr><th>月</th><th>工作</th><th>財運</th><th>人際</th></tr>';
 for(const r of o.months) h+=`<tr><td>${r.m}月</td><td>${star(r.career.s)}</td><td>${star(r.money.s)}</td><td>${star(r.people.s)}</td></tr>`;
 h+='</table>';
 for(const r of o.months){h+=`<div class="mrow"><b>${r.m} 月</b><div>${GODTXT[r.career.sg]}</div>`;
  const flags=[];if(r.career.tag==="change")flags.push("⚠️ 工作環境可能變動");if(r.money.tag==="wealth")flags.push("💰 適合談錢");if(r.money.tag==="spend")flags.push("💸 花費多");if(r.people.tag==="noble")flags.push("🤝 貴人月");if(r.people.tag==="rival")flags.push("⚔️ 有人跟你搶");
  if(flags.length)h+=`<div style="color:#b3261e;font-size:14px;margin-top:4px">${flags.join("　")}</div>`; h+='</div>';}
 return h;};
})();
