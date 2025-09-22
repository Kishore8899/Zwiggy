import React, { useReducer } from "react";
import CartContext from "./CartContext";


const CartReducer = (state,action) =>
{
    if(action.type === 'add')
    {
      let flag=false;
      let id =-1;
      for(let i=0;i<state.items.length;i++)
      {
         if(state.items[i][0].id === action.mealitem.id)
         {
            flag= true;
            id = i;
         }
      }
      if(flag === false)
      {
         let arr =[{amount: parseInt(action.quantity),...action.mealitem}]
         state.items.push(arr);
         state.totalAmount+=parseFloat(action.mealitem.price)*action.quantity;
         state.totalCartItem+=parseInt(action.quantity);
      }
      else
      {
         state.items[id][0].amount+=parseInt(action.quantity);
         state.totalAmount+=parseFloat(action.mealitem.price)*action.quantity;
         state.totalCartItem+=parseInt(action.quantity);
      }
    }
    if(action.type === 'remove')
    {
        const rate = parseFloat(action.mealitem.price);
        const meal = state.items.filter((item)=>{
            return item[0].id === action.id;
        })
        const amount = parseInt(meal[0][0].amount);
        if(amount > 1)
        {
           state.totalAmount-=rate;
           state.totalCartItem-=1;
           for(let i=0;i<state.items.length;i++)
           {
            if(state.items[i][0].id === action.id)
            {
                state.items[i][0].amount-=1;   
            }
           }
        }
        else{
            state.totalAmount-=rate;
            state.totalCartItem-=1;
            const index = state.items.findIndex((item)=>{
                return item[0].id === action.id
            })
            state.items.splice(index,1);
        }
    }
    if(action.type==='clear')
    {
        state.items.length=0;
        state.totalAmount=0;
        state.totalCartItem=0;
    }
    return {
        items: state.items,
        totalAmount: state.totalAmount,
        totalCartItem: state.totalCartItem
     };
}

const defaultcartState = {
    items: [],
    totalAmount: 0,
    totalCartItem: 0
  };

function CartProvider(props)
{
    const[cartstate,dispatcher] = useReducer(CartReducer,defaultcartState)
    function addItemToCart(newitem,amount)
    {
        dispatcher({
            type:'add',
            mealitem:newitem,
            quantity:amount 
        })
    }

    function removeItemFromCart(removeid,item)
    {
        dispatcher({
            type:'remove',
            id: removeid,
            mealitem:item
        })
    } 

    function clearContext()
    {
        dispatcher({
            type:'clear'
        })
    }
    
    const cartContext = {
        items: cartstate.items,
        totalAmount: cartstate.totalAmount,
        totalCartItem:cartstate.totalCartItem,
        addItem: addItemToCart,
        removeItem: removeItemFromCart,
        clear:clearContext
      }; 

    return(
        <CartContext.Provider value={cartContext}>
            {props.children}
        </CartContext.Provider>
    );
}

export default CartProvider;