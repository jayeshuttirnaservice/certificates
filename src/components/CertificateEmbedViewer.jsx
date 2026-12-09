import React, { useState, useEffect } from 'react';
import { DocumentRenderer } from './templates';
import { AlertCircle, Loader2 } from 'lucide-react';

/**
 * CertificateEmbedViewer
 * Lightweight, zero-chrome public viewer component designed to be embedded in an <iframe>
 * or opened as a standalone preview link.
 * Fetches the verified certificate record from the MySQL backend.
 */
export default function CertificateEmbedViewer({ code: initialCode }) {
  const [certificate, setCertificate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Extract certificate code from props or URL
  const code = initialCode || (() => {
    if (typeof window === 'undefined') return '';
    const params = new URLSearchParams(window.location.search);
    return params.get('id') || params.get('code') || window.location.pathname.split('/').filter(Boolean).pop() || '';
  })();

  useEffect(() => {
    if (!code) {
      setError('No certificate code provided in request.');
      setLoading(false);
      return;
    }

    const apiUrl = (import.meta.env && import.meta.env.VITE_API_URL) || 'http://localhost:4008';

    fetch(`${apiUrl}/api/certificates/${encodeURIComponent(code)}`)
      .then((res) => {
        if (!res.ok) {
          throw new Error('Certificate not found in official registry.');
        }
        return res.json();
      })
      .then((data) => {
        if (data.success && data.certificate) {
          setCertificate(data.certificate);
        } else {
          throw new Error(data.message || 'Certificate verification failed.');
        }
      })
      .catch((err) => {
        console.error('Embed viewer fetch error:', err);
        setError(err.message || 'Could not verify certificate.');
      })
      .finally(() => {
        setLoading(false);
      });
  }, [code]);

  if (loading) {
    return (
      <div className="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center p-6 bg-slate-950 text-white font-sans select-none">
        <Loader2 className="w-10 h-10 text-amber-500 animate-spin mb-4" />
        <p className="text-sm font-semibold tracking-wide text-slate-300">
          Loading certificate...
        </p>
      </div>
    );
  }

  if (error || !certificate) {
    return (
      <div className="fixed inset-0 w-screen h-screen flex flex-col items-center justify-center p-6 bg-slate-950 text-center font-sans select-none">
        <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 text-rose-500 flex items-center justify-center mb-4">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h3 className="text-xl font-bold text-white mb-2">
          Certificate Not Found
        </h3>
        <p className="text-sm text-slate-400 font-mono mb-2">
          Certificate Code: <span className="text-rose-400">{code || 'N/A'}</span>
        </p>
        <p className="text-xs text-slate-500 max-w-sm">
          {error || 'This certificate does not exist in our official registry.'}
        </p>
      </div>
    );
  }

  const docData = {
    certificateId: certificate.certificate_code,
    recipientName: certificate.name,
    candidateName: certificate.name,
    certificateTitle: certificate.certificate_title,
    prefix: certificate.prefix,
    eventName: certificate.event,
    reason: certificate.description,
    issueDate: certificate.issue_date,
    date: certificate.issue_date
  };

  return (
    <div className="fixed inset-0 w-screen h-screen bg-slate-950 flex items-center justify-center p-0 m-0 overflow-hidden select-none">
      <div
        className="shadow-2xl overflow-hidden flex items-center justify-center"
        style={{
          width: 'min(100vw, calc(100vh * (2000 / 1414)))',
          aspectRatio: '2000 / 1414',
          maxWidth: '100vw',
          maxHeight: '100vh'
        }}
      >
        <DocumentRenderer
          templateId={certificate.template_type || 'uttirna'}
          data={docData}
          elementId={`embed-${certificate.certificate_code}`}
          isPrintPreview={false}
        />
      </div>
    </div>
  );
}
