import {icon} from './icons.mjs'
import {designs} from './designs.mjs'

export function resetAssets(asset) {
  return `<link rel="stylesheet" href="${asset('preview-reset.css')}">
  <script defer src="${asset('preview-reset.js')}"></script>`
}

const resetLabel = viewer => viewer ? 'Reset edits' : 'Global reset'

export function resetButton(viewer=false) {
  const label=resetLabel(viewer)
  return `<button type="button" id="preview-reset" aria-label="${label}" aria-haspopup="dialog"${viewer?` data-hint="${label}"`:''}>
    ${icon('reset')}${viewer?'':'<span>'+label+'</span>'}
  </button>`
}

export function resetDialog(viewer=false) {
  const label=resetLabel(viewer)
  const description=viewer
    ? 'This clears edited text, moved elements and sticky notes on every page of designs A–D in this browser.'
    : 'This permanently deletes all Ladnik drafts, notes and preview settings for designs A–D in this browser.'
  const result=viewer
    ? 'Your page notes, section order and preview settings will stay as they are.'
    : 'You’ll start on design A with the typewriter on and the quick tour open.'
  return `<dialog id="reset-confirm" aria-labelledby="reset-title" aria-describedby="reset-description reset-result">
    <h2 id="reset-title">${label}?</h2>
    <p id="reset-description">${description}</p>
    <p id="reset-result">${result}</p>
    <p role="alert"></p>
    <div>
      <button type="button" id="reset-cancel" autofocus>Cancel</button>
      <button type="button" id="reset-apply">${label}</button>
    </div>
  </dialog>`
}

// The review homepage can host the same viewer without navigating the top window.
// Explicit full-view links and in-page anchors skip the first-visit experience.
export function welcomeScript() {
  return `
  <script>
    (() => {
      if (window!==window.top || location.hash || location.protocol==='file:') return
      const demo=location.search==='?tour=1'
      if (!demo) {
        if (location.search || location.pathname!==document.body.dataset.base) return
        const key='ladnik-tour:'+document.body.dataset.base
        try { if(localStorage.getItem(key))return } catch {
          try { if(sessionStorage.getItem(key))return } catch { return }
        }
      }
      const viewer=document.createElement('iframe')
      viewer.id='review-welcome'
      viewer.title='Website preview'
      viewer.src=demo?'./preview/?tour=1':'./preview/'
      viewer.style.cssText='position:fixed;inset:0;width:100%;height:100%;border:0;z-index:999;background:#f3f4f6'
      viewer.addEventListener('load',()=>{
        if(!viewer.contentDocument?.querySelector('#tour[open]'))return viewer.remove()
        if(demo) history.replaceState(null,'',location.pathname)
        document.documentElement.style.overflow='hidden'
        for(const child of document.body.children) if(child!==viewer)child.inert=true
        viewer.focus({preventScroll:true})
      },{once:true})
      document.body.prepend(viewer)
    })()
  </script>`
}

