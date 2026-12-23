const express = require('express');
const upload = require('../config/multer');
const { fileUpload } = require('../controllers/file.controller');

const router = express.Router();

//for single file upload
// router.post('/', upload.single('file'), fileUpload);

//for multiple file upload
router.post('/', upload.array('images', 4), fileUpload);

module.exports = router;