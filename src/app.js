const express = require("express");
const cookieParser = require("cookie-parser");

const app = express();

app.use(express.json());
app.use(cookieParser());

const authRoute = require("./routes/auth.routes");
const musicRoute = require("./routes/music.routes");

app.use("/api/auth", authRoute);
app.use("/api/music", musicRoute);

module.exports = app;