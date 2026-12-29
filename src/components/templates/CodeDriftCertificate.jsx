import React from 'react';
import codedriftBg from '../../assets/codedrift.png';
import codedriftLogo from '../../assets/codedrift-logo.png';
import CertificateQRCode from '../CertificateQRCode';

export default function CodeDriftCertificate({
  data = {},
  elementId = 'codedrift-certificate',
  isPrintPreview = false
}) {
  const title = data.certificateTitle || 'CERTIFICATE OF PARTICIPATION';
  const recipientName = data.recipientName || data.candidateName || data.name || 'Jayesh Patil';
  const prefix = data.prefix || 'Successfully participated in an';
  const eventName = data.eventName || 'Industry-Level Hackathon 2026';
  const reason = data.reason || data.description || "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.";
  const issueDate = data.issueDate || data.date || '14th AUG 2026';
  const certificateCode = data.certificateId || data.certificateCode || data.code || 'cod_14082026-1';

  // Format title into parts if it contains "OF"
  const renderTitle = () => {
    const upperTitle = title.toUpperCase().trim();
    if (upperTitle.includes(' OF ')) {
      const parts = upperTitle.split(' OF ');
      return (
        <span style={{ letterSpacing: '0.16em' }}>
          {parts[0]} <span style={{ fontSize: '0.78em', fontWeight: 400, letterSpacing: '0.2em', margin: '0 4px' }}>OF</span> {parts.slice(1).join(' OF ')}
        </span>
      );
    }
    return <span style={{ letterSpacing: '0.16em' }}>{upperTitle}</span>;
  };

  return (
    <div
      id={elementId}
      className={`relative w-full aspect-[2000/1414] rounded-lg overflow-hidden select-none transition-all shadow-2xl print:shadow-none print:rounded-none print:border-none print:m-0 ${isPrintPreview ? 'break-after-page mb-8 print:mb-0' : ''
        }`}
      style={{
        containerType: 'inline-size',
        backgroundColor: '#ffffff',
        color: '#000000'
      }}
    >
      {/* Real High-Resolution CodeDrift Base Template */}
      {data.showBackgroundImage !== false && (
        <img
          src={codedriftBg}
          alt="CodeDrift Certificate Template"
          className="absolute inset-0 w-full h-full object-cover pointer-events-none print:block print:opacity-100"
        />
      )}

      {/* OVERLAY LAYER - Placed strictly according to the reference image */}
      <div className="absolute inset-0 z-10 w-full h-full pointer-events-none bg-transparent">

        {/* 1. TOP TITLE: Placed ABOVE the ornate gold divider line */}
        <div
          className="absolute w-full text-center flex items-center justify-center px-24"
          style={{
            top: '16.5%',
            left: '0',
            height: '6cqw'
          }}
        >
          <h1
            style={{
              fontFamily: "'Cinzel', 'Playfair Display', serif",
              fontSize: '2.3cqw',
              lineHeight: 1.1,
              letterSpacing: '0.14em',
              fontWeight: 900,
              color: '#000000'
            }}
          >
            {renderTitle()}
          </h1>
        </div>

        {/* 2. RECIPIENT NAME: Placed directly below the ornate gold divider line */}
        <div
          className="absolute w-full text-center flex items-center justify-center px-12"
          style={{
            top: '25.8%',
            left: '0',
            height: '7cqw'
          }}
        >
          <h2
            style={{
              fontFamily: "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif",
              fontSize: '3.9cqw',
              fontWeight: 800,
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#000000'
            }}
          >
            {recipientName}
          </h2>
        </div>

        {/* 3. EVENT PREFIX: "Successfully participated in an" */}
        <div
          className="absolute w-full text-center flex items-center justify-center px-12"
          style={{
            top: '37.8%',
            left: '0'
          }}
        >
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.8cqw',
              lineHeight: 1.2,
              fontWeight: 500,
              color: '#0f172a'
            }}
          >
            {prefix}
          </p>
        </div>

        {/* 4. EVENT / TOPIC HIGHLIGHT: "Industry-Level Hackathon 2026" (Vibrant Blue) */}
        <div
          className="absolute w-full text-center flex items-center justify-center px-12"
          style={{
            top: '42.2%',
            left: '0'
          }}
        >
          <h3
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '3.9cqw',
              fontWeight: 700,
              lineHeight: 1.2,
              color: '#2563eb'
            }}
          >
            {eventName}
          </h3>
        </div>

        {/* 5. DESCRIPTION PARAGRAPH: Placed above "Innovate ? Build ? Collaborate" */}
        <div
          className="absolute w-full text-center flex justify-center px-16"
          style={{
            top: '51.5%',
            left: '0'
          }}
        >
          <p
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.7cqw',
              lineHeight: 1.6,
              fontWeight: 400,
              color: '#1e293b',
              maxWidth: '76cqw'
            }}
          >
            {reason}
          </p>
        </div>

        {/* 6. BOTTOM LEFT: ISSUE DATE (Printed right on / above the line) */}
        <div
          className="absolute text-left"
          style={{
            bottom: '18.4%',
            left: '9.2%'
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', sans-serif",
              fontSize: '1.4cqw',
              fontWeight: 600,
              letterSpacing: '0.01em',
              color: '#0f172a',
              display: 'block'
            }}
          >
            {issueDate}
          </span>
        </div>

        {/* 7. BOTTOM LEFT: CERTIFICATE CODE (Printed directly after "Certificate Code : ") */}
        <div
          className="absolute text-left flex items-center"
          style={{
            bottom: '13.9%',
            left: '22.6%'
          }}
        >
          <span
            style={{
              fontFamily: "'Plus Jakarta Sans', monospace, sans-serif",
              fontSize: '2cqw',
              letterSpacing: '-0.080em',
              fontWeight: 200,
              color: '#0f172a'
            }}
          >
            {certificateCode}
          </span>
        </div>

        {/* 8. BOTTOM CENTER: VERIFICATION QR CODE WITH BRANDED LOGO */}
        <div
          className="absolute flex items-center justify-center pointer-events-auto"
          style={{
            bottom: '9.8%',
            left: '50%',
            transform: 'translateX(-50%)',
            zIndex: 20
          }}
        >
          {(() => {
            const codedriftVerifyBase =
              (import.meta.env && import.meta.env.VITE_CODEDRIFT_VERIFY_URL) ||
              'http://localhost:3001/verify';
            const qrTarget =
              data.verificationUrl ||
              data.qrValue ||
              `${codedriftVerifyBase}?id=${encodeURIComponent(certificateCode)}`;

            return (
              <CertificateQRCode
                code={certificateCode}
                value={qrTarget}
                logo={data.qrLogo || codedriftLogo}
                qrSize="12.5cqw"
                showLabel={true}
              />
            );
          })()}
        </div>

      </div>
    </div>
  );
}
