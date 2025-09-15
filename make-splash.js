const { createCanvas } = require("canvas");
const fs = require("fs");

// Splash size (portrait, recommended ~1242x2436)
const width = 1242;
const height = 2436;
const canvas = createCanvas(width, height);
const ctx = canvas.getContext("2d");

// Background color (white)
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, width, height);

// Add centered app name
ctx.fillStyle = "#1e90ff"; // blue text
ctx.font = "bold 200px Sans";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText("NoQ", width / 2, height / 2);

// Save to file
const out = fs.createWriteStream("./assets/splash.png");
const stream = canvas.createPNGStream();
stream.pipe(out);
out.on("finish", () => console.log("✅ Splash created: assets/splash.png"));
