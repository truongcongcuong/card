package com.example.demo.utils;

import java.util.Date;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;

import com.example.demo.cache.KeyCache;

import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;

public class JWTUtils {

	@Value("${jwt.token.expire}")
	private Integer tokenExpiredTime;

	@Value("${jwt.token.iss}")
	private String iss;

	@Autowired
	private KeyCache keyCache;

	// gen Token
	public String generateToken() throws Exception {
		String token = null;

		try {
			token = Jwts.builder().setSubject("hehe").setIssuedAt(new Date()).setIssuer(iss)
					.setExpiration(new Date(System.currentTimeMillis() + tokenExpiredTime))
					.signWith(SignatureAlgorithm.ES256, keyCache.getPrivateKey()).compact();

		} catch (Exception e) {
			// TODO: handle exception
			throw new Exception("Error when Generate Token");
		}
		return token;
	}

}
