import './CartItem.css';

const CartItem = (props) => {
  //const price = `$${props.item.price.toFixed(2)}`;

  return (
    <li className='cart-item' id={props.id}>
      <div>
        <h2>{props.item.name}</h2>
        <div className='cartsummary'>
          <span className='price'>{props.item.price}</span>
          <span className='amount'>x {props.item.amount}</span>
        </div>
      </div>
      <div className='actions'>
        <button onClick={props.onRemove}>−</button>
        <button onClick={props.onAdd}>+</button>
      </div>
    </li>
  );
};

export default CartItem;
