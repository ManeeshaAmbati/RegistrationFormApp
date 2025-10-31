package com.demo.registrationform.request;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@NoArgsConstructor   // ✅ Useful for JSON deserialization
@AllArgsConstructor 
public class PaymentRequest {
	
	private String cardNumber;
    private String cardHolderName;
    private String expiry;
    private String cvv;

    // Billing fields
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String address;
    private String country;
    private String state;
    private String zip;

}
