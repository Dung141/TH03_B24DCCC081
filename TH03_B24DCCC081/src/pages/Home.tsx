import React, { useMemo, useState } from 'react';
import { useProductContext } from '../context/ProductContext';
import SearchBar from '../components/SearchBar';
import Filter from '../components/Filter';
import ProductList from '../components/ProductList';
import Pagination from '../components/Pagination';

const PAGE_SIZE = 6;

export default function Home(){
  const { state } = useProductContext();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(()=>{
    return state.products.filter(p=>{
      if (search && !p.ten.toLowerCase().includes(search.toLowerCase())) return false;
      if (category && p.danhMuc !== category) return false;
      if (minPrice){ const m = Number(minPrice); if (!isNaN(m) && p.gia < m) return false }
      if (maxPrice){ const m = Number(maxPrice); if (!isNaN(m) && p.gia > m) return false }
      return true;
    })
  },[state.products, search, category, minPrice, maxPrice]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const pageItems = filtered.slice((currentPage-1)*PAGE_SIZE, currentPage*PAGE_SIZE);

  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div style={{display:'flex',gap:12,alignItems:'center'}}>
        <div style={{flex:1}}><SearchBar value={search} onChange={(v)=>{ setSearch(v); setPage(1);}}/></div>
        <div><a href="/add"><button>Thêm sản phẩm</button></a></div>
      </div>
      <div style={{marginTop:8}}>
        <Filter category={category} setCategory={(v)=>{setCategory(v);setPage(1);}} minPrice={minPrice} setMinPrice={(v)=>{setMinPrice(v);setPage(1);}} maxPrice={maxPrice} setMaxPrice={(v)=>{setMaxPrice(v);setPage(1);}} />
      </div>

      <div style={{marginTop:12}}>
        <div><b>Tổng sản phẩm:</b> {filtered.length} — <b>Trang:</b> {currentPage}/{totalPages}</div>
        <ProductList products={pageItems} />
        <Pagination currentPage={currentPage} totalPages={totalPages} onChange={(p)=>setPage(p)} />
      </div>
    </div>
  )
}
