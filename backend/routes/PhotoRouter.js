const express = require("express");
const Photo = require("../db/photoModel");
const User = require("../db/userModel");
const router = express.Router();

// npm install multer
const multer = require("multer");
const fs = require("fs");
const path = require("path");

const IMAGES_DIR = path.join(__dirname, "..", "images");
fs.mkdirSync(IMAGES_DIR, { recursive: true });

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, IMAGES_DIR),
  filename: (req, file, cb) => {
    const safe = file.originalname.replace(/[^a-zA-Z0-9.]/g, "");
    cb(null, `${Date.now()}_${safe}`);
  },
});
const upload = multer({ storage });

router.post("/new", upload.single("photo"), async (req, res) => {
  try {
    const { user_id } = req.body;
    const file = req.file;

    if (!user_id || !file) {
      return res.status(400).json({ message: "Missing user_id or file" });
    }

    const newPhoto = new Photo({
      user_id: user_id,
      file_name: file.filename,
      date_time: new Date(),
      comments: [],
    });

    await newPhoto.save();

    res.status(201).json({ message: "Upload successful", photo: newPhoto });
  } catch (err) {
    console.error("Upload error:", err);
    res.status(500).json({ message: "Upload failed" });
  }
});

router.get("/:id", async (req, res) => {
  const userId = req.params.id;
  try {
    const photos = await Photo.find(
      { user_id: userId },
      "_id user_id comments file_name date_time"
    ).lean();

    if (!photos.length) return res.status(200).json([]);

    for (const photo of photos) {
      for (const comment of photo.comments) {
        const user = await User.findById(comment.user_id)
          .select("_id first_name last_name")
          .lean();
        comment.user = user || null;
      }
    }

    res.status(200).json(photos);
  } catch (err) {
    console.error("Error fetching photos:", err);
    res.status(500).json({ message: "Server error" });
  }
});

router.get("/list", async (req, res) => {
  try {
    const photos = await Photo.find();
    res.status(200).json(photos);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
