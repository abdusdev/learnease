import * as service from "../services/upload.service.js";
import { withErrorMessage } from "../utils/httpError.js";

export const getByUser = withErrorMessage(async (req, res) => {
  res.json(await service.getByUser(req.params.userId));
}, "Failed to fetch files");

export const add = withErrorMessage(async (req, res) => {
  res.json(await service.add(req.file, req.body.userId));
}, "Upload failed");

export const remove = withErrorMessage(async (req, res) => {
  res.json(await service.remove(req.params.id));
}, "Delete failed");
