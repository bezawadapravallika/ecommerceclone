// Flipkart-like demo script
const sampleProducts = [
  {id:1,category:'Electronics',title:'Smart LED TV 43"',price:25999,img:'https://picsum.photos/seed/tv/500/300'},
  {id:2,category:'Electronics',title:'Wireless Earbuds',price:1999,img:'https://picsum.photos/seed/ear/500/300'},
  {id:3,category:'Men',title:'Men\'s Running Shoes',price:2999,img:'https://picsum.photos/seed/shoe/500/300'},
  {id:4,category:'Electronics',title:'Smartphone 6.5"',price:14999,img:'https://picsum.photos/seed/phone/500/300'},
  {id:5,category:'Home',title:'Air Fryer',price:4999,img:'https://picsum.photos/seed/airfryer/500/300'},
  {id:6,category:'Men',title:'Backpack',price:899,img:'https://picsum.photos/seed/backpack/500/300'},
  {id:7,category:'Women',title:"Designer Sunglasses",price:1299,img:'https://picsum.photos/seed/sun/500/300'},
  {id:8,category:'Home',title:"Coffee Maker",price:3999,img:'https://picsum.photos/seed/coffee/500/300'}
];

// Elements
const productsGrid = document.getElementById('productsGrid');
const cartToggle = document.getElementById('cartToggle');
const cartPanel = document.getElementById('cartPanel');
const cartItemsEl = document.getElementById('cartItems');
const cartCount = document.getElementById('cartCount');
const cartTotal = document.getElementById('cartTotal');
const modal = document.getElementById('productModal');
const modalBody = document.getElementById('modalBody');
const modalClose = document.getElementById('modalClose');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const suggestionsEl = document.getElementById('suggestions');
const userBtn = document.getElementById('userBtn');
const loginModal = document.getElementById('loginModal');
const loginClose = document.getElementById('loginClose');
const loginForm = document.getElementById('loginForm');
const categoriesOverlay = document.getElementById('categoriesOverlay');
const categoriesList = document.getElementById('categoriesList');
const categoryListNav = document.getElementById('categoryList');

let cart = [];

function renderProducts(list){
  productsGrid.innerHTML = '';
  list.forEach(p=>{
    const el = document.createElement('div');
    el.className = 'product';
    el.dataset.id = p.id;
    el.innerHTML = `
      <img src="${p.img}" alt="${p.title}">
      <div class="title">${p.title}</div>
      <div class="meta">
        <div class="price">₹${p.price}</div>
        <div class="actions-inline">
          <button class="view" data-id="${p.id}">View</button>
          <button class="add" data-id="${p.id}">Add</button>
        </div>
      </div>`;
    productsGrid.appendChild(el);
  });
}

function openCart(){cartPanel.classList.add('open');cartPanel.setAttribute('aria-hidden','false')}
function closeCart(){cartPanel.classList.remove('open');cartPanel.setAttribute('aria-hidden','true')}

cartToggle.addEventListener('click', ()=>{ if(cartPanel.classList.contains('open')) closeCart(); else openCart(); });

productsGrid.addEventListener('click',(e)=>{
  const viewBtn = e.target.closest('button.view');
  const addBtn = e.target.closest('button.add');
  const card = e.target.closest('.product');
  if(viewBtn){ const id = Number(viewBtn.dataset.id); openProductModal(id); }
  if(addBtn){ const id = Number(addBtn.dataset.id); const p = sampleProducts.find(x=>x.id===id); addToCart(p); }
  if(card && e.target.tagName==='IMG'){ const id=Number(card.dataset.id); openProductModal(id); }
});

function addToCart(product){
  const existing = cart.find(i=>i.id===product.id);
  if(existing) existing.qty++;
  else cart.push({...product,qty:1});
  syncCartUI();
  saveCart();
}

function syncCartUI(){
  cartItemsEl.innerHTML='';
  let total=0;let count=0;
  cart.forEach(item=>{
    total += item.price*item.qty; count+=item.qty;
    const div = document.createElement('div'); div.className='cart-row';
    div.innerHTML = `<div>${item.title} x ${item.qty}</div><div>₹${item.price*item.qty}</div>`;
    cartItemsEl.appendChild(div);
  });
  cartCount.textContent = count;
  cartTotal.textContent = total;
}

