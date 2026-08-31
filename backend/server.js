const express = require("express");

const dashboardRoutes = require("./routes/dashboard.routes");

const app = express();

app.use(express.json());

app.use("/api/dashboard", dashboardRoutes);

const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});