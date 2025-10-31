package com.demo.registrationform.controller;





import org.apache.logging.log4j.LogManager;
import org.slf4j.Logger;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.demo.registrationform.model.User;
import com.demo.registrationform.request.LoginRequest;
import com.demo.registrationform.response.LoginResponse;
import com.demo.registrationform.service.impl.LoginServiceImpl;


/*@CrossOrigin(origins = "http://localhost:3000")*/
@RestController
public class LoginController {
	
	@Autowired
    private LoginServiceImpl loginServiceImpl;
	

    
	/*
	 * @PostMapping("/login") public ResponseEntity<?> login(@RequestBody
	 * LoginRequest loginRequest) {
	 * 
	 * String result = loginServiceImpl.validateLogin(loginRequest);
	 * 
	 * if ("Login successful!".equals(result)) { return ResponseEntity.ok(result);
	 * // 200 OK } else { return
	 * ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(result); // 401
	 * Unauthorized } }
	 */
	@PostMapping("/login")
    public ResponseEntity<LoginResponse> login(@RequestBody LoginRequest loginRequest) {
        LoginResponse response = loginServiceImpl.validateLogin(loginRequest);

        if ("Login successful!".equals(response.getMessage())) {
            return ResponseEntity.ok(response); // 200 OK
        } else {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body(response); // 401 Unauthorized
        }
    }
    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user)
    {
    	System.out.println(user);
    	String response=loginServiceImpl.addUserDetails(user);
    	return ResponseEntity.ok(response); 
    }
	
}
