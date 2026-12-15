const express = require("express");
const cors = require("cors");
const dotenv = require('dotenv');
dotenv.config();

const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

const allowedOrigins = [
    "http://localhost:5173",
    "https://bhatkhande.vercel.app",
    (process.env.ORIGIN || "").replace(/\/$/, "")
].filter(Boolean);

app.use(cors({
    origin: (origin, callback) => {
        if (!origin) return callback(null, true);
        const cleanOrigin = origin.replace(/\/$/, "");
        if (allowedOrigins.some(o => o.replace(/\/$/, "") === cleanOrigin)) {
            return callback(null, true);
        }
        return callback(new Error("CORS not allowed"));
    }
}));

app.use(express.json());

app.get("/health", (req, res) => res.json({ status: "ok" }));

app.use("/api/dashboard", dashboardRoutes);

const raagRoutes = require("./routes/raag.routes");

app.use("/api/raags", raagRoutes);

const searchRoutes = require("./routes/search.routes");

app.use("/api/search", searchRoutes);

const statisticsRoutes = require("./routes/statistics.routes");

app.use("/api/statistics", statisticsRoutes);

const PORT = parseInt(process.env.PORT, 10) || 5000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});