const express = require("express");
const profileRoutes = require("./routes/profileRoutes");

const app = express();
const PORT = 3000;

app.use(express.json());

app.use("/api/profiles", profileRoutes);

// Unknown route
app.use((req, res, next) => {
    const error = new Error("Route not found");
    error.status = 404;
    next(error);
});

// Central error handling
app.use((err, req, res, next) => {
    const status = err.status || 500;

    res.status(status).json({
        error: err.message || "Internal Server Error"
    });
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
