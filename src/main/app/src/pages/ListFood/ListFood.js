
import React, {useContext }  from 'react';
import { getFoodDetails,deleteFood } from '../../helpers/utilities';
import { useState,useEffect } from 'react';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext'; 
function ListFood() {
	const { fetchFoodList } = useContext(StoreContext); 
	
	const [list,setList]=useState([]);
	const fetchList=async ()=>{
		const result=await getFoodDetails();
		console.log(result.data);
		if(result.status===200)
		{
			setList(result.data);
		}
		else{
			toast.error("error fetching food details");
		}
		
	}
	/*const removeFood=async(foodid)=>{
		const result=await deleteFood(foodid);
		await fetchList();
		if(result.status===200)
		{
			setList(result.data);
		}
		else{
			toast.error("error fetching food details");
		}
	}*/
	const removeFood = async (foodid) => {
	  try {
	    const result = await deleteFood(foodid);
	    if (result.status === 200 || result.status === 204) {
	      toast.success("Food deleted successfully");
	      fetchList(); // refresh table
		      
		  fetchFoodList(); 
	    } else {
	      toast.error("Error deleting food");
	    }
	  } catch (error) {
	    toast.error("Error deleting food");
	    console.error(error);
	  }
	};

	useEffect(()=>{
		fetchList();
	},[]);
  return (
	<div className="py-5 row justify-content-center">
		<div className="col-11 card">
			<table className="table">
			  <thead>
			     <tr>
				 	<th>Image</th>
					<th>Name</th>
					<th>category</th>
					<th>price</th>
					<th>Action</th>
					
				 </tr>
			  </thead>
			  <tbody>
			  	{
					list.map((item,index)=>{
						return(
							<tr key={index}>
							 <td>
							    <img src={item.imageurl}  height={48} width={48}/>
							 </td>
							 <td>{item.name}</td>
							 <td>{item.category}</td>
							 <td>{item.price}</td>
							 <td className="text-danger">
							    <i className="bi bi-x-circle-fill" onClick={()=>removeFood(item.id)}></i>
							 </td>
							</tr>
						)
					})
					
				}
					
			  </tbody>
			 </table>
		</div>
	
	
	 </div>
  );
}

export default ListFood;
