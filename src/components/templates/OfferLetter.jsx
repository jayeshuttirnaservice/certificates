import React from 'react';
import { Phone, Mail, Building2 } from 'lucide-react';
import uttirnaLogo from '../../assets/uttirna-logo.png';

export default function OfferLetter({
  data = {},
  elementId = 'offer-letter',
  isPrintPreview = false
}) {
  // Extract first name for salutation and format in TitleCase (e.g. JAYESH -> Jayesh)
  const getSalutationName = () => {
    if (data.salutationName && data.salutationName.trim()) {
      return data.salutationName.trim();
    }
    const full = (data.candidateName || data.name || 'Candidate').trim();
    const clean = full.replace(/^(mr\.|ms\.|mrs\.|dr\.)\s+/i, '');
    const first = clean.split(' ')[0] || 'Candidate';
    return first.charAt(0).toUpperCase() + first.slice(1).toLowerCase();
  };

  const salutation = getSalutationName();
  const brandTeal = '#11707c';
  const brandNavy = '#231f42';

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
        <div>
          {/* Top Teal Bar */}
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

          {/* Centered Uttirna Crest + Wordmark */}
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
          {/* Reference & Date */}
          <div style={{ fontSize: '1.65cqw', marginBottom: '2.2cqw' }}>
            <p className="font-normal" style={{ color: '#000000' }}>
              {data.refNo || 'UTR/2026/03/22-15'}
            </p>
            <p className="font-normal" style={{ color: '#000000' }}>
              <span className="font-bold">Date:</span> {data.date || '22nd March 2026'}
            </p>
          </div>

          {/* Company Details */}
          <div style={{ fontSize: '1.62cqw', lineHeight: '1.46', marginBottom: '2.8cqw' }}>
            <p className="font-extrabold tracking-wide text-black" style={{ fontSize: '1.78cqw' }}>
              {data.companyName || 'UTTIRNA SERVICES LLP'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyAddressLine1 || 'Office No. 10, Ramrajya 1,'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyAddressLine2 || 'Near Bhonsala Military School, College Road,'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyCity || 'Nashik – 422005'}
            </p>
            <p style={{ color: '#111827' }}>
              <span className="font-bold">Email:</span> {data.companyEmail || 'admin@uttirna.in'} | <span className="font-bold">Phone:</span> {data.companyPhone || '8430101013'}
            </p>
          </div>

          {/* DOCUMENT TITLE (Centered) */}
          <div className="text-center" style={{ marginTop: '0.6cqw', marginBottom: '2.8cqw' }}>
            <h1
              className="font-extrabold text-black inline-block"
              style={{
                fontSize: '2.5cqw',
                letterSpacing: '0.01em',
                lineHeight: '1.28'
              }}
            >
              Internship Offer Letter
            </h1>
          </div>

          {/* Recipient Block */}
          <div style={{ fontSize: '1.68cqw', lineHeight: '1.48', marginBottom: '2.4cqw' }}>
            <p style={{ color: '#000000' }}>To,</p>
            <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
              {data.candidateName || data.name || 'Mr. Jayesh Patil'}
            </p>
            <p style={{ color: '#000000' }}>
              <span className="font-bold">Email:</span> {data.candidateEmail || data.email || 'jp@gmail.com'}
            </p>
            <p style={{ color: '#000000' }}>
              <span className="font-bold">Contact No:</span> {data.candidatePhone || data.phone || data.contactNo || '9022104151'}
            </p>
          </div>

          {/* Salutation */}
          <div style={{ marginBottom: '2cqw' }}>
            <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
              Dear {salutation},
            </p>
          </div>

          {/* Body Content */}
          <div style={{ fontSize: '1.68cqw', lineHeight: '1.58', color: '#111827' }}>
            <p style={{ marginBottom: '2.1cqw' }}>
              We are pleased to offer you an internship opportunity with{' '}
              <span className="font-bold text-black">
                {data.companyName || 'Uttirna Services LLP'}
              </span>{' '}
              as a{' '}
              <span className="font-bold text-black">
                {data.offerDomain || 'MERN Full Stack Web Development'}
              </span>.
            </p>

            <div style={{ marginBottom: '2.1cqw' }}>
              <p className="font-bold text-black" style={{ marginBottom: '0.8cqw' }}>
                Internship Details:
              </p>
              <ul style={{ listStyleType: 'disc', paddingLeft: '3.2cqw' }}>
                <li style={{ marginBottom: '0.5cqw' }}>
                  <span className="font-bold text-black">Role:</span> {data.role || 'MERN Full Stack Developer'}
                </li>
                <li style={{ marginBottom: '0.5cqw' }}>
                  <span className="font-bold text-black">Duration:</span> {data.duration || '01st April 2026 to 01st October 2026 (6 Months)'}
                </li>
                {data.showStipend !== false && String(data.stipend ?? '10,000/-').trim() !== '' && (
                  <li style={{ marginBottom: '0.5cqw' }}>
                    <span className="font-bold text-black">Stipend:</span> {data.stipend || '10,000/-'}
                  </li>
                )}
                <li>
                  <span className="font-bold text-black">Location/Mode:</span> {data.locationMode || 'Nashik ( Offline )'}
                </li>
              </ul>
            </div>

            <p style={{ textAlign: 'justify', marginBottom: '2.1cqw' }}>
              During this internship, you will be working on projects and assignments that will help 
              you enhance your technical knowledge and gain practical exposure in the software 
              development field. You are expected to maintain discipline, confidentiality, and 
              professionalism throughout your tenure with the company.
            </p>

            <p style={{ marginBottom: '2.1cqw' }}>
              Please confirm your acceptance of this offer by replying to this email/letter.
            </p>

            <p>
              We look forward to your valuable contributions and wish you a successful internship with us.
            </p>
          </div>

          {/* Sign-off */}
          <div style={{ marginTop: '4.2cqw' }}>
            <p style={{ fontSize: '1.68cqw', color: '#111827', marginBottom: '1.6cqw' }}>
              Yours sincerely,
            </p>
            <div style={{ lineHeight: '1.45' }}>
              <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
                {data.signerName || 'Deepakkumar Shivaji Shinde'}
              </p>
              <p style={{ fontSize: '1.64cqw', color: '#111827' }}>
                {data.signerTitle || 'Founder'}
              </p>
              <p className="font-semibold text-black" style={{ fontSize: '1.68cqw' }}>
                {data.companyName || 'Uttirna Services LLP'}
              </p>
            </div>
          </div>
        </div>

        {/* ================= LETTERHEAD FOOTER ================= */}
        <div className="shrink-0">
          <div style={{ padding: '0 6.2cqw' }}>
            {/* Right-aligned Entity Name */}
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

            {/* Horizontal Divider */}
            <div
              style={{
                width: '100%',
                height: '0.16cqw',
                backgroundColor: brandTeal,
                marginBottom: '0.9cqw'
              }}
            />

            {/* Footer Contact Grid */}
            <div
              className="flex justify-between items-start"
              style={{ padding: '0 1.2cqw', marginBottom: '1.1cqw' }}
            >
              {/* Left Column: Phone & Mail */}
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

              {/* Right Column: GSTIN */}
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

          {/* Bottom Teal Bar with Website */}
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
