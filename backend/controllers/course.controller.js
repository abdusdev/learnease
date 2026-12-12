import * as service from "../services/course.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const create = withErrorMessage(async (req, res) => {
  res.status(201).json(await service.create(req.body));
}, 'Your course could not be published. Please try again.');

export const getAll = withErrorMessage(async (req, res) => {
  res.json(await service.getAll());
}, "Error fetching courses");

export const getById = withErrorMessage(async (req, res) => {
  res.json(await service.getById(req.params.id));
}, "Error fetching course");
