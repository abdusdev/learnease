import express from "express";
import cors from "cors";
import timetableRoutes from "./routes/timetable.routes.js";
import uploadRoutes from "./routes/upload.routes.js";
import recommendationRoutes from "./routes/recommendation.routes.js";
import assignmentRoutes from "./routes/assignment.routes.js";
import quizRoutes from "./routes/quiz.routes.js";
import attendanceRoutes from "./routes/attendance.routes.js";
import userRecommendationRoutes from "./routes/userRecommendation.routes.js";
import courseRoutes from "./routes/course.routes.js";
import { errorHandler } from "./middleware/errorHandler.js";
import { HttpError } from "./utils/httpError.js";

const app = express();

app.use(cors());
app.use(express.json());
app.get("/", (req, res) => res.send("Server running..."));

app.use("/timetable", timetableRoutes);
app.use("/uploads", uploadRoutes);
app.use("/recommendations/", recommendationRoutes);
app.use("/assignments", assignmentRoutes);
app.use("/quizzes", quizRoutes);
app.use("/attendance", attendanceRoutes);
app.use("/userRecommendations", userRecommendationRoutes);
app.use("/courses", courseRoutes);
app.use((req, res, next) => next(new HttpError(404, "Not found")));
app.use(errorHandler);

export default app;
