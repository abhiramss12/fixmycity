require('dotenv').config();
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const cloudinary = require('cloudinary').v2;
const db = require('./database');

const app = express();
app.use(cors());
app.use(express.json());

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const upload = multer({ storage: multer.memoryStorage() });

// Helper to upload buffer to Cloudinary
const uploadToCloudinary = (fileBuffer) => {
  return new Promise((resolve, reject) => {
    const stream = cloudinary.uploader.upload_stream(
      { folder: 'fixmycity' },
      (error, result) => {
        if (result) resolve(result.secure_url);
        else reject(error);
      }
    );
    stream.end(fileBuffer);
  });
};

// Health check route
app.get('/', (req, res) => {
  res.send('FixMyCity Backend is running!');
});

// 1. Get all issues (sorted by upvotes or newest)
app.get('/api/issues', (req, res) => {
  db.all('SELECT * FROM issues ORDER BY upvotes DESC, created_at DESC', [], (err, rows) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(rows);
  });
});

// 2. Report a new issue (with optional Cloudinary upload fallback)
app.post('/api/issues', upload.single('image'), async (req, res) => {
  try {
    const { title, description, category, neighborhood, lat, lng } = req.body;
    let imageUrl = '';

    if (req.file) {
      try {
        imageUrl = await uploadToCloudinary(req.file.buffer);
      } catch (cloudErr) {
        console.warn('Cloudinary skipped (check .env keys):', cloudErr.message);
      }
    }

    const sql = `
      INSERT INTO issues (title, description, category, neighborhood, lat, lng, before_image)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    db.run(sql, [title, description, category, neighborhood, lat, lng, imageUrl], function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.status(201).json({ id: this.lastID, before_image: imageUrl });
    });
  } catch (error) {
    console.error('Submit error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 3. Upvote an issue
app.post('/api/issues/:id/upvote', (req, res) => {
  db.run('UPDATE issues SET upvotes = upvotes + 1 WHERE id = ?', [req.params.id], function (err) {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ updated: this.changes });
  });
});

// 4. Update status (Admin) with optional "After" photo fallback
app.patch('/api/issues/:id/status', upload.single('afterImage'), async (req, res) => {
  try {
    const { status } = req.body;
    let afterImageUrl = null;

    if (req.file) {
      try {
        afterImageUrl = await uploadToCloudinary(req.file.buffer);
      } catch (cloudErr) {
        console.warn('Cloudinary after-image skipped (check .env keys):', cloudErr.message);
      }
    }

    const sql = afterImageUrl
      ? 'UPDATE issues SET status = ?, after_image = ? WHERE id = ?'
      : 'UPDATE issues SET status = ? WHERE id = ?';
    const params = afterImageUrl
      ? [status, afterImageUrl, req.params.id]
      : [status, req.params.id];

    db.run(sql, params, function (err) {
      if (err) return res.status(500).json({ error: err.message });
      res.json({ updated: this.changes });
    });
  } catch (error) {
    console.error('Status update error:', error);
    res.status(500).json({ error: error.message });
  }
});

// 5. Analytics for Admin Dashboard
app.get('/api/analytics', (req, res) => {
  db.all(
    `SELECT neighborhood, COUNT(*) as count FROM issues GROUP BY neighborhood ORDER BY count DESC`,
    [],
    (err, hotspots) => {
      if (err) return res.status(500).json({ error: err.message });
      db.all(
        `SELECT status, COUNT(*) as count FROM issues GROUP BY status`,
        [],
        (err2, statuses) => {
          if (err2) return res.status(500).json({ error: err2.message });
          res.json({ hotspots, statuses });
        }
      );
    }
  );
});

app.listen(process.env.PORT || 5000, () => {
  console.log('FixMyCity Backend running on http://localhost:5000');
});