import React from "react";
import Data from "../products.json";

const ShopCategory = ({ filterItem, menuItems, selectedCategory, setProducts }) => {
  return (
    <>
      <div className="widget-header">
        <h5 className="ms-2">All Categories</h5>
      </div>
      <div>
        {/* Fixed: Removed onClickCapture, added proper reset functionality */}
        <button
          className={`m-2 ${selectedCategory === "ALL" ? "bg-warning" : ""}`}
          onClick={() => {
            setProducts(Data); // Reset products to all data
            filterItem("All"); // Keep selection behavior
          }}
        >
          All
        </button>

        {/* Mapping over categories */}
        {menuItems.map((Val, id) => (
          <button
            className={`m-2 ${selectedCategory === Val? "bg-warning" : ""}`}
            key={id}
            onClick={() => filterItem(Val)}
          >
            {Val}
          </button>
        ))}
      </div>
    </>
  );
};

export default ShopCategory;
