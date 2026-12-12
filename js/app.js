/* BrásDireto — front-end demonstrativo (SPA sem build) */
import { CATEGORIES, STORES, PRODUCTS, DELIVERY, EXCURSIONS, SELLER_ORDERS, SELLER_TOP, SALES_30D, PAYOUTS, CHATS, img, PUBLICS, DEPTS, SIZE_SYS, COLOR_FAM, famOf, enrich } from './data.js';
import { I, sil } from './icons.js';

/* ============ Utils ============ */
const $ = (q, el = document) => el.querySelector(q);
const $$ = (q, el = document) => [...el.querySelectorAll(q)];
const brl = (n) => 'R$ ' + Number(n).toLocaleString('pt-BR', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const brl0 = (n) => 'R$ ' + Math.round(n).toLocaleString('pt-BR');
const esc = (s = '') => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = (s = '') => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? d; } catch { return d; } };
const store = (id) => STORES.find((s) => s.id === id);
const cat = (slug) => CATEGORIES.find((c) => c.slug === slug);
const plural = (n, a, b) => `${n} ${n === 1 ? a : b}`;
const uid = () => Math.random().toString(36).slice(2, 9);

/* ============ Estado ============ */
const SEED_CART = [
  { key: 'k1', pid: 'vestido-midi-alcinha', color: 'Verde sálvia', grade: { P: 2, M: 4, G: 3, GG: 1 } },
  { key: 'k2', pid: 'calca-wide-leg', color: 'Azul médio', grade: { 38: 2, 40: 2, 42: 2 } },
  { key: 'k3', pid: 'bermuda-jeans-masc', color: 'Azul escuro', grade: { 40: 2, 42: 2 } },
  { key: 'k4', pid: 'blusa-canelada', color: 'Off-white', grade: { P: 2, M: 2, G: 2, GG: 2 } },
];
const S = {
  cart: load('bd_cart', SEED_CART),
  buy: load('bd_buy', null),
  favs: load('bd_favs', []),
  orders: load('bd_orders', []),
  user: load('bd_user', null),
  delivery: load('bd_delivery', 'excursao'),
  ship: load('bd_ship', {}),
  custom: load('bd_custom', []).map(enrich),
  inactive: load('bd_inactive', []),
  sOrders: load('bd_sorders', SELLER_ORDERS),
  chats: load('bd_chats', CHATS),
  sconf: { name: 'Casa Lume Moda', segment: 'Feminino', insta: '@casalumemoda', about: 'Vestidos e peças em viscose e linho feitos na nossa confecção do Brás desde 2014.', legal: 'Casa Lume Confecções Ltda', cnpj: '23.456.789/0001-10', ie: '123.456.789.110', regime: 'Simples Nacional', owner: 'Luciana Melo', cpf: '123.456.789-09', phone: '(11) 9 4002-8922', email: 'contato@casalume.com.br', cep: '03012-000', street: 'Rua Oriente', number: '488', comp: 'Box 14', district: 'Brás', city: 'São Paulo', uf: 'SP', tel: '(11) 3322-4400', hours: 'Seg a sáb · 7h às 17h', min: 300, ship: 'Até 1 dia útil', pixType: 'E-mail', pix: 'financeiro@casalume.com.br', bank: 'Itaú', holder: 'Casa Lume Confecções Ltda', logo: '', ...load('bd_sconf', {}) },
  edits: load('bd_edits', {}),
  deleted: load('bd_deleted', []),
  ui: {},
};
const save = () => {
  const map = { buy: 'bd_buy', cart: 'bd_cart', favs: 'bd_favs', orders: 'bd_orders', user: 'bd_user', delivery: 'bd_delivery', ship: 'bd_ship', custom: 'bd_custom', inactive: 'bd_inactive', sOrders: 'bd_sorders', chats: 'bd_chats', sconf: 'bd_sconf', edits: 'bd_edits', deleted: 'bd_deleted' };
  for (const [k, v] of Object.entries(map)) { try { localStorage.setItem(v, JSON.stringify(S[k])); } catch { /* cheio */ } }
};

// Edições do lojista em produtos de exemplo ficam salvas no navegador
for (const [id, e] of Object.entries(S.edits)) { const p = PRODUCTS.find((x) => x.id === id); if (p) { Object.assign(p, Object.fromEntries(Object.entries(e).filter(([, v]) => v !== null))); if (!e.was) delete p.was; enrich(p); } }
const allProducts = () => [...PRODUCTS, ...S.custom];
const products = () => allProducts().filter((p) => !S.inactive.includes(p.id) && !S.deleted.includes(p.id));
const product = (id) => allProducts().find((p) => p.id === id);

/* ============ Preço ============ */
const minQty = (p) => p.tiers[0][0];
const unitPrice = (p, q) => { let pr = p.tiers[0][1]; for (const [m, v] of p.tiers) if (q >= m) pr = v; return pr; };
const tierIdx = (p, q) => { let i = 0; p.tiers.forEach(([m], j) => { if (q >= m) i = j; }); return i; };
const qtyOf = (grade) => Object.values(grade).reduce((a, b) => a + (+b || 0), 0);
const unitName = (p, n = 2) => (p.unit === 'kit' ? (n === 1 ? 'kit' : 'kits') : (n === 1 ? 'peça' : 'peças'));
const lineCalc = (l) => { const p = product(l.pid); const q = qtyOf(l.grade); const u = unitPrice(p, q); return { p, q, u, total: q * u }; };
const sizeRange = (p) => (p.sizes.length === 1 ? (p.sizes[0] === 'Único' ? 'Tam. único' : p.sizes[0]) : `${p.sizes[0]} ao ${p.sizes[p.sizes.length - 1]}`);
const cleanGrade = (g) => Object.fromEntries(Object.entries(g).filter(([, v]) => v > 0).map(([k, v]) => [k, +v]));
function spread(p, n) {
  const g = Object.fromEntries(p.sizes.map((s) => [s, 0])); let left = n; let guard = 0;
  const order = p.sizes.map((s, i) => i).sort((a, b) => Math.abs(a - (p.sizes.length - 1) / 2) - Math.abs(b - (p.sizes.length - 1) / 2));
  while (left > 0 && guard++ < 5000) for (const i of order) { if (!left) break; if (g[p.sizes[i]] < p.stock[i]) { g[p.sizes[i]]++; left--; } }
  return g;
}
const buyQty = (p) => { let q = minQty(p); const m = storeMin(store(p.store)); while (q * unitPrice(p, q) < m && q < 999) q++; return q; };
const gradeText = (g) => Object.entries(g).filter(([, v]) => v > 0).map(([k, v]) => `${k} ${v}`).join(' · ');

const storeMin = (st) => (st.id === 'casa-lume' ? S.sconf.min : st.min);
const coLines = () => (S.buy?.lines?.length ? S.buy.lines : S.cart);
function cartGroups(lines = S.cart) {
  const groups = {};
  for (const l of lines) {
    const p = product(l.pid); if (!p) continue;
    const g = (groups[p.store] ||= { store: store(p.store), lines: [], total: 0, pcs: 0 });
    const c = lineCalc(l);
    g.lines.push({ ...l, ...c }); g.total += c.total; g.pcs += c.q;
  }
  return Object.values(groups).map((g) => ({ ...g, min: storeMin(g.store), get short() { return Math.max(0, this.min - this.total); } }));
}
const cartTotals = (lines = S.cart) => { const gs = cartGroups(lines); const sub = gs.reduce((a, g) => a + g.total, 0); const pcs = gs.reduce((a, g) => a + g.pcs, 0); const d = DELIVERY.find((x) => x.id === S.delivery); return { gs, sub, pcs, ship: d.price, total: sub + d.price, short: gs.filter((g) => g.short > 0) }; };

/* ============ Imagens ============ */
function photo(p, i = 0, w = 640, extra = '') {
  const c = cat(p.cats[0]) || CATEGORIES[0];
  const col = p.colors?.[0]?.hex && !['#f5f5f4', '#efe7da'].includes(p.colors[0].hex) ? p.colors[0].hex : c.color;
  const src = p.photoData ? p.photoData : (p.photos?.length ? img(p.photos[i % p.photos.length], w) : '');
  return `<div class="ph ${extra}" style="background:${c.bg}">${src ? `<img src="${src}" alt="${esc(p.name)}" loading="lazy" decoding="async">` : ''}${sil(p.icon, col)}</div>`;
}
document.addEventListener('load', (e) => { if (e.target.tagName === 'IMG') { e.target.classList.add('loaded'); e.target.parentElement?.classList.add('ok'); e.target.closest('.promo')?.classList.add('ready'); } }, true);
document.addEventListener('error', (e) => { if (e.target.tagName === 'IMG') { e.target.parentElement?.classList.add('err'); e.target.remove(); } }, true);
function markCached() { $$('img').forEach((im) => { if (im.complete && im.naturalWidth) { im.classList.add('loaded'); im.parentElement?.classList.add('ok'); im.closest('.promo')?.classList.add('ready'); } }); }

/* ============ Toast / modal / drawer ============ */
function toast(msg, link) {
  const t = document.createElement('div');
  t.className = 'toast';
  t.innerHTML = `<span class="ok">${I.check(12)}</span><span>${msg}</span>${link ? `<a href="${link[1]}">${link[0]}</a>` : ''}`;
  $('#toasts').appendChild(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), 260); }, 3200);
}
const overlay = $('#overlay');
function openModal(html, wide) {
  const box = $('#modalbox'); box.innerHTML = html; box.style.maxWidth = wide ? wide + 'px' : '';
  $('#modal').classList.add('open'); overlay.classList.add('open'); markCached();
  setTimeout(() => box.querySelector('input:not([type=hidden]),select')?.focus(), 50);
}
function closeModal() { $('#modal').classList.remove('open'); if (!$('#drawer').classList.contains('open')) overlay.classList.remove('open'); clearTimers('modal'); }
function openDrawer() { renderDrawer(); $('#drawer').classList.add('open'); overlay.classList.add('open'); }
function closeDrawer() { $('#drawer').classList.remove('open'); if (!$('#modal').classList.contains('open')) overlay.classList.remove('open'); }
overlay.addEventListener('click', () => { closeModal(); closeDrawer(); });
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeModal(); closeDrawer(); closeSuggest(); $('#umenu')?.classList.remove('open'); } });

/* ============ Timers ============ */
const timers = { page: [], modal: [] };
const every = (fn, ms, scope = 'page') => { fn(); timers[scope].push(setInterval(fn, ms)); };
const later = (fn, ms, scope = 'page') => timers[scope].push(setTimeout(fn, ms));
function clearTimers(scope) { timers[scope].forEach((t) => { clearInterval(t); clearTimeout(t); }); timers[scope] = []; }

function untilMidnight() { const n = new Date(); const m = new Date(n); m.setHours(24, 0, 0, 0); const s = Math.floor((m - n) / 1000); return [Math.floor(s / 3600), Math.floor((s % 3600) / 60), s % 60].map((x) => String(x).padStart(2, '0')); }

/* ============ Layout ============ */
const cartCount = () => S.cart.length ? new Set(S.cart.map((l) => product(l.pid)?.store)).size : 0;
const cartPcs = () => S.cart.reduce((a, l) => a + qtyOf(l.grade), 0);

function header(route) {
  const cur = route.name === 'cat' ? route.params[0] : route.name;
  return `
  <div class="topbar"><div class="wrap"><span>Compre direto das lojas do Brás para revender na sua loja</span><span class="right"><span>Entrega em excursão, transportadora ou retirada</span><span>Pagamento via Pix</span></span></div></div>
  <header class="header">
    <div class="wrap">
      <div class="row">
        <a class="logo" href="#/" aria-label="BrásDireto, início"><span class="logo-mark">${I.logoB()}</span><span>Brás<b>Direto</b></span></a>
        <div class="search-wrap">
          <form class="search" data-form="search" role="search">
            <input id="q" name="q" autocomplete="off" placeholder="Busque por produto, loja ou rua do Brás" value="${esc(route.name === 'busca' ? route.query.q || '' : '')}" aria-label="Buscar">
            <button type="submit">${I.search(16)}<span>Buscar</span></button>
          </form>
          <div class="suggest" id="suggest"></div>
        </div>
        <nav class="hactions">
          ${S.user ? userMenu() : `<a href="#/entrar">${I.user(18)}<span class="hide-sm">Entrar</span></a>`}
          <button class="cart-btn" data-a="drawer" aria-label="Abrir meu pedido">${I.bag(19)}<span class="count" id="ccount" ${cartCount() ? '' : 'hidden'}>${cartCount()}</span></button>
        </nav>
      </div>
      <nav class="nav" aria-label="Categorias">
        <a class="all ${['busca', 'cat'].includes(route.name) ? 'active' : ''}" href="#/busca">${I.grid(15)} Todos os produtos</a>
        <a class="deal ${cur === 'ofertas' ? 'active' : ''}" href="#/ofertas">Ofertas do dia</a>
        <a href="#/mais-vendidos" class="${cur === 'mais' ? 'active' : ''}">Mais vendidos</a>
        <a href="#/descontos" class="${cur === 'descontos' ? 'active' : ''}">Descontos</a>
        <a href="#/lojas" class="${cur === 'lojas' ? 'active' : ''}">Lojas</a>
      </nav>
    </div>
  </header>`;
}

function userMenu() {
  const u = S.user; const first = esc(u.name.split(' ')[0]);
  const ini = u.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const n = S.orders.length;
  return `<div class="umenu" id="umenu">
    <button class="ubtn" data-a="umenu" aria-haspopup="menu" aria-expanded="false">${I.user(18)}<span class="hide-sm">${first}</span>${I.chev(14)}</button>
    <div class="udrop" role="menu">
      <div class="uhead"><span class="avatar">${esc(ini)}</span><div><b>${esc(u.name)}</b><small>${esc(u.store || 'Lojista')} · ${I.verified(11)} verificado</small></div></div>
      <a href="#/conta" role="menuitem">${I.user(16)} Meu perfil</a>
      <a href="#/pedidos" role="menuitem">${I.box(16)} Últimas compras${n ? `<span class="n">${n}</span>` : ''}</a>
      <div class="usep"></div>
      <button data-a="logout" role="menuitem">${I.logout(16)} Sair</button>
    </div>
  </div>`;
}

const footer = () => `
  <footer class="footer"><div class="wrap">
    <div class="cols">
      <div><div class="brand">Brás<b>Direto</b></div><p style="margin-top:10px;max-width:260px">O marketplace das lojas do Brás para quem compra para revender.</p></div>
      <div><h4>Para quem compra</h4><a href="#/como-funciona">Como comprar</a><a href="#/como-funciona">Formas de entrega</a><a href="#/como-funciona">Excursões parceiras</a><a href="#/pedidos">Últimas compras</a></div>
      <div><h4>Para quem vende</h4><a href="#/vender">Cadastrar loja</a><a href="#/vender">Taxas e repasse</a><a href="#/painel">Central do lojista</a></div>
      <div><h4>Atendimento</h4><a href="#/">(11) 9 4002-8922</a><a href="#/">atendimento@brasdireto.com.br</a><a href="#/">Seg a sáb · 6h às 18h</a></div>
    </div>
    <div class="copy"><span>© 2026 BrásDireto · CNPJ 00.000.000/0001-00 · Demonstração</span><span>Fotos: Unsplash · Lojas e produtos fictícios</span></div>
  </div></footer>`;

