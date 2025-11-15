function createProductCard(p){
  const el = document.createElement('div');
  el.className = 'product';
  el.innerHTML = `
    <img src="${p.img}" alt="${p.name}">
    <div class="meta"><strong>${p.name}</strong><span class="price">₹${p.price}</span></div>
    <div><small class='muted'>Category: ${p.category}</small></div>
    <div><button class='btn add-btn' data-id='${p.id}'>Add to Cart</button></div>
  `;

  const btn = el.querySelector('.add-btn');

  // if item already in cart, disable button
  if(store.getState().items[p.id]) btn.disabled = true;

  btn.addEventListener('click', ()=>{
    store.dispatch({ type: 'ADD_ITEM', payload: {...p, qty: 1} });
    updateCartCountUI();
    btn.disabled = true;
  });

  return el;
}

function renderProductGrid(list){
  const grid = document.getElementById('product-grid');
  if(!grid) return;
  grid.innerHTML = '';
  list.forEach(p => grid.appendChild(createProductCard(p)));
}

function updateCartCountUI(){
  const spans = document.querySelectorAll('#cart-count');
  const val = store.getState().totalItems;
  spans.forEach(s => s.textContent = val);
}

// Cart page rendering
function renderCartPage(){
  const cont = document.getElementById('cart-contents');
  const summary = document.getElementById('cart-summary');
  if(!cont || !summary) return;

  const state = store.getState();
  cont.innerHTML = '';

  const items = Object.values(state.items || {});
  if(items.length === 0){
    cont.innerHTML = '<p class="muted">Your cart is empty.</p>';
    summary.innerHTML = '';
    return;
  }

  items.forEach(item => {
    const div = document.createElement('div');
    div.className = 'cart-item';
    div.innerHTML = `
      <img src="${item.img}" alt="${item.name}">
      <div style="flex:1">
        <div><strong>${item.name}</strong></div>
        <div class="muted">Unit: ₹${item.price}</div>
      </div>
      <div class="qty-controls">
        <button class="btn" data-act="dec" data-id="${item.id}">-</button>
        <span>${item.qty}</span>
        <button class="btn" data-act="inc" data-id="${item.id}">+</button>
        <button class="btn secondary" data-act="del" data-id="${item.id}">Delete</button>
      </div>
    `;
    cont.appendChild(div);
  });

  summary.innerHTML = `
    <div class="cart-summary">
      <div>Total Items: <strong>${state.totalItems}</strong></div>
      <div>Total Cost: <strong>₹${state.totalPrice}</strong></div>
    </div>
  `;

  // attach listeners
  cont.querySelectorAll('button[data-act]').forEach(b => {
    b.addEventListener('click', (e) => {
      const act = b.getAttribute('data-act');
      const id = b.getAttribute('data-id');
      const cur = store.getState().items[id];
      if(!cur) return;
      if(act === 'inc'){
        store.dispatch({ type: 'SET_ITEM_QTY', payload: { id, qty: cur.qty + 1 } });
      } else if(act === 'dec'){
        store.dispatch({ type: 'SET_ITEM_QTY', payload: { id, qty: cur.qty - 1 } });
      } else if(act === 'del'){
        store.dispatch({ type: 'REMOVE_ITEM', payload: { id } });
      }
      updateCartCountUI();
      renderCartPage();
      // re-enable Add buttons on products page if item removed
      document.querySelectorAll('.add-btn').forEach(btn => {
        const pid = btn.getAttribute('data-id');
        if(store.getState().items[pid]) btn.disabled = true;
        else btn.disabled = false;
      });
    });
  });
}

// initialize cart badge everywhere
document.addEventListener('DOMContentLoaded', ()=>{
  updateCartCountUI();
  store.subscribe(updateCartCountUI);
});
