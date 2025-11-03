package com.cuongtc.model.card;

import java.util.List;

import org.springframework.data.mongodb.core.mapping.Document;

import lombok.Data;

@Document(collection  = "card")
@Data
public class Card {
	private String code;
	private String name;
	private String type;
	private int cost;
	private List<Effect> effects;
	private int hp;
	private int defense;
	private int attack;
	private List<String> classes;
	private List<String> trait;
	private String description;

	public void onPlay() {

	}

	public void activeMain() {

	}

	public void whenAttack() {

	}

	public void onDestroy() {

	}
}
