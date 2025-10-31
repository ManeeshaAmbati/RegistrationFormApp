package com.demo.registrationform.service.impl;

import java.util.HashMap;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.demo.registrationform.dao.CartDao;
import com.demo.registrationform.model.CartEntity;
import com.demo.registrationform.request.CartRequest;
import com.demo.registrationform.response.CartResponse;
import com.demo.registrationform.service.CartService;

@Service
public class CartServiceImpl implements CartService{
	
	@Autowired
    private CartDao cartDao;

    @Override
    public CartResponse addToCart(CartRequest request) {
        CartEntity cart = cartDao.findByUserId(request.getUserId()).orElse(
                CartEntity.builder()
                        .userId(request.getUserId())
                        .items(new HashMap<>())
                        .build()
        );

        // merge items
        request.getItems().forEach((foodId, quantity) ->
                cart.getItems().merge(foodId, quantity, Integer::sum));

        CartEntity saved = cartDao.save(cart);

        return CartResponse.builder()
                .id(saved.getId())
                .userId(saved.getUserId())
                .items(saved.getItems())
                .build();
    }

    @Override
    public CartResponse getCartByUserId(Integer userId) {
        CartEntity cart = cartDao.findByUserId(userId).orElse(
                CartEntity.builder()
                        .userId(userId)
                        .items(new HashMap<>())
                        .build()
        );

        return CartResponse.builder()
                .id(cart.getId())
                .userId(cart.getUserId())
                .items(cart.getItems())
                .build();
    }

	
    
    @Override
    @Transactional
    public String clearCart(Integer userId) {
        cartDao.findByUserId(userId).ifPresent(cartDao::delete);
        return "Cart cleared for userId = " + userId;
    }
    
    @Override
    @Transactional
    public String decreaseItemQuantity(Integer userId, Integer productId) {
        CartEntity cart = cartDao.findByUserId(userId)
                .orElseThrow(() -> new RuntimeException("Cart not found for userId: " + userId));

        if (cart.getItems().containsKey(productId)) {
            int currentQty = cart.getItems().get(productId);

            if (currentQty > 1) {
                cart.getItems().put(productId, currentQty - 1); // decrease by 1
            } else {
                cart.getItems().remove(productId); // remove if quantity reaches 0
            }

            cartDao.save(cart);
            return "Decreased quantity of productId " + productId + " for userId " + userId;
        } else {
            throw new RuntimeException("Product " + productId + " not found in cart");
        }
    }




}
