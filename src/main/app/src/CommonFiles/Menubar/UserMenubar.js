
import React,{useContext,useState} from "react";
import {logo} from "../../assets/images/logo";
import { Link, useNavigate  } from 'react-router-dom';
import {StoreContext} from '../../context/StoreContext';
function UserMenubar() {
	const [active,setActive]=useState("home");
	const {quantities}=useContext(StoreContext);
	const uniqueItemsInCart=Object.values(quantities).filter(qty=>qty>0).length;
	const navigate = useNavigate();

		
		const handleLogout = () => {
		  
			navigate("/"); 
		};
		const handleOrder = () => {
				  
					navigate("/orders"); 
				};
	
  return (
	<nav className="navbar navbar-expand-lg bg-body-tertiary">
	  <div className="container">
	    <img src={logo.foodparcel} className="foodparcel" width={48} height={48}/>
	    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
	      <span className="navbar-toggler-icon"></span>
	    </button>
	    <div className="collapse navbar-collapse" id="navbarSupportedContent">
	      <ul className="navbar-nav me-auto mb-2 mb-lg-0">
	        <li className="nav-item">
	          <Link className={active==="home"?" nav-link fw-bold active ":" nav-link"} to="/home" onClick={()=>setActive("home")}>Home</Link>
	        </li>
	        <li className="nav-item">
	          <Link className={active==="explore"?" nav-link fw-bold active":" nav-link"} to="/explorefood" onClick={()=>setActive("explore")}>Explore</Link>
	        </li>
			<li className="nav-item">
				 <Link className={active==="contact-us"?" nav-link fw-bold active":" nav-link"} to="/contactus" onClick={()=>setActive("contact-us")}>Contact Us</Link>
			</li>
	      
	      </ul>
	      <div className="usermenubar-right">
		  		<Link to="/cart">
				   <div className="position-relative">
					  <img src={logo.cart} height={32} width={32} className="position-relative"/>
					  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-warning">{uniqueItemsInCart}</span>
					   
					</div>
						   
				</Link>
		  </div>
		  <button 
		  	  			className="btn btn-outline-danger ms-3 btn-sm"
		  	  			onClick={handleOrder}
		  	  		  >
		  	  			Your Orders
		  	  		  </button>
		  {/* Logout Button */}
		  		  <button 
		  			className="btn btn-outline-danger ms-3 btn-sm"
		  			onClick={handleLogout}
		  		  >
		  			Logout
		  		  </button>
	    </div>
	  </div>
	</nav>

  );
}

export default UserMenubar;
