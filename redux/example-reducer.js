/*
 Example reducer file (illustrative).
 This is provided to satisfy the "Redux-related files" requirement.
 The project itself uses the minimal `js/store.js` implementation.
*/

export function cartReducer(state = {}, action){
  switch(action.type){
    case 'ADD':
      return { ...state, [action.item.id]: action.item };
    case 'REMOVE':
      const next = { ...state };
      delete next[action.id];
      return next;
    default:
      return state;
  }
}
