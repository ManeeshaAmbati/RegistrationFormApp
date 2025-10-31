package com.demo.registrationform.service.impl;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.demo.registrationform.dao.OrderRepository;
import com.demo.registrationform.model.OrderEntity;
import com.demo.registrationform.model.OrderItemEntity;
import com.demo.registrationform.service.CartService;
import com.demo.registrationform.service.OrderService;

@Service
@Transactional
public class OrderServiceImpl implements OrderService {

	/*
	 * private final OrderRepository orderRepository;
	 * 
	 * 
	 * private CartService cartService;
	 * 
	 * public OrderServiceImpl(OrderRepository orderRepository) {
	 * this.orderRepository = orderRepository; }
	 */
	
	 private final OrderRepository orderRepository;
	    private final CartService cartService;  // add this

	    public OrderServiceImpl(OrderRepository orderRepository, CartService cartService) {
	        this.orderRepository = orderRepository;
	        this.cartService = cartService; // inject CartService
	    }
    @Override
    public OrderEntity placeOrder(OrderEntity order) {
		/*
		 * // calculate total amount from items double total = 0.0; for (OrderItemEntity
		 * item : order.getOrderItems()) { total += item.getPrice() *
		 * item.getQuantity(); item.setOrder(order); // set relationship }
		 * order.setTotalAmount(total);
		 */
    	 for (OrderItemEntity item : order.getOrderItems()) {
    	        item.setOrder(order); // just set the relationship
    	    }
    	   
//        return orderRepository.save(order);
    	 // Save the order
    	    OrderEntity savedOrder = orderRepository.save(order);

    	    // Clear cart after successful order
    	    cartService.clearCart(order.getUserId());

    	    return savedOrder;
    }

    @Override
    public OrderEntity getOrderById(int orderId) {
        return orderRepository.findById(orderId)
                .orElseThrow(() -> new RuntimeException("Order not found with id " + orderId));
    }

    @Override
    public List<OrderEntity> getAllOrders() {
        return orderRepository.findAll();
    }

    @Override
    public List<OrderEntity> getOrdersByUserId(int userId) {
        return orderRepository.findByUserId(userId);
    }

    @Override
    public OrderEntity updateOrderStatus(int orderId, String status) {
        OrderEntity order = getOrderById(orderId);
        order.setStatus(status);
        return orderRepository.save(order);
    }

    @Override
    public void deleteOrder(int orderId) {
        if (!orderRepository.existsById(orderId)) {
            throw new RuntimeException("Order not found with id " + orderId);
        }
        orderRepository.deleteById(orderId);
    }
}
