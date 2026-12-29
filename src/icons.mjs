// Shared inline artwork. All pictograms are decorative alongside real text labels.
const paths = {
  arrow:'<path d="M2.5 12h18m-6-6 6 6-6 6"/>',
  upRight:'<path d="M5 19 19 5M6 5h13v13"/>',
  chevron:'<path d="m6 9 6 6 6-6"/>',
  phone:'<path d="M4.1 3h3.3l2 5-2.2 2.2c1.3 2.7 3.8 5.2 6.6 6.6l2.2-2.2 5 2v3.3c0 .8-.7 1.4-1.5 1.4C11 20.9 3.1 13 2.7 4.5 2.7 3.7 3.3 3 4.1 3Z"/>',
  pin:'<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="2.8"/>',
  mail:'<rect x="2" y="4.5" width="20" height="15" rx="2"/><path d="m3 6 9 7 9-7"/>',
  menu:'<path d="M2 6h20M2 12h20M2 18h20"/>',
  typewriter:'<path d="M5.5 10V3h13v7M9 6.5h6M2 10h20"/><path d="m4.5 10-2 8.5A2 2 0 0 0 4.5 21h15a2 2 0 0 0 2-2.5l-2-8.5"/><path d="M7 14h.3m3 0h.3m3 0h.3m3 0h.3M8 17.5h8" stroke-width="2"/>',
  close:'<path d="M5 5l14 14M5 19 19 5"/>',
  check:'<path d="m4 12 5 5L20 6"/>',
  grid:'<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
  scales:'<path d="M12 3v17m-5 1h10M4 6l4-.5 4-1.3 4 1.3L20 6M1.5 14 5 6l3.5 8m-7 0a3.65 3.65 0 0 0 7 0h-7Zm14 0L19 6l3.5 8m-7 0a3.65 3.65 0 0 0 7 0h-7Z"/><circle cx="12" cy="2.6" r="1.1"/>',
  passport:'<path d="M5 4.8 16 1v3.7M5.4 4.8H19c.8 0 1.2.5 1.2 1.3v15c0 .8-.5 1.4-1.3 1.4H5.4c-1 0-1.6-.7-1.6-1.6V6.4c0-1 .6-1.6 1.6-1.6ZM8.8 19.2h6.4"/><circle cx="12" cy="12" r="4.2"/><ellipse cx="12" cy="12" rx="1.8" ry="4.2"/><path d="M7.8 12h8.4"/>',
  talk:'<path d="M10 16H8l-5 3 1-5a7 7 0 1 1 13-6"/><path d="M22 15a5.7 5.7 0 0 1-1 3.2l.8 3.6-3.8-1.7A5.7 5.7 0 1 1 22 15Z"/><path d="M7 8h5M7 11h2"/>',
  globe:'<circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20M4 6c4.8 2.4 11.2 2.4 16 0M4 18c4.8-2.4 11.2-2.4 16 0"/>',
  bank:'<path d="M1.5 7 12 2l10.5 5v1H1.5zM3 19h18M1.5 22h21M5 10.5V17m4.7-6.5V17m4.6-6.5V17m4.7-6.5V17"/>',
  plus:'<path d="M3 12h18M12 3v18"/>'
}
export function icon(name) {
  if (!paths[name]) throw Error('Missing icon '+ name)
  return `<svg aria-hidden="true" class="icon i-${name}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`
}
