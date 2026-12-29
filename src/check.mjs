// Run from the project root after building the site. No network access required.
import {existsSync, readdirSync, readFileSync} from 'node:fs'
import {join,resolve,relative,dirname,sep} from 'node:path'
import assert from 'node:assert/strict'
const dir=resolve(process.argv[2]||'.')
const live=process.argv.includes('--production')
function pages(d){
  return readdirSync(d,{withFileTypes:true}).flatMap(e=>{
    const path=join(d,e.name)
    if(e.name.startsWith('.')||e.name==='node_modules'||e.name==='src') return []
    return e.isDirectory()?pages(path):e.name==='index.html'?[path]:[]
  })
}
const paths=pages(dir), titles=new Set(), urls=new Set()
const sitemap=readFileSync(join(dir,'sitemap.xml'),'utf8')
const portraits={A:'city',B:'office',C:'studio',D:'skyline'}
const homeVersion=readFileSync(join(dir,'index.html'),'utf8').match(/data-version-id="([A-D])"/)?.[1]
assert(homeVersion && (live || homeVersion==='A'),'Missing or incorrect default homepage')
let count=0
for (const file of paths){
  const html=readFileSync(file,'utf8')
  const route=relative(dir,dirname(file)).split(sep).join('/')
  const alt=route.startsWith('home/')
  const title=html.match(/<title>(.+?)<\/title>/)?.[1]
  assert(title && !title.includes('undefined'),file)
  if (!alt) {
    assert(!titles.has(title),'Duplicate title '+title)
    titles.add(title)
  }
  assert.equal((html.match(/<h1[> ]/g)||[]).length,1,file)
  assert.match(html,/<meta name="description" content="[^"]{50,}">/)
  assert.equal(html.includes('name="robots" content="noindex,follow"'),!live,file)
  assert.equal(html.includes('id="ab"'),!live,file)
  assert(!html.includes('data-variant-name'),file)
  if (!live) assert(html.indexOf('id="ab"') < html.indexOf('<header class="site-header"'),file)
  assert.equal((html.match(/<button [^>]*data-typewriter="[^"]+"[^>]*aria-pressed="false"/g)||[]).length,live?0:1,file)
  assert.equal(html.includes('typing-pending'),!live && (alt || !route),file)
  if (alt||!route) assert(html.includes('<em>in your corner.</em>'),file)
  const choices=[...html.matchAll(/data-choice="([A-D])"/g)].map(match=>match[1]).join('')
  assert.equal(choices,live?'':'ABCD',file)
  assert.equal((html.match(/class="card-image"/g)||[]).length,(html.match(/class="choices cards"/g)||[]).length*2,file)
  const url=html.match(/rel="canonical" href="([^"]+)"/)[1]
  const schema=JSON.parse(html.match(/<script type="application\/ld\+json">(.+)<\/script>/)[1])
  const firm=schema['@graph'].find(e=>e['@type']==='LegalService')
  assert(firm,file)
  if (!route||alt||route==='about') {
    const id=route==='about'?homeVersion:html.match(/data-version-id="([A-D])"/)?.[1]
    const expected='assets/stanislav-ladnik-'+portraits[id]+'.webp'
    const src=html.match(/<img class="portrait" src="([^"]+)"/)?.[1]
    assert(src?.endsWith('/'+expected)&&firm.image.endsWith('/'+expected),file)
    if (route!=='about') assert(html.includes('id="stanislav-ladnik"'),file)
    else if (!live) for (const [version,name] of Object.entries(portraits)) {
      assert(html.includes(`data-choice="${version}" data-portrait="../assets/stanislav-ladnik-${name}.webp"`),file)
    }
  }
  assert(!html.includes('[object Object]')&&!html.includes('undefined'),file)
  if (!alt) {
    assert(!urls.has(url),'Duplicate canonical '+url)
    assert(sitemap.includes('<loc>'+url+'</loc>'),file)
    urls.add(url)
  }
  for(const [_,target] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(/^(https:|mailto:|tel:|#)/.test(target))continue
    const clean=target.split('?')[0]
    const disk=resolve(dirname(file),clean.endsWith('/')?clean+'index.html':clean)
    assert(disk.startsWith(dir+sep)&&existsSync(disk),'Broken reference '+target+' in '+file)
    count++
  }
  for(const [,set] of html.matchAll(/srcset="([^"]+)"/g)){
    for(const item of set.split(','))assert(existsSync(resolve(dirname(file),item.trim().split(' ')[0])),file)
  }
}
assert.equal(paths.length,live?20:23)
assert.equal(urls.size,20)
assert.equal(urls.size,(sitemap.match(/<loc>/g)||[]).length)
console.log('Validated',paths.length,'pages,',urls.size,'canonical URLs and',count,'internal references.')
