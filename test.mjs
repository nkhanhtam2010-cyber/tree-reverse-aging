import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import {articles} from './articles.mjs'
import {groups} from './map.mjs'
assert.deepEqual(groups.flatMap(g=>g[2].map(q=>q[0])), '01 02 03 04 05 06 07 08 09 10 11 14 15 16'.split(' '))
const tmp=await fs.mkdtemp(path.join(os.tmpdir(),'blog-'))
try{
 assert.equal((await articles(tmp)).length,0)
 await fs.writeFile(path.join(tmp,'2026-12-24-đo-lường.md'),'# Đo lường\n\n**Kiểm thử**\n\n<script>bad()</script>\n\n[x](javascript:bad)')
 const [a]=await articles(tmp)
 assert.equal(a.title,'Đo lường')
 assert.equal(a.slug,'2026-12-24-do-luong')
 assert.match(a.content,/<strong>Kiểm thử<\/strong>/)
 assert.doesNotMatch(a.content,/script|bad\(/)
}finally{await fs.rm(tmp,{recursive:true,force:true})}
console.log('Roadmap and Markdown checks passed.')
