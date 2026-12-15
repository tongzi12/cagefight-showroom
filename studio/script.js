const $=query=>document.querySelector(query)
const cinema=$('#cinema'),video=cinema.querySelector('video')
for(const btn of document.querySelectorAll('[data-watch]')){
  btn.addEventListener('click',()=>{
    if(!video.getAttribute('src'))video.src='demo.mp4'
    if(!cinema.open) cinema.showModal()
    video.play().catch(()=>{})
  })
}
$('.close').addEventListener('click',()=>cinema.close())
cinema.addEventListener('click',event=>{
  if(event.target!==cinema) return
  const r=cinema.getBoundingClientRect()
  if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)cinema.close()
})
cinema.addEventListener('close',()=>video.pause())
video.addEventListener('error',()=>{$('.video-error').hidden=false})
video.addEventListener('loadedmetadata',()=>{
  video.style.aspectRatio=video.videoWidth+' / '+video.videoHeight
  $('.video-error').hidden=true
})
const phases=['起手','提镐','蓄力','蓄力','蓄力','挥落','落地','落地','收镐','收镐','复位','复位','复位']
const shifts=[-8,-16,-6,0,3,4,9,9,9,8,0,-14,-14]
const sizes=[259,276,254,234,221,239,190,200,200,201,260,270,270]
const range=$('input[type=range]'),frame=$('#pose'),phase=$('#phase'),cnt=$('#count'),motion=$('.motionplay'),mLabel=motion.querySelector('span')
const sequence=Array.from({length:13},(_,i)=>{
  const pic=new Image();pic.src='art/m'+(i+1)+'.webp';return pic
})
const samples=[1,3,6,7,10]
const keys=samples.map(n=>{
 const b=document.createElement('button');b.type='button';b.setAttribute('aria-label','第 '+n+' 帧：'+phases[n-1])
 const icon=sequence[n-1].cloneNode();icon.alt='';b.append(icon)
 b.addEventListener('click',()=>{stop();show(n)})
 $('.frame-buttons').append(b);return b
})
let anim=0
function show(n){
  range.value=n
  phase.textContent=phases[n-1]
  cnt.textContent=String(n).padStart(2,'0')+' / 13'
  frame.src=sequence[n-1].src
  frame.style.height=(sizes[n-1]/276*100)+'%'
  frame.style.left=(21+shifts[n-1]*.33)+'%'
  keys.forEach((b,i)=>b.setAttribute('aria-pressed',n===samples[i]?'true':'false'))
}
function stop(){
  cancelAnimationFrame(anim);anim=0;mLabel.dataset.resume='0';mLabel.textContent='播放动作'
}
motion.addEventListener('click',()=>{
  if(anim){stop();mLabel.textContent='继续播放';mLabel.dataset.resume='1';return}
  mLabel.textContent='暂停动作'
  const offset=mLabel.dataset.resume==='1'? Number(range.value)-1:0
  mLabel.dataset.resume='0'
  const start=performance.now()-offset*100
  let last=-1
  function play(time){
    const n=Math.max(1,Math.floor((time-start)/100)+1)
    if(n>=14){show(13);stop();return}
    if(n!==last){last=n;show(n)}
    anim=requestAnimationFrame(play)
  }
  anim=requestAnimationFrame(play)
})
range.oninput=()=>{stop();show(Number(range.value))}
show(1)

