import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '../types';
import { initialProducts } from '../data';

type State = {
  products: Product[];
};

type Action =
  | { type: 'ADD'; payload: Product }
  | { type: 'UPDATE'; payload: Product }
  | { type: 'DELETE'; payload: number };

const initialState: State = { products: initialProducts };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'ADD':
      return { products: [action.payload, ...state.products] };
    case 'UPDATE':
      return {
        products: state.products.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };
    case 'DELETE':
      return { products: state.products.filter((p) => p.id !== action.payload) };
    default:
      return state;
  }
}

type ContextType = {
  state: State;
  dispatch: React.Dispatch<Action>;
};

const ProductContext = createContext<ContextType | undefined>(undefined);

export function ProductProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  return <ProductContext.Provider value={{ state, dispatch }}>{children}</ProductContext.Provider>;
}

export function useProductContext() {
  const ctx = useContext(ProductContext);
  if (!ctx) throw new Error('useProductContext must be used within ProductProvider');
  return ctx;
}
