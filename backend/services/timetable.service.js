import TimeTableModel from "../models/timetable.model.js";

export const getAll = (userId) => TimeTableModel.find({ userId });

export const add = ({ subject, day, time, userId }) => TimeTableModel.create({ subject, day, time, userId });

export const update = (id, { subject, day, time, userId }) =>
  TimeTableModel.findByIdAndUpdate(id, { subject, day, time, userId }, { new: true });

export async function remove(id) {
  await TimeTableModel.findByIdAndDelete(id);
  return { success: true };
}
