'use strict'

// The viewer can also be the welcome overlay on the homepage.
{
  const reset = document.getElementById('preview-reset')
  const dialog = document.getElementById('reset-confirm')
  const error = dialog.querySelector('[role=alert]')
  const base = document.body.dataset.base
  const host = window.frameElement?.id === 'review-welcome' ? window.parent : window

  reset.addEventListener('click', () => {
    error.textContent = ''
    dialog.showModal()
  })
  document.getElementById('reset-cancel').addEventListener('click', () => dialog.close())
  document.getElementById('reset-apply').addEventListener('click', () => {
    // Other GitHub Pages projects can share this origin. Only remove our exact keys.
    try {
      for (const store of [localStorage, sessionStorage]) {
        for (const name of ['drafts', 'typewriter', 'tour', 'review']) {
          store.removeItem('ladnik-' + name + ':' + base)
        }
      }
    } catch {
      error.textContent = 'Your browser blocked the reset. Allow site storage and try again.'
      return
    }
    if (location.protocol === 'file:') {
      location.replace(document.querySelector('#ab [data-choice]')?.href || '../index.html')
      return
    }
    // Navigate from nested pages so their relative assets keep their original base.
    if (host.location.pathname !== base) {
      host.location.replace(base)
    } else {
      // A fragment-only change would otherwise keep the current document.
      host.history.replaceState(null, '', base)
      host.history.scrollRestoration = 'manual'
      host.location.reload()
    }
  })
}
