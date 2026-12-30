'use strict'
// All routes and versions come from the generated pickers. External URLs never become preview sources.
const $ = selector => document.querySelector(selector)
const views = [...document.querySelectorAll('[data-view]')]
const designs = [...document.querySelectorAll('[data-design]')]
const screens = [...document.querySelectorAll('.pane')]
const page = $('#page'), size = $('#size'), stage = $('#stage')
const routes = new Set([...page.options].map(o => o.value))
const base = new URL('../', location.href)
const reviewKey = 'ladnik-review:' + document.body.dataset.base
const typingKey = 'ladnik-typewriter:' + document.body.dataset.base
const profiles = {
  desktop: [
    ['desktop','Desktop',1440,900],['laptop','Laptop',1366,768],['wide','Wide desktop',1920,1080]
  ],
  tablet: [
    ['tablet','iPad',768,1024],['large-tablet','Large iPad',1024,1366],['landscape','Landscape',1180,820]
  ],
  mobile: [
    ['iphone','iPhone Pro',402,874],['max','iPhone Pro Max',440,956],['android','Android',360,800],['small','Small phone',375,667]
  ]
}
const chosen = Object.fromEntries(Object.keys(profiles).map(key=>[key,profiles[key][0]]))
const design = id => designs.find(b=>b.dataset.design===id)
const view = id => views.find(b=>b.dataset.view===id)
let mode, primary, secondary, typing, anchor
let zoom = 0, rotated = false
let tourView = ''
const replayRequested = new URLSearchParams(location.search).get('tour')==='1'

function readLocation() {
  const params = new URLSearchParams(location.search)
  const path = (params.get('page') || '').replace(/^\/+|\/+$/g,'')
  let last, saved
  try { last=sessionStorage.getItem(reviewKey); saved=localStorage.getItem(typingKey) } catch {}
  primary = (design(params.get('v')?.toUpperCase()) || design(last) || designs[0]).dataset.design
  mode = view(params.get('view')) ? params.get('view') : location.pathname.replace(/index\.html$/,'').endsWith('/mobile/') ? 'mobile' : 'desktop'
  page.value = routes.has(path) ? path : ''
  secondary = design(params.get('vs')) && params.get('vs')!==primary ? params.get('vs') : ''
  const target = mode==='compare' ? 'mobile' : mode
  for (const [kind, list] of Object.entries(profiles)) {
    const key = params.get(kind===target?'size':kind)
    chosen[kind] = list.find(p=>p[0]===key) || list[0]
  }
  rotated=params.get('rotate')==='1'
  typing = (params.get('typing') || saved) !== 'off'
  anchor = /^#[a-z][a-z0-9-]*$/.test(location.hash) ? location.hash : ''
  zoom=0
}

function urlFor(id, direct=false) {
  const path = page.value ? page.value+'/' : design(id).dataset.path
  const url = new URL(path,base)
  if (direct) {
    url.searchParams.set('v',id)
    url.searchParams.set('typing',typing?'on':'off')
  }
  url.hash = anchor
  return url
}
function viewerURL() {
  const url = new URL(mode==='mobile'?'mobile/':'preview/',base)
  url.searchParams.set('v',primary)
  if (!['mobile','desktop'].includes(mode)) url.searchParams.set('view',mode)
  if (mode==='compare' && secondary) url.searchParams.set('vs',secondary)
  const target = mode==='compare'?'mobile':mode
  for (const [kind, profile] of Object.entries(chosen)) {
    if (profile!==profiles[kind][0]) url.searchParams.set(kind===target?'size':kind,profile[0])
  }
  if (rotated) url.searchParams.set('rotate','1')
  if (page.value) url.searchParams.set('page',page.value)
  url.searchParams.set('typing',typing?'on':'off')
  url.hash = anchor
  return url
}

