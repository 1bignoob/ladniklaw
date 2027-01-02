// Primary navigation and the separate review switcher. Pages and links render without a framework.
const nav = document.querySelector('#primary')
const toggle = document.querySelector('.menu-toggle')
const chooser = document.querySelector('#ab')
const framed = document.documentElement.classList.contains('framed')
let panels = Array.from(document.querySelectorAll('.nav-drop'))
const mobile = matchMedia('(max-width: 1079px)')
const closePanels = except => panels.forEach(panel => {
  if (panel !== except) {
    panel.open = false
    panel.querySelectorAll('details[open]').forEach(child=>child.open=false)
  }
})
function showNav(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  nav.classList.toggle('expanded', open)
  if (!open) closePanels()
}
toggle.addEventListener('click', () => {
  showNav(!nav.classList.contains('expanded'))
})
mobile.addEventListener('change', () => showNav(false))
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) showNav(false)
  closePanels(event.target.closest('.nav-drop'))
})
document.addEventListener('focusin', event => {
  const current=event.target.closest('.nav-drop')
  closePanels(current)
  const federal=current?.querySelector('.federal-branch[open]')
  if(federal && !event.target.closest('.asylum-row')) federal.open=false
  if (!event.target.closest('.site-header')) showNav(false)
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const open = nav.querySelector('.nav-drop[open] .federal-branch[open]') || panels.find(p=>p.open)
  if (open) {
    open.open=false
    open.querySelector('summary').focus()
  } else if (nav.classList.contains('expanded')) {
    showNav(false)
    toggle.focus()
  }
})
nav.addEventListener('click',e=>{
  if(e.target.closest('a'))showNav(false)
})
document.documentElement.classList.add('js')

// Preserve the default split menu for history navigation. All designs use its original links.
const menuTemplate=nav.dataset.menus && nav.querySelector('.practices').cloneNode(true)
function groupNavigation(id) {
  if(!menuTemplate || (nav.dataset.grouped||'A')===id) return
  const menu=JSON.parse(nav.dataset.menus)[id]
  const shell=menuTemplate.cloneNode(true)
  const groups=Object.fromEntries([...shell.querySelectorAll('[data-group]')].map(el=>[el.dataset.group,el]))
  const row=groups.immigration.querySelector('.asylum-row')
  if(!menu.some(([,keys])=>keys==='immigration injury'))row.replaceWith(row.querySelector('a'))
  shell.querySelector('.drop-columns').replaceChildren()
  nav.querySelectorAll('.practices').forEach(el=>el.remove())
  const before=nav.firstElementChild
  for(const [name,keys] of menu) {
    const drop=shell.cloneNode(true)
    drop.open=false
    drop.querySelector('summary span').textContent=name
    const box=drop.querySelector('.drop-columns')
    for(const k of keys.split(' ')){
      const group=groups[k]
      box.append(group)
    }
    box.dataset.count=box.childElementCount
    drop.querySelector('.text-link').hidden=name!=='Practice Areas'
    nav.insertBefore(drop,before)
  }
  nav.dataset.grouped=id
  panels=Array.from(nav.querySelectorAll('.practices'))
}


// Remember the selected homepage for this tab and project. No analytics or cookies.
function setVersion() {
  if (!chooser) return
  const options = [...chooser.querySelectorAll('[data-choice]')]
  const body = document.body.dataset
  const key = 'ladnik-review:'+body.base
  let id = body.versionId || document.documentElement.dataset.design
  try {
    if (!id) id=sessionStorage.getItem(key)
  } catch { /* Storage can be disabled by the browser. */ }
  const active=options.find(a=>a.dataset.choice===id)||options[0]
  body.scheme=active.dataset.choice
  groupNavigation(body.scheme)
  if (!framed) {
    try { sessionStorage.setItem(key,active.dataset.choice) } catch {}
    chooser.querySelectorAll('[data-device]').forEach(link=>{
      const url=new URL(link.href)
      url.searchParams.set('v',active.dataset.choice)
      if (location.hash==='#stanislav-ladnik') url.hash=location.hash
      link.href=url.href
    })
  }
  options.forEach(a=>{
    if (a===active) a.setAttribute('aria-current',body.versionId?'page':'true')
    else a.removeAttribute('aria-current')
  })
  document.querySelectorAll('[data-home]').forEach(a=>a.href=active.href)
}
if (location.protocol==='file:') {
  document.querySelectorAll('a[href$="/"]').forEach(a=>{
    if (a.protocol==='file:') a.href+='index.html'
  })
}
// The two headings in A become disclosures on smaller screens.
function phoneBranches() {
  for(const box of nav.querySelectorAll('.drop-columns')) {
    if(!box.querySelector('.federal-branch'))continue
    const groups=[...box.querySelectorAll(':scope > [data-group], :scope > .nav-branch > [data-group]')]
    const nested=box.querySelector('.nav-branch')
    if(!mobile.matches) {
      if(nested)box.replaceChildren(...groups)
      continue
    }
    if(nested)continue
    const branches=[]
    for(const group of groups){
      const branch=document.createElement('details')
      branch.className='nav-branch'
      const title=document.createElement('summary')
      title.textContent=group.querySelector('.group-link').textContent
      branch.append(title,group)
      branches.push(branch)
    }
    box.replaceChildren(...branches)
  }
}

