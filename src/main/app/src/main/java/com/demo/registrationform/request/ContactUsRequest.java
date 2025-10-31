
package com.demo.registrationform.request;

import lombok.Data;

@Data
public class ContactUsRequest {
    private String firstName;
    private String lastName;
    private String email;
    private String message;
}
