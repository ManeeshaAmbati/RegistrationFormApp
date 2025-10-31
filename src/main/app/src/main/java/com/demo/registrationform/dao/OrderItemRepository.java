package com.demo.registrationform.dao;

import com.demo.registrationform.model.OrderItemEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderItemRepository extends JpaRepository<OrderItemEntity, Integer> {
    // fetch all order items by orderId
    List<OrderItemEntity> findByOrder_OrderId(int orderId);
}
