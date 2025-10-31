
import React,{useContext,useState,useEffect} from 'react';

import {getOrdersByUserId, getFoodDetails,getFoodById, getAllOrders,updateOrderStatus} from '../../helpers/utilities';
import {logo} from '../../assets/images/logo';
import '../../assets/css/UserOrders.css';

function UserOrders() {
	
	const [data,setData]=useState([]);
	const [foods, setFoods] = useState([]);
	
	
	const fetchOrders = async () => {
	  try {
	    const res = await getAllOrders(); 
	    setData(res);
	  } catch (error) {
	    console.error("Failed to fetch orders:", error);
	  }
	};

	  
	  const fetchFoods = async () => {
	     try {
	       const res = await getFoodDetails();
		   console.log(res.data);
	       setFoods(res.data); 
	     } catch (error) {
	       console.error("Failed to fetch foods:", error);
	     }
	   };
	   
	   // Update status
	     const updateStatus = async (event, orderId) => {
	       const newStatus = event.target.value;
	       try {
	         await updateOrderStatus(orderId, newStatus);
	         fetchOrders(); // refresh after update
	       } catch (error) {
	         console.error("Failed to update status:", error);
	       }
	     };
   
	   useEffect(() => {
	       fetchOrders();
	       fetchFoods();
	     }, []);


  return (
	<div className="container">
	   <div className="py-5 row justify-content-center">
	      <div className="col-11 card">
		     <table className="table table-responsive">
			    <tbody>
				   {
					data.map((order,index)=>{
						return(
							<tr key={index}>
							   <td>
							      <img src={logo.deliveryparcel}  height={48} width={48}/>
							   </td>
							 { /* <td>
							   	 {order.orderItems.map((item,index)=>{
									
									if(index===order.orderItems.length-1){
										return item.name+"x"+item.quantity;
									}
									else{
										return item.name+" x "+item.quantity+",";
									}
									
									const productName = getFoodById(item.productId);
									                     return index === order.orderItems.length - 1
									                       ? `${productName} x ${item.quantity}`
									                       : `${productName} x ${item.quantity}, `;
								 })}
							   </td>*/}
							   
							  {/* <td>
							     {order.orderItems.map((item, index) => {
							       const food = foods.find(f => f.id === item.productId); // match productId
							       const productName = food ? food.name : "Unknown Product";

							       return index === order.orderItems.length - 1
							         ? `${productName} x ${item.quantity}`
							         : `${productName} x ${item.quantity}, `;
							     })}
							   </td>*/}
							   <td>
							   <div>
							      {order.orderItems?.length > 0 ? (
		   						       order.orderItems.map((item, index) => {
		   						         const food = foods.find(f => f.id === item.productId);
		   						         const productName = food ? food.name : "Unknown Product";

		   						         return index === order.orderItems.length - 1
		   						           ? `${productName} x ${item.quantity}`
		   						           : `${productName} x ${item.quantity}, `;
		   						       })
		   						     ) : (
		   						       <span>No items</span>
		   						     )}
			                   </div>
							    
								 <div>
								   Address:{order.address}
								 </div>
							   </td>


							   <td>&#8377;{order.totalAmount != null ? order.totalAmount.toFixed(2) : "0.00"}
							  
							  </td>
							   <td>Items:{order.orderItems.length}</td>
							 
							   {/*<td>
							      <button className="btn btn-sm btn-warning" onClick={fetchOrders}>
								   <i className="bi bi-arrow-clockwise"/>
								  </button>
							   </td>*/}
							   
							   <td>
			                       {/* Dropdown for updating status */}
			                       <select
			                         className="form-control"
			                         value={order.status}
			                         onChange={(event) => updateStatus(event, order.orderId)}
			                       >
			                        
			                         <option value="Food Preparing">Food Preparing</option>
			                         <option value="Out for Delivery">Out for Delivery</option>
			                         <option value="Delivered">Delivered</option>
			                       </select>
			                     </td>
							</tr>
						)
					})
				   }
				</tbody>
			 
			 </table>
		  </div>
	   </div>
	
	
	 </div>
  );
}

export default UserOrders;