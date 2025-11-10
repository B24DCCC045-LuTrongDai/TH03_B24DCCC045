import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types/product';

interface ProductCardProps {
  product: Product;
  onDelete: (id: number) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onDelete }) => {
  const formatPrice = (price: number): string => {
    return price.toLocaleString('vi-VN') + ' ₫';
  };

  const handleDelete = () => {
    if (window.confirm(`Bạn có chắc muốn xóa "${product.name}"?`)) {
      onDelete(product.id);
    }
  };

  return (
    <div style={{ border: '1px solid #ddd', padding: '15px', margin: '10px', borderRadius: '5px' }}>
      <h3>{product.name}</h3>
      <p>Danh mục: {product.category}</p>
      <p>Giá: {formatPrice(product.price)}</p>
      <p>Số lượng: {product.quantity}</p>
      <p>{product.description}</p>
      
      <div style={{ marginTop: '10px' }}>
        <Link to={`/products/${product.id}`} style={{ marginRight: '10px', padding: '5px 10px', background: '#007bff', color: 'white', textDecoration: 'none' }}>
          Chi tiết
        </Link>
        <Link to={`/edit/${product.id}`} style={{ marginRight: '10px', padding: '5px 10px', background: '#ffc107', color: 'black', textDecoration: 'none' }}>
          Sửa
        </Link>
        <button onClick={handleDelete} style={{ padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none' }}>
          Xóa
        </button>
      </div>
    </div>
  );
};

export default ProductCard;