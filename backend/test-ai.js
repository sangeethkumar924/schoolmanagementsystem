import mongoose from "mongoose";
import dotenv from "dotenv";
import { generateTimetableWithAI } from "./utils/timetableGenerator.js";

dotenv.config({ path: ".env" });

async function testAI() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("Connected to DB, running generator...");
    const request = { department: "IT", semester: 1, academicYear: 2026 };
    const result = await generateTimetableWithAI(request);
    console.log("Success:", result);
    process.exit(0);
  } catch (err) {
    console.error("Failure:", err);
    process.exit(1);
  }
}
testAI();
