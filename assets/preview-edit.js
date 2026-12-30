'use strict'

// Drafts never change the source page. A fresh frame restores the published view on exit.
window.previewEditor=function({frame,scope,base,refresh}) {
  const $=id=>document.getElementById('edit-'+id)
  const toggle=document.getElementById('edit')
  const panel=$('panel')
  const storageKey='ladnik-drafts:'+base
  let all={},draft,fields=[],blocks=[],selected,controller
  // Merge other pages saved in another tab before writing this draft.
  function read() {
    try { return JSON.parse(localStorage.getItem(storageKey)||'{}')||{} } catch { return {} }
  }
  all=read()
  const save=()=>{
    if(!draft)return
    try {
      all={...all,...read(),[draft.design+'/'+draft.page]:draft}
      localStorage.setItem(storageKey,JSON.stringify(all))
      $('status').textContent='Saved on this device'
    } catch {
      $('status').textContent='Browser storage unavailable. Download your drafts before closing.'
    }
  }
  const short=text=>text.trim().replace(/\s+/g,' ').slice(0,62)
  function selectText(i) {
    selected?.removeAttribute('data-editing')
    selected=fields[i]?.el
    $('field').value=i
    $('text').disabled=$('undo').disabled=!selected
    $('text').value=selected?.textContent||''
    selected?.setAttribute('data-editing','')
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
    const id=draft.order[i]
    if(i<0||i+by<0||i+by>=blocks.length)return
    draft.order.splice(i,1)
    draft.order.splice(i+by,0,id)
    placeSections(id)
    save()
    blocks[id].el.scrollIntoView({block:'center'})
  }
  function loading() {
    controller?.abort()
    fields=[]
    blocks=[]
    draft=null
    if(panel.hidden)return
    $('scope').textContent='Loading page…'
    $('note').value=''
    $('field').replaceChildren()
    $('order').hidden=true
    $('note').disabled=$('field').disabled=true
    selectText('')
  }
  function attach(site) {
    if(panel.hidden||!site||site!==frame())return
    const doc=site.contentDocument
    if(!doc?.querySelector('main')||doc.getElementById('review-styles'))return
    controller?.abort()
    controller=new AbortController()
    $('note').disabled=$('field').disabled=false
    // Keep the opening slogan still while the reviewer edits the text.
    if(site.dataset.typing==='on') {
      site.dataset.typing='off'
      site.contentWindow.dispatchEvent(new Event('preview-typing'))
    }
    const {page,design,title}=scope()
    const key=design+'/'+page
    const main=doc.querySelector('main')
    const styles=doc.createElement('style')
    styles.id='review-styles'
    styles.textContent='[data-editable]{cursor:text}[data-editing],[data-editable]:hover{outline:2px dashed #cd9431;outline-offset:3px;background-color:#eabd681e}'
    doc.head.append(styles)
    fields=[...main.querySelectorAll('h1,h2,h3,p,li,summary,.hero-name,h1 em[data-phrases],.choice-title,.rows strong,.rows small')].filter(el=>!el.children.length&&el.textContent.trim()).map((el,i)=>{
      el.setAttribute('data-editable','')
      return {el,id:i,orig:el.textContent}
    })
    blocks=[...main.children].map((el,i)=>({el,id:i,title:short(el.querySelector('h1,h2,.kicker')?.textContent||el.innerText)||'Section '+(i+1)}))
    const order=blocks.map(b=>b.id)
    all={...all,...read()}
    draft=all[key]||={page,design,title,note:'',edits:{},order}
    if(draft.order.length!==order.length || !order.every(id=>draft.order.includes(id)))draft.order=order
    for(const f of fields){
      const saved=draft.edits[f.id]
      if(saved && saved.original===f.orig)f.el.textContent=saved.text
    }
    $('scope').textContent=design+'  /  '+title
    $('note').value=draft.note
    $('status').textContent='Select text in the preview to revise it.'
    $('field').replaceChildren(new Option('Select text…',''),...fields.map(f=>new Option(short(f.orig),f.id)))
    $('order').hidden=blocks.length<2
    if(blocks.length>1)placeSections(draft.order[0])
    selectText('')
    doc.addEventListener('click',event=>{
      const field=fields.find(f=>f.el===event.target)
      if(!field)return
      event.preventDefault()
      event.stopImmediatePropagation()
      selectText(field.id)
      $('text').focus()
    },{capture:true,signal:controller.signal})
  }
  function update() {
    const i=$('field').value
    const f=fields[i]
    if(!f)return
    const text=$('text').value
    f.el.textContent=text||f.orig
    if(!text||text===f.orig)delete draft.edits[i]
    else draft.edits[i]={original:f.orig,text}
    save()
  }
  $('field').onchange=()=>{selectText($('field').value);selected?.scrollIntoView({block:'center'})}
  $('text').oninput=update
  $('undo').onclick=()=>{$('text').value=fields[$('field').value].orig;update()}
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
    toggle.setAttribute('aria-pressed',String(on))
    panel.parentElement.scrollTop=0
    loading()
    if(on)attach(frame())
    else {
      selected=null
      refresh()
    }
  }
  toggle.onclick=()=>open(panel.hidden)
  $('done').onclick=()=>open(false)
  return {attach,loading}
}
