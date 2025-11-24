import React, { useState } from 'react';
import { Product } from '../types';

const categories = ['Điện tử', 'Quần áo', 'Đồ ăn', 'Sách', 'Khác'];

export default function ProductForm({
  initial,
  onSubmit,
}: {
  initial?: Partial<Product>;
  onSubmit: (data: Omit<Product, 'id'> | Product) => void;
}) {
  const [ten, setTen] = useState(initial?.ten || '');
  const [danhMuc, setDanhMuc] = useState(initial?.danhMuc || '');
  const [gia, setGia] = useState(initial?.gia ? String(initial.gia) : '');
  const [soLuong, setSoLuong] = useState(initial?.soLuong ? String(initial.soLuong) : '');
  const [moTa, setMoTa] = useState(initial?.moTa || '');

  const [errors, setErrors] = useState<Record<string,string>>({});

  function validate() {
    const e: Record<string,string> = {};
    if (!ten || ten.trim().length < 3) e.ten = 'Tên sản phẩm bắt buộc, tối thiểu 3 ký tự.';
    const g = Number(gia);
    if (!gia || isNaN(g) || g <= 0) e.gia = 'Giá phải là số dương.';
    const s = Number(soLuong);
    if (!soLuong || isNaN(s) || !Number.isInteger(s) || s <= 0) e.soLuong = 'Số lượng phải là số nguyên dương.';
    if (!danhMuc) e.danhMuc = 'Chọn danh mục.';
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    const payload = {
      ...(initial && 'id' in initial ? { id: (initial as Product).id } : {}),
      ten: ten.trim(),
      danhMuc: danhMuc as Product['danhMuc'],
      gia: Number(gia),
      soLuong: Number(soLuong),
      moTa: moTa.trim(),
    } as Product;
    onSubmit(payload);
  }

  return (
    <form onSubmit={handleSubmit} style={{display:'grid',gap:8}}>
      <label>
        Tên sản phẩm
        <input value={ten} onChange={(e)=>setTen(e.target.value)} />
        {errors.ten && <div style={{color:'red'}}>{errors.ten}</div>}
      </label>

      <label>
        Danh mục
        <select value={danhMuc} onChange={(e)=>setDanhMuc(e.target.value)}>
          <option value="">-- Chọn --</option>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
        {errors.danhMuc && <div style={{color:'red'}}>{errors.danhMuc}</div>}
      </label>

      <label>
        Giá
        <input value={gia} onChange={(e)=>setGia(e.target.value)} />
        {errors.gia && <div style={{color:'red'}}>{errors.gia}</div>}
      </label>

      <label>
        Số lượng
        <input value={soLuong} onChange={(e)=>setSoLuong(e.target.value)} />
        {errors.soLuong && <div style={{color:'red'}}>{errors.soLuong}</div>}
      </label>

      <label>
        Mô tả
        <textarea value={moTa} onChange={(e)=>setMoTa(e.target.value)} />
      </label>

      <button type="submit">Lưu</button>
    </form>
  );
}
