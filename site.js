document.documentElement.classList.add('js');
const $=i=>document.getElementById(i),f=n=>Math.round(n).toLocaleString('en-US');
const m=document.querySelector('.menu');m&&m.addEventListener('click',()=>m.setAttribute('aria-expanded',$('nav').classList.toggle('open')));
if($('fleet')){const c=()=>{const d=+$('fleet').value,h=+$('hrs').value,p=d*h*3600;$('fo').textContent=f(d);$('ho').textContent=h;$('wps').textContent=f(d);$('ppd').textContent=f(p/1e6)+' million';$('gbd').textContent=f(p*300/1e9)+' GB'};['fleet','hrs'].forEach(i=>$(i).addEventListener('input',c));c()}
function copy(text,el,done){const fail=()=>{getSelection().selectAllChildren(el);done(false)};navigator.clipboard?navigator.clipboard.writeText(text).then(()=>done(true),fail):fail()}
document.querySelectorAll('[data-c]').forEach(b=>b.addEventListener('click',()=>copy(b.dataset.c,b.previousElementSibling,ok=>b.textContent=ok?'Copied':'Selected')));
if($('brief'))$('brief').addEventListener('submit',e=>{e.preventDefault();const t='Hi Rajesh,\nI am '+($('bn').value||'...')+'. I need help with: '+$('bs').value+'.\n\n'+$('bi').value;const o=$('bout');o.textContent=t;o.hidden=false;copy(t,o,ok=>$('bst').textContent=ok?'Copied. Paste it into email or WhatsApp.':'Select and copy the text below.')});
