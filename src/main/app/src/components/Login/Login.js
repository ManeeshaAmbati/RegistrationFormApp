import React, { useState,useContext } from 'react';
import '../../assets/css/LoginPage.css';
import { postLogin,getCartItems } from '../../helpers/utilities';
import { useNavigate } from 'react-router-dom';
import {StoreContext} from '../../context/StoreContext';
import { toast } from 'react-toastify';
function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
 const {setToken}= useContext(StoreContext);
 const { setCartItemss,setQuantities }=useContext(StoreContext);
  
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    /*try {
      const res = await postLogin(email, password);
	  
	  if (res === "Login successful!") {
	    localStorage.setItem("email", email);  // 👈 add this
	    
	    if (email === "priya@gmail.com") {
	      navigate("/list"); 
	    } else {
	      navigate("/home"); 
		  setToken(res.token);
		  localStorage.setItem('token',res.token);
	    }
	  }	else {
	        alert("Invalid credentials");
	      }
	    } catch (err) {
	      console.error("Login error:", err);
	      alert("Something went wrong");
	    }

*/
		try {
		    const res = await postLogin(email, password); // res is now an object
		
		    if (res.message === "Login successful!") {
		      // Store email and userId in localStorage
		      localStorage.setItem("email", res.email);
		      localStorage.setItem("userId", res.id);
			  setToken(res.id); 
			 
		
		      // Navigate based on email
		      if (res.email === "priya@gmail.com") {
		        navigate("/list");
		      } else {
				
				const cartData = await getCartItems(res.id);

				  if (cartData && cartData.items) {
				    setCartItemss(cartData.items);
				    setQuantities(cartData.items); // ✅ update local quantities state
				  }
		        navigate("/home");
				
		      }
		    } else {
		      alert(res.message); // show backend error message
		    }
		  } catch (err) {
		    console.error("Login error:", err);
		   // alert("Something went wrong");
			toast.error("you are not a Registered user");
		  }
  };
  
  const handleRegisterClick = (e) => {
    e.preventDefault();
    navigate('/register');
  };

  return (
  <div className="login-page">
    <div className="login-container">
	<h1 className="restaurant-name">🍴 Priya’s Restaurant</h1>
      <h2 className="login-heading">Login</h2>
      <form onSubmit={handleSubmit} className="login-form">
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="login-input"
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="login-input"
          required
        />
        <button type="submit" className="login-button">Login</button>
      </form>

      <p>
        Don’t have an account?{' '}
        <span
          onClick={handleRegisterClick}
          style={{ cursor: 'pointer', color: 'blue', textDecoration: 'underline' }}
        >
          Register Now
        </span>
      </p>
    </div>
  </div>
  );
}

export default LoginPage;
