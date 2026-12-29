// Primary navigation and the separate review switcher. Pages and links render without a framework.
const nav = document.querySelector('#primary')
const toggle = document.querySelector('.menu-toggle')
const chooser = document.querySelector('#ab')
const panels = Array.from(document.querySelectorAll('.nav-drop, #ab'))
const mobile = matchMedia('(max-width: 1079px)')
const closePanels = except => panels.forEach(panel => {
  if (panel !== except) panel.open = false
})
function showNav(open) {
  toggle.setAttribute('aria-expanded', String(open))
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation')
  nav.classList.toggle('expanded', open)
  if (!open) closePanels(chooser)
}
toggle.addEventListener('click', () => {
  if (chooser) chooser.open = false
  showNav(!nav.classList.contains('expanded'))
})
mobile.addEventListener('change', () => showNav(false))
document.addEventListener('click', event => {
  if (!event.target.closest('.site-header')) showNav(false)
  closePanels(event.target.closest('.nav-drop, #ab'))
})
document.addEventListener('focusin', event => {
  const current=event.target.closest('.nav-drop, #ab')
  closePanels(current)
  if (!event.target.closest('.site-header')) showNav(false)
})
document.addEventListener('keydown', event => {
  if (event.key !== 'Escape') return
  const open = panels.find(p=>p.open)
  if (open) {
    open.open=false
    open.querySelector('summary').focus()
  } else if (nav.classList.contains('expanded')) {
    showNav(false)
    toggle.focus()
  }
})
document.documentElement.classList.add('js')

// Remember only the selected homepage for this tab and project. No analytics or cookies.
function setVersion() {
  if (!chooser) return
  const options = [...chooser.querySelectorAll('[data-choice]')]
  const body = document.body.dataset
  const key = 'ladnik-review:'+body.base
  let id = body.versionId
  try {
    if (id) sessionStorage.setItem(key, id)
    else id=sessionStorage.getItem(key)
  } catch { /* Storage can be disabled by the browser. */ }
  const active=options.find(a=>a.dataset.choice===id)||options[0]
  document.querySelector('[data-version]').textContent=active.dataset.choice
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
setVersion()
window.addEventListener('pageshow', () => { closePanels(); showNav(false); setVersion() })
