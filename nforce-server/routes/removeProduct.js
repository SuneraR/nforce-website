const express = require('express');
const Product = require('../models/product');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Function to delete a file
const deleteFile = (filePath) => {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

router.delete('/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const product = await Product.findById(id);

    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    // Delete the product images
    deleteFile(path.join(__dirname, '..', product.productimage));
    deleteFile(path.join(__dirname, '..', product.productqr));

    // Delete the product from the database
    await Product.findByIdAndDelete(id);

    res.status(200).json({ message: 'Product and associated images deleted successfully' });
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
