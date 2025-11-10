import React, { createContext, useContext, useReducer, ReactNode } from 'react';
import { Product } from '../types/product';

interface ProductState {
  products: Product[];
}

interface ProductContextType {
  state: ProductState;
  addProduct: (product: Omit<Product, 'id'>) => void;
  updateProduct: (id: number, product: Omit<Product, 'id'>) => void;
  deleteProduct: (id: number) => void;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const initialProducts: Product[] = [
  { id: 1, name: 'iPhone 15', category: 'Điện tử', price: 25000000, quantity: 10, description: 'Điện thoại Apple' },
  { id: 2, name: 'Samsung Galaxy', category: 'Điện tử', price: 15000000, quantity: 15, description: 'Điện thoại Samsung' },
  { id: 3, name: 'Áo thun', category: 'Quần áo', price: 150000, quantity: 50, description: 'Áo thun cotton' },
  { id: 4, name: 'Quần jean', category: 'Quần áo', price: 350000, quantity: 30, description: 'Quần jean nam' },
  { id: 5, name: 'Bánh mì', category: 'Đồ ăn', price: 25000, quantity: 100, description: 'Bánh mì Sài Gòn' },
  { id: 6, name: 'Phở bò', category: 'Đồ ăn', price: 45000, quantity: 80, description: 'Phở bò Hà Nội' },
  { id: 7, name: 'Sách hay', category: 'Sách', price: 80000, quantity: 25, description: 'Sách văn học' },
  { id: 8, name: 'Truyện tranh', category: 'Sách', price: 20000, quantity: 40, description: 'Truyện tranh thiếu nhi' },
  { id: 9, name: 'Bàn phím', category: 'Điện tử', price: 500000, quantity: 20, description: 'Bàn phím cơ' },
  { id: 10, name: 'Chuột máy tính', category: 'Điện tử', price: 300000, quantity: 25, description: 'Chuột gaming' },
];

const initialState: ProductState = {
  products: initialProducts
};

export const ProductProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [state, setState] = React.useState<ProductState>(initialState);

  const addProduct = (productData: Omit<Product, 'id'>) => {
    const newProduct: Product = {
      ...productData,
      id: Math.max(0, ...state.products.map(p => p.id)) + 1
    };
    setState(prev => ({
      ...prev,
      products: [...prev.products, newProduct]
    }));
  };

  const updateProduct = (id: number, productData: Omit<Product, 'id'>) => {
    setState(prev => ({
      ...prev,
      products: prev.products.map(product =>
        product.id === id ? { ...productData, id } : product
      )
    }));
  };

  const deleteProduct = (id: number) => {
    setState(prev => ({
      ...prev,
      products: prev.products.filter(product => product.id !== id)
    }));
  };

  return (
    <ProductContext.Provider value={{ state, addProduct, updateProduct, deleteProduct }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProduct = (): ProductContextType => {
  const context = useContext(ProductContext);
  if (!context) {
    throw new Error('useProduct must be used within a ProductProvider');
  }
  return context;
};