
import { createContext, useState, useEffect } from 'react';
import {getFoodDetails,addToCart ,decrementCartItem  } from '../helpers/utilities';
export const StoreContext=createContext(null);
export const StoreContextProvider=(props)=>{
	
	const [foodList,setFoodList]=useState([]);
	const [quantities,setQuantities]=useState({});
	const [token,setToken]=useState("");
	const [cartItemss, setCartItemss] = useState({});
	
	/*const increaseQty=(foodId)=>{
		setQuantities((prev)=>({...prev,[foodId]:(prev[foodId]||0)+1}));
		
	}
	*/
	
	/*const increaseQty = async (foodId) => {
	  setQuantities((prev) => {
	    const newQty = (prev[foodId] || 0) + 1;

	    // Call backend API after updating quantity
	    const cartData = {
	      userId: token,       // replace with logged-in user's ID
	      foodId: foodId,
	      quantity: 1      // increment by 1 each time
	    };

	    addToCart(cartData)
	      .then((res) => {
	        console.log("Cart updated:", res);
	      })
	      .catch((err) => {
	        console.error("Failed to add to cart:", err);
	      });

	    return { ...prev, [foodId]: newQty };
	  });
	};*/
	const increaseQty = async (foodId) => {
		setQuantities((prev)=>({...prev,[foodId]:(prev[foodId]||0)+1}));
	  
	  const cartData = {
	    userId: parseInt(token),
	    foodId: foodId,
	    items: {
	      [foodId]: 1 
	    }
	  };

	  try {
	    const res = await addToCart(cartData);
	    console.log("Cart updated:", res);
	  } catch (err) {
	    console.error("Error adding to cart:", err);
	  }
	};
	/*const decreaseQty=(foodId)=>{
		setQuantities((prev)=>({...prev,[foodId]:prev[foodId]>0?prev[foodId]-1:0}));
	}*/
	
	const decreaseQty = async (foodId) => {
	  setQuantities((prev) => {
	    const newQty = (prev[foodId] || 0) - 1;

	    if (newQty >= 0) {
	     decrementCartItem (token, foodId) // replace 1 with logged-in userId
	        .then((res) => {
	          console.log("Cart updated:", res);
	        })
	        .catch((err) => {
	          console.error("Failed to remove from cart:", err);
	        });
	    }

	    return { ...prev, [foodId]: Math.max(newQty, 0) };
	  });
	};
	
	const removeFromCart=(foodId)=>{
		setQuantities((prevQuantities)=>{
			const updatedquantities={...prevQuantities};
			delete updatedquantities[foodId];
			return updatedquantities;
		})
	}
		
	const fetchFoodList=async()=>{
		const result=await getFoodDetails();
		setFoodList(result.data);
		console.log(result.data);
	}
	const contextValue={
		foodList,
		increaseQty,
		decreaseQty,
		quantities,
		setQuantities,
		removeFromCart,
		token,
		setToken,
		cartItemss,
		setCartItemss,
		fetchFoodList 
	}
	useEffect(()=>{
		async function loadData()
		{
			await fetchFoodList();
		}
		loadData();
	},[])
	return (
		<StoreContext.Provider value={contextValue}>
		   {props.children}
		</StoreContext.Provider>
	);
}