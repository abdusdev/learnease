import * as service from "../services/assignment.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const getAll = withErrorMessage(async (req, res) => {
  res.json(await service.getAll(req.params.userId));
});

export const add = withErrorMessage(async (req, res) => {
  res.json(await service.add(req.body));
});

export const update = withErrorMessage(async (req, res) => {
  res.json(await service.update(req.params.id, req.body));
});

export const remove = withErrorMessage(async (req, res) => {
  res.json(await service.remove(req.params.id));
});
