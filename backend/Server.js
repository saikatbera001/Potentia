
const express = require("express");
const cors = require("cors");
const mongoose = require("mongoose");
const fs = require("fs");
const path = require("path");
const http = require("http");
require("dotenv").config();
const app = express();
const authRoutes = require("./routes/auth");
const mentalIotRoutes = require("./routes/mentalIot");
app.use(cors());

// Proxy /face-service requests to Python DeepFace microservice (Port 5001)
// Placed before express.json() to stream multipart form uploads directly
app.use("/face-service", (req, res) => {
    const proxyReq = http.request({
        hostname: "127.0.0.1",
        port: 5001,
        path: req.url,
        method: req.method,
        headers: {
            ...req.headers,
            host: "127.0.0.1:5001"
        }
    }, (proxyRes) => {
        res.writeHead(proxyRes.statusCode, proxyRes.headers);
        proxyRes.pipe(res);
    });

    proxyReq.on("error", (err) => {
        console.error("Face service proxy notice:", err.message);
        if (!res.headersSent) {
            res.status(502).json({
                success: false,
                error: "DeepFace microservice (port 5001) unreachable. Ensure python service is active."
            });
        }
    });

    req.pipe(proxyReq);
});

app.use(express.json());

// API Auth routes
app.use("/api/auth", authRoutes);

// Mental Potentiality & IoT Telemetry routes
app.use("/api/mental-iot", mentalIotRoutes);

// Priority 1: Serve React client build (MERN client)
const clientDist = path.join(__dirname, "../client/dist");
if (fs.existsSync(clientDist)) {
    app.use(express.static(clientDist));
}

app.get("/api/health", (req, res) => {
    res.json({
        status: "running",
        service: "POTENTIA Backend",
        mongo: mongoose.connection.readyState === 1 ? "connected" : "connecting/disconnected",
        faceServiceUrl: "http://127.0.0.1:5001"
    });
});

app.get("/status", (req, res) => {
    res.send("POTENTIA Backend is running!");
});

// SPA Catch-all for React Client Routing (Express 5 compatible)
app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    if (req.path.startsWith("/api") || req.path.startsWith("/face-service")) return next();
    const indexFile = path.join(__dirname, "../client/dist/index.html");
    if (fs.existsSync(indexFile)) {
        return res.sendFile(indexFile);
    }
    next();
});

mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB connected successfully!");
    })
    .catch((error) => {
        console.error("MongoDB connection error:", error.message);
    });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});