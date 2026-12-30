'use strict'

// All review interactions live in the preview. Done reloads a clean copy of the page.
window.previewEditor=function({frame,scope,base,refresh}) {
  const $=id=>document.getElementById('edit-'+id)
  const toggle=document.getElementById('edit')
  const panel=$('panel')
  const secondary=document.querySelector('#stage .pane + .pane')
  const storageKey='ladnik-drafts:'+base
  let draft,blocks=[],controller
  let all=read()
  const short=text=>text.trim().replace(/\s+/g,' ').slice(0,62)
  function read() {
    try {return JSON.parse(localStorage.getItem(storageKey)||'{}')||{}} catch {return {}}
  }
  function save() {
    if(!draft)return
    try {
      all={...all,...read(),[draft.design+'/'+draft.page]:draft}
      localStorage.setItem(storageKey,JSON.stringify(all))
      $('status').textContent='Saved in this browser'
    } catch {
      $('status').textContent='Storage unavailable. Download your drafts before closing.'
    }
  }

  function placeSections(id) {
    const list=draft.order.map(n=>blocks[n])
    const parent=list[0]?.el.parentNode
    if(!parent)return
    parent.append(...list.map(b=>b.el))
    $('block').replaceChildren(...list.map(b=>new Option(b.title,String(b.id))))
    $('block').value=String(id)
    limits()
  }
  function limits() {
    const i=$('block').selectedIndex
    $('up').disabled=i<=0
    $('down').disabled=i<0||i===blocks.length-1
  }
  function move(by) {
    const i=$('block').selectedIndex
    if(!draft||i<0||i+by<0||i+by>=blocks.length)return
    const id=draft.order[i]
    draft.order.splice(i,1)
    draft.order.splice(i+by,0,id)
    placeSections(id)
    save()
    blocks[id].el.scrollIntoView({block:'center'})
  }

  function loading() {
    controller?.abort()
    blocks=[]
    draft=null
    if(panel.hidden)return
    $('scope').textContent='Loading page…'
    $('note').value=''
    $('field').replaceChildren()
    $('order').hidden=$('position').hidden=$('wording').hidden=$('reset-moves').hidden=true
    $('note').disabled=$('field').disabled=true
    $('status').textContent=''
  }
  function attach(site) {
    if(panel.hidden||!site||site!==frame())return
    const doc=site.contentDocument,win=site.contentWindow
    const main=doc?.querySelector('main')
    if(!main||doc.getElementById('review-styles'))return
    controller?.abort()
    controller=new AbortController()
    const {signal}=controller
    const listen=(el,type,fn)=>el.addEventListener(type,fn,{capture:true,signal})
    $('note').disabled=$('field').disabled=false
    if(site.dataset.typing==='on') {
      site.dataset.typing='off'
      win.dispatchEvent(new Event('preview-typing'))
    }
    const {page,design,title}=scope()
    const key=design+'/'+page
    const styles=doc.createElement('style')
    styles.id='review-styles'
    styles.textContent=editorStyles
    doc.head.append(styles)
    blocks=[...main.children].map((el,i)=>({el,id:i,title:short(el.querySelector('h1,h2,.kicker')?.textContent||el.innerText)||'Section '+(i+1)}))
    const order=blocks.map(b=>b.id)
    all={...all,...read()}
    draft=all[key]||={page,design,title,note:'',edits:{},order}
    draft.stickies||=[]
    draft.moves||={}
    if(draft.order.length!==order.length || !order.every(id=>draft.order.includes(id)))draft.order=order
    $('scope').textContent=design+'  /  '+title
    $('note').value=draft.note
    $('order').hidden=blocks.length<2

    // Keep the original field order for earlier drafts. Edit text nodes so icons,
    // formatting and link contents survive wording changes.
    const fields=[],byNode=new Map(),items=new Map()
    const roots=[main,...doc.querySelectorAll('.site-header,.site-footer')]
    const movable='a,button,summary,.wordmark,.hero-name,[data-phrases],.portrait-wrap,img'
    function addField(node) {
      const el=node.parentElement
      if(!node.data.trim()||byNode.has(node)||el.closest('script,style,svg,noscript'))return
      const field={node,el,id:fields.length,orig:node.data}
      fields.push(field)
      byNode.set(node,field)
      el.dataset.editable=field.id
    }
    main.querySelectorAll('h1,h2,h3,p,li,summary,.hero-name,h1 em[data-phrases],.choice-title,.rows strong,.rows small').forEach(el=>{
      if(!el.children.length&&el.firstChild?.nodeType===3)addField(el.firstChild)
    })
    for(const root of roots){
      const walker=doc.createTreeWalker(root,4)
      while(walker.nextNode())addField(walker.currentNode)
      for (const el of root.querySelectorAll(movable+',[data-editable]')) {
        const item=el.closest('.choice,.portrait-wrap')||el.closest(movable)||el
        if(items.has(item)||item.closest('.backdrop')||item.matches('.mast-photo'))continue
        const label=item.matches('.seal,.large-seal')?'Logo':short(item.getAttribute('alt')||item.textContent||item.getAttribute('aria-label')||'Image')
        const id=items.size+'-'+item.localName+'-'+label
        items.set(item,{id,label,x:0,y:0})
        item.dataset.movable=''
      }
    }
    for(const f of fields) {
      const stored=draft.edits[f.id]
      if(stored?.original===f.orig)f.node.data=stored.text
    }
    $('field').replaceChildren(new Option('Select text…',''),...fields.map(f=>new Option(short(f.orig),f.id)))
    if(blocks.length>1)placeSections(draft.order[0])

    let selected,tool='',gesture,dragged=false
    const offsets=()=>draft.moves[win.innerWidth]||={}
    function describe() {
      const item=items.get(selected)
      if(!item)return
      $('target').textContent=item.x+', '+item.y+' px · '+item.label
      $('return').disabled=!item.x&&!item.y
    }
    function select(item,field) {
      selected?.removeAttribute('data-editing')
      selected=item
      selected?.setAttribute('data-editing','')
      $('field').value=field?.id??''
      $('text').value=field?.node.data.trim()||''
      $('wording').hidden=!field
      $('position').hidden=!selected
      describe()
    }
    function setTool(next) {
      tool=next
      doc.body.dataset.tool=tool
      for(const name of ['move','pin'])$(name).setAttribute('aria-pressed',String(tool===name))
      $('instructions').textContent=tool==='pin'?'Click anywhere on the page to add a note.':
        tool==='move'?'Drag an item or tap it, then use the arrows.':
        'Click a blank spot to add a note. Click text to edit it. Drag an item to move it.'
    }
    for(const name of ['move','pin'])listen($(name),'click',()=>{
      setTool(tool===name?'':name)
      select()
    })
    setTool('')
    select()
    listen($('field'),'change',()=>{
      const field=fields[$('field').value]
      setTool('')
      select(field?.el.closest('[data-movable]'),field)
      field?.el.scrollIntoView({block:'center'})
    })
    function update() {
      const f=fields[$('field').value]
      if(!f)return
      // Retain spaces around inline elements like the office name and PC.
      const input=$('text').value.trim()
      const text=input?f.orig.replace(f.orig.trim(),()=>input):''
      f.node.data=text||f.orig
      if(!text||text===f.orig)delete draft.edits[f.id]
      else draft.edits[f.id]={original:f.orig,text}
      save()
    }
    listen($('text'),'input',update)
    listen($('undo'),'click',()=>{$('text').value=fields[$('field').value].orig;update()})

    // All coordinates are CSS pixels in the frame, independent of the viewer zoom.
    function position(el,x,y) {
      const item=items.get(el)
      item.x=Math.round(x)
      item.y=Math.round(y)
      el.toggleAttribute('data-shifted',!!(item.x||item.y))
      el.style.setProperty('--move-x',item.x+'px')
      el.style.setProperty('--move-y',item.y+'px')
      if(el===selected)describe()
    }
    function commitMove(el) {
      const {x,y,id}=items.get(el)
      if(x||y)offsets()[id]={x,y}
      else delete offsets()[id]
      $('reset-moves').hidden=!Object.keys(offsets()).length
      save()
    }
    function nudge(x,y) {
      if(!selected)return
      const item=items.get(selected)
      position(selected,item.x+x,item.y+y)
      commitMove(selected)
    }
    for(const button of panel.querySelectorAll('[data-nudge]')) {
      listen(button,'click',event=>{
        const delta=button.dataset.nudge.split(',').map(v=>Number(v)*(event.shiftKey?10:1))
        nudge(...delta)
      })
    }
    listen($('return'),'click',()=>{
      if(selected){position(selected,0,0);commitMove(selected)}
    })
    listen($('reset-moves'),'click',()=>{
      delete draft.moves[win.innerWidth]
      layout()
      save()
    })
    listen(win,'keydown',event=>{
      if(event.target.closest?.('.review-sticky'))return
      if(event.key==='Escape'){setTool('');select();return}
      const keys={ArrowLeft:[-1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowRight:[1,0]}
      if(selected&&Object.hasOwn(keys,event.key)) {
        event.preventDefault()
        nudge(...keys[event.key].map(v=>v*(event.shiftKey?10:1)))
      }
    })

    // Pin each note to a point in the section beneath it, including a sticky header.
    // The note follows the section when its size or the section order changes.
    const anchors=[doc.querySelector('.site-header'),...blocks.map(b=>b.el),doc.querySelector('.site-footer')].filter(Boolean)
    const notes=new Map()
    function recordPoint(note,x,y) {
      const i=anchors.findIndex(el=>{
        const r=el.getBoundingClientRect()
        return y>=r.top&&y<=r.bottom
      })
      const r=anchors[i]?.getBoundingClientRect()
      Object.assign(note,{section:i,x:x/win.innerWidth,y:r?(y-r.top)/r.height:y+win.scrollY})
    }
    function placeNote(box,note) {
      const rect=anchors[note.section]?.getBoundingClientRect()
      const y=rect?rect.top+win.scrollY+note.y*rect.height:note.y
      box.style.left=Math.min(Math.max(4,note.x*win.innerWidth),win.innerWidth-box.offsetWidth-4)+'px'
      box.style.top=Math.max(0,y-(note.above?box.offsetHeight:0))+'px'
    }
    function layoutNotes() {
      if(!notes.size)return
      const scale=site.getBoundingClientRect().width/site.clientWidth
      const size=Math.max(16,Math.min(32,15/scale,win.innerWidth/14,win.innerHeight/8))
      doc.body.style.setProperty('--note-size',size+'px')
      for(const [box,note] of notes)placeNote(box,note)
    }
    function renderNote(note,focus=false) {
      const box=doc.createElement('div')
      box.className='review-sticky'
      box.innerHTML='<div class="note-bar"><span>⠿ &nbsp; Note</span><button aria-label="Delete note">×</button></div><textarea aria-label="Sticky note" rows="3" maxlength="4000" placeholder="Type a note…"></textarea>'
      const text=box.querySelector('textarea')
      text.value=note.text
      text.oninput=()=>{note.text=text.value;save()}
      box.querySelector('button').onclick=()=>{
        notes.delete(box)
        draft.stickies.splice(draft.stickies.indexOf(note),1)
        box.remove()
        save()
      }
      doc.body.append(box)
      notes.set(box,note)
      layoutNotes()
      if(focus&&box.getBoundingClientRect().bottom>win.innerHeight-4) {
        note.above=true
        placeNote(box,note)
      }
      if(focus)text.focus({preventScroll:true})
    }
    function addNote(x,y) {
      select()
      setTool('')
      const note={text:''}
      recordPoint(note,x,y)
      draft.stickies.push(note)
      renderNote(note,true)
      save()
    }
    function layout() {
      const moves=offsets()
      $('reset-moves').hidden=!Object.keys(moves).length
      for(const [el,item] of items) {
        const shift=moves[item.id]
        position(el,shift?.x||0,shift?.y||0)
      }
      layoutNotes()
    }
    layout()
    draft.stickies.forEach(note=>renderNote(note))
    const observer=new ResizeObserver(layoutNotes)
    for(const anchor of anchors)observer.observe(anchor)
    observer.observe(site.closest('.bounds'))
    signal.addEventListener('abort',()=>observer.disconnect())
    listen(win,'resize',layout)
    listen(win,'scroll',layoutNotes)
    listen($('order'),'click',()=>win.requestAnimationFrame(layoutNotes))

    // Stop site navigation and other actions, including link shortcuts and native
    // drag-and-drop. Review textareas and note controls keep their native behavior.
    for (const link of [...doc.links])link.removeAttribute('href')
    function block(event) {
      if(event.target.closest('.review-sticky'))return
      event.preventDefault()
      event.stopImmediatePropagation()
    }
    for(const name of ['dragstart','auxclick','contextmenu','submit'])listen(win,name,block)
    listen(win,'click',event=>{
      if(event.target.closest('.review-sticky'))return
      block(event)
      if(dragged)return
      const el=event.target.closest('[data-movable]')
      if(tool==='move'&&el){select(el);return}
      const text=event.target.closest('[data-editable]')||event.target.closest('a,summary')?.querySelector('[data-editable]')
      const node=doc.caretPositionFromPoint?.(event.clientX,event.clientY)?.offsetNode||
        doc.caretRangeFromPoint?.(event.clientX,event.clientY)?.startContainer
      const field=node?.parentElement===text?byNode.get(node):fields[text?.dataset.editable]
      if(tool==='pin'||!field) {
        if(tool!=='move')addNote(event.clientX,event.clientY)
        return
      }
      select(el||field.el.closest('[data-movable]'),field)
      $('text').focus()
      $('text').select()
    })
    listen(win,'pointerdown',event=>{
      if(event.button!==0||!event.isPrimary)return
      dragged=false
      const box=event.target.closest('.review-sticky')
      if(box&&(!event.target.closest('.note-bar')||event.target.closest('button')))return
      const el=box||event.target.closest('[data-movable]')
      if(!el||(!box&&tool==='pin'))return
      const item=box?box.getBoundingClientRect():items.get(el)
      gesture={el,box,id:event.pointerId,x:event.clientX,y:event.clientY,startX:item.x,startY:item.y}
      event.target.setPointerCapture(event.pointerId)
    })
    listen(win,'pointermove',event=>{
      if(event.pointerId!==gesture?.id)return
      const {el,box,x,y,startX,startY}=gesture
      const dx=event.clientX-x,dy=event.clientY-y
      if(!dragged&&Math.hypot(dx,dy)<4)return
      if(!dragged)select(box?null:el)
      dragged=true
      if(box) {
        const note=notes.get(box)
        note.above=false
        recordPoint(note,Math.max(4,Math.min(startX+dx,win.innerWidth-box.offsetWidth-4)),
          Math.max(0,Math.min(startY+dy,win.innerHeight-box.offsetHeight-4)))
        placeNote(box,note)
      } else position(el,startX+dx,startY+dy)
    })
    function endDrag(event) {
      if(event.pointerId!==gesture?.id)return
      if(dragged) {
        if(gesture.box)save()
        else commitMove(gesture.el)
      }
      gesture=null
    }
    for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(win,name,endDrag)
  }
  $('note').oninput=()=>{if(draft){draft.note=$('note').value;save()}}
  $('block').onchange=limits
  $('up').onclick=()=>move(-1)
  $('down').onclick=()=>move(1)
  $('reset').onclick=()=>{draft.order=blocks.map(b=>b.id);placeSections(0);save()}
  $('export').onclick=()=>{
    const blob=new Blob([JSON.stringify(all,null,2)],{type:'application/json'})
    const a=document.createElement('a')
    a.download='ladnik-design-drafts.json'
    a.href=URL.createObjectURL(blob)
    a.click()
    setTimeout(()=>URL.revokeObjectURL(a.href),1500)
  }
  function open(on) {
    panel.hidden=!on
    panel.parentElement.classList.toggle('editing',on)
    if(secondary)secondary.inert=on
    toggle.setAttribute('aria-pressed',String(on))
    panel.parentElement.scrollTop=0
    loading()
    if(on)attach(frame())
    else refresh()
  }
  toggle.onclick=()=>open(panel.hidden)
  $('done').onclick=()=>open(false)
  function resetEdits() {
    // Start with the latest saved copy, including notes written in other tabs.
    const saved=JSON.parse(localStorage.getItem(storageKey)||'{}')
    const remaining={}
    for(const [key,item] of Object.entries(saved)) {
      if(item.note || item.order?.some((id,index)=>id!==index)) {
        remaining[key]={...item,edits:{},moves:{},stickies:[]}
      }
    }
    if(Object.keys(remaining).length) localStorage.setItem(storageKey,JSON.stringify(remaining))
    else localStorage.removeItem(storageKey)
    all=remaining
    if(!panel.hidden)open(false)
  }
  // Never let an editor in a second tab save cleared changes back into storage.
  const hasEdits=item=>item && (Object.keys(item.edits||{}).length || Object.keys(item.moves||{}).length || item.stickies?.length)
  window.addEventListener('storage',event=>{
    if(event.key!==storageKey)return
    all=read()
    if(panel.hidden)return
    const current=draft && all[draft.design+'/'+draft.page]
    if(event.newValue===null || (hasEdits(draft) && !hasEdits(current)))open(false)
  })
  return {attach,loading,resetEdits}
}

// Loaded into only the same-origin page currently being reviewed.
const editorStyles=`
  body {cursor:crosshair;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;overflow-x:clip}
  [data-movable] {cursor:grab;transition:none!important}
  [data-editable] {cursor:text}
  .hero-name,.seal,.hero-portrait,.large-seal,#primary>:is(a,details),.wordmark {touch-action:none}
  [data-tool=move] [data-movable],[data-tool=move] [data-movable] * {cursor:move;touch-action:none}
  [data-tool=pin] [data-movable],[data-tool=pin] [data-movable] * {cursor:crosshair}
  body:not([data-tool=pin]) [data-movable]:hover,[data-editing] {outline:2px dashed #d59922;outline-offset:3px}
  [data-shifted] {translate:var(--move-x) var(--move-y);z-index:15}
  [data-shifted]:is(.hero-name,.wordmark small,.wordmark i) {position:relative;left:var(--move-x);top:var(--move-y);translate:none}
  .review-sticky {position:absolute;z-index:500;width:min(13em,90vw);border-radius:7px;
    background:#fff5b8;border:1px solid #dfc45e;box-shadow:0 4px 22px #07183138;
    font:600 var(--note-size,16px)/1.3 "DM Sans",Arial,sans-serif;color:#574413;overflow:hidden}
  .review-sticky:focus-within {z-index:502;box-shadow:0 0 0 2px #dfaf26,0 6px 24px #0718314d}
  .review-sticky .note-bar {display:flex;align-items:center;background:#f7df75;padding:0 2px 0 10px;
    justify-content:space-between;touch-action:none;cursor:grab}
  .review-sticky .note-bar:active {cursor:grabbing}
  .review-sticky button {width:1.4em;height:1.4em;font-size:1.5em;cursor:pointer}
  .review-sticky textarea {display:block;font:450 1em/1.35 "DM Sans",Arial,sans-serif;
    -webkit-user-select:text;user-select:text;resize:none;width:100%;border:none;outline:none;background:none;
    color:#433311;padding:9px 11px}
  .review-sticky textarea::placeholder {color:#6c572a}
`
