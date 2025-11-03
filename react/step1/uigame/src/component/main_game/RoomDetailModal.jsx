const RoomDetailModal = ({ room, onClose }) => {
    console.log(room)
    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-4xl relative">
                {/* Nút đóng */}
                <button
                    onClick={onClose}
                    className="absolute top-2 right-3 text-2xl text-gray-500 hover:text-black"
                >
                    ×
                </button>

                <div className="flex flex-col md:flex-row gap-6">
                    {/* Thông tin room */}
                    <div className="flex-1 space-y-2 text-black">
                        <h2 className="text-2xl font-bold">{room.name}</h2>
                        <p><strong>RoomID:</strong> {room.roomId}</p>
                        <p><strong>Player Name:</strong> {room.player1.name}</p>
      
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RoomDetailModal;
