package com.cuongtc.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.SendTo;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.RequestBody;

import com.cuongtc.db.service.RoomService;
import com.cuongtc.model.DuelProcess;
import com.cuongtc.model.request.DuelRequest;
import com.cuongtc.model.request.JoinRoomRequest;
import com.google.gson.Gson;

@Controller
public class DuelController {

	@Autowired
	private SimpMessagingTemplate messagingTemplate;

	@Autowired
	private RoomService roomService;

	@MessageMapping("/action")
	@SendTo("/topic/process")
	public DuelProcess action(DuelRequest request) {
		return new DuelProcess();
	}

	@MessageMapping("/join")
	public boolean join(JoinRoomRequest request) {
		System.out.println("join room " + new Gson().toJson(request));
		boolean rs = roomService.joinRoom(request);
		if (rs) {
			messagingTemplate.convertAndSend("/topic/room/" + request.getRoomId(), request);
		}
		return rs;
	}

}
