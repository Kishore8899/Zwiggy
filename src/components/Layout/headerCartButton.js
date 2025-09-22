import React, { useContext } from "react";
import './headerCartButton.css';
import CartIcon from "../Cart/CartIcon";
import CartContext from "../store/CartContext";

function HeaderCartButton(props)
{
  const cartcontext = useContext(CartContext);
  return(
        <button className='button' onClick={props.onclick}>
            <span className='icon'>
                <CartIcon></CartIcon>
            </span>
            <span>{props.name}</span>
            <span className="badge">
                {cartcontext.totalCartItem}
            </span>
        </button>
  );
}

export default HeaderCartButton;