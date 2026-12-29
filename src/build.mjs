import {mkdirSync,writeFileSync,cpSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {basename, join, resolve, dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {firm, groups, services, locations, faqs} from './content.mjs'
import {icon} from './icons.mjs'
import {designs, portraitFile} from './designs.mjs'
import {reviewPage, welcomeScript} from './review.mjs'

const project = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const [directory, url] = process.argv.slice(2).filter(arg=>!arg.startsWith('--'))
const out = resolve(directory || project)
const base = new URL(url || 'https://1bignoob.github.io/ladniklaw/')
if (!base.pathname.endsWith('/') || base.protocol!=='https:') throw Error('Supply an HTTPS base URL ending in /')
const publish = process.argv.includes('--production')
if (publish && base.hostname.endsWith('github.io')) throw Error('Use the firm domain for the indexable site.')
const byId = new Map(designs.map(d=>[d.id,d]))
if (byId.size!==designs.length || new Set(designs.map(d=>d.path)).size!==designs.length) throw Error('Duplicate design ID or URL')
const portraits = Object.fromEntries(designs.map(d=>[d.id,portraitFile(d)]))
const selected = process.argv.find(a=>a.startsWith('--variant='))?.split('=')[1] || 'A'
if (!byId.has(selected)) throw Error('Select a design from '+[...byId.keys()].join(', '))
const defaultVersion = publish ? selected : 'A'
const navPages = {about:'about/', contact:'contact/', faq:'faq/', practices:'practice-areas/', locations:'locations/'}
const area = slug=>'practices/'+slug+'/'
const city = slug=>'locations/'+slug+'/'
const list = (items,fn)=>items.map(fn).join('')
const esc = value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;')
const full = path=>new URL(path,base).href
const address = `${firm.street}, ${firm.city}, ${firm.state} ${firm.zip}`
const tel = `tel:${firm.tel}`
const mail = `mailto:${firm.email}`
const groupList = Object.entries(groups)
const items = key=>services.filter(s=>s.group===key)
const files = []
function write(path,contents) {
  const dest=join(out,path)
  mkdirSync(dirname(dest),{recursive:true})
  writeFileSync(dest,contents)
}
if (out!==project) cpSync(join(project,'assets'),join(out,'assets'),{
  recursive:true,filter:path=>!publish || !basename(path).startsWith('preview-')
})

let route='', root='./'
const link=path=>root+path
// Keep the CSS and script in sync with newly published HTML on a cached Pages site.
const revisions = new Map(['site.css','site.js','preview-ui.css','preview-ui.js','preview-qr.js','preview-tour.css','preview-tour.js'].map(name=>[
  name, createHash('sha256').update(readFileSync(join(project,'assets',name))).digest('hex').slice(0,10)
]))
const asset=name=>link('assets/'+name)+(revisions.has(name)?'?v='+revisions.get(name):'')
const homeLink=(label,cls='')=>`<a class="${cls}" data-home href="${root}">${label}</a>`
const navLink=(path,label,cls='')=>`<a class="${cls}" href="${link(path)}"${path===route?' aria-current="page"':''}>${esc(label)}</a>`
const external=([label,url])=>`<a class="resource" href="${esc(url)}">${esc(label)} ${icon('upRight')}</a>`
const more=(path,label)=>`<a class="text-link" href="${link(path)}">${esc(label)} ${icon('arrow')}</a>`
const cta=(label='Free Consultation')=>`<a class="gold-button" href="${link(navPages.contact)}">${label}${icon('upRight')}</a>`
const logo=cls=>`<img class="${cls}" width="388" height="387" src="${asset('sl-logo.webp')}" alt="">`
const brand=(big=false)=>homeLink(`${big?'':logo('seal')}<span class="wordmark">Ladnik Law Group<small>Injury &amp; Immigration Attorneys</small></span>`,'brand')
function scene(name,cls='scene',priority=false) {
  const bridge=name==='brooklyn-bridge'
  const sizes=cls==='card-photo'?'(max-width: 720px) 42vw, (max-width: 1440px) 21vw, 290px':bridge?'100vw':'(max-width: 720px) 100vw, 70vw'
  return `<img class="${cls}" src="${asset(name+'.webp')}" srcset="${asset(name+'-sm.webp')} ${bridge?1120:740}w, ${asset(name+'.webp')} ${bridge?1921:1320}w" sizes="${sizes}" alt="" width="${bridge?1921:1320}" height="${bridge?819:660}" ${priority?'fetchpriority="high"':'loading="eager"'}>`
}
const kicker=t=>`<p class="kicker">${esc(t)}</p>`
const menuGroup=([key,g])=>`<div>${navLink(area(key),g.name,'group-link')}${list(items(key),s=>navLink(area(s.slug),s.name))}</div>`
function header(large){
  return `<header class="site-header">
    <div class="wrap head-inner">
      ${brand(large)}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary" aria-label="Open navigation">${icon('menu')}${icon('close')}</button>
      <nav id="primary" aria-label="Main">
        <details class="nav-drop practices"><summary>Practice Areas ${icon('chevron')}</summary>
          <div class="drop-panel"><div class="drop-columns">${list(groupList,menuGroup)}</div>${more(navPages.practices,'All practice areas')}</div>
        </details>
        ${navLink(navPages.about,'About')}
        <details class="nav-drop"><summary>Locations ${icon('chevron')}</summary><div class="drop-panel">
          ${list(locations,l=>navLink(city(l.slug),l.name))}${more(navPages.locations,'All locations')}
        </div></details>
        ${navLink(navPages.faq,'FAQs')}${navLink(navPages.contact,'Contact')}
      </nav>
      <div class="head-contact"><a href="${tel}" class="call" aria-label="Call ${firm.phone}">${icon('phone')}<span>${firm.phone}</span></a>${cta()}</div>
    </div>
  </header>`
}
function switcher(variant){
  if(publish)return ''
  const current=byId.get(variant)||designs[0]
  const page=variant?'':'&amp;page='+encodeURIComponent(route.slice(0,-1))
  const profilePhoto=id=>route===navPages.about ? ` data-portrait="${asset(portraits[id])}"` : ''
  return `<nav class="preview" id="ab" aria-label="Compare homepage designs">
    <span class="ab-label" aria-hidden="true">A/B</span>
    <button type="button" data-typewriter="${esc(typewriterKey)}" aria-label="Homepage typewriter effect" aria-pressed="false">
      ${icon('typewriter')}<span aria-hidden="true">Typewriter</span>
    </button>
    ${list(designs,({id,path,layout,logo})=>`<a data-choice="${id}"${profilePhoto(id)} href="${link(path)}" aria-label="${id} — ${layout}, ${logo.toLowerCase()} logo"${id===current.id?' aria-current="'+(variant?'page':'true')+'"':''}><b>${id}</b><span>${layout} · ${logo} logo</span></a>`)}
    <div class="devices" role="group" aria-label="Device preview">
      <a data-device="desktop" href="${link('preview/')}?v=${current.id}${page}" aria-label="Desktop preview">${icon('desktop')}<span>Desktop preview</span></a>
      <a data-device="mobile" href="${link('mobile/')}?v=${current.id}${page}" aria-label="Mobile preview">${icon('mobile')}<span>Mobile preview</span></a>
    </div>
  </nav>
  <script>
    // Start at the real page header before first paint. The strip stays reachable by scrolling up.
    if (!document.documentElement.classList.contains('framed')) {
      const strip = document.getElementById('ab')
      const compact = matchMedia('(max-width: 999px)')
      let inset = 0
      function alignPreview() {
        const atTop = scrollY <= inset
        inset = compact.matches ? strip.offsetHeight : 0
        if (atTop && !location.hash && scrollY !== inset) scrollTo(0, inset)
      }
      alignPreview()
      compact.addEventListener('change', alignPreview)
      // A refresh can restore the exposed strip after the browser's first layout.
      if (performance.getEntriesByType('navigation')[0]?.type === 'reload') {
        addEventListener('pageshow', () => requestAnimationFrame(alignPreview), {once:true})
      }
    }
  </script>`
}
// Each comparison frame has its own design. A direct link can also carry a page's review settings.
const typewriterKey = 'ladnik-typewriter:' + base.pathname
const prepareReview = `<script>
    {
      const frame = window.frameElement?.dataset
      const params = new URLSearchParams(location.search)
      const root = document.documentElement
      if (frame?.previewDesign) root.classList.add('framed')
      const id = frame?.previewDesign || params.get('v')
      if (id) root.dataset.design = id
      const typing = frame?.typing || params.get('typing')
      try {
        if (!frame?.previewDesign && ['on','off'].includes(typing)) {
          if (typing === 'on') localStorage.setItem(${JSON.stringify(typewriterKey)},'on')
          else localStorage.removeItem(${JSON.stringify(typewriterKey)})
        }
      } catch {}
    }
  </script>
  `
// Prevent a flash of the complete headline on replay. A failed script still leaves readable text.
const prepareTypewriter = `<script>
    try {
      if ((window.frameElement?.dataset.typing || localStorage.getItem(${JSON.stringify(typewriterKey)})) === 'on') {
        document.documentElement.classList.add('typing-pending')
        document.addEventListener('DOMContentLoaded', () => document.documentElement.classList.remove('typing-pending'))
      }
    } catch {}
  </script>
  `
function footer(){
  return `<footer class="site-footer">
    <div class="wrap">
      <div class="foot-top">
        <div>${brand()}<p>${esc(firm.name)}</p><div class="social">${list(Object.entries(firm.socials),([n,u])=>`<a href="${u}">${n}</a>`)}</div></div>
        <div><h2>Practice areas</h2>${list(groupList,([k,g])=>navLink(area(k),g.name))}${navLink(navPages.practices,'All services')}</div>
        <div><h2>Our firm</h2>${navLink(navPages.about,'About us')+navLink(navPages.locations,'Locations')+navLink(navPages.faq,'FAQs')+navLink(navPages.contact,'Contact')}</div>
        <div><h2>Brooklyn office</h2><a href="${esc(firm.directions)}">${firm.street}<br>Brooklyn, NY 11235</a><a href="${tel}">${firm.phone}</a><a href="${mail}">${firm.email}</a></div>
      </div>
      <div class="legal"><p><strong>Attorney Advertising.</strong> This site provides general information only. Ask a lawyer about your situation before relying on it. Contacting the office does not create an attorney-client relationship. Please wait until representation is confirmed before sending confidential information. Prior results do not guarantee a similar outcome.</p>
      <p>The city, family and accident scenes are AI-generated illustrations. They do not depict clients or actual cases.</p>
      <p>© ${new Date().getFullYear()} ${esc(firm.name)}</p></div>
    </div>
  </footer>`
}
function choices(buttons=false,labels='Explore practice'){
  return `<div class="choices ${buttons?'buttons':'cards'}">${list(groupList,([key,g])=>`
    <a class="choice ${key}" href="${link(area(key))}">
      <span class="choice-inner">${icon(g.icon)}<span class="choice-title">${g.name}</span>
        <span class="choice-action">${buttons?'':labels} ${icon('arrow')}</span>
      </span>
      ${buttons?'':`<span class="card-image">${scene(g.image,'card-photo')}</span>`}
    </a>`)}</div>`
}
const highlights=()=>`<div class="highlights"><div class="wrap">
   ${list([['talk','Free consultations',navPages.contact],['globe','Multilingual support',navPages.about],['bank','Serving all five boroughs',navPages.locations]],([symbol,label,path])=>`<div><a href="${link(path)}">${icon(symbol)}${label}</a></div>`)}
</div></div>`
const faqList=questions=>`<div class="faq-list">${list(questions,([q,a])=>`<details><summary>${esc(q)} ${icon('plus')}</summary><p>${esc(a)}</p></details>`)}</div>`
const portrait=(id=defaultVersion)=>`<img class="portrait" src="${asset(portraits[id])}" width="1024" height="1536" loading="lazy" alt="Stanislav Ladnik, founder and managing attorney">`
const visit=()=>`<section class="contact-band"><div class="wrap">
  <div>${kicker('Free consultation')}<h2>Let’s talk about your case.</h2></div>
  <div><a class="call" href="${tel}">${icon('phone')} ${firm.phone}</a>${cta('Contact us')}</div>
</div></section>`
function homepage(id){
  const design=byId.get(id)
  const big=design.logo==='Large', buttons=design.layout==='Buttons'
  return `<section class="hero ${big?'hero-seal':''} ${buttons?'hero-buttons':''}">
    <div class="backdrop">${scene('brooklyn-bridge','cityscape',true)}</div>
    <div class="wrap hero-content">
      <div class="hero-lockup">
        ${big?logo('large-seal'):''}
        <div>${kicker('Serving New York City since 2015')}
          <h1>Brooklyn lawyers <br><em>in your corner.</em></h1>
        </div>
      </div>
      ${choices(buttons)}
    </div>
  </section>
  ${highlights()}
  <section class="wrap feature section-space" id="stanislav-ladnik">
     <div class="portrait-wrap">${portrait(id)}</div>
     <div>${kicker('Founder & managing attorney')}<h2>Stanislav Ladnik</h2>
       <p class="lead">Talk through your case in the language you know best.</p>
       <p>Stanislav Ladnik founded his Brooklyn practice in 2015. He speaks eight languages in addition to English and is a certified New York State court interpreter in Russian and Ukrainian.</p>
       ${more(navPages.about,'Meet your attorney')}
     </div>
  </section>
  <section class="faq-section"><div class="wrap section-space split">
    <div>${kicker('Getting started')}<h2>Common questions</h2>${more(navPages.faq,'View all FAQs')}</div>
    ${faqList(faqs.slice(0,4))}
  </div></section>
  ${visit()}`
}
const crumbs=page=>[['Home',''],...(page.parents||[]),[page.label,route]]
const trail=page=>`<nav class="trail" aria-label="Breadcrumb">${list(crumbs(page),([label,path],i)=>i===0?homeLink(label):path===route?`<span aria-current="page">${esc(label)}</span>`:navLink(path,label))}</nav>`
function mast(page){
  return `<div class="mast ${page.image?'illustrated':''}">
    ${page.image?scene(page.image,'mast-photo',true):''}
    <div class="wrap">${trail(page)}
    <h1>${esc(page.heading||page.label)}</h1><p>${esc(page.intro)}</p></div>
  </div>`
}
function sidebar(title='Free consultation',copy='Call our Brooklyn office to discuss your situation and arrange a time to meet.'){
  return `<aside class="sidebar"><h2>${esc(title)}</h2><p>${esc(copy)}</p>
    <a class="call" href="${tel}">${icon('phone')} ${firm.phone}</a>${cta('Contact the office')}
  </aside>`
}
function rows(entries){
  return `<div class="rows">${list(entries,([name,path,sub])=>`<a href="${link(path)}"><span><strong>${esc(name)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span>${icon('arrow')}</a>`)}</div>`
}
const serviceRows=k=>rows(items(k).map(s=>[s.name,area(s.slug),s.short]))
function groupPage(key,g){
  return `<div class="wrap section-space columns">
  <section><h2>${g.heading}</h2>${serviceRows(key)}
  <h3>${key==='injury'?'Understanding attorney fees':'Your first conversation'}</h3><p>${g.note}</p></section>
  ${sidebar()}</div>${visit()}`
}
function servicePage(s){
  const g=groups[s.group]
  return `<div class="wrap section-space columns">
    <article>
      <h2>${esc(s.heading)}</h2><p>${esc(s.body)}</p><p>${esc(s.next)}</p>
      <h3>What to bring if you have it</h3>
      <ul class="checks">${list(s.bring,item=>`<li>${icon('check')}${esc(item)}</li>`)}</ul>
      <h3>${esc(s.question)}</h3><p>${esc(s.answer)}</p>
      <div class="resources">${external(s.source)}${s.extra?external(s.extra):''}</div>
    </article>
    <div>${sidebar()}<nav class="related" aria-label="Related practice areas">
      <h2>More in ${esc(g.name)}</h2>
      ${list(items(s.group).filter(item=>item!==s),other=>more(area(other.slug),other.name))}
      ${more(area(s.group),'View practice overview')}
    </nav></div>
  </div>${visit()}`
}
function locationPage(l) {
  const directory=`https://www.nycourts.gov/courts/${l.district}-judicial-district/new-york-city-civil-and-housing-court-${l.path}-county-branch/${l.path}-county-civil-court-directory`
  return `<div class="wrap section-space columns">
    <article>
      <h2>${esc(l.title)}</h2><p>${esc(l.body)}</p><p>${esc(l.note)}</p>
      ${external(l.resource)}
      <h3>${l.county} Civil Court</h3>
      <p>${esc(l.address)}. Check your own court papers for the correct location and time.</p>
      ${external([l.county+' Civil Court directory',directory])}
      <h3>Our practice areas</h3>
      ${rows(groupList.map(([key,g])=>[g.name,area(key)]))}
    </article>
    <div>${sidebar('Brooklyn office',address)}<div class="related">${external(['Directions to our office',firm.directions])}${more(navPages.locations,'Other locations')}</div></div>
  </div>`
}
// Resolve the About portrait as the browser parses it, before the deferred script loads.
const prepareProfile = `<script>
    try {
      const id = document.documentElement.dataset.design || sessionStorage.getItem('ladnik-review:' + document.body.dataset.base)
      const link = Array.from(document.querySelectorAll('[data-portrait]')).find(a => a.dataset.choice === id)
      const photo = document.currentScript.previousElementSibling
      if (link && photo.getAttribute('src') !== link.dataset.portrait) photo.src = link.dataset.portrait
    } catch {}
  </script>`
function about(){
  return `<section class="wrap section-space feature profile">
    <div class="portrait-wrap">${portrait()}${publish?'':prepareProfile}</div><div>
      ${kicker('Founder & managing attorney')}
      <h2>Stanislav Ladnik</h2>
      <p>Stanislav Ladnik opened his Brooklyn law practice in 2015. He works directly with individuals and families on personal injury and immigration cases across New York City.</p>
      <p>His work on injury claims includes negotiating with insurers and litigating disputes in court. He has held trial and associate attorney roles at Mirman, Markovits &amp; Landau, Hill &amp; Moon and the Law Offices of Louis C. Fiabane.</p>
      <p>He is admitted to practice in the state courts of New York and New Jersey and in the U.S. District Court for the Eastern District of New York.</p>
      ${more(navPages.contact,'Schedule a consultation')}
    </div>
  </section>
  <div class="faq-section"><div class="wrap section-space split credentials">
    <section><h2>Education</h2><p>Juris Doctor, New York Law School, 2012</p><p>Bachelor of Arts, CUNY Hunter College, 2009</p><p>Legal research certifications from Westlaw and LexisNexis</p></section>
    <section><h2>Languages</h2><p>Stanislav is a New York State certified court interpreter in Russian and Ukrainian. He also speaks Serbian, Croatian, Montenegrin, Bosnian, French and Polish.</p><p>Let the office know which language you prefer when you make an appointment.</p></section>
  </div></div>${visit()}`
}
function contact(){
  return `<section class="wrap section-space split contact">
    <div><h2>Brooklyn office</h2>
    ${list([['phone',tel,'Call us',firm.phone],['mail',mail,'Email us',firm.email],['pin',firm.directions,'Get directions',address]],([i,url,k,v])=>`<a class="contact-item" href="${esc(url)}">${icon(i)}<span><b>${k}</b>${esc(v)}</span>${icon('upRight')}</a>`)}
    </div>
    <div class="request">${kicker('Appointments')}<h2>Request a call</h2>
      <p>Let us know how to reach you and when it’s convenient to call. Please leave out confidential case details.</p>
      <a class="gold-button" href="${publish?mail+'?subject=Consultation%20request':'https://ladniklaw.com/contact'}">${publish?'Email the office':'Open consultation form'} ${icon('upRight')}</a>
      <small>${publish?'Opens your email app':'Opens the firm’s contact form on ladniklaw.com'}</small>
    </div>
  </section>
  <div class="faq-section"><section class="wrap section-space split"><h2>Before you call</h2>${faqList([faqs[1],faqs[2],faqs[5]])}</section></div>`
}

const homeTitle='Brooklyn Immigration & Personal Injury Lawyers'
const homeDesc='Ladnik Law Group helps New Yorkers with immigration and personal injury cases. Call our Brooklyn office at (718) 362-3111 for a free consultation.'
const pages=[
  ...designs.filter(d=>!publish||d.id===selected).map(({id,path})=>({path:publish?'':path,variant:id,title:homeTitle,label:'Home',description:homeDesc,body:()=>homepage(id)})),
  {path:navPages.practices,label:'Practice Areas',title:'Practice Areas in Brooklyn, NY',intro:'Find help with an immigration matter or an injury claim. Choose a service to see how the office can help and what to bring to a consultation.',
    body:()=>`<div class="wrap section-space">${choices()}<div class="practice-catalog">${list(groupList,([key,g])=>`<section><h2>${g.name}</h2>${serviceRows(key)}</section>`)}</div></div>${visit()}`},
  ...groupList.map(([key,g])=>({...g,label:g.name,heading:g.name,path:area(key),parents:[['Practice Areas',navPages.practices]],body:()=>groupPage(key,g),practice:true})),
  ...services.map(s=>({...s,label:s.name,heading:s.title,path:area(s.slug),parents:[['Practice Areas',navPages.practices],[groups[s.group].name,area(s.group)]],body:()=>servicePage(s),practice:true})),
  {path:navPages.about,label:'About',heading:'About the firm',title:'Stanislav Ladnik, Brooklyn Attorney',intro:'The Law Office of Stanislav Ladnik, P.C. represents New Yorkers in personal injury and immigration matters from its home in Sheepshead Bay, Brooklyn.',body:about},
  {path:navPages.contact,label:'Contact',heading:'Schedule a free consultation',title:'Contact Our Brooklyn Law Office',intro:'Call (718) 362-3111 to arrange a time to speak with our team. If a hearing or response deadline is coming up, mention the date when you call.',body:contact},
  {path:navPages.faq,label:'FAQs',heading:'Frequently asked questions',title:'Consultations, Languages & Legal Fees',intro:'Find out how to start a conversation with the office, what records can help and how personal injury fees work.',
   body:()=>`<div class="wrap columns section-space">${faqList(faqs)}${sidebar()}</div>`},
  {path:navPages.locations,label:'Locations',heading:'Serving New York City',title:'Brooklyn Office & NYC Service Areas',intro:'We serve all five boroughs from one office in Sheepshead Bay, Brooklyn. Find directions to the office and local resources for your case.',image:'brooklyn-bridge',
   body:()=>`<div class="wrap columns section-space"><section><h2>Office &amp; service areas</h2>${rows(locations.map(l=>[l.name,city(l.slug),l.slug==='brooklyn'?address:l.label]))}</section>${sidebar()}</div>`},
  ...locations.map(l=>({...l,path:city(l.slug),label:l.name,heading:l.label,title:l.slug==='brooklyn'?'Sheepshead Bay Law Office in Brooklyn, NY':l.name+' Immigration & Personal Injury Lawyers',parents:[['Locations',navPages.locations]],body:()=>locationPage(l)}))
]
function schema(page,canonical,title,description) {
  const firmID=full('#office'), pageID=canonical+'#page'
  const graph=[
    {'@type':'LegalService','@id':firmID,name:firm.name,alternateName:'Ladnik Law Group',url:full(''),logo:full('assets/sl-logo.webp'),
     image:full('assets/'+portraits[page.variant||defaultVersion]),telephone:firm.tel,email:firm.email,
     address:{'@type':'PostalAddress',streetAddress:firm.street,addressLocality:firm.city,addressRegion:firm.state,postalCode:firm.zip,addressCountry:'US'},
     areaServed:{'@type':'City',name:'New York City'},founder:{'@type':'Person',name:'Stanislav Ladnik',jobTitle:'Founder and Managing Attorney'},
     knowsLanguage:['English',...firm.languages],sameAs:[firm.socials.LinkedIn,firm.socials.Instagram,firm.socials.Facebook]},
    {'@type':'WebSite','@id':full('#site'),url:full(''),name:'Ladnik Law Group',publisher:{'@id':firmID}},
    {'@type':route===navPages.contact?'ContactPage':route===navPages.about?'AboutPage':'WebPage','@id':pageID,
     name:title,url:canonical,description,inLanguage:'en-US',isPartOf:{'@id':full('#site')},about:{'@id':firmID},
     ...(!page.variant?{breadcrumb:{'@id':canonical+'#trail'}}:{})}
  ]
  if (!page.variant) graph.push({'@type':'BreadcrumbList','@id':canonical+'#trail',
    itemListElement:crumbs(page).map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:full(path)}))})
  if (page.practice) graph.push({'@type':'Service',name:page.name,url:canonical,serviceType:page.name,description,provider:{'@id':firmID},mainEntityOfPage:{'@id':pageID}})
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
for (const p of pages){
  route=p.path
  root='../'.repeat(route.split('/').length-1)||'./'
  const title=p.title+' | Ladnik Law'
  const desc=p.description||p.intro
  const canonical=full(p.variant?'':route)
  const social=full('assets/'+(p.image||'brooklyn-bridge')+'.webp')
  if(!p.variant||route==='')files.push(canonical)
  write(route+'index.html',`<!doctype html>
<html lang="en-US">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(desc)}">
  <meta name="robots" content="${publish?'index,follow,max-image-preview:large':'noindex,follow'}">
  <link rel="canonical" href="${esc(canonical)}">
  <meta name="theme-color" content="#0b1b36">
  <link rel="icon" href="${asset('sl-logo.webp')}" type="image/webp">
  <meta property="og:type" content="website"><meta property="og:site_name" content="Ladnik Law Group">
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(social)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="${asset('newsreader.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${asset('dm-sans.woff2')}" as="font" type="font/woff2" crossorigin>
  ${!publish ? prepareReview : ''}${p.variant && !publish ? prepareTypewriter : ''}<link rel="stylesheet" href="${asset('site.css')}">
  <script type="application/ld+json">${schema(p,canonical,title,desc)}</script>
  <script defer src="${asset('site.js')}"></script>
</head>
<body data-version-id="${p.variant||''}" data-base="${base.pathname}">
  <a class="skip" href="#main">Skip to content</a>
  ${switcher(p.variant)}
  ${header(byId.get(p.variant)?.logo==='Large')}
  <main id="main">${p.variant?'':mast(p)}${p.body()}</main>
  ${footer()}${!publish && !route ? welcomeScript(process.argv.includes('--first-visit-preview')) : ''}
</body></html>`)
}
if (!publish) {
  root='../'
  for(const mode of ['mobile','desktop']) {
    const path=mode==='mobile'?'mobile/':'preview/'
    write(path+'index.html',reviewPage({mode,pages,asset,esc,base}))
  }
}
write('.nojekyll','')
write('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${list(files,url=>'  <url><loc>'+esc(url)+'</loc></url>\n')}</urlset>\n`)
write('robots.txt','User-agent: *\nAllow: /\n'+(publish?'Sitemap: '+full('sitemap.xml')+'\n':''))
write('404.html',`<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Page not found | Ladnik Law</title><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex"><link rel="stylesheet" href="${full('assets/site.css')}"></head><body><main class="wrap section-space"><h1>Page not found</h1><p>This address doesn’t match a page on our site.</p><a class="gold-button" href="${full('')}">Go to the homepage ${icon('arrow')}</a></main></body></html>`)
console.log('Built',pages.length,'pages at',out,'for',base.href,publish?'production':'review')
