const jwt = require("jsonwebtoken");

const authArtist = async (req, res, next) => {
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

        req.user = decoded;
        next();

    } catch (e) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
}

const authUser = async (req, res, next) => {
    const token = req.cookies.token;
    if (!token) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.user = decoded;
        next();
    } catch (e) {
        return res.status(401).json({
            message: "Unauthorized"
        });
    }
}

module.exports = { authArtist, authUser };