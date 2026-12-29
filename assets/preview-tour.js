'use strict'

// A single tour for all preview links. The steps use the live viewer and its actual site controls.
window.setupPreviewTour = function ({key, force, showDevice}) {
  const find = selector => document.querySelector(selector)
  const dialog=find('#tour'), card=find('#tour-card'), ring=find('#tour-ring')
  const next=find('#tour-next'), back=find('#tour-back'), replay=find('#tour-replay')
  const sidebar=find('aside')
  const frame=()=>find('#stage iframe')
  const names = [...document.querySelectorAll('[data-design]')].map(b=>b.dataset.design)
  const steps = [
    {target:'[data-view=desktop]', device:'desktop', title:'Desktop view',
      text:'Choose Desktop to see the site on a computer. Scroll and follow links inside the preview.'},
    {target:'[data-view=tablet]', device:'tablet', title:'Tablet view',
      text:'Choose Tablet for an iPad view. Try Landscape in the screen size menu to turn it sideways.'},
    {target:'[data-view=mobile]', device:'mobile', title:'Mobile view',
      text:'Choose Mobile to see the phone layout. Open the menu or tap a practice area to explore.'},
    {target:'[data-view=compare]', device:'compare', title:'Compare two views',
      text:'See desktop and mobile together, or pick a second design under Compare with to see two phones.'},
    {target:'#page', title:'Jump to a page',
      text:'Use Page to jump straight to a practice area, a location or any other page.'},
    {target:'#size', title:'Choose a screen size',
      text:'Try iPhone Pro, Pro Max, Android or a small phone. Desktop and Tablet have their own sizes too.'},
    {target:'#versions', title:'Explore the designs',
      text:'Each letter ('+names.join(', ')+') represents a homepage design. Compare the logos, practice links and portraits.'},
    {target:'#scan', title:'Try it on your phone',
      text:'Scan this QR code with your phone’s camera to open the selected page and design. Tap the code to enlarge it.'},
    {target:'#open', title:'Open full view', action:'Open full view',
      text:'Use the arrow to open the site in a new tab. Try the full view here to see its shortcuts.'},
    {target:'#ab', title:'Full view controls', action:'Finish tour', full:true}
  ]
  let index=0, active, previousScroll, resizeId
  const compact=matchMedia('(max-width: 900px)')
  const clamp=(value,min,max)=>Math.max(min,Math.min(max,value))

  // Expand the existing page at native scale. Every link and design stays on the same document.
  function fullView(on) {
    const site=frame()
    document.body.classList.toggle('tour-full',on)
    site.contentDocument?.documentElement.classList.toggle('framed',!on)
    if(on) site.contentWindow.scrollTo(0,0)
  }

  function position() {
    if (!dialog.open || !active) return
    const step=steps[index], width=dialog.clientWidth, height=dialog.clientHeight
    const edge=width<400||height<410?9:16, gap=height<410?13:19
    const r=active.getBoundingClientRect(), padding=active.matches('nav button,#ab')?2:4
    const x=Math.max(2,Math.round(r.left)-padding), y=Math.max(2,Math.round(r.top)-padding)
    const right=Math.min(width-2,Math.round(r.right)+padding), bottom=Math.min(height-2,Math.round(r.bottom)+padding)
    const w=right-x, h=bottom-y
    if (w<=0 || h<=0) return
    // Cut out a single rounded opening in the blur. The control itself remains sharp.
    const d=Math.min(10,Math.floor(h/2))
    const path='M0 0H'+width+'V'+height+'H0Z M'+(x+d)+' '+y+'H'+(right-d)+
      'Q'+right+' '+y+' '+right+' '+(y+d)+'V'+(bottom-d)+'Q'+right+' '+bottom+' '+(right-d)+' '+bottom+
      'H'+(x+d)+'Q'+x+' '+bottom+' '+x+' '+(bottom-d)+'V'+(y+d)+'Q'+x+' '+y+' '+(x+d)+' '+y+'Z'
    find('#tour-mask').style.clipPath='path(evenodd, "'+path+'")'
    Object.assign(ring.style,{left:x+'px',top:y+'px',width:w+'px',height:h+'px'})

    // Use the inside edge of each toolbar. On phones the card drops below the control.
    const cw=card.offsetWidth, ch=card.offsetHeight
    const space={right:width-right,left:x,below:height-bottom,above:y}
    const order=step.full?['left','below','right','above']:sidebar.contains(active)&&!compact.matches?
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
      find('#tour-description').textContent=frame().clientWidth<1000?
        'At the top of the page, pull down slightly to reveal this bar.':'Use the bar on the right to keep reviewing.'
    } else if(sidebar.contains(active)) {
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
    if (steps[index].full) fullView(false)
    active=target
    index=n
    showDevice(step.device||'mobile')
    if (step.full) fullView(true)
    find('#tour-title').textContent=step.title
    find('#tour-description').textContent=step.target==='#scan' && compact.matches?
      'Tap the QR icon to show a code. Scan it with a phone camera to open this page and design.':step.text||''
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
  }

  function finish() {
    if(!dialog.open)return
    observer.disconnect()
    cancelAnimationFrame(resizeId)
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