// The page picker and both viewers consume the same routes as the site generator.
export function reviewPage({mode,pages,asset,esc,base}) {
  const sections = [
    ['Firm',pages.filter(p=>!p.variant&&!p.path.startsWith('practices/')&&!p.path.startsWith('locations/')&&!p.path.startsWith('blog/'))],
    ['Immigration Law',pages.filter(p=>p.group==='immigration'||p.path==='practices/immigration/')],
    ['Federal Immigration Litigation',pages.filter(p=>p.path==='practices/federal/')],
    ['Personal injury',pages.filter(p=>p.group==='injury'||p.path==='practices/injury/')],
    ['Blog',pages.filter(p=>p.path.startsWith('blog/'))],
    ['Locations',pages.filter(p=>p.path.startsWith('locations/'))]
  ]
  const options = sections.map(([name,items])=>`<optgroup label="${name}">${items.map(p=>
    `<option value="${esc(p.path.slice(0,-1))}">${esc(p.label)}</option>`).join('')}</optgroup>`).join('')
  const hints={Desktop:'See the site on a computer',Tablet:'See the site on a tablet',Mobile:'See the site on a phone',Compare:'See two views side by side'}
  const views = ['Desktop','Tablet','Mobile','Compare'].map(name=>
    `<button type="button" data-hint="${hints[name]}" data-view="${name.toLowerCase()}" aria-pressed="${mode===name.toLowerCase()}">${icon(name.toLowerCase())}<span>${name}</span></button>`).join('')
  const choices=designs.map(d=>`<button type="button" data-hint="Preview design ${d.id}" data-design="${d.id}" data-path="${d.path}" aria-label="${d.id} — ${d.label}, ${d.caption}" aria-pressed="false">
    <b>${d.id}</b><span>${d.label}<small>${d.caption}</small></span>
    ${icon('check')}
  </button>`).join('')
  const title = mode==='mobile'?'Mobile preview':'Website preview'
  return `<!doctype html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${title} | Stanislav Ladnik</title>
  <meta name="robots" content="noindex,nofollow">
  <meta name="theme-color" content="#0b1c39">
  <meta name="description" content="Review Stanislav Ladnik pages on a phone, tablet or desktop and compare homepage designs side by side.">
  <link rel="icon" href="${asset('sl-logo.webp')}">
  <link rel="stylesheet" href="${asset('preview-ui.css')}">
  <link rel="stylesheet" href="${asset('preview-tour.css')}">
  ${resetAssets(asset)}
  <script defer src="${asset('preview-qr.js')}"></script>
  <script defer src="${asset('preview-tour.js')}"></script>
  <link rel="stylesheet" href="${asset('preview-edit.css')}">
  <script defer src="${asset('preview-edit.js')}"></script>
  <script defer src="${asset('preview-ui.js')}"></script>
</head>
<body data-base="${esc(base.pathname)}">
  <header>
    <h1><img src="${asset('sl-logo.webp')}" width="36" height="36" alt=""> <span>Stanislav Ladnik<small>Website preview</small></span></h1>
    <nav aria-label="Device preview">${views}</nav>
    <div class="actions">
      <a id="open" href="../" data-hint="Open full view" aria-label="Open full view" target="_blank" rel="noopener">${icon('upRight')}</a>
      <button id="copy" type="button" aria-label="Copy link" data-hint="Copy link">${icon('link')}<span>Copy link</span></button>
    </div>
  </header>
  <aside aria-label="Preview settings">
    <div id="edit-panel" hidden>
      <div class="edit-top"><strong>Edit preview</strong><button id="edit-done">Done</button></div>
      <p id="edit-scope"></p>
      <div class="edit-tools" role="group" aria-label="Edit tools">
        <button id="edit-pin" type="button" aria-pressed="false"><span aria-hidden="true">＋</span> Add note</button>
        <button id="edit-move" type="button" aria-pressed="false"><span aria-hidden="true">✥</span> Move</button>
      </div>
      <p id="edit-instructions"></p>
      <p id="edit-status" role="status"></p>
      <div id="edit-position" hidden>
        <strong id="edit-target"></strong>
        <div role="group" aria-label="Nudge selected item">
          <button aria-label="Move left" data-nudge="-1,0">←</button>
          <button aria-label="Move up" data-nudge="0,-1">↑</button>
          <button aria-label="Move down" data-nudge="0,1">↓</button>
          <button aria-label="Move right" data-nudge="1,0">→</button>
        </div>
        <button id="edit-return">Restore position</button>
      </div>
      <button id="edit-reset-moves" hidden>Reset moves at this screen size</button>
      <label>Text to edit<select id="edit-field" aria-label="Choose text"></select></label>
      <div id="edit-wording" hidden>
        <label>Suggested wording<textarea id="edit-text" rows="3" maxlength="4000"></textarea></label>
        <button id="edit-undo">Restore original text</button>
      </div>
      <label>Page notes<textarea id="edit-note" rows="2" maxlength="8000" placeholder="Ideas for this design…"></textarea></label>
      <div id="edit-order">
        <label>Section order<select id="edit-block" aria-label="Select section"></select></label>
        <div><button id="edit-up">↑ Up</button><button id="edit-down">↓ Down</button></div>
        <button id="edit-reset">Restore section order</button>
      </div>
      <button id="edit-export">Download all drafts ${icon('arrow')}</button>
      <small>Drafts stay in this browser. Leave out client and case details. Select Edit to see your changes again.</small>
    </div>
    <div class="settings">
      <label data-hint="Choose a page to preview"><span>Page</span><span class="select"><select id="page" aria-label="Page"><option value="">Home</option>${options}</select>${icon('chevron')}</span></label>
      <label data-hint="Try a different screen size"><span id="size-label">Screen size</span><span class="select"><select id="size" aria-labelledby="size-label"></select>${icon('chevron')}</span></label>
    </div>
    <div class="designs">
      <div class="section-label" id="design-label" data-hint="Choose a homepage design">Design</div>
      <div id="versions" role="group" aria-labelledby="design-label">${choices}</div>
    </div>
    <button id="typing" type="button" role="switch" aria-checked="true" aria-label="Typewriter effect" data-hint="Animate the slogan">
      ${icon('typewriter')}<span>Typewriter</span><i aria-hidden="true"></i>
    </button>
    <div class="review-tools">
      <button id="tour-replay" type="button" aria-haspopup="dialog" aria-label="Quick tour" data-hint="Replay the tour">${icon('help')}<span>Quick tour</span>${icon('arrow')}</button>
      ${resetButton(true)}
    </div>
    <button id="scan" type="button" aria-label="Show QR code" data-hint="Open on your phone" aria-haspopup="dialog">
      <span id="small-code"></span><span>Open on phone<small>Scan this code to see the page on your phone.</small></span>${icon('qr')}
    </button>
  </aside>
  <main aria-label="Interactive website preview">
    <div id="stage">
      ${[0,1].map(index=>`<section class="pane" ${index?'hidden':''}>
        <div class="caption"></div>
        <div class="canvas"><div class="bounds"><div class="device"></div></div></div>
      </section>`).join('')}
    </div>
    <div class="tools" role="group" aria-label="Preview zoom">
      <button id="rotate" hidden aria-label="Rotate phone" aria-pressed="false" data-hint="Rotate phone">${icon('rotate')}<span>Rotate</span></button>
      <button id="out" aria-label="Zoom out" data-hint="Zoom out">${icon('minus')}</button>
      <button id="fit" data-hint="Fit to window" aria-label="Fit preview to window">${icon('expand')} <span>Fit</span></button>
      <button id="in" aria-label="Zoom in" data-hint="Zoom in">${icon('plus')}</button>
      <button id="edit" aria-label="Edit preview" aria-controls="edit-panel" aria-pressed="false" data-hint="Edit preview">${icon('pencil')}<span>Edit</span></button>
    </div>
    <noscript>Enable JavaScript for the interactive preview or <a href="../">open the website</a>.</noscript>
  </main>
  <dialog aria-labelledby="scan-title">
    <button id="close" aria-label="Close">${icon('close')}</button>
    <h2 id="scan-title">Open on your phone</h2>
    <div id="code"></div>
    <p id="scan-info"></p>
    <a id="direct" target="_blank" rel="noopener" href="../">Open this page ${icon('upRight')}</a>
  </dialog>
  <dialog aria-label="Copy preview link" id="manual"><form method="dialog"><label>Preview link<input readonly></label><button>Done</button></form></dialog>
  ${tourMarkup()}
  ${resetDialog(true)}
  <div id="notice" role="status"></div>
</body>
</html>`
}

