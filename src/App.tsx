import Navbar from "./components/Navbar";
import ProductList from "./pages/ProductList";
import Cart from "./pages/Cart";
import { useContext, useState } from "react";
import { CartContext } from "./context/CartContext";

function App() {
  const { state } = useContext(CartContext);
  const [cartOpen, setCartOpen] = useState(false); // Track cart visibility

  const toggleCart = () => setCartOpen(prev => !prev);

  return (
    <div className="min-h-screen bg-blue-100">
      <Navbar toggleCart={toggleCart} />

      <div className="flex">
        <div className={`flex-1 p-4 ${cartOpen ? "mr-96" : ""}`}>
          <ProductList />
        </div>
        {cartOpen && (
          <div className="w-96 bg-white border-l p-4 sticky top-0 h-screen overflow-y-auto">
            {state.items.length === 0 ? (
              <p className="text-gray-500">Your cart is empty.</p>
            ) : (
              <Cart />
            )}
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
