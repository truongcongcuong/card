package com.cuongtc.model;

import org.springframework.data.elasticsearch.annotations.Document;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

@Document(indexName = "users")
@Data
@AllArgsConstructor
@NoArgsConstructor
public class UserES {

	private String id;
	private String username;
	private String password;
	private String name;
	private String tag;
	private String roles;
}
