package com.cuongtc.controller;

import java.util.Collections;
import java.util.HashMap;
import java.util.Map;
import java.util.Set;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.redis.core.RedisTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cuongtc.db.service.UserService;
import com.cuongtc.model.User;
import com.cuongtc.utils.JwtUtil;
import com.google.gson.Gson;
import com.google.gson.JsonElement;
import com.google.gson.JsonObject;

import lombok.Getter;

@RestController
@RequestMapping("/auth")
public class AuthController {

	private final AuthenticationManager authManager;
	private final JwtUtil jwtUtil;
	 private final RedisTemplate<String, Object> redisTemplate;

	@Autowired
	private UserService userService;

	public AuthController(AuthenticationManager authManager, JwtUtil jwtUtil,RedisTemplate<String, Object> redisTemplate) {
		this.authManager = authManager;
		this.jwtUtil = jwtUtil;
		this.redisTemplate = redisTemplate;
	}

	@PostMapping("/signin")
	public ResponseEntity<?> signin(@RequestBody AuthRequest request) {
		@SuppressWarnings("unused")
		Authentication auth = authManager
				.authenticate(new UsernamePasswordAuthenticationToken(request.username, request.password));

		String token = jwtUtil.generateToken(request.username);

		AuthResponse response = new AuthResponse(token,userService.loadUserByUsername(request.username));
		return ResponseEntity.ok(response);
	}

	@PostMapping("/signup")
	public ResponseEntity<?> signup(@RequestBody User request) {

		return userService.signup(request);
	}

	

	@GetMapping("/test-redis")
	public ResponseEntity<?> testRedis() {
		  Set<String> keys = redisTemplate.keys("*");
		    if (keys == null || keys.isEmpty()) {
		        return ResponseEntity.ok(Collections.emptyMap());
		    }

		    Map<String, Object> result = new HashMap<>();
		    for (String key : keys) {
		        result.put(key, redisTemplate.opsForValue().get(key));
		    }
		    return ResponseEntity.ok(result);
	}
	record AuthRequest(String username, String password) {
	}
	
	record AuthResponse(String token, UserDetails user) {
	}

}
