const express = require("express");
const multer = require("multer");
const router = express.Router();
const { createMusic, createAlbum } = require("../controllers/music.controller");
const { authArtist } = require("../middlewares/music.middleware");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", authArtist, upload.single("file"), createMusic);
router.post("/createalbum", authArtist, createAlbum);

module.exports = router;

