package com.demo.registrationform.dao;

import org.springframework.data.repository.CrudRepository;
import org.springframework.stereotype.Repository;

import com.demo.registrationform.model.User;


@Repository
public interface Logindao extends CrudRepository<User,Long>{

	User findByEmail(String email);

	
	

}
