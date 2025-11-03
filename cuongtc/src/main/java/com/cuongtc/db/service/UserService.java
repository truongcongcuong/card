package com.cuongtc.db.service;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.cuongtc.es.repository.UserElasticRepository;
import com.cuongtc.db.repository.UserRepository;
import com.cuongtc.model.User;
import com.cuongtc.model.UserES;
import com.cuongtc.model.response.MessageResponse;

import lombok.AllArgsConstructor;

@Service
@AllArgsConstructor
public class UserService implements UserDetailsService {

	private final UserRepository userRepository;

	private final UserElasticRepository userElasticRepository;

	private final PasswordEncoder passwordEncoder;

	public User save(User user) throws Exception {
		if (userRepository.existsByUsername(user.getUsername())) {
			throw new Exception("Username already exists!");
		}
		return userRepository.save(user);
	}

	public ResponseEntity<?> signup(User user) {
		if (!userRepository.existsByUsername(user.getUsername())) {
			user.setRoles("ROLE_USER");
			user.setPassword(passwordEncoder.encode(user.getPassword()));
			userRepository.save(user);
			return ResponseEntity.ok(new MessageResponse("Sign up successfully."));
		}

		return ResponseEntity.badRequest().body(new MessageResponse("Username already exists!"));
	}

	@Override
	public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
		// TODO Auto-generated method stub
		return userRepository.findByUsername(username)
				.orElseThrow(() -> new UsernameNotFoundException("UsernameNotFoundException"));
	}

	public UserES saveUserTest() {
		return userElasticRepository.save(new UserES("1", "cuongus", "123", "cuongn", "tag", "roles"));
	}

	public List<UserES> findByUserName(String us) {
		return userElasticRepository.findByUsername(us);
	}

}
