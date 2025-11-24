import React from 'react';
import ProductForm from '../components/ProductForm';
import { useProductContext } from '../context/ProductContext';
import { useNavigate } from 'react-router-dom';

export default function AddProduct(){
  const { state, dispatch } = useProductContext();
  const navigate = useNavigate();

  function handleAdd(data:any){
    const nextId = state.products.reduce((m,p)=>Math.max(m,p.id),0)+1;
    const product = { ...data, id: nextId };
    dispatch({ type: 'ADD', payload: product });
    navigate('/');
  }

  return (
    <div>
      <h2>Thêm sản phẩm</h2>
      <ProductForm onSubmit={handleAdd} />
    </div>
  )
}
