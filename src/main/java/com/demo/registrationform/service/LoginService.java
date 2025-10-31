package com.demo.registrationform.service;

import org.springframework.stereotype.Service;

import com.demo.registrationform.model.User;
import com.demo.registrationform.request.LoginRequest;
import com.demo.registrationform.response.LoginResponse;

@Service
public interface LoginService  {
	
	/* public String validateLogin(LoginRequest loginrequest); */
	public LoginResponse validateLogin(LoginRequest loginrequest);
	public String addUserDetails(User user);

}
