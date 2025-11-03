import { useEffect, useState } from "react";
import CardFilter from "./CardFilter";
import CardItem from "./CardItem";
import Pagination from "./Pagination";
import CardDetailModal from "./CardDetailModal";
import { API_URL, HEADER_CONFIG, METHOD } from "../cons/api";

const CardListPage = () => {
    const [cards, setCards] = useState([]);
    const [loading, setLoading] = useState(false);
    const [page, setPage] = useState(1);
    const [selectedCard, setSelectedCard] = useState(null);

    // 👇 Bạn có thể thay URL giả này bằng API thực
    const fetchCards = async () => {
        setLoading(true);
        try {
            const response = await fetch(API_URL.CARD_LIST, {
                method: METHOD.GET,
                headers: HEADER_CONFIG
                //  {
                //     "Content-Type": "application/json",
                //     "Authorization": "Bearer " + localStorage.getItem("token")
                // },
            });
            const data = await response.json();
            console.log("data ", data);
            setCards(data);
        } catch (err) {
            console.error("Error fetching cards:", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCards();
    }, [page]);

    return (
        <div className="p-6 bg-gray-50 min-h-screen min-h-screen bg-gradient-to-br from-yellow-300 via-green-400 to-blue-500 text-white">
            <h1 className="text-3xl font-bold text-center mb-6">CARDLIST</h1>

            <CardFilter />

            {loading ? (
                <p className="text-center text-gray-500">Đang tải dữ liệu...</p>
            ) : (
                <>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                        {cards.map((card) => (
                            <CardItem key={card.id} card={card} onClick={() => setSelectedCard(card)} />
                        ))}
                    </div>
                    {selectedCard && (
                        <CardDetailModal card={selectedCard} onClose={() => setSelectedCard(null)} />
                    )}
                    <Pagination currentPage={page} onPageChange={setPage} />
                </>
            )}
        </div>
    );
};

export default CardListPage;
