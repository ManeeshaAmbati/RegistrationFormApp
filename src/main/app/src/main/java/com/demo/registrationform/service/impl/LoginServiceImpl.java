package com.demo.registrationform.service.impl;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.demo.registrationform.dao.Logindao;
import com.demo.registrationform.model.User;
import com.demo.registrationform.request.LoginRequest;
import com.demo.registrationform.response.LoginResponse;
import com.demo.registrationform.service.LoginService;

@Service
public class LoginServiceImpl implements LoginService{
	
	@Autowired
	public Logindao loginDao;
	
	/*
	 * public String validateLogin(LoginRequest loginrequest) {
	 * 
	 * User user = loginDao.findByEmail(loginrequest.getEmail());
	 * 
	 * if (user != null && user.getPassword().equals(loginrequest.getPassword())) {
	 * return "Login successful!"; } else { return " Invalid email or password"; } }
	 */
	
	/*
	 * @Override public String validateLogin(LoginRequest loginRequest) { User
	 * existingUser = loginDao.findByEmail(loginRequest.getEmail());
	 * 
	 * if (existingUser == null) { return
	 * "You dont't have an Account.Please register now"; // email not found }
	 * 
	 * if (!existingUser.getPassword().equals(loginRequest.getPassword())) { return
	 * "Email or password is not correct"; // password mismatch }
	 * 
	 * return "Login successful!"; }
	 */
	
	 public LoginResponse validateLogin(LoginRequest loginRequest) {
	        User existingUser = loginDao.findByEmail(loginRequest.getEmail());

	        if (existingUser == null) {
	            return new LoginResponse("You don't have an account. Please register now", null, null);
	        }

	        if (!existingUser.getPassword().equals(loginRequest.getPassword())) {
	            return new LoginResponse("Email or password is not correct", null, null);
	        }

	        // Login successful
	        return new LoginResponse("Login successful!", existingUser.getUserId(), existingUser.getEmail());
	    }
	
	
	public String addUserDetails(User user) {
		User s=loginDao.save(user);
		return "Registerd Successfully";
	}

}
