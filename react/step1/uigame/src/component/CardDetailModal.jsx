const CardDetailModal = ({ card, onClose }) => {
    console.log(card)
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
                    {/* Hình ảnh card */}
                    {/* <img src={card.image} alt={card.name} className="w-full md:w-1/2 rounded" /> */}
                    <img src="https://asia-en.onepiece-cardgame.com/images/cardlist/card/OP12-004.png?250502" alt={card.name} className="w-full md:w-1/2 rounded" />
                    {/* Thông tin card */}
                    <div className="flex-1 space-y-2 text-black">
                        <h2 className="text-2xl font-bold">{card.name}</h2>

                        {card.type == "LEADER" ? (
                            <>
                               
                            </>
                        ) : (
                            <>
                               <p><strong>Cost:</strong> {card.cost}</p>
                            </>
                        )}

                        
                        <p><strong>Power:</strong> {card.attack}</p>
                        <p><strong>Color:</strong> {card.color}</p>
                        <p><strong>Attribute:</strong> {card.attribute}</p>
                        <p><strong>Effect:</strong> {card.effect || "-"}</p>
                        <p><strong>Type:</strong> {card.type}</p>
                        <p><strong>Card Set:</strong> {card.cardSet}</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CardDetailModal;
