package com.cuongtc.model.request;

import com.cuongtc.model.Player;

import lombok.Data;

@Data
public class JoinRoomRequest {
	private String roomId;
	private Player player;
}
