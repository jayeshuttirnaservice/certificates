import { toJpeg } from 'html-to-image';
import jsPDF from 'jspdf';

async function captureElementAsJpeg(element, pixelRatio = 2.5) {
  const options = {
    pixelRatio,
    quality: 0.95,
    backgroundColor: '#ffffff',
    cacheBust: true,
    style: {
      boxShadow: 'none',
      filter: 'none',
      borderRadius: '0',
      border: 'none',
      margin: '0'
    }
  };

  try {
    return await toJpeg(element, options);
  } catch {
    // Fallback if an external font stylesheet blocks cssRules access
    return await toJpeg(element, { ...options, skipFonts: true });
  }
}

async function renderElementToPDF(elementId, orientation = 'landscape', pixelRatio = 2.5) {
  const element = document.getElementById(elementId);
  if (!element) {
    throw new Error(`Element with id "${elementId}" not found`);
  }

  const imgData = await captureElementAsJpeg(element, pixelRatio);
  const pdf = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4'
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();
  pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  return pdf;
}

/**
 * Downloads a single element (Certificate or Letter) as a high-resolution PDF
 */
export async function downloadDocumentPDF(
  elementId,
  filename = 'document.pdf',
  orientation = 'landscape' // 'landscape' | 'portrait'
) {
  const pdf = await renderElementToPDF(elementId, orientation, 2.5);
  pdf.save(filename);
}

/**
 * Generates a base64-encoded PDF string (without data URI prefix) for email attachment
 */
export async function generateDocumentPDFBase64(
  elementId,
  orientation = 'landscape'
) {
  const pdf = await renderElementToPDF(elementId, orientation, 2);
  const dataUri = pdf.output('datauristring');
  const base64Index = dataUri.indexOf('base64,');
  return base64Index !== -1 ? dataUri.slice(base64Index + 7) : dataUri;
}

/**
 * Batch downloads all rendered documents (Certificates or Letters)
 */
export async function downloadAllDocumentsPDF(
  elementSelector,
  baseFilename = 'documents_batch.pdf',
  orientation = 'landscape' // 'landscape' | 'portrait'
) {
  const elements = document.querySelectorAll(elementSelector);
  if (!elements || elements.length === 0) {
    throw new Error('No document elements found for PDF generation');
  }

  const pdf = new jsPDF({
    orientation,
    unit: 'mm',
    format: 'a4'
  });

  const pdfWidth = pdf.internal.pageSize.getWidth();
  const pdfHeight = pdf.internal.pageSize.getHeight();

  for (let i = 0; i < elements.length; i++) {
    const imgData = await captureElementAsJpeg(elements[i], 2);
    if (i > 0) {
      pdf.addPage('a4', orientation);
    }
    pdf.addImage(imgData, 'JPEG', 0, 0, pdfWidth, pdfHeight, undefined, 'FAST');
  }

  pdf.save(baseFilename);
}

// Backwards-compatible aliases
export const downloadCertificatePDF = (id, fn) => downloadDocumentPDF(id, fn, 'landscape');
export const downloadAllCertificatesPDF = (sel, fn) => downloadAllDocumentsPDF(sel, fn, 'landscape');
