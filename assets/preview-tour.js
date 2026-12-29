'use strict'

// A single tour for all preview links. The steps use the live viewer and its actual site controls.
window.setupPreviewTour = function ({key, force, showDevice}) {
  const find = selector => document.querySelector(selector)
  const dialog=find('#tour'), card=find('#tour-card'), ring=find('#tour-ring')
  const next=find('#tour-next'), back=find('#tour-back'), replay=find('#tour-replay')
  const sidebar=find('aside'), phone=find('#tour-phone'), stage=find('#stage')
  const frame=()=>find('#stage iframe')
  const steps = [
    {target:'[data-view=desktop]', device:'desktop', title:'Desktop view',
      text:'See what it looks like on a computer.'},
    {target:'[data-view=tablet]', device:'tablet', title:'Tablet view',
      text:'See what it looks like on a tablet.'},
    {target:'[data-view=mobile]', device:'mobile', title:'Mobile view',
      text:'See what it looks like on a phone.'},
    {target:'[data-view=compare]', device:'compare', title:'Compare two views',
      text:'See both side by side.'},
    {target:'#page', title:'Jump to a page',
      text:'Select any page to preview.'},
    {target:'#size', title:'Screen size', text:'Try a different screen size.'},
    {target:'#versions', title:'Designs', text:'Each letter is a different design.'},
    {target:'#scan', title:'Open on your phone', text:'Scan the QR code.'},
    {target:'#open', title:'Full view', action:'Open full view', text:'See the site at full size.'},
    {target:'#ab', title:'Quick controls', action:'Finish', full:true}
  ]
  let index=0, active, previousScroll, resizeId, stopScroll
  const compact=matchMedia('(max-width: 900px)')
  const stacked=matchMedia('(max-width: 559px)')
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))

  // Expand the existing page at native scale. Every link and design stays on the same document.
  function fullView(on) {
    const site=frame()
    document.body.classList.toggle('tour-full',on)
    site.contentDocument?.documentElement.classList.toggle('framed',!on)
    if(on) site.contentWindow.scrollTo(0,0)
  }

  // Each cutout keeps the highlighted control sharp, including the scaled phone.
  function highlight(element, outline, padding, radius=10) {
    const width=dialog.clientWidth, height=dialog.clientHeight
    const r=element.getBoundingClientRect()
    const x=Math.max(2,Math.round(r.left)-padding), y=Math.max(2,Math.round(r.top)-padding)
    const right=Math.min(width-2,Math.round(r.right)+padding), bottom=Math.min(height-2,Math.round(r.bottom)+padding)
    const w=right-x, h=bottom-y
    if (w<=0 || h<=0) return
    const d=Math.min(radius,Math.floor(h/2),Math.floor(w/2))
    const path=' M'+(x+d)+' '+y+'H'+(right-d)+
      'Q'+right+' '+y+' '+right+' '+(y+d)+'V'+(bottom-d)+'Q'+right+' '+bottom+' '+(right-d)+' '+bottom+
      'H'+(x+d)+'Q'+x+' '+bottom+' '+x+' '+(bottom-d)+'V'+(y+d)+'Q'+x+' '+y+' '+(x+d)+' '+y+'Z'
    Object.assign(outline.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px',borderRadius:d+'px'})
    return {path,x,y,right,bottom,w,h}
  }

  function position() {
    if (!dialog.open || !active) return
    const step=steps[index], width=dialog.clientWidth, height=dialog.clientHeight
    const edge=width<400||height<410?9:16, gap=height<410?13:19
    const cw=card.offsetWidth, ch=card.offsetHeight
    let box=highlight(active,ring,active.matches('nav button,#ab')?2:4)
    if (!box)return
    let path='M0 0H'+width+'V'+height+'H0Z'+box.path
    const sideBySide=!phone.hidden && !stacked.matches
    if (!phone.hidden) {
      const device=frame().parentElement
      const inset=Math.max(0,box.bottom+gap+ch+16-stage.getBoundingClientRect().top)
      stage.style.setProperty('--demo-space',inset+'px')
      const scale=device.getBoundingClientRect().width/device.offsetWidth
      const radius=Math.round(parseFloat(getComputedStyle(device).borderRadius)*scale)+4
      const screen=highlight(device,phone,4,radius)
      if (screen) {
        path+=screen.path
        if(sideBySide)box=screen
      }
    }
    find('#tour-mask').style.clipPath='path(evenodd, "'+path+'")'

    // Use the inside edge of each toolbar. On phones the card drops below the control.
    const {x,y,right,bottom,w,h}=box
    const space={right:width-right,left:x,below:height-bottom,above:y}
    const order=step.full||sideBySide?['left','below','right','above']:sidebar.contains(active)&&!compact.matches?
      ['right','below','above','left']:['below','above','right','left']
    const horizontal=side=>side==='left'||side==='right'
    const side=order.find(s=>space[s]>=(horizontal(s)?cw:ch)+edge+gap) || (space.below>=space.above?'below':'above')
    const cx=x+w/2,cy=y+h/2
    const left=clamp(side==='right'?right+gap:side==='left'?x-gap-cw:cx-cw/2,edge,width-cw-edge)
    const top=clamp(side==='below'?bottom+gap:side==='above'?y-gap-ch:cy-ch/2,edge,height-ch-edge)
    card.style.left=Math.round(left)+'px'
    card.style.top=Math.round(top)+'px'
    const tip=horizontal(side)?clamp(cy-top,22,ch-22):clamp(cx-left,22,cw-22)
    card.style.setProperty('--tip',tip+'px')
    card.dataset.side=side
  }

  function align() {
    if(!dialog.open)return
    if (steps[index].full) {
      frame().contentWindow.scrollTo(0,0)
      find('#tour-description').textContent=frame().clientWidth<1000?'Swipe down at the top to see this bar.':''
    } else if(sidebar.contains(active)) {
      if(steps[index].target==='#scan')find('#tour-description').textContent=compact.matches?'Tap to show the QR code.':'Scan the QR code.'
      const box=active.getBoundingClientRect(), side=sidebar.getBoundingClientRect()
      if (box.bottom>side.bottom-7) sidebar.scrollTop+=box.bottom-side.bottom+9
      if (box.top<side.top+7) sidebar.scrollTop+=box.top-side.top-9
    }
    position()
  }
  function queueAlign() {
    if(!dialog.open)return
    cancelAnimationFrame(resizeId)
    resizeId=requestAnimationFrame(align)
  }
  const observer=new ResizeObserver(queueAlign)

  function show(n) {
    const step=steps[n]
    if(!step) return finish()
    const target=step.full?frame().contentDocument?.querySelector(step.target):find(step.target)
    if(!target || (step.full && !target.ownerDocument.documentElement.classList.contains('js'))) {
      // A visitor can step through the tour faster than the page downloads.
      if(step.full && frame().contentDocument?.readyState!=='complete') {
        next.disabled=true
        next.querySelector('span').textContent='Loading…'
        frame().addEventListener('load',()=>{if(dialog.open && index===n-1 && next.disabled)show(n)},{once:true})
        return
      }
      return finish()
    }
    observer.disconnect()
    stopScroll?.()
    stopScroll=null
    if (steps[index].full) fullView(false)
    active=target
    index=n
    phone.hidden=step.device!=='mobile'
    document.body.classList.toggle('tour-mobile',!phone.hidden)
    showDevice(step.device||'mobile')
    if (step.full) fullView(true)
    find('#tour-title').textContent=step.title
    find('#tour-description').textContent=step.text||''
    find('#tour-legend').hidden=!step.full
    find('#tour-count').textContent=(index+1)+' of '+steps.length
    find('.tour-track i').style.width=(index+1)/steps.length*100+'%'
    next.querySelector('span').textContent=step.action||'Next'
    next.disabled=false
    back.hidden=index===0
    find('#tour-skip').hidden=!!step.full
    dialog.dataset.step=step.target
    if(!dialog.open) dialog.showModal()
    if(document.activeElement!==back || back.hidden) next.focus({preventScroll:true})
    align()
    observer.observe(card)
    observer.observe(active)
    if (!phone.hidden) {
      observer.observe(frame().closest('.bounds'))
      stopScroll=demonstrateScrolling(frame(),phone)
    }
  }

  function finish() {
    if(!dialog.open)return
    observer.disconnect()
    cancelAnimationFrame(resizeId)
    stopScroll?.()
    stopScroll=null
    document.body.classList.remove('tour-mobile')
    phone.hidden=true
    if(steps[index].full) fullView(false)
    dialog.close()
    index=0
    showDevice('')
    sidebar.scrollTop=previousScroll.sidebar
    if(previousScroll.replay) frame().contentWindow.scrollTo(previousScroll.x,previousScroll.y)
  }

  function remember(value) {
    for(const store of ['localStorage','sessionStorage']) {
      try {
        if(value)window[store].setItem(key,value)
        if(window[store].getItem(key))return true
      } catch { /* A private browsing session can disable storage. */ }
    }
    return false
  }
  function start(replay=false) {
    const page=frame().contentWindow
    previousScroll={x:page.scrollX,y:page.scrollY,sidebar:sidebar.scrollTop,replay}
    show(0)
    remember('seen')
  }
  replay.addEventListener('click',()=>start(true))
  ring.addEventListener('click',()=>{if(steps[index].target==='#open')next.click()})
  next.addEventListener('click',()=>show(index+1))
  back.addEventListener('click',()=>show(index-1))
  find('#tour-skip').addEventListener('click',finish)
  dialog.addEventListener('cancel',event=>{event.preventDefault();finish()})
  dialog.addEventListener('keydown',event=>{
    if(event.altKey || event.ctrlKey || event.metaKey || event.repeat)return
    if(event.key==='ArrowLeft' && index>0)back.click()
    if(event.key==='ArrowRight')next.click()
  })
  window.addEventListener('resize',queueAlign)
  window.addEventListener('popstate',finish)
  if (force || !remember()) start()
}

