import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, deleteProduct } = useProduct();

  const product = state.products.find(p => p.id === parseInt(id || '0'));

  if (!product) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Không tìm thấy sản phẩm</h2>
        <Link to="/">Quay lại trang chủ</Link>
      </div>
    );
  }

  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      deleteProduct(product.id);
      navigate('/');
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Link to="/" style={{ marginBottom: '20px', display: 'inline-block' }}>← Quay lại</Link>
      
      <h1>{product.name}</h1>
      <div style={{ border: '1px solid #ddd', padding: '20px', borderRadius: '5px' }}>
        <p><strong>Danh mục:</strong> {product.category}</p>
        <p><strong>Giá:</strong> {product.price.toLocaleString('vi-VN')} ₫</p>
        <p><strong>Số lượng:</strong> {product.quantity}</p>
        <p><strong>Mô tả:</strong> {product.description}</p>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link to={`/edit/${product.id}`} style={{ marginRight: '10px', padding: '10px 15px', background: '#ffc107', color: 'black', textDecoration: 'none' }}>
          Sửa sản phẩm
        </Link>
        <button onClick={handleDelete} style={{ padding: '10px 15px', background: '#dc3545', color: 'white', border: 'none' }}>
          Xóa sản phẩm
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;