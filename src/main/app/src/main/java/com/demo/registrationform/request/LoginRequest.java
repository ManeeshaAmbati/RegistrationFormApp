package com.demo.registrationform.request;

import jakarta.persistence.Id;
import lombok.Data;

@Data
public class LoginRequest {
	
	
	private String email;
	private String password;
}