// The viewer controls a same-origin document using its scroll range. No site selectors or anchors.
function demonstrateScrolling(frame, surface) {
  const events=new AbortController()
  const signal=events.signal
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let animation, restore, dragging
  const stop=()=>cancelAnimationFrame(animation)
  function begin() {
    const doc=frame.contentDocument, win=frame.contentWindow
    const page=doc?.scrollingElement
    if (!page || signal.aborted) return
    const start=win.scrollY, limit=page.scrollHeight-win.innerHeight
    if(limit<=0) return
    const move=y=>win.scrollTo({top:y,behavior:'instant'})
    restore=()=>{if (frame.contentDocument===doc) move(start)}
    const delta=start>limit/2 ? -Math.min(start,win.innerHeight*.82) : Math.min(limit-start,win.innerHeight*.82)
    // Pause briefly, scroll about one screen, then come back once. Client gestures take over.
    const first=performance.now()+340
    function tick(time) {
      const elapsed=time-first
      if(elapsed>=3100)return restore()
      const progress=Math.max(0,Math.min(1,elapsed/1250,(3100-elapsed)/1250))
      move(start+delta*(1-Math.cos(Math.PI*progress))/2)
      animation=requestAnimationFrame(tick)
    }
    if(!motion.matches) animation=requestAnimationFrame(tick)
    motion.addEventListener('change',stop,{signal})
    const scale=()=>frame.clientHeight/frame.getBoundingClientRect().height
    surface.addEventListener('wheel',e=>{
      if(e.ctrlKey)return
      e.preventDefault()
      stop()
      move(win.scrollY+e.deltaY*(e.deltaMode===1?16:e.deltaMode===2?win.innerHeight:scale()))
    },{passive:false,signal})
    surface.addEventListener('pointerdown',e=>{
      stop()
      surface.setPointerCapture(e.pointerId)
      dragging={id:e.pointerId,y:e.clientY,top:win.scrollY}
    },{signal})
    surface.addEventListener('pointermove',e=>{
      if(dragging?.id===e.pointerId)move(dragging.top+(dragging.y-e.clientY)*scale())
    },{signal})
    surface.addEventListener('lostpointercapture',()=>{dragging=null},{signal})
    surface.addEventListener('keydown',e=>{
      const amount={ArrowDown:60,ArrowUp:-60,PageDown:win.innerHeight*.8,PageUp:-win.innerHeight*.8}[e.key]
      if (!amount)return
      e.preventDefault()
      stop()
      move(win.scrollY+amount)
    },{signal})
  }
  if (frame.contentDocument?.readyState==='complete' && frame.contentWindow.location.href!=='about:blank')begin()
  else frame.addEventListener('load',begin,{once:true,signal})
  return ()=>{events.abort();stop();restore?.()}
}
