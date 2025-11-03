import { useEffect, useState } from "react";
import RoomFilter from "./RoomFilter";
import RoomItem from "./RoomItem";
import Pagination from "../Pagination";
import RoomDetailModal from "./RoomDetailModal";
import { useAuth } from "../AuthContext";
import { API_URL, HEADER_CONFIG, METHOD } from "../../cons/api";
import { connect, sendMessage } from "../Socket";
import { useNavigate } from "react-router-dom";

const MainPage = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [selectedroom, setSelectedroom] = useState(null);
    const { user } = useAuth();
    const navigate = useNavigate();

    const fetchrooms = async () => {
        setLoading(true);
        try {
            const response = await fetch(API_URL.ROOM_GET_ALL, {
                method: METHOD.GET,
                headers: HEADER_CONFIG,
            });
            const data = await response.json();
            console.log("all room ", data);
            setRooms(data);
        } catch (err) {
            console.error("Error fetching room:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchrooms();
    }, [page]);

    const joinRoom = async () => {
        console.log("user get : ", user);
        console.log("selectedroom get : ", selectedroom);
        const joinData = {
            roomId: selectedroom.roomId,
            player: {
                id: user.id,
                name: user.username,
                leader: ""
            }
        };

        console.log("🔄 Sending joinData request:", joinData);

        // connect(selectedroom.roomId, () => {
        //     sendMessage(JSON.stringify(joinData), "join");
        //     navigate("/ingame");
        // });

        connect(selectedroom.roomId, () => {
            sendMessage(joinData, "join");
            navigate("/ingame");
        });
    }

    useEffect(() => {
        if (selectedroom) {
            joinRoom();
        }
    }, [selectedroom]);

    return (
        <div className="p-6 bg-gray-50 min-h-screen min-h-screen bg-gradient-to-br from-yellow-300 via-green-400 to-blue-500 text-white">
            <h1 className="text-3xl font-bold text-center mb-6">roomLIST</h1>

            <RoomFilter />

            {loading ? (
                <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {rooms.map((room) => (
                            <RoomItem key={room.id} room={room} onClick={() => (setSelectedroom(room))} />
                        ))}
                    </div>

                    <Pagination currentPage={page} onPageChange={setPage} />
                </>
            )}
        </div>
    );
};

export default MainPage;
