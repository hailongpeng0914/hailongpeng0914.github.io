const menuButton=document.querySelector('.menu-toggle');
const nav=document.querySelector('#nav');
function closeMenu(){nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');}
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
document.querySelector('#print').addEventListener('click',()=>window.print());
const links=[...nav.querySelectorAll('a')];
const sections=links.map(link=>document.querySelector(link.getAttribute('href')));
function updateActive(){const target=window.scrollY+135;let current=sections[0];for(const section of sections){if(section.offsetTop<=target)current=section;}if(window.scrollY+window.innerHeight>=document.documentElement.scrollHeight-4)current=sections[sections.length-1];links.forEach(a=>{const on=a.getAttribute('href')==='#'+current.id;a.classList.toggle('active',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current');});}
window.addEventListener('scroll',updateActive,{passive:true});window.addEventListener('resize',updateActive);updateActive();
