(function(){
var W=1170,H=2532,FONT0,FONT=FONT0='-apple-system,"PingFang TC","Noto Sans TC",sans-serif';
function tip(r,card){
 if(r.career.tag==='change')return '工作可能有變動，作品集先備好';
 if(r.money.tag==='wealth')return '適合談錢，開口要數字';
 if(r.money.tag==='spend')return '花費多，先存再花';
 if(r.people.tag==='noble')return '貴人月，主動約前輩';
 if(r.people.tag==='rival')return '有人跟你搶，做完留紀錄';
 return card.do;}
function wrap(ctx,text,maxW){var lines=[],cur='';
 for(var i=0;i<text.length;i++){var t=cur+text[i];
  if(ctx.measureText(t).width>maxW&&cur){ // s645：標點不放行首（避頭點）
   if('，。、；：！？」』）'.indexOf(text[i])>=0){cur=t;continue;}
   lines.push(cur);cur=text[i];}else cur=t;}
 if(cur)lines.push(cur);return lines;}
function shape(ctx,m,col){ // 每月不同幾何，放在 30%~上緣之下的中段背景，淡
 ctx.save();ctx.strokeStyle=col;ctx.fillStyle=col;ctx.lineWidth=6;ctx.translate(0,1110);ctx.translate(W-230,1000);ctx.scale(.8,.8);ctx.translate(-(W-230),-1000);
 var k=(m-1)%6,cx=W-230,cy=1000;
 if(k===0){ctx.beginPath();ctx.arc(cx,cy,170,0,7);ctx.stroke();}
 else if(k===1){ctx.strokeRect(cx-150,cy-150,300,300);}
 else if(k===2){ctx.beginPath();ctx.moveTo(cx,cy-170);ctx.lineTo(cx+160,cy+120);ctx.lineTo(cx-160,cy+120);ctx.closePath();ctx.stroke();}
 else if(k===3){for(var i=0;i<3;i++){ctx.beginPath();ctx.arc(cx,cy,60+i*50,0,7);ctx.stroke();}}
 else if(k===4){for(var a=0;a<3;a++)for(var b=0;b<3;b++){ctx.beginPath();ctx.arc(cx-100+a*100,cy-100+b*100,14,0,7);ctx.fill();}}
 else{ctx.beginPath();ctx.moveTo(cx-160,cy);ctx.lineTo(cx,cy-160);ctx.lineTo(cx+160,cy);ctx.lineTo(cx,cy+160);ctx.closePath();ctx.stroke();}
 ctx.restore();}
// s645 S645Q11乙（22399／22400／22401）：桌布＝一張角色電影感圖；上 40% 只留背景給時間／小工具、底 12% 給手電筒相機；字只留一小行
var IMG={"劉備":"jia","孫權":"yi","關羽":"bing","諸葛亮":"ding","曹操":"wu","魯肅":"ji","趙雲":"geng","周瑜":"xin","司馬懿":"ren","郭嘉":"gui"};
function short(r){
 if(r.career.tag==='change')return '工作有變動，作品集先備好';
 if(r.money.tag==='wealth')return '適合談錢，開口要數字';
 if(r.people.tag==='noble')return '貴人月，主動約前輩';
 if(r.people.tag==='rival')return '有人跟你搶，做完留紀錄';
 if(r.money.tag==='spend')return '花費多，先存再花';
 return '穩穩做，把基本功做紮實';}
function loadImg(src){return new Promise(function(ok){var im=new Image();im.onload=function(){ok(im);};im.onerror=function(){ok(null);};im.src=src;});}
function draw(o,card,m,im){
 var I=window.SANGUO_WP_I18N,FONT=(I&&I.font)||FONT0; // s653-ja：日文頁設 SANGUO_WP_I18N；沒設＝中文原樣
 var r=o.months[m-1],c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var hue=((m-1)*30+20)%360;
 if(im){var sc=Math.max(W/im.width,H/im.height),dw=im.width*sc,dh=im.height*sc;x.drawImage(im,(W-dw)/2,(H-dh)/2,dw,dh);}
 else{ // 底圖還沒到：深色＋大字角色名當暫代（⚠️ 暫代品，不是成品）
  x.fillStyle='#1d1b19';x.fillRect(0,0,W,H);
  x.fillStyle='rgba(246,241,231,.10)';x.font='700 300px '+FONT;x.textAlign='center';x.textBaseline='middle';
  card.who.split('').forEach(function(ch,i,a){x.fillText(ch,W/2,H*0.62+(i-(a.length-1)/2)*310);});}
 // 每月色調：只在下半部薄薄一層，讓 12 張分得出來、不蓋人物
 var g=x.createLinearGradient(0,H*0.70,0,H);g.addColorStop(0,'hsla('+hue+',50%,20%,0)');g.addColorStop(1,'hsla('+hue+',50%,14%,.70)');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 // 一小行字（約 83%～87% 高）＝在人物下方、手電筒相機上方
 x.textAlign='center';x.textBaseline='alphabetic';x.shadowColor='rgba(0,0,0,.55)';x.shadowBlur=18;
 x.fillStyle='#f6f1e7';x.font='600 58px '+FONT;x.fillText(I?I.line1(m,r):'2027 · '+m+' 月　'+short(r),W/2,H*0.845);
 x.fillStyle='rgba(246,241,231,.72)';x.font='500 34px '+FONT;x.fillText(I?I.line2(card):'恁老師｜我像'+card.who,W/2,H*0.872);
 x.shadowBlur=0;
 return c.toDataURL('image/png');}
window.SANGUO_WALLPAPERS=function(o,card,el){
 var I=window.SANGUO_WP_I18N;
 var wrapEl=document.createElement('div');wrapEl.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px';
 el.appendChild(wrapEl);
 var p=document.createElement('p');p.className='note';p.textContent=I?I.note:'iPhone：長按圖片→加入照片→設為桌布';el.appendChild(p);
 return loadImg(((I&&I.base)||'wp/')+(IMG[(I&&I.imgKey)?I.imgKey(card):card.who]||'x')+'.png').then(function(im){
  el.dataset.base=im?'image':'placeholder';
  for(var m=1;m<=12;m++){var url=draw(o,card,m,im),mm=('0'+m).slice(-2);
   var d=document.createElement('div');d.style.textAlign='center';
   var ig=document.createElement('img');ig.src=url;ig.alt=I?I.alt(m):'2027 '+m+' 月桌布';ig.style.cssText='width:100%;border-radius:10px;border:1px solid #ddd';
   var a=document.createElement('a');a.href=url;a.download='nlaoshi-2027-'+mm+'.png';a.textContent=I?I.dl(m):'下載 '+m+' 月';a.style.cssText='display:block;font-size:13px;margin-top:4px;color:#b3261e';
   d.appendChild(ig);d.appendChild(a);wrapEl.appendChild(d);}});};
})();
