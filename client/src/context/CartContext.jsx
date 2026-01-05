import axios from 'axios';
import { createContext, useContext, useEffect, useState } from 'react';
import { createOrder } from '../api';

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const fetchCart = async () => {
      const token = localStorage.getItem('token');
      if (!token) return;

      try {
        const res = await axios.get('http://localhost:5000/api/cart', {
          headers: { Authorization: `Bearer ${token}` }
        });
        setCart(res.data.items || []);
      } catch (error) {
        console.error('Error fetching cart:', error);
      }
    };

    fetchCart();
  }, []);

  const addToCart = async (product) => {
    const token = localStorage.getItem('token');
    if (!token) {
      alert('You must be logged in to add items to the cart.');
      return;
    }

    try {
      // Merge logic: if item exists, increase quantity
      let found = false;
      const mergedCart = cart.map(item => {
        if ((item.productId || item._id) === (product._id || product.productId)) {
          found = true;
          // Always update image to the latest product image
          return { ...item, quantity: (item.quantity || 1) + 1, image: product.image };
        }
        return item;
      });
      const newCart = found
        ? mergedCart
        : [
            ...cart,
            {
              productId: product._id || product.productId,
              name: product.name,
              price: product.price,
              image: product.image,
              quantity: 1
            }
          ];
      const res = await axios.post('http://localhost:5000/api/cart', {
        items: newCart
      }, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setCart(res.data.items || []);
      alert(`${product.name} has been added to your cart.`);
    } catch (error) {
      console.error('Error adding to cart:', error);
      alert('Failed to add item to cart.');
    }
  };

  const checkout = async (orderData) => {
  try {
    const res = await fetch("http://localhost:5000/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customer: {
          name: orderData.name,
          email: orderData.email,
          address: orderData.address,
        },
        items: cart.map(item => ({
          productId: item._id || item.productId,
          name: item.name,
          price: item.price,
          quantity: item.quantity || 1,
        })),
        totalAmount: cart.reduce(
          (sum, i) => sum + i.price * (i.quantity || 1),
          0
        ),
        paymentMethod: orderData.paymentMethod,
        paymentStatus: orderData.paymentMethod === "COD" ? "PENDING" : "PAID",
      }),
    });

    if (!res.ok) throw new Error("Order failed");

    setCart([]); // clear cart after order
    return { success: true };
  } catch (err) {
    console.error(err);
    return { success: false };
  }
};
  return (
    <CartContext.Provider value={{ cart, setCart, addToCart, checkout }}>
      {children}
    </CartContext.Provider>
  );
}

