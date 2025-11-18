import cloudinary from '../config/cloudinary.js';
import Media from '../models/mediaModel.js';

// upload via multer single file in memory
export const uploadMedia = async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ message: 'No file uploaded' });
    const { title, type } = req.body;
    const streamifier = (await import('streamifier')).default;

    const uploadStream = cloudinary.uploader.upload_stream(
      { resource_type: 'auto', folder: 'cloud-stream' },
      async (error, result) => {
        if (error) return res.status(500).json({ message: error.message });
        const media = await Media.create({
          title,
          type,
          url: result.secure_url,
          public_id: result.public_id,
          userId: req.user.id
        });
        res.status(201).json(media);
      }
    );

    streamifier.createReadStream(req.file.buffer).pipe(uploadStream);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const getAllMedia = async (req, res) => {
  try {
    const items = await Media.find().populate('userId', 'username email');
    res.json(items);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
