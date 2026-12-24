import fs from 'node:fs/promises'
import {groups,branches} from './map.mjs'
import {articles} from './articles.mjs'
const posts=await articles()
await fs.rm('dist',{force:true,recursive:true})
await fs.cp('assets','dist/assets',{recursive:true})
for(const family of ['newsreader','dm-sans']){
 const dir='node_modules/@fontsource-variable/'+family
 await fs.copyFile(dir+'/LICENSE','dist/assets/'+family+'-license.txt')
 for(const file of await fs.readdir(dir+'/files')){
   if(/-(latin|latin-ext|vietnamese)-wght-(normal|italic).woff2$/.test(file) && !(family==='dm-sans' && file.includes('italic')))await fs.copyFile(dir+'/files/'+file,'dist/assets/'+file)
 }
}
for(const [name,variant] of [["newsreader","wght"],["newsreader","wght-italic"],["dm-sans","wght"]]){
 const css=await fs.readFile("node_modules/@fontsource-variable/"+name+"/"+variant+".css","utf8")
 await fs.appendFile("dist/assets/fonts.css",css.replaceAll("./files/","./"))
}
const brand='G Reverse Aging', mail='nkhanhtam2010@gmail.com', blog='Aging Reversal, Share Genius'
const paths={
 down:'M12 3v17m-7-7 7 7 7-7',
 arrow:'M4 12h16m-7-7 7 7-7 7',
 up:'M12 21V4m-7 7 7-7 7 7',
 globe:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0ZM2 12h20M12 2c-6 5-6 15 0 20 6-5 6-15 0-20Z',
 tech:'M5 5h14v14H5zM9 9h6v6H9zM9 2v3m6-3v3M9 19v3m6-3v3M2 9h3m-3 6h3m14-6h3m-3 6h3',
 research:'M8 2h8M10 2v7l-7 11q-.5 2 2 2h14q2.5 0 2-2L14 9V2M7 14q2-1 5 0t5 0M10 18h.2m4-1h.2',
 fund:'M2 9h20L12 2 2 9Zm3 3v6m5-6v6m4-6v6m5-6v6M2 21h20',
 copy:'M9 8h11v13H9zM5 16H3V3h12v2',
 pause:'M9 6v12m6-12v12',
 play:'M8 5v14l11-7Z',
 book:'M12 6Q6 3 2 5v14q4-2 10 1 6-3 10-1V5q-4-2-10 1v14',
 mail:'M2 5h20v14H2zM2 6l10 8 10-8'
}
const icon=id=>`<svg aria-hidden="true" class="icon ${id}" viewBox="0 0 24 24"><path d="${paths[id]}"/></svg>`
const logo=`<img src="/assets/tree.svg" width="44" height="48" alt="">${brand}`
const star='<svg class="star" viewBox="0 0 28 28" aria-hidden="true"><path fill="currentColor" d="M14 0Q15 13 28 14Q15 15 14 28Q13 15 0 14Q13 13 14 0"/></svg>'
for(const lang of ['en','vi']){
 const vi=lang==='vi'?1:0, t=(a,b)=>vi?b:a, root=t('/','/vi/')
 const nav={'':t('Home','Trang chủ'),'blog/':'Blog','contact/':t('Contact','Liên hệ')}
 const render=async (path,title,content,kind='inner')=>{
   const link=root+path, other=t('/vi/','/')+path
   const full=title===brand?brand:title+' · '+brand
   const description=t('A proposed technology company, research institute and investment fund working toward one goal. Explore 14 open problems in human age reversal.','Mô hình đề xuất kết nối công ty công nghệ, viện nghiên cứu và quỹ đầu tư. Khám phá 14 vấn đề mở về đảo ngược lão hóa ở người.')
   const site=`<!doctype html>
<html lang="${lang}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${full}</title><meta name="theme-color" content="#020a1c"><meta name="description" content="${description}">
<meta property="og:title" content="${full}"><meta property="og:description" content="${description}"><meta property="og:image" content="/assets/tree.webp">
<link rel="icon" href="/assets/tree.svg"><link rel="stylesheet" href="/assets/site.css"><script src="/assets/site.js" defer></script></head>
<body id="top">
<header><div class="bar"><a href="${root}" class="logo">${logo}</a><nav aria-label="${t('Main navigation','Điều hướng')}">${Object.entries(nav).map(([key,text])=>`<a href="${root+key}"${(key?path.startsWith(key):!path)?' aria-current="page"':''}>${text}</a>`).join('')}</nav>
<div class="langs">${icon('globe')}${['en','vi'].map(l=>l===lang?`<b>${l}</b>`:`<a href="${other}" data-lang hreflang="${l}" aria-label="${l==='vi'?'Tiếng Việt':'English'}">${l}</a>`).join('<i></i>')}</div></div></header>
<main class="${kind}">${content}</main>
<footer><div class="bar"><a class="logo" href="${root}">${logo}</a><a href="#top">${t('Back to top','Về đầu trang')} ${icon('up')}</a></div></footer></body></html>`
   await fs.mkdir('dist'+link,{recursive:true})
   await fs.writeFile('dist'+link+'index.html',site)
 }
 const controls=`<button id="motion" type="button" hidden data-on="${t('Pause motion','Tạm dừng chuyển động')}" data-off="${t('Play motion','Bật chuyển động')}">${icon('pause')}${icon('play')}</button>`
 const scene=`<div class="land"><img src="/assets/tree.webp" fetchpriority="high" alt="${t('A luminous tree with a DNA helix for a trunk above a mountain lake','Cây ánh sáng có thân xoắn DNA bên hồ trên núi')}"></div><canvas aria-hidden="true"></canvas>`
 // Keep existing deep links stable and number only visible problems.
 let displayNumber=0
 const problems=groups.map(([en,vn,questions],i)=>`<section class="group"><h3><span>${'ABCD'[i]}</span>${t(en,vn)}</h3>${questions.map(([id,a,b,c,d])=>`<details id="p${id}"><summary><small>P${String(++displayNumber).padStart(2,'0')}</small>${t(a,b)}<span></span></summary><p>${t(c,d)}</p></details>`).join('')}</section>`).join('')
 const motes=[['cell','01','Cell','Tế bào'],['dna','05','DNA','DNA'],['mito','09','Mitochondrion','Ty thể']].map(([cl,id,a,b])=>`<a class="float ${cl}" href="#p${id}" aria-label="${t(a,b)} · P${id}"><span>${t(a,b)} · P${id} ↓</span></a>`).join('')
 await render('',brand,`<section class="hero">
 ${scene}${motes}
 <div class="wrap"><div class="intro">
 <div class="eyebrow">${star}${t('Aging reversal initiative','Sáng kiến đảo ngược lão hóa')}</div>
 <h1>G Reverse<br><em>Aging</em></h1>
 <p>${t('Bringing technology, research, and investment together to explore what it would take to reverse human aging.','Kết nối công nghệ, nghiên cứu và đầu tư để tìm hiểu những điều cần thiết cho việc đảo ngược lão hóa ở người.')}</p>
 <div class="actions"><a class="btn" href="#roadmap">${t('Explore roadmap','Xem lộ trình')} ${icon('down')}</a><a class="link" href="${root}blog/">${t('Read the blog','Đọc blog')} ${icon('arrow')}</a></div>
 </div></div>
 <a class="scroll" aria-label="${t('Scroll to roadmap','Đến lộ trình')}" href="#roadmap">${star}</a>${controls}</section>
 <section id="roadmap" class="wrap center"><div class="label">${t('Organization','Tổ chức')}</div>
 <h2>${t('Our roadmap','Lộ trình của chúng tôi')}</h2>
 <p>${t('G stands for Genius. We envision three branches of G Reverse Aging working on the same set of problems.','G là viết tắt của Genius. G Reverse Aging dự kiến gồm ba đơn vị cùng giải quyết những vấn đề dưới đây.')}</p>
 <div class="root"><img src="/assets/tree.svg" width="38" height="42" alt="">${brand}</div>
 <div class="branches">${branches.map(([id,a,b,c,d])=>`<div class="branch">${icon(id)}<h3>${t(a,b)}</h3><p>${t(c,d)}</p></div>`).join('')}</div>
 <div class="join">${icon('down')}</div>
 <h2 id="problems">${t('14 open problems','14 vấn đề mở')}</h2>
 <p>${t('This map can change as new evidence comes in. Select a problem to read the question behind it.','Bản đồ có thể thay đổi khi xuất hiện bằng chứng mới. Chọn một vấn đề để đọc câu hỏi chi tiết.')}</p>
 <div class="groups">${problems}</div>
 </section>`,'home')
 const inner=(eyebrow,heading,body)=>`<section class="hero">${scene}<div class="wrap"><div class="intro"><div class="eyebrow">${star}${eyebrow}</div><h1>${heading}</h1>${body}</div></div>${controls}</section>`
 await render('contact/',nav['contact/'],inner(nav['contact/'],t('Get in <em>touch</em>','<em>Liên hệ</em>'),`<p>${t('Have a question, a paper to share, or a different way to map these problems? Write to me.','Bạn muốn gửi một câu hỏi, chia sẻ nghiên cứu hay đề xuất cách khác để nhóm các vấn đề? Hãy viết cho mình.')}</p>
 <div class="email"><a href="mailto:${mail}">${icon('mail')} ${mail}</a><button type="button" id="copy" hidden aria-label="${t('Copy email','Sao chép email')}">${icon('copy')}</button></div><small role="status"></small>`))
 const list=posts.length?`<div class="listing">${posts.map(a=>`<a href="${root}blog/${a.slug}/"><span><small>${a.date}</small>${a.title}</span>${icon('arrow')}</a>`).join('')}</div>`:`<div class="empty">${icon('book')} ${t('No posts yet.','Chưa có bài viết.')}</div><a class="link" href="${root}#roadmap">${t('Explore the roadmap','Xem lộ trình')} ${icon('arrow')}</a>`
 await render('blog/',blog,inner('Blog','Aging Reversal,<br><em>Share Genius</em>',list))
 for(const post of posts)await render('blog/'+post.slug+'/',post.title,`<article><a href="${root}blog/">← Blog</a><h1>${post.title}</h1><small>${post.date}</small><div>${post.content}</div></article>`,'post')
}
console.log('Built bilingual site with',posts.length,'posts')
