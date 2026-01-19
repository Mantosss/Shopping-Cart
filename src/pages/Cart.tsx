import { useContext } from "react";
import { CartContext } from "../context/CartContext";

const Cart = () => {
  const { state, dispatch } = useContext(CartContext);

  const total = state.items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {state.items.length === 0 && <p>Your cart is empty</p>}

      {state.items.map(item => (
        <div key={item.id} className="flex justify-between mb-2 items-center border-b py-2">
          <div>
            <h2 className="font-semibold">{item.title}</h2>
            <p>₹ {item.price}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              className="bg-gray-300 px-2 rounded"
              onClick={() => dispatch({ type: "DECREASE_QTY", payload: item.id })}
            >
              -
            </button>
            <span>{item.quantity}</span>
            <button
              className="bg-gray-300 px-2 rounded"
              onClick={() => dispatch({ type: "INCREASE_QTY", payload: item.id })}
            >
              +
            </button>
            <button
              className="text-red-600 ml-4"
              onClick={() => dispatch({ type: "REMOVE_ITEM", payload: item.id })}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      {state.items.length > 0 && (
        <h2 className="font-bold mt-4 text-xl">Total: ₹ {total}</h2>
      )}
    </div>
  );
};

export default Cart;
