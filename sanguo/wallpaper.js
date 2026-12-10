(function(){
var W=1170,H=2532,FONT='-apple-system,"PingFang TC","Noto Sans TC",sans-serif';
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
function draw(o,card,m){
 var r=o.months[m-1],c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var hue=((m-1)*30+20)%360,dark=(m%2===1);
 x.fillStyle=dark?'#1d1b19':'#f6f1e7';x.fillRect(0,0,W,H);
 var g=x.createLinearGradient(0,H*0.3,0,H);
 g.addColorStop(0,'hsla('+hue+',45%,'+(dark?'40%':'60%')+',0)');
 g.addColorStop(1,'hsla('+hue+',45%,'+(dark?'40%':'60%')+','+(dark?0.28:0.30)+')');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 var ink=dark?'#f6f1e7':'#1d1b19',sub=dark?'rgba(246,241,231,.62)':'rgba(29,27,25,.58)';
 shape(x,m,'hsla('+hue+',55%,'+(dark?'62%':'42%')+',.35)');
 x.textAlign='left';x.textBaseline='alphabetic';var L=110;
 x.fillStyle='#b3261e';x.fillRect(L,905,90,8);
 x.fillStyle=ink;x.font='700 150px '+FONT;x.fillText('2027 · '+m+' 月',L,1085);
 x.fillStyle=sub;x.font='500 50px '+FONT;x.fillText('我像 '+card.who+'　'+r.gz+'月',L,1170);
 var rows=[['工作',r.career.s],['財運',r.money.s],['人際',r.people.s]];
 rows.forEach(function(rw,i){var y=1360+i*120;
  x.fillStyle=ink;x.font='600 56px '+FONT;x.fillText(rw[0],L,y);
  for(var s=0;s<5;s++){x.fillStyle=s<rw[1]?'#b3261e':(dark?'rgba(246,241,231,.18)':'rgba(29,27,25,.15)');
   x.font='62px '+FONT;x.fillText('★',L+240+s*84,y+2);}});
 x.fillStyle=sub;x.fillRect(L,1760,W-2*L,2);
 x.fillStyle=ink;x.font='600 62px '+FONT;
 var ls=wrap(x,tip(r,card),W-2*L);ls.slice(0,4).forEach(function(t,i){x.fillText(t,L,1860+i*92);});
 x.fillStyle=sub;x.font='500 36px '+FONT;x.fillText('恁老師｜三國職場生存課',L,2150);
 return c.toDataURL('image/png');}
window.SANGUO_WALLPAPERS=function(o,card,el){
 var wrapEl=document.createElement('div');wrapEl.style.cssText='display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px';
 for(var m=1;m<=12;m++){var url=draw(o,card,m),mm=('0'+m).slice(-2);
  var d=document.createElement('div');d.style.textAlign='center';
  var im=document.createElement('img');im.src=url;im.alt='2027 '+m+' 月桌布';im.style.cssText='width:100%;border-radius:10px;border:1px solid #ddd';
  var a=document.createElement('a');a.href=url;a.download='nlaoshi-2027-'+mm+'.png';a.textContent='下載 '+m+' 月';a.style.cssText='display:block;font-size:13px;margin-top:4px;color:#b3261e';
  d.appendChild(im);d.appendChild(a);wrapEl.appendChild(d);}
 el.appendChild(wrapEl);
 var p=document.createElement('p');p.className='note';p.textContent='iPhone：長按圖片→加入照片→設為桌布';el.appendChild(p);};
})();
