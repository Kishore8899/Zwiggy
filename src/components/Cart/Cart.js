import { Fragment, useContext, useState } from 'react';
import Checkout from '../Checkout/Checkout';
import Modal from '../Modal/Modal';
import CartContext from '../store/CartContext';
import './Cart.css';
import CartItem from './CartItem';

const Cart = (props) => {
  const [showcheckout,SetShowCheckout] = useState(false);
  const [IsSubmittingData,setIsSubmittingData] = useState(false);
  const [orderplaced,setOrderPlaced] = useState(false);
  const cartcontext = useContext(CartContext);
  function AddOneItemToCart(mealitem,quantity)
  {
      cartcontext.addItem(mealitem,quantity);
  }

  function RemoveOneItemFromCart(id,mealitem)
  {
      cartcontext.removeItem(id,mealitem);
  }

  function OrderClickHandler()
  {
    SetShowCheckout(true);
  }

  function CancelCheckout()
  {
    SetShowCheckout(false);
  }
  async function SubmitOrderData(checkoutData)
  {
    setIsSubmittingData(true);
    const response = await fetch('https://zwiggy-food-order-default-rtdb.firebaseio.com/orders.json', {
      method: 'POST',
      body: JSON.stringify({
        user: checkoutData,
        orderedItems: cartcontext.items,
      }),
    });
    if(response.ok){setIsSubmittingData(false); setOrderPlaced(true); cartcontext.clear();}
  }

  const cartItems = (
    <ul className='cart-items'>
      {cartcontext.items.map((item) => (
        <CartItem key={item[0].id} item={item[0]} onAdd={AddOneItemToCart.bind(null,item[0],1)} onRemove={RemoveOneItemFromCart.bind(null,item[0].id,item[0])} ></CartItem>
      ))}
    </ul>
  );


  return (
    <Modal onClose={props.onClose} title={ !orderplaced && !IsSubmittingData?'Cart Summary':'Order Summary'}>
      {cartcontext.items.length===0 && !IsSubmittingData && !orderplaced && <h1 className='cartempty'> Cart Is Empty</h1>}
      {!IsSubmittingData && !orderplaced && <div>{cartItems}</div>}
      {
      cartcontext.items.length>0 && !IsSubmittingData && !orderplaced &&
      <div className='total'>
        <span>Total Amount</span>
        <span>{cartcontext.totalAmount}</span>
      </div>
      }
      { !showcheckout  && !IsSubmittingData && !orderplaced &&
      <div className='actions'>
        <button className='button--alt' onClick={props.onClose}>
          Close
        </button>
        {cartcontext.items.length>0 && <button className='button' onClick={OrderClickHandler}>Order</button>}
      </div>
      }
      {
        showcheckout && !IsSubmittingData && !orderplaced && <div className='checkout actions'>
          <Checkout onCancel={CancelCheckout} onSubmit={SubmitOrderData}></Checkout>
        </div>
      }
      {
        orderplaced &&  <Fragment> <h3> Your order is sucessfully placed to the restaurant.</h3>
        <div className='actions'>
        <button className='button--alt' onClick={props.onClose}>
          Close
        </button>
        </div>
        </Fragment>
      }
      {
        IsSubmittingData && <h3>Order placing...</h3>
      }
    </Modal>
  );
};

export default Cart;