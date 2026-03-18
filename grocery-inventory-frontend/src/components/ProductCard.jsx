import React from "react";

const ProductCard = ({ name, stock }) => {
  return (
    <div className="bg-white p-4 shadow rounded">
      <h3 className="font-semibold">{name}</h3>
      <p className="text-gray-600">Stock: {stock}</p>
    </div>
  );
};

export default ProductCard;