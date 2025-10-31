package com.demo.registrationform.response;

import java.util.HashMap;
import java.util.Map;

import com.demo.registrationform.model.CartEntity;


import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@AllArgsConstructor
@NoArgsConstructor
public class CartResponse {
	private Integer id;
    private Integer userId;
    private Map<Integer, Integer> items = new HashMap<>();

}
