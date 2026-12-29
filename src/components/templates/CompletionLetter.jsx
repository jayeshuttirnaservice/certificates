import React from 'react';
import UttirnaLetterhead from './UttirnaLetterhead';

export default function CompletionLetter({
  data = {},
  elementId = 'completion-letter',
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

  const currentYear = new Date().getFullYear();
  const defaultRefNo = `UTR-${currentYear}-0001`;
  const showRefNo = data.showRefNo !== false && String(data.refNo ?? defaultRefNo).trim() !== '';
  const showDate = data.showDate !== false && String(data.date ?? '2nd October 2026').trim() !== '';
  const showCandidateEmail = data.showCandidateEmail !== false && String(data.candidateEmail ?? data.email ?? 'jp@gmail.com').trim() !== '';
  const showCandidatePhone = data.showCandidatePhone !== false && String(data.candidatePhone ?? data.phone ?? data.contactNo ?? '9022104151').trim() !== '';
  const showStartDate = data.showStartDate !== false && String(data.startDate ?? '01st April 2026').trim() !== '';
  const showEndDate = data.showEndDate !== false && String(data.endDate ?? '01st October 2026').trim() !== '';
  const showFocusDomain = data.showFocusDomain !== false && String(data.focusDomain ?? 'MERN Stack Web development').trim() !== '';
  const showSignerName = data.showSignerName !== false && String(data.signerName ?? 'Deepakkumar Shivaji Shinde').trim() !== '';
  const showSignerTitle = data.showSignerTitle !== false && String(data.signerTitle ?? 'Founder').trim() !== '';

  return (
    <UttirnaLetterhead
      data={data}
      elementId={elementId}
      isPrintPreview={isPrintPreview}
    >
      {/* Reference & Date */}
      {(showRefNo || showDate) && (
        <div style={{ fontSize: '1.65cqw', marginBottom: '2.2cqw' }}>
          {showRefNo && (
            <p className="font-normal" style={{ color: '#000000' }}>
              {data.refNo || defaultRefNo}
            </p>
          )}
          {showDate && (
            <p className="font-normal" style={{ color: '#000000' }}>
              <span className="font-bold">Date:</span> {data.date || '2nd October 2026'}
            </p>
          )}
        </div>
      )}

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
          Certificate Of Successful Completion
        </h1>
      </div>

      {/* Recipient Block */}
      <div style={{ fontSize: '1.68cqw', lineHeight: '1.48', marginBottom: '2.4cqw' }}>
        <p style={{ color: '#000000' }}>To,</p>
        <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
          {data.candidateName || data.name || ''}
        </p>
        {showCandidateEmail && (
          <p style={{ color: '#000000' }}>
            <span className="font-bold">Email:</span> {data.candidateEmail || data.email || 'jp@gmail.com'}
          </p>
        )}
        {showCandidatePhone && (
          <p style={{ color: '#000000' }}>
            <span className="font-bold">Contact No:</span> {data.candidatePhone || data.phone || data.contactNo || '9022104151'}
          </p>
        )}
      </div>

      {/* Salutation */}
      <div style={{ marginBottom: '2cqw' }}>
        <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
          Dear {salutation},
        </p>
      </div>

      {/* Body Content */}
      <div style={{ fontSize: '1.68cqw', lineHeight: '1.62', color: '#111827' }}>
        <p style={{ textAlign: 'justify', marginBottom: '2.4cqw' }}>
          This is to certify that{' '}
          <span className="font-bold text-black">
            {data.candidateName || data.name || 'Jayesh Patil'}
          </span>{' '}
          has successfully completed the Internship Program conducted by{' '}
          <span className="font-bold text-black">
            {data.companyName || 'Uttirna Services LLP'}
          </span>
          {showStartDate && (
            <>
              {' '}from{' '}
              <span className="font-bold text-black">
                {data.startDate || '01st April 2026'}
              </span>
            </>
          )}
          {showEndDate && (
            <>
              {' '}to{' '}
              <span className="font-bold text-black">
                {data.endDate || '01st October 2026'}
              </span>
            </>
          )}
          .
        </p>

        <p style={{ textAlign: 'justify', marginBottom: '2.4cqw' }}>
          {showFocusDomain ? (
            <>
              The internship was focused on{' '}
              <span className="font-bold text-black">
                {data.focusDomain || 'MERN Stack Web development'}
              </span>, where the candidate successfully performed all assigned operations practically. We are highly satisfied with the quality of work and dedication shown throughout the internship period.
            </>
          ) : (
            'The candidate successfully performed all assigned operations practically. We are highly satisfied with the quality of work and dedication shown throughout the internship period.'
          )}
        </p>

        <p style={{ textAlign: 'justify' }}>
          We congratulate the candidate on the successful completion of this program and wish them the best for future endeavors.
        </p>
      </div>

      {/* Sign-off */}
      <div style={{ marginTop: '4.8cqw' }}>
        <p style={{ fontSize: '1.68cqw', color: '#111827', marginBottom: '1.6cqw' }}>
          Yours sincerely,
        </p>
        <div style={{ lineHeight: '1.45' }}>
          {showSignerName && (
            <p className="font-bold text-black" style={{ fontSize: '1.8cqw' }}>
              {data.signerName || 'Deepakkumar Shivaji Shinde'}
            </p>
          )}
          {showSignerTitle && (
            <p style={{ fontSize: '1.64cqw', color: '#111827' }}>
              {data.signerTitle || 'Founder'}
            </p>
          )}
          <p className="font-semibold text-black" style={{ fontSize: '1.68cqw' }}>
            {data.companyName || 'Uttirna Services LLP'}
          </p>
        </div>
      </div>
    </UttirnaLetterhead>
  );
}
