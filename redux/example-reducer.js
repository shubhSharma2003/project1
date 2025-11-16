export function cartReducer(state = {}, action){
  switch(action.type){
    case 'ADD_TO_CART':
      // action.item expected shape: { id, name, price, qty }
      return { ...state, [action.item.id]: action.item };
    case 'REMOVE_FROM_CART':
      const next = { ...state };
      delete next[action.id];
      return next;
    case 'CLEAR_CART':
      return {};
    default:
      return state;
  }
}

/*
 A small wishlist reducer to show an additional Redux-related file for the assignment.
 Keeps track of items the user saved for later (id -> item).
*/
export function wishlistReducer(state = {}, action){
  switch(action.type){
    case 'ADD_TO_WISHLIST':
      return { ...state, [action.item.id]: action.item };
    case 'REMOVE_FROM_WISHLIST':
      const res = { ...state };
      delete res[action.id];
      return res;
    default:
      return state;
  }
}
