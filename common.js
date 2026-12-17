/* Shared behaviour for every page: navbar, mobile menu, basket, scroll reveal, product cards, newsletter */
(() => {
const LH = window.LH = {};
LH.RM = matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- images: keep the skeleton until the file is fully loaded and decoded ---------- */
const ready = im => {
  const show = () => { im.classList.add('ok'); im.parentElement && im.parentElement.classList.add('ld'); };
  (im.decode ? im.decode() : Promise.resolve()).then(show, show);
};
document.addEventListener('load', e => { if(e.target.tagName === 'IMG') ready(e.target); }, true);
document.addEventListener('error', e => { if(e.target.tagName === 'IMG') e.target.parentElement && e.target.parentElement.classList.add('ld'); }, true);
document.querySelectorAll('img').forEach(im => { if(im.complete && im.naturalWidth) ready(im); });

/* ---------- basket: real line items, kept between pages ---------- */
const KEY = 'lh-bag';
const load = () => { try{ return JSON.parse(localStorage.getItem(KEY)) || []; }catch(e){ return []; } };
const save = () => { try{ localStorage.setItem(KEY, JSON.stringify(bag)); }catch(e){} };
try{ localStorage.removeItem('lh-cart'); }catch(e){}
let bag = load();
const money = n => '£' + n.toFixed(2);
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const count = () => bag.reduce((n, l) => n + l.qty, 0);
LH.item = (p, opts = []) => ({ id: p[3], name: p[1], price: p[2], img: p[0], opts: opts.filter(Boolean) });

document.body.insertAdjacentHTML('beforeend', `
<div class="bag-shade" id="bagShade" hidden></div>
<aside class="bag" id="bag" role="dialog" aria-modal="true" aria-labelledby="bagH" hidden>
  <header class="bag-h"><h2 id="bagH">Your basket <span id="bagCount"></span></h2>
    <button class="bag-x" id="bagX" aria-label="Close basket"><svg viewBox="0 0 18 18"><path d="M4 4l10 10M14 4L4 14"/></svg></button></header>
  <div class="bag-list" id="bagList"></div>
  <footer class="bag-f" id="bagF">
    <div class="bag-sub"><span>Subtotal</span><b id="bagSub"></b></div>
    <p class="bag-note">Delivery is added at checkout.</p>
    <button class="add-lg" id="bagGo"><span class="t">Checkout</span></button>
    <button class="bag-cont" id="bagCont">Continue shopping</button>
  </footer>
</aside>`);

const cartN = document.getElementById('cartN'), cartBtn = document.getElementById('cartBtn');
const drawer = document.getElementById('bag'), shade = document.getElementById('bagShade'), list = document.getElementById('bagList');
function paint(){
  const n = count();
  cartN.textContent = n; cartN.classList.toggle('on', n > 0);
  cartBtn.setAttribute('aria-label', `Basket, ${n} item${n===1?'':'s'}`);
  document.getElementById('bagCount').textContent = n ? `(${n})` : '';
  document.getElementById('bagF').hidden = !n;
  document.getElementById('bagSub').textContent = money(bag.reduce((t, l) => t + l.price * l.qty, 0));
  list.innerHTML = n ? bag.map((l, i) => `
    <div class="line" data-i="${i}">
      <a class="line-img" href="${l.id==='create-your-own'?'create.html':'product.html?id='+l.id}"><img alt="" src="${img(l.img,180,225)}"></a>
      <div class="line-b">
        <div class="line-top"><a class="line-n" href="${l.id==='create-your-own'?'create.html':'product.html?id='+l.id}">${esc(l.name)}</a><b>${money(l.price * l.qty)}</b></div>
        ${l.opts.map(o => `<p class="line-o">${esc(o)}</p>`).join('')}
        <div class="line-ctl">
          <div class="step-q"><button data-a="dec" aria-label="One fewer ${esc(l.name)}">−</button><span aria-live="polite">${l.qty}</span><button data-a="inc" aria-label="One more ${esc(l.name)}">+</button></div>
          <button class="line-rm" data-a="rm">Remove</button>
        </div>
      </div>
    </div>`).join('')
  : `<div class="bag-empty"><p>Your basket is empty.</p><a class="add-lg" href="index.html#collection"><span class="t">Shop gifts</span></a></div>`;
}
let lastFocus = null;
function openBag(){
  lastFocus = document.activeElement;
  shade.hidden = false; drawer.hidden = false; document.body.classList.add('bag-open');
  requestAnimationFrame(() => requestAnimationFrame(() => { shade.classList.add('on'); drawer.classList.add('on'); }));
  document.getElementById('bagX').focus({preventScroll:true});
}
function closeBag(){
  shade.classList.remove('on'); drawer.classList.remove('on'); document.body.classList.remove('bag-open');
  setTimeout(() => { if(!drawer.classList.contains('on')){ drawer.hidden = true; shade.hidden = true; } }, LH.RM ? 0 : 380);
  if(lastFocus) lastFocus.focus({preventScroll:true});
}
LH.openBag = openBag;
cartBtn.addEventListener('click', openBag);
shade.addEventListener('click', closeBag);
document.getElementById('bagX').addEventListener('click', closeBag);
document.getElementById('bagCont').addEventListener('click', closeBag);
document.getElementById('bagGo').addEventListener('click', e => { const t = e.currentTarget.querySelector('.t'); t.textContent = 'Checkout opens at launch'; setTimeout(() => t.textContent = 'Checkout', 2200); });
document.addEventListener('keydown', e => {
  if(drawer.hidden) return;
  if(e.key === 'Escape') closeBag();
  if(e.key === 'Tab'){ const f = [...drawer.querySelectorAll('a,button')].filter(x => !x.closest('[hidden]')); const first = f[0], last = f[f.length-1];
    if(e.shiftKey && document.activeElement === first){ e.preventDefault(); last.focus(); } else if(!e.shiftKey && document.activeElement === last){ e.preventDefault(); first.focus(); } }
});
list.addEventListener('click', e => {
  const b = e.target.closest('[data-a]'); if(!b) return;
  const i = +b.closest('.line').dataset.i, a = b.dataset.a;
  if(a === 'inc') bag[i].qty++;
  if(a === 'dec') bag[i].qty > 1 ? bag[i].qty-- : bag.splice(i, 1);
  if(a === 'rm') bag.splice(i, 1);
  save(); paint();
  const again = list.querySelector(`.line[data-i="${i}"] [data-a="${a}"]`) || document.getElementById('bagX'); again.focus({preventScroll:true});
});
paint();

LH.addToCart = (btn, item, qty = 1) => {
  if(item){
    const key = JSON.stringify([item.id, item.opts]);
    const hit = bag.find(l => JSON.stringify([l.id, l.opts]) === key);
    hit ? hit.qty += qty : bag.push({...item, qty});
    save(); paint();
    cartN.classList.remove('pop'); void cartN.offsetWidth; cartN.classList.add('pop');
  }
  if(!btn) return;
  const t = btn.querySelector('.t'), old = t.textContent;
  btn.classList.add('done'); t.textContent = 'Added';
  setTimeout(() => { btn.classList.remove('done'); t.textContent = old; }, 1800);
};
addEventListener('storage', e => { if(e.key === KEY){ bag = load(); paint(); } });

/* ---------- scroll reveal ---------- */
LH.io = new IntersectionObserver(es => es.forEach(e => { if(e.isIntersecting){ e.target.classList.add('in'); LH.io.unobserve(e.target); } }), {rootMargin:'0px 0px -8% 0px'});
LH.watch = root => root.querySelectorAll('[data-r]:not(.in)').forEach(el => LH.io.observe(el));

/* ---------- navbar: transparent over a hero, glass once scrolled (always glass on pages without a hero) ---------- */
const solid = document.body.hasAttribute('data-solid-nav');
const onScroll = () => document.body.classList.toggle('scrolled', solid || scrollY > 40);
addEventListener('scroll', onScroll, {passive:true}); onScroll();
requestAnimationFrame(() => setTimeout(() => document.body.classList.add('loaded'), 60));

const burger = document.getElementById('burger'), menu = document.getElementById('menu');
burger.addEventListener('click', () => { const o = menu.classList.toggle('open'); document.body.classList.toggle('menu-open', o); burger.setAttribute('aria-expanded', o); });
menu.addEventListener('click', () => { menu.classList.remove('open'); document.body.classList.remove('menu-open'); burger.setAttribute('aria-expanded', false); });

/* ---------- product card ---------- */
LH.card = (p, i, k, quick) => `<article class="card" data-r style="--i:${i}">
  ${quick
    ? `<button class="well" data-k="${k}" data-i="${i}" aria-label="Quick view: ${p[1]}"><img loading="lazy" decoding="async" alt="${p[1]}" src="${img(p[0],480,480)}" srcset="${img(p[0],300,300)} 300w, ${img(p[0],480,480)} 480w, ${img(p[0],640,640)} 640w" sizes="(max-width:880px) 40vw, 250px"><span class="qv">Quick view</span></button>`
    : `<a class="well" href="product.html?id=${p[3]}"><img loading="lazy" decoding="async" alt="${p[1]}" src="${img(p[0],480,480)}" srcset="${img(p[0],300,300)} 300w, ${img(p[0],480,480)} 480w, ${img(p[0],640,640)} 640w" sizes="(max-width:880px) 40vw, 250px"></a>`}
  <div class="body"><h3><a href="product.html?id=${p[3]}">${p[1]}</a></h3><div class="pr">£${p[2].toFixed(2)}</div>
  <button class="add"><span class="t">Add to bag</span><svg class="ok" viewBox="0 0 14 14"><path d="M2 7.5l3.2 3L12 3.5"/></svg></button></div></article>`;
document.addEventListener('click', e => { const a = e.target.closest('.card .add'); if(!a) return; const id = new URL(a.closest('.card').querySelector('h3 a').href).searchParams.get('id'); const f = findProduct(id); LH.addToCart(a, f && LH.item(f.p)); });

/* ---------- newsletter (footer) ---------- */
const form = document.getElementById('news'), em = document.getElementById('em'), msg = document.getElementById('msg');
form.addEventListener('submit', e => {
  e.preventDefault();
  const v = em.value.trim();
  let err = '';
  if(!v) err = 'The email field is empty — type your address to join.';
  else if(!v.includes('@')) err = `"${v}" is missing an @ — check the address and try again.`;
  else if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) err = 'That address needs a domain ending, like .com or .co.uk.';
  msg.classList.remove('on','err','good');
  if(err){
    form.classList.remove('shake'); void form.offsetWidth; form.classList.add('shake');
    requestAnimationFrame(() => { msg.textContent = err; msg.classList.add('err','on'); });
    em.setAttribute('aria-invalid','true'); em.focus();
    return;
  }
  em.removeAttribute('aria-invalid');
  const btn = form.querySelector('.send'); btn.classList.add('done'); btn.setAttribute('aria-label','Joined');
  requestAnimationFrame(() => { msg.innerHTML = '<svg viewBox="0 0 20 20"><circle cx="10" cy="10" r="9"/><path d="M6 10.5l2.6 2.5L14 7.5"/></svg><span>You\'re on the list.</span>'; msg.classList.add('good','on'); });
  em.value = '';
});
})();
