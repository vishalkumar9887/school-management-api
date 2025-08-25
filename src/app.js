const express = require("express");
// const express = require("express");
const router = express.Router();
require('dotenv').config();


const app = express();
const cors = require("cors");
const morgan = require("morgan");

const schoolsRouter = require("./routes/schools.js"); 



app.use(cors({ origin: process.env.CORS_ORIGIN || "*" }));
app.use(express.json());
app.use(morgan("dev"));

// HEALTH CHECK
app.get("/", (req, res) => {
    res.json({ ok: true, message: "Schools API running" });
});

// Routes
app.use("/schools", schoolsRouter);

// 404
app.use((req, res) => {
    res.status(404).json({ success: false, error: "NOT FOUND" });
});


const port = process.env.PORT || 8080;
app.listen(port, () => {
    console.log(`server is listening on port ${port}`);
});
