const Pagination = ({ currentPage, onPageChange }) => {
    const pages = [1, 2, 3, 4, 5]; // 👈 bạn nên dùng totalPage từ API
  
    return (
      <div className="mt-6 flex justify-center gap-2">
        {pages.map((p) => (
          <button
            key={p}
            onClick={() => onPageChange(p)}
            className={`px-3 py-1 rounded border ${
              p === currentPage ? "bg-black text-white" : "bg-white text-black"
            }`}
          >
            {p}
          </button>
        ))}
      </div>
    );
  };
  
  export default Pagination;
  