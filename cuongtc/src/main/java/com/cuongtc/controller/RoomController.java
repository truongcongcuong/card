package com.cuongtc.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cuongtc.db.service.RoomService;
import com.cuongtc.model.Player;
import com.cuongtc.model.request.JoinRoomRequest;

@RestController()
@RequestMapping("/room")
public class RoomController {

	@Autowired
	private RoomService roomService;

	@PostMapping("/create")
	public ResponseEntity<?> createRoom(@RequestBody Player player){
		return ResponseEntity.ok(roomService.createRoom(player));
		
	}

//	@PostMapping("/join")
//	public ResponseEntity<?> joinRoom(@RequestBody JoinRoomRequest request){
//		return ResponseEntity.ok(roomService.joinRoom(request));
//	}

	@GetMapping("/all")
	public ResponseEntity<?> getAll(){
		return ResponseEntity.ok(roomService.getAll());
	}
}
