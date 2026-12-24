import fs from 'node:fs/promises'
import {marked} from 'marked'
import mammoth from 'mammoth'
import clean from 'sanitize-html'

export const escape = s => String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
export async function articles(folder='posts'){
  const result = []
  for(const file of await fs.readdir(folder)){
    if(!/\.(md|markdown|docx)$/i.test(file) || /^[._~]/.test(file)) continue
    const path = folder+'/'+file
    const base = file.replace(/\.[^.]+$/, '')
    const date = base.match(/^\d{4}-\d\d-\d\d(?=-)/)?.[0] || ''
    if(date && (isNaN(Date.parse(date)) || new Date(date).toISOString().slice(0,10)!==date)) throw Error('Invalid date: '+file)
    const slug = base.toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g,'').replaceAll('đ','d').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')
    if(!slug || result.some(a=>a.slug===slug)) throw Error('Use a unique slug: '+file)
    const html = /\.docx$/i.test(file)
      ? (await mammoth.convertToHtml({path},{styleMap:["p[style-name='Title'] => h1:fresh"]})).value
      : marked.parse(await fs.readFile(path,'utf8'))
    const body=clean(html,{
      allowedTags:[...clean.defaults.allowedTags,'img','sup','sub'],
      allowedAttributes:{a:['href','title','id'],img:['alt','src','title'],code:['class'],th:['colspan','rowspan'],td:['colspan','rowspan'],ol:['start'],li:['id']},
      allowedSchemes:['https','http','mailto'],
      allowedSchemesByTag:{img:['https','data']},
      allowProtocolRelative:false,
      exclusiveFilter: frame=>frame.tag==='img' && /^data:/i.test(frame.attribs.src||'') && !/^data:image\/(?:png|jpeg|gif|webp);base64,/i.test(frame.attribs.src)
    }).trim()
    const h=body.match(/^(?:<a id="[^"]*"><\/a>\s*)*<h1>([\s\S]*?)<\/h1>/i)
    const title=h?clean(h[1],{allowedTags:[],allowedAttributes:{}}):escape(base.slice(date?11:0).replace(/[-_]/g,' '))
    const content=body.slice(h?h[0].length:0).replace(/<(\/?)h1>/g,'<$1h2>')
    if(!title.trim() || !content.trim()) throw Error('Empty post: '+file)
    result.push({title,slug,content,date})
  }
  return result.sort((a,b)=> b.date.localeCompare(a.date)||a.slug.localeCompare(b.slug))
}
