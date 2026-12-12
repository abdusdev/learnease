import UserRecommendationModel from "../models/userRecommendation.model.js";
import { HttpError } from "../utils/httpError.js";

export const getAll = () => UserRecommendationModel.find();

export async function add({ subject, comment, userId }) {
  const newRec = new UserRecommendationModel({ subject, comment, userId });
  return newRec.save();
}

export async function remove(id, userId) {
  const rec = await UserRecommendationModel.findById(id);
  if (!rec) throw new HttpError(404, "Recommendation not found");
  if (rec.userId !== userId) throw new HttpError(403, "Cannot delete this recommendation");

  await UserRecommendationModel.findByIdAndDelete(id);
  return { message: "Recommendation deleted successfully" };
}
