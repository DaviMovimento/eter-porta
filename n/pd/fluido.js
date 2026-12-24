/* FLUIDO: o pouco de código que a folha fluido.css precisa. Não mede, não envia nada e não toca na lógica das páginas. */
(()=>{const raiz=document.documentElement;
/* o iPhone só aplica :active quando a página escuta o toque */
document.addEventListener('touchstart',()=>{},{passive:true});
/* de onde veio o toque: a janela que abrir em seguida nasce desse ponto; pelo teclado, nasce do centro */
const origem=(x,y)=>{raiz.style.setProperty('--ox',x+'px');raiz.style.setProperty('--oy',y+'px')};
addEventListener('pointerdown',e=>{if(!document.querySelector('dialog[open]'))origem(Math.round(e.clientX-innerWidth/2),Math.round(e.clientY-innerHeight/2))},{capture:true,passive:true});
addEventListener('keydown',()=>{if(!document.querySelector('dialog[open]'))origem(0,0)},{capture:true,passive:true});
/* os fundos em movimento param quando saem da tela */
if('IntersectionObserver' in window){const io=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('fora',!e.isIntersecting)));
 document.querySelectorAll('.dobra .fundo,.estante').forEach(e=>io.observe(e))}
/* biblioteca: a lista reordenada entra num esmaecer curto, em vez de saltar */
const ordem=document.getElementById('ordem'),lista=document.querySelector('.cards');
if(ordem&&lista&&lista.animate)ordem.addEventListener('click',()=>lista.animate([{opacity:.25},{opacity:1}],{duration:220,easing:'ease-out'}));
/* formulário: nome dos campos e erros para o leitor de tela */
document.querySelectorAll('.pop input[placeholder]').forEach(i=>{if(!i.getAttribute('aria-label'))i.setAttribute('aria-label',i.placeholder)});
document.querySelectorAll('#pc-erro,.pop .msg-campo').forEach(e=>e.setAttribute('role','alert'));
})();
