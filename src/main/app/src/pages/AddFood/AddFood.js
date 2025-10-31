
import React from 'react';
import {logo} from '../../assets/images/logo';

import { useState,useEffect,useContext } from 'react';
import { addFooddetails } from '../../helpers/utilities';
import { toast } from 'react-toastify';
import { StoreContext } from '../../context/StoreContext';

function AddFood() {
	const { fetchFoodList } = useContext(StoreContext);
	const [image,setImage]=useState(null);
	const [data,setData]=useState({
		name:'',
		description:'',
		price:'',
		category:''
	})
	const onChangeHandler=(event)=>{
		const name=event.target.name;
		const value=event.target.value;
		setData(data=>({...data,[name]:value}))
	}
	
   
	
	const onSubmitHandler=async (event)=>{
		event.preventDefault();
		if(!image)
		{
			toast.error("please select an image");
			return;	
		}
		const formdata=new FormData();
		formdata.append('food',JSON.stringify(data));
		formdata.append('file',image);
		try{
			
			const result=await addFooddetails(formdata);
			
			toast.success("Food added succesfully");
			fetchFoodList(); 
			setData({name:'',description:'',price:'',category:'Biriyani'});
			setImage(null);
				
			
		} catch(error){
			toast.error("Error added food");
		}
		
		
	}
	
	
	
  return (
	<div className="container  mt-3">
	  <div className="row justify-content-center">
	    <div className="card col-md-5" style={{ marginBottom: "15px" }}>
	      <div className="card-body">
	        <h2 className="mb-4">Add Food</h2>
	        <form onSubmit={onSubmitHandler}>
			
			<div className="mb-3">
			     <label htmlFor="image" className="form-label"><img src={ image?URL.createObjectURL(image): logo.upload} width={98} height={98}/></label>
			      <input type="file" className="form-control" id="image" hidden onChange={(e)=>setImage(e.target.files[0])}/>
			 </div>
	          <div className="mb-3">
	            <label htmlFor="name" className="form-label"> Name</label>
	            <input type="text" className="form-control" id="name" required name="name" onChange={onChangeHandler} value={data.name}/>
	          </div>
	         
	          <div className="mb-3">
	            <label htmlFor="message" className="form-label">Description</label>
	            <textarea className="form-control" id="description" rows="5" required name="description" onChange={onChangeHandler} value={data.description}></textarea>
	          </div>
			  
			  <div className="mb-3">
				  	<label htmlFor="category" className="form-label" >Category</label>
					<select name="category" id="category" className="form-control" onChange={onChangeHandler} value={data.category}>
						<option value="Biriyani">Biriyani</option>
						<option value="Cake">Cake</option>
						<option value="Burger">Burger</option>
						<option value="Pizza">Pizza</option>
						<option value="Rolls">Rolls</option>
						<option value="Icecream">Icecream</option>
						<option value="Salad">Salad</option>
						<option value="SoftDrinks">SoftDrinks</option>
						<option value="Sandwich">Sandwich</option>


					</select>
				  	
			   </div>
			   <div className="mb-3">
			   	    <label htmlFor="price" className="form-label">Price</label>
			   	    <input type="number" className="form-control" id="price" required name="price" onChange={onChangeHandler} value={data.price}/>
			   	</div>
			  	         
	          <button type="submit" className="btn btn-primary">Save</button>
	        </form>
	      </div>
	    </div>
	  </div>
	</div>
  );
}

export default AddFood;
