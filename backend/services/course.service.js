import CourseModel from "../models/course.model.js";
import { HttpError } from "../utils/httpError.js";

export const getAll = () => CourseModel.find();

export async function getById(id) {
  const course = await CourseModel.findById(id);
  if (!course) throw new HttpError(404, "Course not found");
  return course;
}
