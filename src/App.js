import React, {Fragment, useState} from "react";
import Cart from "./components/Cart/Cart";
import Header from "./components/Layout/header";
import Meals from "./components/Meals/Meals";
import CartProvider from "./components/store/CartProvider";

function App() {
  const[showmodal,setShowCartModal] = useState(false);

  function ShowCartModal()
  {
    setShowCartModal(true);
  }

  function HideCartModal()
  {
    setShowCartModal(false);
  }

  return (
    <Fragment>
       <CartProvider>
       {showmodal && <Cart onClose = {HideCartModal}></Cart>}
       <Header onShow = {ShowCartModal}></Header>
       <Meals></Meals>
       </CartProvider>
    </Fragment>
  );

}

export default App;
