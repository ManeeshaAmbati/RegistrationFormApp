package com.demo.registrationform.model;

import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import lombok.Data;

@Data
@Entity
public class ContactUs {
    @Id
    private int id; // user will pass this id (not auto-generated)

    private String firstName;
    private String lastName;
    private String email;
    private String message;
}
