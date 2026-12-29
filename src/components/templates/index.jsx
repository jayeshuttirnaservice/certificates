import React from 'react';
import CodeDriftCertificate from './CodeDriftCertificate';
import UttirnaCertificate from './UttirnaCertificate';
import OfferLetter from './OfferLetter';
import CodeDriftOfferLetter from './CodeDriftOfferLetter';
import CompletionLetter from './CompletionLetter';
import CodeDriftCompletionLetter from './CodeDriftCompletionLetter';

export {
  CodeDriftCertificate,
  UttirnaCertificate,
  OfferLetter,
  CodeDriftOfferLetter,
  CompletionLetter,
  CodeDriftCompletionLetter
};

/**
 * Universal Dynamic Document Renderer
 * Renders the exact dedicated component based on templateId
 */
export function DocumentRenderer({
  templateId,
  data = {},
  elementId,
  isPrintPreview = false
}) {
  switch (templateId) {
    case 'offer-letter':
      return (
        <OfferLetter
          data={data}
          elementId={elementId || 'offer-letter'}
          isPrintPreview={isPrintPreview}
        />
      );

    case 'codedrift-offer-letter':
      return (
        <CodeDriftOfferLetter
          data={data}
          elementId={elementId || 'codedrift-offer-letter'}
          isPrintPreview={isPrintPreview}
        />
      );

    case 'completion-letter':
      return (
        <CompletionLetter
          data={data}
          elementId={elementId || 'completion-letter'}
          isPrintPreview={isPrintPreview}
        />
      );

    case 'codedrift-completion-letter':
      return (
        <CodeDriftCompletionLetter
          data={data}
          elementId={elementId || 'codedrift-completion-letter'}
          isPrintPreview={isPrintPreview}
        />
      );

    case 'uttirna':
      return (
        <UttirnaCertificate
          data={data}
          elementId={elementId || 'uttirna-certificate'}
          isPrintPreview={isPrintPreview}
        />
      );

    case 'codedrift':
    default:
      return (
        <CodeDriftCertificate
          data={data}
          elementId={elementId || 'codedrift-certificate'}
          isPrintPreview={isPrintPreview}
        />
      );
  }
}

export default DocumentRenderer;