// modal
function openProductModal(id){
  const p = sampleProducts.find(x=>x.id===id);
  if(!p) return;
  modalBody.innerHTML = `
    <img src="${p.img}" style="width:100%;max-height:400px;object-fit:cover;border-radius:8px">
    <h3>${p.title}</h3>
    <p class="price">₹${p.price}</p>
    <p>Category: ${p.category}</p>
    <button id="modalAdd" class="primary">Add to cart</button>`;
  modal.classList.add('active'); modal.setAttribute('aria-hidden','false');
  document.getElementById('modalAdd').addEventListener('click', ()=>{ addToCart(p); modal.classList.remove('active'); });
}

modalClose.addEventListener('click', ()=>{modal.classList.remove('active');modal.setAttribute('aria-hidden','true')});

// search suggestions
function showSuggestions(matches){
  suggestionsEl.innerHTML = '';
  if(!matches.length){ suggestionsEl.style.display='none'; suggestionsEl.setAttribute('aria-hidden','true'); return; }
  matches.slice(0,6).forEach(p=>{ const li = document.createElement('li'); li.textContent = p.title; li.dataset.id = p.id; suggestionsEl.appendChild(li); });
  suggestionsEl.style.display='block'; suggestionsEl.setAttribute('aria-hidden','false');
}

searchInput.addEventListener('input',(e)=>{
  const q = e.target.value.trim().toLowerCase();
  if(!q){ showSuggestions([]); return; }
  const matches = sampleProducts.filter(p=>p.title.toLowerCase().includes(q));
  showSuggestions(matches);
});

suggestionsEl.addEventListener('click',(e)=>{
  const li = e.target.closest('li'); if(!li) return;
  const id = Number(li.dataset.id); openProductModal(id); suggestionsEl.style.display='none';
});

searchBtn.addEventListener('click', ()=>{
  const q = searchInput.value.trim().toLowerCase();
  const filtered = q? sampleProducts.filter(p=>p.title.toLowerCase().includes(q)) : sampleProducts;
  renderProducts(filtered);
  suggestionsEl.style.display='none';
});

// login modal
userBtn.addEventListener('click', ()=>{ loginModal.classList.add('active'); loginModal.setAttribute('aria-hidden','false'); });
loginClose.addEventListener('click', ()=>{ loginModal.classList.remove('active'); loginModal.setAttribute('aria-hidden','true'); });

loginForm.addEventListener('submit',(e)=>{
  e.preventDefault();
  const name = document.getElementById('loginName').value.trim();
  const email = document.getElementById('loginEmail').value.trim();
  localStorage.setItem('demoUser', JSON.stringify({name,email}));
  userBtn.textContent = name || 'User';
  loginModal.classList.remove('active');
});

// categories overlay
categoryListNav.addEventListener('click',(e)=>{
  const li = e.target.closest('li'); if(!li) return;
  const cat = li.dataset.cat; showCategories(cat);
});

function showCategories(cat){
  categoriesList.innerHTML = '';
  const related = sampleProducts.filter(p=>p.category===cat);
  related.forEach(p=>{ const li=document.createElement('li'); li.textContent=p.title; li.dataset.id=p.id; categoriesList.appendChild(li); });
  categoriesOverlay.classList.add('active'); categoriesOverlay.setAttribute('aria-hidden','false');
}

categoriesOverlay.addEventListener('click',(e)=>{ if(e.target===categoriesOverlay) closeCategories(); });
document.getElementById('categoriesClose').addEventListener('click', ()=>closeCategories());

function closeCategories(){ categoriesOverlay.classList.remove('active'); categoriesOverlay.setAttribute('aria-hidden','true'); }

categoriesList.addEventListener('click',(e)=>{ const li = e.target.closest('li'); if(!li) return; openProductModal(Number(li.dataset.id)); closeCategories(); });

// checkout demo
document.getElementById('checkout').addEventListener('click', ()=>{ if(!cart.length) return alert('Cart is empty'); alert('This is a demo — checkout not implemented'); });

// accessibility: close modal on escape
document.addEventListener('keydown',(e)=>{ if(e.key==='Escape'){ modal.classList.remove('active'); closeCart(); loginModal.classList.remove('active'); closeCategories(); } });

// persistence
function saveCart(){ localStorage.setItem('demoCart', JSON.stringify(cart)); }
window.addEventListener('load', ()=>{ const saved = JSON.parse(localStorage.getItem('demoCart')||'[]'); if(saved.length){ cart = saved; syncCartUI(); } const user = JSON.parse(localStorage.getItem('demoUser')||'null'); if(user) userBtn.textContent = user.name || 'User'; renderProducts(sampleProducts); });

let btn = document.getElementById('demoBtn');
if (btn) {
  btn.addEventListener('click', () => {
    btn.classList.toggle('toggled');
    btn.textContent = btn.classList.contains('toggled') ? 'Clicked!' : 'Click me';
  });
}
