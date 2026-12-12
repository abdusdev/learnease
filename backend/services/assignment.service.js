import AssignmentModel from "../models/assignment.model.js";

export const getAll = (userId) => AssignmentModel.find({ userId });

export const add = ({ assignmentName, deadlineDate, deadlineTime, userId }) => AssignmentModel.create({ assignmentName, deadlineDate, deadlineTime, userId });

export const update = (id, { assignmentName, deadlineDate, deadlineTime, userId }) =>
  AssignmentModel.findByIdAndUpdate(id, { assignmentName, deadlineDate, deadlineTime, userId }, { new: true });

export async function remove(id) {
  await AssignmentModel.findByIdAndDelete(id);
  return { success: true };
}
