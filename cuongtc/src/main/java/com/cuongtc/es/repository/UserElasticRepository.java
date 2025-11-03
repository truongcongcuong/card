package com.cuongtc.es.repository;

import java.util.List;

import org.springframework.data.elasticsearch.repository.ElasticsearchRepository;

import com.cuongtc.model.User;
import com.cuongtc.model.UserES;

public interface UserElasticRepository extends ElasticsearchRepository<UserES, String> {
	List<UserES> findByUsername(String name);
}
