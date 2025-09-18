// import React, { useState, useEffect } from 'react';
// import axios from 'axios';

// function DonateFood() {
//   const [products, setProducts] = useState([]);
//   const [cart, setCart] = useState([]);
//   const [quantities, setQuantities] = useState({});
//   const [stage, setStage] = useState('cart');

//   // Fetch products from backend API
//   useEffect(() => {
//     axios.get('http://localhost:4000/api/products')
//       .then((response) => {
//         setProducts(response.data); // Set the fetched products in the state
//         const initialQuantities = response.data.reduce((acc, product) => {
//           acc[product._id] = 0; // Initialize all quantities to 0
//           return acc;
//         }, {});
//         setQuantities(initialQuantities);
//       })
//       .catch((error) => console.error('Error fetching products:', error));
//   }, []);

//   const increaseQuantity = (id) => {
//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [id]: prevQuantities[id] + 1,
//     }));
//   };

//   const decreaseQuantity = (id) => {
//     setQuantities((prevQuantities) => ({
//       ...prevQuantities,
//       [id]: prevQuantities[id] > 0 ? prevQuantities[id] - 1 : 0,
//     }));
//   };

//   const saveToCart = (item) => {
//     if (quantities[item._id] > 0) {
//       const newItem = {
//         ...item,
//         quantity: quantities[item._id],
//       };

//       setCart((prevCart) => {
//         const existingItemIndex = prevCart.findIndex((cartItem) => cartItem._id === item._id);
//         if (existingItemIndex >= 0) {
//           const updatedCart = [...prevCart];
//           updatedCart[existingItemIndex].quantity += newItem.quantity;
//           return updatedCart;
//         }
//         return [...prevCart, newItem];
//       });

//       // Reset the quantity for this item
//       setQuantities((prevQuantities) => ({
//         ...prevQuantities,
//         [item._id]: 0,
//       }));
//     }
//   };

//   const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

//   return (
//     <div className="container">
//       <h2 style={{ textAlign: 'center' }}>Donate Food</h2>
//       {stage === 'cart' && (
//         <>
//           <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap' }}>
//             {products.map((product) => (
//               <div 
//                 key={product._id} 
//                 className="food-card"
//                 style={{
//                   padding: '20px',
//                   border: '1px solid #ccc',
//                   borderRadius: '8px',
//                   boxShadow: '0 2px 5px rgba(0,0,0,0.1)',
//                   textAlign: 'center',
//                   width: '30%',
//                   marginBottom: '20px'
//                 }}
//               >
//                 <img 
//                   src={`http://localhost:4000/uploads/${product.productImage}`} 
//                   alt={product.productName} 
//                   style={{ width: '80%', height: '150px', objectFit: 'cover', borderRadius: '8px' }} 
//                 />
//                 <h3>{product.productName}</h3>
//                 <p>Quantity:</p>
//                 <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
//                   <button onClick={() => decreaseQuantity(product._id)}>-</button>
//                   <p style={{ margin: '0 20px' }}>{quantities[product._id]}</p>
//                   <button onClick={() => increaseQuantity(product._id)}>+</button>
//                 </div>
//                 <button 
//                   style={{
//                     marginTop: '10px',
//                     padding: '10px 20px',
//                     backgroundColor: '#007bff',
//                     color: '#fff',
//                     border: 'none',
//                     borderRadius: '5px',
//                     cursor: 'pointer'
//                   }}
//                   onClick={() => saveToCart(product)}
//                 >
//                   Willing to donate
//                 </button>
//               </div>
//             ))}
//           </div>

//           <div style={{ marginTop: '30px' }}>
//             <h3>Donating It Details</h3>
//             {cart.length === 0 ? (
//               <p>No items in cart.</p>
//             ) : (
//               <div>
//                 <table style={{ width: '100%', borderCollapse: 'collapse' }}>
//                   <thead>
//                     <tr style={{ borderBottom: '1px solid #ccc' }}>
//                       <th style={{ padding: '10px' }}>Item</th>
//                       <th style={{ padding: '10px' }}>Quantity</th>
//                       <th style={{ padding: '10px' }}>Actions</th>
//                     </tr>
//                   </thead>
//                   <tbody>
//                     {cart.map((cartItem) => (
//                       <tr key={cartItem._id} style={{ borderBottom: '1px solid #ccc' }}>
//                         <td style={{ padding: '10px' }}>{cartItem.productName}</td>
//                         <td style={{ padding: '10px' }}>{cartItem.quantity}</td>
//                         <td style={{ padding: '10px' }}>
//                           <button onClick={() => setCart(cart.filter(item => item._id !== cartItem._id))}>Remove</button>
//                         </td>
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>
//                 <div style={{ marginTop: '20px', textAlign: 'right' }}>
//                   <strong>Total Items: {totalItems}</strong>
//                 </div>
//               </div>
//             )}
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

