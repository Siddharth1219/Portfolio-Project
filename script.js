const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],root=document.documentElement;
try{const t=localStorage.getItem('theme');if(t)root.dataset.theme=t}catch(e){}
$('#theme').onclick=()=>{
 const dark=root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;
 const n=dark?'light':'dark';root.dataset.theme=n;try{localStorage.setItem('theme',n)}catch(e){}
};
const nav=$('#nav'),menu=$('#menu');
menu.onclick=()=>menu.setAttribute('aria-expanded',nav.classList.toggle('open'));
$$('#nav a').forEach(a=>a.addEventListener('click',()=>{nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}));
$('#yr').textContent=new Date().getFullYear();

const roles=['MERN Stack Developer','React.js Developer','Node.js & Express Developer'];
let ri=0,ci=0,del=false;
(function type(){
 const w=roles[ri];$('#typed').textContent=w.slice(0,ci);
 if(!del&&ci===w.length){del=true;return setTimeout(type,1400)}
 if(del&&ci===0){del=false;ri=(ri+1)%roles.length}
 ci+=del?-1:1;setTimeout(type,del?40:80);
})();

const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}}),{threshold:.15});
$$('.rv').forEach(el=>io.observe(el));

const links=$$('#nav a'),spy=new IntersectionObserver(es=>es.forEach(e=>{
 if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id));
}),{rootMargin:'-40% 0px -55% 0px'});
$$('section').forEach(s=>spy.observe(s));

$('#form').addEventListener('submit',ev=>{
 ev.preventDefault();
 const n=$('#n').value.trim(),e=$('#e').value.trim(),m=$('#m').value.trim(),st=$('#status');
 if(!n||!m){st.textContent='Please enter your name and a message.';return}
 if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)){st.textContent='Please enter a valid email address.';return}
 st.textContent='Opening your email app…';
 location.href='mailto:siddharth.obr@gmail.com?subject='+encodeURIComponent('Portfolio message from '+n)+'&body='+encodeURIComponent(m+'\n\n— '+n+' ('+e+')');
});
