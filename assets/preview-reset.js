'use strict'

// The device viewer supplies its own edit reset. Only the full-page bar clears settings.
window.setupPreviewReset = function (resetEdits) {
  const reset = document.getElementById('preview-reset')
  const dialog = document.getElementById('reset-confirm')
  const error = dialog.querySelector('[role=alert]')
  const base = document.body.dataset.base

  reset.addEventListener('click', () => {
    error.textContent = ''
    dialog.showModal()
  })
  document.getElementById('reset-cancel').addEventListener('click', () => dialog.close())
  document.getElementById('reset-apply').addEventListener('click', () => {
    // Other GitHub Pages projects can share this origin. Only remove our exact keys.
    try {
      if (resetEdits) {
        resetEdits()
        dialog.close()
        return
      }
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
    if (location.pathname !== base) {
      location.replace(base)
    } else {
      // A fragment-only change would otherwise keep the current document.
      history.replaceState(null, '', base)
      history.scrollRestoration = 'manual'
      location.reload()
    }
  })
}
if (document.getElementById('ab') && !window.frameElement?.dataset.previewDesign) window.setupPreviewReset()
