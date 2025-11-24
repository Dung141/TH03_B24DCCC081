import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProductContext } from '../context/ProductContext';
import { useNavigate, useParams } from 'react-router-dom';

export default function EditProduct(){
  const { id } = useParams();
  const { state, dispatch } = useProductContext();
  const navigate = useNavigate();
  const pid = Number(id);
  const product = state.products.find(p=>p.id===pid);

  if (!product) return <div>Không tìm thấy sản phẩm.</div>;

  function handleUpdate(data:any){
    dispatch({ type: 'UPDATE', payload: { ...data, id: pid } });
    navigate(`/products/${pid}`);
  }

  return (
    <div>
      <h2>Chỉnh sửa sản phẩm</h2>
      <ProductForm initial={product} onSubmit={handleUpdate} />
    </div>
  )
}
