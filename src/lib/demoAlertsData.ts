import type { Alert, Student } from '../types';

/** Same rules as generateAlertsFromStudents — for offline / empty Firestore UI. */
export function buildDemoAlertsFromStudents(students: Student[]): Alert[] {
  const out: Alert[] = [];
  let i = 0;
  for (const s of students) {
    if (s.riskLevel === 'HIGH') {
      out.push({
        id: `demo-alert-${i++}`,
        type: 'risk',
        studentId: s.id || s.name,
        studentName: s.name,
        message: `High risk: Score ${s.score}%, Attendance ${s.attendance}% — immediate intervention needed`,
        severity: 'high',
        timestamp: new Date().toISOString(),
      });
    }
    if (s.attendance < 75) {
      out.push({
        id: `demo-alert-${i++}`,
        type: 'attendance',
        studentId: s.id || s.name,
        studentName: s.name,
        message: `Attendance dropped to ${s.attendance}% — parent notification recommended`,
        severity: 'high',
        timestamp: new Date().toISOString(),
      });
    }
    if (s.riskLevel === 'MED') {
      out.push({
        id: `demo-alert-${i++}`,
        type: 'performance',
        studentId: s.id || s.name,
        studentName: s.name,
        message: `Performance declining: ${s.score}% average with downward trend`,
        severity: 'medium',
        timestamp: new Date().toISOString(),
      });
    }
  }
  return out;
}
