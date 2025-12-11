const express = require("express");
const News = require("../models/news");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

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
ensureDirectoryExistence("./uploads/newsImages/");

// Set up storage engine
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    const uploadPath = "./uploads/newsImages/";
    // Create directory if it doesn't exist
    fs.mkdirSync(uploadPath, { recursive: true });
    cb(null, uploadPath);
  },
  filename: function (req, file, cb) {
    cb(
      null,
      file.fieldname + "-" + Date.now() + path.extname(file.originalname)
    );
  },
});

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
    cb("Error: Images Only!");
  }
}

// Init upload
const upload = multer({
  storage: storage,
  limits: { fileSize: 1000000 }, // limit to 1MB
  fileFilter: function (req, file, cb) {
    checkFileType(file, cb);
  },
}).fields([{ name: "newsImage", maxCount: 1 }]);

router.post("/upload", async (req, res) => {
  upload(req, res, async (err) => {
    if (err) {
      console.error("Error during file upload:", err);
      return res.status(400).json({ message: err });
    } else {
      if (!req.files || !req.files.newsImage) {
        return res.status(400).json({ message: "No file selected" });
      } else {
        const { title, subTitle, date, time, venue, message } = req.body;
        if (
          !title ||
          !subTitle ||
          !date ||
          !time ||
          !venue ||
          !message
        ) {
          return res.status(400).json({ message: "All fields are required" });
        }

        const newsImage = `uploads/newsImages/${req.files.newsImage[0].filename}`;

        const news = new News({
          title,
          subTitle,
          date,
          time,
          venue,
          message,
          image: newsImage,
        });

        try {
          await news.save();
          res.status(200).json({
            message: "File uploaded successfully",
            image: newsImage,
          });
        } catch (err) {
          console.error("Error saving news to database:", err);
          res.status(400).json({ message: err.message });
        }
      }
    }
  });
});

module.exports = router;
