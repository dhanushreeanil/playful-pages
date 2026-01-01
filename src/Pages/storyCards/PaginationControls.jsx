import { FcPrevious, FcNext  } from "react-icons/fc";
export default function PaginationControls({ currentPage, totalPages, onPageChange }) {
  return (
    <div className="flex justify-center items-center mt-8 space-x-2">
      <button
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
        className="px-3 py-2 bg-gray-300 rounded disabled:opacity-50"
      >
        <FcPrevious />
      </button>

      {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          className={`px-2 py-1 rounded ${
            currentPage === page
              ? "bg-blue-600 text-white"
              : "bg-gray-100 text-gray-700 hover:bg-gray-200"
          }`}
        >
          {page}
        </button>
      ))}

      <button
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
        className="px-3 py-2 bg-gray-300 rounded disabled:opacity-50"
      >
        <FcNext />
      </button>
    </div>
  );
}