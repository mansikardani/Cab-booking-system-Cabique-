const multer = require("multer");
const path = require("path");
const fs = require("fs");

const storage = multer.diskStorage({
  destination: "./upload/images",
  filename: (req, file, cb) => {
    return cb(
      null,
      `${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

exports.upload = multer({
  storage: storage,
  limits: {
    fileSize: 100000000,
  },
});

const logoStorage = multer.diskStorage({
  destination: "./upload/mainlogo",
  filename: (req, file, cb) => {
    cb(null, `mainlogo${path.extname(file.originalname)}`);
  },
});

exports.logoUpload = multer({
  storage: logoStorage,
  limits: {
    fileSize: 5000000, // 5MB for logo
  },
});

