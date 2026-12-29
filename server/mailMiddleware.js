import fs from 'node:fs';
import path from 'node:path';
import nodemailer from 'nodemailer';
import { getMongoDb } from './db.js';

const HISTORY_FILE = path.resolve(process.cwd(), 'server', 'mail-history.json');

function loadLocalMailHistory() {
  try {
    if (!fs.existsSync(HISTORY_FILE)) {
      return [];
    }
    const raw = fs.readFileSync(HISTORY_FILE, 'utf8');
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function saveLocalMailHistory(entries) {
  const dir = path.dirname(HISTORY_FILE);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  fs.writeFileSync(HISTORY_FILE, JSON.stringify(entries, null, 2), 'utf8');
}

async function loadMailHistory(mongoUri) {
  try {
    const db = await getMongoDb(mongoUri);
    if (db) {
      const docs = await db
        .collection('mail_history')
        .find({}, { projection: { _id: 0 } })
        .sort({ timestamp: -1 })
        .limit(1000)
        .toArray();
      return docs;
    }
  } catch (err) {
    console.error('MongoDB mail history read error:', err);
  }
  return loadLocalMailHistory();
}

async function appendMailHistory(mongoUri, entry) {
  try {
    const db = await getMongoDb(mongoUri);
    if (db) {
      await db.collection('mail_history').insertOne(entry);
      return;
    }
  } catch (err) {
    console.error('MongoDB mail history write error:', err);
  }

  const history = loadLocalMailHistory();
  history.unshift(entry);
  if (history.length > 1000) {
    history.length = 1000;
  }
  saveLocalMailHistory(history);
}

async function clearMailHistory(mongoUri) {
  const db = await getMongoDb(mongoUri);
  if (db) {
    await db.collection('mail_history').deleteMany({});
  }
  saveLocalMailHistory([]);
}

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
  const gmailAppPassword = env.GMAIL_APP_PASSWORD?.replace(/\s+/g, '');
  const mongoUri = env.MONGODB_URI?.trim();

  return async function mailMiddleware(req, res, next) {
    const pathname = (req.url || '').split('?')[0];

    // Mail History endpoints
    if (pathname === '/api/mail-history') {
      try {
        if (req.method === 'GET') {
          const history = await loadMailHistory(mongoUri);
          return sendJson(res, 200, { success: true, history });
        }
        if (req.method === 'DELETE') {
          await clearMailHistory(mongoUri);
          return sendJson(res, 200, { success: true });
        }
        return sendJson(res, 405, { success: false, message: 'Method not allowed' });
      } catch (err) {
        console.error('Mail history error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Check if a Reference No. is already used in letters or mail_history
    if (pathname === '/api/check-ref-no' && req.method === 'GET') {
      const urlObj = new URL(req.url || '', 'http://localhost');
      const refNo = (urlObj.searchParams.get('refNo') || '').trim();
      if (!refNo) {
        return sendJson(res, 200, { success: true, exists: false });
      }
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 200, { success: true, exists: false });
        }
        const escaped = refNo.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        const regex = new RegExp(`^${escaped}$`, 'i');
        const [letterMatch, mailMatch] = await Promise.all([
          db.collection('letters').findOne({ refNo: { $regex: regex } }, { projection: { _id: 1 } }),
          db.collection('mail_history').findOne({ refNo: { $regex: regex } }, { projection: { _id: 1 } })
        ]);
        return sendJson(res, 200, { success: true, exists: Boolean(letterMatch || mailMatch) });
      } catch (err) {
        console.error('Check ref no error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Next Reference No. endpoint: /api/next-ref-no?prefix=CD&year=2026
    if (pathname === '/api/next-ref-no' && req.method === 'GET') {
      const urlObj = new URL(req.url || '', 'http://localhost');
      const prefix = (urlObj.searchParams.get('prefix') || 'CD').toUpperCase().replace(/[^A-Z0-9]/g, '');
      const year = urlObj.searchParams.get('year') || String(new Date().getFullYear());
      const pattern = new RegExp(`^${prefix}-${year}-(\\d+)$`, 'i');

      let maxNum = 0;
      try {
        const db = await getMongoDb(mongoUri);
        if (db) {
          const [letterDocs, mailDocs] = await Promise.all([
            db
              .collection('letters')
              .find({ refNo: { $regex: pattern } }, { projection: { refNo: 1, _id: 0 } })
              .toArray(),
            db
              .collection('mail_history')
              .find({ refNo: { $regex: pattern } }, { projection: { refNo: 1, _id: 0 } })
              .toArray()
          ]);
          for (const doc of [...letterDocs, ...mailDocs]) {
            const match = String(doc.refNo || '').match(pattern);
            if (match) {
              const num = parseInt(match[1], 10);
              if (num > maxNum) maxNum = num;
            }
          }
        }
      } catch (err) {
        console.error('Next ref no lookup error:', err);
      }

      const nextNum = maxNum + 1;
      const refNo = `${prefix}-${year}-${String(nextNum).padStart(4, '0')}`;
      return sendJson(res, 200, { success: true, refNo, nextNumber: nextNum });
    }

    // Saved Letters endpoints
    if (pathname === '/api/letters') {
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }

        if (req.method === 'GET') {
          const letters = await db
            .collection('letters')
            .find({}, { projection: { _id: 0 } })
            .sort({ updatedAt: -1, createdAt: -1 })
            .limit(1000)
            .toArray();
          return sendJson(res, 200, { success: true, letters });
        }

        if (req.method === 'POST') {
          const { letters } = await readJsonBody(req);
          if (!Array.isArray(letters) || letters.length === 0) {
            return sendJson(res, 400, { success: false, message: 'No letter data provided' });
          }

          const now = new Date().toISOString();
          const ops = letters.map((letter) => {
            const id =
              letter.id ||
              `${letter.templateId || 'letter'}-${letter.refNo || Date.now()}-${(letter.candidateName || '').trim().toLowerCase().replace(/\s+/g, '-')}`;
            return {
              updateOne: {
                filter: { id },
                update: {
                  $set: {
                    ...letter,
                    id,
                    updatedAt: now
                  },
                  $setOnInsert: {
                    createdAt: now
                  }
                },
                upsert: true
              }
            };
          });

          await db.collection('letters').bulkWrite(ops);
          return sendJson(res, 200, { success: true, count: letters.length });
        }

        return sendJson(res, 405, { success: false, message: 'Method not allowed' });
      } catch (err) {
        console.error('Letters API error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    if (pathname.startsWith('/api/letters/') && req.method === 'DELETE') {
      const id = decodeURIComponent(pathname.slice('/api/letters/'.length));
      if (!id) {
        return sendJson(res, 400, { success: false, message: 'Letter id is required' });
      }
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }
        await db.collection('letters').deleteOne({ id });
        return sendJson(res, 200, { success: true });
      } catch (err) {
        console.error('Delete letter error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Certificates list endpoint
    if (pathname === '/api/certificates' && req.method === 'GET') {
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }
        const certificates = await db
          .collection('certificates')
          .find({}, { projection: { _id: 0 } })
          .sort({ updatedAt: -1, createdAt: -1 })
          .limit(1000)
          .toArray();
        return sendJson(res, 200, { success: true, certificates });
      } catch (err) {
        console.error('Certificates list error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Certificates bulk save endpoint
    if (pathname === '/api/certificates/bulk') {
      if (req.method !== 'POST') {
        return sendJson(res, 405, { success: false, message: 'Method not allowed' });
      }
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }
        const { certificates } = await readJsonBody(req);
        if (!Array.isArray(certificates) || certificates.length === 0) {
          return sendJson(res, 400, { success: false, message: 'No certificate records provided' });
        }

        const now = new Date().toISOString();
        const ops = certificates.map((cert) => ({
          updateOne: {
            filter: { certificateCode: cert.certificateCode },
            update: {
              $set: {
                ...cert,
                updatedAt: now
              },
              $setOnInsert: {
                createdAt: now
              }
            },
            upsert: true
          }
        }));

        await db.collection('certificates').bulkWrite(ops);
        return sendJson(res, 200, { success: true, count: certificates.length });
      } catch (err) {
        console.error('Certificate bulk save error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Failed to save certificates' });
      }
    }

    // Certificate lookup endpoint: /api/certificates/:code
    if (pathname.startsWith('/api/certificates/') && req.method === 'GET') {
      const code = decodeURIComponent(pathname.slice('/api/certificates/'.length));
      if (!code) {
        return sendJson(res, 400, { success: false, message: 'Certificate code is required' });
      }
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }
        const cert = await db
          .collection('certificates')
          .findOne({ certificateCode: code }, { projection: { _id: 0 } });
        if (!cert) {
          return sendJson(res, 404, { success: false, message: 'Certificate not found' });
        }
        return sendJson(res, 200, { success: true, certificate: cert });
      } catch (err) {
        console.error('Certificate lookup error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Certificate delete endpoint: /api/certificates/:code
    if (pathname.startsWith('/api/certificates/') && req.method === 'DELETE') {
      const code = decodeURIComponent(pathname.slice('/api/certificates/'.length));
      if (!code) {
        return sendJson(res, 400, { success: false, message: 'Certificate code is required' });
      }
      try {
        const db = await getMongoDb(mongoUri);
        if (!db) {
          return sendJson(res, 500, { success: false, message: 'MONGODB_URI is not configured in .env' });
        }
        await db.collection('certificates').deleteOne({ certificateCode: code });
        return sendJson(res, 200, { success: true });
      } catch (err) {
        console.error('Certificate delete error:', err);
        return sendJson(res, 500, { success: false, message: err.message || 'Database error' });
      }
    }

    // Send Mail endpoint
    if (pathname !== '/api/send-mail') {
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

    let body = {};
    try {
      body = await readJsonBody(req);
      const { to, subject, text, html, attachment, meta } = body;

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

      const mailSubject = subject || 'Document from Uttirna Services LLP';
      const attachmentFilename = attachment?.filename || '';
      const mailOptions = {
        from: `"Uttirna Services LLP" <${gmailEmail}>`,
        to: String(to).trim(),
        subject: mailSubject,
        text: text || '',
        html: html || undefined,
        attachments: attachment?.contentBase64
          ? [
            {
              filename: attachmentFilename || 'document.pdf',
              content: Buffer.from(attachment.contentBase64, 'base64'),
              contentType: 'application/pdf'
            }
          ]
          : []
      };

      const info = await transporter.sendMail(mailOptions);

      await appendMailHistory(mongoUri, {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        timestamp: new Date().toISOString(),
        to: String(to).trim(),
        recipientName: meta?.recipientName || '',
        documentType: meta?.documentType || '',
        refNo: meta?.refNo || '',
        subject: mailSubject,
        filename: attachmentFilename,
        status: 'sent',
        messageId: info.messageId || ''
      });

      return sendJson(res, 200, {
        success: true,
        messageId: info.messageId
      });
    } catch (err) {
      console.error('Send mail error:', err);
      if (body?.to) {
        await appendMailHistory(mongoUri, {
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
          timestamp: new Date().toISOString(),
          to: String(body.to).trim(),
          recipientName: body.meta?.recipientName || '',
          documentType: body.meta?.documentType || '',
          subject: body.subject || '',
          filename: body.attachment?.filename || '',
          status: 'failed',
          error: err.message || 'Failed to send email'
        });
      }
      return sendJson(res, 500, {
        success: false,
        message: err.message || 'Failed to send email'
      });
    }
  };
}
