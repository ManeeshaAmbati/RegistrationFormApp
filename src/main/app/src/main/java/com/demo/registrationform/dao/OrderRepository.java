package com.demo.registrationform.dao;

import com.demo.registrationform.model.OrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface OrderRepository extends JpaRepository<OrderEntity, Integer> {
    // fetch all orders of a user
    List<OrderEntity> findByUserId(int userId);
}
