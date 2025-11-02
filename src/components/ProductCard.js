import React from "react";

function ProductCard({ product }) {
  return (
    <div className="card">
      <img src={product.image} alt={product.title} className="card-img" />
      <div className="card-body">
        <h4 className="card-title">{product.title}</h4>
        <p className="card-price">${product.price}</p>
      </div>
    </div>
  );
}

export default ProductCard;

