const express = require("express");
const multer = require("multer");
const router = express.Router();
const { createMusic } = require("../controllers/music.controller");

const upload = multer({ storage: multer.memoryStorage() });

router.post("/upload", upload.single("file"), createMusic);

module.exports = router;

