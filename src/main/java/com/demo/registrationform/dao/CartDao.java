package com.demo.registrationform.dao;

import java.util.Optional;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.demo.registrationform.model.CartEntity;

@Repository
public interface CartDao extends CrudRepository<CartEntity,Integer>{
	 Optional<CartEntity> findByUserId(Integer userId);
	    void deleteByUserId(Integer userId);
}
