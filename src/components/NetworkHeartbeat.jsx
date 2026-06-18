import React, { useState, useEffect, useRef } from 'react';
import { Volume2 } from 'lucide-react'; // Switched to Volume icon to match your layout reference image exactly

export default function NetworkHeartbeat() {
  const [isActive] = useState(true);
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;
    let clock = 0;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // 🎨 Creates the linear color gradient matching your reference image layout
      const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
      gradient.addColorStop(0.0, '#a855f7'); // Deep Neon Purple
      gradient.addColorStop(0.3, '#c084fc'); // Soft Purple Tint
      gradient.addColorStop(0.5, '#22d3ee'); // Vibrant Cyan
      gradient.addColorStop(0.7, '#38bdf8'); // Sky Blue
      gradient.addColorStop(1.0, '#64748b'); // Faded Slate Bars
      
      ctx.fillStyle = gradient;
      
      // 🧱 Render vertical discrete audio equalizer bars exactly like the layout image
      const barWidth = 2.5;
      const barGap = 2;
      const totalBars = Math.floor(canvas.width / (barWidth + barGap));
      const midY = canvas.height / 2;

      for (let i = 0; i < totalBars; i++) {
        const x = i * (barWidth + barGap);
        
        // Complex math equation grouping bars into separate packet bursts across the x-axis
        const packet1 = Math.exp(-Math.pow((i - totalBars * 0.15), 2) / 18);
        const packet2 = Math.exp(-Math.pow((i - totalBars * 0.42), 2) / 14);
        const packet3 = Math.exp(-Math.pow((i - totalBars * 0.58), 2) / 12);
        
        // Dynamically alter heights using rapid cosine cycles to simulate active data pulses
        const dynamicWave = 0.7 + 0.3 * Math.cos(clock * 0.15 + i * 0.2);
        
        let heightMultiplier = 0.05; // Resting flatline noise level
        if (isActive) {
          heightMultiplier = (packet1 * 1.1) + (packet2 * 1.3) + (packet3 * 0.9);
        }
        
        const barHeight = Math.max(1.5, 32 * heightMultiplier * dynamicWave);
        const y = midY - barHeight / 2;
        
        // Render individual vector bar blocks onto canvas framework layers
        ctx.fillRect(x, y, barWidth, barHeight);
      }

      clock += 1;
      animationFrameId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animationFrameId);
  }, [isActive]);

  return (
    <div>
      {/* Header layout rows updated to match vector icons exactly */}
      <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '14px' }}>
        <Volume2 size={16} style={{ color: '#94a3b8', transform: 'rotate(-10deg)' }} />
        <h4 style={{ fontSize: '13px', fontWeight: '800', color: '#fff', textTransform: 'uppercase', margin: 0, letterSpacing: '0.05em' }}>
          Solana Network Heartbeat
        </h4>
      </div>
      
      {/* Main glass box shell backing layer */}
      <div style={{ background: 'rgba(9, 15, 29, 0.7)', borderRadius: '14px', padding: '16px 20px', border: '1px solid rgba(255, 255, 255, 0.04)', boxShadow: 'inset 0 4px 20px rgba(0,0,0,0.4)' }}>
        <canvas ref={canvasRef} width={420} height={50} style={{ width: '100%', height: '50px', display: 'block' }} />
        <p style={{ fontSize: '11px', color: '#94a3b8', margin: '12px 0 0 0', fontFamily: 'sans-serif', letterSpacing: '0.02em', opacity: 0.9 }}>
          Network Audio Stream: <span style={{ color: '#94a3b8' }}>[ACTIVE - Streaming Raw Data Pulse]</span>
        </p>
      </div>
    </div>
  );
}
