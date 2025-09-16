import React,{useState} from 'react'

import { useDispatch } from 'react-redux';
import {Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Login() {
  const [logindata, setLogindata] = useState({ name: "", password: "" });
  const [error, setError] = useState(null);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const loginHandler = (e) => {
    setLogindata((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const submitHandler = async (e) => {
    e.preventDefault();
    try {
      // Fetch user data from the server
      const response = await axios.get('http://localhost:3000/userData');
      const users = response.data;

      // Validate user credentials
      const user = users.find(
        (u) => u.name === logindata.name && u.password === logindata.password
      );

      if (user) {
        // Dispatch login action
        dispatch({ type: 'LOGIN_SUCCESS', payload: { name: user.name } });

        // Redirect to home page
        navigate('/Home');
      } else {
        setError('Invalid username or password');
      }
    } catch (err) {
      console.error('Error fetching user data:', err);
      setError('Failed to login. Please try again later.');
    }
  };

  return (
    <div>
       <div className='container'>

      <div className='row'> 
        <div className='col-md-4 offset-md-4'> 
        <form onSubmit={submitHandler}>
        <h2 className='text-center'>Login</h2>

        {error && <p style={{ color: 'red' }}>{error}</p>}

        <div className='form-group'>
          <input
            type="text"
            name="name" className='form-control'
            value={logindata.name}
            onChange={loginHandler}
            placeholder="Enter Username"
            required
          />
        </div>

        <div className='form-group'>
          <input
            type="password"
            name="password" className='form-control'
            value={logindata.password}
            onChange={loginHandler}
            placeholder="Enter Password"
            required
          />
        </div>
<div className='text-center'>
<button className='btn btn-success' type="submit">Login</button>  
</div>
        </form>
        </div>     
      </div>

      <div className='text-center mt-3'>
          <p> If not register Please <Link to="/Register">Sign up </Link> </p>
        </div>
      
    </div>
    </div>
  )
}

export default Login