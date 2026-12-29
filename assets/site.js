// Primary navigation and the separate review switcher. Pages and links render without a framework.
const nav = document.querySelector('#primary')
const toggle = document.querySelector('.menu-toggle')
const chooser = document.querySelector('#ab')
const framed = document.documentElement.classList.contains('framed')
const panels = Array.from(document.querySelectorAll('.nav-drop'))
const mobile = matchMedia('(max-width: 1079px)')
const closePanels = except => panels.forEach(panel => {
  if (panel !== except) panel.open = false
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
  // The shared About page follows the homepage selected in this tab.
  const photo = document.querySelector('.profile .portrait')
  const src = active.dataset.portrait
  if (photo && src && photo.getAttribute('src') !== src) photo.src = src
}
if (location.protocol==='file:') {
  document.querySelectorAll('a[href$="/"]').forEach(a=>{
    if (a.protocol==='file:') a.href+='index.html'
  })
}
setVersion()
window.addEventListener('pageshow', () => { closePanels(); showNav(false); setVersion() })

// An opt-in preview shared by all homepages. The original HTML stays readable without JS.
function setupTypewriter(button) {
  const key = button.dataset.typewriter
  const line = document.querySelector('.hero h1 em')
  const heading = line?.closest('h1')
  const label = heading?.textContent
  const phrases = [line?.textContent, 'on your side.', 'fighting for you.', 'every step of the way.']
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
      if (on) localStorage.setItem(key, 'on')
      else localStorage.removeItem(key)
    } catch { /* Still preview on this page when storage is blocked. */ }
  })
  reduced.addEventListener('change', () => { if (enabled()) render(true) })
  if (framed) window.addEventListener('preview-typing',restore)
  else window.addEventListener('storage', event => {
    if (event.key === key || event.key === null) render(event.newValue === 'on')
  })
  function restore() {
    try {
      const saved = (framed ? window.frameElement.dataset.typing : localStorage.getItem(key)) === 'on'
      if (saved !== enabled()) render(saved)
    } catch {}
  }
  window.addEventListener('pageshow', event => { if (event.persisted) restore() })
  restore()
}
const typewriterButton = chooser?.querySelector('[data-typewriter]')
if (typewriterButton) setupTypewriter(typewriterButton)
