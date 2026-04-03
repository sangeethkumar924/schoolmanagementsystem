import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/course.js";
import Faculty from "./models/Faculty.js";
import Room from "./models/Room.js";

dotenv.config({ path: ".env" });

async function checkDb() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    const courses = await Course.find();
    const faculties = await Faculty.find();
    console.log(JSON.stringify(courses, null, 2));
    console.log(JSON.stringify(faculties, null, 2));
    process.exit(0);
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}
checkDb();
