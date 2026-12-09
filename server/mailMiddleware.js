import nodemailer from 'nodemailer';

function readJsonBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      // Guard against oversized payloads (~25MB)
      if (raw.length > 25 * 1024 * 1024) {
        reject(new Error('Request payload too large'));
        req.destroy();
      }
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

function sendJson(res, statusCode, payload) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json');
  res.end(JSON.stringify(payload));
}

export function createMailMiddleware(env) {
  const gmailEmail = env.GMAIL_EMAIL?.trim();
  const gmailAppPassword = env.GMAIL_APP_PASSWORD?.trim();

  return async function mailMiddleware(req, res, next) {
    if (req.url !== '/api/send-mail') {
      return next();
    }

    if (req.method !== 'POST') {
      return sendJson(res, 405, { success: false, message: 'Method not allowed' });
    }

    if (!gmailEmail || !gmailAppPassword) {
      return sendJson(res, 500, {
        success: false,
        message: 'Mail credentials (GMAIL_EMAIL / GMAIL_APP_PASSWORD) are not configured in .env'
      });
    }

    try {
      const { to, subject, text, html, attachment } = await readJsonBody(req);

      if (!to || !String(to).includes('@')) {
        return sendJson(res, 400, { success: false, message: 'A valid recipient email address is required' });
      }

      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: gmailEmail,
          pass: gmailAppPassword
        }
      });

      const mailOptions = {
        from: `"Uttirna Services LLP" <${gmailEmail}>`,
        to: String(to).trim(),
        subject: subject || 'Document from Uttirna Services LLP',
        text: text || '',
        html: html || undefined,
        attachments: attachment?.contentBase64
          ? [
              {
                filename: attachment.filename || 'document.pdf',
                content: Buffer.from(attachment.contentBase64, 'base64'),
                contentType: 'application/pdf'
              }
            ]
          : []
      };

      const info = await transporter.sendMail(mailOptions);
      return sendJson(res, 200, {
        success: true,
        messageId: info.messageId
      });
    } catch (err) {
      console.error('Send mail error:', err);
      return sendJson(res, 500, {
        success: false,
        message: err.message || 'Failed to send email'
      });
    }
  };
}
