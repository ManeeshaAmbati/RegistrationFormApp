package com.demo.registrationform.service.impl;

import org.springframework.stereotype.Service;
import org.springframework.beans.factory.annotation.Autowired;
import com.demo.registrationform.model.ContactUs;
import com.demo.registrationform.dao.ContactUsRepository;
import com.demo.registrationform.service.ContactUsService;

@Service
public class ContactUsServiceImpl implements ContactUsService {

    @Autowired
    private ContactUsRepository repository;

    @Override
    public ContactUs saveContact(ContactUs contact) {
        return repository.save(contact);
    }
}
