package com.cuongtc.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cuongtc.db.service.UserService;

import lombok.AllArgsConstructor;

@RestController
@RequestMapping("/user")
@AllArgsConstructor
public class UserController {

	private final UserService userService;
	
	@PostMapping("/insert_test")
	public ResponseEntity<?> insertTest(){
		return ResponseEntity.ok(userService.saveUserTest());
	}
	
	@GetMapping("/find_by_name/{us}")
	public ResponseEntity<?> findByName(@PathVariable("us") String us){
		return ResponseEntity.ok(userService.findByUserName(us));
	}
	
}
