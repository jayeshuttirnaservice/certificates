import React from 'react';
import { Phone, Mail, Building2 } from 'lucide-react';
import uttirnaLogo from '../../assets/uttirna-logo.png';

/**
 * Shared Uttirna Services LLP A4 Portrait Letterhead Shell
 * Provides top accent bar, Protos wordmark header, center watermark, and contact footer.
 */
export default function UttirnaLetterhead({
  data = {},
  elementId,
  isPrintPreview = false,
  children
}) {
  const brandTeal = '#11707c';
  const brandNavy = '#231f42';
  const showLetterhead = data.showBackgroundImage !== false;

  return (
    <div
      id={elementId}
      className={`relative w-full aspect-[210/297] bg-white text-slate-900 rounded-sm shadow-2xl transition-all select-none overflow-hidden print:shadow-none print:rounded-none ${
        isPrintPreview ? 'break-after-page mb-8 print:mb-0' : ''
      }`}
      style={{
        containerType: 'inline-size',
        backgroundColor: '#ffffff',
        color: '#000000'
      }}
    >
      {/* Center Watermark */}
      {data.showBackgroundImage !== false && (
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{ zIndex: 0 }}
        >
          <img
            src={uttirnaLogo}
            alt=""
            className="letter-asset-img"
            style={{
              width: '36cqw',
              height: 'auto',
              opacity: 0.06,
              filter: 'grayscale(100%)'
            }}
          />
        </div>
      )}

      {/* Page Wrapper */}
      <div
        className="relative w-full h-full flex flex-col justify-between"
        style={{
          zIndex: 1,
          fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: '1.6cqw',
          lineHeight: '1.48',
          color: '#000000'
        }}
      >
        {/* ================= LETTERHEAD TOP ================= */}
        <div style={{ visibility: showLetterhead ? 'visible' : 'hidden' }}>
          <div className="flex justify-center">
            <div
              style={{
                width: '73%',
                height: '2.6cqw',
                backgroundColor: brandTeal,
                borderBottomLeftRadius: '1.4cqw',
                borderBottomRightRadius: '1.4cqw'
              }}
            />
          </div>

          <div
            className="flex items-center justify-center"
            style={{ gap: '2.2cqw', marginTop: '2.2cqw', marginBottom: '2cqw' }}
          >
            <img
              src={uttirnaLogo}
              alt="Uttirna Logo"
              className="letter-asset-img"
              style={{
                height: '6.8cqw',
                width: 'auto',
                objectFit: 'contain'
              }}
            />
            <span
              style={{
                fontFamily: "'Protos', 'Plus Jakarta Sans', sans-serif",
                fontSize: '3.9cqw',
                fontWeight: 400,
                letterSpacing: '0.14em',
                color: brandNavy,
                lineHeight: 1
              }}
            >
              UTTIRNA
            </span>
          </div>
        </div>

        {/* ================= LETTER BODY CONTENT ================= */}
        <div
          className="flex-1 flex flex-col justify-center min-h-0"
          style={{ padding: '1cqw 10.5cqw 2cqw 10.5cqw' }}
        >
          {children}
        </div>

        {/* ================= LETTERHEAD FOOTER ================= */}
        <div className="shrink-0" style={{ visibility: showLetterhead ? 'visible' : 'hidden' }}>
          <div style={{ padding: '0 6.2cqw' }}>
            <div className="text-right" style={{ marginBottom: '0.3cqw' }}>
              <span
                style={{
                  fontSize: '1.4cqw',
                  fontWeight: 500,
                  color: brandTeal
                }}
              >
                UTTIRNA Services LLP
              </span>
            </div>

            <div
              style={{
                width: '100%',
                height: '0.16cqw',
                backgroundColor: brandTeal,
                marginBottom: '0.9cqw'
              }}
            />

            <div
              className="flex justify-between items-start"
              style={{ padding: '0 1.2cqw', marginBottom: '1.1cqw' }}
            >
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.55cqw' }}>
                <div className="flex items-start" style={{ gap: '0.9cqw' }}>
                  <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                      width: '2cqw',
                      height: '2cqw',
                      borderRadius: '9999px',
                      backgroundColor: brandTeal,
                      marginTop: '0.12cqw'
                    }}
                  >
                    <Phone style={{ width: '1.1cqw', height: '1.1cqw', color: '#ffffff' }} />
                  </div>
                  <div style={{ lineHeight: '1.28' }}>
                    <p style={{ fontSize: '1.3cqw', fontWeight: 700, color: brandTeal }}>
                      Phone
                    </p>
                    <p style={{ fontSize: '1.4cqw', color: '#1f2937' }}>
                      {data.footerPhone || '7591010101 / 8430101013 / 8378010108'}
                    </p>
                  </div>
                </div>

                <div className="flex items-start" style={{ gap: '0.9cqw' }}>
                  <div
                    className="flex items-center justify-center shrink-0"
                    style={{
                      width: '2cqw',
                      height: '2cqw',
                      borderRadius: '9999px',
                      backgroundColor: brandTeal,
                      marginTop: '0.12cqw'
                    }}
                  >
                    <Mail style={{ width: '1.1cqw', height: '1.1cqw', color: '#ffffff' }} />
                  </div>
                  <div style={{ lineHeight: '1.28' }}>
                    <p style={{ fontSize: '1.3cqw', fontWeight: 700, color: brandTeal }}>
                      Mail
                    </p>
                    <p style={{ fontSize: '1.4cqw', color: '#1f2937' }}>
                      {data.companyEmail || 'admin@uttirna.in'}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex items-start" style={{ gap: '0.9cqw', paddingRight: '5cqw' }}>
                <div
                  className="flex items-center justify-center shrink-0"
                  style={{
                    width: '2cqw',
                    height: '2cqw',
                    borderRadius: '9999px',
                    backgroundColor: brandTeal,
                    marginTop: '0.12cqw'
                  }}
                >
                  <Building2 style={{ width: '1.1cqw', height: '1.1cqw', color: '#ffffff' }} />
                </div>
                <div style={{ lineHeight: '1.28' }}>
                  <p style={{ fontSize: '1.3cqw', fontWeight: 700, color: brandTeal }}>
                    GSTIN
                  </p>
                  <p style={{ fontSize: '1.4cqw', color: '#1f2937' }}>
                    {data.gstin || '27AAIFU0268J1ZV'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <div
              className="flex items-center justify-center"
              style={{
                width: '73%',
                height: '3cqw',
                backgroundColor: brandTeal,
                borderTopLeftRadius: '1.4cqw',
                borderTopRightRadius: '1.4cqw'
              }}
            >
              <span
                style={{
                  fontSize: '1.45cqw',
                  fontWeight: 500,
                  color: '#ffffff',
                  letterSpacing: '0.02em'
                }}
              >
                {data.website || 'www.uttirna.in'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
