import mongoose from "mongoose";

export const connectDB = async () => {
  await mongoose
    .connect(
      "mongodb+srv://sumyatlynnhtut67_db_user:Amimaybe9@cluster0.3ojwakv.mongodb.net/Food",
    )
    .then(() => console.log("DB connected"));
};
