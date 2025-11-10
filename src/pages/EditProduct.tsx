import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProduct } from '../context/ProductContext';

const EditProduct: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { state, updateProduct } = useProduct();

  const product = state.products.find(p => p.id === parseInt(id || '0'));

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    description: ''
  });

  const [errors, setErrors] = useState({
    name: '',
    category: '',
    price: '',
    quantity: ''
  });

  useEffect(() => {
    if (product) {
      setFormData({
        name: product.name,
        category: product.category,
        price: product.price.toString(),
        quantity: product.quantity.toString(),
        description: product.description
      });
    }
  }, [product]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    const newErrors = {
      name: '',
      category: '',
      price: '',
      quantity: ''
    };

    if (!formData.name.trim()) {
      newErrors.name = 'Tên sản phẩm là bắt buộc';
    } else if (formData.name.trim().length < 3) {
      newErrors.name = 'Tên phải có ít nhất 3 ký tự';
    }

    if (!formData.category) {
      newErrors.category = 'Vui lòng chọn danh mục';
    }

    if (!formData.price) {
      newErrors.price = 'Giá là bắt buộc';
    } else if (parseFloat(formData.price) <= 0) {
      newErrors.price = 'Giá phải lớn hơn 0';
    }

    if (!formData.quantity) {
      newErrors.quantity = 'Số lượng là bắt buộc';
    } else if (parseInt(formData.quantity) <= 0) {
      newErrors.quantity = 'Số lượng phải lớn hơn 0';
    }

    setErrors(newErrors);
    return !Object.values(newErrors).some(error => error !== '');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm() && product) {
      updateProduct(product.id, {
        name: formData.name.trim(),
        category: formData.category,
        price: parseFloat(formData.price),
        quantity: parseInt(formData.quantity),
        description: formData.description.trim()
      });

      navigate('/');
    }
  };

  if (!product) {
    return (
      <div style={{ padding: '20px' }}>
        <h2>Không tìm thấy sản phẩm</h2>
        <button onClick={() => navigate('/')}>Quay lại trang chủ</button>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', maxWidth: '600px' }}>
      <h1>Sửa sản phẩm</h1>
      
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Tên sản phẩm *</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          />
          {errors.name && <span style={{ color: 'red', fontSize: '14px' }}>{errors.name}</span>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Danh mục *</label>
          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
          >
            <option value="">Chọn danh mục</option>
            <option value="Điện tử">Điện tử</option>
            <option value="Quần áo">Quần áo</option>
            <option value="Đồ ăn">Đồ ăn</option>
            <option value="Sách">Sách</option>
            <option value="Khác">Khác</option>
          </select>
          {errors.category && <span style={{ color: 'red', fontSize: '14px' }}>{errors.category}</span>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Giá (VND) *</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            min="0"
          />
          {errors.price && <span style={{ color: 'red', fontSize: '14px' }}>{errors.price}</span>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Số lượng *</label>
          <input
            type="number"
            name="quantity"
            value={formData.quantity}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px' }}
            min="1"
          />
          {errors.quantity && <span style={{ color: 'red', fontSize: '14px' }}>{errors.quantity}</span>}
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label>Mô tả</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            style={{ width: '100%', padding: '8px', marginTop: '5px', height: '100px' }}
          />
        </div>

        <div>
          <button type="submit" style={{ padding: '10px 20px', background: '#007bff', color: 'white', border: 'none', marginRight: '10px' }}>
            Cập nhật
          </button>
          <button type="button" onClick={() => navigate('/')} style={{ padding: '10px 20px', background: '#6c757d', color: 'white', border: 'none' }}>
            Hủy
          </button>
        </div>
      </form>
    </div>
  );
};

export default EditProduct;