// A opens on mouse hover as well as by click. Keep the native summary controls for
// keyboard and touch. The short exit delay bridges the gap between the two columns.
function hoverMenu(target,details) {
  let timer,hovered=false
  const summary=details.querySelector('summary')
  target.addEventListener('pointerenter',event=>{
    clearTimeout(timer)
    if(event.pointerType!=='mouse'||mobile.matches||document.getElementById('review-styles'))return
    if(!details.open){
      hovered=true
      details.open=true
    }
  })
  summary.addEventListener('click',event=>{
    if(hovered && details.open && event.detail>0 && !mobile.matches)event.preventDefault()
    hovered=false
  })
  target.addEventListener('pointerleave',()=>{
    if(!hovered)return
    timer=setTimeout(()=>{
      if(!hovered || details.matches(':focus-within'))return
      details.open=false
      hovered=false
    },target===details?200:380)
  })
  details.addEventListener('toggle',()=>{
    if(details.open)return
    hovered=false
    details.querySelectorAll('details[open]').forEach(child=>child.open=false)
  })
}
const initialized=new WeakSet()
function prepareMenus() {
  setVersion()
  phoneBranches()
  const row=nav.querySelector('.asylum-row')
  if(!row||initialized.has(row))return
  initialized.add(row)
  const panel=row.closest('.nav-drop')
  hoverMenu(panel,panel)
  hoverMenu(row,row.querySelector('.federal-branch'))
}
prepareMenus()
mobile.addEventListener('change',phoneBranches)
window.addEventListener('pageshow', () => { showNav(false); prepareMenus() })

// All preview homepages animate by default, unless the visitor switches it off.
function setupTypewriter(button) {
  const key = button.dataset.typewriter
  const line = document.querySelector('.hero h1 em')
  const heading = line?.closest('h1')
  const label = heading?.textContent
  const phrases = JSON.parse(line?.dataset.phrases || '[]')
  const reduced = matchMedia('(prefers-reduced-motion: reduce)')
  const enabled = () => button.getAttribute('aria-pressed') === 'true'
  let timer

  function play(index) {
    const phrase = phrases[index]
    const next = () => play((index + 1) % phrases.length)
    if (reduced.matches) {
      line.textContent = phrase
      timer = setTimeout(next, 3000)
      return
    }
    let count = 0
    function type() {
      line.textContent = phrase.slice(0, ++count)
      if (count < phrase.length) {
        timer = setTimeout(type, 90)
      } else {
        line.classList.add('holding')
        timer = setTimeout(erase, 3000)
      }
    }
    function erase() {
      line.classList.remove('holding')
      line.textContent = phrase.slice(0, --count)
      timer = count ? setTimeout(erase, 45) : setTimeout(next, 260)
    }
    type()
  }

  function render(on) {
    clearTimeout(timer)
    button.setAttribute('aria-pressed', String(on))
    if (!line) return
    line.classList.remove('holding')
    line.classList.toggle('typing', on && !reduced.matches)
    if (on) {
      // Give screen readers a steady heading throughout the animation.
      heading.setAttribute('aria-label', label)
      line.setAttribute('aria-hidden', 'true')
      play(0)
    } else {
      line.textContent = phrases[0]
      line.removeAttribute('aria-hidden')
      heading.removeAttribute('aria-label')
    }
  }

  button.addEventListener('click', () => {
    const on = !enabled()
    render(on)
    if (location.search && !framed) {
      const url = new URL(location.href)
      url.searchParams.delete('typing')
      history.replaceState(null, '', url)
    }
    try {
      localStorage.setItem(key, on ? 'on' : 'off')
    } catch { /* Still preview on this page when storage is blocked. */ }
  })
  reduced.addEventListener('change', () => { if (enabled()) render(true) })
  if (framed) window.addEventListener('preview-typing',restore)
  else window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) render(event.newValue !== 'off')
  })
  function restore() {
    try {
      const saved = (framed ? window.frameElement.dataset.typing : localStorage.getItem(key)) !== 'off'
      if (saved !== enabled()) render(saved)
    } catch {}
  }
  window.addEventListener('pageshow', event => { if (event.persisted) restore() })
  render(document.documentElement.dataset.initialTyping !== 'off')
}
const typewriterButton = chooser?.querySelector('[data-typewriter]')
if (typewriterButton) setupTypewriter(typewriterButton)
