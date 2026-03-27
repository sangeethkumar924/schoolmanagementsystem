import express from "express";
import dotenv from "dotenv";
import dbConnect from "./utils/dbConnect.js";
import cors from "cors";

import { coursesRouter } from "./routes/coursesRoute.js";
import { facultyRouter } from "./routes/facultyRoute.js";
import { roomsRouter } from "./routes/roomsRoute.js";
import { timetablesRouter } from "./routes/timetableRoute.js";
import { aiRouter } from "./routes/aiRoute.js";
import { notificationsRouter } from "./routes/notificationsRoute.js";

dotenv.config(); // no need quiet:true

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());
app.use(cors());

dbConnect();

app.use("/api/courses", coursesRouter);
app.use("/api/faculty", facultyRouter);
app.use("/api/rooms", roomsRouter);
app.use("/api/timetables", timetablesRouter);
app.use("/api/ai", aiRouter);
app.use("/api/notifications", notificationsRouter);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});