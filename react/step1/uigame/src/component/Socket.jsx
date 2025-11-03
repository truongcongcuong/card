import { Client } from '@stomp/stompjs';
import SockJS from 'sockjs-client';
import { API_BASE_URL } from '../cons/api';

let stompClient = null;

let subscribedRooms = new Set();

export function connect(roomId, onConnected) {
    const socket = new SockJS(API_BASE_URL + '/ws');
    stompClient = new Client({
        webSocketFactory: () => socket,
        onConnect: () => {
            console.log(' Connected to WS');

            if (!subscribedRooms.has(roomId)) {
                stompClient.subscribe(`/topic/room/${roomId}`, (message) => {
                    console.log(` Message from room ${roomId}:`, JSON.parse(message.body));
                });
                subscribedRooms.add(roomId);
            }

            if (onConnected) onConnected();
        }
    });
    stompClient.activate();
}



export function sendMessage(data, destinationUrl) {
    if (stompClient && stompClient.connected) {
        stompClient.publish({
            destination: "/app/" + destinationUrl,
            body: JSON.stringify(data)
        });
    }
}
