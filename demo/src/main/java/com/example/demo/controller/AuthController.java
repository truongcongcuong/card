package com.example.demo.controller;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.demo.utils.JWTUtils;

@RestController
@RequestMapping("/auth")
public class AuthController {
	
	private JWTUtils jwtUtils;

	@GetMapping("/login")
	public String helloWorld() throws Exception {
		return jwtUtils.generateToken();
	}
}
