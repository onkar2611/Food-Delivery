import express from "express";
import cors from "cors";
import { connectDB } from "./config/db.js";
import dns from "node:dns/promises";
import foodRouter from "./routes/foodRout.js";
import userRouter from "./routes/userRout.js";
import dotenv from "dotenv";
import cartRouter from "./routes/cartRout.js";
import orderRouter from "./routes/orderRout.js";

dotenv.config();

// Force Google DNS and Cloudflare DNS
dns.setServers(["8.8.8.8", "1.1.1.1"]);

//app config
const app = express();
const port = 4000;

// middlewares

app.use(express.json());
app.use(cors());

// DB Connection

connectDB();

//api endpoint

app.use("/api/food", foodRouter);
app.use("/images", express.static("uploads"));
app.use("/api/user", userRouter);
app.use("/api/cart", cartRouter);
app.use("/api/order",orderRouter)

app.get("/", (req, res) => {
  res.send("API Working");
});
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
});

//
