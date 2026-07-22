import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://onkarkurude2611_db_user:onkar2611@cluster01.dyn7ruz.mongodb.net/?appName=Cluster01",
    )
    .then(() => {
      console.log("DB Connected");
    });
};
