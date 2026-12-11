
const express = require("express");
const cors = require("cors");
const path = require("path");

const app = express();

app.use(cors());
app.use(express.json());

// Serve HTML, CSS and JS files
app.use(express.static(__dirname));

// SOS API
app.post("/api/sos", (req, res) => {

    const sosData = req.body;

    console.log("🚨 NEW SOS ALERT =================");
    console.log("Name:", sosData.name);
    console.log("Location:", sosData.location);
    console.log("Lat:", sosData.latitude);
    console.log("Lng:", sosData.longitude);
    console.log("Time:", sosData.time);
    console.log("Status:", sosData.status);
    console.log("===================================");

    res.json({
        success: true,
        message: "SOS received by server",
        data: sosData
    });

});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server Running on http://localhost:${PORT}`);
});
