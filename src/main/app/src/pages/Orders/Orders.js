
import React,{useContext,useState,useEffect} from 'react';
import {StoreContext} from '../../context/StoreContext';
import {getOrdersByUserId, getFoodDetails,getFoodById} from '../../helpers/utilities';
import {logo} from '../../assets/images/logo';

function Orders() {
	const {token}=useContext(StoreContext);
	const [data,setData]=useState([]);
	const [foods, setFoods] = useState([]);
	
	
	
	const fetchOrders = async () => {
	    try {
	      if (!token) return;
	      const data = await getOrdersByUserId(token);
	      setData(data);
	    } catch (error) {
	      console.error("Failed to fetch orders:", error);
	    }
	  };
	  
	  const fetchFoods = async () => {
	     try {
	       const res = await getFoodDetails();
		   console.log(res.data);
	       setFoods(res.data); // your getFoodDetails returns {data}
	     } catch (error) {
	       console.error("Failed to fetch foods:", error);
	     }
	   };


	  useEffect(() => {
		
	    fetchOrders();
		fetchFoods();
	  }, [token]);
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
							   
							   <td>
							     {order.orderItems.map((item, index) => {
							       const food = foods.find(f => f.id === item.productId); // match productId
							       const productName = food ? food.name : "Unknown Product";

							       return index === order.orderItems.length - 1
							         ? `${productName} x ${item.quantity}`
							         : `${productName} x ${item.quantity}, `;
							     })}
							   </td>

							   <td>&#8377;{order.totalAmount.toFixed(2)}</td>
							   <td>Items:{order.orderItems.length}</td>
							   <td className="fw-bold text-capitalize">&#x25cf;{order.status}</td>
							   <td>
							      <button className="btn btn-sm btn-warning" onClick={fetchOrders}>
								   <i className="bi bi-arrow-clockwise"/>
								  </button>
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

export default Orders;