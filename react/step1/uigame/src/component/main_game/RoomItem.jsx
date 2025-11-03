const RoomItem = ({ room, onClick }) => {
  return (
    <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition" onClick={onClick}>
      <div className="p-2 text-center">
        <p className="text-sm text-gray-500">Room : {room.roomId}</p>
        <p className="text-sm text-gray-500">Player {room.player1.name}</p>
        <p className="text-sm text-gray-500">Leader {room.player1.leader}</p>
      </div>
    </div>
  );
};

export default RoomItem;
