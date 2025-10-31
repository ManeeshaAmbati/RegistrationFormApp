import React, { useState } from 'react';
import '../../assets/css/Register.css'; 
import { postdetails } from '../../helpers/utilities';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';

function Register() {
  const [name, setName] = useState('');
  const [mobileNumber, setMobileNumber] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
	if (password !== confirmPassword) {
	      alert("❌ Passwords do not match!");
	      return;
	    }

    try {
      const result = await postdetails(name, mobileNumber, email, password);
	  toast.success("Registration Completed.Please Login");
	  navigate("/")
	  
    } catch (error) {
      console.error("Registration error:", error);
	  toast.error("X Registration failed");
    }
  };
  const handleRegisterClick = (e) => {
      e.preventDefault();  // prevent default anchor behavior
      navigate('/'); // programmatic navigation
    };

  return (
	<div className="register-page">
    <div className="register-container">
      <h2 className="register-title">Register</h2>
      <form className="register-form" onSubmit={handleSubmit}>
        
        <label>Name</label>
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <label>Mobile Number</label>
        <input
          type="tel"
          name="mobileNumber"
          placeholder="Enter your mobile number"
          value={mobileNumber}
          onChange={(e) => setMobileNumber(e.target.value)}
          required
        />

        <label>Email</label>
        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <label>Password</label>
        <input
          type="password"
          name="password"
          placeholder="Enter your password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
		<label>Confirm Password</label>
		        <input
		          type="password"
		          name="confirmPassword"
		          placeholder="Confirm your password"
		          value={confirmPassword}
		          onChange={(e) => setConfirmPassword(e.target.value)}
		          required
		        />

        <button type="submit" className="register-btn">Register</button>
      </form>
		<p style={{ textAlign: 'center', marginTop: '10px' }}>
		  Already have an account?{' '}
		  <a
		    href="/"
		    onClick={handleRegisterClick}
		    style={{
		      cursor: 'pointer',
		      color: 'blue',
		      textDecoration: 'underline'
		    }}
		  >
		    Login Now
		  </a>
		</p>

    </div>
  </div>
  );
}

export default Register;
