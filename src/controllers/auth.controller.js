const userModel = require("../models/user.model.js");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const registerUser = async (req, res) => {
    try {
        const { username, email, password, role } = req.body
        const userAlreadyExists = await userModel.findOne({
            $or: [{ username }, { email }]
        });
        if (userAlreadyExists) {
            return res.status(400).json({ message: "user already exists" })
        }
        const hash = await bcrypt.hash(password, 10);
        const newUser = await userModel.create({ username, email, password: hash, role });
        const token = jwt.sign({ id: newUser._id, role: newUser.role }, process.env.JWT_SECRET);
        res.cookie("token", token);
        res.status(201).json({ message: "user created successfully", user: newUser })
    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}

const loginUser = async (req, res) => {
    const { username, email, password } = req.body;
    const user = await userModel.findOne({
        $or: [{ username }, { email }]
    });
    if (!user) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }
    const correctPassword = await bcrypt.compare(password, user.password);
    if (!correctPassword) {
        return res.status(400).json({
            message: "Invalid credentials"
        });
    }
    const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET);
    res.cookie("token", token);
    res.status(201).json({
        message: "Login successful"
    });
}

const logoutUser = (req, res) => {
    res.clearCookie("token");
    res.status(200).json({
        message: "Logout successful"
    });
}

module.exports = { registerUser, loginUser, logoutUser }
