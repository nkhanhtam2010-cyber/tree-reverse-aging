const one=s=>document.querySelector(s)
const vi=document.documentElement.lang==='vi'
const lang=one('[data-lang]')
function locate(){
  lang.hash=location.hash
  const target=document.getElementById(location.hash.slice(1))
  if(target?.tagName==='DETAILS'){
    target.open=true
    target.scrollIntoView({block:'center'})
  }
}
locate()
window.addEventListener('hashchange',locate)
document.querySelectorAll('.float').forEach(a=>a.addEventListener('click',()=>{if(location.hash===a.hash)locate()}))

const copy=one('#copy')
if(copy){
  copy.hidden=false
  copy.onclick=async()=>{
    const a=one('.email a'), status=one('[role=status]')
    try{
      await navigator.clipboard.writeText(a.textContent.trim())
      status.textContent=vi?'Đã sao chép email':'Email copied'
    }catch{
      const range=document.createRange()
      range.selectNodeContents(a)
      const selection=window.getSelection()
      selection.removeAllRanges()
      selection.addRange(range)
      status.textContent=vi?'Đã chọn địa chỉ. Hãy dùng lệnh Sao chép.':'Address selected. Use Copy.'
    }
  }
}
const motion=one('#motion')
if(motion){
  const canvas=one('canvas'), pen=canvas.getContext('2d')
  let w,h,frame,last=0,time=0,x=0,y=0,tx=0,ty=0,visible=true
  const hero=one('.hero')
  const specks=Array.from({length:156},()=>({x:Math.random(),y:Math.random(),r:.45+Math.random()**4*1.9,f:Math.random()*6}))
  const glow=document.createElement('canvas')
  glow.width=glow.height=48
  const g=glow.getContext('2d')
  g.fillStyle='#c4faff'
  g.shadowColor='#40d6ff'
  g.shadowBlur=10
  g.beginPath()
  g.arc(24,24,6,0,Math.PI*2)
  g.fill()
  let paused=matchMedia('(prefers-reduced-motion: reduce)').matches
  try{paused=JSON.parse(localStorage.getItem('motionPaused'))??paused}catch{}
  const fit=()=>{
    w=canvas.clientWidth
    h=canvas.clientHeight
    const d=Math.min(2,devicePixelRatio)
    canvas.width=w*d
    canvas.height=h*d
    pen.setTransform(d,0,0,d,0,0)
  }
  new ResizeObserver(fit).observe(canvas)
  fit()
  hero.addEventListener('pointermove',e=>{
    tx=(e.clientX/w-.5)*24
    ty=(e.clientY/h-.5)*22
  })
  hero.addEventListener('pointerleave',()=>{tx=ty=0})
  function draw(now){
    frame=requestAnimationFrame(draw)
    if(now-last<30)return
    time+=Math.min(56,now-last)*.001
    last=now
    x+=(tx-x)*.1
    y+=(ty-y)*.1
    hero.style.setProperty('--px',x+'px')
    hero.style.setProperty('--py',y+'px')
    pen.clearRect(0,0,w,h)
    for(const s of specks){
      const cx=s.x*w+Math.sin(time*.38+s.f)*13+x*s.r
      const cy=(h+s.y*h-time*(s.r*4+3)%h)%h+y*s.r
      pen.globalAlpha=(.43+.34*Math.sin(s.f+time*s.r))*Math.min(1,cy/120,(h-cy)/80)
      pen.drawImage(glow,cx-s.r*4,cy-s.r*4,s.r*8,s.r*8)
    }
  }
  const update=()=>{
    cancelAnimationFrame(frame)
    document.body.classList.toggle('paused',paused)
    motion.title=paused?motion.dataset.off:motion.dataset.on
    motion.setAttribute('aria-label',motion.title)
    if(!paused && visible)frame=requestAnimationFrame(draw)
  }
  motion.hidden=false
  motion.onclick=()=>{
    paused=!paused
    try{localStorage.setItem('motionPaused',JSON.stringify(paused))}catch{}
    update()
  }
  new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;update()}).observe(hero)
  update()
}
