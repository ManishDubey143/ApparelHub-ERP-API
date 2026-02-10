const multer = require("multer");

const storage = multer.diskStorage({
  destination: "uploads/banners",
  filename: (_, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

module.exports = multer({ storage });
