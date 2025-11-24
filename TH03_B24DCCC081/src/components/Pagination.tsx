import React from 'react';

export default function Pagination({ currentPage, totalPages, onChange }:{ currentPage:number; totalPages:number; onChange:(p:number)=>void }){
  const pages = Array.from({length: totalPages}, (_,i)=>i+1);
  return (
    <div style={{display:'flex',gap:8,alignItems:'center',marginTop:12}}>
      <button disabled={currentPage===1} onClick={()=>onChange(currentPage-1)}>Previous</button>
      {pages.map(p=> (
        <button key={p} onClick={()=>onChange(p)} style={{fontWeight:p===currentPage?700:400}}>{p}</button>
      ))}
      <button disabled={currentPage===totalPages} onClick={()=>onChange(currentPage+1)}>Next</button>
    </div>
  )
}
