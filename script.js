const P=[["Black Satin Sheet Set, Queen", "Soft, cooling satin with a 15″ deep pocket.", "10 sets, 4 pieces each", "199.90", "", 1, 2], ["Pink Satin Sheet Set, Queen", "Silky fitted sheet, flat sheet and pillowcases. 15″ deep pocket.", "10 sets, 4 pieces each", "169.90", "199.90", 3, 3], ["Navy Satin Sheet Set, Queen", "Smooth satin with a 15″ deep pocket.", "10 sets, 4 pieces each", "309.90", "", 5, 6], ["Navy Linen Grommet Curtains, 84″", "Semi-sheer, light filtering privacy drapes.", "10 sets, 2 panels each", "320.00", "", 8, 7], ["Charcoal Grey Sheer Curtains, 84″", "Airy voile, dual rod pocket, each panel 40″ wide.", "10 sets, 2 panels each", "70.60", "78.90", 9, 10], ["Navy Plaid Blackout Curtains", "Double-layer linen blend, thermal insulated.", "10 sets, 2 panels each", "417.90", "549.90", 12, 11]];
const Q=[["Gusseted Hotel Pillows, Queen", "Down alternative fill with a cotton blend cover.", "10 sets, 2 pillows each", "299.90", "358.90", 13, 14], ["Cooling Memory Foam Pillows, Queen", "Shredded foam you can add or remove to adjust height. 20″ × 30″.", "10 sets, 2 pillows each", "379.90", "459.90", 15, 16], ["Black Satin Pillowcases, Queen", "Smooth envelope closure cases, 20″ × 30″.", "10 sets, 2 pillowcases each", "99.90", "", 17, 18], ["Red Mulberry Silk Pillowcases, Standard", "23 momme silk on both sides, hidden zipper. 20″ × 26″.", "10 sets, 2 pillowcases each", "249.90", "", 19, 20]];
const $=s=>document.querySelector(s), U='https://fullkit.moxcreative.com/renova/wp-content/uploads/sites/27/2023/08/';
const url=v=>v.startsWith('img/')?v:U+v;
document.querySelectorAll('[data-src]').forEach(e=>e.src=url(e.dataset.src));
document.querySelectorAll('[data-bg]').forEach(e=>e.style.backgroundImage=`url(${url(e.dataset.bg)})`);
const fill=(id,a,f)=>{const e=$(id);if(e)e.innerHTML=a.map(f).join('')};
const box=([i,t,d='Fabrics chosen for comfort, colour and everyday use.'])=>`<div class="ib"><i>${i}</i><div><b>${t}</b><p>${d}</p></div></div>`;
fill('#cats',['Bed Sheets','Cushions','Curtains','Pillows','Covers'],c=>`<li><a href="${/Pillows|Covers/.test(c)?'#pillows':'#shop'}">${c}</a></li>`);
fill('#perks',[['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12l4 6-10 11L2 10zM2 10h20"/></svg>','Original Product','100% Original product that covered warranty by the vendor.'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3l8 3v6c0 5-4 8-8 9-4-1-8-4-8-9V6z"/></svg>','30 Days Warranty','You have the right to return your orders within 30 days.'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M2 6h12v11H2zM14 10h4l4 4v3h-8"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="18" r="2"/></svg>','Global Shipping','Your orders are shipped seamlessly between countries'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 11h14v10H5zM8 11V7a4 4 0 0 1 8 0v4"/></svg>','100% Secure','Your payments are secure with our private security network.']],box);
fill('#why',[['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 4h12l4 6-10 11L2 10zM2 10h20"/></svg>','Top-Notch Quality'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 3h8l10 10-8 8L3 11zM7.5 7.5h.1"/></svg>','Competitive Pricing & Exclusive Discounts'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v12H9l-5 4z"/></svg>','Expert Assistance & Support']],box);
fill('#stores',[['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M18 21V3c-3 2-4 6-4 10h4"/></svg>','Bed Linen'],['<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 12h18v3a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5zM6 12V6a2 2 0 0 1 4 0"/></svg>','Curtains and Cushions']],box);
const ALL=[...P,...Q];
const SLUG=['black-satin-sheet-set', 'pink-satin-sheet-set', 'navy-satin-sheet-set', 'navy-grommet-curtains', 'charcoal-sheer-curtains', 'plaid-blackout-curtains', 'gusseted-hotel-pillows', 'memory-foam-pillows', 'black-satin-pillowcases', 'red-silk-pillowcases'];
const card=p=>{const [n,d,c,price,,a,b]=p,u=SLUG[ALL.indexOf(p)]+'.html';return `<article class="p"><a class="ph" href="${u}"><img src="img/prod${a}.jpg" alt="${n}"><img src="img/prod${b}.jpg" alt=""></a><h3><a href="${u}">${n}</a></h3><p>${d}</p><span class="pack">Pack of 10: ${c}</span><div><b>$${price}</b></div><button type="button" class="btn atc" data-id="${ALL.indexOf(p)}">Add to cart</button></article>`};
fill('#flash',[P[1],P[4],P[5]],card);fill('#new',[P[0],P[2],P[3]],card);fill('#bedding',Q,card);const find=(new URLSearchParams(location.search).get('q')||'').toLowerCase();fill('#all',ALL.filter(p=>p[0].toLowerCase().includes(find)),card);if($('#all')&&!$('#all').innerHTML)$('#all').innerHTML='<p>No products match your search. Try sheet, curtain or pillow.</p>';
let cart=[];try{cart=JSON.parse(localStorage.getItem('items'))||[]}catch{}
cart=cart.filter(x=>ALL[x.id]&&x.qty>0);
const badge=()=>{$('#cart b').textContent=cart.reduce((n,x)=>n+x.qty,0)};
const save=()=>{try{localStorage.setItem('items',JSON.stringify(cart))}catch{}badge()};
const baseSize=id=>id<3?'Queen':id<6?'84″ length':id===9?'Standard':'Queen';
const add=(id,qty=1,size=baseSize(id))=>{const x=cart.find(x=>x.id===id&&x.size===size);if(x)x.qty=Math.min(99,x.qty+qty);else cart.push({id,size,qty});save()};
badge();$('#cart').href='cart.html';
document.addEventListener('click',e=>{const t=e.target.closest('.atc');if(!t)return;add(+t.dataset.id);t.textContent='Added to cart';setTimeout(()=>t.textContent='Add to cart',1500)});
$('#burger').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
const form=$('#news');if(form)form.onsubmit=e=>{e.preventDefault();$('#msg').textContent='Sign-up is not connected yet.'};
const cf=$('#cf');if(cf)cf.onsubmit=e=>{e.preventDefault();const f=new FormData(cf);location.href=`mailto:support@yourdomain.tld?subject=${encodeURIComponent('Enquiry from '+f.get('name'))}&body=${encodeURIComponent(f.get('message')+'\n\nReply to: '+f.get('email'))}`};
// Hero banners
const slides=document.querySelectorAll('.slide'),msgs=document.querySelectorAll('.msg'),dots=document.querySelectorAll('.dots button');
const calm=matchMedia('(prefers-reduced-motion: reduce)').matches;let cur=0,timer;
function show(n){cur=n;[slides,msgs,dots].forEach(g=>g.forEach((e,i)=>e.classList.toggle('on',i===n)));msgs.forEach((m,i)=>m.inert=i!==n)}
function play(){clearInterval(timer);if(!calm)timer=setInterval(()=>show((cur+1)%slides.length),6000)}
if(slides.length)dots.forEach((d,i)=>d.onclick=()=>{show(i);play()});if(slides.length)play();
// Scroll reveal and number count-up
const io=new IntersectionObserver(es=>es.forEach(({isIntersecting,target})=>{if(!isIntersecting)return;io.unobserve(target);target.classList.add('in');
const b=target.closest('#stats')&&target.querySelector('b');if(b&&!calm){const [,n,s]=b.textContent.match(/([\d.]+)(.*)/),dec=n.includes('.')?1:0,t0=performance.now();
const step=t=>{const k=Math.max(0,Math.min(1,(t-t0)/1400));b.textContent=(n*k).toFixed(dec)+s;if(k<1)requestAnimationFrame(step)};requestAnimationFrame(step)}}),{threshold:.15});
document.querySelectorAll('main h2,.perks .ib,.card.main,.tile,.p,.panel,.rv,#stats>div,.two>div,#brands img').forEach((e,i)=>{e.classList.add('fx');e.style.transitionDelay=`${i%4*.08}s,${i%4*.08}s,0s,0s,0s`;io.observe(e)});
const about=[
['This black satin sheet set gives a bed a deep, hotel-style finish. The smooth surface feels cool to the touch, and the dark colour suits white, grey and wood bedrooms.',['Smooth satin finish','15″ deep pocket','4 pieces in each set','Dark shade that helps hide small marks']],
['This pink satin sheet set adds a soft, warm colour to the bedroom. Each set includes the fitted sheet, flat sheet and pillowcases, so a bed can be dressed in one go.',['Silky satin surface','15″ deep pocket','Fitted sheet, flat sheet and pillowcases','Soft pink for guest rooms and bedrooms']],
['This navy satin sheet set is a rich, classic choice. It pairs well with white duvets and light walls and keeps a room looking neat.',['Smooth satin finish','15″ deep pocket','4 pieces in each set','Deep navy colour']],
['These navy linen-look grommet curtains soften daylight while keeping some privacy. The grommet top slides easily along a rod.',['Semi-sheer, light filtering','Grommet top','84″ length','2 panels in each set']],
['These charcoal grey sheer curtains are light and airy. They suit living rooms where you want daylight with a gentle screen.',['Sheer voile','Dual rod pocket','Each panel 40″ wide, 84″ long','Can be layered under heavier drapes']],
['These plaid blackout curtains are made for rooms where light needs to be kept out, such as bedrooms. The double layer also adds thermal insulation.',['Double-layer linen blend','Blackout design','Thermal insulated','2 panels in each set']],
['These gusseted pillows have a side panel that helps them hold a fuller, squared shape. The down alternative fill gives a plush feel without using down.',['Gusseted edge with piping','Down alternative fill','Cotton blend cover','Suits back, side and stomach sleepers']],
['These pillows are filled with shredded memory foam. Open the cover to take out or add foam until the height feels right.',['Adjustable height','Shredded memory foam','Textured cover','20″ × 30″']],
['These black satin pillowcases have a smooth surface that creates less friction on hair and skin than rougher weaves. The envelope closure keeps the pillow tucked in.',['Envelope closure','20″ × 30″','2 cases in each set','Satin, not silk']],
['These red pillowcases are made of 23 momme mulberry silk on both sides. A hidden zipper keeps the pillow in place.',['23 momme mulberry silk','Both sides silk','Hidden zipper','20″ × 26″']]];
const faq=[['What do I receive in one pack?','One pack holds 10 sets. The contents of each set are listed above.'],['Can I order more than one pack?','Yes. Enter the number of packs, and the total updates for the listed size.'],['Can I get another size?','Other sizes are quoted on request and depend on stock.'],['Will colours match the photo?','Screens differ, so the shade you receive may look slightly different.'],['How do I confirm delivery time?','Contact us with your location and quantity before ordering.']];

// per product: page tint, layout, headline, three highlights
const LOOK=[
['#EEEAE7','split','Midnight finish, hotel feel',['Deep black satin','15″ deep pocket','4 pieces per set']],
['#FAE9EC','mirror','A soft blush for calm rooms',['Warm pink tone','Fitted and flat sheet','Pillowcases included']],
['#E7ECF5','center','Deep navy, quietly smart',['Rich navy colour','Smooth satin surface','15″ deep pocket']],
['#E8EBF1','wide','Daylight, softened',['Semi-sheer weave','Grommet top','84″ drop']],
['#ECECEC','mirror','Light and air in every window',['Sheer voile','Dual rod pocket','40″ wide panels']],
['#EFE6DF','split','Close the curtains on early mornings',['Blackout design','Thermal insulated','Double layer']],
['#F1F1EE','center','Plump pillows with a hotel edge',['Gusseted sides','Down alternative','Cotton blend cover']],
['#E3F2F8','wide','Set the height your way',['Adjustable fill','Shredded memory foam','20″ × 30″']],
['#EDE9E6','mirror','Smooth nights for hair and skin',['Satin surface','Envelope closure','2 cases per set']],
['#F8E5E7','split','Real mulberry silk in deep red',['23 momme','Silk on both sides','Hidden zipper']]];
const pd=$('#pd');if(pd){const id=+pd.dataset.id,p=ALL[id],[n,d,c,price,,a,b]=p,[tint,layout,line,hi]=LOOK[id],[text,feat]=about[id];
const sizes=id<3?['Queen','King','Full','Twin']:id<6?['84″ length','63″ length','96″ length']:id===9?['Standard','Queen','King']:['Queen','Standard','King'];
const material=['Satin','Satin','Satin','Linen look, semi-sheer','Sheer voile','Linen blend, double layer','Down alternative, cotton blend cover','Shredded memory foam','Satin (not silk)','23 momme mulberry silk'][id];
const care=id<3||id===8?'Gentle cold wash, low heat dry.':id===9?'Gentle wash or dry clean, neutral detergent.':'Follow the care label.';
pd.className='l-'+layout;pd.style.setProperty('--tint',tint);
pd.innerHTML=`<div class="w crumb"><a href="index.html">Home</a> / <a href="shop.html">Shop</a> / ${n}</div>
<section class="buy"><div class="w"><div class="gal"><img id="big" src="img/prod${a}.jpg" alt="${n}"><div class="thumbs">${[a,b].map(i=>`<button><img src="img/prod${i}.jpg" alt="View photo"></button>`).join('')}</div></div>
<div class="info"><h1>${n}</h1><p>${d}</p><p class="price" id="price"></p><h3>Size</h3><div class="opts" id="sizes">${sizes.map((s,i)=>`<button class="${i?'':'on'}">${s}</button>`).join('')}</div><h3>Packs of 10</h3><input id="qty" type="number" min="1" max="99" value="1"><p id="total"></p><button class="btn" id="add">Add to cart</button> <a href="contact.html">Ask about this product</a></div></div></section>
<section class="story"><div class="w"><h2>${line}</h2><p>${text}</p><div class="g3">${hi.map(x=>`<div class="rv"><h3>${x}</h3></div>`).join('')}</div></div></section>
<section><div class="w two"><img class="round" src="img/prod${b}.jpg" alt="${n} detail"><div><h2>Specifications</h2><table>${[['Material',material],['One pack',c],['Care',care],...feat.map(x=>['Feature',x])].map(([k,v])=>`<tr><th>${k}</th><td>${v}</td></tr>`).join('')}</table></div></div></section>
<section><div class="w"><h2>Common questions</h2>${faq.map(([q,a])=>`<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></section>
<section class="soft"><div class="w"><h2 class="c">You may also like</h2><div class="g3">${ALL.filter((x,i)=>i!==id&&(i/3|0)===(id/3|0)||(id===9&&i===8)).slice(0,3).map(card).join('')}</div></div></section>`;
let base=true;const q=()=>Math.min(99,Math.max(1,$('#qty').value|0));
const upd=()=>{$('#price').textContent=base?'$'+price+' per pack':'Price on request';$('#total').textContent=base?'Total: $'+(price*q()).toFixed(2):'Contact us for a quote in this size.';$('#add').hidden=!base};
$('#qty').oninput=upd;$('#add').onclick=()=>{add(id,q(),$('#sizes .on').textContent);$('#add').textContent='Added'};
$('#sizes').onclick=e=>{if(e.target.tagName!=='BUTTON')return;[...e.currentTarget.children].forEach((x,i)=>{x.classList.toggle('on',x===e.target);if(x===e.target)base=!i});upd()};
pd.querySelectorAll('.thumbs img').forEach(t=>t.parentNode.onclick=()=>$('#big').src=t.src);upd()}

// Cart and checkout
const money=n=>'$'+n.toFixed(2),subtotal=()=>cart.reduce((n,x)=>n+x.qty*ALL[x.id][3],0);
const row=(x,i,edit)=>{const p=ALL[x.id];return `<div class="line"><img src="img/prod${p[5]}.jpg" alt=""><div><b>${p[0]}</b><p>${x.size}, pack of 10</p>${edit?`<input type="number" min="1" max="99" value="${x.qty}" data-i="${i}" aria-label="Packs"> <button type="button" data-del="${i}">Remove</button>`:`<p>Packs: ${x.qty}</p>`}</div><b>${money(x.qty*p[3])}</b></div>`};
const empty='<p>Your cart is empty. <a href="shop.html"><u>Browse products</u></a></p>';
function drawCart(){const e=$('#cartbox');if(!e)return;e.innerHTML=cart.length?`<div>${cart.map((x,i)=>row(x,i,1)).join('')}</div><div class="sum"><h3>Order summary</h3><p>Subtotal <b>${money(subtotal())}</b></p><p>Shipping and taxes are confirmed before payment.</p><a class="btn" href="checkout.html">Proceed to checkout</a></div>`:empty}
drawCart();
const cb=$('#cartbox');if(cb){cb.onchange=e=>{const i=e.target.dataset.i;if(i!==undefined){cart[i].qty=Math.min(99,Math.max(1,e.target.value|0));save();drawCart()}};cb.onclick=e=>{const i=e.target.dataset.del;if(i!==undefined){cart.splice(i,1);save();drawCart()}}}
const co=$('#checkout');if(co){if(!cart.length){co.hidden=true;$('#none').innerHTML=empty}else{$('#lines').innerHTML=cart.map((x,i)=>row(x,i)).join('');$('#subt').textContent=money(subtotal())}
// Merchant integration: replace this handler with the payment provider's hosted checkout or secure card fields.
co.onsubmit=e=>{e.preventDefault();$('#paymsg').textContent='Online payment is not connected yet. No order has been placed and you have not been charged.'}}
