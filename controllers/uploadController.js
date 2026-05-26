const cloudinary = require('../config/cloudinary');
const { sendSuccess } = require('../utils/response');

const uploadImage = async (req, res, next) => {
  try {
    const b64 = Buffer.from(req.file.buffer).toString('base64');
    const dataURI = `data:${req.file.mimetype};base64,${b64}`;
    const result = await cloudinary.uploader.upload(dataURI, { folder: 'clodinary' });
    sendSuccess(res, { url: result.secure_url, public_id: result.public_id }, 'Image uploaded', 201);
  } catch (err) {
    next(err);
  }
};

module.exports = { uploadImage };
