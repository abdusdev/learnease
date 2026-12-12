import QuizModel from "../models/quiz.model.js";

export const getAll = (userId) => QuizModel.find({ userId });

export const add = ({ quizName, quizDate, quizTime, userId }) => QuizModel.create({ quizName, quizDate, quizTime, userId });

export const update = (id, { quizName, quizDate, quizTime, userId }) =>
  QuizModel.findByIdAndUpdate(id, { quizName, quizDate, quizTime, userId }, { new: true });

export async function remove(id) {
  await QuizModel.findByIdAndDelete(id);
  return { success: true };
}
