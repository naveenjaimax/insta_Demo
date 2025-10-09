
// Demo video URLs (replace with your actual URLs)
const videoList = [
  {
    id: 1,
    src: "https://www.w3schools.com/html/mov_bbb.mp4",
    tags: ["demo", "video1"],
  },
  {
    id: 2,
    src: "https://www.w3schools.com/html/movie.mp4",
    tags: ["demo", "video2"],
  },
  {
    id: 3,
    src: "https://samplelib.com/lib/preview/mp4/sample-5s.mp4",
    tags: ["demo", "video3"],
  },
  {
    id: 4,
    src: "https://samplelib.com/lib/preview/mp4/sample-10s.mp4",
    tags: ["demo", "video4"],
  },
  {
    id: 5,
    src: "https://samplelib.com/lib/preview/mp4/sample-15s.mp4",
    tags: ["demo", "video5"],
  },
  {
    id: 6,
    src: "https://samplelib.com/lib/preview/mp4/sample-20s.mp4",
    tags: ["demo", "video6"],
  },
  {
    id: 7,
    src: "https://samplelib.com/lib/preview/mp4/sample-30s.mp4",
    tags: ["demo", "video7"],
  },
  {
    id: 8,
    src: "https://sample-videos.com/video321/mp4/240/big_buck_bunny_240p_1mb.mp4",
    tags: ["demo", "video8"],
  },
  {
    id: 9,
    src: "https://sample-videos.com/video321/mp4/360/big_buck_bunny_360p_1mb.mp4",
    tags: ["demo", "video9"],
  },
  {
    id: 10,
    src: "https://sample-videos.com/video321/mp4/480/big_buck_bunny_480p_1mb.mp4",
    tags: ["demo", "video10"],
  },
];





// ============================================
// 1. INSTALL DEPENDENCIES
// ============================================
// npm install express multer cors uuid path fs-extra

// ============================================
// 2. videoController.js
// ============================================
const path = require('path');
const fs = require('fs-extra');
const { v4: uuidv4 } = require('uuid');

// Ensure upload directory exists
const UPLOAD_DIR = path.join(__dirname, '../uploads/videos');
fs.ensureDirSync(UPLOAD_DIR);


const DEFAULT_VIDEOS = [
  {
    id: 'default1',
    src: 'http://localhost:8000/uploads/default1.mp4',
    filename: 'default1.mp4',
    username: 'Admin',
    description: 'Sample video 1',
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: 0,
    shares: 0
  },
  {
    id: 'default2',
    src: 'http://localhost:8000/uploads/default2.mp4',
    filename: 'default2.mp4',
    username: 'Admin',
    description: 'Sample video 2',
    createdAt: new Date().toISOString(),
    likes: 0,
    comments: 0,
    shares: 0
  }
];

exports.getVideoList = async (req, res) => {
  try {
    const videosDir = UPLOAD_DIR;
    let files = [];
    if (await fs.pathExists(videosDir)) {
      files = await fs.readdir(videosDir);
    }

    // Filter only video files
    const videoFiles = files.filter(file => {
      const ext = path.extname(file).toLowerCase();
      return ['.mp4', '.webm', '.mov', '.avi'].includes(ext);
    });

    // Read metadata for each video
    const videos = [];
    for (const file of videoFiles) {
      const metadataPath = path.join(videosDir, `${file}.json`);
      let metadata = {
        username: 'Unknown',
        description: 'No description',
        createdAt: new Date().toISOString(),
        likes: 0,
        comments: 0,
        shares: 0
      };

      if (await fs.pathExists(metadataPath)) {
        metadata = await fs.readJson(metadataPath);
      }

      videos.push({
        id: file.split('.')[0],
        src: `http://localhost:8000/uploads/videos/${file}`,
        filename: file,
        ...metadata
      });
    }

    // If no videos found, send default videos
    const finalVideos = videos.length > 0 ? videos : DEFAULT_VIDEOS;

    // Sort by creation date (newest first)
    finalVideos.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    res.json({
      success: true,
      videos: finalVideos,
      count: finalVideos.length
    });
  } catch (error) {
    console.error('Error fetching videos:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch videos',
      error: error.message
    });
  }
};
// Upload new video
exports.uploadVideo = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: 'No video file uploaded'
      });
    }
    
    const { description, username } = req.body;
    const videoId = uuidv4();
    const fileExtension = path.extname(req.file.originalname);
    const newFilename = `${videoId}${fileExtension}`;
    const newFilePath = path.join(UPLOAD_DIR, newFilename);
    
    // Move file to permanent location
    await fs.move(req.file.path, newFilePath);
    
    // Save metadata
    const metadata = {
      id: videoId,
      username: username || 'Anonymous',
      description: description || 'No description',
      filename: newFilename,
      originalName: req.file.originalname,
      size: req.file.size,
      mimeType: req.file.mimetype,
      createdAt: new Date().toISOString(),
      likes: 0,
      comments: 0,
      shares: 0
    };
    
    const metadataPath = path.join(UPLOAD_DIR, `${newFilename}.json`);
    await fs.writeJson(metadataPath, metadata, { spaces: 2 });
    
    res.json({
      success: true,
      message: 'Video uploaded successfully',
      video: {
        id: videoId,
        src: `http://localhost:8000/uploads/videos/${newFilename}`,
        ...metadata
      }
    });
  } catch (error) {
    console.error('Error uploading video:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to upload video',
      error: error.message
    });
  }
};

// Delete video
exports.deleteVideo = async (req, res) => {
  try {
    const { id } = req.params;
    const videosDir = UPLOAD_DIR;
    const files = await fs.readdir(videosDir);
    
    // Find the video file with this ID
    const videoFile = files.find(file => file.startsWith(id));
    
    if (!videoFile) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }
    
    const videoPath = path.join(videosDir, videoFile);
    const metadataPath = path.join(videosDir, `${videoFile}.json`);
    
    // Delete video and metadata
    await fs.remove(videoPath);
    if (await fs.pathExists(metadataPath)) {
      await fs.remove(metadataPath);
    }
    
    res.json({
      success: true,
      message: 'Video deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting video:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete video',
      error: error.message
    });
  }
};

// Get single video details
exports.getVideoById = async (req, res) => {
  try {
    const { id } = req.params;
    const videosDir = UPLOAD_DIR;
    const files = await fs.readdir(videosDir);
    
    const videoFile = files.find(file => file.startsWith(id));
    
    if (!videoFile) {
      return res.status(404).json({
        success: false,
        message: 'Video not found'
      });
    }
    
    const metadataPath = path.join(videosDir, `${videoFile}.json`);
    let metadata = {};
    
    if (await fs.pathExists(metadataPath)) {
      metadata = await fs.readJson(metadataPath);
    }
    
    res.json({
      success: true,
      video: {
        id: id,
        src: `http://localhost:8000/uploads/videos/${videoFile}`,
        filename: videoFile,
        ...metadata
      }
    });
  } catch (error) {
    console.error('Error fetching video:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch video',
      error: error.message
    });
  }
};




// exports.getVideos = (req, res) => {
//   res.json({ success: true, videos: videoList });
// };
