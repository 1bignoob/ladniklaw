import {formerRoutes,federal} from './immigration.mjs'
import {articles} from './articles.mjs'
import {mkdirSync,writeFileSync,cpSync,readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {basename, join, resolve, dirname} from 'node:path'
import {fileURLToPath} from 'node:url'
import {firm, groups, services, locations, faqs} from './content.mjs'
import {icon} from './icons.mjs'
import {imageDescriptions} from './images.mjs'
import {designs, portraitFile} from './designs.mjs'
import {reviewPage, welcomeScript, resetAssets, resetButton, resetDialog} from './review.mjs'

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
const groupList = ['immigration','federal','injury'].map(k=>[k,groups[k]])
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
const revisions = new Map(['site.css','site.js','preview-ui.css','preview-ui.js','preview-qr.js','preview-tour.css','preview-tour.js','preview-edit.js','preview-edit.css','preview-reset.js','preview-reset.css'].map(name=>[
  name, createHash('sha256').update(readFileSync(join(project,'assets',name))).digest('hex').slice(0,10)
]))
const asset=name=>link('assets/'+name)+(revisions.has(name)?'?v='+revisions.get(name):'')
const homeLink=(label,cls='')=>`<a class="${cls}" data-home href="${root}">${label}</a>`
const navLink=(path,label,cls='')=>`<a class="${cls}" href="${link(path)}"${path===route?' aria-current="page"':''}>${esc(label)}</a>`
const external=([label,url])=>`<a class="resource" href="${esc(url)}">${esc(label)} ${icon('upRight')}</a>`
const more=(path,label)=>`<a class="text-link" href="${link(path)}">${esc(label)} ${icon('arrow')}</a>`
const cta=(label='Free Consultation')=>`<a class="gold-button" href="${link(navPages.contact)}">${label}${icon('upRight')}</a>`
const logo=cls=>`<img class="${cls}" width="388" height="387" src="${asset('sl-logo.webp')}" alt="${cls==='seal'?'SL':''}">`
const brand=()=>homeLink(`${logo('seal')}<span class="wordmark">Law Group</span>`,'brand')
function scene(name,cls='scene',priority=false,alt='') {
  const [width,height,small]=({
    'brooklyn-bridge':[1921,819,1120],midtown:[1902,827,990],heights:[1774,887,990],harbor:[1672,941,990]
  })[name]||[1320,660,740]
  const sizes=cls==='cityscape'?'100vw':'(max-width: 720px) 100vw, 70vw'
  return `<img class="${cls}" src="${asset(name+'.webp')}" srcset="${asset(name+'-sm.webp')} ${small}w, ${asset(name+'.webp')} ${width}w" sizes="${sizes}" alt="${esc(alt)}" width="${width}" height="${height}" ${priority?'fetchpriority="high"':'loading="lazy"'}>`
}
const kicker=t=>`<p class="kicker">${esc(t)}</p>`
const serviceBySlug=slug=>groups[slug]||services.find(s=>s.slug===slug)
function directoryLinks(key) {
  if(key==='federal')return federal.sections.map(section=>[section.title,area(key)+'#'+section.slug])
  return items(key).map(service=>[service.name,area(service.slug),service.short])
}
function menuGroup(key,split=false) {
  if(key==='immigration') {
    const topics=items(key).filter(s=>s.slug!=='asylum')
    const asylum=navLink(area('asylum'),serviceBySlug('asylum').name)
    // Keep the asylum page itself directly accessible, including on touch screens.
    const last=split?`<div class="asylum-row">${asylum}
      <details class="federal-branch">
        <summary aria-label="${esc(federal.name)}"><span>Federal court</span>${icon('chevron')}</summary>
        ${menuGroup('federal')}
      </details></div>`:asylum
    return `<div class="subgroup" data-group="immigration">
      ${navLink(area(key),groups[key].name,'group-link')}
      ${list(topics,s=>navLink(area(s.slug),s.slug==='immigration-detention-defense'?'Deportation, Removal & Detention Defense':s.name))}
      ${last}
    </div>`
  }
  return `<div class="subgroup" data-group="${key}">
    ${navLink(area(key),groups[key].name,'group-link')}
    ${list(directoryLinks(key),([name,path])=>navLink(path,name))}
  </div>`
}
function menu(label,keys) {
  const columns=keys.split(' ')
  const split=keys==='immigration injury'
  return `<details class="nav-drop practices"><summary><span>${label}</span>${icon('chevron')}</summary>
    <div class="drop-panel"><div class="drop-columns" data-count="${columns.length}">${list(columns,key=>menuGroup(key,split))}</div>
    <a class="text-link" href="${link(navPages.practices)}"${label==='Practice Areas'?'':' hidden'}>All practice areas ${icon('arrow')}</a></div></details>`
}
function header(d,shared){
  const options=shared&&!publish?` data-menus="${esc(JSON.stringify(Object.fromEntries(designs.map(choice=>[choice.id,choice.menus]))))}"`:''
  return `<header class="site-header">
    <div class="wrap head-inner">
      ${brand()}
      <button type="button" class="menu-toggle" aria-expanded="false" aria-controls="primary" aria-label="Open navigation">${icon('menu')}${icon('close')}</button>
      <nav id="primary" aria-label="Main"${options}>
        ${list(d.menus,([label,keys])=>menu(label,keys))}
        ${navLink(navPages.about,'About')}
        ${navLink(navPages.locations,'Locations','nav-locations')}
        ${navLink('blog/','Blog','nav-blog')}
        ${navLink(navPages.contact,'Contact','nav-contact')}
      </nav>
      <div class="head-contact"><a href="${tel}" class="call" aria-label="Call ${firm.phone}">${icon('phone')}<span>${firm.phone}</span></a>${cta()}</div>
    </div>
  </header>`
}
function switcher(variant){
  if(publish)return ''
  const current=byId.get(variant)||designs[0]
  const page=variant?'':'&amp;page='+encodeURIComponent(route.slice(0,-1))
  return `<nav class="preview" id="ab" aria-label="Compare homepage designs">
    <span class="ab-label" aria-hidden="true">A/B</span>
    <button type="button" data-typewriter="${esc(typewriterKey)}" aria-label="Homepage typewriter effect" aria-pressed="true">
      ${icon('typewriter')}<span aria-hidden="true">Typewriter</span>
    </button>
    ${list(designs,({id,path})=>`<a data-choice="${id}" href="${link(path)}" aria-label="Version ${id}"${id===current.id?' aria-current="'+(variant?'page':'true')+'"':''}><b>${id}</b><span aria-hidden="true">Alternate versions</span></a>`)}
    <div class="devices" role="group" aria-label="Device preview">
      <a data-device="desktop" href="${link('preview/')}?v=${current.id}${page}" aria-label="Desktop preview">${icon('desktop')}<span>Desktop preview</span></a>
      <a data-device="mobile" href="${link('mobile/')}?v=${current.id}${page}" aria-label="Mobile preview">${icon('mobile')}<span>Mobile preview</span></a>
    </div>
    ${resetButton()}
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
      const typingKey = ${JSON.stringify(typewriterKey)}
      let typing = frame?.typing || params.get('typing')
      try {
        if (!['on','off'].includes(typing)) typing = localStorage.getItem(typingKey)
        else if (!frame?.previewDesign) localStorage.setItem(typingKey,typing)
      } catch {}
      root.dataset.initialTyping = typing === 'off' ? 'off' : 'on'
    }
  </script>
  `
// Prevent a flash of the complete headline on replay. A failed script still leaves readable text.
const prepareTypewriter = `<script>
    try {
      if (document.documentElement.dataset.initialTyping === 'on') {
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
        <div><h2>Our firm</h2>${navLink(navPages.about,'About us')+navLink('blog/','Blog')+navLink(navPages.locations,'Locations')+navLink(navPages.faq,'FAQs')+navLink(navPages.contact,'Contact')}</div>
        <div><h2>Brooklyn office</h2><a href="${esc(firm.directions)}">${firm.street}<br>Brooklyn, NY 11235</a><a href="${tel}">${firm.phone}</a><a href="${mail}">${firm.email}</a></div>
      </div>
      <div class="legal"><p><strong>Attorney Advertising.</strong> This site provides general information only. Ask a lawyer about your situation before relying on it. Contacting the office does not create an attorney-client relationship. Please wait until representation is confirmed before sending confidential information. Prior results do not guarantee a similar outcome.</p>
      <p>Illustrations and portrait variations are AI-assisted. They do not depict clients or actual cases.</p>
      <p>© ${new Date().getFullYear()} ${esc(firm.name)}</p></div>
    </div>
  </footer>`
}
function choices(){
  return `<div class="choices buttons">${list(['immigration','injury'],key=>`
    <a class="choice ${key}" href="${link(area(key))}">
      <span class="choice-inner">${icon(groups[key].icon)}<span class="choice-title">${groups[key].name}</span>
        <span class="choice-action">${icon('arrow')}</span>
      </span>
    </a>`)}
  </div>`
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
const phrases=['Clear guidance.','Fierce representation.','Focused on your rights.','Driven by results.','Counsel you can count on.','Your advocate.','Your voice.','Your defense.']
function homepage(id){
  const design=byId.get(id)
  const face=design.logo==='face', seal=design.logo==='hero', liberty=design.logo==='liberty'
  const pic=face?`<img class="hero-portrait" src="${asset(portraits[id])}" alt="Stanislav Ladnik" width="1024" height="1536" fetchpriority="high">`:''
  return `<section class="hero hero-buttons ${face||seal?'hero-seal':''} ${liberty?'liberty':''}">
    <div class="backdrop">${scene(design.scene,'cityscape',true)}</div>
    <div class="wrap hero-content">
      <div class="hero-lockup">
        ${seal?logo('large-seal'):pic}
        <div>${liberty?kicker('Immigration & Personal Injury'):''}
          <h1><span class="hero-name">Stanislav Ladnik</span> <em data-phrases="${esc(JSON.stringify(phrases))}">${phrases[0]}</em></h1>
          ${liberty?'<p class="liberty-intro">From bringing your family together to preparing for immigration court, speak directly with our Brooklyn office.</p>':''}
        </div>
      </div>
      ${choices()}
    </div>
  </section>
  ${highlights()}
  ${face?`<section class="wrap section-space split" id="stanislav-ladnik"><div>${kicker('Your attorney')}<h2>Stanislav Ladnik</h2></div>`:`<section class="wrap feature section-space" id="stanislav-ladnik">
     <div class="portrait-wrap">${portrait(id)}</div>`}
     <div>${face?'':kicker('Founder & managing attorney')+'<h2>Stanislav Ladnik</h2>'}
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
  return `<div class="mast illustrated">
    ${scene(page.image,'mast-photo',true,imageDescriptions[page.image])}
    <div class="wrap">${trail(page)}
    <h1>${esc(page.heading||page.label)}</h1><p>${esc(page.intro)}</p></div>
  </div>`
}
function sidebar(title='Free consultation',copy='Call our Brooklyn office to discuss your situation and arrange a time to meet.'){
  return `<aside class="sidebar"><h2>${esc(title)}</h2><p>${esc(copy)}</p>
    <a class="call" href="${tel}">${icon('phone')} ${firm.phone}</a>${cta('Schedule a consultation')}
  </aside>`
}
function rows(entries){
  return `<div class="rows">${list(entries,([name,path,sub])=>`<a href="${link(path)}"><span><strong>${esc(name)}</strong>${sub?`<small>${esc(sub)}</small>`:''}</span>${icon('arrow')}</a>`)}</div>`
}
const overviewQuestions=[
  ['Can I prepare for court and apply for a green card at the same time?','Sometimes both issues need attention. Bring any petition receipts and the latest court notice so we can check who can decide each request and what deadlines apply.'],
  ['What if a family member is in detention?','When you call, share the facility name, the person’s full name and A-number if known. Mention any imminent removal or medical concern first.'],
  ['Can I consult the office in another language?',faqs[2][1]]
]
const catalog=key=>`<section class="catalog-section"><h2>${navLink(area(key),groups[key].name)}</h2>${rows(directoryLinks(key))}</section>`
function groupPage(key,g){
  if(key==='federal')return servicePage({...g,slug:key})
  return `<div class="wrap section-space columns directory"><div>
    ${catalog(key)}
    ${key==='immigration'?`<h3>Federal court</h3>${rows([[federal.name,area('federal'),'Agency delays, federal review and detention challenges.']])}`:''}
    <h3>${key==='injury'?'Understanding attorney fees':'Your first conversation'}</h3><p>${esc(g.note)}</p>
    ${key==='immigration'?`<h3>Frequently asked questions</h3>${faqList(overviewQuestions)}`:''}
  </div><div>${sidebar('Schedule a consultation','Talk through your next step with our Brooklyn office. Your first consultation is free.')}${more('blog/','Read the latest articles')}</div></div>`
}
const resourceList=refs=>`<div class="resources">${list(refs,external)}</div>`
const consultation=()=>`<div class="consult-line">${cta('Schedule a consultation')}<a class="call" href="${tel}">${icon('phone')} ${firm.phone}</a></div>`
const related=slugs=>`<nav class="related" aria-label="Related services"><h2>Related services</h2>${list(slugs,s=>more(area(s),serviceBySlug(s).name))}</nav>`
const sectionId=section=>section.slug||section.title.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')
function servicePage(s){
  if(s.group==='injury')return injuryPage(s)
  const reading=articles.filter(a=>a.service===s.slug)
  return `<div class="wrap section-space columns brief service-guide">
    <article>
      <nav class="topic-index" aria-label="On this page"><strong>On this page</strong>
        ${list(s.sections,section=>`<a href="#${sectionId(section)}">${esc(section.title)}</a>`)}
      </nav>
      ${list(s.sections,section=>`<section id="${sectionId(section)}" class="topic-detail">
        <h2>${esc(section.title)}</h2>
        ${list(section.paragraphs,p=>`<p>${esc(p)}</p>`)}
        ${resourceList(section.refs)}
      </section>`)}
      <section class="case-help"><h2>${esc(s.helpTitle)}</h2><p>${esc(s.help)}</p>${consultation()}</section>
      <div class="topic-question">${faqList([[s.question,s.answer]])}</div>
    </article>
    <div class="topic-aside"><aside class="bring"><h2>What to bring</h2>
      <ul class="checks">${list(s.bring,item=>`<li>${icon('check')}${esc(item)}</li>`)}</ul>
    </aside>${related(s.related)}
    ${list(reading,a=>more('blog/'+a.slug+'/',a.title))}
    </div>
  </div>`
}
const dateOf=a=>new Date(a.date+'T12:00:00Z').toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric',timeZone:'UTC'})
const dateStamp=a=>`<time datetime="${a.date}">${dateOf(a)}</time>${publish?'':' <small>Sample date</small>'}`
function blogPage(){
  return `<div class="wrap section-space blog-list">${list(articles,a=>`<a class="post" href="${link('blog/'+a.slug+'/')}">
    <div class="post-art" aria-hidden="true">${icon(a.symbol)}</div>
    <div><div class="post-meta">${esc(a.category)} &nbsp; / &nbsp; ${dateStamp(a)}</div>
    <h2>${esc(a.title)}</h2><p>${esc(a.intro)}</p><span class="text-link">Read article ${icon('arrow')}</span></div>
  </a>`)}</div>`
}
function articlePage(a){
  return `<div class="wrap columns section-space brief"><article>
    <div class="post-meta">${esc(a.category)} &nbsp; / &nbsp; ${dateStamp(a)}</div>
    ${list(a.sections,([h,p])=>`<h2>${esc(h)}</h2><p>${esc(p)}</p>`)}
    ${resourceList(a.refs)}${more('blog/','All articles')}
  </article><div>${sidebar('Discuss your case','Call the Brooklyn office to schedule a free consultation.')}${related([a.service])}</div></div>`
}
function injuryPage(s){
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
function about(){
  return `<section class="wrap section-space feature profile">
    <div class="portrait-wrap"><img class="portrait" src="${asset('stanislav-ladnik.webp')}" alt="Stanislav Ladnik" loading="lazy"></div><div>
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

const homeTitle='Stanislav Ladnik | Brooklyn Immigration & Personal Injury Attorney'
const homeDesc='Stanislav Ladnik helps New Yorkers with immigration and personal injury cases. Call our Brooklyn office at (718) 362-3111 for a free consultation.'
const pages=[
  ...designs.filter(d=>!publish||d.id===selected).map(({id,path})=>({path:publish?'':path,variant:id,title:homeTitle,label:'Home',description:homeDesc,body:()=>homepage(id)})),
  {path:navPages.practices,label:'Practice Areas',title:'Practice Areas in Brooklyn, NY',intro:'Find help with an immigration matter or an injury claim. Choose a service to see how the office can help and what to bring to a consultation.',
    body:()=>`<div class="wrap section-space">${choices()}<div class="practice-catalog">${list(groupList,([k])=>catalog(k))}</div></div>${visit()}`},
  ...groupList.map(([key,g])=>({...g,label:g.name,heading:g.name,path:area(key),parents:[['Practice Areas',navPages.practices]],body:()=>groupPage(key,g),practice:true})),
  ...services.map(s=>({...s,label:s.name,heading:s.group==='injury'?s.title:s.name,path:area(s.slug),parents:[['Practice Areas',navPages.practices],[groups[s.group].name,area(s.group)]],body:()=>servicePage(s),practice:true})),
  {path:'blog/',label:'Blog',title:'New York Immigration & Injury Blog',intro:'Practical guides to immigration paperwork, court hearings and injury claims from our Brooklyn office.',body:blogPage},
  ...articles.map(a=>({...a,post:true,label:a.title,description:a.intro,parents:[['Blog','blog/']],path:'blog/'+a.slug+'/',body:()=>articlePage(a)})),
  {path:navPages.about,label:'About',heading:'About the firm',title:'Stanislav Ladnik, Brooklyn Attorney',intro:'The Law Office of Stanislav Ladnik, P.C. represents New Yorkers in personal injury and immigration matters from its home in Sheepshead Bay, Brooklyn.',body:about},
  {path:navPages.contact,label:'Contact',heading:'Schedule a free consultation',title:'Contact Our Brooklyn Law Office',intro:'Call (718) 362-3111 to arrange a time to speak with our team. If a hearing or response deadline is coming up, mention the date when you call.',body:contact},
  {path:navPages.faq,label:'FAQs',heading:'Frequently asked questions',title:'Consultations, Languages & Legal Fees',intro:'Find out how to start a conversation with the office, what records can help and how personal injury fees work.',
   body:()=>`<div class="wrap columns section-space">${faqList(faqs)}${sidebar()}</div>`},
  {path:navPages.locations,label:'Locations',heading:'Serving New York City',title:'Brooklyn Office & NYC Service Areas',intro:'We serve all five boroughs from one office in Sheepshead Bay, Brooklyn. Find directions to the office and local resources for your case.',
   body:()=>`<div class="wrap columns section-space"><section><h2>Office &amp; service areas</h2>${rows(locations.map(l=>[l.name,city(l.slug),l.slug==='brooklyn'?address:l.label]))}</section>${sidebar()}</div>`},
  ...locations.map(l=>({...l,path:city(l.slug),label:l.name,heading:l.label,title:l.slug==='brooklyn'?'Sheepshead Bay Law Office in Brooklyn, NY':l.name+' Immigration & Personal Injury Lawyers',parents:[['Locations',navPages.locations]],body:()=>locationPage(l)}))
]
function schema(page,canonical,title,description) {
  const firmID=full('#office'), pageID=canonical+'#page'
  const graph=[
    {'@type':'LegalService','@id':firmID,name:firm.name,url:full(''),logo:full('assets/sl-logo.webp'),
     image:full('assets/'+(page.variant?portraits[page.variant]:'stanislav-ladnik.webp')),telephone:firm.tel,email:firm.email,
     address:{'@type':'PostalAddress',streetAddress:firm.street,addressLocality:firm.city,addressRegion:firm.state,postalCode:firm.zip,addressCountry:'US'},
     areaServed:{'@type':'City',name:'New York City'},founder:{'@type':'Person',name:'Stanislav Ladnik',jobTitle:'Founder and Managing Attorney'},
     knowsLanguage:['English',...firm.languages],sameAs:[firm.socials.LinkedIn,firm.socials.Instagram,firm.socials.Facebook]},
    {'@type':'WebSite','@id':full('#site'),url:full(''),name:firm.name,publisher:{'@id':firmID}},
    {'@type':route===navPages.contact?'ContactPage':route===navPages.about?'AboutPage':'WebPage','@id':pageID,
     name:title,url:canonical,description,inLanguage:'en-US',isPartOf:{'@id':full('#site')},about:{'@id':firmID},
     ...(!page.variant?{breadcrumb:{'@id':canonical+'#trail'}}:{})}
  ]
  if (!page.variant) graph.push({'@type':'BreadcrumbList','@id':canonical+'#trail',
    itemListElement:crumbs(page).map(([name,path],i)=>({'@type':'ListItem',position:i+1,name,item:full(path)}))})
  if (page.post) graph.push({'@type':'BlogPosting',headline:page.title,datePublished:page.date,image:full('assets/'+page.image+'.webp'),author:{'@id':firmID},publisher:{'@id':firmID},mainEntityOfPage:{'@id':pageID}})
  if (page.practice) graph.push({'@type':'Service',name:page.name,url:canonical,serviceType:page.name,description,provider:{'@id':firmID},mainEntityOfPage:{'@id':pageID}})
  return JSON.stringify({'@context':'https://schema.org','@graph':graph}).replaceAll('<','\\u003c')
}
for (const p of pages){
  route=p.path
  if (!p.variant) p.image ||= basename(route)
  root='../'.repeat(route.split('/').length-1)||'./'
  const title=p.variant?p.title:p.title+' | Ladnik Law'
  const desc=p.description||p.intro
  const canonical=full(p.variant?'':route)
  const social=full('assets/'+(p.image||byId.get(p.variant).scene)+'.webp')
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
  <meta property="og:type" content="${p.post?'article':'website'}"><meta property="og:site_name" content="${esc(firm.name)}">
  <meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
  <meta property="og:url" content="${esc(canonical)}"><meta property="og:image" content="${esc(social)}">
  <meta name="twitter:card" content="summary_large_image">
  <link rel="preload" href="${asset('sourceserif4.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${asset('newsreader.woff2')}" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="${asset('dm-sans.woff2')}" as="font" type="font/woff2" crossorigin>
  ${!publish ? prepareReview : ''}${p.variant && !publish ? prepareTypewriter : ''}<link rel="stylesheet" href="${asset('site.css')}">
  <script type="application/ld+json">${schema(p,canonical,title,desc)}</script>
  <script defer src="${asset('site.js')}"></script>
  ${publish?'':resetAssets(asset)}
</head>
<body data-scheme="${p.variant||defaultVersion}" data-version-id="${p.variant||''}" data-base="${base.pathname}">
  <a class="skip" href="#main">Skip to content</a>
  ${switcher(p.variant)}
  ${header(byId.get(p.variant||defaultVersion),!p.variant)}
  <main id="main">${p.variant?'':mast(p)}${p.body()}</main>
  ${footer()}${publish?'':resetDialog()}${!publish && !route ? welcomeScript() : ''}
</body></html>`)
}
// The old topic addresses still work for client bookmarks but are no longer separate content pages.
for (const [former,parent] of Object.entries(formerRoutes)){
  const dest='../'+parent+'/#'+former
  write(area(former)+'index.html',`<!doctype html><html lang="en"><head><meta charset="utf-8">
    <title>${esc(serviceBySlug(parent).name)}</title><meta name="robots" content="noindex,follow">
    <link rel="canonical" href="${full(area(parent))}"><meta http-equiv="refresh" content="0;url=${dest}"></head>
    <body><a href="${dest}">${esc(serviceBySlug(parent).name)}</a></body></html>`)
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
