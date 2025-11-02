import React, { useEffect, useState } from "react";
import Header from "./components/Header";
import Filters from "./components/Filters";
import ProductCard from "./components/ProductCard";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [sortOption, setSortOption] = useState("Recommended");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((data) => {
        setProducts(data);
        setFiltered(data);
      });
  }, []);

  const handleSort = (option) => {
    setSortOption(option);
    let sorted = [...filtered];
    if (option === "Price: Low to High") sorted.sort((a, b) => a.price - b.price);
    if (option === "Price: High to Low") sorted.sort((a, b) => b.price - a.price);
    setFiltered(sorted);
  };
return (
    <>
      <Header />

      <section className="hero">
        <h1>DISCOVER OUR PRODUCTS</h1>
        <p>
          Lorem ipsum dolor sit amet consectetur. Amet est posuere rhoncus
          scelerisque. Dolor integer scelerisque nibh amet mi ut elementum dolor.
        </p>
      </section>

      <div className="sort-bar">
        <label>Sort By:</label>
        <select value={sortOption} onChange={(e) => handleSort(e.target.value)}>
          <option>Recommended</option>
          <option>Newest First</option>
          <option>Popular</option>
          <option>Price: Low to High</option>
          <option>Price: High to Low</option>
        </select>
      </div>

      <div className="main-content">
        <Filters onFilterChange={() => {}} />
        <section className="product-grid">
          {filtered.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </section>
      </div>

      <Footer />
    </>
);
}

export default App;

