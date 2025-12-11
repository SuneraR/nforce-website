const express = require('express');
const Product = require('../models/product');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Ensure directories exist
const ensureDirectoryExistence = (filePath) => {
  const dirname = path.dirname(filePath);
  if (fs.existsSync(dirname)) {
    return true;
  }
  ensureDirectoryExistence(dirname);
  fs.mkdirSync(dirname);
};

// Ensure upload directories exist
ensureDirectoryExistence('./uploads/productsImages/');
ensureDirectoryExistence('./uploads/productsQR/');

// Set up storage engine
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        const uploadPath = file.fieldname === 'productImage' ? './uploads/productsImages' : './uploads/productsQR';
        // Create directory if it doesn't exist
        fs.mkdirSync(uploadPath, { recursive: true });
        cb(null, uploadPath);
    },
    filename: function (req, file, cb) {
        cb(null, file.fieldname + '-' + Date.now() + path.extname(file.originalname));
    },
});


// Init upload
const upload = multer({
    storage: storage,
    limits: { fileSize: 1000000 }, // limit to 1MB
    fileFilter: function (req, file, cb) {
        checkFileType(file, cb);
    },
}).fields([
    { name: 'productImage', maxCount: 1 },
    { name: 'qrImage', maxCount: 1 },
]);

// Check File Type
function checkFileType(file, cb) {
    // Allowed ext
    const filetypes = /jpeg|jpg|png|gif/;
    // Check ext
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    // Check mime
    const mimetype = filetypes.test(file.mimetype);

    if (mimetype && extname) {
        return cb(null, true);
    } else {
        cb('Error: Images Only!');
    }
}

router.post('/upload', async (req, res) => {
    upload(req, res, async (err) => {
        if (err) {
            console.error('Error during file upload:', err);
            return res.status(400).json({ message: err });
        } else {
            if (!req.files.productImage || !req.files.qrImage) {
                return res.status(400).json({ message: 'No file selected' });
            } else {
                const { name, description, features, price } = req.body;
                if (!name || !description || !features || !price) {
                    return res.status(400).json({ message: 'All fields are required' });
                }
                const productImage = `uploads/productsImages/${req.files.productImage[0].filename}`;
                const qrImage = `uploads/productsQR/${req.files.qrImage[0].filename}`;
                const product = new Product({
                    name,
                    productimage: productImage,
                    description,
                    festures: features,
                    price,
                    productqr: qrImage,
                });
                try {
                    await product.save();
                    res.status(200).json({
                        message: 'File uploaded successfully',
                        productImage: productImage,
                        qrImage: qrImage,
                    });
                } catch (err) {
                    console.error('Error saving product to database:', err);
                    res.status(400).json({ message: err.message });
                }
            }
        }
    });
});

module.exports = router;
