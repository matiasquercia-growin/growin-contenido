'use strict';
const $ = selector => document.querySelector(selector);
const slides = Array.from(document.querySelectorAll('.slide'));
const stage = $('#stage'), dock = $('nav'), root = document.documentElement;
const titles = slides.map(s => s.querySelector('h1').textContent.trim());
const total = slides.length, pad = n => String(n).padStart(2,'0');
let page = 1, touch = null, lastSwipe = 0;
const bound = n => Math.min(total, Math.max(1, n));
const currentHash = () => /^#\d+$/.test(location.hash) ? bound(Number(location.hash.slice(1))) : 1;

function go(n) {
  page = bound(n);
  slides.forEach((s,i) => { s.hidden = i+1 !== page });
  stage.scrollTo(0,0);
  $('#prev').disabled = page === 1;
  $('#next').disabled = page === total;
  $('#title').textContent = titles[page-1];
  $('#go').textContent = pad(page);
  $('#bar').style.width = page/total*100 + '%';
  $('#status').textContent = 'Diapositiva ' + page + ' de ' + total + '. ' + titles[page-1];
  if (location.hash !== '#' + page) {
    try { history.replaceState(null,'','#'+page) }
    catch { location.hash = page }
  }
  dock.classList.remove('peek');
}
function assigned(value) {
  $('.bonus').classList.toggle('assigned',value);
  try { sessionStorage.setItem('growin.webinar.2027.inicioAsignado',String(value)) } catch {}
}
try { assigned(sessionStorage.getItem('growin.webinar.2027.inicioAsignado') === 'true') } catch {}
addEventListener('hashchange',()=>go(currentHash()));
$('#next').onclick = () => go(page+1);
$('#prev').onclick = () => go(page-1);
const entries = titles.map((title,i)=>{
  const link = document.createElement('button'), number = document.createElement('span');
  number.textContent = pad(i+1);
  link.append(number, document.createTextNode(title));
  link.onclick = () => { $('#overview').close(); go(i+1) };
  $('#links').append(link);
  return link;
});
function openIndex(){
  entries.forEach(el=>el.removeAttribute('aria-current'));
  entries[page-1].setAttribute('aria-current','page');
  $('#overview').showModal();
  entries[page-1].focus({preventScroll:true});
  entries[page-1].scrollIntoView({block:'center'});
}
$('#index').onclick = openIndex;
$('#go').onclick = () => {
  $('#number').value = page;
  $('#jump').showModal();
  $('#number').focus();
  $('#number').select();
};
$('form').onsubmit = e => {
  e.preventDefault();
  $('#jump').close();
  go($('#number').valueAsNumber);
};
$('#help').onclick = () => $('#shortcuts').showModal();
document.querySelectorAll('dialog').forEach(dialog=>{
  dialog.querySelector('.close').onclick = () => dialog.close();
  dialog.onclick = e => {
    if(e.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if(dialog.id==='zoom' || e.clientX<box.left || e.clientX>box.right || e.clientY<box.top || e.clientY>box.bottom) dialog.close();
  };
});
document.querySelectorAll('.shot').forEach(button=>button.onclick = () => {
  const shot = button.querySelector('img');
  const zoom = $('#zoom');
  const view = $('.zoom-view');
  zoom.classList.remove('closeup');
  $('#more').textContent='+';
  $('#more').title='Acercar la captura';
  $('#more').setAttribute('aria-label',$('#more').title);
  $('#zoom img').src = button.dataset.full || shot.currentSrc || shot.src;
  view.scrollTo(0,0);
  $('#zoom img').alt = shot.alt;
  $('#zoom').showModal();
});
$('#more').onclick = () => {
  const image=$('#zoom img'), view=$('.zoom-view');
  const active=$('#zoom').classList.toggle('closeup');
  view.classList.toggle('landscape',image.naturalWidth>image.naturalHeight);
  $('#more').textContent=active?'−':'+';
  $('#more').title=active?'Ver captura completa':'Acercar la captura';
  $('#more').setAttribute('aria-label',$('#more').title);
  view.scrollTo(0,0);
};
$('.zoom-view').onclick=()=>{if(!$('#zoom').classList.contains('closeup')) $('#zoom').close()};
function full(){ return document.fullscreenElement || root.classList.contains('immersive') }
function updateFull(){
  const label = full() ? 'Salir de pantalla completa' : 'Pantalla completa';
  $('#full span').textContent = label;
  $('#full').setAttribute('aria-label',label);
  $('#full').title = label + ' (F)';
  if (full()) document.activeElement?.blur();
  dock.classList.remove('peek');
}
async function fullscreen(){
  try {
    if (document.fullscreenElement) await document.exitFullscreen();
    else if (root.classList.contains('immersive')) root.classList.remove('immersive');
    else await root.requestFullscreen();
  } catch { root.classList.toggle('immersive') }
  updateFull();
}
document.addEventListener('fullscreenchange',updateFull);
$('#full').onclick = fullscreen;
addEventListener('pointermove',e=>{
  if(full() && e.pointerType==='mouse') dock.classList.toggle('peek', e.clientY >= innerHeight-62);
});
addEventListener('keydown',e=>{
  if (e.altKey || e.metaKey || e.ctrlKey || $('dialog[open]') || e.target.closest('input,textarea')) return;
  if ((e.key==='Enter'||e.key===' ') && e.target.closest('button')) return;
  switch(e.key.toLowerCase()){
    case 'arrowright': case 'pagedown': case ' ': case 'enter': go(page+1);break;
    case 'arrowleft': case 'pageup': case 'backspace': go(page-1);break;
    case 'home':go(1);break;
    case 'end':go(total);break;
    case 'o':openIndex();break;
    case 'f':fullscreen();break;
    case '?':$('#shortcuts').showModal();break;
    case 'b':if(slides[page-1].classList.contains('bonus') && !e.repeat) assigned(!$('.bonus').classList.contains('assigned'));break;
    case 'escape':root.classList.remove('immersive');updateFull();break;
    default:return;
  }
  e.preventDefault();
});
stage.addEventListener('click',e=>{
  if (e.target.closest('button') || Date.now()-lastSwipe<450 || getSelection()?.toString()) return;
  if(full() && e.pointerType==='touch' && e.clientY>innerHeight-70){dock.classList.toggle('peek');return}
  const rect = stage.getBoundingClientRect();
  go(page+(e.clientX-rect.left < rect.width*.25 ? -1 : 1));
});
stage.addEventListener('touchstart',e=>{
  touch = e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
stage.addEventListener('touchend',e=>{
  if (!touch || !e.changedTouches.length) return;
  let dx = e.changedTouches[0].clientX-touch.clientX, dy = e.changedTouches[0].clientY-touch.clientY;
  touch = null;
  if(Math.abs(dx)>45 && Math.abs(dx)>Math.abs(dy)*1.3){
    lastSwipe=Date.now();
    go(page+(dx<0 ? 1 : -1));
  }
},{passive:true});
stage.addEventListener('touchcancel',()=>{touch=null});
go(currentHash());
