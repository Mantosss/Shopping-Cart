import { useContext } from "react";
import { CartContext } from "../context/CartContext";

interface NavbarProps {
  toggleCart: () => void;
}

const Navbar = ({ toggleCart }: NavbarProps) => {
  const { state } = useContext(CartContext);
  const totalQty = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <nav className="bg-gray-800 text-white p-4 flex justify-between items-center">
      <a href="/"><h1 className="text-xl font-bold text-yellow-300">Clickit</h1></a>

     
      <button
        className="flex items-center gap-2 bg-gray-700 px-3 py-1 rounded hover:bg-gray-600 transition"
        onClick={toggleCart}
      >
        Cart
        <span className="bg-red-500 rounded-full w-6 h-6 flex items-center justify-center text-sm text-white">
          {totalQty}
        </span>
      </button>
    </nav>
  );
};

export default Navbar;
