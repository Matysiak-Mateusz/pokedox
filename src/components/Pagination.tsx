import React from "react";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination = ({
  currentPage,
  totalPages,
  onPageChange,
}: PaginationProps) => {
  const handlePageChange = (page: number) => {
    if (page >= 1 && page <= totalPages) {
      onPageChange(page);
    }
  };

  // Create page numbers array
  const getPageNumbers = () => {
    const pageNumbers: (number | string)[] = [];

    // Always show first page
    pageNumbers.push(1);

    // If current page is far from the beginning, add ellipsis
    if (currentPage > 3) {
      pageNumbers.push("...");
    }

    // Show pages around current page
    for (
      let i = Math.max(2, currentPage - 1);
      i <= Math.min(totalPages - 1, currentPage + 1);
      i++
    ) {
      if (!pageNumbers.includes(i)) {
        pageNumbers.push(i);
      }
    }

    // If current page is far from the end, add ellipsis
    if (currentPage < totalPages - 2) {
      pageNumbers.push("...");
    }

    // Always show last page if there is more than one page
    if (totalPages > 1 && !pageNumbers.includes(totalPages)) {
      pageNumbers.push(totalPages);
    }

    return pageNumbers;
  };

  // If there's only one page
  if (totalPages <= 1) {
    return null;
  }

  return (
    <div className="flex justify-center items-center space-x-2 mt-8">
      {/* Previous button */}
      <button
        onClick={() => handlePageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={`px-3 py-1 rounded ${
          currentPage === 1
            ? "cursor-not-allowed"
            : "text-white hover:opacity-90 cursor-pointer"
        }`}
        style={
          currentPage === 1
            ? { backgroundColor: "#daddd8", color: "#777777" }
            : { backgroundColor: "#921C1C" }
        }
      >
        &laquo;
      </button>

      {/* Page numbers */}
      {getPageNumbers().map((page, index) => (
        <React.Fragment key={index}>
          {typeof page === "number" ? (
            <button
              onClick={() => handlePageChange(page)}
              className={`px-3 py-1 rounded cursor-pointer ${
                currentPage === page ? "text-white" : "hover:opacity-80"
              }`}
              style={
                currentPage === page
                  ? { backgroundColor: "#921C1C" }
                  : { backgroundColor: "#daddd8", color: "#1c1c1c" }
              }
            >
              {page}
            </button>
          ) : (
            <span className="px-2" style={{ color: "#494949" }}>
              ...
            </span>
          )}
        </React.Fragment>
      ))}

      {/* Next button */}
      <button
        onClick={() => handlePageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={`px-3 py-1 rounded ${
          currentPage === totalPages
            ? "cursor-not-allowed"
            : "text-white hover:opacity-90 cursor-pointer"
        }`}
        style={
          currentPage === totalPages
            ? { backgroundColor: "#daddd8", color: "#777777" }
            : { backgroundColor: "#921C1C" }
        }
      >
        &raquo;
      </button>
    </div>
  );
};

export default Pagination;
