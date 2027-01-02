const musicModel = require("../models/music.model");
const albumModel = require("../models/album.model");
const { uploadFile } = require("../services/storage.service");

const createMusic = async (req, res) => {
    try {
        const title = req.body.title;
        const file = req.file;
        const result = await uploadFile(file.buffer.toString("base64"));

        const musicFile = await musicModel.create({
            url: result.url,
            title: title,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Music created successfully",
            music: musicFile
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const createAlbum = async (req, res) => {
    try {
        const title = req.body.title;
        const musicId = req.body.musics;
        const album = await albumModel.create({
            title,
            musics: musicId,
            artist: req.user.id
        });

        res.status(201).json({
            message: "Album created successfully",
            album: {
                id: album._id,
                title: album.title,
                musics: album.musics,
                artist: album.artist
            }
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getAllMusics = async (req, res) => {
    try {
        const musics = await musicModel.find();
        return res.status(200).json({
            message: "Musics fetched successfully",
            musics
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getAllAlbums = async (req, res) => {
    try {
        const albums = await albumModel.find();
        return res.status(200).json({
            message: "Albums fetched successfully",
            albums
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

const getAlbumById = async (req, res) => {
    try {
        const { id } = req.params;
        const album = await albumModel.findById(id).populate("musics");
        if (!album) {
            return res.status(404).json({
                message: "Album not found"
            });
        }
        return res.status(200).json({
            message: "Album fetched successfully",
            album
        });
    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
};

module.exports = { createMusic, createAlbum, getAllMusics, getAllAlbums, getAlbumById };
