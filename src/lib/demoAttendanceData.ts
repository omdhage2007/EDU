import type { AttendanceRecord, Student } from '../types';

function hash01(key: string): number {
  let h = 2166136261;
  for (let i = 0; i < key.length; i++) {
    h ^= key.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return ((h >>> 0) % 10000) / 10000;
}

/** Synthetic daily attendance for one student (demo / offline). */
export function buildDemoAttendanceRecords(
  studentId: string,
  studentName: string,
  dates: string[],
  profileAttendancePct: number
): AttendanceRecord[] {
  const threshold = Math.min(0.98, Math.max(0.02, profileAttendancePct / 100));
  return dates.map(date => {
    const p = hash01(`${studentId}|${date}`);
    return {
      date,
      present: p < threshold,
      studentId,
      studentName,
    };
  });
}

/** Last N days of attendance across a whole class (for teacher charts / absentee stats). */
export function buildDemoWeekAttendanceRecords(students: Student[], dates: string[]): AttendanceRecord[] {
  const out: AttendanceRecord[] = [];
  for (const s of students) {
    const sid = s.id || '';
    const pct = clamp(s.attendance ?? 80, 5, 100);
    for (const date of dates) {
      const p = hash01(`${sid}|${date}`);
      out.push({
        date,
        present: p < pct / 100,
        studentId: sid,
        studentName: s.name,
      });
    }
  }
  return out;
}

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}
