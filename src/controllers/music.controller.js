const musicModel = require("../models/music.model");
const jwt = require("jsonwebtoken");
const { uploadFile } = require("../services/storage.service");

const createMusic = async (req, res) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        if (decoded.role != 'artist') {
            return res.status(403).json({
                message: "Forbidden"
            });
        }

        const title = req.body.title;
        const file = req.file;
        const result = await uploadFile(file.buffer.toString("Base64"));

        const musicFile = await musicModel.create({
            url: result.url,
            title: title,
            artist: decoded.id
        });

        res.status(201).json({
            message: "Music created successfully",
            music: musicFile
        });

    } catch (e) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
}

module.exports = { createMusic };