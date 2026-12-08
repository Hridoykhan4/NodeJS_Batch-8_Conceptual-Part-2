import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.routes";
import globalErrorHandler from "./middleware/globalErrorHandler";
const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
  }),
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);

/* Global Error Handler */
app.use(globalErrorHandler);

app.get("/", (req, res) => {
  res.status(200).send({ message: "Conceptual 8 part 2 is LIVE" });
});

export default app;
