import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config();

const fixAvatars = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to MongoDB");

    const userSchema = new mongoose.Schema({}, { strict: false });
    const User = mongoose.model("User", userSchema);

    const result = await User.updateMany(
      { profilePic: { $regex: /avatar\.iran\.liara\.run/ } },
      { $set: { profilePic: "" } }
    );

    console.log(`Updated ${result.modifiedCount} users to use default avatar.`);
    process.exit(0);
  } catch (error) {
    console.error("Error:", error);
    process.exit(1);
  }
};

fixAvatars();
