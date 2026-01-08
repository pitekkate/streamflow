// middlewares/validateVideoId.js

const isValidYouTubeVideoId = (id) => {
  // YouTube video ID: 11 karakter alfanumerik, underscore, atau dash
  return /^[a-zA-Z0-9_-]{11}$/.test(id);
};

const validateVideoId = (req, res, next) => {
  const { videoId } = req.params;

  if (!videoId || typeof videoId !== 'string') {
    return res.status(400).json({
      success: false,
      message: 'Video ID tidak boleh kosong dan harus berupa string.'
    });
  }

  if (!isValidYouTubeVideoId(videoId)) {
    return res.status(400).json({
      success: false,
      message: 'Format Video ID tidak valid. Harus 11 karakter alfanumerik, underscore, atau dash.'
    });
  }

  next();
};

module.exports = validateVideoId;
