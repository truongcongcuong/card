// api.js
export const API_BASE_URL = "http://localhost:8080";

export const API_URL = {
  LOGIN: `${API_BASE_URL}/auth/signin`,
  SIGNUP: `${API_BASE_URL}/auth/signup`,
  ROOM_GET_ALL: `${API_BASE_URL}/room/all`,
  ROOM_JOIN: `${API_BASE_URL}/room/join`,
  ROOM_CREATE: `${API_BASE_URL}/room/create`,
  CARD_LIST: `${API_BASE_URL}/card/list`,
};


export const HEADER_CONFIG ={
    "Content-Type": "application/json",
    "Authorization": "Bearer " + localStorage.getItem("token")
};
  
export const METHOD ={
    GET: "GET",
    POST: "POST"
};
  