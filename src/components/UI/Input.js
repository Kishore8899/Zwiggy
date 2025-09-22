import React from "react";
import './Input.css'

const Input = React.forwardRef( (props,ref) =>
{
  return (
    <div className="input">
        <label>{props.input.label}</label>
        <input ref={ref} {...props.input}>
        </input>
    </div>
  );
});

export default Input;