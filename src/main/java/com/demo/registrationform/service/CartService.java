package com.demo.registrationform.service;

import com.demo.registrationform.request.CartRequest;
import com.demo.registrationform.response.CartResponse;

public interface CartService {
	
	CartResponse addToCart(CartRequest request);
	
    CartResponse getCartByUserId(Integer userId);
    String clearCart(Integer userId);
    String decreaseItemQuantity(Integer userId, Integer productId);

}