// export default DonateFood;
import React, { useState } from "react";

// Import local food images
import food1 from "../images/food1.jpg";
import food2 from "../images/food2.jpg";
import food3 from "../images/food3.jpg";
import food4 from "../images/food4.jpg";
import food5 from "../images/food5.jpg";
import food6 from "../images/food6.jpg";

function DonateFood() {
  // Static product list (no API)
  const products = [
    { id: 1, name: "Bread", image: food1 },
    { id: 2, name: "Nuts", image: food2 },
    { id: 3, name: "Peanut Butter", image: food3 },
    { id: 4, name: "coffee", image: food4 },
    { id: 5, name: "Rice", image: food5 },
    { id: 6, name: "Food", image: food6 },
  ];

  const [cart, setCart] = useState([]);
  const [quantities, setQuantities] = useState({});

  // Increase quantity
  const increaseQuantity = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };

  // Decrease quantity
  const decreaseQuantity = (id) => {
    setQuantities((prev) => ({
      ...prev,
      [id]: prev[id] > 0 ? prev[id] - 1 : 0,
    }));
  };

  // Add to cart
  const saveToCart = (product) => {
    if (quantities[product.id] > 0) {
      const newItem = {
        ...product,
        quantity: quantities[product.id],
      };

      setCart((prevCart) => {
        const existing = prevCart.find((item) => item.id === product.id);
        if (existing) {
          return prevCart.map((item) =>
            item.id === product.id
              ? { ...item, quantity: item.quantity + newItem.quantity }
              : item
          );
        } else {
          return [...prevCart, newItem];
        }
      });

      // reset qty
      setQuantities((prev) => ({ ...prev, [product.id]: 0 }));
    }
  };

  // Remove from cart
  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  // Total items
  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  // Submit donation (no backend, just alert)
  const handleDonate = () => {
    alert("Thank you for your donation!");
    setCart([]);
  };

  return (
    <div className="container">
      <h2 style={{ textAlign: "center", margin: "20px 0" }}>Donate Food</h2>

      {/* Product list */}
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-around" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{
              padding: "20px",
              border: "1px solid #ccc",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
              textAlign: "center",
              width: "30%",
              marginBottom: "20px",
            }}
          >
            <img
              src={product.image}
              alt={product.name}
              style={{
                width: "80%",
                height: "150px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />
            <h3>{product.name}</h3>
            <p>Quantity:</p>
            <div style={{ display: "flex", justifyContent: "center", alignItems: "center" }}>
              <button onClick={() => decreaseQuantity(product.id)}>-</button>
              <p style={{ margin: "0 20px" }}>{quantities[product.id] || 0}</p>
              <button onClick={() => increaseQuantity(product.id)}>+</button>
            </div>
            <button
              style={{
                marginTop: "10px",
                padding: "10px 20px",
                backgroundColor: "#007bff",
                color: "#fff",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={() => saveToCart(product)}
            >
              Willing to donate
            </button>
          </div>
        ))}
      </div>

      {/* Cart section */}
      <div style={{ marginTop: "30px" }}>
        <h3>Donating It Details</h3>
        {cart.length === 0 ? (
          <p>No items in cart.</p>
        ) : (
          <div>
            <table style={{ width: "100%", borderCollapse: "collapse" }}>
              <thead>
                <tr style={{ borderBottom: "1px solid #ccc" }}>
                  <th style={{ padding: "10px" }}>Item</th>
                  <th style={{ padding: "10px" }}>Quantity</th>
                  <th style={{ padding: "10px" }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {cart.map((item) => (
                  <tr key={item.id} style={{ borderBottom: "1px solid #ccc" }}>
                    <td style={{ padding: "10px" }}>{item.name}</td>
                    <td style={{ padding: "10px" }}>{item.quantity}</td>
                    <td style={{ padding: "10px" }}>
                      <button onClick={() => removeFromCart(item.id)}>Remove</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <div style={{ marginTop: "20px", textAlign: "right" }}>
              <strong>Total Items: {totalItems}</strong>
            </div>
            <button
              style={{
                marginTop: "20px",
                padding: "10px 20px",
                backgroundColor: "green",
                color: "white",
                border: "none",
                borderRadius: "5px",
                cursor: "pointer",
              }}
              onClick={handleDonate}
            >
              Proceed to Donate
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default DonateFood;
