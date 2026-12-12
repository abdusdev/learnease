import RecommendationsModel from "../models/recommendation.model.js";

export const getAll = () => RecommendationsModel.find();
