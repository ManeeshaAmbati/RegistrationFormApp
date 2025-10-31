package com.demo.registrationform.service;

import com.demo.registrationform.model.OrderEntity;
import java.util.List;

public interface OrderService {

    OrderEntity placeOrder(OrderEntity order);  // Save new order

    OrderEntity getOrderById(int orderId);      // Fetch by ID

    List<OrderEntity> getAllOrders();           // Fetch all orders

    List<OrderEntity> getOrdersByUserId(int userId); // Fetch orders by user

    OrderEntity updateOrderStatus(int orderId, String status); // Update status

    void deleteOrder(int orderId);              // Delete order
}
