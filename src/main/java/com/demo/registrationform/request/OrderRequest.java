package com.demo.registrationform.request;

import lombok.Data;

@Data
public class OrderRequest {
    private int userId;
    private String firstName;
    private String lastName;
    private String email;
    private String phoneNumber;
    private String address;
    private String country;
    private String state;
    private String zip;
}
