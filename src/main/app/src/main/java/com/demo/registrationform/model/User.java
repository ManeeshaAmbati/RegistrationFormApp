package com.demo.registrationform.model;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import lombok.Data;

@Entity
@Data
public class User {
	
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  private Integer userId;
	/* private Long userId; */
  private String name;
  private String mobileNumber;
  private String email;
  private String password;
}