// Keep in-site navigation on the same page in both panes. External resources open separately.
function connect(frame) {
  const doc = frame.contentDocument
  if (!doc) return
  if (frame===screens[0].querySelector('iframe'))editor.attach(frame)
  for (const a of doc.links) {
    const dest = new URL(a.href)
    if (!['http:','https:','file:'].includes(dest.protocol)) continue
    if (dest.origin!==base.origin || !dest.pathname.startsWith(base.pathname)) {
      a.target='_blank'
      a.rel='noopener'
      continue
    }
    const path=dest.pathname.slice(base.pathname.length).replace(/index\.html$/,'')
    const route=path.replace(/\/$/,'')
    const home=designs.some(b=>b.dataset.path===path)
    if ((!home && !routes.has(route)) || a.getAttribute('href').startsWith('#')) continue
    a.addEventListener('click', e=>{
      if (e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
      e.preventDefault()
      goTo(home?'':route,dest.hash)
    })
  }
}

// A link can be visible while a large photo is still downloading. Attach as soon as
// the frame has parsed its links. The load event also covers background tabs.
function connectWhenReady(frame) {
  let check
  function attach() {
    cancelAnimationFrame(check)
    frame.removeEventListener('load',attach)
    if(frame.isConnected) connect(frame)
  }
  function inspect() {
    if (!frame.isConnected) return
    const doc=frame.contentDocument
    if (doc && doc.URL!=='about:blank' && doc.readyState!=='loading') attach()
    else check=requestAnimationFrame(inspect)
  }
  frame.addEventListener('load',attach)
  check=requestAnimationFrame(inspect)
}

function goTo(value,hash='') {
  const change = page.value!==value || anchor!==hash
  page.value=value
  anchor=hash
  if (!change) {
    for (const frame of document.querySelectorAll('iframe')) {
      const target=frame.contentDocument?.getElementById(hash.slice(1))
      if(target)target.scrollIntoView()
      else frame.contentWindow.scrollTo(0,0)
    }
  }
  render(Boolean(change))
}

// Retain the live document when changing only the screen size.
function showScreen(pane,kind,id) {
  const [,name,w,h] = chosen[kind]
  const [width,height] = screenDimensions(kind,w,h)
  const shell = pane.querySelector('.device')
  const label = name+(kind==='mobile' && rotated && !tourView?' landscape':'')+' · '+id
  pane.hidden=false
  pane.dataset.kind=kind
  pane.querySelector('.caption').textContent=label
  const src = urlFor(id).href
  const first=pane===screens[0]
  const animate=typing&&(!first||$('#edit-panel').hidden)
  let frame = shell.querySelector('iframe')
  if (!frame || frame.src!==src || frame.dataset.previewDesign!==id) {
    if(first)editor.loading()
    frame=document.createElement('iframe')
    frame.dataset.previewDesign=id
    frame.dataset.typing=animate?'on':'off'
    frame.src=src
    shell.replaceChildren(frame)
    connectWhenReady(frame)
  } else if (frame.dataset.typing!==(animate?'on':'off')) {
    frame.dataset.typing=animate?'on':'off'
    frame.contentWindow.dispatchEvent(new Event('preview-typing'))
  }
  frame.title=label+' — '+page.selectedOptions[0].textContent
  frame.width=width
  frame.height=height
}
function scaleScreens() {
  const level=tourView?0:zoom
  for(const pane of screens) {
    if (pane.hidden) continue
    const canvas=pane.querySelector('.canvas'), bounds=pane.querySelector('.bounds'), shell=pane.querySelector('.device')
    const w=shell.offsetWidth, h=shell.offsetHeight
    if(!w || !h)continue
    const fit=Math.min((canvas.clientWidth-8)/w,(canvas.clientHeight-8)/h,1)
    const scale=Math.max(.05,fit*Math.pow(1.22,level))
    bounds.style.width=Math.round(w*scale)+'px'
    bounds.style.height=Math.round(h*scale)+'px'
    shell.style.transform='scale('+scale+')'
  }
  $('#fit span').textContent=level ? Math.round(100*Math.pow(1.22,level))+'%' : 'Fit'
  $('#in').disabled=zoom>=7
  $('#out').disabled=zoom<=-1
}
function screenDimensions(device,w,h){
  return rotated && device==='mobile' && !tourView ? [h,w] : [w,h]
}
function deviceOptions(device,otherId) {
  const pair=device==='compare'
  $('#size-label').textContent=pair?'Compare with':'Screen size'
  if (pair) {
    delete size.parentElement.dataset.device
    delete size.parentElement.dataset.resolution
    const other=designs.filter(d=>d.dataset.design!==primary).map(b=>new Option('Two phones · '+primary+' + '+b.dataset.design,b.dataset.design))
    size.replaceChildren(new Option('Desktop + mobile',''),...other)
    size.value=otherId
  } else {
    size.replaceChildren(...profiles[device].map(([key,label,w,h])=>new Option(label+' · '+screenDimensions(device,w,h).join(' × '),key)))
    size.value=chosen[device][0]
    const [,name,width,height]=chosen[device]
    size.parentElement.dataset.device=name
    size.parentElement.dataset.resolution=screenDimensions(device,width,height).join(' × ')
  }
}
// A tour can demonstrate each device without changing the saved settings or share link.
function displayDevices() {
  const device=tourView||mode
  $('#rotate').hidden=!['mobile','compare'].includes(device)
  $('#rotate').setAttribute('aria-pressed',String(rotated&&!tourView))
  stage.classList.toggle('rotated',rotated&&!tourView)
  const otherId=tourView?'':secondary
  views.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===device)))
  deviceOptions(device,otherId)
  const pair=device==='compare'
  stage.dataset.layout=pair?(otherId?'phones':'devices'):'single'
  showScreen(screens[0],pair?(otherId?'mobile':'desktop'):device,primary)
  if(pair) showScreen(screens[1],'mobile',otherId||primary)
  else {
    screens[1].hidden=true
    screens[1].querySelector('.device').replaceChildren()
  }
  scaleScreens()
}
function render(push=false) {
  try {sessionStorage.setItem(reviewKey,primary)} catch {}
  designs.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.design===primary)))
  $('#typing').setAttribute('aria-checked',String(typing))
  displayDevices()
  $('#open').href=urlFor(primary,true)
  showCode($('#open').href)
  document.title=page.selectedOptions[0].textContent+' · '+view(mode).textContent.trim()+' '+primary+' | Ladnik Law'
  if(location.protocol!=='file:') history[push?'pushState':'replaceState'](null,'',viewerURL())
}

