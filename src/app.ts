import express from "express";
import cors from "cors";
import authRouter from "./modules/auth/auth.routes";
import globalErrorHandler from "./middleware/globalErrorHandler";
import cookieParser from 'cookie-parser'
import bookRouter from "./modules/books/book.route";
const app = express();

app.use(
  cors({
    origin: ["http://localhost:3000"],
  }),
);
app.use(cookieParser())
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/api/auth", authRouter);
app.use('/api/books', bookRouter)



/* Global Error Handler */
app.use(globalErrorHandler);

app.get("/", (req, res) => {
  res.status(200).send({ message: "Conceptual 8 part 2 is LIVE" });
});

export default app;
