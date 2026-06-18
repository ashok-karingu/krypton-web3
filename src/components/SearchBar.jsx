import React from 'react';
import { Search } from 'lucide-react';

export default function SearchBar() {
  return (
    <div style={{ position: 'relative', width: '100%', maxWidth: '700px', margin: '20px auto' }}>
      <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', color: '#475569', width: '18px', height: '18px' }} />
      <input
        type="text"
        placeholder="Search Solana Tokens or Paste Wallet Address (e.g., 4k31...8pQz)"
        style={{ wWidth: '100%', width: '100%', padding: '14px 20px 14px 48px', background: '#0a0f1d', border: '1px solid #1e293b', borderRadius: '12px', color: '#fff', fontSize: '13px', outline: 'none', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.5)' }}
      />
    </div>
  );
}
