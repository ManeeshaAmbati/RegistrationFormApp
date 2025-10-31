import React,{ useContext,useState } from "react";
import "../../assets/css/PlaceOrder.css";
import {logo} from '../../assets/images/logo';
import {placeOrder} from "../../helpers/utilities";
import { useNavigate } from 'react-router-dom';
import {StoreContext} from '../../context/StoreContext';
import { toast } from 'react-toastify';
function PlaceOrder() {
	const {foodList,quantities,setQuantities,token,setCartItemss}=useContext(StoreContext);
	const cartItems=foodList.filter(food=>quantities[food.id]>0);
	const subtotal=cartItems.reduce((acc,food)=>acc+food.price*quantities[food.id],0);
	const shipping=subtotal===0?0.0:10;
	const tax=subtotal*0.05;
	const total=subtotal+shipping+tax;
	const navigate = useNavigate();
	
	   const [firstName, setFirstName] = useState("");
	   const [lastName, setLastName] = useState("");
	   const [email, setEmail] = useState("");
	   const [phone, setPhone] = useState("");
	   const [address, setAddress] = useState("");
	   const [country, setCountry] = useState("India");
	   const [state, setState] = useState("Telangana");
	   const [zip, setZip] = useState("");
	   const [cardNumber, setCardNumber] = useState("");
	   const [expiry, setExpiry] = useState("");
	   const [cvv, setCvv] = useState("");
	   const [loading, setLoading] = useState(false);
	  

	   const handlePayNow = async (e) => {
	     e.preventDefault();
	     if (cartItems.length === 0) {
	      
	       return;
	     }

	     setLoading(true);

	     const orderItems = cartItems.map((item) => ({
	       productId: item.id,
	       quantity: quantities[item.id],
	       price: item.price,
	     }));

	     const orderData = {
	       userId: token,
	       firstName,
	       lastName,
	       email,
	       phoneNumber: phone,
	       address,
	       country,
	       state,
	       zip,
	       orderItems,
		   totalAmount:total
	     };
          
		 

	     try {
	       const response = await placeOrder(orderData);
	       console.log("Order placed:", response);
	      
		   toast.success(`Payment Successful!.Your order is confirmed.`);
		   navigate("/orders");
		   setQuantities({}); 
		   setCartItemss({}); 
	     } catch (error) {
	       console.error("Error placing order:", error);
	      
		   toast.error("Payment Failed! Try again.");
	     } finally {
	       setLoading(false);
	     }
	   };
	   const isFormValid = () => {
	   		   return (
	   		     firstName.trim() &&
	   		     lastName.trim() &&
	   		     email.trim() &&
	   		     phone.trim().length === 10 &&
	   		     address.trim() &&
	   		     zip.trim() &&
	   		     cardNumber.length === 16 &&
	   		     /^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) &&
	   		     cvv.length === 3
	   		   );
	   		 };

  return (
    <div className="container mt-3">
	<div className="py-3 text-center">
	       <img className="d-block mx-auto" src={logo.foodparcel} alt="" width="98" height="98"/>
	      
	      </div>
      <div className="row">
        {/* Cart Section */}
        <div className="col-md-4 order-md-2 mb-4">
          <h4 className="d-flex justify-content-between align-items-center mb-3">
            <span className="text-muted">Your cart</span>
            <span className="badge badge-secondary badge-pill">{cartItems.length}</span>
          </h4>
          <ul className="list-group mb-3">
            {cartItems.map(item=>(
				<li className="list-group-item d-flex justify-content-between lh-condensed">
		              <div>
		                <h6 className="my-0">{item.name}</h6>
		                <small className="text-muted">Qty:{quantities[item.id]}</small>
		              </div>
		              <span className="text-muted">&#8377;{item.price*quantities[item.id]}</span>
	            </li>
			))}
            <li className="list-group-item d-flex justify-content-between lh-condensed">
              <div>
               
			  <span className="text-muted">Shipping</span>
              </div>
              <span className="text-muted">&#8377;{subtotal===0?0.0:subtotal.toFixed(2)}</span>
            </li>
            <li className="list-group-item d-flex justify-content-between lh-condensed">
              <div>
               
                <span className="text-muted">Tax</span>
              </div>
              <span className="text-muted">&#8377;{tax.toFixed(2)}</span>
            </li>
           
            <li className="list-group-item d-flex justify-content-between">
              <span>Total (INR)</span>
              <strong>&#8377;{total.toFixed(2)}</strong>
            </li>
          </ul>

          
        </div>

        {/* Billing Address Section */}
        <div className="col-md-6 order-md-1">
          <h4 className="mb-3">Billing address</h4>
          <form className="needs-validation" onSubmit={handlePayNow} noValidate>
            <div className="row">
              <div className="col-md-6 mb-3">
                <label htmlFor="firstName">First name</label>
                <input
                  type="text"
                  className="form-control"
                  id="firstName"
				  value={firstName}                 // bind to state
				  onChange={(e) => setFirstName(e.target.value)} // update state
                  required
                />
               
              </div>
			  

              <div className="col-md-6 mb-3">
                <label htmlFor="lastName">Last name</label>
                <input
                  type="text"
                  className="form-control"
                  id="lastName"
				  value={lastName}                 // bind to state
				  onChange={(e) => setLastName(e.target.value)} // update state
                  required
                />
                
              </div>
            </div>

            <div className="mb-3">
              <label htmlFor="email">Email</label>
              <div className="input-group">
                <div className="input-group-prepend">
                  <span className="input-group-text">@</span>
                </div>
                <input
                  type="text"
                  className="form-control"
                  id="emai"
                  placeholder="Email"
				  value={email}                 // bind to state
				  onChange={(e) => setEmail(e.target.value)} // update state
                  required
                />
                
              </div>
            </div>

			<div className="mb-3">
	              <label htmlFor="phone">Phone Number</label>
	              <div className="input-group">
	                
	                <input
	                  type="number"
	                  className="form-control"
	                  id="phone"
	                  placeholder="9876543210"
					  value={phone}                 // bind to state
					 onChange={(e) => setPhone(e.target.value)} // update state
	                  required
	                />
	                
	              </div>
	          </div>

            <div className="mb-3">
              <label htmlFor="address">Address</label>
              <input
                type="text"
                className="form-control"
                id="address"
                placeholder="1234 Main St"
				value={address}                 // bind to state
	            onChange={(e) => setAddress(e.target.value)} // update state
                required
              />
              
            </div>
			

            <div className="row">
              <div className="col-md-5 mb-3">
                <label htmlFor="country">Country</label>
                <select className="custom-select d-block w-100" id="country" required>
                  <option value="">Choose...</option>
                  <option>India</option>
                </select>
               
              </div>
              <div className="col-md-4 mb-3">
                <label htmlFor="state">State</label>
                <select className="custom-select d-block w-100" id="state" required>
                  <option value="">Choose...</option>
                  <option>Telangana</option>
                </select>
                
              </div>
              <div className="col-md-3 mb-3">
                <label htmlFor="zip">Zip</label>
                <input type="text" className="form-control" id="zip" placeholder="500001" value={zip} onChange={(e) => setZip(e.target.value)} required />
                
              </div>
            </div>

            <hr className="mb-4" />
            
           

           {/* <h4 className="mb-3">Payment</h4>

            <div className="d-block my-3">
              <div className="custom-control custom-radio">
                <input
                  id="credit"
                  name="paymentMethod"
                  type="radio"
                  className="custom-control-input"
                  defaultChecked
                  required
                />
                <label className="custom-control-label" htmlFor="credit">
                  Credit card
                </label>
              </div>
              <div className="custom-control custom-radio">
                <input
                  id="debit"
                  name="paymentMethod"
                  type="radio"
                  className="custom-control-input"
                  required
                />
                <label className="custom-control-label" htmlFor="debit">
                  Debit card
                </label>
              </div>
              <div className="custom-control custom-radio">
                <input
                  id="paypal"
                  name="paymentMethod"
                  type="radio"
                  className="custom-control-input"
                  required
                />
                <label className="custom-control-label" htmlFor="paypal">
                  Paypal
                </label>
              </div>
            </div>*/}

    

           {/* <hr className="mb-4" />*/}
            {/*<button className="btn btn-primary btn-lg btn-block" type="submit" disabled={cartItems===0}>
              Continue to checkout
            </button>*/}
			
			
			{/*
	           <h4 className="mb-3">Payment Details</h4>
	           <div className="mb-3">
	             <label htmlFor="cardNumber">Card Number</label>
	             <input
	               type="text"
	               className="form-control"
	               id="cardNumber"
	               placeholder="4111 1111 1111 1111"
	               value={cardNumber}
	               onChange={(e) => setCardNumber(e.target.value)}
	               required
	             />
	           </div>

	           <div className="row">
	             <div className="col-md-6 mb-3">
	               <label htmlFor="expiry">Expiry Date (MM/YY)</label>
	               <input
	                 type="text"
	                 className="form-control"
	                 id="expiry"
	                 placeholder="12/26"
	                 value={expiry}
	                 onChange={(e) => setExpiry(e.target.value)}
	                 required
	               />
	             </div>
	             <div className="col-md-6 mb-3">
	               <label htmlFor="cvv">CVV</label>
	               <input
	                 type="password"
	                 className="form-control"
	                 id="cvv"
	                 placeholder="123"
	                 value={cvv}
	                 onChange={(e) => setCvv(e.target.value)}
	                 required
	               />
	             </div>
	           </div>*/}
			   
			   
			   <h4 className="mb-3">Payment Details</h4>

			   {/* Card Number */}
			   <div className="mb-3">
			     <label htmlFor="cardNumber">Card Number</label>
			     <input
			       type="text"
			       className="form-control"
			       id="cardNumber"
			       placeholder="4111 1111 1111 1111"
			       value={cardNumber}
			       onChange={(e) => {
			         const value = e.target.value.replace(/\D/g, ""); // allow only numbers
			         if (value.length <= 16) setCardNumber(value);
			       }}
			       required
			     />
			     {cardNumber.length > 0 && cardNumber.length !== 16 && (
			       <small className="text-danger">Card number must be 16 digits</small>
			     )}
			   </div>

			   {/* Expiry Date */}
			   <div className="row">
			     <div className="col-md-6 mb-3">
			       <label htmlFor="expiry">Expiry Date (MM/YY)</label>
			       <input
			         type="text"
			         className="form-control"
			         id="expiry"
			         placeholder="12/26"
			         value={expiry}
			         onChange={(e) => {
			           let value = e.target.value.replace(/[^0-9/]/g, ""); // allow only numbers and /
			           if (value.length <= 5) setExpiry(value);
			         }}
			         required
			       />
			       {expiry && !/^(0[1-9]|1[0-2])\/\d{2}$/.test(expiry) && (
			         <small className="text-danger">Enter a valid expiry (MM/YY)</small>
			       )}
			     </div>

			     {/* CVV */}
			     <div className="col-md-6 mb-3">
			       <label htmlFor="cvv">CVV</label>
			       <input
			         type="password"
			         className="form-control"
			         id="cvv"
			         placeholder="123"
			         value={cvv}
			         onChange={(e) => {
			           const value = e.target.value.replace(/\D/g, ""); // only digits
			           if (value.length <= 3) setCvv(value);
			         }}
			         required
			       />
			       {cvv.length > 0 && cvv.length !== 3 && (
			         <small className="text-danger">CVV must be 3 digits</small>
			       )}
			     </div>
			   </div>


	          {/* <div style={{ display: "flex", justifyContent: "center" }}>
	             <button
	               className="btn btn-primary btn-lg"
	               type="submit"
	               disabled={cartItems.length === 0}
	             >
	               Pay Now
	             </button>
	           </div>*/}
			   <div style={{ display: "flex", justifyContent: "center" }}>
			                <button className="btn btn-primary custom-btn" type="submit"  style={{ padding: "10px 55px", fontSize: "1rem",marginBottom: "15px"  }}
							 /*disabled={cartItems.length === 0 || loading || !isFormValid()}*/
							  disabled={cartItems.length === 0 || loading || !isFormValid()}>
			                  {loading ? "Processing..." : "Pay Now"}
			                </button>
			              </div>

			             

	          
		{/*<div style={{ display: "flex", justifyContent: "center" }}>
			  <button className="btn btn-primary btn-lg" type="submit" disabled={cartItems.length===0}>
			    Continue to checkout
			  </button>
			</div>*/}

          </form>
        </div>
      </div>

      
    </div>
  );
}

export default PlaceOrder;
