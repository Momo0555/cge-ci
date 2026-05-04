
document.querySelectorAll('.hamburger').forEach(btn=>btn.addEventListener('click',()=>document.querySelector('.menu').classList.toggle('open')));
document.querySelectorAll('.counter').forEach(el=>{const target=+el.dataset.target; const suffix=el.dataset.suffix||''; let n=0; const step=Math.max(1,Math.floor(target/75)); const run=()=>{n+=step; if(n>=target){el.textContent=target+suffix;return;} el.textContent=n+suffix; requestAnimationFrame(run)}; run();});
const form=document.querySelector('form[data-demo]'); if(form){form.addEventListener('submit',e=>{e.preventDefault(); alert('Prototype : le formulaire est prêt à connecter à un back-office ou à une adresse email officielle.');});}
