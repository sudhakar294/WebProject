import React from 'react'
import {  Link,useNavigate } from "react-router-dom";
import Logo from './assets/logo.jpg'
import { useSelector, useDispatch } from 'react-redux';

function Header() {
   const cart = useSelector(state => state.Reducer.cart);
   const user = useSelector((state) => state.UserReducer?.loggedInUser || null);
 const dispatch = useDispatch();
    const navigate = useNavigate();

   let totalQuantity = 0
   if(cart) {
    for(const product of cart) {
      totalQuantity += product.quantity
    }
  }

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' }); // Clear the user from Redux
    navigate('/Login'); // Redirect to the login page
  };

  return (
    <div>
         <nav>
        <ul className='menu'>
          <li>
            <Link to="/Home">
            <img className="logo-1" src={Logo}/>
            </Link>
          </li>
          <li>
            <Link to="/Home">Home</Link>
          </li>
          <li>
            <Link to="/About">About</Link>
          </li>
          <li>
            <Link to="/Products">Products</Link>
          </li>
          <li>
            <Link to="/Services">Services</Link>
          </li>
          <li>
            <Link to="/Contact">Contact</Link>
          </li>
          
           <li>
            <Link to="/Register">Register</Link>
          </li>
           <li>
            <Link to="/Cart">Cart: {totalQuantity}</Link>
          </li>
          <li>
           {user ? (
            <div onClick={handleLogout}>Logout</div>
          ) : (
            <Link to="/Login">Login</Link>
          )}
          </li>
          <li>
           <div> User : {user ? user.name : ''} </div>
          </li>
        </ul>
      </nav>
    </div>
  )
}

export default Header