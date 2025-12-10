const express = require("express");
const Photo = require("../db/photoModel");
const router = express.Router();

router.post("/:photo_id", async (req, res) => {
  try {
    const { comment, user_id } = req.body;
    if (!comment || !user_id) {
      return res.status(400).json({ message: "Missing comment or user_id" });
    }
    const { photo_id } = req.params;
    const photo = await Photo.findById(photo_id);
    if (!photo) {
      return res.status(404).json({ message: "Photo not found" });
    }
    const newComment = { comment, date_time: new Date(), user_id: user_id };
    photo.comments.push(newComment);
    await photo.save();
    res.status(200).json({ message: "Comment added successfully" });
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
});

module.exports = router;
