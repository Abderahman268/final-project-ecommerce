import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
 import { useCart } from '../context/CartContext';


export default function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
   const { addToCart } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    fetch('http://localhost:5000/api/products')
      .then(res => res.json())
      .then(data => {
        setProducts(data);
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching products:', err);
        setLoading(false);
      });
  }, []);

  if (loading) return <div className="page"><p>Loading products...</p></div>;

  return (
    <div className="page">
      <h1>Products</h1>
      <div className="products-grid">
        {products.map(product => (
          <div key={product.id} className="product-card">
            <img src={`/img/${product.image_url}`} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">${product.price}</p>
            <p>{product.description}</p>
            <div className="product-actions">
              <button className="add-to-cart" onClick={() => addToCart(product)}>
                Add to Cart
              </button>
              <button onClick={() => navigate('/cart')} className="view-cart">
                View Cart
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

 

// function Products() {
//   const [products, setProducts] = useState([]);
//   return ( 
//     <div className="page">
//       <h1>Products</h1>
//       <div className="products-grid">
       
//       </div>
//     </div>
//    );
// }

// export default Products;