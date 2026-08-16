import React, { useState, useEffect } from 'react';
import { StudentAttemptRecord } from '../types/quiz';
import { getAllRecords, deleteRecord, clearAllRecords, exportToExcel, formatDuration } from '../utils/storage';
import { 
  Download, 
  Search, 
  Trash2, 
  RefreshCw, 
  Users, 
  Award, 
  CheckCircle2, 
  Clock, 
  Filter, 
  FileSpreadsheet,
  Eye,
  X,
  AlertCircle,
  GraduationCap
} from 'lucide-react';

interface AdminDashboardViewProps {
  onLogoutAdmin: () => void;
}

export const AdminDashboardView: React.FC<AdminDashboardViewProps> = ({ onLogoutAdmin }) => {
  const [records, setRecords] = useState<StudentAttemptRecord[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedClassFilter, setSelectedClassFilter] = useState('ALL');
  const [selectedAttemptFilter, setSelectedAttemptFilter] = useState('ALL');
  const [viewRecordDetail, setViewRecordDetail] = useState<StudentAttemptRecord | null>(null);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  // Load records on mount
  useEffect(() => {
    refreshData();
  }, []);

  const refreshData = () => {
    const data = getAllRecords();
    setRecords(data);
  };

  // Extract unique classes for filtering
  const uniqueClasses = Array.from(
    new Set(records.map((r) => r.studentClass.trim()).filter(Boolean))
  );

  // Filtered records
  const filteredRecords = records.filter((r) => {
    const matchesSearch =
      r.studentName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.studentClass.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesClass =
      selectedClassFilter === 'ALL' ||
      r.studentClass.trim().toLowerCase() === selectedClassFilter.trim().toLowerCase();

    const matchesAttempt =
      selectedAttemptFilter === 'ALL' ||
      String(r.attemptNumber) === selectedAttemptFilter;

    return matchesSearch && matchesClass && matchesAttempt;
  });

  // Calculate statistics
  const totalSubmissions = records.length;
  const avgScore =
    totalSubmissions > 0
      ? Math.round(records.reduce((acc, curr) => acc + curr.score, 0) / totalSubmissions)
      : 0;
  const passedCount = records.filter((r) => r.score >= 75).length;
  const passRate = totalSubmissions > 0 ? Math.round((passedCount / totalSubmissions) * 100) : 0;

  const handleDeleteSingle = (id: string) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus rekap nilai siswa ini?')) {
      const updated = deleteRecord(id);
      setRecords(updated);
      if (viewRecordDetail?.id === id) {
        setViewRecordDetail(null);
      }
    }
  };

  const handleClearAll = () => {
    clearAllRecords();
    setRecords([]);
    setShowClearConfirm(false);
  };

  const handleExport = () => {
    exportToExcel(filteredRecords);
  };

  return (
    <div className="min-h-[calc(100vh-4rem)] bg-slate-950 text-white p-4 sm:p-6 md:p-8">
      <div className="max-w-7xl mx-auto space-y-6">
        
        {/* Admin Header Banner */}
        <div className="bg-gradient-to-r from-amber-900/60 via-slate-900 to-indigo-950 border border-amber-500/30 rounded-2xl p-6 shadow-2xl flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-bold mb-2">
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
              <span>Portal Administrator Ujian BDP</span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
              Rekapitulasi Penilaian Siswa
            </h2>
            <p className="text-slate-300 text-xs sm:text-sm mt-1">
              Data tersimpan secara otomatis dan dapat diekspor langsung ke berkas Excel.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleExport}
              disabled={filteredRecords.length === 0}
              className={`inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl font-bold text-xs sm:text-sm shadow-md transition-all ${
                filteredRecords.length === 0
                  ? 'bg-slate-800 text-slate-500 border border-slate-700 cursor-not-allowed'
                  : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-600/30 active:scale-95'
              }`}
            >
              <FileSpreadsheet className="w-4 h-4" />
              <span>Download Excel ({filteredRecords.length})</span>
            </button>

            <button
              onClick={refreshData}
              className="p-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 rounded-xl transition-all"
              title="Refresh Data"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Stats Summary Cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          
          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400 shrink-0">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-white">{totalSubmissions}</div>
              <div className="text-xs text-slate-400 font-semibold">Total Pengerjaan</div>
            </div>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-amber-600/20 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
              <Award className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-amber-300">{avgScore}</div>
              <div className="text-xs text-slate-400 font-semibold">Rata-Rata Nilai</div>
            </div>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-emerald-400">{passRate}%</div>
              <div className="text-xs text-slate-400 font-semibold">Tingkat Kelulusan (≥75)</div>
            </div>
          </div>

          <div className="p-4 bg-slate-900 border border-slate-800 rounded-2xl flex items-center space-x-4 shadow-lg">
            <div className="w-12 h-12 rounded-xl bg-purple-600/20 border border-purple-500/30 flex items-center justify-center text-purple-400 shrink-0">
              <Clock className="w-6 h-6" />
            </div>
            <div>
              <div className="text-2xl font-black text-purple-300">{uniqueClasses.length}</div>
              <div className="text-xs text-slate-400 font-semibold">Total Kelas Terdaftar</div>
            </div>
          </div>

        </div>

        {/* Filters & Search Toolbar */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-5 space-y-4">
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            
            {/* Search Input */}
            <div className="relative flex-1">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Cari berdasarkan nama siswa atau kelas..."
                className="w-full pl-10 pr-4 py-2.5 bg-slate-950 border border-slate-700 rounded-xl text-white text-xs sm:text-sm placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </div>

            {/* Filter by Class */}
            <div className="flex items-center space-x-2">
              <Filter className="w-4 h-4 text-slate-400 shrink-0" />
              <select
                value={selectedClassFilter}
                onChange={(e) => setSelectedClassFilter(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-white text-xs py-2.5 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">Semua Kelas</option>
                {uniqueClasses.map((c) => (
                  <option key={c} value={c}>
                    Kelas: {c}
                  </option>
                ))}
              </select>

              {/* Filter by Attempt */}
              <select
                value={selectedAttemptFilter}
                onChange={(e) => setSelectedAttemptFilter(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-white text-xs py-2.5 px-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500"
              >
                <option value="ALL">Semua Kesempatan</option>
                <option value="1">Kesempatan 1</option>
                <option value="2">Kesempatan 2</option>
                <option value="3">Kesempatan 3</option>
              </select>
            </div>

            {/* Clear All Data Button */}
            {records.length > 0 && (
              <button
                onClick={() => setShowClearConfirm(true)}
                className="inline-flex items-center space-x-1.5 text-xs text-rose-400 hover:text-rose-300 bg-rose-950/40 hover:bg-rose-950/80 border border-rose-800/50 px-3 py-2.5 rounded-xl transition-all shrink-0"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Hapus Semua Data</span>
              </button>
            )}

          </div>

        </div>

        {/* Data Table */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl shadow-xl overflow-hidden">
          
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-950 text-slate-400 text-xs font-bold uppercase tracking-wider border-b border-slate-800">
                  <th className="py-4 px-4">No</th>
                  <th className="py-4 px-4">Nama Siswa</th>
                  <th className="py-4 px-4">Kelas</th>
                  <th className="py-4 px-4">Kesempatan</th>
                  <th className="py-4 px-4 text-center">Nilai</th>
                  <th className="py-4 px-4 text-center">Benar / Salah</th>
                  <th className="py-4 px-4">Durasi</th>
                  <th className="py-4 px-4">Waktu Selesai</th>
                  <th className="py-4 px-4 text-center">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800 text-xs sm:text-sm font-medium">
                {filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={9} className="py-12 text-center text-slate-500">
                      Tidak ada rekapitulasi nilai siswa yang sesuai dengan kriteria pencarian.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((r, index) => (
                    <tr key={r.id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="py-3.5 px-4 text-slate-500">{index + 1}</td>
                      <td className="py-3.5 px-4 font-bold text-white whitespace-nowrap">
                        {r.studentName}
                      </td>
                      <td className="py-3.5 px-4 text-indigo-300 whitespace-nowrap">
                        {r.studentClass}
                      </td>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className={`inline-block px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                          r.attemptNumber === 1
                            ? 'bg-indigo-950 text-indigo-300 border border-indigo-800'
                            : r.attemptNumber === 2
                            ? 'bg-purple-950 text-purple-300 border border-purple-800'
                            : 'bg-amber-950 text-amber-300 border border-amber-800'
                        }`}>
                          Kesempatan #{r.attemptNumber}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span className={`text-base font-extrabold px-3 py-1 rounded-lg border ${
                          r.score >= 75
                            ? 'bg-emerald-950/80 text-emerald-400 border-emerald-800'
                            : 'bg-rose-950/80 text-rose-400 border-rose-800'
                        }`}>
                          {r.score}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <span className="text-emerald-400 font-bold">{r.correctCount}</span>
                        <span className="text-slate-500 mx-1">/</span>
                        <span className="text-rose-400 font-bold">{r.incorrectCount}</span>
                      </td>
                      <td className="py-3.5 px-4 text-slate-300 font-mono whitespace-nowrap">
                        {formatDuration(r.durationSeconds)}
                      </td>
                      <td className="py-3.5 px-4 text-slate-400 text-xs whitespace-nowrap">
                        {new Date(r.submittedAt).toLocaleString('id-ID', {
                          dateStyle: 'short',
                          timeStyle: 'short'
                        })}
                      </td>
                      <td className="py-3.5 px-4 text-center whitespace-nowrap">
                        <div className="flex items-center justify-center space-x-2">
                          <button
                            onClick={() => setViewRecordDetail(r)}
                            className="p-1.5 text-indigo-400 hover:text-white bg-indigo-950/60 hover:bg-indigo-900 border border-indigo-800/60 rounded-lg transition-colors"
                            title="Lihat Detail Jawaban"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteSingle(r.id)}
                            className="p-1.5 text-rose-400 hover:text-white bg-rose-950/60 hover:bg-rose-900 border border-rose-800/60 rounded-lg transition-colors"
                            title="Hapus Rekap Ini"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

        </div>

      </div>

      {/* ================= DETAIL MODAL ================= */}
      {viewRecordDetail && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full p-6 space-y-5 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            
            <button
              onClick={() => setViewRecordDetail(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg hover:bg-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-1">
              <h3 className="text-xl font-bold text-white">Detail Penilaian Siswa</h3>
              <p className="text-xs text-slate-400">
                Nama: <span className="text-indigo-300 font-bold">{viewRecordDetail.studentName}</span> | Kelas: <span className="text-purple-300 font-bold">{viewRecordDetail.studentClass}</span>
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-slate-950 border border-slate-800 rounded-xl text-center text-xs">
              <div>
                <span className="text-slate-400 block">Nilai</span>
                <span className="text-2xl font-black text-emerald-400">{viewRecordDetail.score}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Kesempatan</span>
                <span className="text-sm font-bold text-white">#{viewRecordDetail.attemptNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Benar / Salah</span>
                <span className="text-sm font-bold text-white">{viewRecordDetail.correctCount} / {viewRecordDetail.incorrectCount}</span>
              </div>
              <div>
                <span className="text-slate-400 block">Durasi</span>
                <span className="text-sm font-mono font-bold text-emerald-400">{formatDuration(viewRecordDetail.durationSeconds)}</span>
              </div>
            </div>

            <div className="text-xs text-slate-300 space-y-1 bg-slate-950/50 p-3 rounded-lg border border-slate-800">
              <p><span className="font-bold text-slate-400">ID Record:</span> {viewRecordDetail.id}</p>
              <p><span className="font-bold text-slate-400">Waktu Penyelesaian:</span> {new Date(viewRecordDetail.submittedAt).toLocaleString('id-ID')}</p>
            </div>

            <div className="pt-2">
              <button
                onClick={() => setViewRecordDetail(null)}
                className="w-full bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs py-3 rounded-xl transition-all"
              >
                Tutup Detail
              </button>
            </div>

          </div>
        </div>
      )}

      {/* ================= CONFIRM CLEAR ALL MODAL ================= */}
      {showClearConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 space-y-5 shadow-2xl text-center">
            
            <div className="w-12 h-12 bg-rose-500/10 border border-rose-500/30 rounded-full flex items-center justify-center mx-auto text-rose-400">
              <AlertCircle className="w-6 h-6" />
            </div>

            <div className="space-y-2">
              <h4 className="text-lg font-bold text-white">Hapus Seluruh Data Rekap?</h4>
              <p className="text-xs text-slate-400">
                Tindakan ini akan menghapus permanen seluruh riwayat nilai dari semua siswa di browser ini. Tindakan tidak dapat dibatalkan.
              </p>
            </div>

            <div className="flex items-center space-x-3 pt-2">
              <button
                onClick={() => setShowClearConfirm(false)}
                className="flex-1 bg-slate-800 hover:bg-slate-700 text-slate-300 font-bold text-xs py-3 rounded-xl transition-all"
              >
                Batal
              </button>
              <button
                onClick={handleClearAll}
                className="flex-1 bg-rose-600 hover:bg-rose-500 text-white font-extrabold text-xs py-3 rounded-xl shadow-lg transition-all"
              >
                Ya, Hapus Semua
              </button>
            </div>

          </div>
        </div>
      )}

    </div>
  );
};
