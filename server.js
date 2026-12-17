
const express = require("express");
const mongoose = require("mongoose");
require("dotenv").config();

const app = express();

mongoose
    .connect(process.env.MONGO_URI)
    .then(() => console.log("MongoDB Connected Successfully"))
    .catch((err) => console.log("MongoDB Connection Failed:", err.message));

// GET all movies

app.get("/api/movies", async (req, res) => {
    try {
        const movies = await mongoose.connection.db
            .collection("movies")
            .find({})
            .limit(100)
            .toArray();

        res.status(200).json(movies);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
});

app.listen(process.env.PORT || 5000, () => {
    console.log("Server running");
});
