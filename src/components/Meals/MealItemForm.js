import React, { useContext, useRef } from "react";
import CartContext from "../store/CartContext";
import Input from "../UI/Input";
import './MealItemForm.css'

function MealItemForm(props)
{
   const quantityref = useRef();
   const cartcontext = useContext(CartContext);
   function ClickHandler(event)
   {
      event.preventDefault();
      const quantity= quantityref.current.value;
      if(parseInt(quantity)===0){alert('Enter quantity > 0 to add cart'); return;}
      cartcontext.addItem(props.mealitem,quantity);
      quantityref.current.value = 0;
   }
   return (
       <form className='form' onSubmit={ClickHandler}>
          <Input input ={{
            id:'amount'+props.id,
            type:'number',
            min:'0',
            max:'5',
            step:'1',
            defaultValue:'0',
            label:'Quantity'
          }}
          ref = {quantityref}></Input>
          <button type="submit">Add Cart</button>
       </form>
   );
}

export default MealItemForm;