import React from 'react';

export default function SearchBar({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  return (
    <input
      placeholder="Tìm kiếm theo tên..."
      value={value}
      onChange={(e) => onChange(e.target.value)}
      style={{ padding: '8px', width: '100%', boxSizing: 'border-box' }}
    />
  );
}
