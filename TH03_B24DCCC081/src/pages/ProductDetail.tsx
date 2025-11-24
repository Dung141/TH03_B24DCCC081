import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useProductContext } from '../context/ProductContext';

export default function ProductDetail(){
  const { id } = useParams();
  const navigate = useNavigate();
  const { state } = useProductContext();
  const pid = Number(id);
  const product = state.products.find(p=>p.id===pid);

  if (!product) return <div>Không tìm thấy sản phẩm.</div>;

  return (
    <div>
      <h2>{product.ten}</h2>
      <p><b>Danh mục:</b> {product.danhMuc}</p>
      <p><b>Giá:</b> {product.gia.toLocaleString()} VND</p>
      <p><b>Số lượng:</b> {product.soLuong}</p>
      <p><b>Mô tả:</b> {product.moTa}</p>
      <div style={{display:'flex',gap:8}}>
        <button onClick={()=>navigate(-1)}>Quay lại</button>
        <button onClick={()=>navigate(`/edit/${product.id}`)}>Sửa</button>
      </div>
    </div>
  )
}
