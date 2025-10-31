package com.demo.registrationform.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.registrationform.request.CartRequest;
import com.demo.registrationform.response.CartResponse;
import com.demo.registrationform.service.CartService;

@RestController
@RequestMapping("/api/cart")
public class CartController {
	@Autowired
    private CartService cartService;

    // ➡ Add item to cart
    @PostMapping("/add")
    public ResponseEntity<CartResponse> addToCart(@RequestBody CartRequest request) {
        CartResponse response = cartService.addToCart(request);
        return ResponseEntity.ok(response);
    }
	
	  // ➡ Get cart by userId
	  
	  @GetMapping("/{userId}")
	  public ResponseEntity<CartResponse> getCart(@PathVariable Integer userId) {
		  CartResponse response =cartService.getCartByUserId(userId); 
		  return ResponseEntity.ok(response); 
	  }
	  
		/*
		 * // ➡ Remove item from cart
		 * 
		 * @DeleteMapping("/{userId}/{productId}") public ResponseEntity<String>
		 * removeFromCart(@PathVariable Integer userId,
		 * 
		 * @PathVariable Integer productId) { String result =
		 * cartService.decreaseItemQuantity(userId, productId); return
		 * ResponseEntity.ok(result); }
		 */
	  
	  // ➡ Remove item from cart
	  @PutMapping("/{userId}/{productId}") 
	  public ResponseEntity<String> removeFromCart(@PathVariable Integer userId,
	                                               @PathVariable Integer productId) { 
	      String result = cartService.decreaseItemQuantity(userId, productId);
	      return ResponseEntity.ok(result);
	  }

	 // ➡ Clear cart
	  
	  @DeleteMapping("/{userId}") 
	  public ResponseEntity<String> clearCart(@PathVariable Integer userId) { 
		  cartService.clearCart(userId);
		  return ResponseEntity.ok("Cart cleared successfully"); 
	}
		 
}
