import axios from "axios";

const BASE_URL="http://localhost:8080/";

export const postLogin=async (email,password)=>{
	const response =await axios.post(`${BASE_URL}login`,{email,password});
	return response.data;
};

export const postdetails=async (name,mobileNumber,email,password)=>{
	const {data} =await axios.post(`${BASE_URL}register`,{name,mobileNumber,email,password});
	return data;
};

export const addFooddetails=async (formdata)=>{
	const response =await axios.post(`${BASE_URL}foods`,formdata,	{
	   headers: { "Content-Type": "multipart/form-data" }});
	return response;
};

export const getFoodDetails=async()=>{
	const response=await axios.get(`${BASE_URL}foods`,);
	return response;
}
export const deleteFood=async (foodid)=>{
	
	const response = await axios.delete(`${BASE_URL}foods/${foodid}`);
	return response;
	
}

export const getFoodById = async (id) => {
 
    const response = await axios.get(`${BASE_URL}foods/${id}`);
    return response; 

};

export const addToCart = async (cartData) => {
  try {
    const response = await axios.post(`${BASE_URL}api/cart/add`, cartData);
    return response.data; // returns CartResponse
  } catch (error) {
    console.error("Add to cart error:", error);
    throw error;
  }
};

export const decrementCartItem  = async (userId, productId) => {
  try {
    const response = await axios.put(`${BASE_URL}api/cart/${userId}/${productId}`);
    return response.data; // returns String message from backend
  } catch (error) {
    console.error("Error removing from cart:", error);
    throw error;
  }
};

export const getCartItems = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}api/cart/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching cart items:", error);
    throw error;
  }
};



// Place a new order
export const placeOrder = async (orderData) => {
  try {
    const response = await axios.post(`${BASE_URL}api/orders`, orderData);
    return response.data;
  } catch (error) {
    console.error("Error placing order:", error);
    throw error;
  }
};

// Get all orders
export const getAllOrders = async () => {
  try {
    const response = await axios.get(`${BASE_URL}api/orders`);
    return response.data;
  } catch (error) {
    console.error("Error fetching orders:", error);
    throw error;
  }
};

// Get order by ID
export const getOrderById = async (orderId) => {
  try {
    const response = await axios.get(`${BASE_URL}api/orders/${orderId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching order:", error);
    throw error;
  }
};

// Get orders by user ID
export const getOrdersByUserId = async (userId) => {
  try {
    const response = await axios.get(`${BASE_URL}api/orders/user/${userId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching user orders:", error);
    throw error;
  }
};

// Update order status
export const updateOrderStatus = async (orderId, status) => {
  try {
    const response = await axios.put(`${BASE_URL}api/orders/${orderId}/status`, null, {
      params: { status },
    });
    return response.data;
  } catch (error) {
    console.error("Error updating order status:", error);
    throw error;
  }
};

// Delete order
export const deleteOrder = async (orderId) => {
  try {
    const response = await axios.delete(`${BASE_URL}api/orders/${orderId}`);
    return response.data; // returns message from backend
  } catch (error) {
    console.error("Error deleting order:", error);
    throw error;
  }
};

export const postContactUs = async (userId, contactData) => {
  try {
    const response = await axios.post(`${BASE_URL}api/contact/${userId}`, contactData);
    return response.data;
  } catch (error) {
    console.error("Error sending contact us message:", error);
    throw error;
  }
};
