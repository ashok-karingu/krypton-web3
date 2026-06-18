import React from 'react';
import { Wallet } from 'lucide-react';

export default function Header({ walletAddress, setWalletAddress }) {
  
  const connectWallet = async () => {
    if ("solana" in window) {
      try {
        const response = await window.solana.connect();
        setWalletAddress(response.publicKey.toString());
      } catch (err) {
        console.error("Wallet connection failed:", err);
      }
    } else {
      alert("Phantom Wallet not detected. Opening download portal.");
      window.open("https://phantom.app", "_blank");
    }
  };

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '16px 40px', background: '#070c19', borderBottom: '1px solid #131c33' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
        <div style={{ fontSize: '24px', fontWeight: '900', color: '#fff', letterSpacing: '-0.5px' }}>KRYPTON</div>
        <div style={{ fontSize: '10px', color: '#8b5cf6', textTransform: 'uppercase', letterSpacing: '0.1em', fontWeight: 'bold', marginTop: '4px' }}>Web3 Intelligence</div>
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
        <span style={{ fontSize: '12px', color: '#64748b', fontFamily: 'monospace' }}>Solana Mainnet</span>
        <button 
          onClick={connectWallet}
          style={{ background: walletAddress ? 'rgba(16, 185, 129, 0.15)' : 'linear-gradient(to right, #7c3aed, #4f46e5)', color: walletAddress ? '#10b981' : '#fff', border: walletAddress ? '1px solid rgba(16, 185, 129, 0.3)' : 'none', padding: '10px 20px', borderRadius: '9999px', fontSize: '13px', fontWeight: 'bold', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '8px', boxShadow: walletAddress ? 'none' : '0 0 15px rgba(124,58,237,0.4)', transition: 'all 0.2s' }}
        >
          <Wallet size={16} /> 
          {walletAddress ? `${walletAddress.slice(0,4)}...${walletAddress.slice(-4)}` : 'Connect Phantom Wallet'}
        </button>
      </div>
    </header>
  );
}
