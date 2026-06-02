import React, { useState } from "react";
import { Link } from "react-router-dom";

const Search = ({ products }) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Filtering products based on search input
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="widget widget-search">
      {/* Search Input & Button inside a properly structured form */}
      <form className="search-wrapper mb-3" onSubmit={(e) => e.preventDefault()}>
        <div className="search-container">
          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search..."
            value={searchTerm} // Using `value` instead of `defaultValue`
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button type="submit" className="search-button">
            <i className="icofont-search-2"></i>
          </button>
        </div>
      </form>

      {/* Display search results */}
      {searchTerm && (
        <div className="search-results">
          {filteredProducts.map((product) => (
            <Link key={product.id} to={`/shop/${product.id}`} className="search-item">
              <div className="d-flex gap-3 p-2">
                <div className="pro-thumb">
                  <img src={product.img} alt={product.name} width={70} className="flex-grow-0" />
                </div>
                 
                 <div className='product-content'>
                    <p>
                        <Link to={`/shop/${product.id}`}>{product.name}</Link>
                    </p>
                    <h6>${product.price}</h6>

                 </div>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
};

export default Search;
