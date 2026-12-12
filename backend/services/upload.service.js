import UploadModel from "../models/upload.model.js";
import cloudinary from "../config/cloudinary.js";
import { HttpError } from "../utils/httpError.js";

export const getByUser = (userId) => UploadModel.find({ userId }).sort({ createdAt: -1 });

export function add(file, userId) {
  const { originalname, mimetype, path, filename } = file;
  return UploadModel.create({
    name: originalname,
    url: path,
    type: mimetype,
    public_id: filename || path,
    userId,
  });
}

export async function remove(id) {
  const file = await UploadModel.findById(id);
  if (!file) throw new HttpError(404, "File not found");

  await cloudinary.uploader.destroy(file.public_id);
  await file.deleteOne();
  return { success: true, message: "File deleted" };
}
