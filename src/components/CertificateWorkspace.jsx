import React, { useState, useRef } from 'react';
import { 
  ArrowLeft, 
  Upload, 
  FileSpreadsheet, 
  Download, 
  Printer, 
  FileDown, 
  Sparkles, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight,
  Table,
  Database,
  Mail
} from 'lucide-react';
import { DocumentRenderer } from './templates';
import { parseExcelFile, downloadSampleExcel } from '../utils/excelParser';
import { downloadDocumentPDF, downloadAllDocumentsPDF, generateDocumentPDFBase64 } from '../utils/pdfExport';
import { DOCUMENT_TEMPLATES } from '../data/templates';

export default function CertificateWorkspace({ template, onBack }) {
  // Current active template definition
  const [activeTemplate, setActiveTemplate] = useState(template);
  const isLetter = activeTemplate.type === 'letter';

  // State holding dynamic fields for all types
  const [formData, setFormData] = useState({
    // Common
    candidateName: activeTemplate.candidateName || activeTemplate.recipientName || 'Mr. Jayesh Patil',
    date: activeTemplate.date || activeTemplate.issueDate || '22nd March 2026',
    refNo: activeTemplate.refNo || 'UTR/2026/03/22-15',
    candidateEmail: activeTemplate.candidateEmail || 'jp@gmail.com',
    candidatePhone: activeTemplate.candidatePhone || '9022104151',
    companyName: 'UTTIRNA SERVICES LLP',
    signerName: activeTemplate.signerName || 'Deepakkumar Shivaji Shinde',
    signerTitle: activeTemplate.signerTitle || 'Founder',

    // Offer Letter specific
    offerDomain: activeTemplate.offerDomain || 'MERN Full Stack Web Development',
    role: activeTemplate.role || 'MERN Full Stack Developer',
    duration: activeTemplate.duration || '01st April 2026 to 01st October 2026 (6 Months)',
    stipend: activeTemplate.stipend || '10,000/-',
    showStipend: true,
    locationMode: activeTemplate.locationMode || 'Nashik ( Offline )',

    // Completion Letter specific
    startDate: activeTemplate.startDate || '01st April 2026',
    endDate: activeTemplate.endDate || '01st October 2026',
    focusDomain: activeTemplate.focusDomain || 'MERN Stack Web development',

    // Certificate specific
    certificateTitle: activeTemplate.title || 'CERTIFICATE OF PARTICIPATION',
    prefix: activeTemplate.prefix || 'Successfully participated in an',
    eventName: activeTemplate.eventName || 'Industry-Level Hackathon 2026',
    reason: activeTemplate.reason || "This certificate recognizes the participant's active participation, creativity, teamwork and commitment to developing innovative solutions during the hackathon.",
    certificateId: activeTemplate.certificateId || 'cod_14082026-1',
    verificationUrl: activeTemplate.verificationUrl || ''
  });

  // Excel parsed recipients list
  const [recipients, setRecipients] = useState([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [viewMode, setViewMode] = useState('single'); // 'single' | 'all'
  const [showDataTable, setShowDataTable] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [isDownloading, setIsDownloading] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [isSendingMail, setIsSendingMail] = useState(false);
  
  const fileInputRef = useRef(null);

  // Handle template switch directly from workspace
  const handleTemplateSwitch = (targetId) => {
    const found = DOCUMENT_TEMPLATES.find((t) => t.id === targetId);
    if (!found) return;
    setActiveTemplate(found);

    setFormData((prev) => ({
      ...prev,
      candidateName: found.candidateName || found.recipientName || prev.candidateName,
      refNo: found.refNo || prev.refNo,
      date: found.date || prev.date,
      certificateTitle: found.title || prev.certificateTitle,
      certificateId: found.certificateId || prev.certificateId,
      offerDomain: found.offerDomain || prev.offerDomain,
      role: found.role || prev.role,
      duration: found.duration || prev.duration,
      stipend: found.stipend || prev.stipend,
      locationMode: found.locationMode || prev.locationMode,
      startDate: found.startDate || prev.startDate,
      endDate: found.endDate || prev.endDate,
      focusDomain: found.focusDomain || prev.focusDomain
    }));
  };

  // Handle manual input change
  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value
    }));
  };

  // Handle Excel upload
  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setStatusMessage('Reading and parsing Excel file columns...');

    try {
      const parsedList = await parseExcelFile(file);
      if (parsedList.length === 0) {
        alert('No data rows found in uploaded Excel. Please ensure columns match the document template.');
        setIsProcessing(false);
        setStatusMessage('');
        return;
      }

            const uppercaseRecipients = parsedList.map((rec) => ({
        ...rec,
        name: (rec.name || '').toUpperCase(),
        candidateName: (rec.candidateName || rec.name || '').toUpperCase(),
        recipientName: (rec.recipientName || rec.candidateName || rec.name || '').toUpperCase()
      }));

      setRecipients(uppercaseRecipients);
      setCurrentIndex(0);
      setViewMode('all');
      setStatusMessage(`Successfully loaded ${parsedList.length} documents from Excel! Scroll down the right panel to see all previews.`);
      setTimeout(() => setStatusMessage(''), 6000);
    } catch (error) {
      console.error('Excel parse error:', error);
      alert('Failed to parse Excel file. Please ensure it is a valid .xlsx or .csv spreadsheet.');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  // Clear Excel batch
  const handleClearExcel = () => {
    setRecipients([]);
    setCurrentIndex(0);
    setViewMode('single');
    setShowDataTable(false);
  };

  // Current active recipient data
  const currentRecipient = recipients.length > 0 ? recipients[currentIndex] : null;

  const activeDocData = currentRecipient
    ? {
        ...formData,
        candidateName: (currentRecipient.candidateName || currentRecipient.name || formData.candidateName || '').toUpperCase(),
        recipientName: (currentRecipient.recipientName || currentRecipient.candidateName || currentRecipient.name || formData.candidateName || '').toUpperCase(),
        candidateEmail: currentRecipient.candidateEmail || currentRecipient.email || formData.candidateEmail,
        candidatePhone: currentRecipient.candidatePhone || currentRecipient.phone || formData.candidatePhone,
        refNo: currentRecipient.refNo || formData.refNo,
        date: currentRecipient.date || formData.date,
        issueDate: currentRecipient.date || formData.date,
        offerDomain: currentRecipient.offerDomain || formData.offerDomain,
        role: currentRecipient.role || formData.role,
        duration: currentRecipient.duration || formData.duration,
        stipend: currentRecipient.stipend || formData.stipend,
        locationMode: currentRecipient.locationMode || formData.locationMode,
        startDate: currentRecipient.startDate || formData.startDate,
        endDate: currentRecipient.endDate || formData.endDate,
        focusDomain: currentRecipient.focusDomain || formData.focusDomain,
        certificateTitle: currentRecipient.certificateTitle || formData.certificateTitle,
        prefix: currentRecipient.prefix || formData.prefix,
        eventName: currentRecipient.eventName || formData.eventName,
        reason: currentRecipient.description || currentRecipient.reason || formData.reason,
        certificateId: currentRecipient.certificateCode || currentRecipient.id || `${formData.certificateId}-${currentIndex + 1}`,
        verificationUrl: currentRecipient.verificationUrl || currentRecipient.qrValue || formData.verificationUrl
      }
    : formData;

  // Print Action
  const handlePrint = () => {
    window.print();
  };

  // PDF Download Action
  const handleDownloadPDF = async () => {
    setIsDownloading(true);
    const orientation = activeTemplate.orientation || 'landscape';

    try {
      if (viewMode === 'all' && recipients.length > 0) {
        await downloadAllDocumentsPDF(
          '.certificate-printable-item',
          `${activeTemplate.id.toUpperCase()}_Batch.pdf`,
          orientation
        );
      } else {
        const targetId = `main-${activeTemplate.id}-target`;
        const cleanName = (activeDocData.candidateName || activeDocData.recipientName || 'document').replace(/\s+/g, '_');
        await downloadDocumentPDF(
          targetId, 
          `${activeTemplate.id.toUpperCase()}_${cleanName}.pdf`, 
          orientation
        );
      }
    } catch (err) {
      console.error('PDF export error:', err);
      alert('PDF generation issue. You can also click "Print" and choose "Save as PDF".');
    } finally {
      setIsDownloading(false);
    }
  };

  const buildMailPayload = (docData) => {
    const recipientName = docData.candidateName || docData.recipientName || 'Candidate';
    if (activeTemplate.id === 'offer-letter') {
      return {
        subject: `Internship Offer Letter - ${docData.role || 'Intern'} | Uttirna Services LLP`,
        text: `Dear ${recipientName},\n\nPlease find attached your Internship Offer Letter from Uttirna Services LLP for the role of ${docData.role || 'Intern'}.\n\nKindly review the details and confirm your acceptance by replying to this email.\n\nBest regards,\nUttirna Services LLP`
      };
    }
    if (activeTemplate.id === 'completion-letter') {
      return {
        subject: `Internship Completion Certificate - ${recipientName} | Uttirna Services LLP`,
        text: `Dear ${recipientName},\n\nCongratulations on successfully completing your internship with Uttirna Services LLP.\n\nPlease find your Internship Completion Certificate attached to this email.\n\nBest regards,\nUttirna Services LLP`
      };
    }
    return {
      subject: `${activeTemplate.name || 'Certificate'} - ${recipientName}`,
      text: `Dear ${recipientName},\n\nPlease find your ${activeTemplate.name || 'Certificate'} attached to this email.\n\nBest regards,\nUttirna Services LLP`
    };
  };

  // Send Mail Action (single or batch)
  const handleSendMail = async () => {
    const orientation = activeTemplate.orientation || 'landscape';
    setIsSendingMail(true);

    try {
      if (viewMode === 'all' && recipients.length > 0) {
        let sentCount = 0;
        let skippedCount = 0;

        for (let idx = 0; idx < recipients.length; idx++) {
          const rec = recipients[idx];
          const toEmail = (rec.candidateEmail || rec.email || '').trim();
          const recipientName = rec.candidateName || rec.name || formData.candidateName || `Recipient ${idx + 1}`;

          if (!toEmail || !toEmail.includes('@')) {
            skippedCount++;
            continue;
          }

          setStatusMessage(`Sending email ${idx + 1} of ${recipients.length} to ${toEmail}...`);
          const contentBase64 = await generateDocumentPDFBase64(`batch-item-${idx}`, orientation);
          const cleanName = recipientName.replace(/\s+/g, '_');
          const { subject, text } = buildMailPayload({ ...formData, ...rec, candidateName: recipientName });

          const response = await fetch('/api/send-mail', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
              to: toEmail,
              subject,
              text,
              attachment: {
                filename: `${activeTemplate.id.toUpperCase()}_${cleanName}.pdf`,
                contentBase64
              }
            })
          });

          const result = await response.json();
          if (!response.ok || !result.success) {
            throw new Error(result.message || `Failed sending to ${toEmail}`);
          }
          sentCount++;
        }

        setStatusMessage(
          `✅ Sent ${sentCount} email(s)${skippedCount > 0 ? ` (${skippedCount} skipped without valid email)` : ''}.`
        );
        setTimeout(() => setStatusMessage(''), 8000);
      } else {
        const toEmail = (activeDocData.candidateEmail || activeDocData.email || '').trim();
        if (!toEmail || !toEmail.includes('@')) {
          alert('Please enter a valid Candidate Email before sending.');
          return;
        }

        setStatusMessage(`Sending email to ${toEmail}...`);
        const targetId = `main-${activeTemplate.id}-target`;
        const recipientName = activeDocData.candidateName || activeDocData.recipientName || 'document';
        const cleanName = recipientName.replace(/\s+/g, '_');
        const contentBase64 = await generateDocumentPDFBase64(targetId, orientation);
        const { subject, text } = buildMailPayload(activeDocData);

        const response = await fetch('/api/send-mail', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            to: toEmail,
            subject,
            text,
            attachment: {
              filename: `${activeTemplate.id.toUpperCase()}_${cleanName}.pdf`,
              contentBase64
            }
          })
        });

        const result = await response.json();
        if (!response.ok || !result.success) {
          throw new Error(result.message || 'Failed to send email');
        }

        setStatusMessage(`✅ Email sent successfully to ${toEmail}!`);
        setTimeout(() => setStatusMessage(''), 8000);
      }
    } catch (err) {
      console.error('Send mail error:', err);
      alert(`Send Mail Error: ${err.message}`);
      setStatusMessage('');
    } finally {
      setIsSendingMail(false);
    }
  };

  // Save & Sync Certificates to MySQL Database
  const handleSyncDatabase = async () => {
    const apiUrl = (import.meta.env && import.meta.env.VITE_API_URL) || 'http://localhost:4008';
    
    // Map certificates from either uploaded Excel rows or current single editor
    let certList = [];
    if (recipients.length > 0) {
      certList = recipients.map((r, i) => ({
        certificateCode: r.certificateCode || r.id || `${formData.certificateId}-${i + 1}`,
        name: (r.candidateName || r.name || '').toUpperCase().trim(),
        certificateTitle: r.certificateTitle || formData.certificateTitle,
        prefix: r.prefix || formData.prefix,
        eventName: r.eventName || formData.eventName,
        description: r.description || r.reason || formData.reason,
        issueDate: r.date || formData.date,
        templateType: activeTemplate.id
      }));
    } else {
      certList = [{
        certificateCode: activeDocData.certificateId,
        name: (activeDocData.candidateName || '').toUpperCase().trim(),
        certificateTitle: activeDocData.certificateTitle,
        prefix: activeDocData.prefix,
        eventName: activeDocData.eventName,
        description: activeDocData.reason,
        issueDate: activeDocData.date,
        templateType: activeTemplate.id
      }];
    }

    if (certList.length === 0) {
      alert('No certificate records available to save.');
      return;
    }

    setIsSyncing(true);
    setStatusMessage('Syncing certificate records to MySQL database...');

    try {
      const response = await fetch(`${apiUrl}/api/certificates/bulk`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ certificates: certList })
      });

      const result = await response.json();
      if (!response.ok || !result.success) {
        throw new Error(result.message || 'Failed to sync with database');
      }

      setStatusMessage(`✅ Database Synced! ${result.count || certList.length} certificate(s) saved to MySQL database.`);
      setTimeout(() => setStatusMessage(''), 8000);
    } catch (err) {
      console.error('Database sync error:', err);
      alert(`Database Sync Error: ${err.message}. Please verify the backend is running on ${apiUrl}`);
      setStatusMessage('');
    } finally {
      setIsSyncing(false);
    }
  };

  const getExpectedColumns = () => {
    if (activeTemplate.id === 'offer-letter') {
      return ['Reference No', 'Date', 'Name', 'Email', 'Contact No', 'Domain', 'Role', 'Duration', 'Stipend', 'Location'];
    }
    if (activeTemplate.id === 'completion-letter') {
      return ['Reference No', 'Date', 'Name', 'Email', 'Contact No', 'Start Date', 'End Date', 'Focus Domain'];
    }
    return ['Certificate Title', 'Name', 'Prefix', 'Event', 'Description', 'Issue Date', 'Certificate Code'];
  };

  return (
        <div className="certificate-app-container h-screen bg-slate-950 text-slate-100 flex flex-col overflow-hidden print:h-auto print:overflow-visible selection:bg-amber-500 selection:text-black print:bg-white print:text-black print:m-0 print:p-0">

      
      {/* Top Bar */}
      <header className="no-print h-16 shrink-0 bg-slate-900/90 border-b border-slate-800 z-40 backdrop-blur-md">
        <div className="max-w-[1700px] h-full mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-700 hover:border-slate-500 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 transition cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>All Templates</span>
            </button>

            {/* Quick Switcher Tabs */}
            <div className="hidden sm:flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              {DOCUMENT_TEMPLATES.map((tmpl) => {
                const isSelected = activeTemplate.id === tmpl.id;
                return (
                  <button
                    key={tmpl.id}
                    type="button"
                    onClick={() => handleTemplateSwitch(tmpl.id)}
                    className={`px-3 py-1 text-xs font-bold rounded-lg transition cursor-pointer ${
                      isSelected
                        ? tmpl.type === 'letter'
                          ? tmpl.id === 'offer-letter'
                            ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-sm'
                            : 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-sm'
                          : tmpl.id === 'codedrift'
                            ? 'bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 shadow-sm'
                            : 'bg-gradient-to-r from-indigo-500 to-blue-600 text-white shadow-sm'
                        : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {tmpl.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {!isLetter && (
              <button
                onClick={handleSyncDatabase}
                disabled={isSyncing}
                className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition shadow-lg shadow-emerald-600/25 cursor-pointer disabled:opacity-50"
                title="Save & sync certificate records to MySQL database"
              >
                <Database className="w-4 h-4" />
                <span>{isSyncing ? 'Saving...' : 'Save to DB'}</span>
              </button>
            )}

            <button
              onClick={handleDownloadPDF}
              disabled={isDownloading}
              className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-amber-500 hover:bg-amber-400 text-slate-950 transition shadow-lg shadow-amber-500/20 cursor-pointer disabled:opacity-50"
            >
              <FileDown className="w-4 h-4" />
              <span>{isDownloading ? 'Generating PDF...' : 'Download PDF'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-slate-800 hover:bg-slate-700 border border-slate-600 text-white transition shadow-md cursor-pointer"
            >
              <Printer className="w-4 h-4 text-emerald-400" />
              <span>Print</span>
            </button>

            <button
              type="button"
              onClick={handleSendMail}
              disabled={isSendingMail}
              className="flex items-center gap-1.5 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold bg-sky-600 hover:bg-sky-500 text-white transition shadow-lg shadow-sky-600/25 cursor-pointer disabled:opacity-50"
              title="Send Mail with PDF attachment"
            >
              <Mail className="w-4 h-4" />
              <span>{isSendingMail ? 'Sending...' : 'Send Mail'}</span>
            </button>
          </div>
        </div>
      </header>

      {/* Status banner */}
      {statusMessage && (
        <div className="no-print shrink-0 bg-emerald-950/80 border-b border-emerald-500/40 text-emerald-300 text-xs py-2 px-4 text-center font-medium">
          {statusMessage}
        </div>
      )}

      {/* Main Workspace with Independent Dual-Scroll Columns */}
      <main className="flex-1 w-full max-w-[1700px] mx-auto px-4 sm:px-6 lg:px-8 overflow-hidden print:overflow-visible flex flex-col lg:flex-row gap-6 print:max-w-none print:w-full print:p-0 print:m-0 print:gap-0 print:bg-white">
        
        {/* SIDE 1: EDITABLE DETAILS & EXCEL UPLOAD - INDEPENDENT SCROLL */}
        <section className="no-print w-full lg:w-[450px] shrink-0 h-full overflow-y-auto py-5 pr-2 custom-scrollbar space-y-6">
          
          {/* UPLOAD EXCEL SECTION */}
          <div className="bg-slate-900/90 border-2 border-dashed border-amber-500/40 hover:border-amber-400/80 rounded-2xl p-5 shadow-xl transition-colors backdrop-blur-md">
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <FileSpreadsheet className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white">Upload Excel File</h3>
                  <p className="text-[11px] text-slate-400">Batch generate {activeTemplate.name}s</p>
                </div>
              </div>

              {recipients.length > 0 && (
                <button
                  onClick={handleClearExcel}
                  className="text-[11px] text-rose-400 hover:text-rose-300 underline cursor-pointer"
                >
                  Clear Excel
                </button>
              )}
            </div>

            {/* Expected Excel Columns Indicator */}
            <div className="my-3 p-2.5 rounded-xl bg-slate-950/70 border border-slate-800">
              <span className="text-[10px] font-bold text-amber-400 uppercase tracking-wider block mb-1.5">
                Expected Excel Columns ({getExpectedColumns().length}):
              </span>
              <div className="flex flex-wrap gap-1">
                {getExpectedColumns().map((col, i) => (
                  <span
                    key={i}
                    className="text-[10px] px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700 font-mono"
                  >
                    {col}
                  </span>
                ))}
              </div>
            </div>

            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileUpload}
              accept=".xlsx, .xls, .csv"
              className="hidden"
            />

            <div className="flex flex-col gap-2 mt-4">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-amber-500/20 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>{isProcessing ? 'Processing File...' : `Upload Excel for ${activeTemplate.name}`}</span>
              </button>

              <button
                type="button"
                onClick={() => downloadSampleExcel(activeTemplate.id)}
                className="text-[11px] text-amber-400/90 hover:text-amber-300 text-center py-1 transition flex items-center justify-center gap-1.5 cursor-pointer font-medium"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download Sample Excel Template</span>
              </button>
            </div>

            {recipients.length > 0 && (
              <div className="mt-4 pt-3 border-t border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-emerald-400 flex items-center gap-1.5 font-medium">
                    <CheckCircle2 className="w-4 h-4" />
                    {recipients.length} Documents Loaded
                  </span>
                  <div className="flex items-center gap-1">
                    <button
                      onClick={() => setViewMode('all')}
                      className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                        viewMode === 'all'
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      View All ({recipients.length})
                    </button>
                    <button
                      onClick={() => setViewMode('single')}
                      className={`px-2 py-1 rounded text-[11px] font-semibold cursor-pointer ${
                        viewMode === 'single'
                          ? 'bg-amber-400 text-slate-950'
                          : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                      }`}
                    >
                      Carousel
                    </button>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setShowDataTable(!showDataTable)}
                  className="w-full text-center text-[11px] text-slate-400 hover:text-slate-200 py-1 flex items-center justify-center gap-1 cursor-pointer"
                >
                  <Table className="w-3.5 h-3.5" />
                  <span>{showDataTable ? 'Hide Excel Data Table' : 'Show Excel Data Table'}</span>
                </button>

                {!isLetter && (
                  <button
                    type="button"
                    onClick={handleSyncDatabase}
                    disabled={isSyncing}
                    className="w-full mt-2 py-2.5 px-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/20 cursor-pointer disabled:opacity-50 transition"
                  >
                    <Database className="w-4 h-4" />
                    <span>{isSyncing ? 'Saving to Database...' : `Save ${recipients.length} Certificates to Database`}</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {/* TABLE PREVIEW */}
          {recipients.length > 0 && showDataTable && (
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 max-h-60 overflow-x-auto overflow-y-auto text-xs custom-scrollbar">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-800 text-amber-400 font-bold text-[10px]">
                    <th className="p-1">#</th>
                    <th className="p-1">Name</th>
                    <th className="p-1">Ref / ID</th>
                    <th className="p-1">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300 text-[11px]">
                  {recipients.map((r, i) => (
                    <tr 
                      key={i} 
                      onClick={() => { setCurrentIndex(i); setViewMode('single'); }}
                      className={`hover:bg-slate-800 cursor-pointer ${currentIndex === i ? 'bg-amber-500/10 text-amber-300' : ''}`}
                    >
                      <td className="p-1">{i + 1}</td>
                      <td className="p-1 font-semibold">{(r.candidateName || r.name || '').toUpperCase()}</td>
                      <td className="p-1 font-mono text-[10px]">{r.refNo || r.certificateCode}</td>
                      <td className="p-1">{r.date}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          {/* DYNAMIC FORM SECTION */}
          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-amber-400" />
                {activeTemplate.name} Details
              </h3>
              <span className="text-[10px] text-slate-400 uppercase tracking-wider font-mono">
                {activeTemplate.orientation.toUpperCase()}
              </span>
            </div>

            {/* Candidate Name */}
            <div>
              <label className="text-xs font-semibold text-slate-300 block mb-1">
                Candidate Full Name {recipients.length > 0 && <span className="text-amber-400 text-[10px]">(Excel Overridden)</span>}
              </label>
              <input
                type="text"
                value={activeDocData.candidateName}
                onChange={(e) => handleInputChange('candidateName', e.target.value)}
                disabled={recipients.length > 0 && viewMode === 'all'}
                className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-60 font-semibold"
                placeholder="Mr. Jayesh Patil"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Candidate Email
                </label>
                <input
                  type="email"
                  value={activeDocData.candidateEmail}
                  onChange={(e) => handleInputChange('candidateEmail', e.target.value)}
                  disabled={recipients.length > 0 && viewMode === 'all'}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-60"
                  placeholder="email@example.com"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Contact Number
                </label>
                <input
                  type="text"
                  value={activeDocData.candidatePhone}
                  onChange={(e) => handleInputChange('candidatePhone', e.target.value)}
                  disabled={recipients.length > 0 && viewMode === 'all'}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-amber-500 disabled:opacity-60"
                  placeholder="8855043397"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Reference No.
                </label>
                <input
                  type="text"
                  value={activeDocData.refNo}
                  onChange={(e) => handleInputChange('refNo', e.target.value)}
                  disabled={recipients.length > 0 && viewMode === 'all'}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white font-mono disabled:opacity-60"
                  placeholder="UTR/2026/03/22-15"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-300 block mb-1">
                  Date
                </label>
                <input
                  type="text"
                  value={activeDocData.date}
                  onChange={(e) => handleInputChange('date', e.target.value)}
                  disabled={recipients.length > 0 && viewMode === 'all'}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-60"
                  placeholder="22nd March 2026"
                />
              </div>
            </div>

            {/* 1. OFFER LETTER SPECIFIC FIELDS */}
            {activeTemplate.id === 'offer-letter' && (
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-blue-400 uppercase tracking-wider block">
                  Offer Letter Details
                </span>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Internship Role
                  </label>
                  <input
                    type="text"
                    value={activeDocData.role}
                    onChange={(e) => handleInputChange('role', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-sm text-blue-400 font-bold disabled:opacity-60"
                    placeholder="MERN Full Stack Developer"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Opportunity / Domain
                  </label>
                  <input
                    type="text"
                    value={activeDocData.offerDomain}
                    onChange={(e) => handleInputChange('offerDomain', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-sm text-white disabled:opacity-60"
                    placeholder="MERN Full Stack Web Development"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Duration
                  </label>
                  <input
                    type="text"
                    value={activeDocData.duration}
                    onChange={(e) => handleInputChange('duration', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-60"
                    placeholder="01st April 2026 to 01st October 2026 (6 Months)"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="text-xs font-semibold text-slate-300">
                        Stipend
                      </label>
                      <label className="flex items-center gap-1 text-[11px] text-slate-400 hover:text-slate-200 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={formData.showStipend !== false}
                          onChange={(e) => handleInputChange('showStipend', e.target.checked)}
                          className="accent-blue-500 cursor-pointer"
                        />
                        <span>Include</span>
                      </label>
                    </div>
                    <input
                      type="text"
                      value={activeDocData.stipend}
                      onChange={(e) => handleInputChange('stipend', e.target.value)}
                      disabled={(recipients.length > 0 && viewMode === 'all') || formData.showStipend === false}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-40"
                      placeholder="10,000/-"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Location / Mode
                    </label>
                    <input
                      type="text"
                      value={activeDocData.locationMode}
                      onChange={(e) => handleInputChange('locationMode', e.target.value)}
                      disabled={recipients.length > 0 && viewMode === 'all'}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-60"
                      placeholder="Nashik ( Offline )"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* 2. COMPLETION LETTER SPECIFIC FIELDS */}
            {activeTemplate.id === 'completion-letter' && (
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-emerald-400 uppercase tracking-wider block">
                  Completion Letter Details
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Start Date
                    </label>
                    <input
                      type="text"
                      value={activeDocData.startDate}
                      onChange={(e) => handleInputChange('startDate', e.target.value)}
                      disabled={recipients.length > 0 && viewMode === 'all'}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-60"
                      placeholder="01st April 2026"
                    />
                  </div>
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      End Date
                    </label>
                    <input
                      type="text"
                      value={activeDocData.endDate}
                      onChange={(e) => handleInputChange('endDate', e.target.value)}
                      disabled={recipients.length > 0 && viewMode === 'all'}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-xs text-white disabled:opacity-60"
                      placeholder="01st October 2026"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Focused Domain / Tech Stack
                  </label>
                  <input
                    type="text"
                    value={activeDocData.focusDomain}
                    onChange={(e) => handleInputChange('focusDomain', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-emerald-500 rounded-lg px-3 py-2 text-sm text-emerald-400 font-bold focus:outline-none focus:ring-1 focus:ring-emerald-500 disabled:opacity-60"
                    placeholder="MERN Stack Web development"
                  />
                </div>
              </div>
            )}

            {/* 3. CERTIFICATE SPECIFIC FIELDS */}
            {!isLetter && (
              <div className="space-y-3 pt-2 border-t border-slate-800">
                <span className="text-[11px] font-bold text-amber-400 uppercase tracking-wider block">
                  Certificate Details
                </span>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Top Title
                  </label>
                  <input
                    type="text"
                    value={activeDocData.certificateTitle}
                    onChange={(e) => handleInputChange('certificateTitle', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white font-serif disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Prefix
                  </label>
                  <input
                    type="text"
                    value={activeDocData.prefix}
                    onChange={(e) => handleInputChange('prefix', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Event / Hackathon Name (Blue Highlight)
                  </label>
                  <input
                    type="text"
                    value={activeDocData.eventName}
                    onChange={(e) => handleInputChange('eventName', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-blue-500 rounded-lg px-3 py-2 text-sm text-blue-400 font-bold disabled:opacity-60"
                  />
                </div>

                <div>
                  <label className="text-xs font-semibold text-slate-300 block mb-1">
                    Description Body
                  </label>
                  <textarea
                    rows="3"
                    value={activeDocData.reason}
                    onChange={(e) => handleInputChange('reason', e.target.value)}
                    disabled={recipients.length > 0 && viewMode === 'all'}
                    className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-sm text-white resize-none leading-relaxed disabled:opacity-60"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1">
                      Certificate Code
                    </label>
                    <input
                      type="text"
                      value={activeDocData.certificateId}
                      onChange={(e) => handleInputChange('certificateId', e.target.value)}
                      disabled={recipients.length > 0 && viewMode === 'all'}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white font-mono disabled:opacity-60"
                      placeholder="utt_14082026-1"
                    />
                  </div>

                  <div>
                    <label className="text-xs font-semibold text-slate-300 block mb-1 flex items-center justify-between">
                      <span>QR Code Value</span>
                      <span className="text-[10px] text-emerald-400 font-semibold">Auto Active</span>
                    </label>
                    <input
                      type="text"
                      value={activeDocData.verificationUrl || ''}
                      onChange={(e) => handleInputChange('verificationUrl', e.target.value)}
                      disabled={recipients.length > 0 && viewMode === 'all'}
                      className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-3 py-2 text-xs text-white font-mono disabled:opacity-60 placeholder:text-slate-600"
                      placeholder={`/verify?id=${activeDocData.certificateId || ''}`}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Signer block */}
            <div className="pt-2 border-t border-slate-800 grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Signer Name
                </label>
                <input
                  type="text"
                  value={formData.signerName}
                  onChange={(e) => handleInputChange('signerName', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-white"
                />
              </div>

              <div>
                <label className="text-[11px] font-semibold text-slate-400 block mb-1">
                  Signer Title
                </label>
                <input
                  type="text"
                  value={formData.signerTitle}
                  onChange={(e) => handleInputChange('signerTitle', e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 focus:border-amber-500 rounded-lg px-2.5 py-1.5 text-xs text-slate-300"
                />
              </div>
            </div>

          </div>

          <div className="h-10"></div>
        </section>

        {/* SIDE 2: LIVE PREVIEW CANVAS - INDEPENDENT SCROLL */}
        <section className="w-full flex-1 h-full overflow-y-auto py-5 px-1 lg:pl-3 custom-scrollbar print:overflow-visible print:h-auto print:py-0 print:px-0 print:m-0 print:bg-white">
          
          <div className="w-full no-print flex items-center justify-between mb-4 px-1">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
              <span className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                {recipients.length > 0 
                  ? viewMode === 'all' 
                    ? `Previewing All ${recipients.length} ${activeTemplate.name}s from Excel` 
                    : `Recipient ${currentIndex + 1} of ${recipients.length}`
                  : `Previewing ${activeTemplate.name}`}
              </span>
            </div>

            {/* Recipient Carousel Navigation */}
            {recipients.length > 0 && viewMode === 'single' && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setCurrentIndex((prev) => (prev > 0 ? prev - 1 : recipients.length - 1))}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  title="Previous"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400">
                  {currentIndex + 1} / {recipients.length}
                </span>
                <button
                  onClick={() => setCurrentIndex((prev) => (prev < recipients.length - 1 ? prev + 1 : 0))}
                  className="p-1 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
                  title="Next"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Render Area using dedicated template components via DocumentRenderer */}
          <div className={`w-full print:w-full print:p-0 print:m-0 print:bg-white ${isLetter ? 'max-w-2xl mx-auto print:max-w-none' : ''}`}>
            {recipients.length > 0 && viewMode === 'all' ? (
              <div className="space-y-10 w-full">
                {recipients.map((rec, idx) => {
                  const recData = {
                    ...formData,
                    candidateName: (rec.candidateName || rec.name || formData.candidateName || '').toUpperCase(),
                    recipientName: (rec.recipientName || rec.candidateName || rec.name || formData.candidateName || '').toUpperCase(),
                    candidateEmail: rec.candidateEmail || rec.email || formData.candidateEmail,
                    candidatePhone: rec.candidatePhone || rec.phone || formData.candidatePhone,
                    refNo: rec.refNo || formData.refNo,
                    date: rec.date || formData.date,
                    issueDate: rec.date || formData.date,
                    offerDomain: rec.offerDomain || formData.offerDomain,
                    role: rec.role || formData.role,
                    duration: rec.duration || formData.duration,
                    stipend: rec.stipend || formData.stipend,
                    locationMode: rec.locationMode || formData.locationMode,
                    startDate: rec.startDate || formData.startDate,
                    endDate: rec.endDate || formData.endDate,
                    focusDomain: rec.focusDomain || formData.focusDomain,
                    certificateTitle: rec.certificateTitle || formData.certificateTitle,
                    prefix: rec.prefix || formData.prefix,
                    eventName: rec.eventName || formData.eventName,
                    reason: rec.description || rec.reason || formData.reason,
                    certificateId: rec.certificateCode || rec.id || `${formData.certificateId}-${idx + 1}`,
                    verificationUrl: rec.verificationUrl || rec.qrValue || formData.verificationUrl
                  };

                  return (
                    <div 
                      key={idx} 
                      className={`certificate-printable-item w-full ${isLetter ? 'is-portrait' : 'is-landscape'}`}
                    >
                      <div className="no-print text-xs font-mono text-slate-400 mb-2 flex items-center justify-between px-2">
                        <span className="text-amber-400 font-bold">
                          #{idx + 1}: {recData.candidateName}
                        </span>
                        <span className="text-slate-500 font-mono">
                          {isLetter ? `Ref: ${recData.refNo}` : `Code: ${recData.certificateId}`}
                        </span>
                      </div>

                      <DocumentRenderer
                        templateId={activeTemplate.id}
                        data={recData}
                        elementId={`batch-item-${idx}`}
                        isPrintPreview={true}
                      />
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className={`certificate-printable-item w-full print:bg-white print:p-0 print:m-0 ${isLetter ? 'is-portrait' : 'is-landscape'}`}>
                <DocumentRenderer
                  templateId={activeTemplate.id}
                  data={activeDocData}
                  elementId={`main-${activeTemplate.id}-target`}
                  isPrintPreview={false}
                />
              </div>
            )}
          </div>

          <div className="h-14 no-print"></div>
        </section>

      </main>
    </div>
  );
}
