/*
 Minimal Redux-like store for the assignment.
 Exposes a `store` with methods: getState(), dispatch(action), subscribe(fn)
 Persists cart to localStorage.
*/

const initialState = {
  items: {} // id -> { id, name, price, qty, img }
};

function reducer(state, action){
  state = state || initialState;
  // deep clone simple state
  const s = JSON.parse(JSON.stringify(state));

  switch(action.type){
    case 'ADD_ITEM': {
      const it = action.payload;
      if(s.items[it.id]) {
        s.items[it.id].qty += it.qty || 1;
      } else {
        s.items[it.id] = Object.assign({}, it, { qty: it.qty || 1 });
      }
      break;
    }

    case 'SET_ITEM_QTY': {
      const { id, qty } = action.payload;
      if(qty <= 0) delete s.items[id];
      else s.items[id].qty = qty;
      break;
    }

    case 'REMOVE_ITEM': {
      delete s.items[action.payload.id];
      break;
    }

    case 'CLEAR': {
      s.items = {};
      break;
    }

    default:
      break;
  }

  return s;
}

function createStore(reducer){
  let state = reducer(undefined, {});
  const listeners = [];

  return {
    getState: () => {
      const items = state.items || {};
      let totalItems = 0;
      let totalPrice = 0;
      Object.values(items).forEach(i => {
        totalItems += i.qty;
        totalPrice += i.qty * i.price;
      });
      return { items, totalItems, totalPrice };
    },

    dispatch: (action) => {
      state = reducer(state, action);
      listeners.forEach(l => l());
    },

    subscribe: (fn) => {
      listeners.push(fn);
      return () => {
        const i = listeners.indexOf(fn);
        if(i >= 0) listeners.splice(i, 1);
      };
    }
  };
}

const store = createStore(reducer);

// persist to localStorage on page unload
window.addEventListener('beforeunload', () => {
  try {
    localStorage.setItem('cart_items', JSON.stringify(store.getState().items));
  } catch (e) { /* ignore */ }
});

// hydrate from localStorage
(function hydrate(){
  try {
    const raw = localStorage.getItem('cart_items');
    if(raw){
      const items = JSON.parse(raw);
      Object.values(items).forEach(i => store.dispatch({ type: 'ADD_ITEM', payload: i }));
    }
  } catch(e){}
})();
