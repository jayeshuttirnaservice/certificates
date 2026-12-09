import React from 'react';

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

  return (
    <div
      id={elementId}
      className={`relative w-full aspect-[210/297] bg-white text-slate-900 rounded-sm shadow-2xl transition-all select-none print:shadow-none print:rounded-none ${isPrintPreview ? 'break-after-page mb-8 print:mb-0' : ''
        }`}
      style={{
        containerType: 'inline-size',

        backgroundColor: '#ffffff',
        color: '#000000',
        padding: '8cqw 9cqw' // proportional A4 margin
      }}
    >
      <div
        className="w-full h-full flex flex-col justify-between"
        style={{
          fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
          fontSize: '1.75cqw',
          lineHeight: '1.5',
          color: '#000000'
        }}
      >
        {/* TOP SECTION */}
        <div>
          {/* Reference & Date */}
          <div className="mb-4" style={{ fontSize: '1.7cqw' }}>
            <p className="font-normal" style={{ color: '#000000' }}>
              {data.refNo || 'UTR/2026/10/02-15'}
            </p>
            <p className="font-normal" style={{ color: '#000000' }}>
              <span className="font-bold">Date:</span> {data.date || '2nd October 2026'}
            </p>
          </div>

          {/* Company Details */}
          <div className="mb-6" style={{ fontSize: '1.68cqw', lineHeight: '1.45' }}>
            <p className="font-extrabold tracking-wide text-black" style={{ fontSize: '1.85cqw' }}>
              {data.companyName || 'UTTIRNA SERVICES LLP'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyAddressLine1 || 'Office No. 10, Ramrajya 1,'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyAddressLine2 || 'Near Bhonsala Military School, College Road,'}
            </p>
            <p style={{ color: '#111827' }}>
              {data.companyCity || 'Nashik - 422005'}
            </p>
            <p style={{ color: '#111827' }}>
              <span className="font-bold">Email:</span> {data.companyEmail || 'admin@uttirna.in'} | <span className="font-bold">Phone:</span> {data.companyPhone || '8430101013'}
            </p>
          </div>

          {/* DOCUMENT TITLE (Centered) */}
          <div className="text-center my-6">
            <h1
              className="font-extrabold text-black inline-block"
              style={{
                fontSize: '2.5cqw',
                letterSpacing: '0.01em',
                lineHeight: '1.3'
              }}
            >
              Certificate Of Successful Completion
            </h1>
          </div>

          {/* Recipient Block */}
          <div className="mb-5 space-y-0.5" style={{ fontSize: '1.75cqw' }}>
            <p style={{ color: '#000000' }}>To,</p>
            <p className="font-bold text-black" style={{ fontSize: '1.85cqw' }}>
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
          <div className="mb-4">
            <p className="font-bold text-black" style={{ fontSize: '1.85cqw' }}>
              Dear {salutation},
            </p>
          </div>

          {/* Body Content */}
          <div className="space-y-4" style={{ fontSize: '1.75cqw', lineHeight: '1.6', color: '#111827' }}>
            <p style={{ textAlign: 'justify' }}>
              This is to certify that{' '}
              <span className="font-bold text-black">
                {data.candidateName || data.name || 'Jayesh Patil'}
              </span>{' '}
              has successfully completed the Internship Program conducted by{' '}
              <span className="font-bold text-black">
                {data.companyName || 'Uttirna Services LLP'}
              </span>{' '}
              from{' '}
              <span className="font-bold text-black">
                {data.startDate || '01st April 2026'}
              </span>{' '}
              to{' '}
              <span className="font-bold text-black">
                {data.endDate || '01st October 2026'}
              </span>.
            </p>

            <p style={{ textAlign: 'justify' }}>
              The internship was focused on{' '}
              <span className="font-bold text-black">
                {data.focusDomain || 'MERN Stack Web development'}
              </span>, where the candidate successfully performed all assigned operations practically. We are highly satisfied with the quality of work and dedication shown throughout the internship period.
            </p>

            <p style={{ textAlign: 'justify' }}>
              We congratulate the candidate on the successful completion of this program and wish them the best for future endeavors.
            </p>
          </div>
        </div>

        {/* Sign-off */}
        <div className="mt-8 pt-4">
          <p className="mb-2" style={{ fontSize: '1.75cqw', color: '#111827' }}>
            Yours sincerely,
          </p>
          <div className="space-y-0.5">
            <p className="font-bold text-black" style={{ fontSize: '1.85cqw' }}>
              {data.signerName || 'Deepakkumar Shivaji Shinde'}
            </p>
            <p style={{ fontSize: '1.7cqw', color: '#111827' }}>
              {data.signerTitle || 'Founder'}
            </p>
            <p className="font-semibold text-black" style={{ fontSize: '1.75cqw' }}>
              {data.companyName || 'Uttirna Services LLP'}
            </p>
          </div>
        </div>

      </div>
    </div>
  );
}
