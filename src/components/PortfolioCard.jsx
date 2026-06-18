import React, { useState, useEffect } from 'react';

export default function PortfolioCard({ walletAddress }) {
  const [solBalance, setSolBalance] = useState('0.00');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    if (!walletAddress) return;
    
    const fetchBalance = async () => {
      setIsLoading(true);
      try {
        // Direct integration with the real public Solana Blockchain RPC network architecture
        const response = await fetch('https://solana.com', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            jsonrpc: '2.0',
            id: 1,
            method: 'getBalance',
            params: [walletAddress]
          })
        });
        
        const data = await response.json();
        if (data.result && data.result.value) {
          // Solana balances are returned in Lamports (1 SOL = 1,000,000,000 Lamports)
          const lamports = data.result.value;
          const solConverted = (lamports / 1000000000).toFixed(3);
          setSolBalance(solConverted);
        }
      } catch (error) {
        console.error("Failed to query on-chain wallet balance parameters:", error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchBalance();
  }, [walletAddress]);

  return (
    <div>
      <h3 style={{ fontSize: '15px', fontWeight: 'bold', color: '#d946ef', textTransform: 'uppercase', marginBottom: '16px' }}>
        🔮 Connected Asset Inventory
      </h3>
      
      {walletAddress ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ background: '#111827', border: '1px solid #1f2937', padding: '12px', borderRadius: '8px', fontSize: '12px', color: '#9ca3af', display: 'flex', alignItems: 'center', justifyContent: 'between', gap: '8px' }}>
            <span style={{ fontFamily: 'monospace', color: '#fff' }}>{walletAddress.slice(0,8)}...{walletAddress.slice(-8)}</span>
            <span style={{ width: '8px', height: '8px', background: '#10b981', borderRadius: '50%', display: 'inline-block' }}></span>
          </div>
          
          <div>
            <div style={{ fontSize: '11px', color: '#6b7280', textTransform: 'uppercase' }}>On-Chain Network Balance</div>
            <div style={{ fontSize: '28px', fontWeight: '900', fontFamily: 'monospace', color: '#06b6d4', marginTop: '2px' }}>
              {isLoading ? 'Syncing...' : `${solBalance} SOL`}
            </div>
          </div>
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '24px 0', color: '#475569', fontSize: '12px', border: '1px dashed #1e293b', borderRadius: '12px' }}>
          Establish connection with your Phantom interface to dynamically load live ledger assets.
        </div>
      )}
    </div>
  );
}
