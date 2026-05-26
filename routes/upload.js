const express = require('express');
const router = express.Router();
const upload = require('../middlewares/upload');
const { uploadImage, deleteImage } = require('../controllers/uploadController');

router.post('/', upload.single('image'), uploadImage);
router.delete('/', deleteImage);

module.exports = router;