const checkoutHeader = (step) => {
  const st = [S.buy && step > 1 && step < 4 ? 'Produto' : 'Pedido', 'Entrega', 'Pagamento'];
  return `<header class="checkout-header"><div class="wrap row">
    <a class="logo" href="#/"><span class="logo-mark">${I.logoB()}</span><span>Brás<b>Direto</b></span></a>
    <div class="stepsbar">${st.map((n, i) => `${i ? '<span class="bar"></span>' : ''}<a class="s ${i + 1 === step ? 'on' : ''} ${i + 1 < step ? 'done' : ''}" ${i + 1 < step ? `href="${i === 0 && S.buy ? `#/p/${S.buy.lines[0].pid}` : `#/${['carrinho', 'entrega'][i]}`}"` : ''}><i>${i + 1 < step ? I.check(11) : i + 1}</i><span>${n}</span></a>`).join('')}</div>
  </div></header>`;
};

/* ============ Componentes ============ */
const offPct = (p) => (p.was ? Math.round((1 - p.tiers[0][1] / p.was) * 100) : 0);
function pcard(p, rank) {
  const st = store(p.store); const fav = S.favs.includes(p.id); const off = offPct(p);
  const badges = [rank ? `<span class="badge rank">${rank}º mais vendido</span>` : '', p.badge && !rank ? `<span class="badge ${p.badge === 'Oferta do dia' ? 'offer' : p.badge === 'Novidade' ? 'new' : ''}">${p.badge}</span>` : '', off ? `<span class="badge off">-${off}%</span>` : ''].join('');
  return `<article class="pcard">
    <a class="media" href="#/p/${p.id}"><span class="badges">${badges}</span>${photo(p)}</a>
    <button class="fav ${fav ? 'on' : ''}" data-a="fav" data-id="${p.id}" aria-label="Favoritar">${I.heart(15)}</button>
    <div class="body">
      <a class="seller" href="#/loja/${st.id}">${I.verified()} ${st.name}</a>
      <a href="#/p/${p.id}"><h3>${p.name}</h3></a>
      <div class="price">${brl(p.tiers[0][1])} <small>/${unitName(p, 1)}</small>${p.was ? ` <s>${brl(p.was)}</s>` : ''}</div>
      <div class="tier">${brl(p.tiers[1][1])} acima de ${p.tiers[1][0]} ${unitName(p)}</div>
      <div class="tags"><span class="tag">Mín. ${minQty(p)} ${unitName(p)}</span><span class="tag">${sizeRange(p)}</span></div>
      <div class="pact"><button class="btn btn-primary" data-a="buy" data-id="${p.id}">Comprar</button><button class="icon-btn" data-a="cartadd" data-id="${p.id}" aria-label="Adicionar ${esc(p.name)} ao carrinho" title="Adicionar ao carrinho">${I.cartPlus(19)}</button></div>
    </div>
  </article>`;
}

function scard(s, featured) {
  const ps = products().filter((p) => p.store === s.id).slice(0, 3);
  return `<a class="scard" href="#/loja/${s.id}">
    <div class="shead"><span class="avatar">${s.initials}</span><div><b>${s.name}</b><small>${s.street} · Brás</small></div>${featured ? `<span class="feat-tag">${I.star(11)} Destaque</span>` : ''}</div>
    <div class="sthumbs">${[0, 1, 2].map((i) => `<div style="background:${s.palette[i]}">${ps[i] ? photo(ps[i], 0, 240) : ''}</div>`).join('')}</div>
    <div class="sfoot"><span>${s.segment}</span><b>Pedido mín. ${brl0(s.min)}</b></div>
  </a>`;
}

/* Grade (usada na página do produto e no modal rápido) */
function gradeState(ctx, p, preset) {
  const st = S.ui[ctx];
  if (!st || st.pid !== p.id) {
    S.ui[ctx] = preset || { pid: p.id, color: p.colors[0].name, grade: Object.fromEntries(p.sizes.map((s) => [s, 0])), img: 0, editKey: null };
    if (!preset && ctx === 'pdp') S.ui[ctx].grade = p.id === 'vestido-midi-alcinha' ? { P: 2, M: 4, G: 3, GG: 1 } : spread(p, buyQty(p));
    if (!preset && ctx !== 'pdp') { const per = Math.ceil(minQty(p) / p.sizes.length); p.sizes.forEach((s) => (S.ui[ctx].grade[s] = per)); }
  }
  return S.ui[ctx];
}

function tiersHTML(p, q) {
  const ti = tierIdx(p, q);
  return p.tiers.map(([m, v], i) => { const nx = p.tiers[i + 1]; return `<div class="${i === ti ? 'on' : ''}">${nx ? `${m} a ${nx[0] - 1}` : `${m}+`} ${unitName(p)}<b>${brl(v)}</b></div>`; }).join('');
}
function sumHTML(p, g, withStore) {
  const q = qtyOf(g.grade); const u = unitPrice(p, q); const ti = tierIdx(p, q); const nx = p.tiers[ti + 1]; const mn = minQty(p);
  let hint;
  if (q < mn) hint = `<div class="hint warn">Faltam ${mn - q} ${unitName(p)} para o mínimo de ${mn}</div>`;
  else if (nx) hint = `<div class="hint">Adicione ${nx[0] - q} ${unitName(p)} e pague ${brl(nx[1])} cada</div>`;
  else hint = `<div class="hint">Você está no melhor preço da tabela 🎉</div>`;
  return `<div class="r"><span>${plural(q, unitName(p, 1), unitName(p))}</span><span>${brl(u)} cada</span></div>
    <div class="r big"><span>Subtotal</span><b>${brl(q * u)}</b></div>${hint}${withStore ? (() => { const st = store(p.store); const sh = Math.max(0, storeMin(st) - q * u); return `<div class="r" style="margin-top:8px;padding-top:8px;border-top:1px dashed var(--line)"><span>Pedido mínimo da ${st.name}</span><span class="${sh ? 'red' : 'green'}" style="font-weight:700">${sh ? `faltam ${brl(sh)}` : `${brl0(storeMin(st))} ✓`}</span></div>`; })() : ''}`;
}
function gradeHTML(ctx, p) {
  const g = gradeState(ctx, p);
  return `<div class="gradebox">${p.sizes.map((s, i) => `<div class="grow"><span class="sz">${s}</span><span class="stk ${p.stock[i] < 20 ? 'low' : ''}">${p.stock[i]} em estoque${p.stock[i] < 20 ? ' · últimas' : ''}</span>
      <div class="stepper"><button data-a="step" data-ctx="${ctx}" data-s="${s}" data-d="-1" aria-label="Menos ${s}">${I.minus(14)}</button><input inputmode="numeric" data-in="grade" data-ctx="${ctx}" data-s="${s}" value="${g.grade[s] || 0}" aria-label="Quantidade ${s}"><button data-a="step" data-ctx="${ctx}" data-s="${s}" data-d="1" aria-label="Mais ${s}">${I.plus(14)}</button></div></div>`).join('')}</div>
    ${p.sizes.length === 1 ? '<div style="height:14px"></div>' : `<div class="gradeactions"><button class="chip" data-a="closed" data-ctx="${ctx}">Grade fechada (1 de cada)</button><button class="chip" data-a="double" data-ctx="${ctx}">+1 de cada</button><button class="chip" data-a="clear" data-ctx="${ctx}">Limpar</button></div>`}`;
}
function swatchesHTML(ctx, p) {
  const g = gradeState(ctx, p);
  return `<div class="colorname">Cor: <span>${g.color}</span></div><div class="swatches">${p.colors.map((c) => `<button class="swatch ${c.name === g.color ? 'on' : ''}" style="background:${c.hex}" title="${c.name}" data-a="color" data-ctx="${ctx}" data-c="${esc(c.name)}" aria-label="${c.name}"></button>`).join('')}</div>`;
}
function refreshGrade(ctx) {
  const g = S.ui[ctx]; const p = product(g.pid); const q = qtyOf(g.grade);
  $$(`[data-in=grade][data-ctx=${ctx}]`).forEach((el) => { if (document.activeElement !== el) el.value = g.grade[el.dataset.s] || 0; });
  const t = $(`#${ctx}-tiers`); if (t) t.innerHTML = tiersHTML(p, q);
  const sm = $(`#${ctx}-sum`); if (sm) sm.innerHTML = sumHTML(p, g, ctx === 'pdp' || g.mode === 'buy');
  const bp = $(`#${ctx}-price`); if (bp) bp.innerHTML = `${brl(unitPrice(p, q))} <small>por ${unitName(p, 1)}</small>${p.was && ctx === 'pdp' ? ` <s class="was">${brl(p.was)}</s> <span class="offpill">-${offPct(p)}%</span>` : ''}`;
  const b = $(`#${ctx}-add`); if (b) { b.disabled = q < minQty(p); b.textContent = q < minQty(p) ? `Mínimo de ${minQty(p)} ${unitName(p)}` : (g.editKey ? 'Salvar alterações' : g.mode === 'buy' || ctx === 'pdp' ? 'Adicionar ao carrinho' : `Adicionar ao carrinho · ${brl(q * unitPrice(p, q))}`); if (g.mode === 'buy' || ctx === 'pdp') b.innerHTML = I.cartPlus(17) + ' ' + b.textContent; }
  const bb = $(`#${ctx}-buy`); if (bb) { const tot = q * unitPrice(p, q); const sh = Math.max(0, storeMin(store(p.store)) - tot); bb.disabled = q < minQty(p) || sh > 0; bb.textContent = q < minQty(p) ? `Mínimo de ${minQty(p)} ${unitName(p)}` : sh > 0 ? `Faltam ${brl(sh)} para o mínimo da loja` : `Comprar agora · ${brl(tot)}`; }
}

function addToCart(ctx) {
  const g = S.ui[ctx]; const p = product(g.pid); const q = qtyOf(g.grade);
  if (q < minQty(p)) return;
  const grade = cleanGrade(g.grade);
  if (g.editKey) {
    const l = S.cart.find((x) => x.key === g.editKey); if (l) { l.grade = grade; l.color = g.color; }
    save(); closeModal(); toast('Grade atualizada'); S.ui[ctx] = null; return render();
  }
  const ex = S.cart.find((l) => l.pid === p.id && l.color === g.color);
  if (ex) for (const [k, v] of Object.entries(grade)) ex.grade[k] = (ex.grade[k] || 0) + v;
  else S.cart.push({ key: uid(), pid: p.id, color: g.color, grade });
  save(); updateBadge();
  if (ctx === 'qa') closeModal();
  toast(`${plural(q, unitName(p, 1), unitName(p))} de ${p.name} no carrinho`, ['Ver carrinho', '#/carrinho']);
  if (ctx !== 'pdp') S.ui[ctx] = null;
}
function updateBadge() { const c = $('#ccount'); if (!c) return; const n = cartCount(); c.hidden = !n; c.textContent = n; c.classList.remove('bump'); void c.offsetWidth; c.classList.add('bump'); }

function quickModal(p, editLine, mode) {
  S.ui.qa = null;
  if (mode === 'buy') gradeState('qa', p, { pid: p.id, color: p.colors[0].name, grade: spread(p, buyQty(p)), img: 0, editKey: null, mode: 'buy' });
  else if (editLine) gradeState('qa', p, { pid: p.id, color: editLine.color, grade: { ...Object.fromEntries(p.sizes.map((s) => [s, 0])), ...editLine.grade }, img: 0, editKey: editLine.key });
  else gradeState('qa', p);
  const st = store(p.store);
  openModal(`<div class="mh"><h3>${editLine ? 'Editar grade' : mode === 'buy' ? 'Comprar agora' : 'Monte sua grade'}</h3><button class="x" data-a="close">${I.x()}</button></div>
    <div class="mb">
      <div style="display:grid;grid-template-columns:84px 1fr;gap:14px;margin-bottom:16px;align-items:center">
        <div style="aspect-ratio:4/5;border-radius:10px;overflow:hidden;position:relative">${photo(p, 0, 240)}</div>
        <div><div class="seller">${I.verified()} ${st.name}</div><b style="font-size:16px;display:block;margin:4px 0">${p.name}</b><div class="price" id="qa-price"></div></div>
      </div>
      <div class="tiers" id="qa-tiers" style="margin-top:0"></div>
      ${swatchesHTML('qa', p)}
      <div class="lbl">Grade <span>Mínimo de ${minQty(p)} ${unitName(p)}</span></div>
      ${gradeHTML('qa', p)}
      <div class="sumbox" id="qa-sum"></div>
      ${mode === 'buy' ? `<button class="btn btn-primary btn-block" id="qa-buy" data-a="buynow" data-ctx="qa" style="height:48px"></button><button class="btn btn-ghost btn-block" id="qa-add" data-a="add" data-ctx="qa" style="margin-top:8px"></button><p class="muted" style="font-size:12px;text-align:center;margin-top:10px">Já sugerimos uma grade que fecha o pedido mínimo da loja. Ajuste como quiser.</p>` : `<button class="btn btn-primary btn-block" id="qa-add" data-a="add" data-ctx="qa"></button>`}
      <a class="link" href="#/p/${p.id}" style="display:block;text-align:center;margin-top:12px;font-size:13px">Ver detalhes do produto</a>
    </div>`, 520);
  refreshGrade('qa');
}

/* ============ Busca com sugestões ============ */
function closeSuggest() { $('#suggest')?.classList.remove('open'); }
function suggest(q) {
  const box = $('#suggest'); if (!box) return;
  const n = norm(q.trim()); if (n.length < 2) return closeSuggest();
  const ps = products().filter((p) => norm(`${p.name} ${p.sub} ${store(p.store).name}`).includes(n)).slice(0, 5);
  const ss = STORES.filter((s) => norm(`${s.name} ${s.street} ${s.segment}`).includes(n)).slice(0, 3);
  if (!ps.length && !ss.length) { box.innerHTML = `<div class="label">Nada encontrado para “${esc(q)}”</div>`; box.classList.add('open'); return; }
  box.innerHTML = (ps.length ? `<div class="label">Produtos</div>` + ps.map((p) => `<a href="#/p/${p.id}"><span class="thumb" style="position:relative">${photo(p, 0, 120)}</span><span>${p.name}<small>${store(p.store).name} · a partir de ${brl(p.tiers[p.tiers.length - 1][1])}</small></span></a>`).join('') : '') +
    (ss.length ? `<div class="label">Lojas</div>` + ss.map((s) => `<a href="#/loja/${s.id}"><span class="avatar" style="width:36px;height:36px;font-size:12px">${s.initials}</span><span>${s.name}<small>${s.street} · ${s.segment}</small></span></a>`).join('') : '');
  box.classList.add('open'); markCached();
}

/* ============ Páginas ============ */
function home() {
  const best = S.ui.homeCat || 'todos';
  const list = products().filter((p) => best === 'todos' || p.cats.includes(best)).sort((a, b) => b.sold - a.sold).slice(0, 10);
  const jeans = product('calca-wide-leg'); const fem = product('vestido-midi-alcinha');
  return `<div class="page"><div class="wrap">
    <section class="hero">
      <div class="hero-main">
        <div class="hero-rings"><span></span><span></span><span></span><span></span></div>
        <span class="eyebrow">O marketplace do lojista</span>
        <h1>O Brás inteiro dentro da sua loja<em>.</em></h1>
        <p>Milhares de lojas do Brás num só lugar. Compre com preço de revenda, monte a grade do seu jeito e receba na excursão ou em casa.</p>
        <div class="ctas"><a class="btn btn-white" href="#/busca">Começar a comprar</a><a class="btn btn-outline-light" href="#/vender">Tenho loja no Brás</a></div>
        <div class="hero-stats"><div><b>4.200+</b>lojas do Brás</div><div><b>180 mil</b>peças à pronta entrega</div><div><b>2 dias</b>para despachar</div></div>
      </div>
      <div class="hero-side">
        <a class="promo has-img" href="#/c/jeans" style="background:#e6ebf4"><div class="sil">${sil('pants', '#4a6aa5')}</div><img src="${img(jeans.photos[1], 600)}" alt=""><span class="kicker" style="color:#2f4a7a">Jeans</span><span class="bottom">A partir de ${brl(36.90)}</span></a>
        <a class="promo has-img" href="#/c/feminino" style="background:#f1ebe3"><div class="sil">${sil('dress', '#c9a786')}</div><img src="${img(fem.photos[1], 600)}" alt=""><span class="kicker" style="color:#7a5a43">Feminino</span><span class="bottom">Coleção verão</span></a>
        <a class="deal-card" href="#/ofertas"><div><span class="kicker">Ofertas do dia</span><h3>Preço de fábrica, só hoje</h3></div><div class="timer" id="timer"><span>00</span>:<span>00</span>:<span>00</span></div></a>
      </div>
    </section>

    <section class="perks">
      <div class="perk"><span class="ic">${I.store(17)}</span><div><b>Direto do fornecedor</b><small>Lojas reais do Brás, sem atravessador</small></div></div>
      <div class="perk"><span class="ic">${I.grid(17)}</span><div><b>Grade aberta</b><small>Escolha quantos de cada tamanho</small></div></div>
      <div class="perk"><span class="ic">${I.trend(17)}</span><div><b>Mais peças, menor preço</b><small>Desconto por faixa de quantidade</small></div></div>
      <div class="perk"><span class="ic">${I.truck(17)}</span><div><b>Um frete, várias lojas</b><small>Excursão, transportadora ou retirada</small></div></div>
    </section>

    <section class="section">
      <div class="section-head"><div><h2>Lojas em destaque no Brás</h2><p>Lojas verificadas com mais vendas e melhor avaliação.</p></div><a class="link" href="#/lojas">Ver todas as lojas</a></div>
      <div class="stores">${STORES.slice(0, 4).map((x) => scard(x, true)).join('')}</div>
    </section>

    <section class="section">
      <div class="section-head"><h2>Navegue por categoria</h2><a class="link" href="#/busca">Ver todas</a></div>
      <div class="cats">${CATEGORIES.map((c) => `<a class="cat" href="${c.slug === 'jaquetas' ? '#/busca?q=jaqueta' : `#/c/${c.slug}`}"><div class="circle" style="background:${c.bg}">${sil(c.slug === 'calcados' ? 'shoe' : c.slug === 'jeans' ? 'pants' : c.slug === 'moda-praia' ? 'bikini' : c.slug === 'acessorios' ? 'bag' : c.icon, c.color)}</div><b>${c.name}</b></a>`).join('')}</div>
    </section>

    <section class="section">
      <div class="section-head"><div><h2>Mais vendidos para revenda</h2><p>Preço por peça. Quanto mais peças, menor o preço.</p></div>
        <div class="chips">${[['todos', 'Todos'], ['feminino', 'Feminino'], ['masculino', 'Masculino'], ['jeans', 'Jeans'], ['infantil', 'Infantil'], ['fitness', 'Fitness']].map(([k, n]) => `<button class="chip ${best === k ? 'on' : ''}" data-a="homecat" data-k="${k}">${n}</button>`).join('')}</div></div>
      <div class="grid" id="bestgrid">${list.map((p) => pcard(p)).join('')}</div>
    </section>

  </div></div>`;
}
home.mount = () => every(() => { const t = $('#timer'); if (!t) return; const [h, m, s] = untilMidnight(); t.innerHTML = `<span>${h}</span>:<span>${m}</span>:<span>${s}</span>`; }, 1000);

/* Listagem: busca, categoria, ofertas, mais vendidos, descontos — filtro em camadas */
const LIST_META = {
  busca: ['Todos os produtos', 'Direto das lojas do Brás, com preço de revenda'],
  ofertas: ['Ofertas do dia', 'Preço de fábrica, só hoje. Termina à meia-noite.'],
  mais: ['Mais vendidos', 'O que os lojistas mais compram no Brás nesta semana.'],
  descontos: ['Descontos', 'Peças abaixo do preço normal. O estoque gira rápido.'],
};
const BANDS = [['0-20', 'Até R$ 20'], ['20-40', 'R$ 20 a 40'], ['40-60', 'R$ 40 a 60'], ['60-', 'Acima de R$ 60']];
const FLAGS = [
  ['off', 'Com desconto', (p) => !!p.was],
  ['min6', 'Mínimo até 6 peças', (p) => minQty(p) <= 6],
  ['lojamin', 'Loja com pedido mín. até R$ 300', (p) => storeMin(store(p.store)) <= 300],
  ['top', 'Loja nota 4.8 ou mais', (p) => (store(p.store).rating || 0) >= 4.8],
];
const SORTS = [['rel', 'Mais relevantes'], ['sold', 'Mais vendidos'], ['low', 'Menor preço'], ['high', 'Maior preço'], ['off', 'Maior desconto'], ['min', 'Menor mínimo de peças']];
const pubName = (k) => PUBLICS.find(([x]) => x === k)?.[1] || k;
const deptName = (k) => DEPTS.find(([x]) => x === k)?.[1] || k;
const pnum = (v) => parseFloat(String(v).replace(',', '.'));
const sizeKeys = (p) => p.sizes.map((s) => `${p.sizeSys}:${s}`);
const newF = (sort = 'rel') => ({ pub: [], dept: '', type: [], size: [], color: [], band: '', min: '', max: '', store: [], flags: [], sort });

function baseSet(r) {
  let ps = products(); const q = norm(r.query.q || '');
  if (r.name === 'ofertas') ps = ps.filter((p) => p.offer || p.badge);
  if (r.name === 'descontos') ps = ps.filter((p) => p.was);
  if (r.name === 'mais') ps = ps.slice().sort((a, b) => b.sold - a.sold).slice(0, 16);
  if (r.name === 'cat' && r.params[0] === 'jaquetas') ps = ps.filter((p) => norm(p.type + ' ' + p.name).includes('jaquet'));
  if (q) ps = ps.filter((p) => { const hay = norm(`${p.name} ${p.sub} ${p.type} ${deptName(p.dept)} ${p.pub.map(pubName).join(' ')} ${p.fabric} ${store(p.store).name} ${store(p.store).street}`); return q.split(/\s+/).every((w) => hay.includes(w.replace(/s$/, ''))); });
  return ps;
}
function passes(p, f, skip) {
  const sk = [].concat(skip); skip = (g) => sk.includes(g);
  if (!skip('pub') && f.pub.length && !p.pub.some((x) => f.pub.includes(x))) return false;
  if (!skip('dept') && f.dept && p.dept !== f.dept) return false;
  if (!skip('type') && f.type.length && !f.type.includes(p.type)) return false;
  if (!skip('size') && f.size.length && !sizeKeys(p).some((k) => f.size.includes(k))) return false;
  if (!skip('color') && f.color.length && !p.colors.some((c) => f.color.includes(famOf(c.name)))) return false;
  if (!skip('price')) {
    const pr = p.tiers[0][1]; let mn = pnum(f.min); let mx = pnum(f.max);
    if (f.band) { const [a, b] = f.band.split('-'); mn = +a; mx = b ? +b : NaN; }
    if (!isNaN(mn) && pr < mn) return false; if (!isNaN(mx) && pr > mx) return false;
  }
  if (!skip('store') && f.store.length && !f.store.includes(p.store)) return false;
  if (!skip('flags')) for (const k of f.flags) if (!FLAGS.find((x) => x[0] === k)[2](p)) return false;
  return true;
}
// Quantos produtos cada opção traria, já somando o resto do filtro
const facet = (base, f, g, test) => base.filter((p) => passes(p, f, g) && test(p)).length;
function prune(base, f) {
  for (let i = 0; i < 2; i++) {
    const tp = new Set(base.filter((p) => passes(p, f, 'type')).map((p) => p.type));
    f.type = f.type.filter((t) => tp.has(t));
    const sz = new Set(base.filter((p) => passes(p, f, 'size')).flatMap(sizeKeys));
    f.size = f.size.filter((s) => sz.has(s));
  }
}

function listing(route) {
  const key = route.name + (route.params[0] || '') + (route.query.q || '');
  if (S.ui.fkey !== key) {
    S.ui.fkey = key; const slug = route.params[0];
    S.ui.f = newF(route.name === 'mais' ? 'sold' : route.name === 'descontos' ? 'off' : 'rel');
    if (route.name === 'cat') { if (PUBLICS.some(([k]) => k === slug)) S.ui.f.pub = [slug]; else if (DEPTS.some(([k]) => k === slug)) S.ui.f.dept = slug; }
  }
  const f = S.ui.f;
  let [title, sub] = LIST_META[route.name] || LIST_META.busca;
  if (route.name === 'cat') { title = cat(route.params[0])?.name || 'Categoria'; sub = `Os mais pedidos em ${title.toLowerCase()} pelos lojistas`; }
  if (route.query.q) { title = `Resultados para “${esc(route.query.q)}”`; sub = ''; }
  const crumb = route.name === 'cat' ? `<a href="#/busca">Todos os produtos</a> / <span>${title}</span>` : `<span>${route.query.q ? 'Busca' : (LIST_META[route.name] || LIST_META.busca)[0]}</span>`;
  return `<div class="page"><div class="wrap">
    <div class="crumbs"><a href="#/">Início</a> / ${crumb}</div>
    <div class="listing">
      <aside class="filters" id="filters" aria-label="Filtros"></aside>
      <section style="min-width:0">
        <div class="toolbar"><div><h1>${title}</h1>${sub ? `<p class="muted" style="font-size:13.5px;margin-top:4px">${sub}</p>` : ''}</div>
          <div style="display:flex;gap:8px;align-items:center">${route.name === 'ofertas' ? `<div class="timer" id="timer" style="margin-right:8px"></div>` : ''}<button class="btn btn-ghost btn-sm filter-toggle" data-a="ftoggle">${I.filter(14)} Filtros<span class="fcount" id="fcount"></span></button>
          <select class="select" data-in="fsort" aria-label="Ordenar">${SORTS.map(([k, n]) => `<option value="${k}" ${f.sort === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
        <div class="achips" id="achips"></div>
        <div id="results"></div>
      </section>
    </div>
  </div></div>`;
}

function filtersHTML(base, f) {
  const opt = (g, v, label, n, on, extra = '') => `<button class="fopt ${on ? 'on' : ''}" data-a="fx" data-g="${g}" data-v="${esc(v)}" ${!n && !on ? 'disabled' : ''} aria-pressed="${on}">${extra || '<i class="box"></i>'}<span>${label}</span><small>${n}</small></button>`;
  const info = (t) => `<span class="finfo" tabindex="0" aria-label="${t}">${I.info(14)}<span class="ftip" role="tooltip">${t}</span></span>`;
  const head = (t, g, show, tip = '') => `<div class="fhead"><h4>${t}${tip ? info(tip) : ''}</h4>${show ? `<button class="fclr" data-a="fxclear" data-g="${g}">Limpar</button>` : ''}</div>`;
  // caminho do nicho
  const path = [f.pub.map(pubName).join(' + '), f.dept && deptName(f.dept), f.type.join(', ')].filter(Boolean);
  let h = path.length ? `<div class="fpath"><span class="lbl">Seu nicho</span><div>${path.map((x, i) => `${i ? `<i>›</i>` : ''}<b>${esc(x)}</b>`).join('')}</div></div>` : '';
  // 1. público
  const pubs = PUBLICS.map(([k, n]) => [k, n, facet(base, f, 'pub', (p) => p.pub.includes(k))]).filter(([k, , c]) => c || f.pub.includes(k));
  if (pubs.length > 1 || f.pub.length) h += `<div class="fsec">${head('Para quem', 'pub', f.pub.length, 'Escolha público e departamento. O filtro mostra só o que faz sentido para o seu nicho.')}<div class="fpubs">${pubs.map(([k, n, c]) => `<button class="fpub ${f.pub.includes(k) ? 'on' : ''}" data-a="fx" data-g="pub" data-v="${k}">${n}<small>${c}</small></button>`).join('')}</div></div>`;
  // 2. departamento
  const deps = DEPTS.map(([k, n]) => [k, n, facet(base, f, ['dept', 'type', 'size'], (p) => p.dept === k)]).filter(([k, , c]) => c || f.dept === k);
  h += `<div class="fsec">${head('Departamento', 'dept', f.dept)}<div class="fdeps">${deps.map(([k, n, c]) => `<button class="fdep ${f.dept === k ? 'on' : ''}" data-a="fx" data-g="dept" data-v="${k}">${sil(k === 'calcados' ? 'shoe' : k === 'jeans' ? 'pants' : k === 'moda-praia' ? 'bikini' : k === 'acessorios' ? 'bag' : k === 'fitness' ? 'set' : 'tee', f.dept === k ? '#fff' : '#5b6472')}<span>${n}</span><small>${c}</small></button>`).join('')}</div></div>`;
  // 3. tipo (só depois do departamento)
  if (f.dept) {
    const types = [...new Set(base.filter((p) => passes(p, f, 'type')).map((p) => p.type))].sort((a, b) => a.localeCompare(b));
    if (types.length) h += `<div class="fsec">${head(`Tipo de ${deptName(f.dept).toLowerCase()}`, 'type', f.type.length)}${types.map((t) => opt('type', t, t, facet(base, f, 'type', (p) => p.type === t), f.type.includes(t))).join('')}</div>`;
  }
  // 4. tamanho: um grupo por sistema, nunca misturado
  const pool = base.filter((p) => passes(p, f, 'size'));
  const systems = [...new Set(pool.map((p) => p.sizeSys))];
  const real = systems.filter((x) => x !== 'unico');
  if (f.dept || real.length <= 1 || f.size.length) {
    const groups = (real.length ? real : systems).map((sys) => {
      const have = new Set(pool.filter((p) => p.sizeSys === sys).flatMap((p) => p.sizes));
      const ord = SIZE_SYS[sys].order; const list = [...have].sort((a, b) => (ord.indexOf(a) + 1 || 99) - (ord.indexOf(b) + 1 || 99) || a.localeCompare(b, 'pt', { numeric: true }));
      return [sys, list];
    }).filter(([, l]) => l.length);
    if (groups.length) h += `<div class="fsec">${head(groups.length === 1 ? SIZE_SYS[groups[0][0]].label : 'Tamanho', 'size', f.size.length)}${groups.map(([sys, list]) => `<div class="szgrp">${groups.length > 1 ? `<span class="szl">${SIZE_SYS[sys].label}</span>` : ''}<div class="szs">${list.map((s) => { const k = `${sys}:${s}`; const n = facet(base, f, 'size', (p) => sizeKeys(p).includes(k)); return `<button class="sz ${f.size.includes(k) ? 'on' : ''}" data-a="fx" data-g="size" data-v="${esc(k)}" title="${plural(n, 'produto', 'produtos')}">${s}</button>`; }).join('')}</div></div>`).join('')}</div>`;
  } else {
    h += `<div class="fsec szlock">${head('Tamanho', 'size', false, 'Escolha um departamento para liberar. Roupa mostra P, M, G e calçado mostra numeração.')}<div class="szs">${['PP', 'P', 'M', 'G', 'GG', 'XG'].map((x) => `<button class="sz" disabled>${x}</button>`).join('')}</div></div>`;
  }
  // 5. cor
  const cols = COLOR_FAM.map(([n, hex]) => [n, hex, facet(base, f, 'color', (p) => p.colors.some((c) => famOf(c.name) === n))]).filter(([n, , c]) => c || f.color.includes(n));
  if (cols.length) h += `<div class="fsec">${head('Cor', 'color', f.color.length)}<div class="fsws">${cols.map(([n, hex, c]) => `<button class="fsw ${f.color.includes(n) ? 'on' : ''}" data-a="fx" data-g="color" data-v="${n}" title="${n} · ${plural(c, 'produto', 'produtos')}"><span style="background:${hex}"></span>${n}</button>`).join('')}</div></div>`;
  // 6. preço
  h += `<div class="fsec">${head('Preço por peça', 'price', f.band || f.min || f.max)}<div class="fbands">${BANDS.map(([k, n]) => { const [a, b] = k.split('-'); const c = facet(base, f, 'price', (p) => p.tiers[0][1] >= +a && (!b || p.tiers[0][1] <= +b)); return `<button class="fband ${f.band === k ? 'on' : ''}" data-a="fx" data-g="band" data-v="${k}" ${!c && f.band !== k ? 'disabled' : ''}>${n}<small>${c}</small></button>`; }).join('')}</div>
    <div class="range"><input data-in="fmin" inputmode="decimal" placeholder="R$ mín." value="${esc(f.min)}" aria-label="Preço mínimo"><input data-in="fmax" inputmode="decimal" placeholder="R$ máx." value="${esc(f.max)}" aria-label="Preço máximo"></div></div>`;
  // 7. para revender
  h += `<div class="fsec">${head('Para revender', 'flags', f.flags.length)}${FLAGS.map(([k, n, t]) => opt('flags', k, n, facet(base, f, 'flags', (p) => f.flags.every((x) => FLAGS.find((y) => y[0] === x)[2](p)) && t(p)), f.flags.includes(k), `<i class="tgl"></i>`)).join('')}</div>`;
  // 8. lojas
  const sts = STORES.map((s) => [s, facet(base, f, 'store', (p) => p.store === s.id)]).filter(([s, c]) => c || f.store.includes(s.id)).sort((a, b) => b[1] - a[1]);
  if (sts.length) h += `<div class="fsec">${head('Loja', 'store', f.store.length)}${sts.map(([s, c]) => opt('store', s.id, `${esc(s.name)}<em>${s.street}</em>`, c, f.store.includes(s.id))).join('')}</div>`;
  return h;
}

function activeChips(f) {
  const c = [];
  f.pub.forEach((v) => c.push(['pub', v, pubName(v)]));
  if (f.dept) c.push(['dept', f.dept, deptName(f.dept)]);
  f.type.forEach((v) => c.push(['type', v, v]));
  f.size.forEach((v) => { const [sys, s] = v.split(':'); c.push(['size', v, `${sys.startsWith('calcados') ? 'Nº' : 'Tam.'} ${s}`]); });
  f.color.forEach((v) => c.push(['color', v, v]));
  if (f.band) c.push(['band', f.band, BANDS.find(([k]) => k === f.band)[1]]);
  if (f.min || f.max) c.push(['price', '', `${f.min ? 'de R$ ' + f.min : ''} ${f.max ? 'até R$ ' + f.max : ''}`.trim()]);
  f.flags.forEach((v) => c.push(['flags', v, FLAGS.find(([k]) => k === v)[1]]));
  f.store.forEach((v) => c.push(['store', v, store(v).name]));
  return c;
}

function drawListing() {
  const r = S.route; const f = S.ui.f; const base = baseSet(r);
  prune(base, f);
  const box = $('#filters'); if (!box) return;
  const n = base.filter((p) => passes(p, f)).length;
  const sc = box.scrollTop; box.innerHTML = filtersHTML(base, f) + `<button class="btn btn-ghost btn-block btn-sm" style="margin-top:16px" data-a="freset">Limpar filtros</button><button class="btn btn-primary btn-block fapply" data-a="fapply">Ver ${plural(n, 'produto', 'produtos')}</button>`; box.scrollTop = sc;
  const chips = activeChips(f);
  $('#achips').innerHTML = chips.length ? chips.map(([g, v, n]) => `<button class="achip" data-a="${g === 'price' ? 'fxclear' : 'fx'}" data-g="${g}" data-v="${esc(v)}">${esc(n)} ${I.x(12)}</button>`).join('') + `<button class="link" data-a="fxclear" data-g="all">Limpar tudo</button>` : '';
  const fc = $('#fcount'); if (fc) fc.textContent = chips.length ? ` · ${chips.length}` : '';
  let ps = base.filter((p) => passes(p, f));
  const rank = r.name === 'mais' ? new Map(base.slice().sort((a, b) => b.sold - a.sold).map((p, i) => [p.id, i + 1])) : null;
  const sorts = { low: (a, b) => a.tiers[0][1] - b.tiers[0][1], high: (a, b) => b.tiers[0][1] - a.tiers[0][1], sold: (a, b) => b.sold - a.sold, off: (a, b) => offPct(b) - offPct(a) || b.sold - a.sold, min: (a, b) => minQty(a) - minQty(b) };
  if (sorts[f.sort]) ps = ps.slice().sort(sorts[f.sort]);
  const el = $('#results');
  el.innerHTML = ps.length ? `<p class="muted" style="font-size:13px;margin-bottom:12px">${plural(ps.length, 'produto encontrado', 'produtos encontrados')}</p><div class="grid g4">${ps.map((p) => pcard(p, rank?.get(p.id))).join('')}</div>`
    : `<div class="empty"><div class="ic">${I.search(26)}</div><h3>Nenhum produto com esse filtro</h3><p>Tire um dos filtros acima ou limpe tudo.</p><button class="btn btn-dark" data-a="freset">Limpar filtros</button></div>`;
  markCached();
}
function fxToggle(g, v) {
  const f = S.ui.f;
  if (g === 'dept') { f.dept = f.dept === v ? '' : v; f.type = []; f.size = []; }
  else if (g === 'band') { f.band = f.band === v ? '' : v; f.min = ''; f.max = ''; }
  else { const a = f[g]; const i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); }
  drawListing();
}
function fxClear(g) {
  const f = S.ui.f;
  if (g === 'all') S.ui.f = { ...newF(f.sort) };
  else if (g === 'price') { f.band = ''; f.min = ''; f.max = ''; }
  else if (g === 'dept') { f.dept = ''; f.type = []; f.size = []; }
  else f[g] = [];
  drawListing();
}
listing.mount = () => { drawListing(); if (S.route.name === 'ofertas') home.mount(); };

/* Produto */
function pdp(route) {
  const p = product(route.params[0]);
  if (!p || S.deleted.includes(p.id)) return notFound();
  const st = store(p.store); const g = gradeState('pdp', p); const c = cat(p.cats[0]);
  const related = products().filter((x) => x.id !== p.id && (x.store === p.store || x.cats[0] === p.cats[0])).slice(0, 5);
  const imgs = p.photoData ? [0] : (p.photos?.length ? p.photos.map((_, i) => i) : [0]);
  return `<div class="page"><div class="wrap">
    <div class="crumbs"><a href="#/">Início</a> / <a href="#/c/${c.slug}">${c.name}</a> / <a href="#/busca?q=${encodeURIComponent(p.sub)}">${p.sub}</a> / <span>${p.name}</span></div>
    <div class="pdp">
      <div class="gallery">
        <div class="thumbs">${imgs.map((i) => `<button class="${i === g.img ? 'on' : ''}" data-a="pimg" data-i="${i}" aria-label="Foto ${i + 1}">${photo(p, i, 200)}</button>`).join('')}
          ${p.colors.slice(0, 4 - imgs.length > 0 ? 4 - imgs.length : 0).map((cl) => `<button data-a="color" data-ctx="pdp" data-c="${esc(cl.name)}" style="background:${cl.hex}22;display:grid;place-items:center" aria-label="${cl.name}"><div class="ph" style="background:transparent">${sil(p.icon, cl.hex)}</div></button>`).join('')}
        </div>
        <div class="mainimg" data-a="zoom" id="mainimg">${p.ready || p.badge ? `<span class="badge">${p.ready ? 'Pronta entrega' : p.badge}</span>` : ''}${photo(p, g.img, 1100)}</div>
      </div>
      <div>
        <div class="buybox">
          <a class="seller" href="#/loja/${st.id}">${I.verified()} ${st.name} · ${st.street}</a>
          <h1>${p.name}</h1>
          <div class="ref">Ref. ${p.ref} · ${p.fabric} · Fabricação própria</div>
          <div class="bigprice" id="pdp-price"></div>
          <div class="tiers" id="pdp-tiers"></div>
          ${swatchesHTML('pdp', p)}
          <div class="lbl">Monte sua grade <span>Mínimo de ${minQty(p)} ${unitName(p)}</span></div>
          ${gradeHTML('pdp', p)}
          <div class="sumbox" id="pdp-sum"></div>
          <button class="btn btn-primary btn-block" id="pdp-buy" data-a="buynow" data-ctx="pdp" style="height:50px;font-size:15px"></button>
          <button class="btn btn-ghost btn-block" id="pdp-add" data-a="add" data-ctx="pdp" style="margin-top:10px;border-color:var(--blue);color:var(--blue)"></button>
          <button class="btn btn-ghost btn-block" style="margin-top:10px" data-a="chat" data-store="${st.id}" data-pid="${p.id}">${I.chat(16)} Conversar com a loja</button>
        </div>
        <div class="trust">
          <div>${I.shield(18)}<span><b>Pagamento protegido</b>Liberado à loja após o envio</span></div>
          <div>${I.truck(18)}<span><b>Envio em até 2 dias úteis</b>Excursão, transportadora ou retirada</span></div>
        </div>
      </div>
    </div>
    <div class="pdp-lower">
      <div class="card details"><h3>Detalhes do produto</h3>
        <div class="spec"><div><span>Composição</span><b>${p.fabric}</b></div><div><span>Comprimento</span><b>${p.length || '—'}</b></div><div><span>Tamanhos</span><b>${p.sizes.join(', ')}</b></div><div><span>Embalagem</span><b>Individual</b></div><div><span>Referência</span><b>${p.ref}</b></div><div><span>Vendidos</span><b>${p.sold.toLocaleString('pt-BR')} ${unitName(p)}</b></div></div>
        <p>${p.desc}</p>
      </div>
      <div class="card storebox">
        <div class="shead"><span class="avatar">${st.initials}</span><div><b>${st.name}</b><small>${st.street}, ${st.number} · Brás</small></div></div>
        <div class="kv"><div>Pedido mínimo<b>${brl0(st.min)}</b></div><div>Responde em<b>${st.response}</b></div><div>Avaliação<b>${I.star(12)} ${st.rating.toFixed(1)}</b></div><div>Desde<b>${st.since}</b></div></div>
        <a class="btn btn-ghost btn-block" href="#/loja/${st.id}">Ver loja</a>
      </div>
    </div>
    ${related.length ? `<section class="section"><div class="section-head"><h2>Combine no mesmo pedido</h2></div><div class="grid">${related.map((p) => pcard(p)).join('')}</div></section>` : ''}
  </div></div>`;
}
pdp.mount = () => refreshGrade('pdp');

/* Loja */
function storePage(route) {
  const st = store(route.params[0]); if (!st) return notFound();
  const ps = products().filter((p) => p.store === st.id);
  return `<div class="page"><div class="wrap">
    <div class="crumbs"><a href="#/">Início</a> / <a href="#/lojas">Lojas</a> / <span>${st.name}</span></div>
    <section class="storehero">
      <div class="cover"><div class="ph" style="background:#1f2328"><img src="${img(st.cover, 1400)}" alt="" loading="lazy"></div></div>
      <div class="info">
        <span class="avatar lg">${st.initials}</span>
        <div><h1>${st.name}<span class="verified">${I.verified(12)} Loja verificada</span></h1>
          <div class="meta"><span>${I.pin(13)} ${st.street}, ${st.number} · Brás</span><span>${I.star(13)} <b>${st.rating.toFixed(1)}</b> (${st.sales.toLocaleString('pt-BR')} pedidos)</span><span>Pedido mín. <b>${brl0(st.min)}</b></span><span>Responde em <b>${st.response}</b></span></div></div>
        <div class="actions"><button class="btn btn-ghost" data-a="chat" data-store="${st.id}">${I.chat(16)} Conversar</button><button class="btn btn-dark" data-a="follow">Seguir loja</button></div>
      </div>
    </section>
    <p class="muted" style="margin:18px 2px 0;max-width:720px">${st.about}</p>
    <section class="section" style="margin-top:24px"><div class="section-head"><h2>Produtos da loja</h2><span class="muted" style="font-size:13px">${plural(ps.length, 'produto', 'produtos')}</span></div>
      ${ps.length ? `<div class="grid">${ps.map((p) => pcard(p)).join('')}</div>` : `<div class="empty"><h3>Sem produtos ativos</h3></div>`}</section>
  </div></div>`;
}
function storesPage() {
  return `<div class="page"><div class="wrap">
    <div class="pagehead"><div><h1>Lojas do Brás</h1><p>Lojas verificadas, com endereço físico no Brás e pedido mínimo por loja.</p></div></div>
    <div class="stores">${STORES.map(scard).join('')}</div>
  </div></div>`;
}

/* Carrinho */
function cartPage() {
  const T = cartTotals();
  if (!T.gs.length) return `${checkoutHeader(1)}<div class="page"><div class="wrap"><div class="empty" style="max-width:560px;margin:30px auto"><div class="ic">${I.bag(26)}</div><h3>Seu pedido está vazio</h3><p>Explore as lojas do Brás e monte sua grade.</p><a class="btn btn-primary" href="#/busca">Começar a comprar</a></div></div></div>`;
  return `${checkoutHeader(1)}<div class="page"><div class="wrap">
    <div class="pagehead"><div><h1>Meu pedido</h1><p>${plural(T.gs.length, 'loja', 'lojas')} · ${plural(T.pcs, 'peça', 'peças')} · cada loja tem o seu pedido mínimo</p></div><a class="link" href="#/busca">Continuar comprando</a></div>
    <div class="cartgrid">
      <div>${T.gs.map((g) => `
        <div class="storeblock">
          <div class="sb-head"><a class="shead" href="#/loja/${g.store.id}"><span class="avatar">${g.store.initials}</span><div><b>${g.store.name}</b><small>${g.store.street} · Brás</small></div></a><div class="sub">Subtotal da loja<b>${brl(g.total)}</b></div></div>
          ${g.lines.map((l) => `<div class="line">
            <a class="thumb" href="#/p/${l.p.id}">${photo(l.p, 0, 200)}</a>
            <div><h4>${l.p.name}</h4><div class="var">${l.color}</div><div class="grd">Grade: ${gradeText(l.grade)}</div>
              <div class="ops"><button data-a="editline" data-k="${l.key}">Editar grade</button><button class="rm" data-a="rmline" data-k="${l.key}">Remover</button></div></div>
            <div class="amt">${l.q} × ${brl(l.u)}<b>${brl(l.total)}</b>${tierIdx(l.p, l.q) > 0 ? `<span class="green" style="font-weight:600">preço de faixa</span>` : ''}</div>
          </div>`).join('')}
          <div class="minbar ${g.short ? 'short' : ''}"><div class="t"><span class="${g.short ? 'red' : 'green'}">${g.short ? `Faltam ${brl(g.short)} para fechar com esta loja` : 'Pedido mínimo atingido'}</span><span>Mínimo ${brl0(g.min)}</span></div><div class="progress"><i style="width:${Math.min(100, (g.total / g.min) * 100)}%"></i></div>
            ${g.short ? `<a class="link" style="font-size:12.5px;display:inline-block;margin-top:8px" href="#/loja/${g.store.id}">Completar com produtos da ${g.store.name} →</a>` : ''}</div>
        </div>`).join('')}
      </div>
      <aside class="side">
        ${summaryPanel(T, 'Continuar para entrega', 'go-entrega', true)}
      </aside>
    </div>
  </div></div>`;
}
function summaryPanel(T, cta, action, cart) {
  return `<div class="panel"><h3 style="margin-bottom:12px">Resumo</h3>
    <div class="sumrow"><span>Produtos (${plural(T.pcs, 'peça', 'peças')})</span><b>${brl(T.sub)}</b></div>
    <div class="sumrow"><span>Entrega</span>${cart ? '<span class="muted">Na próxima etapa</span>' : `<b>${T.ship ? brl(T.ship) : 'Grátis'}</b>`}</div>
    <div class="sumrow total"><span>${cart ? 'Subtotal' : 'Total'}</span><b>${brl(cart ? T.sub : T.total)}</b></div>
    ${T.short.length ? `<div class="alert err">Complete o mínimo de: ${T.short.map((g) => `${g.store.name} (faltam ${brl(g.short)})`).join(', ')}</div>` : `<div class="alert ok">Todas as lojas atingiram o pedido mínimo ✓</div>`}
    <button class="btn btn-primary btn-block" data-a="${action}" ${T.short.length ? 'disabled' : ''} style="height:48px">${cta}</button>
    ${T.short.length ? `<button class="btn btn-ghost btn-block btn-sm" style="margin-top:8px" data-a="dropshort">Remover lojas abaixo do mínimo</button>` : ''}
    <div class="note">${I.shield(14)} O pagamento só vai para as lojas depois do envio.</div></div>`;
}

/* Entrega */
function shipPage() {
  const T = cartTotals(coLines()); if (!T.gs.length || T.short.length) { location.hash = '#/carrinho'; return ''; }
  const sh = S.ship; const u = S.user || {};
  const d = S.delivery;
  return `${checkoutHeader(2)}<div class="page"><div class="wrap">
    <div class="pagehead"><div><h1>${S.buy ? 'Compra direta' : 'Entrega'}</h1><p>${S.buy ? 'Só este produto, sem passar pelo carrinho. Confirme os dados e onde quer receber.' : 'Confirme os dados da sua loja e onde quer receber.'}</p></div><a class="link" href="${S.buy ? `#/p/${S.buy.lines[0].pid}` : '#/carrinho'}">${I.back(14)} Voltar</a></div>
    <div class="cartgrid">
      <form class="panel" data-form="ship" novalidate style="padding:22px">
        <h3>Dados da sua loja</h3><p style="margin-bottom:16px">Usamos para emitir a nota e identificar o volume.</p>
        <div class="fields2">
          ${field('store', 'Nome da loja', sh.store || u.store || '', 'Ex.: Boutique Flor de Lis', true)}
          ${field('doc', 'CNPJ ou MEI', sh.doc || u.doc || '', '00.000.000/0000-00', true, 'data-mask="cnpj"')}
          ${field('name', 'Seu nome', sh.name || u.name || '', 'Nome do responsável', true)}
          ${field('phone', 'WhatsApp', sh.phone || u.phone || '', '(00) 0 0000-0000', true, 'data-mask="phone"')}
        </div>
        <h3 style="margin-top:8px">Como você quer receber?</h3><p style="margin-bottom:14px">Escolha a forma de entrega.</p>
        <div class="optrow">${DELIVERY.map((x) => `<div class="opt ${d === x.id ? 'on' : ''}" data-a="deliv" data-id="${x.id}" role="radio" aria-checked="${d === x.id}" tabindex="0"><span class="radio"></span><div class="grow-1"><div class="t"><span>${x.name}</span><span>${x.price ? brl(x.price) : 'Grátis'}</span></div><small>${x.desc}</small></div></div>`).join('')}</div>
        ${d === 'excursao' ? `<div class="fields2">
            <div class="field"><label for="f-exc">Excursão</label><select id="f-exc" name="exc">${EXCURSIONS.map((e) => `<option ${sh.exc === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
            ${field('guide', 'Nome do guia', sh.guide || '', 'Ex.: Seu Carlos', true)}
            ${field('seat', 'Vaga / poltrona', sh.seat || '', 'Ex.: 23', true)}
            <div class="field"><label for="f-day">Dia da viagem</label><select id="f-day" name="day">${['Terça', 'Quinta', 'Sábado'].map((x) => `<option ${sh.day === x ? 'selected' : ''}>${x}</option>`).join('')}</select></div>
          </div>`
        : d === 'transportadora' ? `<div class="fields3">${field('cep', 'CEP', sh.cep || '', '00000-000', true, 'data-mask="cep"')}${field('uf', 'UF', sh.uf || '', 'SP', true, 'maxlength="2"')}${field('num', 'Número', sh.num || '', '123', true)}</div>${field('addr', 'Endereço', sh.addr || '', 'Rua, bairro e cidade', true)}`
        : `<div class="pickups"><b>Onde retirar</b>${T.gs.map((g) => { const a = storeAddr(g.store); return `<div class="pickup">${I.pin(16)}<div><b>${g.store.name}</b><span>${a.line}</span><small>${a.hours} · ${plural(g.pcs, 'peça', 'peças')}</small></div></div>`; }).join('')}<small class="muted">Leve o número do pedido. Cada loja separa a sua parte e avisa quando estiver pronta.</small></div>${field('pickup', 'Quem vai retirar?', sh.pickup || '', 'Nome completo', true)}`}
        ${field('obs', 'Observações (opcional)', sh.obs || '', 'Ex.: separar por loja, nota fiscal no volume…')}
        <button class="btn btn-primary btn-block" style="height:48px;margin-top:6px" type="submit">Ir para o pagamento ${I.arrow(16)}</button>
      </form>
      <aside class="side">
        <div class="panel"><h3 style="margin-bottom:12px">Seu pedido</h3>
          ${S.buy ? T.gs[0].lines.map((l) => `<div style="display:grid;grid-template-columns:56px 1fr;gap:12px;align-items:center;margin-bottom:12px"><div style="width:56px;height:56px;border-radius:10px;position:relative;overflow:hidden">${photo(l.p, 0, 160)}</div><div><b style="font-size:14px">${l.p.name}</b><div class="muted" style="font-size:12px">${T.gs[0].store.name} · ${l.color}</div><div class="muted" style="font-size:12px">${gradeText(l.grade)} · ${l.q} × ${brl(l.u)}</div></div></div>`).join('') : ''}
          ${T.gs.map((g) => `<div class="sumrow"><span>${g.store.name} <small class="muted">· ${g.pcs} pç</small></span><b>${brl(g.total)}</b></div>`).join('')}
          <div class="sumrow"><span>Entrega · ${DELIVERY.find((x) => x.id === d).name}</span><b>${T.ship ? brl(T.ship) : 'Grátis'}</b></div>
          <div class="sumrow total"><span>Total</span><b>${brl(T.total)}</b></div>
          ${S.buy ? `<button class="link" style="font-size:13px;display:block;margin-top:10px" data-a="buytocart">Prefiro adicionar ao carrinho</button>` : ''}
        </div>
      </aside>
    </div>
  </div></div>`;
}
const field = (n, label, v, ph, req, attrs = '') => `<div class="field"><label for="f-${n}">${label}</label><input id="f-${n}" name="${n}" value="${esc(v)}" placeholder="${ph}" ${req ? 'required' : ''} ${attrs}><span class="err-msg">Preencha este campo</span></div>`;

/* Pagamento */
function payPage() {
  const T = cartTotals(coLines()); if (!T.gs.length || T.short.length) { location.hash = '#/carrinho'; return ''; }
  if (!S.ui.pix || S.ui.pix.total !== T.total) S.ui.pix = { total: T.total, exp: Date.now() + 30 * 60 * 1000, code: pixCode(T.total) };
  return `${checkoutHeader(3)}<div class="page"><div class="wrap">
    <div class="pagehead"><div><h1>Pagamento via Pix</h1><p>O valor fica protegido e só é repassado às lojas depois do envio.</p></div><a class="link" href="#/entrega">${I.back(14)} Voltar</a></div>
    <div class="cartgrid">
      <div class="panel" style="padding:26px">
        <div class="pix">
          <div class="qr"><canvas id="qr" width="290" height="290"></canvas><span class="logo-in">${I.pix(26)}</span></div>
          <div>
            <div class="muted" style="font-size:13px">Valor a pagar</div>
            <div style="font-size:34px;font-weight:800;letter-spacing:-.03em">${brl(T.total)}</div>
            <div style="font-size:13px;margin-top:4px">Expira em <span class="countdown" id="pixcd">30:00</span></div>
            <div class="pixcode"><input readonly value="${S.ui.pix.code}" id="pixcode" aria-label="Pix copia e cola"><button data-a="copypix">${I.copy(14)} Copiar</button></div>
            <ol><li>Abra o app do seu banco e escolha <b>Pix</b></li><li>Escaneie o QR Code ou use o <b>copia e cola</b></li><li>Confirme o pagamento. A gente avisa as lojas na hora.</li></ol>
            <div class="waiting" style="margin-top:18px" id="pixwait"><span class="dot-pulse"></span> Aguardando pagamento…</div>
            <button class="btn btn-dark" style="margin-top:16px" data-a="simpay" id="simpay">${I.pix(16)} Simular pagamento aprovado</button>
          </div>
        </div>
      </div>
      <aside class="side">${summaryPanelLite(T)}</aside>
    </div>
  </div></div>`;
}
const summaryPanelLite = (T) => `<div class="panel"><h3 style="margin-bottom:12px">Resumo</h3>${T.gs.map((g) => `<div class="sumrow"><span>${g.store.name}</span><b>${brl(g.total)}</b></div>`).join('')}<div class="sumrow"><span>Entrega</span><b>${T.ship ? brl(T.ship) : 'Grátis'}</b></div><div class="sumrow total"><span>Total</span><b>${brl(T.total)}</b></div><div class="note">${I.shield(14)} Pagamento protegido BrásDireto</div></div>`;
payPage.mount = () => {
  drawQR($('#qr'), S.ui.pix.code);
  every(() => { const el = $('#pixcd'); if (!el) return; const s = Math.max(0, Math.floor((S.ui.pix.exp - Date.now()) / 1000)); el.textContent = `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; }, 1000);
};
function pixCode(total) {
  const v = total.toFixed(2);
  return `00020126580014br.gov.bcb.pix0136brasdireto-${uid()}-demo52040000530398654${String(v.length).padStart(2, '0')}${v}5802BR5910BRASDIRETO6009SAO PAULO62070503***6304${Math.floor(Math.random() * 65535).toString(16).toUpperCase().padStart(4, '0')}`;
}
function drawQR(cv, text) {
  if (!cv) return; const N = 33; const ctx = cv.getContext('2d'); const m = cv.width / N;
  let h = 2166136261; for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, cv.width, cv.height); ctx.fillStyle = '#0d1117';
  const finder = (x, y) => { ctx.fillRect(x * m, y * m, 7 * m, 7 * m); ctx.fillStyle = '#fff'; ctx.fillRect((x + 1) * m, (y + 1) * m, 5 * m, 5 * m); ctx.fillStyle = '#0d1117'; ctx.fillRect((x + 2) * m, (y + 2) * m, 3 * m, 3 * m); };
  const inF = (x, y) => (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { if (inF(x, y)) continue; if (x === 6 || y === 6) { if ((x + y) % 2 === 0) ctx.fillRect(x * m, y * m, m, m); continue; } if (rnd() > 0.52) ctx.fillRect(x * m, y * m, m, m); }
  finder(0, 0); finder(N - 7, 0); finder(0, N - 7);
}

/* Sucesso + pedidos */
function orderStatus(o) {
  const mins = (Date.now() - o.at) / 60000;
  return mins < 1 ? 0 : mins < 3 ? 1 : mins < 6 ? 2 : 3;
}
// Endereço da loja física (a Casa Lume usa o que está em Configurações)
const storeAddr = (st) => {
  if (st.id === SELLER_ID) { const c = S.sconf; return { line: `${c.street}, ${c.number}${c.comp ? ' · ' + c.comp : ''} · ${c.district}, ${c.city}/${c.uf}`, short: `${c.street}, ${c.number}`, hours: c.hours }; }
  return { line: `${st.street}, ${st.number} · Brás, São Paulo/SP`, short: `${st.street}, ${st.number}`, hours: 'Seg a sáb · 7h às 17h' };
};
const STEPS = [['Pagamento confirmado', 'Valor protegido pelo BrásDireto'], ['Lojas separando', 'Cada loja separa a sua parte do pedido'], ['Pronto no Brás', 'Volumes conferidos e prontos para sair ou retirar'], ['Despachado', 'A caminho da sua excursão, transportadora ou retirada']];
const timelineHTML = (o) => { const s = orderStatus(o); return `<div class="timeline">${STEPS.map(([t, d], i) => `<div class="tl ${i < s ? 'done' : i === s ? (s === 3 ? 'done' : 'now') : ''}"><i>${i <= s ? I.check(11) : ''}</i><div><b>${t}</b><small>${d}</small></div></div>`).join('')}</div>`; };
function successPage(route) {
  const o = S.orders.find((x) => String(x.id) === route.params[0]); if (!o) return notFound();
  return `${checkoutHeader(4)}<div class="page"><div class="wrap">
    <div class="success">
      <div class="check-big">${I.check(40)}</div>
      <h1>Pedido #${o.id} confirmado!</h1>
      <p>Recebemos seu Pix de <b>${brl(o.total)}</b>. ${plural(o.stores.length, 'loja já foi avisada', 'lojas já foram avisadas')} e vão separar suas peças.</p>
      <div class="panel" style="text-align:left;margin-bottom:14px"><h3 style="margin-bottom:16px">Acompanhe seu pedido</h3>${timelineHTML(o)}</div>
      <div class="panel" style="text-align:left"><h3 style="margin-bottom:10px">Entrega</h3><p class="muted" style="font-size:14px">${o.deliveryText}</p></div>
      <div style="display:flex;gap:10px;justify-content:center;margin-top:22px;flex-wrap:wrap"><a class="btn btn-dark" href="#/pedidos">Ver meus pedidos</a><a class="btn btn-ghost" href="#/">Voltar às compras</a></div>
    </div>
  </div></div><canvas class="confetti" id="confetti"></canvas>`;
}
successPage.mount = () => confetti();
function ordersPage() {
  if (!S.orders.length) return `<div class="page"><div class="wrap"><div class="pagehead"><div><h1>Últimas compras</h1></div></div><div class="empty"><div class="ic">${I.box(26)}</div><h3>Você ainda não fez pedidos</h3><p>Monte seu primeiro pedido com várias lojas do Brás.</p><a class="btn btn-primary" href="#/busca">Começar a comprar</a></div></div></div>`;
  return `<div class="page"><div class="wrap">
    <div class="pagehead"><div><h1>Últimas compras</h1><p>${S.user ? `Olá, ${esc(S.user.name.split(' ')[0])}! ` : ''}Acompanhe a separação e o envio de cada pedido.</p></div>${S.user ? `<button class="link" data-a="logout">Sair da conta</button>` : ''}</div>
    <div class="olist">${S.orders.slice().reverse().map((o) => { const s = orderStatus(o); return `<div class="oitem">
      <div class="top"><div><b>Pedido #${o.id}</b> <span class="muted" style="font-size:13px">· ${new Date(o.at).toLocaleString('pt-BR', { dateStyle: 'short', timeStyle: 'short' })}</span></div><span class="status ${['pago', 'separando', 'separando', 'enviado'][s]}">${STEPS[s][0]}</span></div>
      <div class="stores-mini">${o.stores.map((x) => `<span><b>${x.name}</b> · ${x.pcs} pç · ${brl(x.total)}</span>`).join('')}</div>
      <div style="display:grid;grid-template-columns:1fr auto;gap:20px;margin-top:16px;align-items:end">${timelineHTML(o)}<div style="text-align:right"><div class="muted" style="font-size:12px">Total</div><b style="font-size:20px">${brl(o.total)}</b><div class="muted" style="font-size:12px">${o.delivery}</div></div></div>
    </div>`; }).join('')}</div>
  </div></div>`;
}
ordersPage.mount = () => later(() => S.route.name === 'pedidos' && render(), 30000);

/* Meu perfil */
function accountPage() {
  if (!S.user) { later(() => (location.hash = '#/entrar'), 0); return '<div class="page"></div>'; }
  const u = S.user; const sh = S.ship || {};
  const ini = u.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const spent = S.orders.reduce((a, o) => a + o.total, 0); const pcs = S.orders.reduce((a, o) => a + o.stores.reduce((b, x) => b + x.pcs, 0), 0);
  const nt = u.notify || ['pedido', 'ofertas'];
  const fld = (id, label, val, extra = '') => `<div class="field"><label for="pf-${id}">${label}</label><input id="pf-${id}" name="${id}" value="${esc(val || '')}" ${extra}><span class="err-msg"></span></div>`;
  return `<div class="page"><div class="wrap account">
    <div class="crumbs"><a href="#/">Início</a> / <span>Meu perfil</span></div>
    <div class="acc-hero">
      <span class="avatar lg">${esc(ini)}</span>
      <div class="who"><h1>${esc(u.name)}</h1><p>${esc(u.store || 'Lojista')} · <span class="ok">${I.verified(13)} Cadastro de revenda verificado</span></p></div>
      <div class="acc-stats"><div><b>${S.orders.length}</b><small>compras</small></div><div><b>${pcs}</b><small>peças</small></div><div><b>${brl0(spent)}</b><small>em compras</small></div></div>
    </div>
    <form class="acc-grid" data-form="profile" novalidate>
      <div class="panel"><h3>Dados da loja</h3><p>Usamos para emitir a nota e liberar preço de revenda.</p>
        <div class="fields2">${fld('store', 'Nome da loja', u.store, 'required')}${fld('doc', 'CNPJ ou CPF', u.doc, 'required data-mask="cnpj" inputmode="numeric"')}</div>
        ${fld('name', 'Seu nome', u.name, 'required')}
        <div class="fields2">${fld('phone', 'WhatsApp', u.phone, 'required data-mask="phone" inputmode="tel"')}${fld('email', 'E-mail', u.email, 'required type="email"')}</div>
      </div>
      <div class="panel"><h3>Entrega padrão</h3><p>Já vem preenchido quando você fecha um pedido.</p>
        <div class="field"><label for="pf-exc">Excursão preferida</label><select id="pf-exc" name="exc">${EXCURSIONS.map((e) => `<option ${sh.exc === e ? 'selected' : ''}>${e}</option>`).join('')}</select></div>
        <div class="fields2">${fld('guide', 'Guia da excursão', sh.guide)}${fld('city', 'Cidade / UF', u.city || 'Uberlândia / MG')}</div>
      </div>
      <div class="panel"><h3>Avisos</h3><p>Escolha o que chega no seu WhatsApp.</p>
        ${[['pedido', 'Status do pedido', 'Separado, enviado e na excursão'], ['ofertas', 'Ofertas do dia', 'Um resumo por dia, às 7h'], ['estoque', 'Volta ao estoque', 'Quando um tamanho que acabou voltar'], ['lojas', 'Novidades das lojas que sigo', 'Coleção nova das suas lojas']].map(([k, n, d]) => `<label class="ntf"><input type="checkbox" name="nt" value="${k}" ${nt.includes(k) ? 'checked' : ''}><span class="switch"></span><span><b>${n}</b><small>${d}</small></span></label>`).join('')}
      </div>
      <div class="panel"><h3>Segurança</h3><p>Troque sua senha quando quiser.</p>
        <div class="field"><label for="pf-pw">Senha atual</label><input id="pf-pw" type="password" placeholder="••••••••" autocomplete="current-password"></div>
        <div class="field"><label for="pf-pw2">Nova senha</label><input id="pf-pw2" type="password" placeholder="Mínimo 8 caracteres" autocomplete="new-password"></div>
        <button type="button" class="btn btn-ghost btn-sm" data-a="pwchange">Trocar senha</button>
      </div>
      <div class="acc-save"><a class="btn btn-ghost" href="#/pedidos">${I.box(16)} Ver últimas compras</a><button class="btn btn-primary" type="submit">Salvar alterações</button></div>
    </form>
  </div></div>`;
}

function confetti() {
  const cv = $('#confetti'); if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const ctx = cv.getContext('2d'); cv.width = innerWidth; cv.height = innerHeight;
  const cols = ['#1d4ed8', '#8fb0ff', '#15803d', '#f5a524', '#e11d48', '#0d1117'];
  const ps = Array.from({ length: 160 }, () => ({ x: innerWidth / 2 + (Math.random() - .5) * 200, y: innerHeight / 3, vx: (Math.random() - .5) * 14, vy: Math.random() * -14 - 4, s: Math.random() * 6 + 4, c: cols[Math.floor(Math.random() * cols.length)], r: Math.random() * 6, vr: (Math.random() - .5) * .3 }));
  let f = 0;
  (function tick() { ctx.clearRect(0, 0, cv.width, cv.height); ps.forEach((p) => { p.vy += .35; p.x += p.vx; p.y += p.vy; p.vx *= .99; p.r += p.vr; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r); ctx.fillStyle = p.c; ctx.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); ctx.restore(); }); if (++f < 180 && document.body.contains(cv)) requestAnimationFrame(tick); else ctx.clearRect(0, 0, cv.width, cv.height); })();
}

/* Entrar */
function authPage() {
  const tab = S.ui.authTab || 'login';
  return `<div class="page"><div class="wrap">
    <div class="auth">
      <div class="art"><div class="hero-rings"><span></span><span></span><span></span><span></span></div>
        <div><span class="logo"><span class="logo-mark" style="background:#fff">${I.logoB().replace('#fff', '#0d1117')}</span><span>Brás<b style="color:#8fb0ff">Direto</b></span></span>
          <h2 style="margin-top:40px">Preço de revenda liberado para a sua loja.</h2><p>Cadastro gratuito para lojistas com CNPJ ou MEI.</p></div>
        <ul><li>${I.check(16)} Compre de várias lojas no mesmo carrinho</li><li>${I.check(16)} Grade aberta e desconto por quantidade</li><li>${I.check(16)} Pix protegido até o envio</li><li>${I.check(16)} Entrega na excursão sem custo</li></ul>
      </div>
      <div class="flip ${S.ui.flip ? 'on' : ''}" id="flip">
      <div class="flip-inner">
      <div class="form face front" ${S.ui.flip ? 'aria-hidden="true"' : ''}>
        <div class="tabs"><button class="${tab === 'login' ? 'on' : ''}" data-a="authtab" data-t="login">Entrar</button><button class="${tab === 'signup' ? 'on' : ''}" data-a="authtab" data-t="signup">Criar conta</button></div>
        ${tab === 'login' ? `<h1>Bem-vindo de volta</h1><p>Entre para ver seus pedidos e preços de revenda.</p>
          <form data-form="login" novalidate>${field('email', 'E-mail', '', 'voce@sualoja.com.br', true, 'type="email" autocomplete="email"')}${field('pass', 'Senha', '', '••••••••', true, 'type="password" autocomplete="current-password"')}
          <button class="btn btn-primary btn-block" style="height:48px">Entrar</button></form>`
        : `<h1>Cadastre sua loja</h1><p>Leva menos de 1 minuto.</p>
          <form data-form="signup" novalidate>${field('store', 'Nome da loja', '', 'Ex.: Boutique Flor de Lis', true)}${field('doc', 'CNPJ ou MEI', '', '00.000.000/0000-00', true, 'data-mask="cnpj"')}
          <div class="fields2">${field('name', 'Seu nome', '', 'Nome completo', true)}${field('phone', 'WhatsApp', '', '(00) 0 0000-0000', true, 'data-mask="phone"')}</div>
          ${field('email', 'E-mail', '', 'voce@sualoja.com.br', true, 'type="email"')}
          <button class="btn btn-primary btn-block" style="height:48px">Criar conta grátis</button></form>`}
        <button class="demo-tag" data-a="flip" aria-label="Abrir modo demonstração">${I.spark(13)} Demo</button>
      </div>
      <div class="form face back" ${S.ui.flip ? '' : 'aria-hidden="true"'}>
        <span class="demo-badge">${I.spark(13)} Modo demonstração</span>
        <h1>Entrar como</h1>
        <p>Escolha um perfil para explorar a plataforma. Sem digitar nada.</p>
        <div class="roles">
          <button class="role" data-a="role" data-r="buyer"><span class="ri" style="background:var(--blue)">${I.bag(20)}</span><span class="rt"><b>Comprador · lojista</b><small>Juliana, da Loja da Ju. Monte pedidos com várias lojas e pague no Pix.</small></span>${I.arrow(18)}</button>
          <button class="role" data-a="role" data-r="seller"><span class="ri" style="background:var(--ink)">${I.store(20)}</span><span class="rt"><b>Loja do Brás · vendedor</b><small>Casa Lume Moda. Painel com pedidos, produtos, mensagens e repasses.</small></span>${I.arrow(18)}</button>
          <button class="role" data-a="role" data-r="guest"><span class="ri" style="background:#8fb0ff;color:var(--ink)">${I.eye(20)}</span><span class="rt"><b>Visitante</b><small>Navegue sem conta, como quem acabou de chegar no marketplace.</small></span>${I.arrow(18)}</button>
        </div>
        <button class="demo-tag back-tag" data-a="flip">${I.back(13)} Voltar ao login</button>
      </div>
      </div>
      </div>
    </div>
  </div></div>`;
}

/* Vender */
function sellPage() {
  return `<div class="page"><div class="wrap">
    <section class="sellhero"><div class="hero-rings"><span></span><span></span><span></span><span></span></div>
      <div style="position:relative;z-index:2"><span class="eyebrow" style="display:inline-flex;border:1px solid rgba(255,255,255,.25);border-radius:99px;padding:5px 12px;font-size:11px;letter-spacing:.08em;text-transform:uppercase;color:#cfd5dc;margin-bottom:18px">Para lojas do Brás</span>
        <h1>Sua loja aberta para o Brasil inteiro<em>.</em></h1>
        <p>Receba pedidos de lojistas de todo o país, já pagos via Pix. Você separa, a gente cuida da consolidação e da entrega na excursão.</p>
        <div class="ctas" style="display:flex;gap:10px;flex-wrap:wrap"><a class="btn btn-white" href="#vform" data-a="scroll" data-t="vform">Cadastrar minha loja</a><a class="btn btn-outline-light" href="#/painel">Ver painel de exemplo</a></div></div>
      <div class="sellnums" style="position:relative;z-index:2"><div><b>38 mil</b><small>lojistas compradores</small></div><div><b>R$ 503</b><small>ticket médio por pedido</small></div><div><b>27 UFs</b><small>atendidas por excursão</small></div><div><b>D+2</b><small>repasse após envio</small></div></div>
    </section>
    <section class="section"><div class="section-head"><h2>Tudo que sua loja precisa para vender no atacado online</h2></div>
      <div class="feats">
        <div class="feat"><span class="ic">${I.cash(18)}</span><b>Pedido já pago</b><p>O comprador paga no Pix antes. Você só separa o que já está garantido.</p></div>
        <div class="feat"><span class="ic">${I.grid(18)}</span><b>Grade e faixas de preço</b><p>Defina mínimo, grade aberta ou fechada e preço por faixa de quantidade.</p></div>
        <div class="feat"><span class="ic">${I.bus(18)}</span><b>Logística das excursões</b><p>Recolhemos na sua loja e entregamos no ônibus certo. Sem dor de cabeça.</p></div>
        <div class="feat"><span class="ic">${I.chat(18)}</span><b>Chat com o comprador</b><p>Tire dúvidas, negocie reposição e fidelize lojistas pelo painel.</p></div>
        <div class="feat"><span class="ic">${I.trend(18)}</span><b>Painel de vendas</b><p>Pedidos, estoque por tamanho, mais vendidos e alertas de reposição.</p></div>
        <div class="feat"><span class="ic">${I.shield(18)}</span><b>Selo de loja verificada</b><p>Endereço físico conferido. Mais confiança, mais conversão.</p></div>
      </div></section>
    <section class="section"><div class="section-head"><div><h2>Uma taxa só, sem mensalidade</h2><p>Você só paga quando vende. Sem fidelidade, cancele quando quiser.</p></div></div>
      <div class="plan1">
        <div class="plan"><h3>Plano BrásDireto</h3><div class="p">3% <small>por venda</small></div><p class="muted">Calculado sobre o que sobra depois da taxa da forma de pagamento.</p>
          <ul><li>${I.check(15)} Sem mensalidade e sem taxa de adesão</li><li>${I.check(15)} Produtos ilimitados</li><li>${I.check(15)} Repasse em até 2 dias úteis após o envio</li><li>${I.check(15)} Chat com compradores e painel de pedidos</li><li>${I.check(15)} Lançamento de vendas da loja física</li></ul>
          <a class="btn btn-primary btn-block" href="#vform" data-a="scroll" data-t="vform">Cadastrar minha loja</a></div>
        <div class="plan calc"><h3>Como fica uma venda de R$ 1.000</h3><p class="muted" style="font-size:13px;margin-top:4px">Primeiro sai a taxa da forma de pagamento. Dos 3% em diante, é sobre o que sobrou.</p>
          <div class="table-wrap"><table class="table"><thead><tr><th>Pagamento</th><th class="num">Taxa</th><th class="num">BrásDireto 3%</th><th class="num">Você recebe</th></tr></thead><tbody>
          ${[['Pix', 1], ['Débito', 2], ['Crédito à vista', 4]].map(([n, g]) => { const net = 1000 * (1 - g / 100); const fee = net * 0.03; return `<tr><td><b>${n}</b></td><td class="num">${brl(1000 - net)}</td><td class="num">${brl(fee)}</td><td class="num"><b>${brl(net - fee)}</b></td></tr>`; }).join('')}
          </tbody></table></div>
          <p class="muted" style="font-size:12px;margin-top:10px">Taxas de pagamento de exemplo. Em breve: planos com ferramentas extras para quem quer ir além.</p></div>
      </div></section>
    <section class="section" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:20px;align-items:start">
      <div class="faq"><h2 style="font-size:23px;margin-bottom:16px">Perguntas frequentes</h2>
        <details open><summary>Quando recebo o dinheiro?</summary><p>O valor fica protegido e é repassado na sua conta Pix em até 2 dias úteis após a confirmação do envio.</p></details>
        <details><summary>Como a taxa de 3% é calculada?</summary><p>Quando o comprador paga, a operadora tira a taxa da forma de pagamento (Pix, débito ou crédito). Do valor que sobra, 3% ficam com o BrásDireto e o resto vai para você.</p></details>
        <details><summary>Preciso ter CNPJ?</summary><p>Sim. Aceitamos CNPJ ou MEI, e conferimos o endereço físico da loja no Brás.</p></details>
        <details><summary>Quem leva o pedido até a excursão?</summary><p>Nossa equipe recolhe na sua loja e consolida com as outras lojas do mesmo pedido.</p></details>
        <details><summary>Posso definir pedido mínimo?</summary><p>Pode. Você define o mínimo por loja e o mínimo de peças por produto.</p></details>
      </div>
      <form class="panel" id="vform" data-form="seller" novalidate style="padding:24px"><h3>Cadastre sua loja</h3><p>Nossa equipe valida em até 24h.</p>
        ${field('store', 'Nome da loja', '', 'Ex.: Casa Lume Moda', true)}
        <div class="fields2">${field('doc', 'CNPJ', '', '00.000.000/0000-00', true, 'data-mask="cnpj"')}${field('phone', 'WhatsApp', '', '(11) 9 0000-0000', true, 'data-mask="phone"')}</div>
        <div class="fields2">${field('street', 'Rua no Brás', '', 'Ex.: Rua Oriente', true)}<div class="field"><label for="f-seg">Segmento</label><select id="f-seg" name="seg">${CATEGORIES.map((c) => `<option>${c.name}</option>`).join('')}</select></div></div>
        <button class="btn btn-primary btn-block" style="height:48px">Enviar cadastro</button>
      </form>
    </section>
  </div></div>`;
}

const HOW_HTML = `<section class="how">
      <h2>Como funciona</h2>
      <div class="steps">
        <div><span class="n">01</span><b>Cadastre sua loja</b><p>Informe o CNPJ ou MEI e libere os preços de revenda.</p></div>
        <div><span class="n">02</span><b>Monte o pedido</b><p>Compre de várias lojas no mesmo carrinho e escolha a grade de cada peça.</p></div>
        <div><span class="n">03</span><b>Pague com Pix</b><p>O valor fica protegido até a loja separar e despachar seu pedido.</p></div>
        <div><span class="n">04</span><b>Receba tudo junto</b><p>Na sua excursão, por transportadora ou retirando no Brás.</p></div>
      </div>
    </section>`;

function howPage() {
  const how = HOW_HTML;
  return `<div class="page"><div class="wrap">${how}
  <section class="section"><div class="section-head"><h2>Formas de entrega</h2></div><div class="feats">${DELIVERY.map((d) => `<div class="feat"><span class="ic">${d.id === 'excursao' ? I.bus(18) : d.id === 'transportadora' ? I.truck(18) : I.store(18)}</span><b>${d.name} · ${d.price ? brl(d.price) : 'Grátis'}</b><p>${d.desc}</p></div>`).join('')}</div></section>
  <section class="section"><div class="section-head"><h2>Excursões parceiras</h2></div><div class="chips">${EXCURSIONS.slice(0, -1).map((e) => `<span class="chip">${I.bus(14)} ${e}</span>`).join('')}</div></section></div></div>`;
}

function notFound() { return `<div class="page"><div class="wrap"><div class="empty" style="max-width:560px;margin:30px auto"><div class="ic">${I.search(26)}</div><h3>Página não encontrada</h3><p>O link pode ter mudado.</p><a class="btn btn-dark" href="#/">Voltar ao início</a></div></div></div>`; }

/* ============ Drawer (mini carrinho) ============ */
function renderDrawer() {
  const T = cartTotals();
  $('#drawer').innerHTML = `<div class="dh"><h3>Meu pedido <span class="muted" style="font-weight:500;font-size:14px">· ${plural(T.pcs, 'peça', 'peças')}</span></h3><button class="x" data-a="closedrawer" aria-label="Fechar">${I.x()}</button></div>
    <div class="db">${T.gs.length ? T.gs.map((g) => `<div class="grp">${g.store.name} ${g.short ? `<span class="red" style="text-transform:none;letter-spacing:0">· faltam ${brl(g.short)}</span>` : `<span class="green" style="text-transform:none;letter-spacing:0">· mínimo ok</span>`}</div>
      ${g.lines.map((l) => `<div class="mini"><div class="thumb">${photo(l.p, 0, 160)}</div><div><b>${l.p.name}</b><small>${l.color} · ${gradeText(l.grade)}</small></div><div style="text-align:right"><b>${brl(l.total)}</b><button class="link" style="font-size:12px;color:var(--red)" data-a="rmline" data-k="${l.key}">Remover</button></div></div>`).join('')}`).join('')
      : `<div class="empty" style="border:0;padding:60px 0"><div class="ic">${I.bag(26)}</div><h3>Seu pedido está vazio</h3><p>Adicione peças de várias lojas.</p></div>`}</div>
    ${T.gs.length ? `<div class="df"><div class="sumrow" style="font-size:15px"><span>Subtotal</span><b>${brl(T.sub)}</b></div><a class="btn btn-primary btn-block" href="#/carrinho" data-a="closedrawer" style="margin-top:10px">Ver pedido e entrega</a></div>` : ''}`;
  markCached();
}

/* ============ Chat ============ */
function chatModal(stId, pid) {
  const st = store(stId); const p = pid ? product(pid) : null;
  S.ui.chat = { st, msgs: [['them', `Olá! Aqui é a ${st.name} 👋 Como posso ajudar?`]] };
  openModal(`<div class="mh"><div class="shead"><span class="avatar">${st.initials}</span><div><b>${st.name}</b><small class="green">● Online · responde ${st.response}</small></div></div><button class="x" data-a="close">${I.x()}</button></div>
    <div class="chatbox"><div class="chatmsgs" id="chatmsgs"></div>
    <div class="quick">${(p ? [`Tem ${p.sizes[p.sizes.length - 1]} em estoque?`, 'Qual o prazo de envio?', 'Faz desconto acima de 60?'] : ['Qual o prazo de envio?', 'Entrega na excursão?', 'Tem catálogo novo?']).map((q) => `<button data-a="quickmsg">${q}</button>`).join('')}</div>
    <form class="chatin" data-form="chat"><input name="m" placeholder="Escreva sua mensagem…" autocomplete="off"><button class="btn btn-primary" style="height:42px;padding:0 14px" aria-label="Enviar">${I.send(16)}</button></form></div>`, 460);
  drawChat();
}
function drawChat() { const el = $('#chatmsgs'); if (!el) return; el.innerHTML = S.ui.chat.msgs.map(([w, t]) => `<div class="msg ${w === 'me' ? 'me' : ''}">${t === '…' ? '<span class="typing"><i></i><i></i><i></i></span>' : esc(t)}</div>`).join(''); el.scrollTop = el.scrollHeight; }
function botReply(t) {
  const n = norm(t);
  if (/prazo|envio|despach|quando/.test(n)) return 'Separamos em até 1 dia útil e despachamos em até 2 dias úteis 📦';
  if (/estoque|tem |tamanho|gg|cor/.test(n)) return 'Temos sim! O estoque no site está atualizado agora. Pode montar a grade tranquilo.';
  if (/desconto|preco|valor|60|barato/.test(n)) return 'Acima de 60 peças já entra a melhor faixa. Pra 120+ consigo mais 5% — me chama aqui quando fechar.';
  if (/excurs|onibus|guia/.test(n)) return 'Entregamos em todas as excursões parceiras. É só informar guia e vaga no checkout 🚌';
  if (/catalog|novidade|colec/.test(n)) return 'Toda segunda sobe coleção nova! Segue a loja pra ser avisado.';
  return 'Perfeito! Já anotei aqui. Mais alguma dúvida?';
}
function sendChat(text, isSeller) {
  if (!text.trim()) return;
  if (isSeller) {
    const c = S.chats.find((x) => x.id === S.ui.dchat); c.msgs.push(['me', text]); save(); drawSellerChat();
    later(() => { c.msgs.push(['them', ['Obrigado! 🙏', 'Combinado então.', 'Perfeito, vou fechar o pedido agora.'][Math.floor(Math.random() * 3)]]); save(); drawSellerChat(); }, 1600);
    return;
  }
  S.ui.chat.msgs.push(['me', text]); S.ui.chat.msgs.push(['them', '…']); drawChat();
  later(() => { S.ui.chat.msgs.pop(); S.ui.chat.msgs.push(['them', botReply(text)]); drawChat(); }, 1300, 'modal');
}

/* ============ Painel da loja ============ */
const SELLER_ID = 'casa-lume';
function dashboard(route) {
  const tab = route.params[0] || 'visao';
  if (tab === 'mensagens') { S.ui.dchat ||= S.chats[0].id; const c = S.chats.find((x) => x.id === S.ui.dchat); if (c?.unread) { c.unread = 0; save(); } }
  const newCount = S.sOrders.filter((o) => o.status === 'novo').length;
  const nav = [['visao', 'Visão geral', I.dash(17)], ['pedidos', 'Pedidos', I.bag(17), newCount], ['produtos', 'Produtos', I.box(17)], ['mensagens', 'Mensagens', I.chat(17), S.chats.reduce((a, c) => a + c.unread, 0)], ['repasses', 'Repasses', I.cash(17)], ['config', 'Configurações', I.cog(17)]];
  const body = { visao: dVisao, pedidos: dPedidos, produtos: dProdutos, mensagens: dMensagens, repasses: dRepasses, config: dConfig }[tab] || dVisao;
  return `<div class="dash">
    <aside class="dside">
      <a class="logo" href="#/"><span class="logo-mark">${I.logoB().replace('#fff', '#0d1117')}</span><span>Brás<b>Direto</b></span></a>
      <div class="dstore">${S.sconf.logo ? `<span class="avatar"><img src="${S.sconf.logo}" alt=""></span>` : `<span class="avatar">${esc(S.sconf.name.split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase())}</span>`}<div><b>${esc(S.sconf.name)}</b><small>Loja verificada</small></div></div>
      <nav class="dnav">${nav.map(([k, n, ic, c]) => `<a href="#/painel/${k}" class="${tab === k ? 'on' : ''}">${ic} ${n}${c ? `<span class="n">${c}</span>` : ''}</a>`).join('')}</nav>
      <a class="back" href="#/">${I.back(15)} Voltar ao marketplace</a>
    </aside>
    <div>
      <nav class="mob-dnav">${nav.map(([k, n]) => `<a href="#/painel/${k}" class="${tab === k ? 'on' : ''}">${n}</a>`).join('')}<a href="#/">← Loja</a></nav>
      <main class="dmain">${body()}</main>
    </div>
  </div>`;
}
const greet = () => { const h = new Date().getHours(); return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'; };
const dtop = (title, acts = '') => `<div class="dtop"><div><small>Painel da loja · dados de exemplo</small><h1>${title}</h1></div><div class="acts">${acts}</div></div>`;
const statusLabel = { novo: 'Novo · pago', separando: 'Separando', enviado: 'Enviado', balcao: 'Venda balcão' };
const ORDER_TABS = [['todos', 'Todos'], ['novo', 'Novos'], ['separando', 'Separando'], ['enviado', 'Enviados'], ['balcao', 'Balcão']];
const itemProd = (o, i = 0) => (i === 0 && o.pid ? product(o.pid) : null) || allProducts().find((p) => norm(p.name).startsWith(norm(o.items[i][0])));
function orderThumb(o) {
  const p = itemProd(o);
  return `<div class="othumb">${p ? photo(p, 0, 160) : `<div class="ph">${I.box(18)}</div>`}${o.items.length > 1 ? `<span>+${o.items.length - 1}</span>` : ''}</div>`;
}
function ordersTable(list) {
  return `<div class="table-wrap"><table class="table otable"><thead><tr><th>Produto</th><th>Pedido</th><th>Comprador</th><th class="num">Peças</th><th class="num">Valor</th><th>Entrega</th><th>Status</th></tr></thead><tbody>
    ${list.length ? list.map((o) => `<tr data-a="sorder" data-id="${o.id}"><td>${orderThumb(o)}</td><td><b>#${o.id}</b><small>${o.date}</small></td><td>${esc(o.buyer)}<small>${esc(o.city)}</small></td><td class="num">${o.pcs}</td><td class="num"><b>${brl(o.value)}</b></td><td>${o.delivery}</td><td><span class="status ${o.status}">${statusLabel[o.status]}</span></td></tr>`).join('') : `<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Nenhum pedido aqui</td></tr>`}
  </tbody></table></div>`;
}
function dVisao() {
  const f = S.ui.dfilter || 'todos';
  const list = S.sOrders.filter((o) => f === 'todos' || o.status === f).slice(0, 7);
  const sep = S.sOrders.filter((o) => o.status !== 'enviado').length;
  const total = SALES_30D.reduce((a, b) => a + b, 0) + S.sOrders.filter((o) => o.mine).reduce((a, o) => a + o.value, 0);
  const max = Math.max(...SALES_30D);
  return `${dtop(`${greet()}, ${esc(S.sconf.name.split(' ').slice(0, 2).join(' ').replace(' Moda', ''))}`, `<a class="btn btn-ghost" href="#/loja/${SELLER_ID}" target="_blank" rel="noopener">${I.store(16)} Ver minha vitrine</a>`)}
    <div class="kpis">
      <div class="kpi"><small>Vendas no mês</small><b>${brl0(total)}</b><span class="up">+18% vs. mês anterior</span></div>
      <div class="kpi"><small>Pedidos</small><b>${89 + S.sOrders.length}</b><span>${sep} aguardando separação</span></div>
      <div class="kpi"><small>Ticket médio</small><b>R$ 503</b><span>14 peças por pedido</span></div>
      <div class="kpi"><small>A receber</small><b>${brl0(6140 + S.sOrders.filter((o) => o.mine).reduce((a, o) => a + o.value, 0))}</b><span>Próximo repasse sexta</span></div>
    </div>
    <div class="dgrid">
      <div style="display:flex;flex-direction:column;gap:16px;min-width:0">
        <div class="dcard"><div class="ch"><h3>Pedidos recentes</h3><div class="chips">${ORDER_TABS.map(([k, n]) => `<button class="chip ${f === k ? 'on' : ''}" data-a="dfilter" data-k="${k}">${n}</button>`).join('')}</div></div>${ordersTable(list)}</div>
        <div class="dcard"><div class="ch"><h3>Vendas nos últimos 30 dias</h3><span class="chart-tip" id="ctip">Passe o mouse nas barras</span></div><div class="cb">
          <svg class="chart" viewBox="0 0 600 200" preserveAspectRatio="none">${SALES_30D.map((v, i) => { const h = (v / max) * 165; return `<rect class="barr" data-v="${v}" data-d="${i}" x="${i * 20 + 3}" y="${180 - h}" width="14" height="${h}" rx="3"/>`; }).join('')}
          ${[0, 7, 14, 21, 29].map((i) => `<text x="${i * 20 + 10}" y="196" text-anchor="middle">${new Date(Date.now() - (29 - i) * 864e5).toLocaleDateString('pt-BR', { day: '2-digit', month: '2-digit' })}</text>`).join('')}</svg></div></div>
      </div>
      <div class="dcard"><div class="ch"><h3>Mais vendidos</h3></div><div class="cb bars">
        ${SELLER_TOP.map(([n, v]) => `<div class="b"><div class="t">${n}<span>${v} pç</span></div><div class="progress"><i style="width:${(v / SELLER_TOP[0][1]) * 100}%"></i></div></div>`).join('')}
        <div class="tipbox"><b>GG do vestido midi</b> está com 12 peças. Reponha antes do fim de semana.</div>
        <button class="btn btn-ghost btn-block btn-sm" style="margin-top:12px" data-a="restock">Repor estoque do GG (+60)</button>
      </div></div>
    </div>`;
}
function dPedidos() {
  const f = S.ui.dfilter || 'todos';
  return `${dtop('Pedidos', `<button class="btn btn-primary" data-a="sale">${I.cash(16)} Lançar venda da loja</button>`)}<div class="dcard"><div class="ch"><div class="chips">${ORDER_TABS.map(([k, n]) => `<button class="chip ${f === k ? 'on' : ''}" data-a="dfilter" data-k="${k}">${n} <span class="muted">${k === 'todos' ? S.sOrders.length : S.sOrders.filter((o) => o.status === k).length}</span></button>`).join('')}</div><span class="muted" style="font-size:12.5px">Clique em um pedido para ver detalhes</span></div>${ordersTable(S.sOrders.filter((o) => f === 'todos' || o.status === f))}</div>`;
}
function dProdutos() {
  const ps = sellerProducts();
  return `${dtop('Produtos', `<button class="btn btn-primary" data-a="newprod">${I.plus(16)} Cadastrar produto</button>`)}
    <div class="dcard"><div class="ch"><span class="muted" style="font-size:12.5px">Clique no produto para editar. O estoque baixa sozinho nas vendas online e nas vendas lançadas da loja física.</span></div><div class="table-wrap"><table class="table prodtable"><thead><tr><th>Produto</th><th class="num">Preço</th><th>Grade</th><th class="num">Estoque</th><th class="num">Vendidos</th><th>Ativo</th><th></th></tr></thead><tbody>
    ${ps.length ? ps.map((p) => { const st = p.stock.reduce((a, b) => a + b, 0); return `<tr data-a="editprod" data-id="${p.id}"><td><div class="prodcell"><div class="thumb">${photo(p, 0, 120)}</div><div><b>${esc(p.name)}</b><small>Ref. ${p.ref} · ${esc(p.type || '')}</small></div></div></td><td class="num">${brl(p.tiers[0][1])}${p.was ? ` <s class="muted" style="font-weight:400">${brl(p.was)}</s>` : ''}<small>${brl(p.tiers[p.tiers.length - 1][1])} na maior faixa</small></td><td>${p.sizes.join(', ')}</td><td class="num">${st}${!st ? '<small style="color:var(--red);font-weight:700">Esgotado</small>' : p.stock.some((x) => x < 20) ? `<small style="color:var(--amber)">${p.sizes.filter((x, i) => p.stock[i] < 20).join(', ')} acabando</small>` : ''}</td><td class="num">${p.sold}</td><td><button class="switch ${S.inactive.includes(p.id) ? '' : 'on'}" data-a="toggleprod" data-id="${p.id}" aria-label="Ativar/desativar"></button></td>
      <td><div class="rowacts"><button class="btn btn-ghost btn-sm" data-a="sale" data-id="${p.id}" ${st ? '' : 'disabled'}>${I.cash(14)} Vender</button><button class="iconb" data-a="editprod" data-id="${p.id}" title="Editar" aria-label="Editar ${esc(p.name)}">${I.edit(15)}</button><button class="iconb del" data-a="delprod" data-id="${p.id}" title="Excluir" aria-label="Excluir ${esc(p.name)}">${I.trash(15)}</button></div></td></tr>`; }).join('') : `<tr><td colspan="7" class="muted" style="text-align:center;padding:30px">Nenhum produto. Cadastre o primeiro.</td></tr>`}
    </tbody></table></div></div>`;
}
function dMensagens() {
  S.ui.dchat ||= S.chats[0].id;
  return `${dtop('Mensagens')}<div class="infobox">${I.chat(16)}<div><b>Conversas com compradores.</b> Quando um lojista clica em <b>Conversar com a loja</b> no produto ou na sua vitrine, a mensagem cai aqui. Use para tirar dúvida de tamanho, cor, estoque e prazo de envio.</div></div><div class="dcard chatlayout">
    <div class="chatlist">${S.chats.map((c) => `<button class="${S.ui.dchat === c.id ? 'on' : ''}" data-a="dchat" data-id="${c.id}"><span class="avatar" style="width:36px;height:36px;font-size:12px">${c.name.split(' ').map((w) => w[0]).slice(0, 2).join('')}</span><span style="min-width:0"><b>${c.name}</b><small>${esc(c.msgs[c.msgs.length - 1][1])}</small></span>${c.unread ? `<span class="n">${c.unread}</span>` : ''}</button>`).join('')}</div>
    <div class="chatpane"><div class="ch" style="border-bottom:1px solid var(--line)" id="dchathead"></div><div class="chatmsgs" id="dchatmsgs"></div>
      <div class="quick">${['Temos sim! 😊', 'Despachamos amanhã.', 'Te mando as fotos agora.'].map((q) => `<button data-a="squick">${q}</button>`).join('')}</div>
      <form class="chatin" data-form="schat"><input name="m" placeholder="Responder…" autocomplete="off"><button class="btn btn-primary" style="height:42px;padding:0 14px">${I.send(16)}</button></form></div>
  </div>`;
}
dashboard.mount = () => {
  if ((S.route.params[0] || 'visao') === 'mensagens') { const c = S.chats.find((x) => x.id === S.ui.dchat); if (c?.unread) { c.unread = 0; save(); } fitChat(); drawSellerChat(); }
};
// Chat da loja ocupa a altura da tela, sem rolar a página
function fitChat() {
  const el = $('.chatlayout'); if (!el) return;
  if (innerWidth <= 900) { el.style.height = ''; return; }
  el.style.height = Math.max(420, innerHeight - el.getBoundingClientRect().top - scrollY - 26) + 'px';
}
addEventListener('resize', fitChat);
function drawSellerChat() {
  const c = S.chats.find((x) => x.id === S.ui.dchat); const h = $('#dchathead'); const el = $('#dchatmsgs'); if (!c || !el) return;
  h.innerHTML = `<div><b>${c.name}</b><div class="muted" style="font-size:12px">${c.city}</div></div>`;
  el.innerHTML = c.msgs.map(([w, t]) => `<div class="msg ${w === 'me' ? 'me' : ''}">${esc(t)}</div>`).join(''); el.scrollTop = el.scrollHeight;
}
function dRepasses() {
  return `${dtop('Repasses')}<div class="infobox">${I.cash(16)}<div><b>Repasse é o dinheiro das vendas online indo para a sua conta.</b> O comprador paga por Pix ao BrásDireto e o valor fica guardado até você enviar o pedido. Toda sexta transferimos para sua chave Pix o total dos pedidos enviados, já sem a taxa da forma de pagamento e a comissão de 3%. Vendas do balcão não passam por aqui.</div></div><div class="kpis" style="grid-template-columns:repeat(3,1fr)"><div class="kpi"><small>Saldo a receber</small><b>${brl(6140 + S.sOrders.filter((o) => o.mine).reduce((a, o) => a + o.value, 0))}</b><span>Próximo repasse sexta</span></div><div class="kpi"><small>Recebido no mês</small><b>${brl(33775.40)}</b><span class="up">3 repasses</span></div><div class="kpi"><small>Conta Pix</small><b style="font-size:16px;margin-top:10px">${esc(S.sconf.pix)}</b><span>Titular verificado</span></div></div>
    <div class="dcard"><div class="ch"><h3>Histórico</h3></div><div class="table-wrap"><table class="table"><thead><tr><th>Data</th><th>Pedidos</th><th class="num">Vendas</th><th class="num">Taxa pagamento</th><th class="num">BrásDireto 3%</th><th class="num">Você recebe</th><th>Status</th></tr></thead><tbody>${PAYOUTS.map((p) => { const net = p.value / 0.97; const g = net / 0.985; return `<tr><td><b>${p.date}</b></td><td>${p.orders} pedidos</td><td class="num">${brl(g)}</td><td class="num" style="color:var(--red)">- ${brl(g - net)}</td><td class="num" style="color:var(--red)">- ${brl(net - p.value)}</td><td class="num"><b>${brl(p.value)}</b></td><td><span class="status ${p.status === 'Pago' ? 'enviado' : 'novo'}">${p.status}</span></td></tr>`; }).join('')}</tbody></table></div></div>`;
}
function dConfig() {
  const c = S.sconf; const ini = (c.name || 'L').split(' ').map((w) => w[0]).slice(0, 2).join('').toUpperCase();
  const F = (n, label, req, ph = '', attrs = '') => field(n, label, c[n] ?? '', ph, req, attrs);
  const sel = (n, label, opts) => `<div class="field"><label for="f-${n}">${label}</label><select id="f-${n}" name="${n}">${opts.map((o) => `<option ${c[n] === o ? 'selected' : ''}>${o}</option>`).join('')}</select></div>`;
  return `${dtop('Configurações da loja')}
  <form class="cfg" data-form="sconf" novalidate>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">1</span><div><h3>Identidade da loja</h3><p>É assim que os compradores veem você no marketplace.</p></div></div>
      <div class="logo-row"><label class="logo-up" id="logoprev">${c.logo ? `<img src="${c.logo}" alt="Logo">` : `<span class="avatar lg">${esc(ini)}</span>`}<input type="file" accept="image/*" data-in="logo" aria-label="Logo da loja"></label>
        <div><b>Logo da loja</b><p class="muted" style="font-size:12.5px;margin:2px 0 8px">Quadrada, mínimo 400×400 px. PNG ou JPG.</p><span class="btn btn-ghost btn-sm" style="pointer-events:none">${I.upload(14)} Trocar logo</span></div></div>
      <div class="fields2">${F('name', 'Nome da loja (fantasia)', true)}${sel('segment', 'Segmento principal', ['Feminino', 'Masculino', 'Infantil', 'Plus size', 'Jeans', 'Fitness', 'Moda praia', 'Calçados', 'Acessórios', 'Variado'])}</div>
      ${F('insta', 'Instagram', false, '@sualoja')}
      <div class="field"><label for="f-about">Sobre a loja</label><textarea id="f-about" name="about" placeholder="Conte o que a loja vende, há quanto tempo está no Brás…">${esc(c.about || '')}</textarea></div>
    </section>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">2</span><div><h3>Dados da empresa</h3><p>Usados na nota fiscal e na verificação da loja.</p></div></div>
      ${F('legal', 'Razão social', true, 'Ex.: Casa Lume Confecções Ltda')}
      <div class="fields2">${F('cnpj', 'CNPJ', true, '00.000.000/0000-00', 'data-mask="cnpj" inputmode="numeric"')}${F('ie', 'Inscrição estadual', false, 'Ou "Isento"')}</div>
      ${sel('regime', 'Regime tributário', ['MEI', 'Simples Nacional', 'Lucro presumido', 'Lucro real'])}
    </section>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">3</span><div><h3>Responsável</h3><p>Dono ou sócio que responde pela loja.</p></div></div>
      <div class="fields2">${F('owner', 'Nome completo', true)}${F('cpf', 'CPF', true, '000.000.000-00', 'data-mask="cpf" inputmode="numeric"')}
        ${F('phone', 'Celular / WhatsApp', true, '(11) 9 0000-0000', 'data-mask="phone" inputmode="tel"')}${F('email', 'E-mail', true, 'voce@sualoja.com.br', 'type="email"')}</div>
    </section>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">4</span><div><h3>Endereço da loja física</h3><p>Digite o CEP que o resto se preenche.</p></div></div>
      <div class="fields-cep">${F('cep', 'CEP', true, '00000-000', 'data-mask="cep" data-cep="1" inputmode="numeric"')}${F('street', 'Rua', true)}${F('number', 'Número', true)}</div>
      <div class="fields2">${F('comp', 'Complemento', false, 'Box, galeria, andar')}${F('district', 'Bairro', true)}</div>
      <div class="fields-city">${F('city', 'Cidade', true)}${F('uf', 'UF', true, 'SP', 'maxlength="2" style="text-transform:uppercase"')}</div>
    </section>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">5</span><div><h3>Atendimento e vendas</h3><p>Regras que aparecem na sua vitrine.</p></div></div>
      <div class="fields2">${F('tel', 'Telefone fixo', false, '(11) 3333-0000', 'data-mask="phone" inputmode="tel"')}${F('hours', 'Horário de atendimento', true, 'Seg a sáb · 7h às 17h')}
        ${F('min', 'Pedido mínimo (R$)', true, '300', 'inputmode="numeric"')}${sel('ship', 'Prazo para despachar', ['No mesmo dia', 'Até 1 dia útil', 'Até 2 dias úteis', 'Até 3 dias úteis'])}</div>
    </section>
    <section class="dcard cfgsec"><div class="cfgh"><span class="n">6</span><div><h3>Recebimento</h3><p>Conta que recebe os repasses das vendas online. Precisa ser do mesmo CNPJ ou CPF do responsável.</p></div></div>
      <div class="fields2">${sel('pixType', 'Tipo de chave Pix', ['CNPJ', 'CPF', 'E-mail', 'Celular', 'Chave aleatória'])}${F('pix', 'Chave Pix', true)}
        ${F('bank', 'Banco', false, 'Ex.: Itaú')}${F('holder', 'Titular da conta', true)}</div>
    </section>
    <div class="cfgsave"><span class="muted">Dados de exemplo. Nada é enviado de verdade.</span><button class="btn btn-primary">Salvar alterações</button></div>
  </form>`;
}
function sellerOrderModal(id) {
  const o = S.sOrders.find((x) => String(x.id) === String(id)); if (!o) return;
  const next = { novo: ['separando', 'Começar separação'], separando: ['enviado', 'Marcar como enviado'] }[o.status];
  openModal(`<div class="mh"><h3>Pedido #${o.id}</h3><button class="x" data-a="close">${I.x()}</button></div>
    <div class="mb"><div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px"><div><b>${esc(o.buyer)}</b><div class="muted" style="font-size:13px">${esc(o.city)} · ${o.delivery}</div></div><span class="status ${o.status}">${statusLabel[o.status]}</span></div>
      ${o.items.map(([n, c, g], i) => { const p = itemProd(o, i); return `<div class="oline">${p ? `<div class="othumb">${photo(p, 0, 160)}</div>` : ''}<div><b>${esc(n)}</b>${c && c !== '—' ? ` · ${esc(c)}` : ''}<div class="muted">Grade: ${g}</div></div></div>`; }).join('')}
      <div class="sumrow" style="margin-top:12px"><span>${o.pcs} peças</span><b>${brl(o.value)}</b></div>
      <div class="note">${I.shield(14)} ${o.status === 'balcao' ? 'Venda feita na loja física. Estoque já baixado. Não entra no repasse.' : 'Pagamento confirmado. Repasse liberado após o envio.'}</div></div>
    <div class="mf"><button class="btn btn-ghost" data-a="close">Fechar</button>${next ? `<button class="btn btn-primary" data-a="advance" data-id="${o.id}">${next[1]}</button>` : `<span class="green" style="font-weight:700;align-self:center">${I.check(14)} ${o.status === 'balcao' ? 'Venda concluída' : 'Enviado'}</span>`}</div>`);
}
/* ---- Produtos do lojista: cadastro, edição, exclusão e venda no balcão ---- */
const sellerProducts = () => allProducts().filter((p) => p.store === SELLER_ID && !S.deleted.includes(p.id));
const SYS_OPTS = [['letras', 'Letras (PP ao XG)'], ['jeans', 'Numeração de roupa (34 ao 50)'], ['plus', 'Plus size (G1 ao G4)'], ['infantil', 'Infantil (RN ao 16)'], ['calcados', 'Calçado adulto (33 ao 44)'], ['calcados-inf', 'Calçado infantil (18 ao 33)'], ['unico', 'Tamanho único']];
const iconFor = (dept, type = '') => {
  const t = norm(type);
  if (dept === 'calcados') return /sandal|chinel|rasteir/.test(t) ? 'sandal' : 'shoe';
  if (dept === 'moda-praia') return /saida/.test(t) ? 'dress' : 'bikini';
  if (dept === 'acessorios') return /oculos/.test(t) ? 'glasses' : 'bag';
  if (/vestid|macac/.test(t)) return 'dress'; if (/saia/.test(t)) return 'skirt'; if (/calca|legging/.test(t) || dept === 'jeans') return /jaquet/.test(t) ? 'jacket' : /bermud|short/.test(t) ? 'shorts' : 'pants';
  if (/jaquet|casac|moleto/.test(t)) return 'jacket'; if (/bermud|short/.test(t)) return 'shorts'; if (/conjunt/.test(t) || dept === 'fitness') return 'set'; if (/camisa|polo/.test(t)) return 'shirt'; if (/body/.test(t)) return 'body';
  return 'tee';
};
function persistProd(p) {
  if (!S.custom.includes(p)) {
    const keep = ['name', 'pub', 'dept', 'type', 'sub', 'cats', 'icon', 'tiers', 'sizes', 'stock', 'sys', 'desc', 'was', 'photoData', 'sold'];
    S.edits[p.id] = Object.fromEntries(keep.map((k) => [k, p[k] ?? null]));
  }
  save();
}
function sizeBlock(sys, p) {
  const list = SIZE_SYS[sys].order.filter((s) => sys !== 'calcados' || !s.includes('/') || p?.sizes.includes(s));
  return `<div class="szedit">${list.map((s) => { const i = p && p.sizeSys === sys ? p.sizes.indexOf(s) : -1; const on = p ? i >= 0 : (sys === 'letras' ? ['P', 'M', 'G', 'GG'].includes(s) : sys === 'unico' || ['36', '38', '40', '42'].includes(s)); return `<label class="szed"><input type="checkbox" name="sz" value="${s}" ${on ? 'checked' : ''}><b>${s}</b><input class="stq" name="st:${s}" value="${i >= 0 ? p.stock[i] : 50}" inputmode="numeric" aria-label="Estoque do ${s}"></label>`; }).join('')}</div><p class="muted" style="font-size:12px;margin-top:6px">Marque os tamanhos que você vende e informe o estoque de cada um.</p>`;
}
function productModal(id) {
  const p = id ? product(id) : null; S.ui.upload = null;
  S.ui.pm = { id: p?.id || null, sys: p?.sizeSys || 'letras' };
  const types = [...new Set(allProducts().map((x) => x.type).filter(Boolean))].sort();
  const src = p ? (p.photoData || (p.photos?.length ? img(p.photos[0], 400) : '')) : '';
  openModal(`<div class="mh"><h3>${p ? 'Editar produto' : 'Cadastrar produto'}</h3><button class="x" data-a="close">${I.x()}</button></div>
    <form class="mb" data-form="prod" novalidate>
      <div class="pm-top">
        <label class="upload pm-photo" id="upl">${src ? `<img src="${src}" alt="">` : `${I.upload()}<div style="margin-top:6px"><b>Enviar foto</b></div><small>JPG ou PNG</small>`}<input type="file" accept="image/*" data-in="upload" aria-label="Foto do produto"></label>
        <div style="min-width:0">${field('name', 'Nome do produto', p?.name || '', 'Ex.: Vestido longo estampado', true)}
          <div class="field"><label>Para quem</label><div class="chips">${PUBLICS.map(([k, n]) => `<label class="chip"><input type="checkbox" name="pub" value="${k}" ${(p ? p.pub.includes(k) : k === 'feminino') ? 'checked' : ''} style="accent-color:var(--blue)"> ${n}</label>`).join('')}</div></div></div>
      </div>
      <div class="fields2"><div class="field"><label for="f-dept">Departamento</label><select id="f-dept" name="dept">${DEPTS.map(([k, n]) => `<option value="${k}" ${p?.dept === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div>
        ${field('type', 'Tipo', p?.type || '', 'Ex.: Vestidos, Tênis, Bolsas', true, 'list="typelist"')}<datalist id="typelist">${types.map((t) => `<option value="${esc(t)}">`).join('')}</datalist>
        ${field('price', 'Preço por peça (R$)', p ? p.tiers[0][1].toFixed(2).replace('.', ',') : '', '39,90', true, 'inputmode="decimal"')}${field('was', 'Preço antes (opcional)', p?.was ? p.was.toFixed(2).replace('.', ',') : '', 'Preencha para mostrar desconto', false, 'inputmode="decimal"')}
        ${field('min', 'Mínimo de peças', p ? minQty(p) : '6', '6', true, 'inputmode="numeric"')}
        <div class="field"><label for="f-sys">Tipo de grade</label><select id="f-sys" name="sys" data-in="psys">${SYS_OPTS.map(([k, n]) => `<option value="${k}" ${S.ui.pm.sys === k ? 'selected' : ''}>${n}</option>`).join('')}</select></div></div>
      <div class="field"><label>Tamanhos e estoque</label><div id="szblock">${sizeBlock(S.ui.pm.sys, p)}</div></div>
      <div class="field"><label for="f-desc">Descrição</label><textarea id="f-desc" name="desc" placeholder="Tecido, caimento, medidas…">${esc(p?.desc || '')}</textarea></div>
      <p class="muted" style="font-size:12.5px;margin-bottom:14px">Acima de 24 e de 60 peças o preço cai 10% e 18% automaticamente.</p>
      <div class="pm-actions">${p ? `<button type="button" class="btn btn-ghost danger" data-a="delprod" data-id="${p.id}">${I.trash(15)} Excluir</button>` : '<span></span>'}<button class="btn btn-primary">${p ? 'Salvar alterações' : 'Publicar no marketplace'}</button></div>
    </form>`, 640);
}
function delProdModal(id) {
  const p = product(id);
  openModal(`<div class="mh"><h3>Excluir produto?</h3><button class="x" data-a="close">${I.x()}</button></div>
    <div class="mb"><div class="prodcell" style="margin-bottom:14px"><div class="thumb" style="width:56px;height:56px;border-radius:10px;overflow:hidden;position:relative">${photo(p, 0, 160)}</div><div><b>${esc(p.name)}</b><small class="muted" style="display:block">Ref. ${p.ref} · ${p.stock.reduce((a, b) => a + b, 0)} peças em estoque</small></div></div>
      <p class="muted" style="font-size:14px">O produto sai da vitrine e do seu painel. Pedidos já feitos não mudam.</p>
      <div class="tipbox">Vai voltar a ter? Use o botão <b>Ativo</b> para pausar em vez de excluir.</div></div>
    <div class="mf"><button class="btn btn-ghost" data-a="close">Cancelar</button><button class="btn btn-danger" data-a="delprodok" data-id="${p.id}">Excluir produto</button></div>`, 480);
}
function saleBlock(p) {
  const g = S.ui.sale.grade;
  return `<div class="salegrid">${p.sizes.map((s, i) => `<label class="salecell ${p.stock[i] ? '' : 'out'}"><b>${s}</b><input data-in="saleq" data-s="${s}" name="q:${s}" value="${g[s] || ''}" placeholder="0" inputmode="numeric" ${p.stock[i] ? '' : 'disabled'}><small>${p.stock[i] ? `${p.stock[i]} em estoque` : 'Esgotado'}</small></label>`).join('')}</div>`;
}
function saleTotals() {
  const sl = S.ui.sale; const p = product(sl.pid); const q = qtyOf(sl.grade);
  if (!sl.manual) { const pr = $('#f-sprice'); if (pr) pr.value = String(unitPrice(p, Math.max(q, 1)).toFixed(2)).replace('.', ','); }
  const u = pnum($('#f-sprice')?.value) || 0;
  const t = $('#saletot'); if (t) t.innerHTML = `<span>${plural(q, 'peça', 'peças')}</span><b>${brl(q * u)}</b>`;
  const b = $('#salebtn'); if (b) b.disabled = !q;
}
function saleModal(pid) {
  const ps = sellerProducts(); const p = product(pid) || ps[0];
  S.ui.sale = { pid: p.id, grade: {}, manual: false };
  openModal(`<div class="mh"><h3>Lançar venda da loja física</h3><button class="x" data-a="close">${I.x()}</button></div>
    <form class="mb" data-form="sale" novalidate>
      <p class="muted" style="font-size:13.5px;margin-bottom:14px">Vendeu no balcão? Lance aqui. O estoque baixa na hora e a venda entra no seu relatório.</p>
      <div class="field"><label for="f-spid">Produto</label><select id="f-spid" name="pid" data-in="salep">${ps.map((x) => `<option value="${x.id}" ${x.id === p.id ? 'selected' : ''}>${esc(x.name)} · Ref. ${x.ref}</option>`).join('')}</select></div>
      <div class="field"><label>Quantidade por tamanho</label><div id="saleblock">${saleBlock(p)}</div></div>
      <div class="fields2">${field('sprice', 'Preço por peça (R$)', '', '', true, 'inputmode="decimal" data-in="saleprice"')}
        <div class="field"><label for="f-spay">Pagamento</label><select id="f-spay" name="pay">${['Dinheiro', 'Pix', 'Cartão de débito', 'Cartão de crédito', 'Fiado / a prazo'].map((x) => `<option>${x}</option>`).join('')}</select></div></div>
      ${field('buyer', 'Cliente (opcional)', '', 'Ex.: Loja Bella, Dona Maria', false)}
      <div class="sumrow saletot" id="saletot"></div>
      <button class="btn btn-primary btn-block" id="salebtn" disabled>${I.check(15)} Lançar venda</button>
    </form>`, 560);
  saleTotals();
}
function lookupCep(v) {
  const cep = v.replace(/\D/g, ''); if (cep.length !== 8) return;
  const fill = (r) => { [['street', r.logradouro], ['district', r.bairro], ['city', r.localidade], ['uf', r.uf]].forEach(([k, x]) => { const el = $('#f-' + k); if (el && x) { el.value = x; el.closest('.field')?.classList.remove('invalid'); } }); $('#f-number')?.focus(); };
  const local = { '03008': ['Rua Maria Marcolina'], '03012': ['Rua Oriente'], '03013': ['Rua Silva Teles'], '03016': ['Rua Tiers'], '03030': ['Rua Bresser'], '03011': ['Rua Miller'] }[cep.slice(0, 5)];
  const off = () => fill({ logradouro: local?.[0] || '', bairro: 'Brás', localidade: 'São Paulo', uf: 'SP' });
  const ctl = new AbortController(); setTimeout(() => ctl.abort(), 3500);
  fetch(`https://viacep.com.br/ws/${cep}/json/`, { signal: ctl.signal }).then((r) => r.json()).then((r) => (r.erro ? (cep.startsWith('030') ? off() : toast('CEP não encontrado')) : fill(r))).catch(() => cep.startsWith('030') && off());
}

/* ============ Router ============ */
const ROUTES = [
  [/^$/, 'home', home], [/^c\/([\w-]+)$/, 'cat', listing], [/^busca$/, 'busca', listing], [/^ofertas$/, 'ofertas', listing], [/^mais-vendidos$/, 'mais', listing], [/^descontos$/, 'descontos', listing], [/^conta$/, 'conta', accountPage],
  [/^p\/([\w-]+)$/, 'produto', pdp], [/^loja\/([\w-]+)$/, 'loja', storePage], [/^lojas$/, 'lojas', storesPage],
  [/^carrinho$/, 'carrinho', cartPage], [/^entrega$/, 'entrega', shipPage], [/^pagamento$/, 'pagamento', payPage], [/^sucesso\/(\d+)$/, 'sucesso', successPage],
  [/^pedidos$/, 'pedidos', ordersPage], [/^entrar$/, 'entrar', authPage], [/^vender$/, 'vender', sellPage], [/^como-funciona$/, 'como', howPage],
  [/^painel(?:\/(\w+))?$/, 'painel', dashboard],
];
function parse() {
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')); const [path, qs = ''] = h.split('?');
  const query = Object.fromEntries(new URLSearchParams(qs));
  for (const [re, name, fn] of ROUTES) { const m = path.match(re); if (m) return { name, fn, params: m.slice(1), query }; }
  return { name: '404', fn: notFound, params: [], query };
}
function render() {
  const r = parse(); const prev = S.route; S.route = r;
  clearTimers('page');
  const bare = ['carrinho', 'entrega', 'pagamento', 'sucesso', 'painel'].includes(r.name);
  const html = r.fn(r);
  if (!html && r.name !== 'home') return; // redirecionou
  const glass = ['busca', 'cat', 'ofertas', 'mais', 'descontos', 'loja', 'home'].includes(r.name);
  document.body.classList.toggle('glassy', glass);
  $('#app').innerHTML = bare ? `<main>${html}</main>` : `${header(r)}<main>${html}</main>${footer()}`;
  r.fn.mount?.(r);
  markCached();
  const samePage = prev && prev.name === r.name && prev.params.join() === r.params.join() && prev.query.q === r.query.q;
  if (!samePage) window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' });
  document.title = { home: 'BrásDireto · O Brás inteiro dentro da sua loja', produto: `${product(r.params[0])?.name || 'Produto'} · BrásDireto`, carrinho: 'Meu pedido · BrásDireto', painel: 'Painel da loja · BrásDireto' }[r.name] || 'BrásDireto';
}
window.addEventListener('hashchange', () => { closeDrawer(); closeModal(); render(); });

/* ============ Ações ============ */
const A = {
  drawer: openDrawer, closedrawer: closeDrawer, close: closeModal,
  fav: (el) => { const id = el.dataset.id; const i = S.favs.indexOf(id); if (i >= 0) S.favs.splice(i, 1); else S.favs.push(id); el.classList.toggle('on'); save(); toast(i >= 0 ? 'Removido dos favoritos' : 'Salvo nos favoritos'); },
  quick: (el) => quickModal(product(el.dataset.id)),
  homecat: (el) => { S.ui.homeCat = el.dataset.k; $$('[data-a=homecat]').forEach((b) => b.classList.toggle('on', b === el)); const k = el.dataset.k; $('#bestgrid').innerHTML = products().filter((p) => k === 'todos' || p.cats.includes(k)).sort((a, b) => b.sold - a.sold).slice(0, 10).map((p) => pcard(p)).join(''); markCached(); },
  step: (el) => { const g = S.ui[el.dataset.ctx]; const p = product(g.pid); const s = el.dataset.s; const max = p.stock[p.sizes.indexOf(s)]; g.grade[s] = Math.max(0, Math.min(max, (g.grade[s] || 0) + +el.dataset.d)); refreshGrade(el.dataset.ctx); },
  closed: (el) => { const g = S.ui[el.dataset.ctx]; const p = product(g.pid); p.sizes.forEach((s) => (g.grade[s] = 1)); refreshGrade(el.dataset.ctx); },
  double: (el) => { const g = S.ui[el.dataset.ctx]; const p = product(g.pid); p.sizes.forEach((s, i) => (g.grade[s] = Math.min(p.stock[i], (g.grade[s] || 0) + 1))); refreshGrade(el.dataset.ctx); },
  clear: (el) => { const g = S.ui[el.dataset.ctx]; Object.keys(g.grade).forEach((s) => (g.grade[s] = 0)); refreshGrade(el.dataset.ctx); },
  color: (el) => { const ctx = el.dataset.ctx; S.ui[ctx].color = el.dataset.c; $$(`[data-a=color][data-ctx=${ctx}]`).forEach((b) => b.classList.toggle('on', b.dataset.c === el.dataset.c && b.classList.contains('swatch'))); const cn = el.closest('.buybox, .mb')?.querySelector('.colorname span'); if (cn) cn.textContent = el.dataset.c; },
  add: (el) => addToCart(el.dataset.ctx),
  pimg: (el) => { const p = product(S.ui.pdp.pid); S.ui.pdp.img = +el.dataset.i; $$('[data-a=pimg]').forEach((b) => b.classList.toggle('on', b === el)); const m = $('#mainimg'); m.querySelector('.ph').outerHTML = photo(p, +el.dataset.i, 1100); m.classList.remove('zoom'); markCached(); },
  zoom: (el, e) => { el.classList.toggle('zoom'); const im = el.querySelector('img'); if (im && el.classList.contains('zoom')) { const r = el.getBoundingClientRect(); im.style.transformOrigin = `${((e.clientX - r.left) / r.width) * 100}% ${((e.clientY - r.top) / r.height) * 100}%`; } },
  chat: (el) => chatModal(el.dataset.store, el.dataset.pid),
  quickmsg: (el) => sendChat(el.textContent),
  follow: (el) => { el.textContent = el.textContent === 'Seguindo ✓' ? 'Seguir loja' : 'Seguindo ✓'; toast('Você será avisado das novidades da loja'); },
  deliv: (el) => { const f = $('form[data-form=ship]'); if (f) S.ship = { ...S.ship, ...formData(f) }; S.delivery = el.dataset.id; save(); render(); },
  rmline: (el) => { S.cart = S.cart.filter((l) => l.key !== el.dataset.k); save(); updateBadge(); toast('Item removido do pedido'); if ($('#drawer').classList.contains('open')) renderDrawer(); if (S.route.name === 'carrinho') render(); },
  editline: (el) => { const l = S.cart.find((x) => x.key === el.dataset.k); quickModal(product(l.pid), l); },
  dropshort: () => { const T = cartTotals(); const ids = T.short.map((g) => g.store.id); S.cart = S.cart.filter((l) => !ids.includes(product(l.pid).store)); save(); updateBadge(); toast(`${plural(ids.length, 'loja removida', 'lojas removidas')} do pedido`); render(); },
  'go-entrega': () => { S.buy = null; save(); location.hash = '#/entrega'; },
  buy: (el) => quickModal(product(el.dataset.id), null, 'buy'),
  buynow: (el) => { const g = S.ui[el.dataset.ctx]; S.buy = { lines: [{ key: uid(), pid: g.pid, color: g.color, grade: cleanGrade(g.grade) }] }; S.ui.pix = null; save(); closeModal(); location.hash = '#/entrega'; },
  buytocart: () => { for (const l of S.buy.lines) S.cart.push({ ...l, key: uid() }); S.buy = null; save(); toast('Movido para o carrinho'); location.hash = '#/carrinho'; },
  cartadd: (el) => {
    const p = product(el.dataset.id); const grade = cleanGrade(spread(p, minQty(p))); const color = p.colors[0].name;
    const ex = S.cart.find((l) => l.pid === p.id && l.color === color);
    if (ex) for (const [k, v] of Object.entries(grade)) ex.grade[k] = (ex.grade[k] || 0) + v; else S.cart.push({ key: uid(), pid: p.id, color, grade });
    save(); updateBadge(); el.classList.add('done'); el.innerHTML = I.check(18);
    setTimeout(() => { el.classList.remove('done'); el.innerHTML = I.cartPlus(19); }, 1500);
    toast(`${minQty(p)} ${unitName(p)} de ${p.name} no carrinho`, ['Ver carrinho', '#/carrinho']);
  },
  copypix: (el) => { const i = $('#pixcode'); i.select(); navigator.clipboard?.writeText(i.value).catch(() => {}); el.innerHTML = `${I.check(14)} Copiado`; toast('Código Pix copiado'); setTimeout(() => (el.innerHTML = `${I.copy(14)} Copiar`), 2000); },
  simpay: (el) => {
    el.disabled = true; $('#pixwait').innerHTML = `<span class="dot-pulse"></span> Confirmando com o banco…`;
    later(() => {
      const T = cartTotals(coLines()); const d = DELIVERY.find((x) => x.id === S.delivery); const sh = S.ship;
      const id = 10500 + S.orders.length + Math.floor(Math.random() * 90);
      const deliveryText = d.id === 'excursao' ? `${sh.exc || 'Excursão'} · guia ${sh.guide || '—'} · vaga ${sh.seat || '—'} · viagem de ${sh.day || 'quinta'}` : d.id === 'transportadora' ? `Transportadora para ${sh.addr || ''}, ${sh.num || ''} · CEP ${sh.cep || ''}/${sh.uf || ''} · 3 a 7 dias úteis` : `Retirada nas lojas: ${T.gs.map((g) => `${g.store.name} (${storeAddr(g.store).short})`).join(', ')} · por ${sh.pickup || '—'}`;
      S.orders.push({ id, at: Date.now(), total: T.total, delivery: d.name, deliveryText, stores: T.gs.map((g) => ({ name: g.store.name, pcs: g.pcs, total: g.total })) });
      const mine = T.gs.find((g) => g.store.id === SELLER_ID);
      if (mine) S.sOrders.unshift({ id, mine: true, buyer: sh.store || 'Sua loja', city: sh.uf ? `${sh.uf}` : 'Brasil', pcs: mine.pcs, value: mine.total, delivery: d.name.replace('Na minha excursão', 'Excursão').replace('Retirar na loja', 'Retirada'), status: 'novo', date: 'Agora', items: mine.lines.map((l) => [l.p.name, l.color, gradeText(l.grade)]) });
      if (S.buy) S.buy = null; else S.cart = []; S.ui.pix = null; save(); location.hash = `#/sucesso/${id}`;
    }, 1800);
  },
  ftoggle: () => $('#filters').classList.toggle('open'),
  fx: (el) => fxToggle(el.dataset.g, el.dataset.v),
  fxclear: (el) => fxClear(el.dataset.g),
  fapply: () => { $('#filters').classList.remove('open'); $('#achips').scrollIntoView({ behavior: 'smooth', block: 'center' }); },
  umenu: (el) => { const m = el.closest('.umenu'); const open = !m.classList.contains('open'); m.classList.toggle('open', open); el.setAttribute('aria-expanded', open); },
  freset: () => { S.ui.fkey = null; if (S.route.query.q || S.route.name === 'cat') location.hash = '#/busca'; else render(); },
  authtab: (el) => { S.ui.authTab = el.dataset.t; render(); },
  flip: () => { S.ui.flip = !S.ui.flip; const f = $('#flip'); f.classList.toggle('on', S.ui.flip); $$('.face', f).forEach((x) => x.toggleAttribute('aria-hidden')); later(() => $(S.ui.flip ? '.back .role' : '.front input', f)?.focus({ preventScroll: true }), 650); },
  role: (el) => {
    el.classList.add('picked'); S.ui.flip = false;
    later(() => {
      if (el.dataset.r === 'buyer') return A.demologin();
      if (el.dataset.r === 'seller') { toast('Você entrou como Casa Lume Moda'); location.hash = '#/painel'; return; }
      S.user = null; save(); toast('Navegando como visitante'); location.hash = '#/';
    }, 350);
  },
  demologin: () => { S.user = { name: 'Juliana Prado', store: 'Loja da Ju', doc: '12.345.678/0001-90', phone: '(11) 9 8765-4321', email: 'ju@lojadaju.com.br' }; save(); toast('Bem-vinda, Juliana! Preços de revenda liberados'); location.hash = '#/'; },
  logout: () => { S.user = null; save(); toast('Você saiu da conta'); if (location.hash === '#/' || location.hash === '') render(); else location.hash = '#/'; },
  scroll: (el, e) => { e.preventDefault(); document.getElementById(el.dataset.t)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); },
  dfilter: (el) => { S.ui.dfilter = el.dataset.k; render(); },
  sorder: (el) => sellerOrderModal(el.dataset.id),
  advance: (el) => { const o = S.sOrders.find((x) => String(x.id) === el.dataset.id); o.status = o.status === 'novo' ? 'separando' : 'enviado'; save(); closeModal(); toast(o.status === 'enviado' ? `Pedido #${o.id} enviado. Repasse liberado!` : `Pedido #${o.id} em separação`); render(); },
  restock: (el) => { const p = product('vestido-midi-alcinha'); p.stock[3] += 60; el.disabled = true; el.textContent = 'Estoque reposto ✓'; el.previousElementSibling.innerHTML = '<b>Tudo certo!</b> GG do vestido midi agora com ' + p.stock[3] + ' peças.'; toast('Estoque atualizado'); },
  newprod: () => productModal(),
  editprod: (el) => productModal(el.dataset.id),
  delprod: (el) => delProdModal(el.dataset.id),
  delprodok: (el) => { const id = el.dataset.id; const p = product(id); S.deleted.push(id); S.cart = S.cart.filter((l) => l.pid !== id); if (S.buy?.lines.some((l) => l.pid === id)) S.buy = null; save(); closeModal(); toast(`${p.name} foi excluído`); render(); },
  sale: (el) => saleModal(el.dataset.id),
  pwchange: () => { const a = $('#pf-pw'); const b = $('#pf-pw2'); if (!a.value || b.value.length < 8) return toast('Informe a senha atual e uma nova com 8 caracteres'); a.value = b.value = ''; toast('Senha alterada'); },
  toggleprod: (el) => { const id = el.dataset.id; const i = S.inactive.indexOf(id); if (i >= 0) S.inactive.splice(i, 1); else S.inactive.push(id); el.classList.toggle('on'); save(); toast(i >= 0 ? 'Produto ativado na vitrine' : 'Produto pausado'); },
  dchat: (el) => { S.ui.dchat = el.dataset.id; render(); },
  squick: (el) => sendChat(el.textContent, true),
};
document.addEventListener('click', (e) => {
  const el = e.target.closest('[data-a]');
  if (!e.target.closest('.search-wrap')) closeSuggest();
  if (!e.target.closest('.umenu') || e.target.closest('.udrop a')) $('#umenu')?.classList.remove('open');
  if (!el) return;
  const fn = A[el.dataset.a]; if (!fn) return;
  if (el.tagName === 'BUTTON' || el.dataset.a === 'scroll') e.preventDefault();
  fn(el, e);
});
document.addEventListener('keydown', (e) => { if ((e.key === 'Enter' || e.key === ' ') && e.target.dataset?.a === 'deliv') { e.preventDefault(); A.deliv(e.target); } });

/* Inputs */
const masks = {
  cnpj: (v) => { v = v.replace(/\D/g, '').slice(0, 14); return v.replace(/^(\d{2})(\d)/, '$1.$2').replace(/^(\d{2})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1/$2').replace(/(\d{4})(\d)/, '$1-$2'); },
  phone: (v) => { v = v.replace(/\D/g, '').slice(0, 11); return v.length > 10 ? v.replace(/^(\d{2})(\d)(\d{4})(\d{0,4})/, '($1) $2 $3-$4') : v.replace(/^(\d{2})(\d{0,4})(\d{0,4})/, (m, a, b, c) => `(${a}) ${b}${c ? '-' + c : ''}`); },
  cep: (v) => v.replace(/\D/g, '').slice(0, 8).replace(/^(\d{5})(\d)/, '$1-$2'),
  cpf: (v) => v.replace(/\D/g, '').slice(0, 11).replace(/^(\d{3})(\d)/, '$1.$2').replace(/^(\d{3})\.(\d{3})(\d)/, '$1.$2.$3').replace(/\.(\d{3})(\d)/, '.$1-$2'),
};
document.addEventListener('input', (e) => {
  const el = e.target;
  if (el.dataset.mask) { el.value = masks[el.dataset.mask](el.value); el.closest('.field')?.classList.remove('invalid'); }
  else el.closest?.('.field')?.classList.remove('invalid');
  if (el.id === 'q') suggest(el.value);
  if (el.dataset.cep) lookupCep(el.value);
  const k = el.dataset.in; if (!k) return;
  if (k === 'saleq') { const p = product(S.ui.sale.pid); const max = p.stock[p.sizes.indexOf(el.dataset.s)]; let v = parseInt(el.value.replace(/\D/g, '')) || 0; if (v > max) { v = max; el.value = v; toast(`Só tem ${max} no ${el.dataset.s}`); } S.ui.sale.grade[el.dataset.s] = v; saleTotals(); }
  if (k === 'saleprice') { S.ui.sale.manual = true; saleTotals(); }
  if (k === 'grade') { const g = S.ui[el.dataset.ctx]; const p = product(g.pid); const max = p.stock[p.sizes.indexOf(el.dataset.s)]; g.grade[el.dataset.s] = Math.max(0, Math.min(max, parseInt(el.value.replace(/\D/g, '')) || 0)); refreshGrade(el.dataset.ctx); }
});
document.addEventListener('change', (e) => {
  const el = e.target; const k = el.dataset.in; if (!k) return;
  if (k === 'fmin' || k === 'fmax') { S.ui.f[k.slice(1)] = el.value.replace(/[^\d,.]/g, ''); S.ui.f.band = ''; drawListing(); }
  if (k === 'fsort') { S.ui.f.sort = el.value; drawListing(); }
  if (k === 'grade') el.value = S.ui[el.dataset.ctx].grade[el.dataset.s] || 0;
  if (k === 'psys') { S.ui.pm.sys = el.value; const p = S.ui.pm.id ? product(S.ui.pm.id) : null; $('#szblock').innerHTML = sizeBlock(el.value, p); }
  if (k === 'salep') { S.ui.sale = { pid: el.value, grade: {}, manual: false }; $('#saleblock').innerHTML = saleBlock(product(el.value)); saleTotals(); }
  if (k === 'logo' && el.files[0]) {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); const z = Math.min(im.width, im.height); c.width = c.height = 300; c.getContext('2d').drawImage(im, (im.width - z) / 2, (im.height - z) / 2, z, z, 0, 0, 300, 300); S.ui.logo = c.toDataURL('image/jpeg', .85); $('#logoprev').querySelector('img, .avatar').outerHTML = `<img src="${S.ui.logo}" alt="Logo">`; }; im.src = r.result; };
    r.readAsDataURL(el.files[0]);
  }
  if (k === 'upload' && el.files[0]) {
    const r = new FileReader();
    r.onload = () => { const im = new Image(); im.onload = () => { const c = document.createElement('canvas'); const sc = Math.min(1, 600 / im.width); c.width = im.width * sc; c.height = im.height * sc; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); S.ui.upload = c.toDataURL('image/jpeg', .78); $('#upl').innerHTML = `<img src="${S.ui.upload}" alt="">`; }; im.src = r.result; };
    r.readAsDataURL(el.files[0]);
  }
});
document.addEventListener('focusin', (e) => { if (e.target.id === 'q' && e.target.value.length > 1) suggest(e.target.value); });

/* Formulários */
function validate(form) {
  let ok = true;
  $$('[required]', form).forEach((i) => {
    let bad = !i.value.trim();
    if (!bad && i.dataset.mask === 'cnpj') bad = i.value.replace(/\D/g, '').length < 11;
    if (!bad && i.dataset.mask === 'cpf') bad = i.value.replace(/\D/g, '').length < 11;
    if (!bad && i.dataset.mask === 'cep') bad = i.value.replace(/\D/g, '').length < 8;
    if (!bad && i.dataset.mask === 'phone') bad = i.value.replace(/\D/g, '').length < 10;
    if (!bad && i.type === 'email') bad = !/^\S+@\S+\.\S+$/.test(i.value);
    if (bad) { ok = false; const f = i.closest('.field'); f.classList.add('invalid'); const m = f.querySelector('.err-msg'); if (m) m.textContent = !i.value.trim() ? 'Preencha este campo' : 'Confira o formato'; }
  });
  if (!ok) $('.invalid input, .invalid select', form)?.focus();
  return ok;
}
const formData = (f) => Object.fromEntries(new FormData(f));
const FORMS = {
  profile: (f) => {
    if (!validate(f)) return; const d = formData(f);
    S.user = { ...S.user, name: d.name, store: d.store, doc: d.doc, phone: d.phone, email: d.email, city: d.city };
    S.ship = { ...S.ship, store: d.store, doc: d.doc, name: d.name, phone: d.phone, exc: d.exc, guide: d.guide };
    S.user.notify = $$('input[name=nt]', f).filter((i) => i.checked).map((i) => i.value);
    save(); toast('Perfil atualizado'); render();
  },
  search: (f) => { const q = f.q.value.trim(); closeSuggest(); location.hash = q ? `#/busca?q=${encodeURIComponent(q)}` : '#/busca'; },
  ship: (f) => { if (!validate(f)) return; S.ship = formData(f); save(); location.hash = '#/pagamento'; },
  login: (f) => { if (!validate(f)) return; const em = f.email.value; S.user = { name: em.split('@')[0].replace(/\W/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase()), email: em }; save(); toast('Login feito. Preços de revenda liberados'); location.hash = '#/'; },
  signup: (f) => { if (!validate(f)) return; S.user = formData(f); save(); toast(`Conta criada! Bem-vindo(a), ${S.user.name.split(' ')[0]}`); location.hash = '#/'; },
  seller: (f) => { if (!validate(f)) return; const d = formData(f); toast(`Cadastro da ${d.store} enviado! Veja como fica seu painel`); setTimeout(() => (location.hash = '#/painel'), 900); },
  chat: (f) => { sendChat(f.m.value); f.reset(); },
  schat: (f) => { sendChat(f.m.value, true); f.reset(); },
  sconf: (f) => { if (!validate(f)) return toast('Confira os campos marcados'); const d = formData(f); delete d.undefined; S.sconf = { ...S.sconf, ...d, uf: (d.uf || '').toUpperCase(), min: parseInt(d.min) || 300, logo: S.ui.logo || S.sconf.logo }; S.ui.logo = null; save(); toast('Dados da loja salvos'); render(); },
  prod: (f) => {
    if (!validate(f)) return; const d = formData(f); const price = pnum(d.price);
    if (!price) { f.price.closest('.field').classList.add('invalid'); return; }
    const pubs = $$('input[name=pub]:checked', f).map((i) => i.value); if (!pubs.length) return toast('Marque para quem é o produto');
    let sizes = $$('input[name=sz]:checked', f).map((i) => i.value); if (!sizes.length) return toast('Marque pelo menos um tamanho');
    const stock = sizes.map((x) => Math.max(0, parseInt(f.elements['st:' + x].value) || 0));
    const mn = parseInt(d.min) || 6; const was = pnum(d.was); const pm = S.ui.pm;
    const p = pm.id ? product(pm.id) : { id: 'novo-' + uid(), store: SELLER_ID, ref: 'CL-' + Math.floor(3000 + Math.random() * 999), fabric: 'Informada pela loja', badge: 'Novidade', colors: [{ name: 'Única', hex: '#9aa3ae' }], photos: [], sold: 0, length: '—' };
    const t1 = p.tiers?.[1]?.[0] || 24; const t2 = p.tiers?.[2]?.[0] || 60; const type = d.type.trim();
    Object.assign(p, { name: d.name.trim(), pub: pubs, dept: d.dept, type, sub: type, cats: [pubs[0], d.dept], icon: iconFor(d.dept, type), sys: pm.sys, sizes, stock, desc: d.desc.trim() || 'Produto cadastrado pelo painel da loja.', tiers: [[mn, price], [Math.max(t1, mn + 1), +(price * .9).toFixed(2)], [Math.max(t2, mn + 2), +(price * .82).toFixed(2)]] });
    if (was > price) p.was = was; else delete p.was;
    if (S.ui.upload) p.photoData = S.ui.upload; S.ui.upload = null; enrich(p);
    if (!pm.id) S.custom.push(p); persistProd(p); closeModal();
    toast(pm.id ? 'Produto atualizado' : 'Produto publicado no marketplace', ['Ver na vitrine', `#/p/${p.id}`]);
    if (S.route.name === 'painel') { if (!pm.id) location.hash = '#/painel/produtos'; render(); }
  },
  sale: (f) => {
    const sl = S.ui.sale; const p = product(sl.pid); const q = qtyOf(sl.grade); const u = pnum(f.sprice.value);
    if (!q) return toast('Informe a quantidade vendida'); if (!u) { f.sprice.closest('.field').classList.add('invalid'); return; }
    for (const [sz, n] of Object.entries(sl.grade)) p.stock[p.sizes.indexOf(sz)] -= n;
    p.sold += q; persistProd(p);
    const id = Math.max(...S.sOrders.map((o) => +o.id)) + 1;
    S.sOrders.unshift({ id, pid: p.id, buyer: f.buyer.value.trim() || 'Cliente do balcão', city: `Loja física · ${f.pay.value}`, pcs: q, value: +(q * u).toFixed(2), delivery: 'Balcão', status: 'balcao', date: 'Agora', items: [[p.name, '—', gradeText(cleanGrade(sl.grade))]] });
    save(); closeModal(); toast(`Venda lançada: ${plural(q, 'peça', 'peças')}. Estoque atualizado`); render();
  },

};
document.addEventListener('submit', (e) => { const f = e.target; const fn = FORMS[f.dataset.form]; if (!fn) return; e.preventDefault(); fn(f); });

/* Gráfico: tooltip */
document.addEventListener('mouseover', (e) => {
  const b = e.target.closest?.('.barr'); if (!b) return;
  $$('.barr').forEach((x) => x.classList.toggle('on', x === b));
  const d = new Date(Date.now() - (29 - +b.dataset.d) * 864e5);
  const t = $('#ctip'); if (t) t.innerHTML = `${d.toLocaleDateString('pt-BR', { weekday: 'short', day: '2-digit', month: '2-digit' })}: <b>${brl(+b.dataset.v)}</b>`;
});

render();
