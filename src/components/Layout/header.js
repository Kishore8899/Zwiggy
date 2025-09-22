import React, {Fragment} from "react";
import mealsimage from '../../assets/meals.jpg'
import './header.css'
import HeaderCartButton from "./headerCartButton";

function Header(props)
{
    return(
        <Fragment>
            <header className='header'>
                <h1>Zwiggy</h1>
                <HeaderCartButton name='Cart' onclick={props.onShow}></HeaderCartButton>
            </header>
            <div className='main-image'>
                <img src={mealsimage} alt='Table full of food'></img>
            </div>
        </Fragment>
    );
}

export default Header;