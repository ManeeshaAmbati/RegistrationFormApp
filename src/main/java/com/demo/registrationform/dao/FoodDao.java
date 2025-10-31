package com.demo.registrationform.dao;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.demo.registrationform.model.FoodEntity;

@Repository
public interface FoodDao extends CrudRepository<FoodEntity,Integer>{

}
