const CardFilter = () => {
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
        </div>
      </div>
    );
  };
  
  export default CardFilter;
  