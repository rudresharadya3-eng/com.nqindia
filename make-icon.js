const { createCanvas } = require("canvas");
const fs = require("fs");

// Icon size
const size = 512;
const canvas = createCanvas(size, size);
const ctx = canvas.getContext("2d");

// Background color (white)
ctx.fillStyle = "#ffffff";
ctx.fillRect(0, 0, size, size);

// Draw a circle (blue logo style)
ctx.fillStyle = "#1e90ff";
ctx.beginPath();
ctx.arc(size / 2, size / 2, size / 3, 0, Math.PI * 2);
ctx.fill();

// Add text (NQ)
ctx.fillStyle = "#ffffff";
ctx.font = "bold 180px Sans";
ctx.textAlign = "center";
ctx.textBaseline = "middle";
ctx.fillText("NQ", size / 2, size / 2);

// Save to file
const out = fs.createWriteStream("./assets/icon.png");
const stream = canvas.createPNGStream();
stream.pipe(out);
out.on("finish", () => console.log("✅ Icon created: assets/icon.png"));
