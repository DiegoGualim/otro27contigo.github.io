'use strict';
const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
const messages=['Emily, eres su persona favorita. Y yo soy testigo. ♡','Un mes más de ustedes… ¡y yo moviendo la colita de felicidad!','Entrega especial: un abrazo enorme y un «te amo muchísimo».','Mi misión de hoy: recordarte cuánto te ama. 🐾','Él quiere más 27 contigo. Yo quiero acompañarlos. ♡'];
let messageIndex=0;
const puppy=document.querySelector('#puppy');
puppy.addEventListener('click',()=>{document.querySelector('#puppy-speech').textContent=messages[messageIndex%messages.length];messageIndex++;if(!reducedMotion){puppy.classList.remove('bounce');requestAnimationFrame(()=>puppy.classList.add('bounce'));}});
puppy.addEventListener('animationend',()=>puppy.classList.remove('bounce'));
document.querySelectorAll('.note').forEach(note=>note.addEventListener('click',()=>{const expanded=note.getAttribute('aria-expanded')==='true';note.setAttribute('aria-expanded',String(!expanded));document.getElementById(note.getAttribute('aria-controls')).hidden=expanded;note.querySelector('.note-prompt').textContent=expanded?'Toca para abrir':'Guardar este mensajito ♡';}));
let celebrating=false;
document.querySelector('#celebrate').addEventListener('click',()=>{document.querySelector('#celebration-message').textContent='¡Feliz mes, Emily! Por este 27 y por todos los que quiero celebrar contigo. Te amo. ♡';if(reducedMotion||celebrating)return;celebrating=true;const container=document.querySelector('#confetti');for(let i=0;i<50;i++){const piece=document.createElement('span');piece.className='confetti-piece';piece.textContent=['♡','✿','✧','♥'][i%4];piece.style.left=Math.random()*100+'%';piece.style.color=['#b94750','#b67c3c','#8f709a','#d87670'][i%4];piece.style.fontSize=16+Math.random()*22+'px';piece.style.animationDelay=Math.random()*.7+'s';container.appendChild(piece);}setTimeout(()=>{container.replaceChildren();celebrating=false;},4500);});

const examButton=document.querySelector('#open-exam');
examButton.addEventListener('click',()=>{const expanded=examButton.getAttribute('aria-expanded')==='true';examButton.setAttribute('aria-expanded',String(!expanded));document.querySelector('#exam-letter').hidden=expanded;examButton.innerHTML=expanded?'Abre tu otra sorpresa <span>✿</span>':'Guardar esta sorpresa <span>♡</span>';});
