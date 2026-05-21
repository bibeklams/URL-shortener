import express from "express";
const app = express();
import errorMiddleware from "./middleware/errorMiddleware.js";
import router from "./routes/urlRoute.js";

app.use(express.json());

app.use("/api/url", router);
app.use(errorMiddleware);

export default app;
