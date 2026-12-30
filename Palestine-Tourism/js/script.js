
document.addEventListener('DOMContentLoaded',()=>{
 const btn=document.querySelector('.menu-btn'), nav=document.querySelector('.nav');
 if(btn&&nav){btn.addEventListener('click',()=>{const opened=nav.classList.toggle('open');btn.setAttribute('aria-expanded',String(opened));});}
 document.querySelectorAll('a[href^="#"]').forEach(a=>a.addEventListener('click',()=>nav?.classList.remove('open')));
 const form=document.querySelector('#contact-form');
 if(form){form.addEventListener('submit',e=>{e.preventDefault();const status=document.querySelector('#form-status');status.textContent='شكراً لك. هذا نموذج تجريبي؛ اربطيه بخدمة بريد إلكتروني لاستقبال الرسائل فعلياً.';form.reset();});}
});
