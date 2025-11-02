import React, { useState } from "react";

function Filters({ onFilterChange }) {
  const [filters, setFilters] = useState({
    customizable: false,
    category: "all",
  });

  const handleCheckbox = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.checked };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleCategory = (value) => {
    const newFilters = { ...filters, category: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  return (
    <aside className="filters">
      <h3 className="filters-heading">Filters</h3>

      <div className="filter-section">
        <label className="checkbox">
          <input
            type="checkbox"
            name="customizable"
            checked={filters.customizable}
            onChange={handleCheckbox}
          />
          <span>Customizable</span>
        </label>
</div>

      <div className="filter-section">
        <h4>Ideal For</h4>
        <ul>
          <li><button onClick={() => handleCategory("all")}>All</button></li>
          <li><button onClick={() => handleCategory("men's clothing")}>Men</button></li>
          <li><button onClick={() => handleCategory("women's clothing")}>Women</button></li>
          <li><button onClick={() => handleCategory("jewelery")}>Jewelry</button></li>
          <li><button onClick={() => handleCategory("electronics")}>Electronics</button></li>
        </ul>
      </div>

      <div className="filter-section">
        <h4>Occasion</h4>
        <ul>
          <li><button>All</button></li>
          <li><button>Casual</button></li>
          <li><button>Formal</button></li>
        </ul>
</div>

      <div className="filter-section">
        <h4>Fabric</h4>
        <ul>
          <li><button>All</button></li>
          <li><button>Cotton</button></li>
          <li><button>Silk</button></li>
        </ul>
      </div>
    </aside>
  );
}

export default Filters;


