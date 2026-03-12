import React, { useState, useEffect } from "react";
import "./App.css";

/* ------------------ CLOSURE ------------------ */
/* Tracks number of API calls */
const createFetchTracker = () => {
  let attempts = 0;
  let lastFetchTime = null;

  return () => {
    attempts++;
    lastFetchTime = new Date().toLocaleTimeString();
    return { attempts, lastFetchTime };
  };
};

const trackFetch = createFetchTracker();

/* ------------------ SMART COMPONENT ------------------ */
const App = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [fetchInfo, setFetchInfo] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await fetch("https://dummyjson.com/products")
          .then(res => res.json()); // promise chaining

        setProducts(response.products);
        setFetchInfo(trackFetch()); // closure call
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <div className="container">
      <h1>Product Listing Page</h1>

      {fetchInfo && (
        <p className="fetch-info">
          Fetch Attempts: {fetchInfo.attempts} | Last Fetch: {fetchInfo.lastFetchTime}
        </p>
      )}

      {loading ? (
        <SkeletonList />
      ) : (
        <ProductList products={products} />
      )}
    </div>
  );
};

/* ------------------ PRESENTATIONAL COMPONENTS ------------------ */

const ProductList = ({ products }) => {
  return (
    <div className="grid">
      {products.slice(0, 8).map(product => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
};

const ProductCard = ({ product }) => {
  const { title, price, thumbnail } = product;

  return (
    <div className="card">
      <img src={thumbnail} alt={title} />
      <h3>{title}</h3>
      <p>${price}</p>
    </div>
  );
};

/* Skeleton UI */
const SkeletonList = () => {
  return (
    <div className="grid">
      {Array(8).fill(0).map((_, index) => (
        <div key={index} className="card skeleton"></div>
      ))}
    </div>
  );
};

export default App;