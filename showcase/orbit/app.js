const scene = document.querySelector('#space')
const cat = scene.querySelector('.cat')
const menu = scene.querySelector('details')
const lite = navigator.connection?.saveData || navigator.hardwareConcurrency <= 4
scene.classList.toggle('lite', !!lite)

function gaze(x,y){
  const box = cat.getBoundingClientRect()
  const dx = x - box.left - box.width / 2
  const dy = y - box.top - box.height * .31
  const distance = Math.max(box.width * .42, Math.hypot(dx,dy))
  cat.style.setProperty('--x', 14 * dx / distance + '%')
  cat.style.setProperty('--y', 10 * dy / distance + '%')
}
const planets = [...scene.querySelectorAll('.worlds a')]
const pose = cat.querySelector('.pose img')
let current = -1
let frame, start
function visit(index){
  if(index === current) return
  current = index
  scene.className = (lite ? 'lite ' : '') + (index < 0 ? '' : 'world' + index)
  if(index < 0){
    cat.classList.remove('acting')
    return
  }
  const img = new Image()
  img.onload = () => {
    if(current !== index) return
    pose.src = img.src
    cat.classList.add('acting')
  }
  img.src = 'orbit/pose' + index + '.webp'
}
function point(x,y,target){
  gaze(x,y)
  const hit = planets.indexOf(target.closest('.worlds a'))
  if(hit >= 0) return visit(hit)
  const box = scene.getBoundingClientRect()
  const u = (x-box.left)/box.width
  const v = (y-box.top)/box.height
  if(Math.abs(u-.5)<.12) return visit(-1)
  visit((u<.5 ? 0 : 3) + (v<.515 ? 0 : v<.7 ? 1 : 2))
}
scene.addEventListener('pointerdown', e => {
  if(e.pointerType !== 'touch') return
  start = cat.contains(e.target) ? e.clientX : null
  gaze(e.clientX,e.clientY)
})
scene.addEventListener('pointermove', e => {
  const {clientX:x,clientY:y,pointerType,target} = e
  if(pointerType === 'touch'){
    if(start == null) return
    gaze(x,y)
    if(Math.abs(x-start)>30){
      visit(current < 0 ? (x>start ? 0 : 5) : (current+(x>start ? 1 : 5))%6)
      start = null
    }
    return
  }
  cancelAnimationFrame(frame)
  frame = requestAnimationFrame(()=>point(x,y,target))
})
scene.addEventListener('focusin', e => {
  if(!e.target.matches('.worlds a:focus-visible')) return
  const box = e.target.getBoundingClientRect()
  gaze(box.left + box.width/2,box.top + box.height/2)
  visit(planets.indexOf(e.target))
})
const back = document.querySelector('.back')
function updateBack(){
  back.hidden = scrollY < scene.offsetHeight * .7
}
updateBack()
addEventListener('scroll',updateBack,{passive:true})
document.addEventListener('click', e => {
  if(!e.target.closest('summary')) menu.open = false
})
document.addEventListener('keydown', e => {
  if(e.key === 'Escape' && menu.open){
    menu.open = false
    menu.querySelector('summary').focus()
  }
})

// Visibility only controls playback. Page position never sets the orbit phase.
const views = document.querySelectorAll('.visual')
const observer = 'IntersectionObserver' in window && new IntersectionObserver(entries => {
  for(const entry of entries) entry.target.classList.toggle('in-view',entry.isIntersecting)
})
if(CSS.supports('offset-path','ellipse(50% 50% at center)')){
  for(const view of views){
    const toggle = document.createElement('button')
    toggle.className = 'orbit-toggle'
    toggle.type = 'button'
    toggle.setAttribute('aria-label','暫停星球轉動')
    toggle.setAttribute('aria-pressed','false')
    toggle.addEventListener('click',()=>{
      const paused = view.classList.toggle('paused')
      toggle.setAttribute('aria-pressed',String(paused))
    })
    view.append(toggle)
    view.classList.add('rotating')
    if(observer) observer.observe(view)
    else view.classList.add('in-view')
  }
}

// Keep the original page and its scroll position underneath the preview.
const preview = document.querySelector('.preview')
const previewImage = preview.querySelector('img')
const previewScroll = preview.querySelector('.preview-scroll')
const zoom = preview.querySelector('.preview-zoom')
let openerButton

function setZoom(enlarged){
  zoom.setAttribute('aria-pressed',String(enlarged))
  previewScroll.scrollTo(0,0)
}

document.querySelectorAll('.screen').forEach(button=>{
  button.addEventListener('click',()=>{
    openerButton = button
    const image = button.querySelector('img')
    preview.querySelector('strong').textContent = button.closest('article').querySelector('h2').textContent
    previewImage.src = image.src
    previewImage.alt = image.alt
    preview.showModal()
    setZoom(false)
  })
})
zoom.addEventListener('click',()=>setZoom(zoom.getAttribute('aria-pressed') !== 'true'))
preview.addEventListener('click',event=>{
  if(event.target === preview || event.target === previewScroll) preview.close()
})
preview.addEventListener('close',()=>openerButton?.focus({preventScroll:true}))
