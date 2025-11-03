package com.cuongtc.model;

import java.util.List;

import com.cuongtc.model.card.Card;

import lombok.Data;

@Data
public class Deck {

	private String userId;
	private String name;
	private List<String> cardList;
	private Card leaderCard;
}
