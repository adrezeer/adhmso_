const express = require("express");
const fs = require("fs");
const path = require("path");

const app = express();
const PORT = 3000;

app.use(express.static(__dirname));

app.get("/files", (req, res) => {
    const directoryPath = __dirname;

    let infoFiles = [];
    let theoryFiles = [];

    fs.readdir(directoryPath, (err, files) => {
        if (err) {
            return res.status(500).json({ error: "Unable to scan directory" });
        }

        files.forEach(file => {
            if (file.endsWith(".txt")) {
                infoFiles.push(file);
            } else if (file.endsWith(".phso")) {
                theoryFiles.push(file);
            }
        });

        res.json({ infoFiles, theoryFiles });
    });
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});