const express = require("express");
const cors = require("cors");


const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(cors({
    origin: "http://localhost:5173"
}));

app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);

const raagRoutes = require("./routes/raag.routes");

app.use("/api/raags", raagRoutes);

const searchRoutes = require("./routes/search.routes");

app.use("/api/search", searchRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});