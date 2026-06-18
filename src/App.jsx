import React, { useState, useEffect, useRef } from 'react';
import Header from './components/Header';
import SearchBar from './components/SearchBar';
import PortfolioCard from './components/PortfolioCard';
import AiWhaleCatalyst from './components/AiWhaleCatalyst';
import NetworkHeartbeat from './components/NetworkHeartbeat';
import OnChainStream from './components/OnChainStream';

export default function App() {
  const [walletAddress, setWalletAddress] = useState(null);
  const [pulseType, setPulseType] = useState(null);
  const matrixRef = useRef(null);

  // Dynamic Canvas Graphics Engine (Kept exactly as you provided)
  useEffect(() => {
    const canvas = matrixRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    
    // Core structural nodes mapping coordinates
    const nodes = [
      { x: 60, y: 130, r: pulseType === 'liq' ? 14 : 7, color: '#10b981' },
      { x: 120, y: 70, r: pulseType === 'swap' ? 12 : 5, color: '#38bdf8' },
      { x: 180, y: 140, r: 4, color: '#64748b' },
      { x: 240, y: 60, r: pulseType === 'add' ? 22 : 12, color: '#a855f7', glow: true }
    ];

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw interconnecting network grids
    ctx.strokeStyle = pulseType ? 'rgba(6, 182, 212, 0.4)' : 'rgba(168, 85, 247, 0.15)';
    ctx.lineWidth = pulseType ? 2 : 1;
    ctx.beginPath();
    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        ctx.moveTo(nodes[i].x, nodes[i].y);
        ctx.lineTo(nodes[j].x, nodes[j].y);
      }
    }
    ctx.stroke();

    // Render node weights dynamically reflecting live block telemetry changes
    nodes.forEach(node => {
      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r, 0, Math.PI * 2);
      ctx.fillStyle = node.color;
      ctx.shadowBlur = node.glow || pulseType ? 20 : 0;
      ctx.shadowColor = node.color;
      ctx.fill();

      ctx.beginPath();
      ctx.arc(node.x, node.y, node.r + 6, 0, Math.PI * 2);
      ctx.strokeStyle = 'rgba(255,255,255,0.05)';
      ctx.stroke();
    });

  }, [pulseType]);

  const handleLiveEventTrigger = (type) => {
    setPulseType(type);
    setTimeout(() => setPulseType(null), 400);
  };

  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#060a13', color: '#f3f4f6', display: 'flex', flexDirection: 'column', fontFamily: 'system-ui, sans-serif' }}>
      <Header walletAddress={walletAddress} setWalletAddress={setWalletAddress} />

      {/* 🚀 FIXED LAYOUT ENGINE: Changed gridTemplateColumns to explicitly space out 3 side-by-side columns matching the image layout */}
      <main style={{ 
        flex: 1, 
        maxWidth: '1440px', 
        width: '100%', 
        margin: '0 auto', 
        padding: '24px', 
        display: 'grid', 
        gridTemplateColumns: '320px 1fr 420px', 
        gap: '20px',
        boxSizing: 'border-box'
      }}>
        
        {/* SearchBar keeps full span crosswise layout parameters */}
        <div style={{ gridColumn: 'span 3' }}>
          <SearchBar />
        </div>

        {/* 1️⃣ LEFT COLUMN: Portfolio Card & AI Catalyst Card */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel"><PortfolioCard walletAddress={walletAddress} /></div>
          <div className="glass-panel" style={{ flex: 1 }}><AiWhaleCatalyst /></div>
        </div>

        {/* 2️⃣ MIDDLE COLUMN: Network Heartbeat & Matrix Cluster Panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div className="glass-panel"><NetworkHeartbeat /></div>
          
          <div className="glass-panel" style={{ flex: 1, display: 'flex', flexDirection: 'column', minHeight: '360px' }}>
            <div style={{ fontSize: '11px', fontWeight: 'bold', color: '#38bdf8', textTransform: 'uppercase' }}>
              🐳 Whale Wallet Interaction Matrix
            </div>
            <div style={{ flex: 1, position: 'relative', background: '#090f1d', borderRadius: '12px', border: '1px solid #131c33', marginTop: '12px', overflow: 'hidden' }}>
              <canvas ref={matrixRef} width={300} height={220} style={{ width: '100%', height: '100%', display: 'block' }} />
              
              <div style={{ position: 'absolute', right: '12px', bottom: '12px', display: 'flex', flexDirection: 'column', gap: '4px', fontSize: '9px', fontFamily: 'monospace', color: '#64748b' }}>
                <div><span style={{ color: '#a855f7' }}>●</span> Liquidity Adds</div>
                <div><span style={{ color: '#38bdf8' }}>●</span> Dex Swaps</div>
                <div><span style={{ color: '#10b981' }}>●</span> Outflow Liquidations</div>
              </div>
            </div>
          </div>
        </div>

        {/* 3️⃣ RIGHT COLUMN: Continuous Data Transaction Feeds */}
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <OnChainStream onNewBlock={handleLiveEventTrigger} />
        </div>

      </main>
    </div>
  );
}
