package com.demo.registrationform.dao;

import org.springframework.data.jpa.repository.JpaRepository;
import com.demo.registrationform.model.ContactUs;

public interface ContactUsRepository extends JpaRepository<ContactUs, Integer> {
}
