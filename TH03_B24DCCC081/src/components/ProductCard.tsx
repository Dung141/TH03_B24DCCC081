import React from 'react';
import { Product } from '../types';
import { useNavigate } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

export default function ProductCard({ product }: { product: Product }) {
  const navigate = useNavigate();
  const { dispatch } = useProductContext();

  function handleDelete() {
    // eslint-disable-next-line no-restricted-globals
    if (window.confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
      dispatch({ type: 'DELETE', payload: product.id });
    }
  }

  return (
    <div className="card">
      <h3>{product.ten}</h3>
      <p><b>Danh mục:</b> {product.danhMuc}</p>
      <p><b>Giá:</b> {product.gia.toLocaleString()} VND</p>
      <p><b>Số lượng:</b> {product.soLuong}</p>
      <div className="card-actions">
        <button onClick={() => navigate(`/products/${product.id}`)}>Xem</button>
        <button onClick={() => navigate(`/edit/${product.id}`)}>Sửa</button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  );
}
