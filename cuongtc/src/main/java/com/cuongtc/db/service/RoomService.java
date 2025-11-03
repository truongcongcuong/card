package com.cuongtc.db.service;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import java.util.concurrent.ConcurrentHashMap;

import org.springframework.stereotype.Service;

import com.cuongtc.model.Player;
import com.cuongtc.model.Room;
import com.cuongtc.model.request.JoinRoomRequest;

@Service
public class RoomService {

	private final Map<String, Room> rooms = new ConcurrentHashMap<>();
//    private final Map<String, Object> roomLocks = new ConcurrentHashMap<>();
	
	public RoomService() {
		// TODO Auto-generated constructor stub
		for(int i =0;i<3;i++) {
			Room room = new Room();
			room.setRoomId(UUID.randomUUID().toString());
			room.setPlayer1(new Player());
			rooms.put(room.getRoomId(), room);
		}
	}

	public Room createRoom(Player player) {
		Room room = new Room();
		room.setRoomId(player.getId());
		room.setPlayer1(player);
		rooms.put(player.getId(), room);
		return room;
	}

	public boolean joinRoom(JoinRoomRequest request) {
		Room lock = rooms.get(request.getRoomId());
		if (lock == null)
			return false;

		synchronized (lock) {
			if (lock != null && !lock.isFull()) {
				lock.setPlayer2(request.getPlayer());
				lock.setFull(true);
				return true;
			}
			return false;
		}
	}

	public List<Room> getAll() {
		List<Room> roomList = new ArrayList<Room>();

		rooms.keySet().forEach(key -> {
			if (!rooms.get(key).isFull()) {
				roomList.add(rooms.get(key));
			}
		});

		return roomList;
	}

}
