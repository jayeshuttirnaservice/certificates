import React, { useState, useEffect } from 'react';
import QRCode from 'qrcode';
import defaultLogo from '../assets/codedrift-logo.png';

/**
 * CertificateQRCode
 * Generates an ultra-crisp, high-contrast QR code with a branded center logo
 * and high-redundancy error correction (Level 'H' - 30%).
 * 
 * Automatically scales proportionally with the certificate using container queries (cqw).
 */
export default function CertificateQRCode({
  value,
  code,
  logo = defaultLogo,
  size = 512, // high-res canvas generation resolution
  qrSize = '12.5cqw', // enlarged responsive container size
  showLabel = true,
  className = ''
}) {
  const [qrSrc, setQrSrc] = useState('');

  // Determine verification URL or payload
  const verifyBaseUrl = (import.meta.env && import.meta.env.VITE_VERIFY_BASE_URL) || 'http://localhost:3000/verify';
  const qrPayload = value || `${verifyBaseUrl}?id=${encodeURIComponent(code || 'CERT')}`;

  useEffect(() => {
    let isCancelled = false;

    if (!qrPayload) return;

    // 1. Create an offscreen canvas
    const canvas = document.createElement('canvas');
    canvas.width = size;
    canvas.height = size;

    // 2. Generate QR code with High error correction ('H' = 30% recovery)
    QRCode.toCanvas(canvas, qrPayload, {
      width: size,
      margin: 1.5,
      errorCorrectionLevel: 'H',
      color: {
        dark: '#0f172a',
        light: '#ffffff'
      }
    })
      .then(() => {
        if (isCancelled) return;

        // If no logo is specified, use pure QR
        if (!logo) {
          setQrSrc(canvas.toDataURL('image/png'));
          return;
        }

        // 3. Load the central branding logo and draw it in the center
        const img = new Image();
        img.crossOrigin = 'anonymous';

        const drawLogoOnCanvas = () => {
          if (isCancelled) return;

          const ctx = canvas.getContext('2d');
          if (!ctx) {
            setQrSrc(canvas.toDataURL('image/png'));
            return;
          }

          // Center logo sizing: ~25% of QR code width (safely within 30% error correction limit)
          const logoSize = Math.round(canvas.width * 0.25);
          const centerX = canvas.width / 2;
          const centerY = canvas.height / 2;
          const radius = logoSize / 2;
          const borderPadding = Math.round(canvas.width * 0.024);

          // Draw an elegant white circular shield behind the logo with a subtle security ring
          ctx.save();
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius + borderPadding, 0, Math.PI * 2);
          ctx.fillStyle = '#ffffff';
          ctx.shadowColor = 'rgba(0, 0, 0, 0.14)';
          ctx.shadowBlur = Math.round(canvas.width * 0.02);
          ctx.shadowOffsetY = Math.round(canvas.width * 0.005);
          ctx.fill();

          // Outer stroke ring
          ctx.shadowColor = 'transparent';
          ctx.lineWidth = Math.max(2, Math.round(canvas.width * 0.008));
          ctx.strokeStyle = '#cbd5e1';
          ctx.stroke();

          // Clip to circle so nothing spills outside the white badge
          ctx.beginPath();
          ctx.arc(centerX, centerY, radius + borderPadding - 1, 0, Math.PI * 2);
          ctx.closePath();
          ctx.clip();

          // Calculate aspect-ratio-fitted dimensions with a 10% breathing margin
          const innerPadding = Math.round(logoSize * 0.08);
          const maxDim = logoSize - innerPadding;
          const imgAspect = (img.naturalWidth || 1) / (img.naturalHeight || 1);
          let drawW = maxDim;
          let drawH = maxDim;
          if (imgAspect > 1) {
            drawH = maxDim / imgAspect;
          } else {
            drawW = maxDim * imgAspect;
          }

          ctx.drawImage(
            img, 
            centerX - (drawW / 2), 
            centerY - (drawH / 2), 
            drawW, 
            drawH
          );
          ctx.restore();

          // Export final composite as high-resolution PNG data URL
          setQrSrc(canvas.toDataURL('image/png'));
        };

        img.onload = drawLogoOnCanvas;
        img.onerror = () => {
          if (!isCancelled) {
            setQrSrc(canvas.toDataURL('image/png'));
          }
        };

        img.src = logo;

        // If already cached/loaded
        if (img.complete && img.naturalWidth !== 0) {
          drawLogoOnCanvas();
        }
      })
      .catch((err) => {
        console.error('QR code generation failed:', err);
      });

    return () => {
      isCancelled = true;
    };
  }, [qrPayload, logo, size]);

  if (!qrSrc) {
    return (
      <div 
        className={`qr-code-container flex items-center justify-center bg-white/95 border border-slate-200 rounded-[0.5cqw] animate-pulse ${className}`}
        style={{ width: qrSize, height: qrSize }}
      >
        <span style={{ fontSize: '0.7cqw', color: '#94a3b8' }}>Generating QR...</span>
      </div>
    );
  }

  return (
    <div 
      className={`qr-code-container flex flex-col items-center select-none ${className}`}
      title={`Verify Certificate: ${code || ''}`}
    >
      {/* High-Resolution QR Card with subtle security border & shadow */}
      <div 
        className="qr-code-wrapper bg-white p-[0.55cqw] rounded-[0.7cqw] border border-slate-300/80 shadow-[0_4px_16px_rgba(0,0,0,0.1)] flex items-center justify-center transition-transform"
        style={{
          width: qrSize,
          height: qrSize,
          boxSizing: 'border-box'
        }}
      >
        <img
          src={qrSrc}
          alt={`Verification QR Code for ${code || 'certificate'}`}
          className="qr-code-img w-full h-full object-contain pointer-events-none"
          style={{ imageRendering: 'pixelated' }}
        />
      </div>

      {showLabel && (
        <div 
          className="mt-[0.5cqw] text-center"
          style={{ lineHeight: 1 }}
        >
          
        </div>
      )}
    </div>
  );
}
