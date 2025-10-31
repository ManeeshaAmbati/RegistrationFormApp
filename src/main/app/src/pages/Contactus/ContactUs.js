import React,{useState,useContext} from 'react';
import '../../assets/css/ContactUs.css';
import { postContactUs } from "../../helpers/utilities";
import { StoreContext } from "../../context/StoreContext";
import { toast } from 'react-toastify';
function ContactUs() {
	
	const { token } = useContext(StoreContext); // token = userId
	  const [formData, setFormData] = useState({
	    firstName: "",
	    lastName: "",
	    email: "",
	    message: "",
	  });

	  const handleChange = (e) => {
	    setFormData({ ...formData, [e.target.name]: e.target.value });
	  };

	  const handleSend = async (e) => {
	    e.preventDefault();
	    try {
	      if (!token) {
	        alert("You must be logged in to send a message");
			
	        return;
	      }

	      const response = await postContactUs(token, formData);
	      //alert(response); // e.g. "Your message has been received!"
		  toast.success("you message send successfully");
		  
	      setFormData({ firstName: "", lastName: "", email: "", message: "" });
	    } catch (error) {
	      alert("Failed to send message!");
	    }
	  };
	  
  return (
	<section className="py-5">
	    <div className="container">
	        <div className="row justify-content-center">
	            <div className="col-lg-8">
	                {/*<div className="contact-form p-5 shadow-sm bg-white">
	                    <h2 className="text-center mb-4">Get in Touch</h2>
	                    <form>
	                        <div className="row g-3">
	                            <div className="col-md-6">
	                                <input type="text" className="form-control custom-input" placeholder="First Name"/>
	                            </div>
	                            <div className="col-md-6">
	                                <input type="text" className="form-control custom-input" placeholder="Last Name"/>
	                            </div>
	                            <div className="col-12">
	                                <input type="email" className="form-control custom-input" placeholder="Email Address"/>
	                            </div>
	                            <div className="col-12">
	                                <textarea className="form-control custom-input" rows="5" placeholder="Your Message"></textarea>
	                            </div>
	                            <div className="col-12">
	                                <button className="btn btn-primary w-100 py-3" type="submit">Send Message</button>
	                            </div>
	                        </div>
	                    </form>
	                </div>*/}
					
					<div className="contact-form p-5 shadow-sm">
					  <h2 className="text-center mb-4">Get in Touch</h2>
					  <form>
					    <div className="row g-3">
					      <div className="col-md-6">
					        <input 
							   name="firstName" 
							   type="text"
							   className="form-control custom-input" 
							   value={formData.firstName}
							   onChange={handleChange}
							   placeholder="First Name"/>
					      </div>
					      <div className="col-md-6">
					        <input 
							    name="lastName" 
								type="text" 
								className="form-control custom-input" 
								value={formData.lastName}
							    onChange={handleChange}
								placeholder="Last Name"/>
					      </div>
					      <div className="col-12">
					        <input 
							    name="email" 
							    type="email" 
								className="form-control custom-input" 
								value={formData.email}
								onChange={handleChange}
								placeholder="Email Address"/>
					      </div>
					      <div className="col-12">
					        <textarea 
							  name="message"
							   className="form-control custom-input" 
							   rows="5" 
							   value={formData.message}
							   onChange={handleChange}
							   placeholder="Your Message"></textarea>
					      </div>
					      <div className="col-12">
					        <button className="btn btn-primary w-100 py-3"  type="button"  onClick={handleSend}>Send Message</button>
					      </div>
					    </div>
					  </form>
					</div>

	            </div>
	        </div>
	    </div>
	</section>
  );
}

export default ContactUs;


