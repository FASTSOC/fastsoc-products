(()=>{
const rows=[{"m": "FS611", "pkg": "SOT23", "p": [100], "pins": ["VBUS / VCONN", "CC", "GND"], "dual": true, "mark": "611", "bh": false, "rev": "1.4"}, {"m": "FS612AL", "pkg": "SOT23", "p": [140], "pins": ["VBUS / VCONN", "CC", "GND"], "dual": true, "mark": "AL", "bh": false, "rev": "1.4"}, {"m": "FS612AH", "pkg": "SOT23", "p": [240], "pins": ["VBUS / VCONN", "CC", "GND"], "dual": true, "mark": "FS612AH", "bh": false, "rev": "1.7"}, {"m": "FS612BL", "pkg": "SOT23-5", "p": [100, 140], "pins": ["VBUS / VCONN", "NC", "CC", "FUNC", "GND"], "dual": true, "mark": "BL", "bh": false, "rev": "1.3"}, {"m": "FS612BH", "pkg": "SOT23-5", "p": [240], "pins": ["VBUS / VCONN", "NC", "CC", "FUNC", "GND"], "dual": true, "mark": "BH", "bh": true, "rev": "1.4"}, {"m": "FS612CL", "pkg": "SOT143", "p": [100, 140], "pins": ["VBUS", "CC", "FUNC", "GND"], "dual": false, "mark": "CL", "bh": false, "rev": "1.5"}, {"m": "FS612CH", "pkg": "SOT143", "p": [240], "pins": ["VBUS", "CC", "FUNC", "GND"], "dual": false, "mark": "CH", "bh": false, "rev": "1.7"}, {"m": "FS612DL", "pkg": "DFN 1×1-4", "p": [100, 140], "pins": ["VBUS", "GND", "FUNC", "CC"], "dual": false, "mark": "612L", "bh": false, "rev": "1.7"}, {"m": "FS612DH", "pkg": "DFN 1×1-4", "p": [240], "pins": ["VBUS", "GND", "FUNC", "CC"], "dual": false, "mark": "612H", "bh": false, "rev": "1.9"}], $=id=>document.getElementById(id),zh=document.documentElement.lang.startsWith('zh'),t=(a,b)=>zh?b:a
const q=new URLSearchParams(location.search),controls=['power','supply','pkg']
let selected=q.get('part')
for(const k of controls)if([...$(k).options].some(o=>o.value===q.get(k)))$(k).value=q.get(k)
const records=[...document.querySelectorAll('#records tbody tr')]
const normalize=x=>x.toLowerCase().replace(/[\s-]/g,'')
function filterDb(){
 let count=0
 for(const row of records){
  row.hidden=!!(($('charger').value&&row.dataset.group!==$('charger').value)||!normalize(row.dataset.search).includes(normalize($('device').value)))
  if(!row.hidden)count++
 }
 $('records').hidden=!count
 $('dbcount').textContent=count?t(count+' of 10 observations · Approximate W = V × A','显示 '+count+' / 10 条 · 约功率 = 电压 × 电流'):t('No matching rows. Clear filters to see all observations.','无匹配记录，请清空筛选查看全部。')
}
$('device').oninput=filterDb
$('charger').onchange=filterDb
$('clearDb').onclick=()=>{$('charger').value=$('device').value='';filterDb()}
function coverage(){
 const match=selected==='FS612AH'
 $('coverage').textContent=match?t('FS612AH only · The 240 W cable rating was not tested here.','仅对应 FS612AH · 本组测试未验证 240 W 线缆能力。'):selected?selected+t(' has no published phone observations. The reports below cover FS612AH only.',' 暂无可公开的手机实测记录。下方报告仅适用于 FS612AH。'):t('No matching design. Only FS612AH has published observations.','当前无匹配方案。仅 FS612AH 有可公开记录。')
 $('observations').hidden=!match
 $('showAH').hidden=match
 $('showAH').href=window.fsTagged?.(location.pathname+'?power=240&part=FS612AH#compat')||'?power=240&part=FS612AH#compat'
 $('lang').href=$('lang').href.split('#')[0]+(location.hash==='#compat'?'#compat':'')
 if(match)filterDb()
}
window.addEventListener('hashchange',coverage)

function display(track=false){
 const p=+$('power').value,s=$('supply').value,pkg=$('pkg').value
 const list=rows.filter(d=>d.p.includes(p)&&(pkg==='all'||pkg===d.pkg)&&(s==='VBUS'||d.dual))
 const d=list.find(x=>x.m===selected)||list[0]
 selected=d?.m||''
 const params=new URLSearchParams({power:p,supply:s,pkg})
 if(d)params.set('part',selected)
 const link=path=>{let u=new URL(path+'?'+params,location.href);return window.fsTagged?.(u.href)||u.href}
 const here=link(location.pathname)
 if(location.protocol.startsWith('http'))history.replaceState(null,'',here+location.hash)
 $('lang').href=link(zh?'emarker.html':'emarker-zh.html')
 $('result').hidden=!d;$('empty').hidden=!!d
 $('tabs').replaceChildren()
 for(const row of document.querySelectorAll('tbody tr:not([data-group])'))row.classList.toggle('active',row.cells[0].textContent===selected)
 coverage()
 if(!d){$('rfq').removeAttribute('href');$('diagram').removeAttribute('src');return}
 for(const x of list){
  let b=document.createElement('button');b.textContent=x.m;b.setAttribute('aria-pressed',x===d)
  b.onclick=()=>{selected=x.m;display(true);$('tabs').querySelector('[aria-pressed=true]').focus({preventScroll:true})}
  $('tabs').append(b)
 }
 const m=d.m
 $('part').textContent=m+'   ·   '+d.pkg
 $('func').textContent=!d.pins.includes('FUNC')?t('Fixed configuration. No FUNC pin.','固定配置，无 FUNC 引脚。'):p===100?t('Fit 270 kΩ from FUNC to GND.','FUNC 接 270 kΩ 到地。'):t('Leave FUNC open. Omit R.','FUNC 悬空，不装 R。')
 $('network').textContent=s==='VCONN'?t('One IC per plug, each powered by local VCONN. Optional 0.1 µF to ground.','两个插头各用一颗芯片，由各自 VCONN 供电。可选接 0.1 µF 到地。'):p!==240?t('VBUS to pin 1. Optional 0.1 µF from pin 1 to GND.','VBUS 直连 1 脚，1 脚可选接 0.1 µF 到地。'):t('Feed pin 1 through ','1 脚供电支路串联 ')+(d.bh?t('1 kΩ (<50 V) or 2 kΩ (<60 V). Diagram shows 1 kΩ.','1 kΩ（<50 V）或 2 kΩ（<60 V）。图示 1 kΩ。'):t('1 kΩ (<60 V).','1 kΩ（<60 V）。'))+t(' Fit 0.1 µF from pin 1 to GND.','1 脚必须接 0.1 µF 到地。')
 $('pins').textContent=d.pins.map((x,i)=>(i+1)+' '+x).join(' · ')
 $('warning').textContent=p===140?t('A reader may show 240 W. The actual limit is 28 V, 5 A (140 W).','可能表显 240 W，实际应用上限为 28 V、5 A（140 W）。'):p===240?t('Never connect 48 V directly to pin 1. Keep the supply resistor out of the load path.','严禁将 48 V 直接接到 1 脚。供电支路电阻不得串入负载通路。'):t('20 V, 5 A maximum for this configuration. Power down before changes.','本配置上限为 20 V、5 A。请断电后调整配置。')
 $('diagram').src=$('zoom').href=m+'-'+s+'.png';$('diagram').alt=m+' '+s+t(' application circuit',' 应用电路')
 $('pdf').href=m+'-'+t('EN','ZH')+'.pdf';$('pdf').textContent=m+t(' datasheet ↓',' 规格书 ↓')
 $('sch').href=m+'_'+s+'_'+p+'W.pdf'
 $('perma').href=here
 const body=m+' / '+p+' W / '+s+' / '+d.pkg+t('\r\nQuantity:\r\nDestination:\r\nApplication:','\r\n数量：\r\n目的地：\r\n应用：')
 $('rfq').href='mailto:gejing@fastsoc.com?subject='+encodeURIComponent(m+t(' sample request',' 样品申请'))+'&body='+encodeURIComponent(body)
 window.fsLinks?.()
 if(track)window.fsSelect?.()
}
for(const k of controls)$(k).onchange=()=>display(true)
$('reset').onclick=()=>{$('pkg').value='all';display(true)}
display()
})()
