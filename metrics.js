(()=>{
 const id='G-4GYPGHBYRJ',key='fastsoc.metrics.v1',get=x=>document.getElementById(x)
 const product=(get('power')||document.body.dataset.family==='emarker')?'eMarker':'FS311B'
 const q=new URLSearchParams(location.search),tags=new URLSearchParams()
 const sources='reddit linkedin youtube github hackaday hackster eevblog element14 google bing facebook x twitter instagram newsletter email discord direct referral'.split(' ')
 const choices={source:sources, medium:'organic_social social video referral organic email cpc paid_social'.split(' '), campaign:['emarker','fs611','fs612','fs311b','fs311b_ports','fs311b_launch','fs311b_samples'],content:['readme','profile','article','selector','dual_port','pps','fan',...'5 6 7 8 9 10 11 12'.split(' ').map(x=>x+'v')]}
 for(const [name,list] of Object.entries(choices)){
  let k='utm_'+name,x=(q.get(k)||'').toLowerCase()
  if(list.includes(x))tags.set(k,x)
 }
 let host=document.referrer?new URL(document.referrer).hostname:''
 if(!tags.has('utm_source')&&host&&host!==location.hostname){
  let src=sources.find(s=>host===s+'.com'||host.endsWith('.'+s+'.com'))||({'youtu.be':'youtube','t.co':'x','lnkd.in':'linkedin','redd.it':'reddit'})[host]||'referral'
  tags.set('utm_source',src)
 }
 let source=tags.get('utm_source')||'direct'
 if(tags.has('utm_source')&&!tags.has('utm_medium'))tags.set('utm_medium',['google','bing'].includes(source)?'organic':'referral')
 const tagged=href=>{
  let u=new URL(href,location.href)
  for(const [k,v] of tags)u.searchParams.set(k,v)
  return u.href
 }
 const path=location.origin+location.pathname
 function update(){
  for(let a of document.links){
   let u=new URL(a.href,location.href)
   if(u.origin===location.origin&&/^https?:$/.test(u.protocol)&&/(\/|\.html)$/.test(u.pathname)&&!a.getAttribute('href').startsWith('#'))a.href=tagged(a.href)
  }
  if(get('rfq')){
   const a=get('rfq'),m=new URL(a.href)
   let body=m.searchParams.get('body').split('\r\n['+product+' / ')[0]
   a.href=a.href.split('&body=')[0]+'&body='+encodeURIComponent(body+'\r\n['+product+' / '+(tags.size?[...tags.values()].join(' / '):source)+']')
  }
 }
 window.fsLinks=update
 window.fsTagged=tagged
 if(!location.protocol.startsWith('http'))return
 let zh=document.documentElement.lang.startsWith('zh'),t=(en,cn)=>zh?cn:en
 let box=document.createElement('aside')
 box.style.cssText='background:#eef6fc;color:#17374e;font:14px/1.5 system-ui;padding:10px 5%;text-align:center'
 let allowed=false,loaded=false
 function send(){window.dataLayer.push(arguments)}
 function event(name){
  if(!allowed)return
  let val=get('v')?.value
  send('event',name,{voltage:/^([5-9]|1[012])$/.test(val)?val+'V':'unset',channel:source,product,part:get('part')?.textContent.split(' ')[0],cable_power:get('power')?.value,marker_supply:get('supply')?.value})
 }
  function add(label,fn){
   let b=document.createElement('button');b.textContent=label;b.type='button'
   b.style.cssText='margin:4px;padding:6px 12px;background:white;color:#124267;border:1px solid #7598ac;border-radius:6px;font:inherit;cursor:pointer'
   b.onclick=fn;box.append(b)
  }
 function set(state){
  allowed=state==='yes'
  window['ga-disable-'+id]=!allowed
  if(allowed&&!loaded){
   loaded=true
   window.dataLayer=window.dataLayer||[]
   send('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'})
   send('js',new Date())
   send('config',id,{page_location:tagged(path),page_referrer:'',allow_google_signals:false,allow_ad_personalization_signals:false,cookie_domain:'none',cookie_prefix:'fs311b',cookie_expires:7776000})
   let s=document.createElement('script')
   s.async=true;s.referrerPolicy='no-referrer';s.src='https://www.googletagmanager.com/gtag/js?id='+id
   document.head.append(s)
  }
  box.replaceChildren()
  if(state){
   add(t('Analytics settings','统计设置'),panel)
   document.body.append(box)
  }else panel()
 }
 function choose(value){
  try{localStorage.setItem(key,value)}catch{}
  if(value==='no'&&loaded){
   window['ga-disable-'+id]=true
   for(let pair of document.cookie.split(';')){
    let name=pair.trim().split('=')[0]
    if(name.startsWith('fs311b'))document.cookie=name+'=; Max-Age=0; Path=/'
   }
  }
  set(value)
 }
 function panel(){
  box.replaceChildren(t('Allow Google Analytics cookies for page views, traffic sources and clicks? Sample drafts include an editable source label. ','允许 Google Analytics 使用 Cookie 统计浏览、渠道和点击吗？询样邮件草稿含可编辑的渠道标签。'))
  let a=document.createElement('a');a.href='https://policies.google.com/technologies/partner-sites';a.textContent=t('Privacy','隐私说明');box.append(a)
  add(t('Allow','允许'),()=>choose('yes'));add(t('Decline','拒绝'),()=>choose('no'))
  document.body.prepend(box)
 }
 let state
 try{state=localStorage.getItem(key)}catch{}
 set(state)
 window.fsSelect=()=>event('emarker_select')
 update()
 document.addEventListener('click',e=>{
  let a=e.target.closest('a,button')
  if(!a)return
  let name=({rfq:'sample_email_click',buy:'taobao_click',save:'circuit_download',lang:'language_switch'})[a.id]
  if(a.closest('#choices'))name='select_voltage'
  if(a.href&&/\.pdf$/i.test(a.href))name='pdf_click'
  if(a.href&&/\.zip$/i.test(a.href))name=a.href.includes('KiCad')?'kicad_click':product==='eMarker'?'emarker_zip_click':'kicad_click'
  if(a.hash==='#samples')name='sample_section_click'
  if(name)event(name)
 })
 get('v')?.addEventListener('change',()=>{if(get('v').validity.valid)event('select_voltage')})
 for(let field of ['models','status'])get(field)?.addEventListener('change',()=>event('compatibility_filter'))
})()
