import React from 'react';
import {useParams} from 'react-router-dom';
import { useState, useEffect,useContext } from "react"; 
import {StoreContext} from '../../context/StoreContext';
import { getFoodById } from "../../helpers/utilities"; 
import {useNavigate  } from 'react-router-dom';
function FoodDetails() {
	const {id}=useParams();
	const {increaseQty}=useContext(StoreContext);
	const navigate=useNavigate();
	
	const [data,setData]=useState({});
	const fetchFoodDetails=async (id)=>{
		const result=await getFoodById(id);
		setData(result.data);
		console.log(result.data);
	}
	
	useEffect(()=>{
		fetchFoodDetails(id);
	},[id])
	const addToCart=()=>{
		increaseQty(data.id);
		navigate("/cart");
	}
	
  return (
	<section /*className="py-5"*/ /*style={{ paddingTop: "0", paddingBottom: "0" }}*/>
        <div className="container px-4 px-lg-5 ">
            <div className="row gx-4 gx-lg-5 align-items-center my-5">
                <div className="col-md-4"><img className="card-img-top mb-5 mb-md-0" src={data.imageurl} alt="..." /></div>
                <div className="col-md-6">
                    <div className="fs-7 mb-1">Category:<span className="badge text-bg-warning">{data.category}</span></div>
				  

				  

                    <h1 className="display-5 fw-bolder">{data.name}</h1>
                    <div className="fs-5 mb-2">
                       
                        <span>&#8377;{data.price}</span>
                    </div>
                    <p className="lead">{data.description}</p>
                    <div className="d-flex">
                        <button className="btn btn-outline-dark flex-shrink-0" type="button" onClick={addToCart}>
                            <i className="bi-cart-fill me-1"></i>
                            Add to cart
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>
  );
}

export default FoodDetails;


