import { useAuth } from "../AuthContext";
import { API_URL, HEADER_CONFIG, METHOD } from "../../cons/api";
import { connect } from "../Socket";
import { useNavigate } from "react-router-dom";

const RoomFilter = () => {

  const navigate = useNavigate();
  const { user } = useAuth();
  const handleCreateRoom = async (e) => {
    e.preventDefault(); // Ngăn reload trang

    const iData = {
      id: user.id,
      name: user.username,
      leader: 'hehe'
    };

    // 👉 In request body ra console trước khi gửi
    console.log("🔄 Sending Create Room request:", iData);

    try {

      const response = await fetch(API_URL.ROOM_CREATE, {
        method: METHOD.POST,
        headers: HEADER_CONFIG,
        body: JSON.stringify(iData),
      });

      if (!response.ok) {
        throw new Error("Có lỗi khi tạo phòng.");
      }

      const data = await response.json();
      console.log("Tạo thành công:", data);

      // 👉 TODO: Lưu token hoặc chuyển trang
      alert(data.message);

      // Signup({username});
      const roomId = user.id; // hoặc data.id tuỳ server trả về
      connect(roomId);
      navigate("/ingame");


    } catch (err) {
      // setError(err.message);
    } finally {
      // setLoading(false);
    }
  };


  const buildDeck = async (e) => {
    navigate("/deck");
  };

  return (
    <div className="mb-6 bg-white p-4 rounded shadow">
      <div className="flex flex-wrap gap-4">
        <input
          type="text"
          placeholder="Search..."
          className="border px-3 py-1 rounded w-full sm:w-60"
        />

        <select className="border px-3 py-1 rounded">
          <option value="">All Colors</option>
          <option value="Red">Red</option>
          <option value="Blue">Blue</option>
          <option value="Green">Green</option>
        </select>

        <button className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800">
          Search
        </button>
        <button className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800" onClick={handleCreateRoom}>
          Create Room
        </button>


        <button className="bg-black text-white px-4 py-1 rounded hover:bg-gray-800 ml-auto" onClick={buildDeck}>
          Build your deck
        </button>
      </div>
    </div>
  );
};

export default RoomFilter;
