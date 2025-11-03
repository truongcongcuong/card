package com.cuongtc.model;

import java.util.Arrays;
import java.util.Collection;
import java.util.stream.Collectors;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import lombok.Data;

@Document(collection = "user")
@Data
public class User implements UserDetails {
	/**
	 * 
	 */
	private static final long serialVersionUID = 7743000916262846175L;
	@Id
	private String id;
	private String username;
	private String password;
	private String name;
	private String tag;
	private String roles;

	@Override
	public Collection<? extends GrantedAuthority> getAuthorities() {
		// TODO Auto-generated method stub
		return Arrays.stream(roles.split(",")).map(SimpleGrantedAuthority::new).collect(Collectors.toList());
	}
}