function tourMarkup() {
  const letters=designs.map(d=>d.id).join(', ')
  return `<dialog id="tour" aria-label="Quick tour" aria-describedby="tour-title tour-description">
    <div id="tour-mask" aria-hidden="true"></div>
    <div id="tour-ring" aria-hidden="true"></div>
    <div id="tour-phone" role="region" aria-label="Scroll the phone preview" tabindex="0" hidden></div>
    <div id="tour-card">
      <div class="tour-meta">
        <span>Quick tour</span>
        <span id="tour-count"></span>
        <button type="button" id="tour-skip">Skip tour</button>
      </div>
      <div class="tour-track" aria-hidden="true"><i></i></div>
      <div aria-live="polite" aria-atomic="true">
        <h2 id="tour-title"></h2>
        <p id="tour-description"></p>
        <ul id="tour-legend" hidden>
          <li><b aria-label="${letters}">A/B</b><span>Switch designs.</span></li>
          <li>${icon('typewriter')}<span>Animate the headline.</span></li>
          <li><b>${icon('desktop')}${icon('mobile')}</b><span>Switch views.</span></li>
        </ul>
      </div>
      <div class="tour-actions">
        <button type="button" id="tour-back">${icon('arrow')} Back</button>
        <button type="button" id="tour-next" autofocus><span>Next</span>${icon('arrow')}</button>
      </div>
    </div>
  </dialog>`
}
