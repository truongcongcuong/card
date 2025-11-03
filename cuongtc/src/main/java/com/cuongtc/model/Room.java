package com.cuongtc.model;

import lombok.Data;

@Data
public class Room {
	
	private String roomId;
	private Player player1;
	private Player player2;
	private boolean full;

}
