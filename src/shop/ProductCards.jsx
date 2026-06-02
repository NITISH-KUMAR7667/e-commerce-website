import React from 'react';
import { Link } from 'react-router-dom';
import Ratting from '../components/Ratting'; // Make sure this component exists

const ProductCards = ({ GridList, products }) => {
  return (
    <div className={`shop-product-wrap row justify-content-center ${GridList ? "grid" : "list"}`}>
      {products.map((product, i) => (
        <div key={i} className="col-lg-4 col-md-6 col-12">
          <div className="product-item">
            {/* Product Image */}
            <div className="product-thumb">
              <img src={product.img} alt={product.name} />
              {/* Product Action Links */}
              <div className="product-action-link">
                <Link to={`/shop/${product.id}`}>
                  <i className="icofont-eye"></i>
                </Link>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <i className="icofont-heart"></i>
                </a>
                <Link to="/cart-page">
                  <i className="icofont-cart-alt"></i>
                </Link>
              </div>
            </div>

            {/* Product Content */}
            <div className="product-content">
              <h5>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
              </h5>
              <p className="productRatting">
                <Ratting />
              </p>
              <h6>{product.price}</h6>
            </div>
          </div>

          {/* list style*/}
          <div className="product-item">
            {/* Product Image */}
            <div className="product-thumb">
              <img src={product.img} alt={product.name} />
              {/* Product Action Links */}
              <div className="product-action-link">
                <Link to={`/shop/${product.id}`}>
                  <i className="icofont-eye"></i>
                </Link>
                <a href="#" onClick={(e) => e.preventDefault()}>
                  <i className="icofont-heart"></i>
                </a>
                <Link to="/cart-page">
                  <i className="icofont-cart-alt"></i>
                </Link>
              </div>
            </div>

            {/* Product Content */}
            <div className="product-list-item">
              <h5>
                <Link to={`/shop/${product.id}`}>{product.name}</Link>
              </h5>
              <p className="productRatting">
                <Ratting />
              </p>
              <h6>{product.price}</h6>
            </div>
          </div>



        </div>
      ))}
    </div>
  );
};

export default ProductCards;
