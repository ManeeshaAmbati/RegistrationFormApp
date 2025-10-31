package com.demo.registrationform.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.demo.registrationform.model.ContactUs;
import com.demo.registrationform.request.ContactUsRequest;
import com.demo.registrationform.service.ContactUsService;

@RestController
@RequestMapping("/api/contact")
public class ContactUsController {

    @Autowired
    private ContactUsService service;

    @PostMapping
    public ContactUs saveContact(@RequestBody ContactUs contact) {
        return service.saveContact(contact);
    }
    
    @PostMapping("/{id}")
    public ResponseEntity<ContactUs> saveContact(@PathVariable("id") int id,@RequestBody ContactUsRequest req) {
        ContactUs c = new ContactUs();
        c.setId(id); // use the id you passed (no auto-generation)
        c.setFirstName(req.getFirstName());
        c.setLastName(req.getLastName());
        c.setEmail(req.getEmail());
        c.setMessage(req.getMessage());

        return ResponseEntity.ok(service.saveContact(c));
    }
}
