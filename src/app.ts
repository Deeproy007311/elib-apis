import express from "express";
import globalErrorHandler from "./middleware/globalErrorHandler";

const app = express();

// Routes
app.get("/", (req, res, next) => {  
    res.json({ message: "Hii" });
});

// Global error handler
app.use(globalErrorHandler)

export default app;
