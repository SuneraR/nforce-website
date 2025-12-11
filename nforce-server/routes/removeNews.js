const express = require('express');
const News = require('../models/news');
const path = require('path');
const fs = require('fs');

const router = express.Router();

// Function to delete a file
const deleteFile = (filePath) => {
  if (fs.existsSync(filePath)) {
    fs.unlinkSync(filePath);
  }
};

router.delete('/news/:id', async (req, res) => {
  const { id } = req.params;
  
  try {
    const news = await News.findById(id);

    if (!news) {
      return res.status(404).json({ message: 'News not found' });
    }

    // Delete the product images
    deleteFile(path.join(__dirname, '..', news.image));
    

    // Delete the product from the database
    await News.findByIdAndDelete(id);

    res.status(200).json({ message: 'News and associated images deleted successfully' });
  } catch (err) {
    console.error('Error deleting news:', err);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
