import { useReducer} from "react";
import type { ReactNode } from "react";
import { CartContext } from "./CartContext";
import { cartReducer } from "../reducer/cartReducer";

const initialState = { items: [] };

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  return (
    <CartContext.Provider value={{ state, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};
