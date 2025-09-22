import React,{Fragment, useRef, useState} from 'react';
import classes from './Checkout.module.css';

const Checkout = (props) => {
  const enteredName = useRef();
  const enteredstreet = useRef();
  const enteredpostalcode = useRef();
  const enteredCity = useRef();
  const [formvalid,setformvalid] = useState({
    name:true,
    street:true,
    postalcode:true,
    city:true
  });
  const confirmHandler = (event) => {
    event.preventDefault();
    const isnamevalid = enteredName.current.value.toString().trim().length>0?true:false;;
    const isstretvalid = enteredstreet.current.value.toString().trim().length>0?true:false;
    const ispostalcodevalid = enteredpostalcode.current.value.toString().trim().length>=5?true:false;
    const iscityvalid = enteredCity.current.value.toString().trim().length>0?true:false;

    setformvalid({
        name:isnamevalid,
        street:isstretvalid,
        postalcode:ispostalcodevalid,
        city:iscityvalid
    })

    const isFormValid = isnamevalid && iscityvalid && ispostalcodevalid && isstretvalid;
    if(isFormValid)
    {
        props.onSubmit({
            name:enteredName.current.value,
            street:enteredstreet.current.value,
            city:enteredCity.current.value,
            postalcode:enteredpostalcode.current.value
        })
    }
  };

  return (
    <Fragment>
    <form className={classes.form} onSubmit={confirmHandler}>
      <div className={classes.control}>
        <label htmlFor='name'>Your Name</label>
        <input type='text' id='name' ref={enteredName}/>
        {!formvalid.name && <p className={classes.invalid}>Enter a valid Name</p>}
      </div>
      <div className={classes.control}>
        <label htmlFor='street'>Street</label>
        <input type='text' id='street' ref={enteredstreet} />
        {!formvalid.street && <p className={classes.invalid}>Enter a valid street</p>}
      </div>
      <div className={classes.control}>
        <label htmlFor='postal'>Postal Code</label>
        <input type='text' id='postal' ref={enteredpostalcode} />
        {!formvalid.postalcode && <p className={classes.invalid}>Enter a valid postal code  of atleat 5 chars</p>}
      </div>
      <div className={classes.control}>
        <label htmlFor='city'>City</label>
        <input type='text' id='city' ref={enteredCity} />
        {!formvalid.city && <p className={classes.invalid}>Enter a valid city</p>}
      </div>
      <div className={classes.actions}>
        <button type='button' onClick={props.onCancel}>
          Cancel
        </button>
        <button className={classes.submit}>Confirm</button>
      </div>
    </form>
    </Fragment>
  );
};

export default Checkout;