package com.cuongtc.db.repository;

import org.springframework.data.mongodb.repository.MongoRepository;

import com.cuongtc.model.card.Card;

public interface CardRepository extends MongoRepository<Card, String> {

}
