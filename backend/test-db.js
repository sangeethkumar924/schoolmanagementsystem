import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/course.js";
import Faculty from "./models/Faculty.js";
import Room from "./models/Room.js";

dotenv.config({ path: ".env" });

async function checkDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB");
    const courses = await Course.countDocuments();
    const faculties = await Faculty.countDocuments();
    const rooms = await Room.countDocuments();
    console.log(`Courses: ${courses}, Faculty: ${faculties}, Rooms: ${rooms}`);
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
checkDb();
