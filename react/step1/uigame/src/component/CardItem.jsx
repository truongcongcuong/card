const CardItem = ({ card,onClick }) => {
    return (
      <div className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition" onClick={onClick}>
        {/* <img src={card.image} alt={card.name} className="w-full h-auto" /> */}
        <img src="https://asia-en.onepiece-cardgame.com/images/cardlist/card/OP12-004.png?250502" alt={card.name} className="w-full h-auto" />
        <div className="p-2 text-center">
          <p className="font-semibold text-gray-500">{card.name}</p>
          <p className="text-sm text-gray-500">{card.type}</p>
        </div>
      </div>
    );
  };
  
  export default CardItem;
  