
const express = require('express');
const multer = require('multer');
const path = require('path');
const cors = require('cors');
const fs = require('fs');

/**
 * SnapHost API - Production Ready Image Hosting
 * Designed for n8n and Automation workflows.
 */

const app = express();
const PORT = process.env.PORT || 3000;

// Ensure upload directory exists
const uploadDir = 'uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Generate unique filename: timestamp + random number
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  }
});

// Multer Upload Configuration (Validation)
const upload = multer({ 
  storage: storage,
  limits: { 
    fileSize: 5 * 1024 * 1024 // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    const allowedTypes = /jpeg|jpg|png|webp/;
    const extname = allowedTypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = allowedTypes.test(file.mimetype);

    if (extname && mimetype) {
      return cb(null, true);
    } else {
      cb(new Error('Only JPG, PNG and WEBP images are allowed!'));
    }
  }
});

// Middleware
app.use(cors()); // Enable CORS for remote access
app.use(express.json());
app.use('/uploads', express.static(path.join(__dirname, uploadDir)));

/**
 * @api {post} /upload Upload Image
 * @apiName UploadImage
 * @apiParam {File} image The image file (multipart/form-data)
 */
app.post('/upload', (req, res) => {
  upload.single('image')(req, res, (err) => {
    if (err instanceof multer.MulterError) {
      // A Multer error occurred when uploading.
      return res.status(400).json({ success: false, error: `Upload error: ${err.message}` });
    } else if (err) {
      // An unknown error occurred when uploading.
      return res.status(400).json({ success: false, error: err.message });
    }

    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No image uploaded' });
    }

    // Construct the public URL
    const protocol = req.protocol;
    const host = req.get('host');
    const imageUrl = `${protocol}://${host}/uploads/${req.file.filename}`;

    // Success response
    res.json({
      success: true,
      image_url: imageUrl
    });
  });
});

// Basic health check
app.get('/', (req, res) => {
  res.send('SnapHost API is running. Use POST /upload to host images.');
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ 
    success: false, 
    error: 'Internal Server Error',
    message: err.message 
  });
});

// Start Server
app.listen(PORT, '0.0.0.0', () => {
  console.log(`-------------------------------------------`);
  console.log(`SnapHost API is live!`);
  console.log(`Endpoint: http://localhost:${PORT}/upload`);
  console.log(`Public Folder: http://localhost:${PORT}/uploads`);
  console.log(`-------------------------------------------`);
});
