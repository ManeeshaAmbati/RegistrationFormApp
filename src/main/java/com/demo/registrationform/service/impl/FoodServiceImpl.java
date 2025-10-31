package com.demo.registrationform.service.impl;

import java.io.File;
import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.List;
import java.util.UUID;
import java.util.stream.Collectors;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import com.demo.registrationform.dao.FoodDao;
import com.demo.registrationform.model.FoodEntity;
import com.demo.registrationform.request.FoodRequest;
import com.demo.registrationform.response.FoodResponse;
import com.demo.registrationform.service.FoodService;

@Service
public class FoodServiceImpl implements FoodService {
	
	@Autowired
    private FoodDao foodDao;
	


	@Override
	public String uploadFile(MultipartFile file) {
	    try {
	        // 1. Create upload directory if not exists
	        String uploadDir = "uploads/";
	        File directory = new File(uploadDir);
	        if (!directory.exists()) {
	            directory.mkdirs();
	        }

	        // 2. Create unique filename
	        String originalName = file.getOriginalFilename();
	        String uniqueFileName = UUID.randomUUID() + "_" + originalName;

	        // 3. Save file to local folder
	        Path filePath = Paths.get(uploadDir + uniqueFileName);
	        Files.copy(file.getInputStream(), filePath, StandardCopyOption.REPLACE_EXISTING);

	        // 4. Return file path (to be saved in DB)
//	        return filePath.toString();
	        //return "http://localhost:8080/uploads/" + uniqueFileName;
	        return "/uploads/" + uniqueFileName;
	    } catch (IOException e) {
	        throw new RuntimeException("File upload failed: " + e.getMessage());
	    }
	}


	public FoodResponse addFood(FoodRequest request, MultipartFile file) {
		FoodEntity newFoodEntity=convertToEntity(request);
		String imageurl=uploadFile(file);
		newFoodEntity.setImageurl(imageurl);
		
		 FoodEntity savedEntity = foodDao.save(newFoodEntity);
		 return convertToResponse(savedEntity);
		
	}
	
	public FoodEntity convertToEntity(FoodRequest request)
	{
		return FoodEntity.builder().name(request.getName())	
							.description(request.getDescription())
							.price(request.getPrice())
							.category(request.getCategory())
							.build();
							
		
	}
	
	/*
	 * public FoodResponse convertToResponse(FoodEntity entity) { return
	 * FoodResponse.builder() .id(entity.getId()) .name(entity.getName())
	 * .description(entity.getDescription()) .price(entity.getPrice())
	 * .category(entity.getCategory()) .imageurl(entity.getImageurl()) .build(); }
	 */
	
	
	public FoodResponse convertToResponse(FoodEntity entity) {
        // Build full URL dynamically
        String baseUrl = ServletUriComponentsBuilder.fromCurrentContextPath().toUriString();
        String fullImageUrl = baseUrl + entity.getImageurl();

        return FoodResponse.builder()
                .id(entity.getId())
                .name(entity.getName())
                .description(entity.getDescription())
                .price(entity.getPrice())
                .category(entity.getCategory())
                .imageurl(fullImageUrl) // return full URL
                .build();
    }


	@Override
	public List<FoodResponse> readFoods() {
		
		List<FoodEntity> newdatabaseEntities=(List<FoodEntity>) foodDao.findAll();
		return newdatabaseEntities.stream().map((object)->(convertToResponse(object))).collect(Collectors.toList());
		
	}


	
	@Override
	public FoodResponse readFood(int id) {
	    FoodEntity entity = foodDao.findById(id)
	            .orElseThrow(() -> new RuntimeException("Food not found with id: " + id));

	    return convertToResponse(entity);
	}


	@Override
	public void deleteFood(int id) {
		FoodEntity entity =foodDao.findById(id)
        .orElseThrow(() -> new RuntimeException("Food not found with id: " + id));
		foodDao.deleteById(id);
	}

}
