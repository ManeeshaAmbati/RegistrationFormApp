package com.demo.registrationform.service;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import com.demo.registrationform.request.FoodRequest;
import com.demo.registrationform.response.FoodResponse;


public interface FoodService {
	String uploadFile(MultipartFile file);
    FoodResponse addFood(FoodRequest request,MultipartFile file);
    List<FoodResponse> readFoods();
    FoodResponse readFood(int id);
    void deleteFood(int id);
}
