// 身強身弱（22:51 Neo 信·Sunny S803N 乙）：得令／得地／得生扶 計分，≥50 身強
// 規則：同我（比劫）與生我（印）算幫；月支本氣幫＝得令 40 分；年支、日支藏干本氣幫各 10、中餘氣各 4（得地）；年干、月干幫各 8（得生扶）
// 網頁不問出生時辰 ⇒ 時柱不計（不然中午預設會左右結果）；門檻 45 是主帥判的，⚠️ 不是古籍定數·要改只改 TH
(function(g){
const WX={甲:'木',乙:'木',丙:'火',丁:'火',戊:'土',己:'土',庚:'金',辛:'金',壬:'水',癸:'水'};
const SHENG={木:'火',火:'土',土:'金',金:'水',水:'木'};
const TH=45;
function helps(dm,x){const a=WX[dm],b=WX[x];return a===b||SHENG[b]===a;}
g.SANGUO_STRENGTH=function(ec){
  const dm=ec.getDayGan(); let s=0, parts=[];
  const mh=ec.getMonthHideGan(); if(helps(dm,mh[0])){s+=40;parts.push('得令');}
  for(const h of [ec.getYearHideGan(),ec.getDayHideGan()]) h.forEach((x,i)=>{if(helps(dm,x))s+=i===0?10:4;});
  mh.slice(1).forEach(x=>{if(helps(dm,x))s+=4;});
  for(const x of [ec.getYearGan(),ec.getMonthGan()]) if(helps(dm,x)) s+=8;
  return {score:s,strong:s>=TH};
};
})(typeof window!=='undefined'?window:globalThis);
