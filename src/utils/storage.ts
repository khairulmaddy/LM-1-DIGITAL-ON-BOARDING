import * as XLSX from 'xlsx';
import { StudentAttemptRecord } from '../types/quiz';

const STORAGE_KEY = 'bdp_quiz_student_records_v1';

/**
 * Get all stored student records from localStorage
 */
export function getAllRecords(): StudentAttemptRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (err) {
    console.error('Failed to load records from localStorage:', err);
    return [];
  }
}

/**
 * Save a new student attempt record to localStorage
 */
export function saveRecord(record: StudentAttemptRecord): StudentAttemptRecord[] {
  const records = getAllRecords();
  const updated = [record, ...records];
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch (err) {
    console.error('Failed to save record to localStorage:', err);
  }
  return updated;
}

/**
 * Get attempts specifically for a student name and class
 */
export function getStudentAttempts(name: string, className: string): StudentAttemptRecord[] {
  const all = getAllRecords();
  const cleanName = name.trim().toLowerCase();
  const cleanClass = className.trim().toLowerCase();

  return all.filter(
    (r) => r.studentName.trim().toLowerCase() === cleanName && r.studentClass.trim().toLowerCase() === cleanClass
  );
}

/**
 * Delete a specific record by ID (Admin feature)
 */
export function deleteRecord(id: string): StudentAttemptRecord[] {
  const records = getAllRecords();
  const filtered = records.filter((r) => r.id !== id);
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (err) {
    console.error('Failed to delete record:', err);
  }
  return filtered;
}

/**
 * Clear all records (Admin feature)
 */
export function clearAllRecords(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (err) {
    console.error('Failed to clear records:', err);
  }
}

/**
 * Format duration in seconds to "MMm SSs" or "HH:MM:SS"
 */
export function formatDuration(seconds: number): string {
  if (!seconds || seconds <= 0) return '00:00';
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  if (mins >= 60) {
    const hrs = Math.floor(mins / 60);
    const remMins = mins % 60;
    return `${hrs}j ${remMins}m ${secs}d`;
  }
  return `${String(mins).padStart(2, '0')}m ${String(secs).padStart(2, '0')}d`;
}

/**
 * Export student records to Excel (.xlsx) file
 */
export function exportToExcel(records: StudentAttemptRecord[]): void {
  const exportData = records.map((r, index) => {
    return {
      No: index + 1,
      'Nama Siswa': r.studentName,
      Kelas: r.studentClass,
      'Mata Pelajaran': r.subject || 'BISNIS DARING DAN PEMASARAN',
      'Kesempatan Ke-': `Kesempatan ${r.attemptNumber}`,
      Nilai: r.score,
      'Jawaban Benar': r.correctCount,
      'Jawaban Salah': r.incorrectCount,
      'Total Soal': r.totalQuestions,
      'Durasi Pengerjaan': formatDuration(r.durationSeconds),
      'Waktu Selesai': new Date(r.submittedAt).toLocaleString('id-ID', {
        dateStyle: 'medium',
        timeStyle: 'short'
      })
    };
  });

  const worksheet = XLSX.utils.json_to_sheet(exportData);

  // Set column widths
  worksheet['!cols'] = [
    { wch: 5 },  // No
    { wch: 25 }, // Nama Siswa
    { wch: 15 }, // Kelas
    { wch: 28 }, // Mata Pelajaran
    { wch: 15 }, // Kesempatan
    { wch: 8 },  // Nilai
    { wch: 14 }, // Jawaban Benar
    { wch: 14 }, // Jawaban Salah
    { wch: 12 }, // Total Soal
    { wch: 18 }, // Durasi
    { wch: 22 }  // Waktu Selesai
  ];

  const workbook = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(workbook, worksheet, 'Hasil Ujian Siswa');

  const fileName = `Rekap_Nilai_BDP_${new Date().toISOString().slice(0, 10)}.xlsx`;
  XLSX.writeFile(workbook, fileName);
}
