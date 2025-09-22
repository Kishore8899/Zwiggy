import React from 'react';

const CartContext = React.createContext({
  items: [],
  totalAmount: 0,
  totalCartItem:0,
  addItem: (item) => {},
  removeItem: (id) => {},
  clear:()=>{}
});

export default CartContext;