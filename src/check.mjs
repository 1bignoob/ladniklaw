// Run from the project root after building the site. No network access required.
import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {join,resolve,relative,dirname,sep} from 'node:path'
import assert from 'node:assert/strict'
import {designs} from './designs.mjs'
import {groups,services,locations} from './content.mjs'
import {articles} from './articles.mjs'
import {immigrationServices,formerRoutes,federal} from './immigration.mjs'
const total=7+Object.keys(groups).length+services.length+locations.length+articles.length
articles.slice(1).forEach((a,i)=>assert.equal(Date.parse(articles[i].date)-Date.parse(a.date),7*86400000))
const dir=resolve(process.argv[2]||'.')
const live=process.argv.includes('--production')
function pages(d){
  return readdirSync(d,{withFileTypes:true}).flatMap(e=>{
    const path=join(d,e.name)
    if(e.name.startsWith('.')||e.name==='node_modules'||e.name==='src') return []
    return e.isDirectory()?pages(path):e.name==='index.html'?[path]:[]
  })
}
const bookmarks=Object.entries(formerRoutes).map(([slug,parent])=>{
  const target=readFileSync(join(dir,'practices',parent,'index.html'),'utf8')
  const legacy=join(dir,'practices',slug,'index.html')
  assert(target.includes('id="'+slug+'"')&&readFileSync(legacy,'utf8').includes('0;url=../'+parent+'/#'+slug),slug)
  return legacy
})
const paths=pages(dir).filter(path=>!bookmarks.includes(path)),titles=new Set(),urls=new Set(),photos=new Map()
const sitemap=readFileSync(join(dir,'sitemap.xml'),'utf8')
const portraits=Object.fromEntries(designs.map(d=>[d.id,d.portrait]))
const versions=designs.map(d=>d.id)
const homeVersion=readFileSync(join(dir,'index.html'),'utf8').match(/data-version-id="([A-Z]+)"/)?.[1]
assert(homeVersion && (live || homeVersion==='A'),'Missing or incorrect default homepage')
const viewers=['mobile','preview']
for (const name of viewers) assert.equal(existsSync(join(dir,name,'index.html')),!live,name)
for(const type of ['js','css']) for (const name of ['tour','edit','ui','reset']) assert.equal(existsSync(join(dir,'assets','preview-'+name+'.'+type)),!live)
let count=0
for (const file of paths){
  const html=readFileSync(file,'utf8')
  const route=relative(dir,dirname(file)).split(sep).join('/')
  const alt=route!==''&&designs.some(d=>d.path===route+'/')
  for (const control of ['preview-reset','reset-confirm','reset-cancel','reset-apply']) {
    assert.equal(html.split('id="'+control+'"').length,live?1:2,file+' '+control)
  }
  for (const type of ['js','css']) assert.equal(html.includes('assets/preview-reset.'+type+'?v='),!live,file)
  if(viewers.includes(route)){
    assert(html.includes('data-hint="Reset edits"') && html.includes('aria-checked="true"'),file)
    assert.match(html,/name="robots" content="noindex,nofollow"/)
    assert(!sitemap.includes('/'+route+'/</loc>'))
    assert.deepEqual([...html.matchAll(/data-design="([^"]+)"/g)].map(m=>m[1]),versions,file)
    assert.deepEqual([...html.matchAll(/data-view="([^"]+)"/g)].map(m=>m[1]),['desktop','tablet','mobile','compare'])
    for (const control of ['edit','edit-panel','rotate','tour','tour-replay','tour-back','tour-next','tour-skip','tour-legend','tour-phone']) {
      assert.equal(html.split('id="'+control+'"').length,2,control)
    }
    for (const type of ['js','css']) assert(html.includes('assets/preview-tour.'+type+'?v='))
    const options=[...html.matchAll(/<option value="([^"]*)"/g)].map(m=>m[1])
    assert.equal(new Set(options).size,options.length)
    for(const target of options)assert(existsSync(join(dir,target,'index.html')),target)
    assert.equal(options.length,total)
    for(const hint of ['See the site on a computer','See the site on a tablet','See the site on a phone','See two views side by side','Choose a page to preview','Try a different screen size','Choose a homepage design'])assert(html.includes('data-hint="'+hint+'"'),file)
    for(const match of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
      assert(existsSync(resolve(dirname(file),match[1].split('?')[0])),match[1])
    }
    continue
  }
  const title=html.match(/<title>(.+?)<\/title>/)?.[1]
  assert(title && !title.includes('undefined'),file)
  if (!alt) {
    assert(!titles.has(title),'Duplicate title '+title)
    titles.add(title)
  }
  assert.equal((html.match(/<h1[> ]/g)||[]).length,1,file)
  const header=html.match(/<header class="site-header">([\s\S]*?)<\/header>/)?.[1]
  assert(header?.includes('class="wordmark">Law Group</span>') && header.includes('class="seal"'),file)
  assert(!header.includes('Law Office of') && !html.includes('Serving New York City since 2015'),file)
  const scheme=html.match(/data-scheme="([A-D])"/)?.[1]
  assert.equal(header.includes('class="federal-branch"'),scheme==='A',file)
  assert(header.indexOf('/immigration-detention-defense/')<header.indexOf('/asylum/'),file)
  for(const service of immigrationServices)assert(header.includes('practices/'+service.slug+'/'),file)
  for(const section of federal.sections)assert(header.includes('practices/federal/#'+section.slug),file)
  assert.match(html,/<meta name="description" content="[^"]{50,}">/)
  assert.equal(html.includes('name="robots" content="noindex,follow"'),!live,file)
  assert.equal(html.includes('id="ab"'),!live,file)
  assert(!html.includes('preview-tour.'),file)
  assert.equal(html.includes("viewer.id='review-welcome'"),!live&&!route,file)
  assert(!html.includes('data-variant-name'),file)
  if (!live) assert(html.indexOf('id="ab"') < html.indexOf('<header class="site-header"'),file)
  assert.equal((html.match(/<button [^>]*data-typewriter="[^"]+"[^>]*aria-pressed="true"/g)||[]).length,live?0:1,file)
  assert.equal(html.includes('aria-label="Global reset"'),!live,file)
  assert.equal(html.split('>Alternate versions</span>').length-1,live?0:versions.length,file)
  assert.equal(html.includes('typing-pending'),!live && (alt || !route),file)
  if (alt||!route) {
    const phrases=JSON.parse(html.match(/data-phrases="([^"]*)"/)[1].replaceAll('&quot;','"'))
    assert.equal(phrases.length,8)
    assert(phrases.every(line=>/^[^.,]+\.$/.test(line)),file)
    assert(html.includes('Clear guidance.</em>'),file)
    assert(html.includes('class="choices buttons"'),file)
    assert(!html.includes('class="choices cards"'),file)
    assert(html.includes('class="hero-name">Stanislav Ladnik'),file)
    if(!live&&!route)assert(html.includes("const key='ladnik-tour:'"))
  }
  const choices=[...html.matchAll(/data-choice="([A-Z]+)"/g)].map(match=>match[1])
  assert.deepEqual(choices,live?[]:versions,file)
  assert.deepEqual([...html.matchAll(/data-device="([^"]+)"/g)].map(m=>m[1]),live?[]:['desktop','mobile'],file)
  assert.equal((html.match(/class="card-image"/g)||[]).length,(html.match(/class="choices cards"/g)||[]).length*2,file)
  const url=html.match(/rel="canonical" href="([^"]+)"/)[1]
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
  const firm=schema['@graph'].find(e=>e['@type']==='LegalService')
  assert(firm,file)
  const topic=route==='practices/federal'?federal:immigrationServices.find(s=>route==='practices/'+s.slug)
  if(topic){
    assert(schema['@graph'].some(item=>item['@type']==='Service'&&item.name===topic.name),file)
    assert(topic.sections.length&&topic.bring.length===3&&topic.helpTitle,file)
    for(const section of topic.sections){
      assert(section.refs.length&&section.paragraphs.length>=2,section.title)
      assert(html.includes('<h2>'+section.title.replaceAll('&','&amp;')+'</h2>'),file)
    }
    assert(html.includes('class="consult-line"') && html.includes('class="topic-question"'),file)
  }
  const post=articles.find(a=>route==='blog/'+a.slug)
  if(post){
    assert(schema['@graph'].some(item=>item['@type']==='BlogPosting'&&item.datePublished===post.date),file)
    assert.equal(html.includes('Sample date'),!live,file)
  }
  if (!route||alt) {
    const id=html.match(/data-version-id="([A-Z]+)"/)?.[1]
    const expected='assets/stanislav-ladnik-'+portraits[id]+'.webp'
    const version=designs.find(d=>d.id===id)
    assert(html.includes('assets/'+version.scene+'.webp')&&html.includes(expected)&&firm.image.endsWith('/'+expected),file)
    assert(html.includes('id="stanislav-ladnik"'),file)
  } else {
    const banner=html.match(/<img class="mast-photo" src="([^"]+)" srcset="([^"]+) [0-9]+w,[^"]+" sizes="[^"]+" alt="[^"]+"/)
    assert(banner,'Missing illustrated banner or description on '+route)
    assert(existsSync(resolve(dirname(file),banner[2])),file)
    assert(html.includes('property="og:image" content="'+new URL(banner[1],url).href+'"'),file)
  }
  for(const [,src] of html.matchAll(/<img [^>]*src="([^"]+)"/g)){
    const image=src.split('/').at(-1)
    if(image==='sl-logo.webp')continue
    assert(!photos.has(image),'Reused '+image+' on '+route+' and '+photos.get(image))
    photos.set(image,route)
  }
  assert(!html.includes('data-hint='),file)
  assert(html.includes('class="nav-locations"'),file)
  assert(!html.includes('Applications &amp; Court Defense'),file)
  assert(!html.includes('[object Object]')&&!html.includes('undefined'),file)
  if (!alt) {
    assert(!urls.has(url),'Duplicate canonical '+url)
    assert(sitemap.includes('<loc>'+url+'</loc>'),file)
    urls.add(url)
  }
  for(const [_,target] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(https:|mailto:|tel:|#)/.test(target))continue
    const clean=target.split(/[?#]/)[0]
    const disk=resolve(dirname(file),clean.endsWith('/')?clean+'index.html':clean)
    assert(disk.startsWith(dir+sep)&&existsSync(disk),'Broken reference '+target+' in '+file)
    const anchor=target.split('#')[1]
    if(anchor)assert(readFileSync(disk,'utf8').includes('id="'+anchor+'"'),'No target for '+target)
    count++
  }
  for(const [,set] of html.matchAll(/srcset="([^"]+)"/g)){
    for(const item of set.split(','))assert(existsSync(resolve(dirname(file),item.trim().split(' ')[0])),file)
  }
}
assert.equal(paths.length,live?total:total-1+designs.length+viewers.length)
assert.equal(urls.size,total)
assert.equal(urls.size,(sitemap.match(/<loc>/g)||[]).length)
console.log('Validated',paths.length,'pages,',urls.size,'canonical URLs and',count,'internal references.')
