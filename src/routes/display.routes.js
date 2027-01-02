const express = require("express");
const router = express.Router();
const { getAllMusics, getAllAlbums, getAlbumById } = require("../controllers/music.controller");
const { authUser } = require("../middlewares/music.middleware");

router.get("/musics", authUser, getAllMusics);
router.get("/albums", authUser, getAllAlbums);
router.get("/albums/:id", authUser, getAlbumById);

module.exports = router;
