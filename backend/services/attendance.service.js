import AttendanceModel from "../models/attendance.model.js";
import TimeTableModel from "../models/timetable.model.js";

export async function getToday(userId) {
  // Get today's day name
  const days = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const today = days[new Date().getDay()];

  // Get user's classes for today
  const classes = await TimeTableModel.find({ userId, day: today });

  // Get attendance records for today
  const todayDate = new Date().toISOString().split("T")[0]; // YYYY-MM-DD
  const attendanceRecords = await AttendanceModel.find({ userId, date: todayDate });

  // Merge attendance info
  const result = classes.map(cls => {
    const record = attendanceRecords.find(r => r.classId === cls._id.toString());
    return {
      ...cls._doc,
      attendanceStatus: record ? record.status : "absent"
    };
  });

  return result;
}

export async function getSummary(userId) {
  const classes = await TimeTableModel.find({ userId });
  const attendance = await AttendanceModel.find({ userId });

  const result = classes.map(cls => {
    const records = attendance.filter(a => a.classId === cls._id.toString());

    const present = records.filter(r => r.status === "present").length;
    const absent = records.filter(r => r.status === "absent").length;
    const total = present + absent;

    const percentage = total === 0 ? 0 : Math.round((present / total) * 100);

    return {
      subject: cls.subject,
      present,
      absent,
      percentage
    };
  });

  return result;
}

export async function mark({ userId, classId, status }) {
  const date = new Date().toISOString().split("T")[0];

  const existing = await AttendanceModel.findOne({ userId, classId, date });

  if (existing) {
    existing.status = status;
    await existing.save();
    return existing;
  }

  const newRecord = await AttendanceModel.create({ userId, classId, date, status });
  return newRecord;
}
