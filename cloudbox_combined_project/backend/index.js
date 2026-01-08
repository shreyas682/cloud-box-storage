const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const cors = require('cors');
const mime = require('mime-types');
const AWS = require('aws-sdk');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 3000;

const USE_S3 = process.env.USE_S3 === 'true';
const UPLOAD_DIR = path.join(__dirname, 'uploads');
if (!fs.existsSync(UPLOAD_DIR)) fs.mkdirSync(UPLOAD_DIR, { recursive: true });

let s3;
const S3_BUCKET = process.env.S3_BUCKET;

if (USE_S3) {
  if (!process.env.AWS_ACCESS_KEY_ID || !process.env.AWS_SECRET_ACCESS_KEY) {
    console.error('USE_S3=true but AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY are not set in env');
    process.exit(1);
  }
  
  AWS.config.update({
    accessKeyId: process.env.AWS_ACCESS_KEY_ID,
    secretAccessKey: process.env.AWS_SECRET_ACCESS_KEY,
    region: process.env.AWS_REGION || 'us-east-1',
  });
  s3 = new AWS.S3();

  if (!S3_BUCKET) {
    console.error('S3_BUCKET not set in env');
    process.exit(1);
  }
}

const storage = multer.memoryStorage();
const upload = multer({ storage });

app.use(cors());
app.use(express.json());

// Serve frontend files from ../frontend (dev) and backend/public (production)
app.use(express.static(path.join(__dirname, '..', 'frontend')));
app.use(express.static(path.join(__dirname, 'public')));

// Upload endpoint
app.post('/upload', upload.single('file'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No file uploaded' });

    const originalName = req.file.originalname;
    const ext = path.extname(originalName);
    const key = uuidv4() + ext;

    if (USE_S3) {
      const params = {
        Bucket: S3_BUCKET,
        Key: key,
        Body: req.file.buffer,
        ContentType: req.file.mimetype,
      };
      await s3.putObject(params).promise();
      return res.json({ filename: key, storage: 's3' });
    } else {
      const filename = Date.now() + '-' + originalName.replace(/[^a-zA-Z0-9.\-_\.]/g, '_');
      const filepath = path.join(UPLOAD_DIR, filename);
      fs.writeFileSync(filepath, req.file.buffer);
      return res.json({ filename, storage: 'local' });
    }
  } catch (err) {
    console.error('Upload failed:', err);
    res.status(500).json({ error: 'Upload failed' });
  }
});

// List files endpoint
app.get('/list-files', async (req, res) => {
  try {
    if (USE_S3) {
      const data = await s3.listObjectsV2({ Bucket: S3_BUCKET, MaxKeys: 1000 }).promise();
      const items = (data.Contents || []).map(o => ({
        filename: o.Key,
        size: o.Size,
        lastModified: o.LastModified,
      }));
      return res.json(items);
    } else {
      const files = fs.readdirSync(UPLOAD_DIR);
      const items = files.map(f => {
        const stat = fs.statSync(path.join(UPLOAD_DIR, f));
        return { filename: f, size: stat.size, lastModified: stat.mtime };
      });
      return res.json(items);
    }
  } catch (err) {
    console.error('Unable to list files:', err);
    res.status(500).json({ error: 'Unable to list files' });
  }
});

// Download / signed URL endpoint
app.get('/files/:filename', async (req, res) => {
  try {
    const filename = req.params.filename;

    if (USE_S3) {
      const params = { Bucket: S3_BUCKET, Key: filename, Expires: 60 * 5 };
      const signedUrl = s3.getSignedUrl('getObject', params);
      return res.redirect(signedUrl);
    } else {
      const filePath = path.join(UPLOAD_DIR, filename);
      if (!fs.existsSync(filePath)) return res.status(404).send('File not found');

      const contentType = mime.lookup(filePath) || 'application/octet-stream';
      res.setHeader('Content-Type', contentType);
      res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
      return res.sendFile(filePath);
    }
  } catch (err) {
    console.error('Error fetching file:', err);
    res.status(500).send('Error fetching file');
  }
});

// Health check endpoint
app.get('/_health', (req, res) => res.json({ ok: true }));

// Start server
app.listen(PORT, () => {
  console.log(`CloudBox Node backend listening on http://localhost:${PORT} (USE_S3=${USE_S3})`);
});
