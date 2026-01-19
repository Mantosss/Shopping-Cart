import { useEffect, useState, useContext } from "react";
import { fetchProducts } from "../api/productApi";
import { CartContext } from "../context/CartContext";
import type { Product } from "../types/cart";

const ProductList = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const { state, dispatch } = useContext(CartContext);

  useEffect(() => {
    fetchProducts().then(setProducts);
  }, []);

  const handleAddToCart = (product: Product) => {
    const exists = state.items.find((item) => item.id === product.id);

    if (exists) {
      alert(`${product.title} is already in the cart! Quantity increased.`); 
    } else {
      alert(`${product.title} added to cart!`);
    }

    dispatch({ type: "ADD_ITEM", payload: product });
  };

  return (
    <div className="grid grid-cols-4 gap-2">
      {products.map((p) => (
        <div key={p.id} className="border p-4 rounded shadow bg-gray-100">
          <img src={p.thumbnail} className="h-32 w-full object-cover mb-2" />
          <h2 className="font-bold">{p.title}</h2>
          <p>₹ {p.price}</p>
          <button
            className="bg-yellow-400 text-white px-3 py-1 mt-2 rounded transition-transform transform hover:bg-blue-300 hover:scale-105 hover:shadow-lg"
            onClick={() => handleAddToCart(p)}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
};

export default ProductList;
