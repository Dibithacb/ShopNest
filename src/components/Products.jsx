import React, { useState } from "react";
import { productData } from "../data/productData";
import Product from "./Product";

const Products = ({ searchTerm }) => {
  const [sortOrder, setSortOrder] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  //Filter products by search value
  const filteredProducts = productData.filter((product) => {
    return (
      (product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.category.toLowerCase().includes(searchTerm.toLowerCase())) &&
      (selectedCategory ? product.category === selectedCategory : true) //true all products- selectedcategory null
    );
  });

  //sort products
  const sortedProducts = filteredProducts.sort((product1, product2) => {
    if (sortOrder === "Price_Low_to_High") {
      return product1.price - product2.price;
    } else if (sortOrder === "Price_High_to_Low") {
      return product2.price - product1.price;
    } else if (sortOrder === "Rating_Low_to_High") {
      return product1.rating.rate - product2.rating.rate;
    } else if (sortOrder === "Rating_High_to_Low") {
      return product2.rating.rate - product1.rating.rate;
    } else {
      return 0;
    }
  });
  return (
    <div className="px-3 py-3">
      <h1
        className="text-3xl font-extrabold text-center
      bg-linear-to-r from-yellow-600 to-pink-950 text-transparent
      bg-clip-text mb-2"
      >
        New Season, New Vibes
      </h1>
      <div className="w-full">
        <div className="flex justify-between mb-3">
          {/* Category filter */}
          <div className="flex justify-start items-center">
            <label
              htmlFor="category"
              className="text-lg font-semibold text-gray-700 mr-3"
            >
              Category
            </label>
            <select
              id="category"
              className="border border-gray-300 form-select rounded-3xl p-2 text-gray-700"
              onChange={(e) => setSelectedCategory(e.target.value)}
              value={selectedCategory}
            >
              <option value="">All Categories</option>
              <option value="men's clothing">Men</option>
              <option value="women's clothing">Women</option>
              <option value="jewelery">Jewelry</option>
              <option value="electronics">Electronics</option>
            </select>
          </div>
          {/* Sort By */}
          <div className="flex justify-end items-center">
            <label className="text-lg font-semibold text-gray-700 mr-3">
              Sort by:
            </label>
            <select
              className="border border-gray-300 form-select rounded-3xl p-2 text-gray-700"
              onChange={(e) => setSortOrder(e.target.value)}
              value={sortOrder}
            >
              <option value="Price_Low_to_High">Price: Low to High</option>
              <option value="Price_High_to_Low">Price: High to Low</option>
              <option value="Rating_Low_to_High">Rating: Low to High</option>
              <option value="Rating_High_to_Low">Rating: High to Low</option>
            </select>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {sortedProducts.map((p) => (
          <Product
            key={p.id}
            title={p.title}
            price={p.price}
            image={p.image}
            rate={p.rating.rate}
            count={p.rating.count}
          />
        ))}
      </div>
    </div>
  );
};

export default Products;
