import React from "react";
import "./Pagination.scss";

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

const Pagination: React.FC<PaginationProps> = ({ currentPage, totalPages, onPageChange }) => {
  const handlePrevious = () => {
    if (currentPage > 1) {
      onPageChange(currentPage - 1);
    }
  };

  const handleNext = () => {
    if (currentPage < totalPages) {
      onPageChange(currentPage + 1);
    }
  };

  // Function to generate the pagination range with ellipsis
  const getPaginationRange = () => {
    const delta = 2; // number of pages to show on each side of current page
    const range = [];
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);

    // Always show first page
    range.push(1);

    // Show left ellipsis if needed
    if (left > 2) {
      range.push("left-ellipsis");
    }

    // Show page numbers from left to right
    for (let i = left; i <= right; i++) {
      range.push(i);
    }

    // Show right ellipsis if needed
    if (right < totalPages - 1) {
      range.push("right-ellipsis");
    }

    // Always show last page if totalPages > 1
    if (totalPages > 1) {
      range.push(totalPages);
    }

    return range;
  };

  const paginationRange = getPaginationRange();


  return (
    <div className="pagination">
      {totalPages === 0 ? (
        <span className="no-data">No data available</span>
      ) : (
        <>
          <button data-type="nav" onClick={handlePrevious} disabled={currentPage === 1}>
            Previous
          </button>

          {paginationRange.map((item, index) => {
            if (typeof item === "number") {
              return (
                <button
                  key={item}
                  onClick={() => onPageChange(item)}
                  className={currentPage === item ? "active" : ""}
                >
                  {item}
                </button>
              );
            } else if (item === "left-ellipsis" || item === "right-ellipsis") {
              return (
                <span key={item + index} className="ellipsis">
                  ...
                </span>
              );
            } else {
              return null;
            }
          })}

          <button data-type="nav" onClick={handleNext} disabled={currentPage === totalPages}>
            Next
          </button>
        </>
      )}
    </div>
  );
};

export default Pagination;