let lastQR
function showCode(link) {
  if(lastQR===link || !window.PreviewQR)return
  const qr=new window.PreviewQR(0,0)
  qr.addData(link)
  qr.make()
  const n=qr.getModuleCount()
  let path=''
  for(let row=0;row<n;row++) for(let col=0;col<n;col++) {
    if(qr.isDark(row,col)) path+='M'+col+' '+row+'h1v1h-1z'
  }
  const svg='<svg xmlns="http://www.w3.org/2000/svg" viewBox="-4 -4 '+(n+8)+' '+(n+8)+'" shape-rendering="crispEdges" aria-hidden="true"><path d="'+path+'"/></svg>'
  $('#small-code').innerHTML=svg
  $('#code').innerHTML=svg
  $('#scan-info').textContent=page.selectedOptions[0].textContent+' · Design '+primary
  $('#direct').href=link
  lastQR=link
}
$('#scan').onclick=()=>$('dialog').showModal()
$('#close').onclick=()=>$('dialog').close()
let toast
$('#copy').onclick=async()=>{
  const url=viewerURL().href
  try {
    await navigator.clipboard.writeText(url)
    clearTimeout(toast)
    $('#notice').textContent='Preview link copied'
    toast=setTimeout(()=>$('#notice').textContent='',2400)
  } catch {
    const input=$('#manual input')
    input.value=url
    $('#manual').showModal()
    input.select()
  }
}
for (const button of views) button.onclick=()=>{
  if(mode===button.dataset.view)return
  mode=button.dataset.view
  zoom=0
  render()
}
for (const button of designs) button.onclick=()=>{
  if(secondary===button.dataset.design) secondary=primary
  primary=button.dataset.design
  render()
}
page.onchange=()=>{anchor='';render(true)}
size.onchange=()=>{
  if(mode==='compare')secondary=size.value
  else chosen[mode]=profiles[mode].find(p=>p[0]===size.value)
  zoom=0
  render()
}
$('#typing').onclick=()=>{
  typing=!typing
  try {
    localStorage.setItem(typingKey,typing?'on':'off')
  } catch {}
  render()
}
$('#rotate').onclick=()=>{rotated=!rotated;zoom=0;render()}
$('#in').onclick=()=>{zoom++;scaleScreens()}
$('#out').onclick=()=>{zoom--;scaleScreens()}
$('#fit').onclick=()=>{zoom=0;scaleScreens()}
window.addEventListener('popstate',()=>{readLocation();render()})
window.addEventListener('storage',e=>{
  if(e.key===typingKey){typing=e.newValue!=='off';render()}
})
const resize = new ResizeObserver(scaleScreens)
screens.forEach(pane=>resize.observe(pane.querySelector('.canvas')))
window.addEventListener('resize',scaleScreens)
const editor=window.previewEditor({
  frame:()=>screens[0].querySelector('iframe'),
  scope:()=>({design:primary,page:page.value||'home',title:page.selectedOptions[0].textContent}),
  base:document.body.dataset.base,
  refresh:()=>{screens[0].querySelector('iframe')?.remove();displayDevices()}
})
window.setupPreviewReset(()=>{
  editor.resetEdits()
  clearTimeout(toast)
  $('#notice').textContent='Edits cleared for all designs'
  toast=setTimeout(()=>$('#notice').textContent='',2400)
})
readLocation()
render()
if (window.setupPreviewTour) window.setupPreviewTour({
  key:'ladnik-tour:'+document.body.dataset.base,
  force:replayRequested,
  showDevice(device) {
    if (device===tourView) return
    tourView=device
    displayDevices()
  }
})
