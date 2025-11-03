package com.cuongtc.db.service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

import com.cuongtc.db.repository.CardRepository;
import com.cuongtc.model.card.Card;

@Service
public class CardService {
	
	@Autowired
	private CardRepository cardRepository;

	public ResponseEntity<List<Card>> loadAll() {
		return ResponseEntity.ok(cardRepository.findAll());
	}

}
