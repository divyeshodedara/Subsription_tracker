import mongoose from "mongoose";

const connectToDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("mongodb connected successfully");
  } catch (error) {
    console.log("error while connecting to mongodb ", error);
    process.exit(1);
  }
};

export default connectToDatabase;
