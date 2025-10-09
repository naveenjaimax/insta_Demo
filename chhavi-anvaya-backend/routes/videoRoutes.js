const express = require('express');
const router = express.Router();
const path = require('path');
const multer = require('multer');

// Import all controller functions
const videoController = require('../controllers/videoController');


// Configure multer for video upload
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/temp'); // Temporary location
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, 'temp-' + uniqueSuffix + path.extname(file.originalname));
  }
});

const fileFilter = (req, file, cb) => {
  // Accept only video files
  if (file.mimetype.startsWith('video/')) {
    cb(null, true);
  } else {
    cb(new Error('Only video files are allowed!'), false);
  }
};

const upload = multer({
  storage: storage,
  fileFilter: fileFilter,
  limits: {
    fileSize: 100 * 1024 * 1024 // 100MB max file size
  }
});

// Routes
router.get('/video_list',videoController.getVideoList);
router.post('/upload', upload.single('video'), videoController.uploadVideo);
router.delete('/:id', videoController.deleteVideo);
router.get('/:id', videoController.getVideoById);

module.exports = router;
